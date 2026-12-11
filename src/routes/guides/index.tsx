import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { GUIDES } from "@/data/guides";
import { COMPANY } from "@/data/company";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/guides/")({
  component: GuidesIndex,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `أدلة مفاتيح المناطق والمكالمات المجهولة | ${COMPANY.name}`
        : `Area Code Guides: Unknown Callers, Scams & Dialing | ${COMPANY.name}`,
      description: isAr
        ? "أدلة عملية موثقة بمصادر FCC وFTC: كيف تعرف المتصل من مفتاح المنطقة، والمفاتيح التي يجب الحذر منها، والأرقام المجانية، والاتصال بأمريكا من الخارج."
        : "Practical, sourced guides: identify a caller by area code, which +1 codes are international, neighbor spoofing, toll-free codes, and calling the USA from abroad.",
      keywords: isAr
        ? "مفتاح المنطقة, من اتصل بي, مفاتيح احتيال, رمز أمريكا +1, أرقام مجانية"
        : "area code guide, who called me, scam area codes, area codes to avoid, toll free area codes, call usa from abroad",
    });
  },
});

function GuidesIndex() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: isAr ? "أدلة مفاتيح المناطق" : "Area Code Guides",
    url: `${baseUrl}/guides`,
    inLanguage: isAr ? "ar" : "en",
    publisher: { "@id": `${COMPANY.url}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GUIDES.map((g, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${baseUrl}/guides/${g.slug}`,
        name: isAr ? g.ar.title : g.en.title,
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
            <BookOpen className="size-3" />
            {isAr ? "أدلة عملية" : "Practical guides"}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
            {isAr ? "أدلة مفاتيح المناطق الأمريكية" : "US Area Code Guides"}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {isAr
              ? "إجابات واضحة عن أكثر ما يسأل عنه الناس حول أرقام الهاتف الأمريكية: من اتصل بي؟ هل هذا المفتاح احتيال؟ كيف أتصل بأمريكا؟ كل دليل يعتمد على مصادر رسمية من FCC وFTC وNANPA ويرتبط بصفحات المفاتيح والولايات."
              : "Clear answers to the questions people ask most about US phone numbers: who called me, is this area code a scam, how do I dial the US? Every guide is sourced from the FCC, FTC and NANPA and links to the area code and state pages."}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GUIDES.map((g) => {
            const c = isAr ? g.ar : g.en;
            return (
              <Link
                key={g.slug}
                to="/guides/$slug"
                params={{ slug: g.slug }}
                className="glass-panel group p-5 sm:p-6 rounded-2xl border border-border/70 hover:border-primary/40 transition-all flex flex-col gap-3"
              >
                <h2 className="font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">
                  {c.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{c.description}</p>
                <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground pt-2">
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-primary" />
                    {isAr ? `${g.readMins} دقائق قراءة` : `${g.readMins} min read`}
                  </span>
                  <span className="flex items-center gap-1 text-primary font-semibold">
                    {isAr ? "اقرأ الدليل" : "Read guide"}
                    <ArrowRight className="size-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
