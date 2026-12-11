import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarPlus, Construction } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CiteThisPage } from "@/components/site/CiteThisPage";
import { COMPANY, NANPA_FILE_DATE } from "@/data/company";
import { AREA_CODE_MAP } from "@/data/areaCodes";
import { NPA_FACTS } from "@/data/npaFacts";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

const SINCE_YEAR = 2015;
const PAGE_URL = "https://usaareacodea.com/new-area-codes";

interface NewCode {
  code: string;
  date: string;
  year: string;
  where: string;
  country: string;
  parent: string | undefined;
  overlays: string[];
}

/** Geographic codes NANPA lists as in service since SINCE_YEAR, newest first. */
const NEW_CODES: NewCode[] = Object.entries(NPA_FACTS)
  .filter(
    ([code, f]) =>
      !f.nonGeographic &&
      f.inService &&
      Number(f.inService.slice(0, 4)) >= SINCE_YEAR &&
      AREA_CODE_MAP[code],
  )
  .map(([code, f]) => {
    const a = AREA_CODE_MAP[code]![0]!;
    return {
      code,
      date: f.inService!,
      year: f.inService!.slice(0, 4),
      where: `${a.cities.slice(0, 2).join(", ")} · ${a.regionName}`,
      country: a.country,
      parent: f.parent,
      overlays: (f.overlays ?? []).filter((o) => o !== code),
    };
  })
  .sort((x, y) => y.date.localeCompare(x.date));

const YEARS = Array.from(new Set(NEW_CODES.map((c) => c.year)));

/** Codes where NANPA reports relief planning (a new code is being planned). */
const RELIEF = Object.entries(NPA_FACTS)
  .filter(([code, f]) => f.reliefPlanning && AREA_CODE_MAP[code])
  .map(([code]) => ({ code, a: AREA_CODE_MAP[code]![0]! }))
  .sort((x, y) => x.a.regionName.localeCompare(y.a.regionName) || x.code.localeCompare(y.code));

const US_COUNT = NEW_CODES.filter((c) => c.country === "US").length;

function fmtDate(d: string, isAr: boolean) {
  if (d.length === 4) return d;
  return new Date(`${d}T12:00:00Z`).toLocaleDateString(isAr ? "ar" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const Route = createFileRoute("/new-area-codes")({
  component: NewAreaCodesPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `أحدث مفاتيح المناطق الأمريكية (${SINCE_YEAR}–2026) | ${COMPANY.name}`
        : `New Area Codes in the US & Canada (${SINCE_YEAR}–2026) | ${COMPANY.name}`,
      description: isAr
        ? "قائمة بكل مفاتيح المناطق الجديدة التي دخلت الخدمة في أمريكا وكندا منذ 2015 مع تاريخ التفعيل والكود الأصلي، والمناطق التي يُخطط فيها لكود جديد — من بيانات NANPA."
        : "Every new area code put into service in the US and Canada since 2015, with in-service dates and the code each one overlays, plus areas where NANPA is planning a new code.",
    });
  },
});

function NewAreaCodesPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: `New Area Codes in the US & Canada (${SINCE_YEAR}–2026)`,
    dateModified: NANPA_FILE_DATE,
    isPartOf: { "@id": "https://usaareacodea.com/#website" },
    publisher: { "@id": "https://usaareacodea.com/#organization" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: NEW_CODES.length,
      itemListElement: NEW_CODES.slice(0, 30).map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `Area code ${c.code}`,
        url: `https://usaareacodea.com/${c.code}`,
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "أحدث مفاتيح المناطق في أمريكا وكندا" : "New Area Codes in the US & Canada"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? `دخل ${NEW_CODES.length} كوداً جغرافياً جديداً الخدمة منذ ${SINCE_YEAR} (منها ${US_COUNT} في الولايات المتحدة). معظمها "تراكب" (Overlay): كود جديد فوق المنطقة نفسها، فتبقى الأرقام القديمة كما هي ويصبح الاتصال المحلي بعشرة أرقام.`
              : `${NEW_CODES.length} new geographic area codes have entered service since ${SINCE_YEAR} (${US_COUNT} of them in the United States). Most are overlays: a new code added on top of the same area, so existing numbers keep their code and local calls need all 10 digits.`}
          </p>
          <p className="mt-3 text-[11px] text-muted-foreground font-mono">
            {isAr
              ? `المصدر: قاعدة بيانات NANPA، ملف بتاريخ ${NANPA_FILE_DATE}`
              : `Source: NANPA NPA database, file dated ${NANPA_FILE_DATE}`}
          </p>
        </div>

        {YEARS.map((year) => (
          <section key={year} className="mb-6">
            <h2 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
              <CalendarPlus className="size-4 text-primary" />
              {isAr ? `مفاتيح دخلت الخدمة في ${year}` : `New area codes in ${year}`}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border/70">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-muted/60 text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 text-start">{isAr ? "الكود" : "Code"}</th>
                    <th className="px-3 py-2 text-start">{isAr ? "المنطقة" : "Area"}</th>
                    <th className="px-3 py-2 text-start">
                      {isAr ? "تاريخ التفعيل" : "In service"}
                    </th>
                    <th className="px-3 py-2 text-start">{isAr ? "يتراكب مع" : "Overlays"}</th>
                  </tr>
                </thead>
                <tbody>
                  {NEW_CODES.filter((c) => c.year === year).map((c) => (
                    <tr key={c.code} className="border-t border-border/60">
                      <td className="px-3 py-2 font-mono font-bold">
                        <Link
                          to="/$npa"
                          params={{ npa: c.code }}
                          className="text-primary hover:underline"
                        >
                          {c.code}
                        </Link>
                      </td>
                      <td className="px-3 py-2">{c.where}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{fmtDate(c.date, isAr)}</td>
                      <td className="px-3 py-2 font-mono">
                        {c.overlays.length ? c.overlays.join(", ") : (c.parent ?? "—")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {RELIEF.length > 0 && (
          <section className="glass-panel p-5 rounded-2xl border border-border/70 mt-8">
            <h2 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
              <Construction className="size-4 text-primary" />
              {isAr ? "مناطق يُخطط فيها لكود جديد" : "Where a new area code is being planned"}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mb-3">
              {isAr
                ? 'تشير NANPA إلى أن تخطيط "الإغاثة" (إضافة كود جديد بسبب نفاد الأرقام) جارٍ لهذه المفاتيح:'
                : "NANPA reports that relief planning (adding a new code because numbers are running out) is under way for these codes:"}
            </p>
            <ul className="grid sm:grid-cols-2 gap-1.5 text-xs sm:text-sm">
              {RELIEF.map(({ code, a }) => (
                <li key={code}>
                  <Link
                    to="/$npa"
                    params={{ npa: code }}
                    className="font-mono font-bold text-primary hover:underline"
                  >
                    {code}
                  </Link>{" "}
                  – {a.cities.slice(0, 2).join(", ")}, {a.regionName}
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-6 text-xs text-muted-foreground">
          {isAr ? "تريد القائمة الكاملة كملف؟ " : "Want the full list as a file? "}
          <Link to="/area-code-data" className="text-primary hover:underline">
            {isAr
              ? "حمّل بيانات مفاتيح المناطق مجاناً (CSV / JSON)"
              : "Download the free area code dataset (CSV / JSON)"}
          </Link>
          {isAr ? " · " : " · "}
          <Link to="/state" className="text-primary hover:underline">
            {isAr ? "كل المفاتيح حسب الولاية" : "All area codes by state"}
          </Link>
        </p>

        <CiteThisPage
          url={PAGE_URL}
          title="New area codes in the US & Canada (USA Area Codes)"
          isAr={isAr}
        />
      </main>
      <Footer />
    </div>
  );
}
