import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { TimeConverterTab } from "@/components/tools/TimeConverterTab";
import { useI18n } from "@/lib/i18n";
import { COMPANY } from "@/data/company";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/converter")({
  component: ConverterPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `محول التوقيت بين أمريكا ومصر والعالم وساعات TCPA | ${COMPANY.name}`
        : `US & Global Timezone Converter for TCPA Calling | ${COMPANY.name}`,
      description: isAr
        ? "محول توقيت فوري لمراكز الاتصال والشركات بين الدول العربية والولايات المتحدة مع فحص ساعات الاتصال القانونية TCPA."
        : "Free US & Global cross-timezone converter for call centers and remote teams. Align meetings and check TCPA safe calling windows in real time.",
      keywords: isAr
        ? "تحويل التوقيت الأمريكي, فرق التوقيت مع أمريكا, ساعات الاتصال TCPA"
        : "US timezone converter, EST to PST, TCPA calling hours converter, call center timezone tool",
    });
  },
});

function ConverterPage() {
  const { lang, t } = useI18n();
  const isAr = lang === "ar";
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 py-8 sm:py-12 animate-in fade-in duration-300">
        <TimeConverterTab
          t={t}
          isAr={isAr}
          headingAs="h1"
          onNavigateLookup={(code) => {
            navigate({ to: "/", search: { tab: "lookup" } });
            // In a real implementation we would pass the code somehow, maybe via state or another route parameter.
          }}
        />
      </main>

      <Footer />
    </div>
  );
}
