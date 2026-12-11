// Lazy wrappers around the Firebase-backed helpers.
//
// The Firebase SDK (app + Firestore + Analytics) is several hundred KB of JS.
// Importing it statically from the Header or the landing/area-code pages put it
// on the critical path of every page, which hurt mobile load and Total Blocking
// Time. These wrappers load it on first use instead, after the page is
// interactive. All logging helpers are fire-and-forget and never throw.

import type { AreaCodeRecord } from "./area-code-record";
import type * as Collections from "./collections";

export { isFirebaseConfigured } from "./firebase-config";
export { adaptDbRecordToAreaCode, type AreaCodeRecord } from "./area-code-record";

let collectionsPromise: Promise<typeof Collections> | null = null;
function loadCollections() {
  if (!collectionsPromise) collectionsPromise = import("./collections");
  return collectionsPromise;
}

const isBrowser = () => typeof window !== "undefined";

export function logEngagementEvent(entry: Parameters<typeof Collections.logEngagementEvent>[0]) {
  if (!isBrowser()) return;
  loadCollections()
    .then((m) => m.logEngagementEvent(entry))
    .catch(() => {});
}

export function logSearchQuery(entry: Parameters<typeof Collections.logSearchQuery>[0]) {
  if (!isBrowser()) return;
  loadCollections()
    .then((m) => m.logSearchQuery(entry))
    .catch(() => {});
}

export function trackAnalyticsEvent(eventName: string, params?: Record<string, any>) {
  if (!isBrowser()) return;
  import("./firebase")
    .then((m) => m.trackAnalyticsEvent(eventName, params))
    .catch(() => {});
}

export async function submitScamReport(report: Parameters<typeof Collections.submitScamReport>[0]) {
  const m = await loadCollections();
  return m.submitScamReport(report);
}

export async function fetchAreaCodesFromDb(): Promise<AreaCodeRecord[]> {
  const m = await loadCollections();
  return m.fetchAreaCodesFromDb();
}
