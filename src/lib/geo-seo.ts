import { AREA_CODES, REGIONS, type AreaCode, type Country } from "../data/areaCodes";
import { getAreaCodeCoordinates } from "../data/geoCoordinates";

export interface StateHubEntry {
  slug: string;
  region: string;
  regionName: string;
  country: Country;
  codes: AreaCode[];
}

export interface NearbyAreaCode {
  item: AreaCode;
  distanceKm: number;
  distanceMi: number;
}

export interface StateDialingRule {
  badgeEn: string;
  badgeAr: string;
  windowEn: string;
  windowAr: string;
  detailEn: string;
  detailAr: string;
}

export function regionToSlug(regionName: string): string {
  if (regionName.startsWith("Toll-Free")) return "toll-free";
  return regionName
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const ALL_STATE_HUBS: StateHubEntry[] = REGIONS.map((reg) => ({
  slug: regionToSlug(reg.regionName),
  region: reg.region,
  regionName: reg.regionName,
  country: reg.country,
  codes: AREA_CODES.filter((a) => a.region === reg.region && a.country === reg.country),
}));

export const STATE_BY_SLUG: Record<string, StateHubEntry> = Object.fromEntries(
  ALL_STATE_HUBS.map((entry) => [entry.slug, entry]),
);

export const STATE_BY_ABBR: Record<string, StateHubEntry> = Object.fromEntries(
  ALL_STATE_HUBS.map((entry) => [entry.region.toLowerCase(), entry]),
);

export function haversineKm(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * sinLng * sinLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function getNearbyAreaCodes(
  target: AreaCode,
  pool: AreaCode[] = AREA_CODES,
  limit = 6,
): NearbyAreaCode[] {
  const targetCoords = getAreaCodeCoordinates(target);
  const seenCodes = new Set<string>([target.code]);
  const candidates: NearbyAreaCode[] = [];

  for (const candidate of pool) {
    if (seenCodes.has(candidate.code)) continue;
    if (candidate.country === "TF" && target.country !== "TF") continue;
    seenCodes.add(candidate.code);

    const coords = getAreaCodeCoordinates(candidate);
    const distanceKm = Math.round(haversineKm(targetCoords, coords));
    const distanceMi = Math.round(distanceKm * 0.621371);
    candidates.push({ item: candidate, distanceKm, distanceMi });
  }

  candidates.sort((a, b) => a.distanceKm - b.distanceKm || a.item.code.localeCompare(b.item.code));
  return candidates.slice(0, limit);
}

export function getStateDialingRule(region: string, country: Country): StateDialingRule {
  if (country === "CARIB") {
    return {
      badgeEn: "Offshore NANP · Toll-Fraud Advisory",
      badgeAr: "كاريبي (+1) · تحذير رسوم دولية",
      windowEn: "International Tariff Warning",
      windowAr: "تعرفة دولية مرتفعة",
      detailEn:
        "Shares the +1 NANP country code but operates outside US FCC domestic rate caps. Verify inbound callbacks before dialing to avoid Wangiri premium per-minute toll charges.",
      detailAr:
        "يشترك في الرمز الدولي +1 لكنه خارج سقف الأسعار الفيدرالي الأمريكي؛ تجنب معاودة الاتصال بالمكالمات الفائتة المجهولة لتفادي رسوم الاحتيال.",
    };
  }

  if (country === "TF") {
    return {
      badgeEn: "NANP Toll-Free (SOMOS RespOrg)",
      badgeAr: "شبكة الأرقام المجانية الموحدة",
      windowEn: "24/7 Inbound Routing",
      windowAr: "استقبال مجاني على مدار الساعة",
      detailEn:
        "Nationwide toll-free prefix managed via SOMOS RespOrg routing across the US and Canada. Caller ID verification (STIR/SHAKEN) applies to outbound dialers.",
      detailAr:
        "أرقام مجانية على مستوى أمريكا وكندا عبر شبكة SOMOS؛ تخضع المكالمات الصادرة لتوقيت المتلقي المحلي.",
    };
  }

  if (country === "CA") {
    return {
      badgeEn: "CRTC Canada Rules & DNCL",
      badgeAr: "لوائح هيئة الاتصالات الكندية CRTC",
      windowEn: "9:00 AM – 9:30 PM M–F (CRTC)",
      windowAr: "9:00 ص – 9:30 م بتوقيت كندا",
      detailEn:
        "Governed by the Canadian Radio-television and Telecommunications Commission (CRTC) Telemarketing Rules and Canada's National Do Not Call List (DNCL).",
      detailAr:
        "تخضع لقواعد هيئة الاتصالات الكندية CRTC وسجل عدم الاتصال الوطني الكندي DNCL.",
    };
  }

  if (region === "FL" || region === "OK") {
    return {
      badgeEn: "Stricter State Curfew (8 AM – 8 PM)",
      badgeAr: "تقييد ولاية مشدد (8 ص – 8 م)",
      windowEn: "8:00 AM – 8:00 PM Local Curfew",
      windowAr: "8:00 ص – 8:00 م محلياً",
      detailEn:
        `${region === "FL" ? "Florida (FTSA)" : "Oklahoma"} enforces an 8:00 AM to 8:00 PM local telemarketing window — one hour stricter in the evening than the federal 9:00 PM TCPA cutoff.`,
      detailAr:
        `${region === "FL" ? "ولاية فلوريدا" : "ولاية أوكلاهوما"} تطبق حظراً مسائياً يبدأ الساعة 8:00 مساءً محلياً (أكثر تشدداً بساعة من قاعدة TCPA الفيدرالية).`,
    };
  }

  return {
    badgeEn: "Federal TCPA · 47 U.S.C. § 227",
    badgeAr: "قانون TCPA الفيدرالي الأمريكي",
    windowEn: "8:00 AM – 9:00 PM Recipient Local",
    windowAr: "8:00 ص – 9:00 م بتوقيت المتلقي",
    detailEn:
      "Outbound telemarketing is restricted under Federal TCPA rules (47 CFR § 64.1200) to 8:00 AM – 9:00 PM local recipient time, with 9:00 AM – 8:00 PM recommended courtesy.",
    detailAr:
      "تسمح قواعد TCPA الفيدرالية بالاتصال التسويقي بين 8:00 صباحاً و9:00 مساءً حسب التوقيت المحلي للمتلقي.",
  };
}

export const ORIGINAL_1947_NPAS = new Set([
  "201", "202", "203", "205", "206", "207", "208", "212", "213", "214", "215", "216", "217", "218",
  "301", "302", "303", "304", "305", "312", "313", "314", "315", "317", "319",
  "401", "402", "404", "405", "412", "414", "415", "419",
  "501", "502", "503", "504", "505", "512", "513", "515", "517", "518",
  "601", "602", "603", "605", "612", "614", "616", "617", "618",
  "701", "702", "703", "704", "712", "715", "716", "717",
  "801", "802", "803", "804", "812", "814", "815", "816",
  "901", "907", "913", "914", "915", "916", "919",
]);
