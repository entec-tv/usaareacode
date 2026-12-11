// Deterministic narrative builder. No Firebase import, so pages can render it
// (including on the server) without pulling Firestore into the bundle.
import { ORIGINAL_1947_NPAS } from "./geo-seo";
import { buildNpaHistoryParagraph } from "./npa-history";
import type { AreaCodeNarrative } from "../types/narrative";

/**
 * Authoritative Telecom Intelligence Synthesis Engine.
 * Produces data-dense, record-specific editorial text grounded in unique coordinates,
 * cities, overlays, neighboring NPAs, carrier attribution, and regional curfews.
 */
export function synthesizeAuthoritativeNarrative(ctx: {
  code: string;
  city: string;
  region: string;
  state: string;
  country: string;
  timezone: string;
  carrier: string;
  cities?: string[];
  overlays?: string[];
  mandatory10Digit?: boolean;
  coords?: [number, number];
  nearbyCodes?: Array<{ code: string; city: string; distanceMi: number }>;
  ruleSummaryEn?: string;
  risk?: boolean;
}): AreaCodeNarrative {
  const isOriginal1947 = ORIGINAL_1947_NPAS.has(ctx.code);

  const rotaryClicks =
    parseInt(ctx.code[0] || "0", 10) +
    (ctx.code[1] === "0" ? 10 : parseInt(ctx.code[1] || "0", 10)) +
    (ctx.code[2] === "0" ? 10 : parseInt(ctx.code[2] || "0", 10));

  const cityList =
    ctx.cities && ctx.cities.length > 0 ? ctx.cities : [ctx.city];
  const overlayList = ctx.overlays ?? [];
  const coordsLabel = ctx.coords
    ? `${ctx.coords[0].toFixed(2)}°, ${ctx.coords[1].toFixed(2)}°`
    : undefined;
  const nearbyText =
    ctx.nearbyCodes && ctx.nearbyCodes.length > 0
      ? ctx.nearbyCodes
          .slice(0, 4)
          .map((n) => `${n.code} (${n.city}, ~${n.distanceMi} mi)`)
          .join(", ")
      : "";

  const riskClause = ctx.risk
    ? ` IMPORTANT: ${ctx.code} is an offshore Caribbean +1 NPA flagged in FTC/FCC consumer advisories for one-ring (Wangiri) international toll traps.`
    : "";

  const summary = `Area Code ${ctx.code} covers ${cityList.join(", ")} in ${ctx.state}${coordsLabel ? ` (anchored near ${coordsLabel})` : ""}, routed via ${ctx.carrier || "major NANP carriers"} under ${ctx.timezone}.${overlayList.length > 0 ? ` It shares service territory with ${overlayList.length} overlay code${overlayList.length > 1 ? "s" : ""} (${overlayList.join(", ")}).` : ""}${riskClause}`;

  const nanpaHistory = buildNpaHistoryParagraph(ctx.code, ctx.state, "en");
  const history = nanpaHistory
    ? nanpaHistory
    : isOriginal1947
    ? `Area Code ${ctx.code} was among the foundational 86 original numbering plan areas (NPAs) assigned by AT&T and the Bell System in October 1947 for ${ctx.city} (${ctx.state}). Under rotary-dial pulse rules, ${ctx.code} required ${rotaryClicks} dial pulls, prioritizing rapid switching for dense ${ctx.state} commercial traffic.`
    : overlayList.length > 0
      ? `Area Code ${ctx.code} serves as a dedicated relief NPA in ${ctx.state}, operating alongside ${overlayList.join(", ")} to preserve number inventory across ${cityList.join(", ")} without splitting existing telephone numbers.`
      : `Area Code ${ctx.code} provides dedicated NANP numbering capacity for ${cityList.join(", ")} within ${ctx.state}, routing PSTN and wireless traffic across ${ctx.timezone}.`;

  const geographicCoverage = `Primary municipalities and rate centers inside ${ctx.code} include ${cityList.join(", ")} across ${ctx.state}.${nearbyText ? ` Geographically bordering area codes include ${nearbyText}.` : ""}`;

  const economicProfile = `${ctx.code} supports business and consumer numbering in ${ctx.city} and ${ctx.state}, anchored by facility-based carriers ${ctx.carrier || "AT&T / Verizon / T-Mobile"}. Local caller-ID recognition across ${cityList[0]} boosts answer rates for compliant operations.`;

  const dialingRules = `${ctx.mandatory10Digit ? `Mandatory 10-digit dialing (NPA-NXX-XXXX) applies in ${ctx.code} due to active overlays (${overlayList.join(", ")}).` : `Standard NANP 10-digit format (+1 ${ctx.code}-NXX-XXXX) is supported in ${ctx.state}.`} ${ctx.ruleSummaryEn || `Outbound telemarketing must honor ${ctx.timezone} calling hours.`}`;

  const funFacts = [
    isOriginal1947
      ? `Original 1947 Bell System NPA requiring ${rotaryClicks} rotary dial pulses.`
      : overlayList.length > 0
        ? `Shares overlapping rate centers with overlay codes: ${overlayList.join(", ")}.`
        : `Standalone NANP boundary serving ${cityList.length} cataloged primary hubs in ${ctx.state}.`,
    nearbyText
      ? `Closest neighboring area codes by rate-center distance: ${nearbyText}.`
      : `Active calling timezone baseline: ${ctx.timezone}.`,
    ctx.carrier
      ? `Dominant local switching infrastructure: ${ctx.carrier}.`
      : `Jurisdiction classification: ${ctx.country}.`,
  ];

  return {
    code: ctx.code,
    city: ctx.city,
    region: ctx.region,
    state: ctx.state,
    country: ctx.country,
    timezone: ctx.timezone,
    carrier: ctx.carrier,
    summary,
    history,
    geographicCoverage,
    economicProfile,
    dialingRules,
    funFacts,
    tags: [ctx.code, ...cityList.slice(0, 3), ctx.state, "NANPA"],
    aiGenerated: false,
    modelUsed: "telecom-intelligence-engine-v2",
    lastUpdated: new Date().toISOString(),
    status: "published",
  };
}
