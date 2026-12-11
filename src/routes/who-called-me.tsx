import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquareWarning, PhoneCall, ShieldCheck, Users } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";
import { fetchRecentReports } from "@/lib/who-called/api";
import { NumberLookupForm, RecentReportsList } from "@/components/who-called/WhoCalledWidgets";

export const Route = createFileRoute("/who-called-me")({
  loader: async () => fetchRecentReports({ data: { limit: 20 } }),
  staleTime: 60_000,
  component: WhoCalledMePage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `مين كلمني؟ ابحث عن رقم هاتف أمريكي وأبلغ عن المكالمات المزعجة | ${COMPANY.name}`
        : `Who Called Me? Look Up & Report US Phone Numbers | ${COMPANY.name}`,
      description: isAr
        ? "اتصل بك رقم أمريكي أو كندي مجهول؟ ابحث عنه واقرأ بلاغات الزوار عن الاحتيال والمكالمات الآلية والتسويق، وأضف بلاغك مجاناً ودون تسجيل."
        : "Got a call from an unknown US or Canada number? Look it up, read visitor reports about scams, robocalls and telemarketers, and add your own report. Free, no sign-up.",
      keywords: isAr
        ? "مين كلمني, من اتصل بي, البحث عن رقم هاتف, أرقام احتيال, مكالمات مزعجة"
        : "who called me, who called me from this number, reverse phone lookup, report spam number, scam call numbers, robocall lookup",
    });
  },
});

const FAQ = {
  en: [
    {
      q: "Can you tell me who owns a phone number?",
      a: "No. We never show or guess the owner's name. You see the area code's location and local time, plus what other visitors reported about calls from that number.",
    },
    {
      q: "Are the reports verified?",
      a: "They are opinions from visitors. We remove personal details automatically, hold comments with links or abusive words for review, and hide any comment that several visitors flag.",
    },
    {
      q: "The number that called me is a real business or a friend. Why is it reported?",
      a: "Scammers often fake (spoof) the caller ID of real numbers. If this is your number, use the removal request link on its page and we will review it by hand.",
    },
    {
      q: "Where else should I report a scam call?",
      a: "Report fraud to the FTC at reportfraud.ftc.gov, add your number to the Do Not Call Registry at donotcall.gov, and file robocall complaints with the FCC.",
    },
  ],
  ar: [
    {
      q: "هل تعرفون صاحب الرقم؟",
      a: "لا. لا نعرض اسم صاحب أي رقم ولا نخمّنه. نعرض موقع كود المنطقة ووقته المحلي، وما أبلغ عنه الزوار الآخرون عن مكالمات هذا الرقم.",
    },
    {
      q: "هل البلاغات موثقة؟",
      a: "هي آراء الزوار. نحذف البيانات الشخصية تلقائياً، ونحجز التعليقات التي فيها روابط أو ألفاظ مسيئة للمراجعة، ونخفي أي تعليق يبلّغ عنه عدة زوار.",
    },
    {
      q: "الرقم الذي اتصل بي لشركة حقيقية أو لصديق، فلماذا عليه بلاغات؟",
      a: "المحتالون يزيفون رقم المتصل (Spoofing) ويستخدمون أرقاماً حقيقية. إذا كان الرقم لك، استخدم رابط طلب الإزالة في صفحته وسنراجعه يدوياً.",
    },
    {
      q: "أين أبلغ أيضاً عن مكالمة احتيال؟",
      a: "أبلغ لجنة التجارة الفيدرالية FTC عبر reportfraud.ftc.gov، وسجّل رقمك في قائمة Do Not Call على donotcall.gov، وقدّم شكوى المكالمات الآلية لدى FCC.",
    },
  ],
};

function WhoCalledMePage() {
  const recent = Route.useLoaderData();
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const faq = isAr ? FAQ.ar : FAQ.en;
  const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "مين كلمني" : "Who Called Me", item: `${baseUrl}/who-called-me` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <header className="text-center space-y-3">
          <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary inline-flex items-center gap-1.5">
            <PhoneCall className="size-3.5" />
            {isAr ? "أداة مجتمعية مجانية" : "Free community tool"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient">
            {isAr ? "مين كلمني؟" : "Who Called Me?"}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {isAr
              ? "اكتب الرقم الأمريكي أو الكندي الذي اتصل بك لترى بلاغات الزوار عنه، وموقع كود المنطقة، ثم أضف تجربتك لتحذير غيرك."
              : "Enter the US or Canada number that called you to see what other people reported, where its area code is, and add your own experience to warn others."}
          </p>
        </header>

        <section className="glass-panel p-5 sm:p-7 rounded-2xl border border-border/70">
          <NumberLookupForm isAr={isAr} />
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          {[
            { icon: Users, en: "Real visitor reports, newest first", ar: "بلاغات حقيقية من الزوار، الأحدث أولاً" },
            { icon: ShieldCheck, en: "Personal details removed automatically", ar: "حذف تلقائي للبيانات الشخصية" },
            { icon: MessageSquareWarning, en: "No sign-up, takes 20 seconds", ar: "بدون تسجيل، في 20 ثانية" },
          ].map((f) => (
            <div key={f.en} className="rounded-xl border border-border/70 bg-card/60 p-4 flex items-start gap-2">
              <f.icon className="size-4 text-primary mt-0.5 shrink-0" />
              <span>{isAr ? f.ar : f.en}</span>
            </div>
          ))}
        </section>

        <section className="glass-panel p-5 sm:p-7 rounded-2xl border border-border/70 space-y-3">
          <h2 className="font-display text-lg font-bold">{isAr ? "أحدث البلاغات" : "Latest reports"}</h2>
          {recent.reports.length > 0 ? (
            <RecentReportsList reports={recent.reports} isAr={isAr} />
          ) : (
            <p className="text-sm text-muted-foreground">
              {recent.ok
                ? isAr
                  ? "لا توجد بلاغات بعد. ابحث عن الرقم الذي اتصل بك وكن أول من يبلغ."
                  : "No reports yet. Look up the number that called you and be the first to report it."
                : isAr
                  ? "تعذر تحميل البلاغات الآن."
                  : "Reports could not be loaded right now."}
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">{isAr ? "أسئلة شائعة" : "Questions"}</h2>
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-sm">{f.q}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.a}</p>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            <Link to="/terms" hash="who-called-me" className="text-primary hover:underline">
              {isAr ? "قواعد البلاغات" : "Report rules"}
            </Link>
            {" · "}
            <Link to="/privacy" className="text-primary hover:underline">
              {isAr ? "الخصوصية" : "Privacy"}
            </Link>
            {" · "}
            <Link to="/guides/$slug" params={{ slug: "how-to-report-spam-texts" }} className="text-primary hover:underline">
              {isAr ? "كيف تبلغ عن الرسائل المزعجة" : "How to report spam texts"}
            </Link>
          </p>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
