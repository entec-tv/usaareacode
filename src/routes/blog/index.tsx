import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Calendar, ArrowRight, User, Clock, Loader2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { fetchPublishedArticles, type ArticleRecord } from "@/lib/collections";
import { isFirebaseConfigured } from "@/lib/firebase";
import { POSTS } from "@/data/blog";
import { COMPANY } from "@/data/company";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `مدونة الأبحاث والاتصالات | ${COMPANY.name}` : `Telecom Research & Blog | ${COMPANY.name}`,
      description: isAr
        ? "اقرأ أبحاث الاتصالات وأدلة مفاتيح المناطق الأمريكية وقواعد TCPA ومكافحة احتيال وانجيري من ENTEC."
        : "Read authoritative telecommunications research, NANP area code guides, TCPA calling hour analyses, and Wangiri toll-fraud advisories from ENTEC.",
      keywords: isAr
        ? "مدونة الاتصالات, أخبار مفاتيح أمريكا, ساعات TCPA, احتيال وانجيري"
        : "telecom blog, area code news, NANP updates, TCPA calling hours, Wangiri fraud, robocall mitigation research",
    });
  },
});

type DisplayPost = ArticleRecord & {
  readMins?: number;
  titleAr?: string | undefined;
  excerptAr?: string | undefined;
};

const STATIC_AS_ARTICLES: DisplayPost[] = POSTS.map((p) => ({
  id: p.slug,
  title: p.title,
  ...(p.titleAr ? { titleAr: p.titleAr } : {}),
  slug: p.slug,
  excerpt: p.excerpt,
  ...(p.excerptAr ? { excerptAr: p.excerptAr } : {}),
  author: p.author,
  tags: p.tags,
  status: "published" as const,
  content: p.body.map((para) => `<p>${para}</p>`).join("\n"),
  date: p.date,
  readMins: p.readMins,
}));

function BlogPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const { data: articles, isLoading } = useQuery({
    queryKey: ["publishedArticles"],
    queryFn: fetchPublishedArticles,
    enabled: isFirebaseConfigured,
  });

  const displayArticles: DisplayPost[] = (() => {
    if (!articles || articles.length === 0) return STATIC_AS_ARTICLES;
    const bySlug = new Map<string, DisplayPost>();
    for (const post of STATIC_AS_ARTICLES) bySlug.set(post.slug, post);
    for (const remote of articles) bySlug.set(remote.slug, remote);
    return Array.from(bySlug.values()).sort((a, b) => b.date.localeCompare(a.date));
  })();

  const getAuthor = (author?: string) => {
    if (
      !author ||
      author.includes("Marcus") ||
      author.includes("Elena") ||
      author.includes("Rostova") ||
      author.includes("Vance") ||
      author.includes("Chen")
    ) {
      return isAr ? "فريق تحرير ENTEC" : "ENTEC Research Team";
    }
    return author;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "مدونة الأبحاث" : "Telecom Research & Blog"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "تحليلات موجزة حول الترقيم، امتثال TCPA، ومكافحة الاحتيال."
              : "Focused guides on NANP numbering, TCPA compliance, and fraud risks."}
          </p>
        </div>

        {isLoading && displayArticles.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 space-y-3">
            <Loader2 className="size-7 animate-spin text-primary" />
            <p className="text-xs text-muted-foreground">
              {isAr ? "جاري تحميل المقالات..." : "Loading articles..."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayArticles.map((post) => (
              <article
                key={post.id || post.slug}
                className="group glass-panel p-4 sm:p-6 rounded-2xl border border-border/70 hover:border-primary/40 flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-6 transition-all"
              >
                {post.coverImage && (
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="w-full sm:w-44 h-32 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-slate-900 block"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                )}

                <div className="space-y-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {post.tags && post.tags.length > 0 ? (
                      post.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary">
                        Research
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:underline">
                      {isAr && post.titleAr ? post.titleAr : post.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {isAr && post.excerptAr ? post.excerptAr : post.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/40 text-[11px] text-muted-foreground">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="flex items-center gap-1">
                        <User className="size-3 text-primary" />
                        {getAuthor(post.author)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3 text-primary" />
                        {post.date}
                      </span>
                      {post.readMins && (
                        <span className="flex items-center gap-1">
                          <Clock className="size-3 text-primary" />
                          {post.readMins}m
                        </span>
                      )}
                    </div>

                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                    >
                      <span>{isAr ? "اقرأ المقال" : "Read Article"}</span>
                      <ArrowRight className="size-3 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Structured Data for Blog */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: isAr ? "مدونة أبحاث ENTEC" : "ENTEC Telecom Research & Blog",
            description: isAr
              ? "أحدث التقارير في الترقيم والامتثال"
              : "Latest Telecommunications Insights & Reports",
            url: isAr ? `${COMPANY.url}/ar/blog` : `${COMPANY.url}/blog`,
            publisher: { "@id": `${COMPANY.url}/#organization` },
            blogPost: displayArticles.map((post) => ({
              "@type": "BlogPosting",
              headline: isAr && post.titleAr ? post.titleAr : post.title,
              url: isAr
                ? `${COMPANY.url}/ar/blog/${post.slug}`
                : `${COMPANY.url}/blog/${post.slug}`,
              datePublished: post.date,
              author: {
                "@type": "Organization",
                name: getAuthor(post.author),
              },
              description: isAr && post.excerptAr ? post.excerptAr : post.excerpt,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}

