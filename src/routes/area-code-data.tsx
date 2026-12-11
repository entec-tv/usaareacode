import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, FileJson, FileSpreadsheet, Scale } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CiteThisPage } from "@/components/site/CiteThisPage";
import { COMPANY, NANPA_FILE_DATE } from "@/data/company";
import { buildOpenDataRows, OPEN_DATA_FILES, OPEN_DATA_LICENSE, SITE_URL } from "@/lib/open-data";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

const PAGE_URL = `${SITE_URL}/area-code-data`;
const ROWS = buildOpenDataRows();
const US_ROWS = ROWS.filter((r) => r.country === "US").length;

const COLUMNS: Array<[string, string, string]> = [
  ["area_code", "3-digit NPA", "الكود من 3 أرقام"],
  [
    "country",
    "US, CA (Canada), CARIB (Caribbean NANP) or TF (toll-free)",
    "US أو CA أو CARIB أو TF (مجاني)",
  ],
  ["region_code / region_name", "State, province or territory", "الولاية أو المقاطعة"],
  ["main_cities", "Main cities served, separated by ;", "أهم المدن، مفصولة بـ ;"],
  [
    "time_zone / time_zone_label",
    "IANA time zone and readable label",
    "المنطقة الزمنية IANA واسمها",
  ],
  ["in_service", "Date the code entered service (NANPA)", "تاريخ دخول الكود الخدمة (NANPA)"],
  ["parent_code", "Code it was split or overlaid from (NANPA)", "الكود الأصلي (NANPA)"],
  ["overlay_codes", "Other codes covering the same area", "الأكواد المتراكبة على المنطقة نفسها"],
  ["local_dialing", "7D, 10D or 1+10D local dialing (NANPA)", "طريقة الاتصال المحلي (NANPA)"],
  ["url", "Page with full details", "صفحة التفاصيل"],
];

export const Route = createFileRoute("/area-code-data")({
  component: AreaCodeDataPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `تحميل قائمة مفاتيح المناطق الأمريكية مجاناً (CSV و JSON) | ${COMPANY.name}`
        : `Free US Area Code List Download (CSV & JSON) | ${COMPANY.name}`,
      description: isAr
        ? "حمّل قائمة كاملة بمفاتيح المناطق في أمريكا وكندا والكاريبي مجاناً بصيغة CSV أو JSON: الولاية، المدن، المنطقة الزمنية، تاريخ التفعيل والأكواد المتراكبة. ترخيص CC BY 4.0."
        : "Download a free list of every US, Canada and Caribbean area code as CSV or JSON: state, cities, time zone, in-service date and overlays, from NANPA data. CC BY 4.0.",
    });
  },
});

function AreaCodeDataPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${PAGE_URL}#dataset`,
    name: "North American Area Codes (NANP) – US, Canada & Caribbean",
    description:
      "Every area code in the North American Numbering Plan with state or province, main cities, IANA time zone, in-service date, parent code, overlay codes and local dialing rule. Built from the official NANPA NPA database.",
    url: PAGE_URL,
    license: OPEN_DATA_LICENSE.url,
    isAccessibleForFree: true,
    creator: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    dateModified: NANPA_FILE_DATE,
    keywords: ["area codes", "NANP", "NPA", "US area codes", "telephone numbering", "time zones"],
    spatialCoverage: "United States, Canada and Caribbean NANP countries",
    isBasedOn: "https://www.nanpa.com",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${SITE_URL}${OPEN_DATA_FILES.csv}`,
      },
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_URL}${OPEN_DATA_FILES.json}`,
      },
    ],
  };

  const btn =
    "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90";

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
            {isAr ? "بيانات مفاتيح المناطق للتحميل مجاناً" : "Free Area Code Data Download"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? `${ROWS.length} كوداً (منها ${US_ROWS} في الولايات المتحدة) في ملف واحد جاهز للاستخدام في جداول البيانات أو البرمجة أو الأبحاث. مبني من قاعدة بيانات NANPA الرسمية ويُحدَّث عند كل تحديث للموقع.`
              : `${ROWS.length} area codes (${US_ROWS} in the United States) in one file, ready for spreadsheets, apps or research. Built from the official NANPA database and refreshed every time the site is updated.`}
          </p>
          <p className="mt-3 text-[11px] text-muted-foreground font-mono">
            {isAr ? `ملف NANPA بتاريخ ${NANPA_FILE_DATE}` : `NANPA file date ${NANPA_FILE_DATE}`}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <a href={OPEN_DATA_FILES.csv} download className={btn}>
            <FileSpreadsheet className="size-4" /> {isAr ? "تحميل CSV" : "Download CSV"}
          </a>
          <a href={OPEN_DATA_FILES.json} download className={btn}>
            <FileJson className="size-4" /> {isAr ? "تحميل JSON" : "Download JSON"}
          </a>
        </div>

        <section className="glass-panel p-5 rounded-2xl border border-border/70 mb-6">
          <h2 className="font-display text-base font-bold mb-2 flex items-center gap-2">
            <Scale className="size-4 text-primary" /> {isAr ? "الترخيص" : "License"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {isAr ? "البيانات متاحة بترخيص " : "The data is free to use under "}
            <a
              href={OPEN_DATA_LICENSE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {OPEN_DATA_LICENSE.name}
            </a>
            {isAr
              ? ': استخدمها في أي مشروع، تجاري أو غير تجاري، بشرط ذكر المصدر "USA Area Codes" مع رابط إلى usaareacodea.com.'
              : ': use it in any project, commercial or not, as long as you credit "USA Area Codes" with a link to usaareacodea.com.'}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display text-base font-bold mb-2 flex items-center gap-2">
            <Download className="size-4 text-primary" /> {isAr ? "الأعمدة" : "Columns"}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border/70">
            <table className="w-full text-xs sm:text-sm">
              <tbody>
                {COLUMNS.map(([col, en, ar]) => (
                  <tr key={col} className="border-t first:border-t-0 border-border/60">
                    <td className="px-3 py-2 font-mono whitespace-nowrap" dir="ltr">
                      {col}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{isAr ? ar : en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="font-display text-base font-bold mb-2">{isAr ? "معاينة" : "Preview"}</h2>
          <div className="overflow-x-auto rounded-xl border border-border/70" dir="ltr">
            <table className="w-full text-[11px] sm:text-xs font-mono">
              <thead className="bg-muted/60 text-muted-foreground">
                <tr>
                  {[
                    "area_code",
                    "region_name",
                    "main_cities",
                    "time_zone",
                    "in_service",
                    "overlay_codes",
                  ].map((h) => (
                    <th key={h} className="px-2 py-1.5 text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.slice(0, 8).map((r) => (
                  <tr key={r.area_code} className="border-t border-border/60">
                    <td className="px-2 py-1.5">
                      <Link
                        to="/$npa"
                        params={{ npa: r.area_code }}
                        className="text-primary hover:underline"
                      >
                        {r.area_code}
                      </Link>
                    </td>
                    <td className="px-2 py-1.5">{r.region_name}</td>
                    <td className="px-2 py-1.5">{r.main_cities}</td>
                    <td className="px-2 py-1.5">{r.time_zone}</td>
                    <td className="px-2 py-1.5">{r.in_service}</td>
                    <td className="px-2 py-1.5">{r.overlay_codes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="text-xs text-muted-foreground">
          {isAr ? "تحتاج أداة بحث جاهزة لموقعك؟ " : "Need a ready-made lookup box for your site? "}
          <Link to="/embed" className="text-primary hover:underline">
            {isAr ? "أداة التضمين المجانية" : "Use the free embeddable widget"}
          </Link>
          {" · "}
          <Link to="/methodology" className="text-primary hover:underline">
            {isAr ? "مصادر البيانات" : "How the data is built"}
          </Link>
        </p>

        <CiteThisPage url={PAGE_URL} title="Area code data: USA Area Codes" isAr={isAr} />
      </main>
      <Footer />
    </div>
  );
}
