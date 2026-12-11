// "Who called me" — server-only Firestore access (firebase-admin).
// Every wcm* collection is closed to browsers by firestore.rules; only this
// code (running in the SSR Cloud Function) reads or writes it.

import { createHash } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";
import {
  CATEGORY_IDS,
  isFictionalNumber,
  isIndexable,
  parseNanpNumber,
  sanitizeComment,
  type CallCategory,
  type NumberPageData,
  type PublicReport,
  type RecentReport,
} from "./shared";

const REPORTS = "wcmReports";
const NUMBERS = "wcmNumbers";
const RATE = "wcmRate";
const REMOVALS = "wcmRemovalRequests";

const MAX_REPORTS_PER_IP_PER_DAY = 8;
const MAX_REMOVALS_PER_IP_PER_DAY = 3;
const FLAGS_TO_HIDE = 3;
const MIN_FILL_MS = 2500;

let dbPromise: Promise<Firestore> | null = null;
function db(): Promise<Firestore> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const { getApps, initializeApp } = await import("firebase-admin/app");
      const { getFirestore } = await import("firebase-admin/firestore");
      const app = getApps()[0] ?? initializeApp({ projectId: process.env["GCLOUD_PROJECT"] ?? "en-tec-area-codes" });
      return getFirestore(app);
    })();
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

const SALT = process.env["WCM_SALT"] ?? "wcm-usaareacodea-2026";
export const hashIp = (ip: string) =>
  createHash("sha256").update(`${SALT}|${ip || "unknown"}`).digest("hex").slice(0, 32);

const today = () => new Date().toISOString().slice(0, 10).replace(/-/g, "");

type ReportDoc = {
  number: string;
  npa: string;
  category: CallCategory;
  comment: string;
  status: "visible" | "pending" | "hidden";
  flags: number;
  flaggers: string[];
  ipHash: string;
  createdAt: string;
};

/* ───────────── Reads ───────────── */

export async function getNumberPageData(digits: string): Promise<NumberPageData> {
  const empty: NumberPageData = {
    ok: false,
    number: digits,
    visibleCount: 0,
    commentCount: 0,
    categories: {},
    reports: [],
    firstReportAt: null,
    lastReportAt: null,
    removed: false,
  };
  const parsed = parseNanpNumber(digits);
  if (!parsed) return empty;
  try {
    const store = await db();
    const [numSnap, repSnap] = await Promise.all([
      store.collection(NUMBERS).doc(parsed.digits).get(),
      store.collection(REPORTS).where("number", "==", parsed.digits).limit(300).get(),
    ]);
    const removed = Boolean(numSnap.exists && numSnap.get("removed"));
    const visible = repSnap.docs
      .map((d) => ({ id: d.id, ...(d.data() as ReportDoc) }))
      .filter((r) => r.status === "visible")
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const categories: Partial<Record<CallCategory, number>> = {};
    for (const r of visible) categories[r.category] = (categories[r.category] ?? 0) + 1;
    const withComment = visible.filter((r) => r.comment);

    const data: NumberPageData = {
      ok: true,
      number: parsed.digits,
      visibleCount: removed ? 0 : visible.length,
      commentCount: removed ? 0 : withComment.length,
      categories: removed ? {} : categories,
      reports: removed
        ? []
        : visible.slice(0, 50).map<PublicReport>((r) => ({
            id: r.id,
            category: r.category,
            comment: r.comment,
            createdAt: r.createdAt,
          })),
      firstReportAt: removed ? null : (visible.at(-1)?.createdAt ?? null),
      lastReportAt: removed ? null : (visible[0]?.createdAt ?? null),
      removed,
    };

    // Keep the summary doc (used by the sitemap) in step with what is visible,
    // e.g. after a report was hidden by hand in the Firebase console.
    const indexable = isIndexable({ ...data, fictional: isFictionalNumber(parsed) });
    if (numSnap.exists && (numSnap.get("indexable") !== indexable || numSnap.get("visibleCount") !== data.visibleCount)) {
      numSnap.ref.set({ indexable, visibleCount: data.visibleCount, commentCount: data.commentCount }, { merge: true }).catch(() => {});
    }
    return data;
  } catch (err) {
    console.error("[wcm] getNumberPageData failed", err);
    return empty;
  }
}

