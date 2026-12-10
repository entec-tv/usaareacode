import { createFileRoute } from "@tanstack/react-router";
import { Database, Layers, Radio, ShieldCheck } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/methodology")({
  component: MethodologyPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `منهجية التحقق من البيانات | ${COMPANY.name}` : `Data Verification Methodology | ${COMPANY.name}`,
      description: isAr
        ? "كيف تجمع ENTEC وتدقق بيانات NANPA و CNA وساعات الاتصال القانونية وفق هيئة الاتصالات الفيدرالية FCC."
        : "How ENTEC sources, validates, and updates North American Numbering Plan (NANPA), CNA, LERG, and FCC TCPA calling window records.",
    });
  },
});

function MethodologyPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "منهجية التحقق من البيانات" : "Data Verification Methodology"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "مصادر رسمية متزامنة مع سجلات NANPA و CNA وقواعد هيئة FCC."
              : "Sourced directly from NANPA, CNA, and FCC regulatory records."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-border/70">
            <div className="flex items-center gap-2.5 mb-2">
              <Database className="size-4 text-primary shrink-0" />
              <h2 className="font-display text-base font-bold text-foreground">
                {isAr ? "1. سجلات NANPA و CNA" : "1. NANPA & CNA Registries"}
              </h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "فهرسة الأكواد والانقسامات وتحديثات الـ Overlays مباشرة من النشرات الشهرية الرسمية في أمريكا وكندا."
                : "Monthly ingestion of NPA boundaries, overlays, and exhaustion schedules from Somos/NANPA and CNA."}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border/70">
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck className="size-4 text-primary shrink-0" />
              <h2 className="font-display text-base font-bold text-foreground">
                {isAr ? "2. قواعد TCPA للاتصال" : "2. TCPA Calling Windows"}
              </h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "حساب نافذة 8:00 ص – 9:00 م بالتوقيت المحلي (47 U.S.C. § 227) مع مراعاة التوقيت الصيفي (DST) تلقائياً."
                : "Computes 8:00 AM – 9:00 PM local legality per 47 CFR § 64.1200 using exact IANA DST transitions."}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border/70">
            <div className="flex items-center gap-2.5 mb-2">
              <Radio className="size-4 text-primary shrink-0" />
              <h2 className="font-display text-base font-bold text-foreground">
                {isAr ? "3. رصد احتيال وانجيري" : "3. Wangiri Fraud Detection"}
              </h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "تمييز أكواد الكاريبي عالية التكلفة (مثل 876، 473، 284، 809) التي تشترك في الرمز +1 وتقع خارج سقف الأسعار."
                : "Flags non-US +1 Caribbean NPAs (876, 473, 284, 809) billed at premium rates outside FCC rate caps."}
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-border/70">
            <div className="flex items-center gap-2.5 mb-2">
              <Layers className="size-4 text-primary shrink-0" />
              <h2 className="font-display text-base font-bold text-foreground">
                {isAr ? "4. المشغلون الرئيسيون" : "4. Facility Carrier Attribution"}
              </h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isAr
                ? "نسب الكود إلى شركات الاتصال ومشغلي الشبكات المسجلين لدى هيئة الاتصالات (مثل AT&T و Verizon و T-Mobile)."
                : "Maps NPAs to dominant registered wireline and wireless OCN carriers across FCC/CRTC regions."}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
