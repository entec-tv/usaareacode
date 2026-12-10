import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Calendar, Clock, Loader2, MapPin, User } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { fetchArticleBySlug } from "@/lib/collections";
import { isFirebaseConfigured } from "@/lib/firebase";
import { getPost, POSTS } from "@/data/blog";
import { AREA_CODE_MAP } from "@/data/areaCodes";
import { COMPANY } from "@/data/company";
import { STATE_BY_SLUG } from "@/lib/geo-seo";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPostPage,
  head: (ctx) => {
    const { slug } = ctx.params;
    const isAr = isArabicMatchContext(ctx);
    const post = getPost(slug);

    if (!post) {
      return {
        meta: [
          { title: isAr ? `مقال بحثي | ${COMPANY.name}` : `Research Article | ${COMPANY.name}` },
          {
            name: "description",
            content: isAr
              ? "أبحاث وتحليلات شبكات الاتصالات والترقيم من ENTEC."
              : "Telecommunications intelligence research and regulatory analysis from ENTEC.",
          },
          ...(!isFirebaseConfigured ? [{ name: "robots", content: "noindex, follow" }] : []),
        ],
      };
    }

    const localizedTitle = isAr && post.titleAr ? post.titleAr : post.title;
    const localizedExcerpt = isAr && post.excerptAr ? post.excerptAr : post.excerpt;
    const title = `${localizedTitle} | ${COMPANY.name}`;

    return buildLocaleHeadMeta({
      title,
      description: localizedExcerpt,
      keywords: [...post.tags, post.category, "NANP", "ENTEC"].join(", "),
      ogType: "article",
      ogImage: {
        url: `${COMPANY.url}/og/blog/${post.slug}.svg`,
        alt: localizedTitle,
      },
      extraMeta: [{ property: "article:published_time", content: post.date }],
    });
  },
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const staticPost = getPost(slug);

  const { data: remotePost, isLoading } = useQuery({
    queryKey: ["articleBySlug", slug],
    queryFn: () => fetchArticleBySlug(slug),
    enabled: isFirebaseConfigured && !staticPost,
  });

  const article = staticPost
    ? {
        title: isAr && staticPost.titleAr ? staticPost.titleAr : staticPost.title,
        slug: staticPost.slug,
        excerpt: isAr && staticPost.excerptAr ? staticPost.excerptAr : staticPost.excerpt,
        date: staticPost.date,
        author: staticPost.author,
        tags: staticPost.tags,
        readMins: staticPost.readMins,
        relatedCodes: staticPost.relatedCodes,
        relatedStates: staticPost.relatedStates ?? ([] as string[]),
        bodyParagraphs:
          isAr && staticPost.bodyAr && staticPost.bodyAr.length > 0
            ? staticPost.bodyAr
            : staticPost.body,
        htmlContent: null as string | null,
        coverImage: undefined as string | undefined,
      }
    : remotePost
      ? {
          title: remotePost.title,
          slug: remotePost.slug,
          excerpt: remotePost.excerpt,
          date: remotePost.date,
          author: remotePost.author || "ENTEC Research Team",
          tags: remotePost.tags || ["Research"],
          readMins: undefined as number | undefined,
          relatedCodes: [] as string[],
          relatedStates: [] as string[],
          bodyParagraphs: null as string[] | null,
          htmlContent: remotePost.content,
          coverImage: remotePost.coverImage,
        }
      : null;

  if (isLoading && !article) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-16 space-y-3">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="text-xs text-muted-foreground">
            {isAr ? "جاري تحميل المقال..." : "Loading article..."}
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-16 text-center">
          <div className="glass-panel p-10 rounded-3xl border border-border/70 space-y-4">
            <h1 className="text-2xl font-display font-bold text-foreground">
              {isAr ? "المقال غير موجود" : "Article Not Found"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isAr
                ? "لم نتمكن من العثور على هذا المقال البحثي."
                : "The requested research article could not be found."}
            </p>
            <div className="pt-2">
              <Link to="/blog" className="btn-primary inline-flex">
                {isAr ? "العودة إلى المدونة" : "Back to Blog"}
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;
  const pageUrl = `${baseUrl}/blog/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "المدونة" : "Blog", item: `${baseUrl}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.date,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        author: { "@type": "Organization", name: article.author },
        publisher: { "@id": `${COMPANY.url}/#organization` },
      },
    ],
  };

  const otherPosts = POSTS.filter((p) => p.slug !== article.slug).slice(0, 3);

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
              <Link to="/blog" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
                <ArrowLeft className="size-3 rtl:rotate-180" />
                <span>{isAr ? "المدونة" : "Blog"}</span>
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80 font-medium truncate max-w-[200px] sm:max-w-none">
              {article.title}
            </li>
          </ol>
        </nav>

        <article className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-border/70 space-y-5">
          {article.coverImage && (
            <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-border/50 bg-slate-950">
              <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}

          <header className="space-y-3 pb-5 border-b border-border/60">
            <div className="flex flex-wrap items-center gap-1.5">
              {article.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-foreground leading-tight">
              {article.title}
            </h1>

            <p className="text-sm text-muted-foreground leading-relaxed">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5 font-medium text-foreground/80">
                <User className="size-3.5 text-primary" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5 text-primary" />
                <time dateTime={article.date}>{article.date}</time>
              </span>
              {article.readMins && (
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-primary" />
                  {article.readMins} min read
                </span>
              )}
            </div>
          </header>

          {article.bodyParagraphs ? (
            <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
              {article.bodyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          ) : article.htmlContent ? (
            <div
              className="prose prose-invert prose-cyan max-w-none text-foreground/90 text-sm sm:text-base leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: article.htmlContent }}
            />
          ) : null}

          {article.relatedCodes.length > 0 && (
            <section className="pt-6 border-t border-border/60 space-y-3" aria-labelledby="related-npas-heading">
              <h2 id="related-npas-heading" className="text-xs font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                <span>{isAr ? "مفاتيح المناطق المذكورة في هذا الدليل" : "Area Codes Referenced in This Guide"}</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {article.relatedCodes.map((code) => {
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
            </section>
          )}

          {article.relatedStates.length > 0 && (
            <div className="pt-4 border-t border-border/50 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-muted-foreground">
                {isAr ? "أدلة الولايات والمناطق:" : "State & Jurisdiction Hubs:"}
              </span>
              {article.relatedStates.map((stSlug) => {
                const stateEntry = STATE_BY_SLUG[stSlug];
                if (!stateEntry) return null;
                return (
                  <Link
                    key={stSlug}
                    to="/state/$state"
                    params={{ state: stSlug }}
                    className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary/15 hover:text-primary border border-border/70 text-xs font-medium transition-colors"
                  >
                    {stateEntry.regionName} ({stateEntry.region}) →
                  </Link>
                );
              })}
            </div>
          )}

          <div className="pt-4 border-t border-border/50 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            <span className="font-semibold text-foreground/80">
              {isAr ? "المصادر التنظيمية المعتمدة:" : "Verified Sources:"}
            </span>
            {COMPANY.regulatorySources.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary underline-offset-2 hover:underline transition-colors"
              >
                {src.name}
              </a>
            ))}
          </div>
        </article>

        <section className="mt-10 space-y-4" aria-labelledby="more-articles-heading">
          <h2 id="more-articles-heading" className="font-display text-lg font-bold text-foreground flex items-center gap-2">
            <BookOpen className="size-4 text-primary" />
            <span>{isAr ? "مقالات أخرى من أبحاث ENTEC" : "More ENTEC Research"}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                to="/blog/$slug"
                params={{ slug: other.slug }}
                className="glass-panel p-4 rounded-2xl border border-border/70 hover:border-primary/40 transition-all block space-y-2"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-primary">{other.category}</span>
                <h3 className="font-display text-sm font-bold text-foreground line-clamp-2">
                  {isAr && other.titleAr ? other.titleAr : other.title}
                </h3>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  {isAr && other.excerptAr ? other.excerptAr : other.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}

