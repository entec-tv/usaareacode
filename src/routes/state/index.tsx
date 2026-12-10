import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, MapPin, Search, ShieldAlert } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import type { Country } from "@/data/areaCodes";
import { ALL_STATE_HUBS } from "@/lib/geo-seo";

// US states + territories, alphabetical, for the server-rendered full list.
const US_HUBS = ALL_STATE_HUBS.filter((h) => h.country === "US").sort((a, b) =>
  a.regionName.localeCompare(b.regionName),
);
const US_CODE_COUNT = new Set(US_HUBS.flatMap((h) => h.codes.map((c) => c.code))).size;
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/state/")({
  component: StatesDirectoryPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `دليل مفاتيح المناطق حسب الولاية والمقاطعة | ${COMPANY.name}`
        : `US Area Codes by State – Complete List (2026) | ${COMPANY.name}`,
      description: isAr
        ? "تصفح كافة الولايات الأمريكية والمقاطعات الكندية وأكواد المناطق التابعة لها مع ساعات TCPA ومشغلي الشبكات."
        : "Complete list of USA area codes by state: every area code in all 50 states, DC, and US territories, plus Canada, with cities, time zones, and calling hours.",
      keywords: isAr
        ? "مفاتيح الولايات الأمريكية, أكواد كندا حسب المقاطعة, دليل الولايات"
        : "usa area codes, us area codes by state, area code list, area codes by state, US state area code list, Canada area codes by province",
    });
  },
});

function StatesDirectoryPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const [filter, setFilter] = useState<"ALL" | Country>("ALL");
  const [query, setQuery] = useState("");

  const filteredHubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STATE_HUBS.filter((hub) => {
      if (filter !== "ALL" && hub.country !== filter) return false;
      if (!q) return true;
      return (
        hub.regionName.toLowerCase().includes(q) ||
        hub.region.toLowerCase().includes(q) ||
        hub.codes.some((c) => c.code.includes(q))
      );
    });
  }, [filter, query]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "مفاتيح مناطق أمريكا حسب الولاية" : "USA Area Codes by State"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {isAr
              ? `قائمة كاملة بكل مفاتيح المناطق في الولايات المتحدة: ${US_CODE_COUNT} كود في ${US_HUBS.length} ولاية وإقليم، مع رابط لكل كود يوضح المدن والتوقيت المحلي وساعات الاتصال.`
              : `The complete list of USA area codes: ${US_CODE_COUNT} area codes across ${US_HUBS.length} states and territories. Every US area code below links to its cities, local time zone, and legal calling hours. Canada and toll-free codes are listed too.`}
          </p>
        </div>

        {/* Compact Filter Bar */}
        <div className="glass-panel p-3.5 sm:p-4 rounded-2xl mb-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? "ابحث باسم الولاية أو الكود..." : "Filter by state, abbr, or area code..."}
              className="w-full bg-card/60 pl-9 pr-3 py-2 text-xs rounded-xl border border-border/70 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-card/60 p-1 rounded-xl border border-border/70 text-xs">
            {(["ALL", "US", "CA", "CARIB", "TF"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-2.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  filter === c
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c === "ALL"
                  ? isAr ? "الكل" : "All"
                  : c === "US"
                    ? "🇺🇸 US"
                    : c === "CA"
                      ? "🇨🇦 CA"
                      : c === "TF"
                        ? isAr ? "مجاني" : "Toll-Free"
                        : isAr ? "كاريبي" : "Caribbean"}
              </button>
            ))}
          </div>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredHubs.map((hub) => {
            const isRisk = hub.country === "CARIB";
            return (
              <Link
                key={hub.slug}
                to="/state/$state"
                params={{ state: hub.slug }}
                className="group glass-panel p-4 rounded-2xl border border-border/70 hover:border-primary/50 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-primary shrink-0" />
                      <h2 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                        {hub.regionName}
                      </h2>
                    </div>
                    <span className="text-[11px] font-mono text-muted-foreground mt-0.5 block">
                      {hub.region} · {hub.codes.length}{" "}
                      {isAr ? "مفتاح" : hub.codes.length === 1 ? "code" : "codes"}
                    </span>
                  </div>

                  {isRisk ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center gap-1 shrink-0">
                      <ShieldAlert className="size-3" />
                      <span>{isAr ? "احتيال" : "Risk"}</span>
                    </span>
                  ) : (
                    <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 rtl:rotate-180 transition-all shrink-0" />
                  )}
                </div>

                <div className="flex flex-wrap gap-1 pt-2 border-t border-border/40">
                  {hub.codes.slice(0, 6).map((c) => (
                    <span
                      key={c.code}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-card border border-border/60 text-foreground/90"
                    >
                      {c.code}
                    </span>
                  ))}
                  {hub.codes.length > 6 && (
                    <span className="px-1.5 py-0.5 text-[11px] font-mono text-muted-foreground">
                      +{hub.codes.length - 6}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Full server-rendered list: every US area code by state (target: "usa area codes by state") */}
        <section aria-labelledby="full-list-heading" className="mt-12">
          <h2 id="full-list-heading" className="font-display text-xl sm:text-2xl font-extrabold text-foreground mb-2">
            {isAr ? "القائمة الكاملة لمفاتيح المناطق الأمريكية" : "Complete List of US Area Codes by State"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mb-4">
            {isAr
              ? "كل ولاية ومفاتيحها. اضغط على أي كود لمعرفة المدن والتوقيت المحلي."
              : "Every US state with all of its area codes. Select any area code to see its cities and current local time."}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border/70">
            <table className="w-full text-sm">
              <thead className="bg-card/60 text-left rtl:text-right">
                <tr>
                  <th scope="col" className="py-2.5 px-4 font-semibold">{isAr ? "الولاية" : "State"}</th>
                  <th scope="col" className="py-2.5 px-4 font-semibold">{isAr ? "مفاتيح المناطق" : "Area Codes"}</th>
                </tr>
              </thead>
              <tbody>
                {US_HUBS.map((hub) => (
                  <tr key={hub.slug} className="border-t border-border/40 align-top">
                    <th scope="row" className="py-2.5 px-4 font-medium text-left rtl:text-right whitespace-nowrap">
                      <Link to="/state/$state" params={{ state: hub.slug }} className="hover:text-primary">
                        {hub.regionName} ({hub.region})
                      </Link>
                    </th>
                    <td className="py-2.5 px-4">
                      <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono">
                        {hub.codes.map((c) => (
                          <Link
                            key={c.code}
                            to="/$npa"
                            params={{ npa: c.code }}
                            className="text-primary hover:underline"
                            title={`${c.code} area code: ${c.cities.slice(0, 2).join(", ")}`}
                          >
                            {c.code}
                          </Link>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
