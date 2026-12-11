import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Database, Mail, Scale, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SocialLinks } from "@/components/site/SocialLinks";
import { COMPANY } from "@/data/company";
import { STATS } from "@/data/areaCodes";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `من نحن | ${COMPANY.name}` : `About Us | ${COMPANY.name} USA Area Codes`,
      description: isAr
        ? "من يدير موقع مفاتيح المناطق الأمريكية، ومن أين تأتي بياناته، وكيف نصحح الأخطاء ونموّل الموقع."
        : "Who runs this USA area code site, where its data comes from, how we correct mistakes, and how the site is funded.",
    });
  },
});

function Card({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/70">
      <div className="flex items-center gap-2.5 mb-2.5">
        <span className="size-8 rounded-xl bg-primary/15 text-primary grid place-items-center shrink-0">{icon}</span>
        <h2 className="font-display text-base sm:text-lg font-bold text-foreground">{title}</h2>
      </div>
      <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-2">{children}</div>
    </section>
  );
}

const link = "text-primary hover:underline";

function AboutPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://usaareacodea.com/about#webpage",
    url: "https://usaareacodea.com/about",
    name: "About ENTEC",
    inLanguage: isAr ? "ar" : "en-US",
    isPartOf: { "@id": "https://usaareacodea.com/#website" },
    about: { "@id": "https://usaareacodea.com/#organization" },
    mainEntity: { "@id": "https://usaareacodea.com/#organization" },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="size-16 sm:size-20 mx-auto mb-4 rounded-2xl p-1 bg-gradient-to-br from-cyan-500/30 via-primary/20 to-indigo-600/30 border border-cyan-400/40 overflow-hidden">
            <img src="/entec-logo.webp" alt="ENTEC logo" width={80} height={80} className="w-full h-full object-cover rounded-[14px]" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gradient mb-2.5">
            {isAr ? "من نحن" : "About ENTEC"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? `${COMPANY.legalName}، ومقرها مالفرن في ولاية بنسلفانيا، تدير ${COMPANY.canonicalDomain}: مرجع مجاني لمعرفة مكان أي كود منطقة في أمريكا الشمالية، ووقته المحلي، وهل الاتصال به الآن مناسب.`
              : `${COMPANY.legalName}, based in Malvern, Pennsylvania, runs ${COMPANY.canonicalDomain}, a free reference for finding where any North American area code is, what time it is there, and whether it's a reasonable time to call.`}
          </p>
        </div>

        <div className="space-y-4">
          <Card icon={<BookOpen className="size-4" />} title={isAr ? "ماذا يقدّم الموقع" : "What the site does"}>
            <p>
              {isAr
                ? `لكل كود من ${STATS.totalCodes} كوداً نغطيها في الولايات المتحدة وكندا والكاريبي والأكواد المجانية صفحة خاصة تذكر الولاية أو المقاطعة، والمدن الرئيسية، والمنطقة الزمنية، والوقت المحلي الآن، وتاريخ دخول الكود الخدمة، والأكواد المتراكبة معه. وهناك أدوات مجانية لاستخراج الأرقام من نص، وتحويل الوقت بين المناطق.`
                : `Each of the ${STATS.totalCodes} codes we cover in the US, Canada, the Caribbean and toll-free has its own page with the state or province, main cities, time zone, current local time, the date the code entered service, and the codes that overlay it. Free tools let you pull phone numbers out of text and convert times between zones.`}
            </p>
            <p>
              {isAr
                ? "الموقع لا يكشف هوية صاحب رقم معيّن ولا يبيع بيانات أشخاص. هو يخبرك بمعلومات الكود فقط."
                : "The site does not identify who owns a specific number and does not sell personal data. It tells you about the area code only."}
            </p>
          </Card>

          <Card icon={<Database className="size-4" />} title={isAr ? "من أين تأتي البيانات" : "Where the data comes from"}>
            <p>
              {isAr ? (
                <>
                  المصدر الأساسي هو قاعدة بيانات الأكواد الرسمية من{" "}
                  <a href="https://www.nanpa.com" target="_blank" rel="noopener noreferrer" className={link}>
                    NANPA
                  </a>
                  ، الجهة المسؤولة عن خطة الترقيم في أمريكا الشمالية. المناطق الزمنية من قاعدة IANA، وساعات الاتصال من قواعد هيئة الاتصالات الفيدرالية FCC. التفاصيل الكاملة وتاريخ آخر تحديث في صفحة{" "}
                  <Link to="/methodology" className={link}>
                    مصادر البيانات والمنهجية
                  </Link>
                  .
                </>
              ) : (
                <>
                  The primary source is the official area code database from{" "}
                  <a href="https://www.nanpa.com" target="_blank" rel="noopener noreferrer" className={link}>
                    NANPA
                  </a>
                  , the body that administers the North American Numbering Plan. Time zones come from the IANA database and calling-hour rules from the FCC. Full details and the last update date are on our{" "}
                  <Link to="/methodology" className={link}>
                    Data Sources &amp; Methodology
                  </Link>{" "}
                  page.
                </>
              )}
            </p>
          </Card>

          <Card icon={<ShieldCheck className="size-4" />} title={isAr ? "معاييرنا في التحرير" : "Editorial standards"}>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>
                {isAr
                  ? "لا ننشر تاريخاً أو رقماً عن كود إلا إذا كان موجوداً في مصدر رسمي."
                  : "We only publish a date or figure about a code if it appears in an official source."}
              </li>
              <li>
                {isAr
                  ? "نذكر حدود البيانات بوضوح، مثل أن الكود لا يحدد شركة رقم معيّن لأن الأرقام تُنقل بين الشركات."
                  : "We state the limits of the data plainly; for example, an area code does not tell you a number's carrier, because numbers are ported."}
              </li>
              <li>
                {isAr
                  ? "نصحح الأخطاء عند التحقق منها ونسجّل التغييرات المهمة في سجل التحديثات."
                  : "We correct errors once verified and note significant changes in the update log."}
              </li>
              <li>
                {isAr
                  ? "تحذيرات الاحتيال تخص الكود كاملاً ولا تتهم رقماً بعينه."
                  : "Fraud warnings apply to a code as a whole and never accuse a specific number."}
              </li>
            </ul>
          </Card>

          <Card icon={<Scale className="size-4" />} title={isAr ? "كيف يُموَّل الموقع" : "How the site is funded"}>
            <p>
              {isAr ? (
                <>
                  الموقع مجاني ويُموَّل من إعلانات Google AdSense. الإعلانات لا تؤثر على المعلومات المنشورة. تفاصيل ما يجمعه الموقع في{" "}
                  <Link to="/privacy" className={link}>
                    سياسة الخصوصية
                  </Link>
                  .
                </>
              ) : (
                <>
                  The site is free and funded by Google AdSense ads. Advertisers have no say over the information we publish. What the site collects is explained in our{" "}
                  <Link to="/privacy" className={link}>
                    Privacy Policy
                  </Link>
                  .
                </>
              )}
            </p>
          </Card>
        </div>

        <div className="mt-6 glass-panel p-5 sm:p-6 rounded-2xl border border-primary/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-foreground">
              {isAr ? "وجدت خطأ أو لديك سؤال؟" : "Spotted an error or have a question?"}
            </h2>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 text-primary hover:underline text-xs font-mono font-medium">
              <Mail className="size-3.5" />
              <span>{COMPANY.email}</span>
            </a>
            <SocialLinks className="pt-2" />
          </div>
          <Link to="/contact" className="btn-primary text-xs px-4 py-2 shrink-0">
            <span>{isAr ? "راسلنا" : "Contact us"}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
