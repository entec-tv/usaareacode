import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Clock, Database, History, Layers, Mail, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY, NANPA_FILE_DATE } from "@/data/company";
import { STATS } from "@/data/areaCodes";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

/** Last time this page's description of the data was reviewed. */
const PAGE_UPDATED = "2026-12-11";

export const Route = createFileRoute("/methodology")({
  component: MethodologyPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `مصادر البيانات والمنهجية | ${COMPANY.name}` : `Data Sources & Methodology | ${COMPANY.name}`,
      description: isAr
        ? "من أين تأتي بيانات مفاتيح المناطق في الموقع: قاعدة بيانات NANPA الرسمية، المناطق الزمنية IANA، وقواعد FCC لساعات الاتصال، مع تاريخ آخر تحديث وحدود البيانات."
        : "Where our area code data comes from: the official NANPA NPA database, IANA time zones, and FCC calling-hour rules, with the last update date and known limits.",
    });
  },
});

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/70">
      <div className="flex items-center gap-2.5 mb-2.5">
        <span className="text-primary shrink-0">{icon}</span>
        <h2 className="font-display text-base sm:text-lg font-bold text-foreground">{title}</h2>
      </div>
      <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-2">{children}</div>
    </section>
  );
}

const ext = "text-primary hover:underline";

function MethodologyPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://usaareacodea.com/methodology#webpage",
    url: "https://usaareacodea.com/methodology",
    name: "Data Sources & Methodology",
    dateModified: PAGE_UPDATED,
    inLanguage: isAr ? "ar" : "en-US",
    isPartOf: { "@id": "https://usaareacodea.com/#website" },
    publisher: { "@id": "https://usaareacodea.com/#organization" },
    citation: [
      { "@type": "Dataset", name: "NANPA NPA Database", url: "https://www.nanpa.com", dateModified: NANPA_FILE_DATE },
      { "@type": "Dataset", name: "IANA Time Zone Database", url: "https://www.iana.org/time-zones" },
      { "@type": "Legislation", name: "47 CFR § 64.1200", url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200" },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "مصادر البيانات والمنهجية" : "Data Sources & Methodology"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "شرح صريح لمصدر كل معلومة على الموقع، ومتى حُدّثت، وما لا تستطيع البيانات قوله."
              : "A plain account of where each piece of information on this site comes from, when it was last updated, and what it cannot tell you."}
          </p>
          <p className="mt-3 text-[11px] text-muted-foreground font-mono">
            {isAr ? `آخر مراجعة: ${PAGE_UPDATED} · ملف NANPA بتاريخ: ${NANPA_FILE_DATE}` : `Last reviewed: ${PAGE_UPDATED} · NANPA file date: ${NANPA_FILE_DATE}`}
          </p>
        </div>

        <div className="space-y-4">
          <Section icon={<Database className="size-4" />} title={isAr ? "1. قاعدة بيانات NANPA (المصدر الأساسي)" : "1. NANPA NPA database (primary source)"}>
            <p>
              {isAr ? (
                <>
                  مفاتيح المناطق في أمريكا الشمالية تديرها جهة رسمية واحدة هي{" "}
                  <a href="https://www.nanpa.com" target="_blank" rel="noopener noreferrer" className={ext}>
                    إدارة خطة الترقيم لأمريكا الشمالية (NANPA)
                  </a>
                  . نحمّل ملف قاعدة بيانات المفاتيح (NPA Database) الرسمي بصيغة CSV، ونبني منه آلياً قسم "التاريخ والحقائق" في صفحة كل كود.
                </>
              ) : (
                <>
                  Area codes in North America are administered by a single official body, the{" "}
                  <a href="https://www.nanpa.com" target="_blank" rel="noopener noreferrer" className={ext}>
                    North American Numbering Plan Administrator (NANPA)
                  </a>
                  . We download NANPA's official NPA Database export (CSV) and generate each code page's "History &amp; Facts" section from it with a script.
                </>
              )}
            </p>
            <p>
              {isAr
                ? "من هذا الملف نأخذ: هل الكود في الخدمة، تاريخ دخوله الخدمة، الكود الأصلي الذي انقسم منه، الأكواد المتراكبة (Overlay) معه، والمنطقة الزمنية المسجلة. لا نضيف تواريخ أو حقائق غير موجودة في الملف؛ إذا لم تسجّل NANPA معلومة، لا نعرضها."
                : "From that file we take: whether a code is in service, its in-service date, the parent code it was split from, the codes that overlay it, and the time zone NANPA records. We do not add dates or facts that are not in the file; if NANPA doesn't record something, we don't show it."}
            </p>
            <p>
              {isAr
                ? `الموقع يغطي حالياً ${STATS.totalCodes} كوداً في الولايات المتحدة وكندا والكاريبي، إضافة إلى الأكواد المجانية. عند كل تحديث نقارن قائمتنا بالملف، فنحذف الأكواد غير المخصصة ونضيف الجديدة.`
                : `The site currently covers ${STATS.totalCodes} codes across the United States, Canada and the Caribbean, plus toll-free codes. Each update, we compare our list against the file, remove codes that are not assigned, and add new ones.`}
            </p>
          </Section>

          <Section icon={<Clock className="size-4" />} title={isAr ? "2. المناطق الزمنية والوقت المحلي" : "2. Time zones and local time"}>
            <p>
              {isAr ? (
                <>
                  نربط كل كود بمنطقة زمنية من{" "}
                  <a href="https://www.iana.org/time-zones" target="_blank" rel="noopener noreferrer" className={ext}>
                    قاعدة IANA
                  </a>{" "}
                  حسب مدينته الرئيسية، ونطابقها مع حقل المنطقة الزمنية في ملف NANPA. الوقت المحلي والتوقيت الصيفي يحسبهما متصفحك مباشرة.
                </>
              ) : (
                <>
                  Each code is mapped to an{" "}
                  <a href="https://www.iana.org/time-zones" target="_blank" rel="noopener noreferrer" className={ext}>
                    IANA time zone
                  </a>{" "}
                  based on its main city, cross-checked against NANPA's time zone field. Local time and daylight saving are calculated by your browser.
                </>
              )}
            </p>
            <p>
              {isAr
                ? "بعض الأكواد تمتد على منطقتين زمنيتين (مثل أجزاء من إنديانا وكنتاكي وتينيسي وتكساس). في هذه الحالة نعرض منطقة المدينة الرئيسية ونذكر أن أجزاء من الكود في منطقة أخرى."
                : "Some codes span two time zones (parts of Indiana, Kentucky, Tennessee and Texas, for example). For those we show the zone of the main city and note that parts of the code are in another zone."}
            </p>
          </Section>

          <Section icon={<ShieldCheck className="size-4" />} title={isAr ? "3. ساعات الاتصال المسموحة (TCPA)" : "3. Permitted calling hours (TCPA)"}>
            <p>
              {isAr ? (
                <>
                  مؤشر "مسموح بالاتصال الآن" يعتمد على قاعدة هيئة الاتصالات الفيدرالية{" "}
                  <a href="https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200" target="_blank" rel="noopener noreferrer" className={ext}>
                    47 CFR § 64.1200
                  </a>{" "}
                  التي تمنع مكالمات التسويق قبل 8 صباحاً وبعد 9 مساءً بتوقيت المتلقي. هذا مؤشر معلوماتي وليس استشارة قانونية، وقد تفرض بعض الولايات ساعات أضيق.
                </>
              ) : (
                <>
                  The "OK to call now" indicator follows the FCC rule{" "}
                  <a href="https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200" target="_blank" rel="noopener noreferrer" className={ext}>
                    47 CFR § 64.1200
                  </a>
                  , which bars telemarketing calls before 8 AM or after 9 PM at the called party's location. It is informational, not legal advice, and some states set narrower hours.
                </>
              )}
            </p>
          </Section>

          <Section icon={<Layers className="size-4" />} title={isAr ? "4. المدن والمشغّل التاريخي" : "4. Cities and incumbent carrier"}>
            <p>
              {isAr
                ? "المدن المذكورة لكل كود هي أكبر المدن أو أشهرها في منطقته، وليست قائمة كاملة. خانة \"المشغّل التاريخي\" تذكر شركة الهاتف الأرضي التقليدية في تلك المنطقة؛ وهي لا تعني أن رقماً معيناً تابع لها، لأن الأرقام تُنقل بين الشركات باستمرار."
                : "The cities listed for each code are its largest or best-known cities, not a complete list. The \"Incumbent Carrier\" field names the traditional local phone company for that region; it does not tell you which carrier a specific number uses, because numbers are ported between carriers all the time."}
            </p>
          </Section>

          <Section icon={<AlertTriangle className="size-4" />} title={isAr ? "5. تحذيرات الاحتيال" : "5. Fraud warnings"}>
            <p>
              {isAr ? (
                <>
                  بعض أكواد الكاريبي (مثل 876 و809 و473 و284) تبدو كأرقام أمريكية لأنها تبدأ بـ +1، لكنها دولية وقد تُحتسب بسعر مرتفع. نعلّم هذه الأكواد بتحذير استناداً إلى{" "}
                  <a href="https://www.consumer.ftc.gov/blog/2019/05/get-one-ring-call-dont-call-back" target="_blank" rel="noopener noreferrer" className={ext}>
                    إرشادات لجنة التجارة الفيدرالية (FTC)
                  </a>{" "}
                  حول احتيال "الرنة الواحدة". التحذير يخص الكود كله ولا يعني أن رقماً بعينه احتيالي.
                </>
              ) : (
                <>
                  Some Caribbean codes (such as 876, 809, 473 and 284) look domestic because they start with +1, but they are international and can be billed at high rates. We flag them following the{" "}
                  <a href="https://www.consumer.ftc.gov/blog/2019/05/get-one-ring-call-dont-call-back" target="_blank" rel="noopener noreferrer" className={ext}>
                    FTC's guidance on one-ring scams
                  </a>
                  . The warning applies to the code as a whole; it does not mean a particular number is a scam.
                </>
              )}
            </p>
          </Section>

          <Section icon={<History className="size-4" />} title={isAr ? "6. سجل التحديثات" : "6. Update log"}>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>
                <span className="font-mono text-foreground">2026-12-11</span>{" "}
                {isAr
                  ? "صفحات الولايات: إضافة تاريخ الأكواد والمناطق الزمنية وقواعد الاتصال والأكواد القادمة (451 و565 و761 وغيرها) من NANPA، وتصحيح مدن 29 كودًا متداخلًا حديثًا لتطابق منطقة الكود الأصلي حسب NANPA."
                  : "State pages: added code history, time zones, dialing rules and upcoming codes (451, 565, 761 and others) from NANPA, and corrected the cities of 29 recent overlay codes to match the territory of the code they overlay per NANPA."}
              </li>
              <li>
                <span className="font-mono text-foreground">2026-12-11</span>{" "}
                {isAr
                  ? "تصحيح المنطقة الزمنية لأكواد في تينيسي وإنديانا وكنتاكي وتكساس وفق NANPA، وإضافة ملاحظة للأكواد الممتدة على منطقتين."
                  : "Corrected time zones for codes in Tennessee, Indiana, Kentucky and Texas to match NANPA, and labelled codes that span two zones."}
              </li>
              <li>
                <span className="font-mono text-foreground">2026-12-11</span>{" "}
                {isAr
                  ? "حذف 328 و675 (غير مخصصين لدى NANPA) وإضافة 465 و471 و483 و729 و975."
                  : "Removed 328 and 675 (not assigned per NANPA) and added 465, 471, 483, 729 and 975."}
              </li>
              <li>
                <span className="font-mono text-foreground">2026-12-10</span>{" "}
                {isAr
                  ? "إضافة تاريخ دخول الخدمة والكود الأصلي والأكواد المتراكبة لكل كود من ملف NANPA بتاريخ 2026-12-10."
                  : "Added in-service dates, parent codes and overlays for every code from the NANPA file dated 2026-12-10."}
              </li>
            </ul>
            <p>
              {isAr
                ? "نراجع ملف NANPA عند صدور أكواد جديدة أو مرة كل شهر على الأقل."
                : "We re-check the NANPA file when new codes are announced, and at least once a month."}
            </p>
          </Section>

          <Section icon={<Mail className="size-4" />} title={isAr ? "7. وجدت خطأ؟" : "7. Found an error?"}>
            <p>
              {isAr ? "إذا رأيت معلومة غير صحيحة، راسلنا على " : "If you spot something wrong, email "}
              <a href={`mailto:${COMPANY.email}`} className={`${ext} font-mono`}>
                {COMPANY.email}
              </a>{" "}
              {isAr ? "أو عبر " : "or use the "}
              <Link to="/contact" className={ext}>
                {isAr ? "نموذج التواصل" : "contact form"}
              </Link>
              {isAr
                ? "، مع رقم الكود ومصدر المعلومة الصحيحة إن أمكن. نتحقق منها مقابل NANPA ونصححها."
                : ", with the area code and a source for the correct information if you have one. We check it against NANPA and fix it."}
            </p>
          </Section>
        </div>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
