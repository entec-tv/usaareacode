import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe, Mail, Radio, Shield } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `عن ENTEC | منصة ذكاء الاتصالات` : `About Us | ${COMPANY.name} Phone Intelligence`,
      description: isAr
        ? "تعرف على مهمة ENTEC في توفير بيانات مفاتيح المناطق بأمريكا الشمالية، امتثال TCPA، ورصد احتيال وانجيري."
        : "Learn about ENTEC's mission to provide authoritative North American Numbering Plan (NANP) intelligence, area code lookups, and robocall fraud mitigation.",
      keywords: isAr
        ? "عن ENTEC, ذكاء الاتصالات, مفاتيح أمريكا, التحقق من الأرقام"
        : "about ENTEC, phone intelligence company, NANP data provider, area code lookup company",
    });
  },
});

function AboutPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8 sm:py-12">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="size-16 sm:size-20 mx-auto mb-4 rounded-2xl p-1 bg-gradient-to-br from-cyan-500/30 via-primary/20 to-indigo-600/30 border border-cyan-400/40 shadow-[0_0_25px_rgba(6,182,212,0.3)] overflow-hidden">
            <img src="/entec-logo.webp" alt="ENTEC Logo" className="w-full h-full object-cover rounded-[14px]" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-gradient mb-2.5">
            {isAr ? "عن ENTEC" : "About ENTEC"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "منصة ذكاء اتصالات للتحقق الفوري من مفاتيح مناطق أمريكا الشمالية والامتثال الزمني وكشف الاحتيال."
              : "Real-time North American numbering intelligence, TCPA window validation, and toll-fraud detection."}
          </p>
        </div>

        {/* Core Mission Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 sm:mb-10">
          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border/70">
            <div className="size-9 rounded-xl bg-primary/15 text-primary grid place-items-center mb-3">
              <Shield className="size-4" />
            </div>
            <h2 className="font-display text-base font-bold text-foreground mb-1.5">
              {isAr ? "امتثال TCPA" : "TCPA Compliance"}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "نوافذ اتصال قانونية (8 ص – 9 م) محسوبة بالثانية حسب توقيت كل كود."
                : "Exact local calling-window status (8 AM – 9 PM) aligned with FCC rules."}
            </p>
          </div>

          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border/70">
            <div className="size-9 rounded-xl bg-primary/15 text-primary grid place-items-center mb-3">
              <Radio className="size-4" />
            </div>
            <h2 className="font-display text-base font-bold text-foreground mb-1.5">
              {isAr ? "كشف احتيال وانجيري" : "Fraud Interception"}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "تحذير فوري من أكواد الكاريبي عالية الرسوم ومكالمات الرنة الواحدة."
                : "Instant risk flagging for high-fee offshore NPAs and one-ring Wangiri traps."}
            </p>
          </div>

          <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-border/70">
            <div className="size-9 rounded-xl bg-primary/15 text-primary grid place-items-center mb-3">
              <Globe className="size-4" />
            </div>
            <h2 className="font-display text-base font-bold text-foreground mb-1.5">
              {isAr ? "تغطية أمريكا الشمالية" : "NANP Coverage"}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "أكثر من 400 كود منطقة في أمريكا وكندا وفق بيانات NANPA و CRTC."
                : "400+ active US & Canadian area codes synced with NANPA and CRTC registries."}
            </p>
          </div>
        </div>

        {/* Operations & Support Contact */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-primary/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-foreground">
              {isAr ? "الدعم والتواصل المباشر" : "Direct Support"}
            </h2>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-2 text-primary hover:underline text-xs font-mono font-medium"
            >
              <Mail className="size-3.5" />
              <span>{COMPANY.email}</span>
            </a>
          </div>

          <Link to="/contact" className="btn-primary text-xs px-4 py-2 shrink-0">
            <span>{isAr ? "راسلنا الآن" : "Contact Team"}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
