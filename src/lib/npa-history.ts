/**
 * Human-readable history & facts for an area code, built only from the
 * official NANPA NPA database (src/data/npaFacts.ts). Nothing here is guessed:
 * when NANPA does not record a fact, the sentence is left out.
 */
import { NPA_FACTS, type NpaFact } from "@/data/npaFacts";

export type Lang = "en" | "ar";

const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

export function getNpaFact(code: string): NpaFact | undefined {
  return NPA_FACTS[code];
}

/** Year the code entered service, e.g. "1999". */
export function inServiceYear(fact?: NpaFact): string | undefined {
  return fact?.inService?.slice(0, 4);
}

/** "July 1, 1999" / "1 يوليو 1999", or just the year when NANPA records only the year. */
export function formatNanpaDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-");
  if (!m || !d) return y!;
  const mi = Number(m) - 1;
  return lang === "ar"
    ? `${Number(d)} ${MONTHS_AR[mi]} ${y}`
    : `${MONTHS_EN[mi]} ${Number(d)}, ${y}`;
}

const TZ_EN: Record<string, string> = {
  E: "Eastern",
  C: "Central",
  M: "Mountain",
  P: "Pacific",
  A: "Atlantic",
  AK: "Alaska",
  N: "Newfoundland",
};
const TZ_AR: Record<string, string> = {
  E: "الشرقي",
  C: "المركزي",
  M: "الجبلي",
  P: "الباسيفيكي (المحيط الهادئ)",
  A: "الأطلسي",
  AK: "ألاسكا",
  N: "نيوفاوندلاند",
};

/** Turns NANPA's TIME_ZONE field ("E", "EC", "PME", "(UTC-10)", …) into readable text. */
export function describeNanpaTimeZone(raw: string | undefined, lang: Lang): string | undefined {
  if (!raw) return undefined;
  const t = raw.trim();
  if (t === "PT/MT only for W Wendover") {
    return lang === "ar"
      ? "الباسيفيكي (والجبلي في مدينة West Wendover فقط)"
      : "Pacific (Mountain Time only in West Wendover)";
  }
  const utc = /^\(?UTC([+-]\d{1,2})\)?$/.exec(t);
  if (utc) return `UTC${utc[1]}`;
  if (t === "AK") return lang === "ar" ? `توقيت ${TZ_AR["AK"]}` : `${TZ_EN["AK"]} Time`;
  if (/^[ECMPAN]+$/.test(t)) {
    const names = t.split("").map((l) => (lang === "ar" ? TZ_AR[l] : TZ_EN[l]));
    if (lang === "ar") return `التوقيت ${names.join(" و")}`;
    return names.length === 1
      ? `${names[0]} Time`
      : `${names.join(" and ")} Time (split across zones)`;
  }
  return t;
}

export function describeLocalDialing(d: NpaFact["localDialing"], lang: Lang): string | undefined {
  if (!d) return undefined;
  if (lang === "ar") {
    return d === "7D"
      ? "7 أرقام (بدون كود المنطقة)"
      : d === "10D"
        ? "10 أرقام (كود المنطقة + الرقم)"
        : "1 + 10 أرقام";
  }
  return d === "7D"
    ? "7 digits (no area code needed)"
    : d === "10D"
      ? "10 digits (area code + number)"
      : "1 + 10 digits";
}

