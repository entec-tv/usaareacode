// "Who called me" — shared (client + server) helpers: number parsing,
// report categories, comment sanitizing and the indexing rule.

import { AREA_CODE_MAP, TOLL_FREE_CODES } from "@/data/areaCodes";

export type CallCategory =
  | "scam"
  | "robocall"
  | "telemarketer"
  | "debt_collector"
  | "survey"
  | "silent"
  | "legit"
  | "unknown";

export const CATEGORIES: Array<{
  id: CallCategory;
  en: string;
  ar: string;
  tone: "danger" | "warn" | "neutral" | "safe";
}> = [
  { id: "scam", en: "Scam / fraud", ar: "احتيال / نصب", tone: "danger" },
  { id: "robocall", en: "Robocall", ar: "مكالمة آلية", tone: "warn" },
  { id: "telemarketer", en: "Telemarketer / sales", ar: "تسويق / مبيعات", tone: "warn" },
  { id: "debt_collector", en: "Debt collector", ar: "تحصيل ديون", tone: "neutral" },
  { id: "survey", en: "Survey / political", ar: "استطلاع / سياسي", tone: "neutral" },
  { id: "silent", en: "Silent / hang-up", ar: "صامت / أغلق الخط", tone: "warn" },
  { id: "legit", en: "Legitimate / safe", ar: "مكالمة سليمة", tone: "safe" },
  { id: "unknown", en: "Not sure", ar: "غير متأكد", tone: "neutral" },
];

export const CATEGORY_IDS = new Set<string>(CATEGORIES.map((c) => c.id));
export const categoryLabel = (id: string, isAr: boolean) => {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? (isAr ? c.ar : c.en) : id;
};

export type ParsedNumber = {
  digits: string; // 10 digits, e.g. 2125550123
  npa: string;
  nxx: string;
  line: string;
  slug: string; // 212-555-0123
  display: string; // (212) 555-0123
  e164: string; // +12125550123
  tollFree: boolean;
};

/** Parses a US/Canada (NANP) number. Returns null if it is not a dialable NANP number. */
export function parseNanpNumber(input: string): ParsedNumber | null {
  let d = String(input ?? "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  if (d.length !== 10) return null;
  const npa = d.slice(0, 3);
  const nxx = d.slice(3, 6);
  const line = d.slice(6);
  if (!/^[2-9]/.test(npa) || !/^[2-9]/.test(nxx)) return null;
  if (/^[2-9]11$/.test(nxx)) return null; // N11 service codes
  const tollFree = TOLL_FREE_CODES.includes(npa);
  if (!tollFree && !AREA_CODE_MAP[npa]) return null;
  return {
    digits: d,
    npa,
    nxx,
    line,
    slug: `${npa}-${nxx}-${line}`,
    display: `(${npa}) ${nxx}-${line}`,
    e164: `+1${d}`,
    tollFree,
  };
}

/** 555-0100 … 555-0199 are reserved for fiction; never index them. */
export const isFictionalNumber = (p: ParsedNumber) => p.nxx === "555" && /^01\d\d$/.test(p.line);

export const COMMENT_MAX = 500;
export const MIN_INDEXABLE_REPORTS = 2;

/** A number page is indexable only when it has enough approved, written reports. */
export function isIndexable(stats: {
  visibleCount: number;
  commentCount: number;
  removed?: boolean;
  fictional?: boolean;
}): boolean {
  return (
    !stats.removed &&
    !stats.fictional &&
    stats.visibleCount >= MIN_INDEXABLE_REPORTS &&
    stats.commentCount >= 1
  );
}

// Words that send a comment to manual review instead of publishing it.
const REVIEW_WORDS =
  /\b(fuck|shit|bitch|cunt|nigg|fag|retard|whore|slut|kill (him|her|them|you)|bomb)\w*/i;

const NAME_INTRO =
  /\b((?:[Mm]y|[Hh]is|[Hh]er|[Tt]heir|[Tt]he) name (?:is|was)|[Nn]amed|[Cc]alled (?:him|her)self|[Ii]ntroduced (?:him|her)self as|[Aa]sk(?:ed|ing) for|[Ll]ooking for|[Ss]aid (?:he|she) (?:was|is))\s+((?:(?:Mr|Mrs|Ms|Dr)\.?\s+)?[A-Z][a-z'’-]+(?:\s+[A-Z][a-z'’-]+){0,2})/g;

/**
 * Removes personal data from a visitor comment before it is stored:
 * emails, links, other phone numbers, card/SSN-like digit runs, street
 * addresses and "my name is …"-style personal names.
 */
export function sanitizeComment(raw: string): {
  text: string;
  needsReview: boolean;
  removedPersonalInfo: boolean;
} {
  let s = String(raw ?? "")
    .normalize("NFKC")
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g, "");
  const before = s;
  let hadLink = false;

  s = s.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[email removed]");
  s = s.replace(/\b((https?:\/\/|www\.)\S+|[\w-]+\.(com|net|org|info|biz|io|co|us|ca|xyz|top|ru|cn|app|site|online|link|ly)(\/\S*)?)/gi, () => {
    hadLink = true;
    return "[link removed]";
  });
  // Card numbers / SSNs / other long digit runs (with or without separators)
  s = s.replace(/\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/g, "[number removed]");
  s = s.replace(/(?:\+?\d[\s().-]*){7,}/g, (m) => (m.replace(/\D/g, "").length >= 7 ? "[number removed] " : m));
  // Street addresses: "123 Main St"
  s = s.replace(
    /\b\d{1,6}\s+(?:[A-Z][a-z]+\s+){1,3}(street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|court|ct|way|place|pl)\b\.?/gi,
    "[address removed]",
  );
  s = s.replace(NAME_INTRO, (_m, intro: string) => `${intro} [name removed]`);

  s = s.replace(/\s+/g, " ").trim().slice(0, COMMENT_MAX);
  return {
    text: s,
    needsReview: hadLink || REVIEW_WORDS.test(s),
    removedPersonalInfo: s !== before.replace(/\s+/g, " ").trim().slice(0, COMMENT_MAX),
  };
}

export type PublicReport = {
  id: string;
  category: CallCategory;
  comment: string;
  createdAt: string; // ISO
};

export type NumberPageData = {
  ok: boolean; // false when storage was unreachable
  number: string; // 10 digits
  visibleCount: number;
  commentCount: number;
  categories: Partial<Record<CallCategory, number>>;
  reports: PublicReport[];
  firstReportAt: string | null;
  lastReportAt: string | null;
  removed: boolean;
};

export type RecentReport = PublicReport & { number: string };