export async function getRecentReports(limit = 20): Promise<{ ok: boolean; reports: RecentReport[] }> {
  try {
    const store = await db();
    const snap = await store.collection(REPORTS).orderBy("createdAt", "desc").limit(120).get();
    const reports = snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as ReportDoc) }))
      .filter((r) => r.status === "visible" && r.comment)
      .slice(0, limit)
      .map<RecentReport>((r) => ({
        id: r.id,
        number: r.number,
        category: r.category,
        comment: r.comment,
        createdAt: r.createdAt,
      }));
    // Drop numbers whose owner had them removed
    const nums = [...new Set(reports.map((r) => r.number))];
    if (nums.length === 0) return { ok: true, reports };
    const refs = nums.map((n) => store.collection(NUMBERS).doc(n));
    const docs = await store.getAll(...refs);
    const removed = new Set(docs.filter((d) => d.exists && d.get("removed")).map((d) => d.id));
    return { ok: true, reports: reports.filter((r) => !removed.has(r.number)) };
  } catch (err) {
    console.error("[wcm] getRecentReports failed", err);
    return { ok: false, reports: [] };
  }
}

export async function listIndexableNumbers(): Promise<Array<{ number: string; lastReportAt: string }>> {
  try {
    const store = await db();
    const snap = await store.collection(NUMBERS).where("indexable", "==", true).limit(20000).get();
    return snap.docs
      .filter((d) => !d.get("removed"))
      .map((d) => ({ number: d.id, lastReportAt: String(d.get("lastReportAt") ?? "") }));
  } catch (err) {
    console.error("[wcm] listIndexableNumbers failed", err);
    return [];
  }
}

/* ───────────── Writes ───────────── */

export type SubmitResult =
  | { ok: true; status: "visible" | "pending"; report?: PublicReport; removedPersonalInfo: boolean }
  | { ok: false; error: "invalid" | "rate_limited" | "duplicate" | "unavailable" };

async function takeRateSlot(
  store: Firestore,
  key: string,
  max: number,
  uniqueItem?: string,
): Promise<"ok" | "rate_limited" | "duplicate"> {
  const ref = store.collection(RATE).doc(key);
  return store.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = Number(snap.get("count") ?? 0);
    const items: string[] = (snap.get("items") as string[] | undefined) ?? [];
    if (uniqueItem && items.includes(uniqueItem)) return "duplicate";
    if (count >= max) return "rate_limited";
    tx.set(
      ref,
      {
        count: count + 1,
        items: uniqueItem ? [...items, uniqueItem].slice(-50) : items,
        // TTL policy field (optional): lets Firestore delete old rate docs.
        expireAt: new Date(Date.now() + 2 * 86400_000),
      },
      { merge: true },
    );
    return "ok";
  });
}