function joinList(items: string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  if (lang === "ar") return `${items.slice(0, -1).join("، ")} و${items[items.length - 1]}`;
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/** A short, code-specific paragraph built only from NANPA facts. */
export function buildNpaHistoryParagraph(
  code: string,
  regionName: string,
  lang: Lang,
): string | undefined {
  const f = NPA_FACTS[code];
  if (!f) return undefined;
  const parts: string[] = [];
  const isAr = lang === "ar";

  if (f.inService) {
    const when = formatNanpaDate(f.inService, lang);
    if (f.inService === "1947") {
      parts.push(
        isAr
          ? `كود المنطقة ${code} من أكواد المناطق الأصلية التي أُنشئت عام 1947 مع إطلاق خطة الترقيم لأمريكا الشمالية، ويخدم ${regionName}.`
          : `Area code ${code} is one of the original area codes created in 1947 when the North American Numbering Plan was launched, and it serves ${regionName}.`,
      );
    } else {
      const isYear = f.inService.length === 4;
      parts.push(
        isAr
          ? `دخل كود المنطقة ${code} الخدمة ${isYear ? "عام" : "في"} ${when}${f.parent ? `، وقد أُنشئ من كود المنطقة ${f.parent}` : ""}.`
          : `Area code ${code} entered service ${isYear ? "in" : "on"} ${when}${f.parent ? `, created from area code ${f.parent}` : ""}.`,
      );
    }
  } else if (f.parent) {
    parts.push(
      isAr
        ? `أُنشئ كود المنطقة ${code} من كود المنطقة ${f.parent}.`
        : `Area code ${code} was created from area code ${f.parent}.`,
    );
  }

  if (f.overlays?.length) {
    parts.push(
      isAr
        ? `يشترك اليوم في نفس النطاق الجغرافي مع ${f.overlays.length === 1 ? "الكود" : "الأكواد"} ${joinList(f.overlays, lang)} ضمن مجموعة أكواد متداخلة (overlay)، لذلك قد يحصل جيران في الحي نفسه على أكواد مختلفة.`
        : `Today it shares the same territory with ${joinList(f.overlays, lang)} as part of an overlay complex, so neighbors in the same area can have different area codes.`,
    );
  }

  if (f.children?.length) {
    const list = f.children;
    parts.push(
      isAr
        ? `ومنه نشأ لاحقًا ${list.length === 1 ? "الكود" : "الأكواد"} ${joinList(list, lang)}.`
        : `Over time, ${list.length === 1 ? "area code" : "area codes"} ${joinList(list, lang)} ${list.length === 1 ? "was" : "were"} created from it.`,
    );
  }

  const dial = f.localDialing;
  if (dial && !f.nonGeographic) {
    parts.push(
      isAr
        ? dial === "7D"
          ? `المكالمات المحلية داخل ${code} تُطلب بـ 7 أرقام حسب سجلات NANPA.`
          : `المكالمات المحلية داخل ${code} تتطلب طلب ${dial === "10D" ? "10 أرقام" : "1 + 10 أرقام"} حسب سجلات NANPA.`
        : dial === "7D"
          ? `Local calls within ${code} can be dialed with 7 digits, according to NANPA.`
          : `Local calls within ${code} require ${dial === "10D" ? "10-digit" : "1 + 10-digit"} dialing, according to NANPA.`,
    );
  }

  if (f.reliefPlanning) {
    parts.push(
      isAr
        ? `تُجري NANPA حاليًا تخطيطًا لتخفيف الضغط على هذا الكود، أي أن كود منطقة جديد قد يُضاف للمنطقة مستقبلًا.`
        : `NANPA reports that relief planning is in progress for ${code}, meaning a new area code may be added to this region.`,
    );
  }

  return parts.length ? parts.join(" ") : undefined;
}

/** FAQ entry "When was area code X introduced?" — only when NANPA records the date. */
export function buildIntroducedFaq(code: string): { question: string; answer: string } | undefined {
  const f = NPA_FACTS[code];
  if (!f?.inService) return undefined;
  const when = formatNanpaDate(f.inService, "en");
  const isYear = f.inService.length === 4;
  let answer =
    f.inService === "1947"
      ? `Area code ${code} has been in service since 1947. It is one of the original North American area codes.`
      : `Area code ${code} went into service ${isYear ? "in" : "on"} ${when}, according to the North American Numbering Plan Administrator (NANPA).`;
  if (f.parent) answer += ` It was created from area code ${f.parent}.`;
  if (f.children?.length)
    answer += ` Area codes later created from ${code}: ${f.children.join(", ")}.`;
  return { question: `When was area code ${code} introduced?`, answer };
}
