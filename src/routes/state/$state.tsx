import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Clock, MapPin, Radio, ShieldAlert, ShieldCheck } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { getRelatedPostsForState } from "@/data/blog";
import { getStateDialingRule, STATE_BY_ABBR, STATE_BY_SLUG, ALL_STATE_HUBS } from "@/lib/geo-seo";
import { callingWindow, localTime } from "@/lib/nanp";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";
import { buildStateFacts, buildStateFaqs } from "@/lib/state-facts";
import { StateFactsSections } from "@/components/site/StateFacts";

function resolveStateEntry(param: string) {
  const normalized = param.trim().toLowerCase();
  return STATE_BY_SLUG[normalized] ?? null;
}

export const Route = createFileRoute("/state/$state")({
  loader: ({ params }) => {
    const exact = resolveStateEntry(params.state);
    if (exact) return { slug: exact.slug };

    const byAbbr = STATE_BY_ABBR[params.state.trim().toLowerCase()];
    if (byAbbr) {
      throw redirect({
        to: "/state/$state",
        params: { state: byAbbr.slug },
        statusCode: 301,
      });
    }

    throw notFound();
  },
  component: StateHubPage,
  notFoundComponent: StateNotFoundComponent,
  head: (ctx) => {
    const entry = resolveStateEntry(ctx.params.state);
    const isAr = isArabicMatchContext(ctx);

    if (!entry) {
      return {
        meta: [
          { title: isAr ? `الولاية غير موجودة | ${COMPANY.name}` : `Region Not Found | ${COMPANY.name}` },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }

    const codeSample = entry.codes.slice(0, 6).map((c) => c.code).join(", ");
    const facts = buildStateFacts(entry.codes);
    const zoneCount = facts.zones.length;
    const firstYear = facts.timeline.find((t) => t.inService)?.inService?.slice(0, 4);
    const title = isAr
      ? `مفاتيح مناطق ${entry.regionName}: كل الـ ${entry.codes.length} كود والخريطة | ${COMPANY.name}`
      : `${entry.regionName} Area Codes: All ${entry.codes.length} Codes & Map (2026) | ${COMPANY.name}`;
    const description = isAr
      ? `كل أكواد مناطق ${entry.regionName} (${codeSample})${firstYear ? ` وتاريخها منذ ${firstYear}` : ""}، أهم المدن، ${zoneCount === 2 ? "منطقتين زمنيتين" : zoneCount > 2 ? `${zoneCount} مناطق زمنية` : "التوقيت"} وقواعد الاتصال المحلي، من بيانات NANPA.`
      : entry.country === "TF"
        ? `Complete directory of all ${entry.codes.length} toll-free area codes (${codeSample}), with their history since ${firstYear ?? "1966"} from NANPA data.`
        : `${entry.codes.length === 1 ? `${entry.regionName}'s area code` : `All ${entry.codes.length} ${entry.regionName} area codes`} (${codeSample})${firstYear ? `, history since ${firstYear}` : ""}, major cities, ${zoneCount > 1 ? `${zoneCount} time zones` : "time zone"} and local dialing rules, from NANPA data.`;

    return buildLocaleHeadMeta({
      title,
      description,
      keywords: isAr
        ? `مفاتيح ${entry.regionName}, كود ${entry.region}, أرقام ${entry.regionName}`
        : `${entry.regionName} area codes, ${entry.region} phone codes, ${entry.regionName} TCPA calling hours, ${codeSample}`,
      ogImage: {
        url: `${COMPANY.url}/og/state/${entry.slug}.svg`,
        alt: `${entry.regionName} (${entry.region}) Area Codes — ${COMPANY.name}`,
      },
    });
  },
});

function StateNotFoundComponent() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-12">
        <div className="glass-panel p-8 rounded-3xl border border-dashed border-border text-center space-y-4">
          <h1 className="text-xl font-bold text-foreground">
            {isAr ? "الولاية أو الإقليم غير موجود" : "State or Region Not Found"}
          </h1>
          <Link to="/state" className="btn-primary inline-flex">
            {isAr ? "عرض كافة الولايات" : "Browse All States"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StateHubPage() {
  const { state } = Route.useParams();
  const entry = resolveStateEntry(state);
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!entry) return <StateNotFoundComponent />;

  const primaryTz = entry.codes[0]?.timezone || "America/New_York";
  const clock = localTime(primaryTz, now);
  const win = callingWindow(clock.hour);
  const rule = getStateDialingRule(entry.region, entry.country);

  const stateFacts = useMemo(() => buildStateFacts(entry.codes), [entry.codes]);
  const stateFaqs = useMemo(
    () =>
      entry.country === "TF"
        ? []
        : buildStateFaqs(entry.regionName, stateFacts, new Set(entry.codes.map((c) => c.code)).size, isAr ? "ar" : "en"),
    [entry, stateFacts, isAr],
  );

  const nearbyRegions = useMemo(
    () =>
      ALL_STATE_HUBS.filter(
        (h) => h.country === entry.country && h.slug !== entry.slug,
      ).slice(0, 6),
    [entry.country, entry.slug],
  );

  const relatedPosts = useMemo(
    () => getRelatedPostsForState(entry.slug, 2),
    [entry.slug],
  );

  const jsonLd = useMemo(() => {
    const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;
    const pageUrl = `${baseUrl}/state/${entry.slug}`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: baseUrl },
            { "@type": "ListItem", position: 2, name: isAr ? "الولايات" : "States", item: `${baseUrl}/state` },
            { "@type": "ListItem", position: 3, name: entry.regionName, item: pageUrl },
          ],
        },
        {
          "@type": "CollectionPage",
          name: `${entry.regionName} (${entry.region}) Area Codes`,
          url: pageUrl,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: entry.codes.map((c, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${baseUrl}/${c.code}`,
              name: `Area Code ${c.code} (${c.cities[0] || entry.regionName})`,
            })),
          },
        },
        ...(stateFaqs.length
          ? [
              {
                "@type": "FAQPage",
                mainEntity: stateFaqs.map((f) => ({
                  "@type": "Question",
                  name: f.question,
                  acceptedAnswer: { "@type": "Answer", text: f.answer },
                })),
              },
            ]
          : []),
      ],
    };
  }, [entry, isAr, stateFaqs]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
            <li>
              <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
                <ArrowLeft className="size-3.5 rtl:rotate-180" />
                <span>{isAr ? "الرئيسية" : "Home"}</span>
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/state" className="hover:text-foreground transition-colors">
                {isAr ? "الولايات والمقاطعات" : "States"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground font-semibold">{entry.regionName}</li>
          </ol>
        </nav>

        {/* Top Hub Summary Card */}
        <section className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono font-bold bg-primary/15 text-primary border border-primary/25">
                {entry.region}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                {entry.codes.length} {isAr ? "مفتاح مسجل" : entry.codes.length === 1 ? "Area Code" : "Area Codes"}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-card border border-border text-muted-foreground">
                {isAr ? rule.badgeAr : rule.badgeEn}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-gradient">
              {isAr
                ? `مفاتيح مناطق ${entry.regionName} (${entry.region})`
                : `${entry.regionName} (${entry.region}) Area Codes`}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {isAr ? rule.detailAr : rule.detailEn}
            </p>
          </div>

          {/* Live Jurisdiction Clock */}
          <div className="glass-panel p-4 rounded-2xl border border-border/70 min-w-[200px] shrink-0 text-center md:text-right rtl:md:text-left space-y-1">
            <div className="text-[11px] font-mono text-muted-foreground flex items-center justify-center md:justify-end rtl:md:justify-start gap-1">
              <Clock className="size-3 text-primary" />
              <span>{entry.codes[0]?.tzLabel}</span>
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-black text-foreground" suppressHydrationWarning>
              {clock.time}
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
              {entry.country === "CARIB" ? (
                <>
                  <ShieldAlert className="size-3.5 text-rose-400" />
                  <span className="text-rose-400">{isAr ? rule.windowAr : rule.windowEn}</span>
                </>
              ) : (
                <>
                  <ShieldCheck
                    className={`size-3.5 ${
                      win.status === "good"
                        ? "text-emerald-400"
                        : win.status === "caution"
                          ? "text-amber-400"
                          : "text-rose-400"
                    }`}
                  />
                  <span>{win.label}</span>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Codes Directory Table / Cards */}
        <section className="glass-panel rounded-2xl border border-border/80 overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-border/60 flex items-center justify-between gap-2 flex-wrap">
            <h2 className="font-display text-base sm:text-lg font-bold text-foreground">
              {isAr ? `جميع الأكواد في ${entry.regionName}` : `All ${entry.codes.length} Area Codes in ${entry.regionName}`}
            </h2>
            <Link
              to="/converter"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <Clock className="size-3.5" />
              <span>{isAr ? "محول التوقيت" : "Timezone Converter"}</span>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left rtl:text-right text-xs border-collapse">
              <thead>
                <tr className="border-b border-border/70 bg-card/70 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  <th className="py-3 px-4">{isAr ? "الكود" : "NPA"}</th>
                  <th className="py-3 px-4">{isAr ? "المدن الرئيسية" : "Primary Cities"}</th>
                  <th className="py-3 px-4 hidden sm:table-cell">{isAr ? "التوقيت" : "Timezone"}</th>
                  <th className="py-3 px-4 hidden md:table-cell">{isAr ? "المشغل" : "Carrier"}</th>
                  <th className="py-3 px-4">{isAr ? "نظام الاتصال" : "Dialing"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {entry.codes.map((item) => {
                  const itemClock = localTime(item.timezone, now);
                  const itemWin = callingWindow(itemClock.hour);
                  return (
                    <tr key={item.code} className="hover:bg-primary/5 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold">
                        <Link
                          to="/$npa"
                          params={{ npa: item.code }}
                          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                        >
                          <span>{item.code}</span>
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-foreground font-medium">
                        <Link to="/$npa" params={{ npa: item.code }} className="hover:text-primary transition-colors">
                          {item.cities.join(", ")}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground hidden sm:table-cell">
                        <div className="font-mono text-foreground" suppressHydrationWarning>
                          {itemClock.time}
                        </div>
                        <div className="text-[11px]">{item.tzLabel}</div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">
                        <span className="inline-flex items-center gap-1">
                          <Radio className="size-3 text-primary shrink-0" />
                          <span>{item.carrier}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold inline-block ${
                            item.risk
                              ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                              : itemWin.status === "good"
                                ? "bg-emerald-500/15 text-emerald-500 dark:text-emerald-400"
                                : "bg-card border border-border text-muted-foreground"
                          }`}
                        >
                          {item.risk
                            ? isAr ? "مخاطر احتيال" : "High Risk"
                            : item.overlays.length > 0
                              ? isAr ? `تداخل (${item.overlays.length})` : `Overlay · 10-Digit`
                              : isAr ? "مستقل" : "Standalone"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {entry.country !== "TF" && (
          <StateFactsSections
            name={entry.regionName}
            facts={stateFacts}
            faqs={stateFaqs}
            country={entry.country}
            isAr={isAr}
            now={now}
          />
        )}

        {/* Cross-linking to related research & neighboring state hubs */}
        {(relatedPosts.length > 0 || nearbyRegions.length > 0) && (
          <section className="glass-panel p-4 sm:p-5 rounded-2xl border border-border/70 space-y-3">
            {relatedPosts.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-border/50">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {isAr ? "أبحاث وأدلة متخصصة:" : "Research Guides:"}
                </span>
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="px-2.5 py-1 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 text-xs font-medium transition-colors"
                  >
                    {isAr && post.titleAr ? post.titleAr : post.title} →
                  </Link>
                ))}
              </div>
            )}

            {nearbyRegions.length > 0 && (
              <>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-primary" />
                  <span>{isAr ? "ولايات وأقاليم ذات صلة" : "Related States & Regions"}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {nearbyRegions.map((hub) => (
                    <Link
                      key={hub.slug}
                      to="/state/$state"
                      params={{ state: hub.slug }}
                      className="px-3 py-1.5 rounded-xl bg-card hover:bg-primary/15 hover:text-primary border border-border/70 text-xs font-medium transition-colors"
                    >
                      {hub.regionName} ({hub.codes.length})
                    </Link>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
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