export async function submitReport(
  input: { number: string; category: string; comment: string; website?: string; elapsedMs?: number },
  ip: string,
): Promise<SubmitResult> {
  const parsed = parseNanpNumber(input.number);
  if (!parsed || !CATEGORY_IDS.has(input.category)) return { ok: false, error: "invalid" };
  // Honeypot filled or form sent faster than a person could: pretend success, store nothing.
  if (input.website || Number(input.elapsedMs ?? 0) < MIN_FILL_MS) {
    return { ok: true, status: "pending", removedPersonalInfo: false };
  }
  const clean = sanitizeComment(input.comment ?? "");
  const ipHash = hashIp(ip);
  try {
    const store = await db();
    const slot = await takeRateSlot(store, `r_${ipHash}_${today()}`, MAX_REPORTS_PER_IP_PER_DAY, parsed.digits);
    if (slot !== "ok") return { ok: false, error: slot };

    const numRef = store.collection(NUMBERS).doc(parsed.digits);
    const numSnap = await numRef.get();
    const removed = Boolean(numSnap.exists && numSnap.get("removed"));
    const status: ReportDoc["status"] = clean.needsReview || removed ? "pending" : "visible";
    const createdAt = new Date().toISOString();
    const doc: ReportDoc = {
      number: parsed.digits,
      npa: parsed.npa,
      category: input.category as CallCategory,
      comment: clean.text,
      status,
      flags: 0,
      flaggers: [],
      ipHash,
      createdAt,
    };
    const ref = await store.collection(REPORTS).add(doc);

    const { FieldValue } = await import("firebase-admin/firestore");
    const visibleCount = Number(numSnap.get("visibleCount") ?? 0) + (status === "visible" ? 1 : 0);
    const commentCount = Number(numSnap.get("commentCount") ?? 0) + (status === "visible" && clean.text ? 1 : 0);
    await numRef.set(
      {
        npa: parsed.npa,
        totalCount: FieldValue.increment(1),
        visibleCount,
        commentCount,
        indexable: isIndexable({ visibleCount, commentCount, removed, fictional: isFictionalNumber(parsed) }),
        ...(status === "visible" ? { lastReportAt: createdAt } : {}),
        ...(numSnap.exists ? {} : { firstReportAt: createdAt, removed: false }),
      },
      { merge: true },
    );

    return {
      ok: true,
      status: status === "visible" ? "visible" : "pending",
      removedPersonalInfo: clean.removedPersonalInfo,
      ...(status === "visible"
        ? { report: { id: ref.id, category: doc.category, comment: doc.comment, createdAt } }
        : {}),
    };
  } catch (err) {
    console.error("[wcm] submitReport failed", err);
    return { ok: false, error: "unavailable" };
  }
}

export async function flagReport(reportId: string, ip: string): Promise<{ ok: boolean }> {
  if (!/^[A-Za-z0-9]{10,40}$/.test(reportId)) return { ok: false };
  const ipHash = hashIp(ip);
  try {
    const store = await db();
    const ref = store.collection(REPORTS).doc(reportId);
    await store.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) return;
      const r = snap.data() as ReportDoc;
      if (r.flaggers?.includes(ipHash) || r.ipHash === ipHash) return;
      const flags = (r.flags ?? 0) + 1;
      tx.update(ref, {
        flags,
        flaggers: [...(r.flaggers ?? []), ipHash].slice(-20),
        ...(flags >= FLAGS_TO_HIDE && r.status === "visible" ? { status: "hidden", hiddenReason: "flags" } : {}),
      });
    });
    return { ok: true };
  } catch (err) {
    console.error("[wcm] flagReport failed", err);
    return { ok: false };
  }
}

export async function requestRemoval(
  input: { number: string; reason: string; contact: string; website?: string },
  ip: string,
): Promise<{ ok: boolean; error?: "invalid" | "rate_limited" | "unavailable" }> {
  const parsed = parseNanpNumber(input.number);
  const reason = String(input.reason ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 1000);
  const contact = String(input.contact ?? "").replace(/[<>"'`\s]/g, "").slice(0, 120);
  if (!parsed || reason.length < 10 || (contact && !/^[^@]+@[^@]+\.[a-z]{2,}$/i.test(contact))) {
    return { ok: false, error: "invalid" };
  }
  if (input.website) return { ok: true };
  const ipHash = hashIp(ip);
  try {
    const store = await db();
    const slot = await takeRateSlot(store, `x_${ipHash}_${today()}`, MAX_REMOVALS_PER_IP_PER_DAY);
    if (slot !== "ok") return { ok: false, error: "rate_limited" };
    await store.collection(REMOVALS).add({
      number: parsed.digits,
      reason,
      contact,
      ipHash,
      status: "new",
      createdAt: new Date().toISOString(),
    });
    return { ok: true };
  } catch (err) {
    console.error("[wcm] requestRemoval failed", err);
    return { ok: false, error: "unavailable" };
  }
}
