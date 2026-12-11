import type { Guide } from "./types";
import { identifyCaller } from "./identify-caller";
import { areaCodesToAvoid } from "./area-codes-to-avoid";
import { ownAreaCode } from "./own-area-code";
import { callUsaFromAbroad } from "./call-usa-from-abroad";
import { tollFree } from "./toll-free";

export type { Guide, GuideBlock, GuideSection, GuideFaq, GuideContent, GuideSource } from "./types";

export const GUIDES: Guide[] = [
  identifyCaller,
  areaCodesToAvoid,
  ownAreaCode,
  callUsaFromAbroad,
  tollFree,
];

export const getGuide = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);

export const LATEST_GUIDE_DATE = GUIDES.map((g) => g.updated).sort().at(-1) ?? "2026-12-11";
