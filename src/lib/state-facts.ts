/**
 * State-level facts for /state/<slug>, built only from the official NANPA NPA
 * database (src/data/npaFacts.ts) plus the site's own city list per code.
 * Nothing here is guessed: when NANPA does not record a fact it is left out.
 */
import { NPA_FACTS, NPA_UPCOMING, NPA_FACTS_SOURCE, type NpaUpcoming } from "@/data/npaFacts";
import { TZ_LABELS, type AreaCode } from "@/data/areaCodes";
import { formatNanpaDate, type Lang } from "@/lib/npa-history";

export interface StateTimelineItem {
  code: string;
  inService?: string | undefined;
  parent?: string | undefined;
  overlays: string[];
  cities: string[];
  reliefPlanning: boolean;
}

export interface StateZone {
  /** Label from TZ_LABELS, e.g. "Central Time (CST/CDT)". */
  label: string;
  letter?: string | undefined;
  /** IANA zone used for the live clock. */
  iana: string;
  /** Codes whose main city is in this zone. */
  mainCodes: string[];
  /** Codes that NANPA lists as only partly in this zone. */
  partialCodes: string[];
}

export interface StateCity {
  city: string;
  codes: string[];
}

export interface StateFacts {
  timeline: StateTimelineItem[];
  originals: string[];
  newest?: StateTimelineItem | undefined;
  addedSince2000: string[];
  zones: StateZone[];
  dialing: { sevenDigit: string[]; tenDigit: string[]; onePlusTen: string[]; unknown: string[] };
  reliefPlanning: string[];
  upcoming: NpaUpcoming[];
  cities: StateCity[];
  source: typeof NPA_FACTS_SOURCE;
}

const LETTER_IANA: Record<string, string> = {
  E: "America/New_York",
  C: "America/Chicago",
  M: "America/Denver",
  P: "America/Los_Angeles",
  A: "America/Halifax",
  N: "America/St_Johns",
  AK: "America/Anchorage",
};
const NAME_LETTER: Record<string, string> = {
  Eastern: "E",
  Central: "C",
  Mountain: "M",
  Pacific: "P",
  Atlantic: "A",
  Newfoundland: "N",
  Alaska: "AK",
};

function labelFor(iana: string): string {
  return TZ_LABELS[iana] ?? iana.split("/").pop()!.replace(/_/g, " ");
}

/** Letters in a NANPA TIME_ZONE field ("EC" → [E, C]; "PT/MT only…" → [P, M]). */
function nanpaLetters(raw?: string): string[] {
  if (!raw) return [];
  const t = raw.trim();
  if (t.startsWith("PT/MT")) return ["P", "M"];
  if (t === "AK") return ["AK"];
  if (/^[ECMPAN]+$/.test(t)) return t.split("");
  return [];
}

function sortKey(iso?: string): string {
  return iso ?? "9999";
}

