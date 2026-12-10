import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BulkExtractorTab } from "@/components/tools/BulkExtractorTab";
import { useI18n } from "@/lib/i18n";
import { COMPANY } from "@/data/company";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/extractor")({
  component: ExtractorPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `استخراج وتنظيف أرقام الهواتف بالجملة وفحص TCPA | ${COMPANY.name}`
        : `Bulk Phone Number Extractor & TCPA List Cleanser | ${COMPANY.name}`,
      description: isAr
        ? "استخرج أرقام الهواتف الأمريكية والكندية من ملفات Excel و CSV و Word وتحقق فوراً من الولاية وساعات TCPA ومخاطر الاحتيال محلياً في متصفحك."
        : "Extract, validate, and normalize US & Canadian phone numbers from text, CSV, Excel, and Word docs with live TCPA curfew & fraud risk checks in your browser.",
      keywords: isAr
        ? "استخراج ارقام الهواتف, فحص قوائم ارقام امريكية, تنظيف ارقام CSV, امتثال TCPA"
        : "bulk phone number extractor, CSV phone list cleaner, TCPA list scrubber, area code extractor, Wangiri phone check",
    });
  },
});

function ExtractorPage() {
  const { lang, t } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-8 sm:py-10 space-y-5">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
                <ArrowLeft className="size-3.5 rtl:rotate-180" />
                <span>{isAr ? "الرئيسية" : "Home"}</span>
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground font-semibold">
              {isAr ? "مستخرج الأرقام المجمع" : "Bulk Extractor"}
            </li>
          </ol>
        </nav>

        <BulkExtractorTab isAr={isAr} t={t} headingAs="h1" />
      </main>

      <Footer />
    </div>
  );
}
