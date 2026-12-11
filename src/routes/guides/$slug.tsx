import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, Calendar, CheckCircle2, Clock, ExternalLink, HelpCircle, MapPin } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GuideBlockView, RichText, stripMarkup } from "@/components/guides/RichText";
import { useI18n } from "@/lib/i18n";
import { getGuide } from "@/data/guides";
import { AREA_CODE_MAP } from "@/data/areaCodes";
import { COMPANY } from "@/data/company";
import { STATE_BY_SLUG } from "@/lib/geo-seo";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/guides/$slug")({
  beforeLoad: ({ params }) => {
    if (!getGuide(params.slug)) throw notFound();
  },
  component: GuidePage,
  notFoundComponent: GuideNotFound,
  head: (ctx) => {
    const guide = getGuide(ctx.params.slug);
    const isAr = isArabicMatchContext(ctx);
    if (!guide) {
      return {
        meta: [
          { title: isAr ? `الدليل غير موجود | ${COMPANY.name}` : `Guide Not Found | ${COMPANY.name}` },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }
    const c = isAr ? guide.ar : guide.en;
    return buildLocaleHeadMeta({
      title: `${c.title} | ${COMPANY.name}`,
      description: c.description,
      keywords: guide.keywords.join(", "),
      ogType: "article",
      ogImage: { url: `${COMPANY.url}/og/guide/${guide.slug}.svg`, alt: c.title },
      extraMeta: [
        { property: "article:published_time", content: guide.published },
        { property: "article:modified_time", content: guide.updated },
      ],
    });
  },
});

