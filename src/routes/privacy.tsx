import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `سياسة الخصوصية | ${COMPANY.name}` : `Privacy Policy | ${COMPANY.name}`,
      description: isAr
        ? "اقرأ سياسة الخصوصية وحماية البيانات لمنصة ENTEC وكيفية معالجة قوائم الأرقام محلياً."
        : "Read ENTEC's Privacy & Data Protection Policy detailing how lookup queries, client-side bulk processing, and telemetry are handled.",
    });
  },
});

function PrivacyPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-xs text-muted-foreground">
            {isAr ? "سارية منذ: 1 يناير 2026" : "Effective: January 1, 2026"}
          </p>
        </div>

        <div className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-border/70 space-y-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "1. نظرة عامة" : "1. Overview"}
            </h2>
            <p>
              {isAr
                ? `تلتزم ENTEC (${COMPANY.address}) بالشفافية في معالجة بيانات الاستعلام عند استخدام أدوات البحث.`
                : `ENTEC (${COMPANY.address}) handles telecommunications lookup queries with transparency and strict data minimization.`}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "2. خصوصية الفحص المحلي" : "2. Client-Side Privacy"}
            </h2>
            <p>
              {isAr
                ? "تُعالج قوائم الأرقام في الفحص المجمع داخل المتصفح محلياً دون تخزينها أو بيعها أو مشاركتها."
                : "Bulk Extractor lists and instant lookups run locally in your browser whenever possible. We do not store, log, or sell submitted phone lists."}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "3. القياسات الإحصائية" : "3. Aggregated Telemetry"}
            </h2>
            <p>
              {isAr
                ? "نجمع فقط إحصاءات مجهولة المصدر (مثل معدل استخدام الأكواد والأداء) لتحسين سرعة الخدمة."
                : "We collect only anonymized, aggregated performance telemetry (such as area code demand and latency) to maintain cache accuracy."}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "4. التواصل" : "4. Privacy Contact"}
            </h2>
            <p>
              {isAr ? "للاستفسارات: " : "Questions? Email "}
              <a href={`mailto:${COMPANY.email}`} className="text-primary hover:underline font-mono">
                {COMPANY.email}
              </a>
              {" · "}
              <Link to="/contact" className="text-primary hover:underline">
                {isAr ? "نموذج التواصل" : "Contact Form"}
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