export function buildStateFacts(codes: AreaCode[]): StateFacts {
  const unique = Array.from(new Map(codes.map((c) => [c.code, c])).values());
  const own = new Set(unique.map((c) => c.code));

  const timeline: StateTimelineItem[] = unique
    .map((c) => {
      const f = NPA_FACTS[c.code];
      return {
        code: c.code,
        inService: f?.inService,
        parent: f?.parent,
        overlays: (f?.overlays ?? []).filter((o) => own.has(o)),
        cities: c.cities,
        reliefPlanning: Boolean(f?.reliefPlanning),
      };
    })
    .sort((a, b) => sortKey(a.inService).localeCompare(sortKey(b.inService)) || a.code.localeCompare(b.code));

  const dated = timeline.filter((t) => t.inService);
  const originals = dated.filter((t) => t.inService === "1947").map((t) => t.code);
  const newest = dated.length ? dated[dated.length - 1] : undefined;
  const addedSince2000 = dated.filter((t) => t.inService! >= "2000").map((t) => t.code);

  // Time zones: each code's main zone (site data, cross-checked with NANPA) plus
  // any other zone NANPA lists for that code.
  const zoneMap = new Map<string, StateZone>();
  const addZone = (label: string, iana: string, letter?: string): StateZone => {
    let z = zoneMap.get(label);
    if (!z) {
      z = { label, iana, letter, mainCodes: [], partialCodes: [] };
      zoneMap.set(label, z);
    }
    return z;
  };
  for (const c of unique) {
    const label = labelFor(c.timezone);
    const mainLetter = NAME_LETTER[label.split(" ")[0]!];
    addZone(label, c.timezone, mainLetter).mainCodes.push(c.code);
    for (const l of nanpaLetters(NPA_FACTS[c.code]?.tz)) {
      if (l === mainLetter) continue;
      const existing = Array.from(zoneMap.values()).find((z) => z.letter === l);
      const z = existing ?? addZone(labelFor(LETTER_IANA[l]!), LETTER_IANA[l]!, l);
      if (!z.mainCodes.includes(c.code) && !z.partialCodes.includes(c.code)) z.partialCodes.push(c.code);
    }
  }
  const zones = Array.from(zoneMap.values()).sort(
    (a, b) => b.mainCodes.length - a.mainCodes.length || a.label.localeCompare(b.label),
  );

  const dialing = { sevenDigit: [] as string[], tenDigit: [] as string[], onePlusTen: [] as string[], unknown: [] as string[] };
  for (const c of unique) {
    const d = NPA_FACTS[c.code]?.localDialing;
    if (d === "7D") dialing.sevenDigit.push(c.code);
    else if (d === "10D") dialing.tenDigit.push(c.code);
    else if (d === "1+10D") dialing.onePlusTen.push(c.code);
    else dialing.unknown.push(c.code);
  }

  const reliefPlanning = timeline.filter((t) => t.reliefPlanning).map((t) => t.code);
  const upcoming = NPA_UPCOMING.filter(
    (u) => (u.parent && own.has(u.parent)) || (u.overlayWith ?? []).some((o) => own.has(o)),
  );

  const cityMap = new Map<string, string[]>();
  for (const c of unique) {
    for (const city of c.cities) {
      const list = cityMap.get(city) ?? [];
      if (!list.includes(c.code)) list.push(c.code);
      cityMap.set(city, list);
    }
  }
  const cities = Array.from(cityMap.entries())
    .map(([city, list]) => ({ city, codes: list.sort() }))
    .sort((a, b) => b.codes.length - a.codes.length || a.city.localeCompare(b.city));

  return {
    timeline,
    originals,
    newest,
    addedSince2000,
    zones,
    dialing,
    reliefPlanning,
    upcoming,
    cities,
    source: NPA_FACTS_SOURCE,
  };
}