function GuideNotFound() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-16 text-center">
        <div className="glass-panel p-10 rounded-3xl border border-border/70 space-y-4">
          <h1 className="text-2xl font-display font-bold">{isAr ? "الدليل غير موجود" : "Guide Not Found"}</h1>
          <Link to="/guides" className="btn-primary inline-flex">
            {isAr ? "كل الأدلة" : "All guides"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function GuidePage() {
  const { slug } = Route.useParams();
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const guide = getGuide(slug)!;
  const c = isAr ? guide.ar : guide.en;

  const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;
  const pageUrl = `${baseUrl}/guides/${guide.slug}`;
  const related = guide.relatedGuides.map((s) => getGuide(s)).filter((g): g is NonNullable<typeof g> => Boolean(g));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "الأدلة" : "Guides", item: `${baseUrl}/guides` },
          { "@type": "ListItem", position: 3, name: c.title, item: pageUrl },
        ],
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: c.title,
        description: c.description,
        abstract: stripMarkup(c.summary),
        inLanguage: isAr ? "ar" : "en",
        datePublished: guide.published,
        dateModified: guide.updated,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        image: `${COMPANY.url}/og/guide/${guide.slug}.svg`,
        author: { "@type": "Organization", name: COMPANY.legalName, url: COMPANY.url },
        publisher: { "@id": `${COMPANY.url}/#organization` },
        keywords: guide.keywords.join(", "),
        citation: guide.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: stripMarkup(f.a) },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
            <li>
              <Link to="/" className="hover:text-foreground transition-colors">
                {isAr ? "الرئيسية" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/guides" className="hover:text-foreground transition-colors">
                {isAr ? "الأدلة" : "Guides"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80 font-medium truncate max-w-[220px] sm:max-w-none">{c.title}</li>
          </ol>
        </nav>

        <article className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-border/70 space-y-8">
          <header className="space-y-4 pb-6 border-b border-border/60">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20">
              {isAr ? "دليل" : "Guide"}
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">{c.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="font-medium text-foreground/80">
                {isAr ? `إعداد فريق تحرير ${COMPANY.legalName}` : `By the ${COMPANY.legalName} editorial team`}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5 text-primary" />
                {isAr ? "آخر تحديث: " : "Updated "}
                <time dateTime={guide.updated}>{guide.updated}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5 text-primary" />
                {isAr ? `${guide.readMins} دقائق قراءة` : `${guide.readMins} min read`}
              </span>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-1.5">
                {isAr ? "الإجابة المختصرة" : "Short answer"}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                <RichText text={c.summary} isAr={isAr} />
              </p>
            </div>
          </header>

          <section aria-labelledby="takeaways-heading" className="space-y-3">
            <h2 id="takeaways-heading" className="font-display text-lg font-bold">
              {isAr ? "أهم النقاط" : "Key takeaways"}
            </h2>
            <ul className="space-y-2 text-sm sm:text-base text-foreground/90">
              {c.takeaways.map((t, idx) => (
                <li key={idx} className="flex gap-2">
                  <CheckCircle2 className="size-4 text-primary shrink-0 mt-1" />
                  <span>
                    <RichText text={t} isAr={isAr} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-labelledby="toc-heading" className="rounded-2xl border border-border/70 bg-card/50 p-4">
            <h2 id="toc-heading" className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-2">
              {isAr ? "محتويات الدليل" : "In this guide"}
            </h2>
            <ol className="list-decimal ps-5 space-y-1 text-sm">
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-primary">
                    {s.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="hover:text-primary">
                  {isAr ? "أسئلة شائعة" : "Frequently asked questions"}
                </a>
              </li>
            </ol>
          </nav>

          {c.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="space-y-4 scroll-mt-24">
              <h2 id={`${s.id}-h`} className="font-display text-xl sm:text-2xl font-bold">
                {s.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
                {s.blocks.map((b, idx) => (
                  <GuideBlockView key={idx} block={b} isAr={isAr} />
                ))}
              </div>
            </section>
          ))}

          <section id="faq" aria-labelledby="faq-h" className="space-y-4 scroll-mt-24 pt-6 border-t border-border/60">
            <h2 id="faq-h" className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2">
              <HelpCircle className="size-5 text-primary" />
              {isAr ? "أسئلة شائعة" : "Frequently asked questions"}
            </h2>
            <div className="space-y-4">
              {c.faq.map((f, idx) => (
                <div key={idx} className="rounded-xl border border-border/70 bg-card/50 p-4 space-y-1.5">
                  <h3 className="font-semibold text-foreground">{f.q}</h3>
                  <p className="text-sm text-foreground/85 leading-relaxed">
                    <RichText text={f.a} isAr={isAr} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {guide.relatedCodes.length > 0 && (
            <section className="pt-6 border-t border-border/60 space-y-3" aria-labelledby="codes-h">
              <h2 id="codes-h" className="text-xs font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {isAr ? "مفاتيح مذكورة في هذا الدليل" : "Area codes in this guide"}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {guide.relatedCodes.map((code) => {
                  const match = AREA_CODE_MAP[code]?.[0];
                  return (
                    <Link
                      key={code}
                      to="/$npa"
                      params={{ npa: code }}
                      className="rounded-xl border border-border/70 bg-card/70 hover:border-primary/50 p-3 transition-all block"
                    >
                      <div className="font-mono text-base font-black text-primary">{code}</div>
                      {match && (
                        <div className="text-[11px] text-muted-foreground truncate mt-0.5">
                          {match.cities[0] || match.regionName}, {match.region}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
              {guide.relatedStates && guide.relatedStates.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {guide.relatedStates.map((st) => {
                    const entry = STATE_BY_SLUG[st];
                    if (!entry) return null;
                    return (
                      <Link
                        key={st}
                        to="/state/$state"
                        params={{ state: st }}
                        className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary/15 hover:text-primary border border-border/70 text-xs font-medium transition-colors"
                      >
                        {entry.regionName} →
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          <section className="pt-6 border-t border-border/60 space-y-2" aria-labelledby="sources-h">
            <h2 id="sources-h" className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
              {isAr ? "المصادر" : "Sources"}
            </h2>
            <ul className="space-y-1.5 text-sm">
              {guide.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary"
                  >
                    <ExternalLink className="size-3.5 shrink-0" />
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground pt-2">
              {isAr
                ? "هذا الدليل معلومات عامة وليس استشارة قانونية. راجعنا كل معلومة مقابل المصادر المذكورة في تاريخ آخر تحديث. "
                : "This guide is general information, not legal advice. Each fact was checked against the sources listed as of the update date. "}
              <Link to="/methodology" className="underline underline-offset-2 hover:text-primary">
                {isAr ? "منهجية البيانات" : "Our data methodology"}
              </Link>
            </p>
          </section>
        </article>

        {related.length > 0 && (
          <section className="mt-10 space-y-4" aria-labelledby="related-h">
            <h2 id="related-h" className="font-display text-lg font-bold flex items-center gap-2">
              <BookOpen className="size-4 text-primary" />
              {isAr ? "أدلة ذات صلة" : "Related guides"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((g) => {
                const rc = isAr ? g.ar : g.en;
                return (
                  <Link
                    key={g.slug}
                    to="/guides/$slug"
                    params={{ slug: g.slug }}
                    className="glass-panel p-4 rounded-2xl border border-border/70 hover:border-primary/40 transition-all block space-y-2"
                  >
                    <h3 className="font-display text-sm font-bold line-clamp-2">{rc.title}</h3>
                    <p className="text-[11px] text-muted-foreground line-clamp-3">{rc.description}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
