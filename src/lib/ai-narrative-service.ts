import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDb, isFirebaseConfigured } from "./firebase";
import { synthesizeAuthoritativeNarrative } from "./ai-narrative-synth";
import type { AreaCodeNarrative } from "../types/narrative";

export { synthesizeAuthoritativeNarrative };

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