export function joinCodes(items: string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  if (lang === "ar") return `${items.slice(0, -1).join("، ")} و${items[items.length - 1]}`;
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

const ZONE_AR: Record<string, string> = {
  E: "التوقيت الشرقي",
  C: "التوقيت المركزي",
  M: "التوقيت الجبلي",
  P: "توقيت المحيط الهادئ",
  A: "التوقيت الأطلسي",
  N: "توقيت نيوفاوندلاند",
  AK: "توقيت ألاسكا",
};

export function zoneName(z: StateZone, lang: Lang): string {
  if (lang === "ar" && z.letter && ZONE_AR[z.letter]) {
    const noDst = /no DST/.test(z.label) ? " (بدون توقيت صيفي)" : "";
    return ZONE_AR[z.letter] + noDst;
  }
  return z.label;
}

function when(iso: string, lang: Lang): string {
  const isYear = iso.length === 4;
  const d = formatNanpaDate(iso, lang);
  if (lang === "ar") return isYear ? `عام ${d}` : `في ${d}`;
  return isYear ? `in ${d}` : `on ${d}`;
}

export interface StateFaq {
  question: string;
  answer: string;
}

/** Questions answered only from the facts above. */
export function buildStateFaqs(name: string, facts: StateFacts, totalCodes: number, lang: Lang): StateFaq[] {
  const ar = lang === "ar";
  const out: StateFaq[] = [];
  const allCodes = facts.timeline.map((t) => t.code).sort();

  out.push({
    question: ar ? `كم عدد أكواد المناطق في ${name}؟` : `How many area codes does ${name} have?`,
    answer: ar
      ? totalCodes === 1
        ? `يوجد في ${name} كود منطقة واحد في الخدمة: ${allCodes[0]}.`
        : `عدد أكواد المناطق في الخدمة في ${name} هو ${totalCodes}: ${joinCodes(allCodes, lang)}.`
      : `${name} has ${totalCodes} area ${totalCodes === 1 ? "code" : "codes"} in service: ${joinCodes(allCodes, lang)}.`,
  });

  if (facts.originals.length) {
    out.push({
      question: ar ? `ما هو أول كود منطقة في ${name}؟` : `What was the first area code in ${name}?`,
      answer: ar
        ? `${facts.originals.length === 1 ? `الكود ${facts.originals[0]} هو` : `الأكواد ${joinCodes(facts.originals, lang)} هي`} الأقدم في ${name}، ${facts.originals.length === 1 ? "وهو من" : "وهي من"} أكواد المناطق الأصلية التي أُنشئت عام 1947 مع خطة الترقيم لأمريكا الشمالية.`
        : `${facts.originals.length === 1 ? `Area code ${facts.originals[0]} is` : `Area codes ${joinCodes(facts.originals, lang)} are`} the oldest in ${name}: ${facts.originals.length === 1 ? "it is one" : "they are among"} of the original area codes created in 1947 with the North American Numbering Plan.`,
    });
  } else if (facts.timeline[0]?.inService) {
    const first = facts.timeline[0];
    out.push({
      question: ar ? `ما هو أول كود منطقة في ${name}؟` : `What was the first area code in ${name}?`,
      answer: ar
        ? `أقدم كود منطقة حالي في ${name} هو ${first.code}، ودخل الخدمة ${when(first.inService!, lang)}${first.parent ? ` بعد أن أُنشئ من الكود ${first.parent}` : ""}.`
        : `The oldest current area code in ${name} is ${first.code}, which entered service ${when(first.inService!, lang)}${first.parent ? `, created from area code ${first.parent}` : ""}.`,
    });
  }

  if (facts.newest && facts.newest.inService && facts.newest.inService !== "1947" && facts.timeline.length > 1) {
    const n = facts.newest;
    out.push({
      question: ar ? `ما هو أحدث كود منطقة في ${name}؟` : `What is the newest area code in ${name}?`,
      answer: ar
        ? `أحدث كود هو ${n.code}، ودخل الخدمة ${when(n.inService!, lang)}${n.overlays.length ? ` كتداخل (overlay) مع ${joinCodes(n.overlays, lang)}` : n.parent ? ` بعد أن أُنشئ من الكود ${n.parent}` : ""}.`
        : `The newest is ${n.code}, which entered service ${when(n.inService!, lang)}${n.overlays.length ? ` as an overlay sharing territory with ${joinCodes(n.overlays, lang)}` : n.parent ? `, created from area code ${n.parent}` : ""}.`,
    });
  }

  if (facts.zones.length) {
    const multi = facts.zones.length > 1;
    const zoneText = facts.zones
      .map((z) => {
        const nm = zoneName(z, lang);
        if (!multi) return nm;
        const main = z.mainCodes.length ? joinCodes(z.mainCodes, lang) : "";
        const part = z.partialCodes.length
          ? ar
            ? `أجزاء من ${joinCodes(z.partialCodes, lang)}`
            : `parts of ${joinCodes(z.partialCodes, lang)}`
          : "";
        const list = [main, part].filter(Boolean).join(ar ? "، و" : "; ");
        return `${nm} (${list})`;
      })
      .join(ar ? "؛ " : "; ");
    out.push({
      question: ar ? `ما هو التوقيت في ${name}؟` : `What time zone is ${name} in?`,
      answer: multi
        ? ar
          ? `تمتد ${name} على ${facts.zones.length === 2 ? "منطقتين زمنيتين" : `${facts.zones.length} مناطق زمنية`}: ${zoneText}. تحقق من كود المنطقة قبل الاتصال.`
          : `${name} spans ${facts.zones.length} time zones: ${zoneText}. Check the area code before you call.`
        : ar
          ? `كل أكواد ${name} تقع في ${zoneText}.`
          : `All of ${name}'s area codes are in ${zoneText}.`,
    });
  }

  const { sevenDigit, tenDigit, onePlusTen } = facts.dialing;
  const known = sevenDigit.length + tenDigit.length + onePlusTen.length;
  if (known) {
    let answer: string;
    if (sevenDigit.length === 0) {
      answer = ar
        ? `نعم. حسب NANPA، المكالمات المحلية في كل أكواد ${name} تتطلب ${onePlusTen.length === known ? "1 + 10 أرقام" : onePlusTen.length ? "10 أرقام (أو 1 + 10 في " + joinCodes(onePlusTen, lang) + ")" : "10 أرقام"}.`
        : `Yes. According to NANPA, local calls in every ${name} area code need ${onePlusTen.length === known ? "1 + 10 digits" : onePlusTen.length ? `10 digits (1 + 10 in ${joinCodes(onePlusTen, lang)})` : "10 digits"}.`;
    } else if (sevenDigit.length === known) {
      answer = ar
        ? `لا. حسب NANPA، يمكن طلب المكالمات المحلية بـ 7 أرقام داخل ${joinCodes(sevenDigit, lang)}، لأنه لا يوجد كود متداخل هناك.`
        : `No. According to NANPA, local calls within ${joinCodes(sevenDigit, lang)} can still be dialed with 7 digits, because there is no overlay there.`;
    } else {
      answer = ar
        ? `يعتمد على الكود. حسب NANPA، يمكن طلب المكالمات المحلية بـ 7 أرقام داخل ${joinCodes(sevenDigit, lang)}، بينما تتطلب ${joinCodes([...tenDigit, ...onePlusTen].sort(), lang)} طلب 10 أرقام.`
        : `It depends on the area code. According to NANPA, local calls can be dialed with 7 digits within ${joinCodes(sevenDigit, lang)}, while ${joinCodes([...tenDigit, ...onePlusTen].sort(), lang)} require 10-digit dialing.`;
    }
    out.push({
      question: ar ? `هل يجب طلب 10 أرقام للمكالمات المحلية في ${name}؟` : `Do I need to dial 10 digits for local calls in ${name}?`,
      answer,
    });
  }

  if (facts.upcoming.length || facts.reliefPlanning.length) {
    const parts: string[] = [];
    for (const u of facts.upcoming) {
      const target = u.overlayWith?.filter((o) => facts.timeline.some((t) => t.code === o)) ?? [];
      parts.push(
        ar
          ? `خصصت NANPA الكود الجديد ${u.code}${u.assigned ? ` ${when(u.assigned, lang)}` : ""} ليكون تداخلًا مع ${joinCodes(target.length ? target : [u.parent!], lang)}${u.plannedInService ? `، والموعد المخطط لدخوله الخدمة ${formatNanpaDate(u.plannedInService, lang)}` : "، ولم يُحدد موعد دخوله الخدمة بعد"}.`
          : `NANPA assigned new area code ${u.code}${u.assigned ? ` ${when(u.assigned, lang)}` : ""} as an overlay of ${joinCodes(target.length ? target : [u.parent!], lang)}${u.plannedInService ? `, with a planned in-service date of ${formatNanpaDate(u.plannedInService, lang)}` : "; no in-service date has been set yet"}.`,
      );
    }
    const relievedByUpcoming = new Set(facts.upcoming.flatMap((u) => [u.parent, ...(u.overlayWith ?? [])]));
    const otherRelief = facts.reliefPlanning.filter((c) => !relievedByUpcoming.has(c));
    if (otherRelief.length) {
      parts.push(
        ar
          ? `${parts.length ? "كما " : ""}تُجري NANPA تخطيطًا لتخفيف الضغط على ${joinCodes(otherRelief, lang)}، ما قد يعني كودًا جديدًا مستقبلًا.`
          : `NANPA ${parts.length ? "also " : ""}reports relief planning in progress for ${joinCodes(otherRelief, lang)}, which may lead to a new area code.`,
      );
    }
    out.push({
      question: ar ? `هل سيُضاف كود منطقة جديد في ${name}؟` : `Is ${name} getting a new area code?`,
      answer: parts.join(" "),
    });
  } else if (known) {
    out.push({
      question: ar ? `هل سيُضاف كود منطقة جديد في ${name}؟` : `Is ${name} getting a new area code?`,
      answer: ar
        ? `لا تُظهر بيانات NANPA (ملف ${formatNanpaDate(facts.source.fileDate, lang)}) أي كود جديد مخصص أو تخطيط جارٍ لتخفيف الضغط في ${name}.`
        : `NANPA's data (file dated ${formatNanpaDate(facts.source.fileDate, lang)}) shows no new code assigned and no relief planning in progress for ${name}.`,
    });
  }

  return out;
}
