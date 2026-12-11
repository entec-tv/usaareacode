/**
 * Long-form consumer guides (served at /guides/<slug> and /ar/guides/<slug>).
 *
 * Inline markup inside any string: [link text](/path-or-https-url) and **bold**.
 * Every factual claim should be traceable to one of the guide's `sources`.
 */

export type GuideBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { note: string }
  | { table: { head: string[]; rows: string[][] } };

export interface GuideSection {
  id: string;
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideContent {
  /** <title> and H1 */
  title: string;
  /** meta description, ~150 chars */
  description: string;
  /** short answer shown first, under the H1 */
  summary: string;
  takeaways: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
}

export interface GuideSource {
  name: string;
  url: string;
}

export interface Guide {
  slug: string;
  published: string;
  updated: string;
  readMins: number;
  keywords: string[];
  relatedCodes: string[];
  relatedStates?: string[];
  /** other guide slugs */
  relatedGuides: string[];
  sources: GuideSource[];
  en: GuideContent;
  ar: GuideContent;
}
