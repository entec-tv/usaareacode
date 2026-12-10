import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDb, isFirebaseConfigured } from "./firebase";
import { ORIGINAL_1947_NPAS } from "./geo-seo";
import { buildNpaHistoryParagraph } from "./npa-history";
import type { AreaCodeNarrative } from "../types/narrative";

/**
 * In-memory LRU cache to prevent redundant Firestore reads during the same user session.
 */
const narrativeMemoryCache = new Map<string, AreaCodeNarrative>();

/**
 * Retrieves cached or pre-stored narrative for a specific area code from Firestore.
 */
export async function getAreaNarrative(code: string): Promise<AreaCodeNarrative | null> {
  const normalizedCode = code.trim();
  if (!normalizedCode) return null;

  // 1. Check memory cache first
  if (narrativeMemoryCache.has(normalizedCode)) {
    return narrativeMemoryCache.get(normalizedCode)!;
  }

  // 2. Check Firestore if configured
  if (!isFirebaseConfigured) return null;

  try {
    const db = getDb();
    if (!db) return null;

    const docRef = doc(db, "areaCodeNarratives", normalizedCode);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const data = snap.data() as AreaCodeNarrative;
      narrativeMemoryCache.set(normalizedCode, data);
      return data;
    }
  } catch (err) {
    console.warn(`[NarrativeService] Error reading narrative for ${normalizedCode}:`, err);
  }

  return null;
}

/**
 * Saves or updates a narrative in Firestore and local memory cache.
 */
export async function saveAreaNarrative(narrative: AreaCodeNarrative): Promise<void> {
  narrativeMemoryCache.set(narrative.code, narrative);

  if (!isFirebaseConfigured) return;

  try {
    const db = getDb();
    if (!db) return;

    const docRef = doc(db, "areaCodeNarratives", narrative.code);
    await setDoc(docRef, narrative, { merge: true });
  } catch (err) {
    console.warn(`[NarrativeService] Error saving narrative for ${narrative.code}:`, err);
  }
}

export interface GenerateNarrativeParams {
  code: string;
  city: string;
  region?: string;
  state: string;
  country?: string;
  timezone?: string;
  carrier?: string;
  apiKey?: string;
}

/**
 * Synthesizes comprehensive telecom, historical, geographic, and regulatory content.
 * Uses Google Gemini API when an API key is available, and falls back to our
 * deep authoritative Telecom Intelligence Engine.
 */
export async function generateAndSaveNarrative(
  params: GenerateNarrativeParams
): Promise<AreaCodeNarrative> {
  const { code, city, region = "", state, country = "US", timezone = "Eastern Time (ET)", carrier = "" } = params;

  // Check if API key is provided directly or in environment
  const geminiApiKey =
    params.apiKey ||
    (typeof import.meta !== "undefined" && import.meta.env?.["VITE_GEMINI_API_KEY"]) ||
    "";

  let narrative: AreaCodeNarrative | null = null;

  // 1. Try Live Google Gemini API if a key is present
  if (geminiApiKey) {
    try {
      narrative = await callGeminiNarrativeAPI(geminiApiKey, {
        code,
        city,
        region: region || city,
        state,
        country,
        timezone,
        carrier,
      });
    } catch (apiErr) {
      console.warn("[NarrativeService] Gemini API call failed, falling back to engine:", apiErr);
    }
  }

  // 2. Fallback to Deep Telecom Intelligence Synthesis Engine
  if (!narrative) {
    narrative = synthesizeAuthoritativeNarrative({
      code,
      city,
      region: region || city,
      state,
      country,
      timezone,
      carrier,
    });
  }

  // 3. Persist to Firestore for permanent caching and immediate reuse
  await saveAreaNarrative(narrative);

  return narrative;
}

/**
 * Direct call to Google Gemini 2.0 / 1.5 Flash API with structured JSON output schema.
 */
async function callGeminiNarrativeAPI(
  apiKey: string,
  ctx: {
    code: string;
    city: string;
    region: string;
    state: string;
    country: string;
    timezone: string;
    carrier: string;
  }
): Promise<AreaCodeNarrative> {
  const prompt = `You are a North American Numbering Plan (NANPA) telecom historian and regulatory data scientist.
Generate a comprehensive, authoritative editorial dossier for Area Code ${ctx.code} (${ctx.city}, ${ctx.region}, ${ctx.state}, ${ctx.country}).
Timezone: ${ctx.timezone}. Dominant Carrier: ${ctx.carrier || "Regional Telco"}.

You must return valid, parseable JSON matching this schema:
{
  "summary": "2-3 sentences concise executive overview explaining the geographic and cultural significance of area code ${ctx.code}.",
  "history": "In-depth history of area code ${ctx.code}, mentioning original 1947 Bell System rotary-dial plan if applicable, exhaustion history, splits, and date of introduction.",
  "geographicCoverage": "Detailed description of boroughs, counties, major neighborhoods, suburbs, and landmark regions covered by ${ctx.code}.",
  "economicProfile": "Business demand, commercial prestige, corporate headquarters, tech hubs, or economic drivers tied to phone lines in ${ctx.code}.",
  "dialingRules": "Exact 10-digit or 7-digit dialing rules, overlay area codes (e.g. companion overlays), and legal TCPA calling window boundaries for ${ctx.timezone}.",
  "funFacts": [
    "Fact 1 regarding pop-culture, media, or notable status",
    "Fact 2 regarding telecom routing or rotary dialing clicks",
    "Fact 3 regarding vanity numbers or exhaust challenges"
  ],
  "tags": ["telecom keywords", "county names", "overlay codes"]
}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API responded with status ${response.status}: ${await response.text()}`);
  }

  const json = await response.json();
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response received from Gemini API");

  const parsed = JSON.parse(text);

  return {
    code: ctx.code,
    city: ctx.city,
    region: ctx.region,
    state: ctx.state,
    country: ctx.country,
    timezone: ctx.timezone,
    carrier: ctx.carrier,
    summary: parsed.summary || "",
    history: parsed.history || "",
    geographicCoverage: parsed.geographicCoverage || "",
    economicProfile: parsed.economicProfile || "",
    dialingRules: parsed.dialingRules || "",
    funFacts: Array.isArray(parsed.funFacts) ? parsed.funFacts : [],
    tags: Array.isArray(parsed.tags) ? parsed.tags : [ctx.city, ctx.state, `Area Code ${ctx.code}`],
    aiGenerated: true,
    modelUsed: "gemini-2.0-flash",
    lastUpdated: new Date().toISOString(),
    status: "published",
  };
}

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
