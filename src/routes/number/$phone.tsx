import { useState } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { AlertTriangle, Clock, ExternalLink, Info, MapPin, MessageSquareWarning, PhoneCall, ShieldAlert } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { AREA_CODE_MAP } from "@/data/areaCodes";
import { localTime } from "@/lib/nanp";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";
import { fetchNumberPageData } from "@/lib/who-called/api";
import {
  CATEGORIES,
  categoryLabel,
  isFictionalNumber,
  isIndexable,
  parseNanpNumber,
  type NumberPageData,
  type PublicReport,
} from "@/lib/who-called/shared";
import {
  formatDate,
  NumberLookupForm,
  RemovalRequestForm,
  ReportForm,
  ReportList,
} from "@/components/who-called/WhoCalledWidgets";

export const Route = createFileRoute("/number/$phone")({
  loader: async ({ params }) => {
    const parsed = parseNanpNumber(params.phone);
    if (!parsed) throw notFound();
    if (params.phone !== parsed.slug) {
      throw redirect({ to: "/number/$phone", params: { phone: parsed.slug }, statusCode: 301 });
    }
    const data = await fetchNumberPageData({ data: { number: parsed.digits } });
    return { data };
  },
  staleTime: 60_000,
  component: NumberPage,
  notFoundComponent: NumberNotFound,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    const parsed = parseNanpNumber(ctx.params.phone);
    const data = ctx.loaderData?.data as NumberPageData | undefined;
    if (!parsed || !data) {
      return {
        meta: [
          { title: isAr ? `رقم غير صالح | ${COMPANY.name}` : `Invalid Number | ${COMPANY.name}` },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }
    const indexable = isIndexable({ ...data, fictional: isFictionalNumber(parsed) });
    const top = topCategory(data);
    const place = placeFor(parsed.npa, isAr);
    const n = data.visibleCount;
    const title = isAr
      ? n > 0
        ? `${parsed.display} – من المتصل؟ ${n} بلاغ${top ? ` (${categoryLabel(top, true)})` : ""} | ${COMPANY.name}`
        : `من اتصل بي من ${parsed.display}؟ ابحث وأبلغ | ${COMPANY.name}`
      : n > 0
        ? `${parsed.display} – Who Called Me? ${n} Report${n === 1 ? "" : "s"}${top ? ` (${categoryLabel(top, false)})` : ""} | ${COMPANY.name}`
        : `Who Called Me From ${parsed.display}? Look Up & Report | ${COMPANY.name}`;
    const description = isAr
      ? n > 0
        ? `${n} بلاغ من الزوار عن الرقم ${parsed.display}${place ? ` (${place})` : ""}. آخر بلاغ ${data.lastReportAt?.slice(0, 10)}. اقرأ التجارب وأضف بلاغك.`
        : `هل اتصل بك ${parsed.display}${place ? ` من ${place}` : ""}؟ لا توجد بلاغات بعد. اعرف موقع كود المنطقة ووقته المحلي وكن أول من يبلغ.`
      : n > 0
        ? `${n} visitor report${n === 1 ? "" : "s"} about ${parsed.display}${place ? ` (${place})` : ""}. Latest report ${data.lastReportAt?.slice(0, 10)}. Read what callers did and add your own report.`
        : `Did ${parsed.display}${place ? ` from ${place}` : ""} call you? No reports yet. See the area code's location and local time, and be the first to report it.`;
    const head = buildLocaleHeadMeta({ title, description, ogImage: { url: `${COMPANY.url}/og/npa/${parsed.npa}.svg`, alt: parsed.display } });
    return {
      meta: [
        ...head.meta,
        {
          name: "robots",
          content: indexable ? "index, follow, max-snippet:-1, noai, noimageai" : "noindex, follow, noai, noimageai",
        },
      ],
    };
  },
});

function topCategory(data: NumberPageData): string | null {
  const entries = Object.entries(data.categories).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));
  return entries[0]?.[0] ?? null;
}

function placeFor(npa: string, isAr: boolean): string {
  const ac = AREA_CODE_MAP[npa]?.[0];
  if (!ac) return isAr ? "رقم مجاني" : "toll-free";
  return `${ac.cities[0] ?? ac.regionName}, ${ac.region}`;
}

function NumberNotFound() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 mx-auto max-w-xl w-full px-4 sm:px-6 py-16">
        <div className="glass-panel p-8 rounded-3xl border border-border/70 space-y-4 text-center">
          <h1 className="text-2xl font-display font-bold">{isAr ? "رقم غير صالح" : "Not a valid US/Canada number"}</h1>
          <p className="text-sm text-muted-foreground">
            {isAr ? "أدخل رقماً من 10 أرقام بكود منطقة أمريكي أو كندي." : "Enter a 10-digit number with a US or Canada area code."}
          </p>
          <NumberLookupForm isAr={isAr} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function NumberPage() {
  const { phone } = Route.useParams();
  const { data } = Route.useLoaderData();
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const parsed = parseNanpNumber(phone)!;
  const ac = AREA_CODE_MAP[parsed.npa]?.[0];
  const [added, setAdded] = useState<PublicReport[]>([]);

  const reports = [...added, ...data.reports];
  const total = data.visibleCount + added.length;
  const counts = { ...data.categories };
  for (const r of added) counts[r.category] = (counts[r.category] ?? 0) + 1;
  const ranked = CATEGORIES.map((c) => ({ ...c, n: counts[c.id] ?? 0 }))
    .filter((c) => c.n > 0)
    .sort((a, b) => b.n - a.n);
  const negative = ranked.filter((c) => c.tone === "danger" || c.tone === "warn").reduce((s, c) => s + c.n, 0);
  const t = ac ? localTime(ac.timezone) : null;

  const baseUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;
  const pageUrl = `${baseUrl}/number/${parsed.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "مين كلمني" : "Who Called Me", item: `${baseUrl}/who-called-me` },
          ...(ac
            ? [{ "@type": "ListItem", position: 3, name: isAr ? `كود ${parsed.npa}` : `Area code ${parsed.npa}`, item: `${baseUrl}/${parsed.npa}` }]
            : []),
          { "@type": "ListItem", position: ac ? 4 : 3, name: parsed.display, item: pageUrl },
        ],
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: isAr ? `من اتصل من ${parsed.display}؟` : `Who called from ${parsed.display}?`,
        inLanguage: isAr ? "ar" : "en",
        isPartOf: { "@id": `${COMPANY.url}/#website` },
        ...(data.lastReportAt ? { dateModified: data.lastReportAt } : {}),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
            <li>
              <Link to="/" className="hover:text-foreground">{isAr ? "الرئيسية" : "Home"}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/who-called-me" className="hover:text-foreground">{isAr ? "مين كلمني" : "Who Called Me"}</Link>
            </li>
            {ac && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/$npa" params={{ npa: parsed.npa }} className="hover:text-foreground">
                    {isAr ? `كود ${parsed.npa}` : `Area code ${parsed.npa}`}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80 font-medium font-mono" dir="ltr">{parsed.display}</li>
          </ol>
        </nav>

        <header className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-border/70 space-y-4">
          <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
            <PhoneCall className="size-3.5" />
            {isAr ? "مين كلمني؟" : "Who called me?"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold" dir="ltr">
            {parsed.display}
          </h1>
          <p className="text-sm sm:text-base text-foreground/85 leading-relaxed">
            {total === 0
              ? isAr
                ? `لا توجد بلاغات عن هذا الرقم حتى الآن.${ac ? ` كود المنطقة ${parsed.npa} يخدم ${ac.cities.slice(0, 2).join(" و")} في ${ac.regionName}.` : ""} إذا اتصل بك، ساعد غيرك بإضافة بلاغ قصير.`
                : `No one has reported this number yet.${ac ? ` Area code ${parsed.npa} serves ${ac.cities.slice(0, 2).join(" and ")} in ${ac.regionName}.` : ""} If it called you, help others by adding a short report.`
              : isAr
                ? `${total} بلاغ من الزوار${ranked[0] ? `، أكثرها: ${categoryLabel(ranked[0].id, true)}` : ""}. ${negative > 0 ? `${negative} من ${total} وصفوا المكالمة بأنها مزعجة أو احتيال.` : ""}`
                : `${total} visitor report${total === 1 ? "" : "s"}${ranked[0] ? `, most often: ${categoryLabel(ranked[0].id, false)}` : ""}. ${negative > 0 ? `${negative} of ${total} described the call as unwanted or a scam.` : ""}`}
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-border/70 p-3">
              <dt className="text-[11px] text-muted-foreground flex items-center gap-1"><MapPin className="size-3" />{isAr ? "موقع كود المنطقة" : "Area code location"}</dt>
              <dd className="font-semibold">{ac ? `${ac.cities[0] ?? ac.regionName}, ${ac.region}` : isAr ? "رقم مجاني (غير مرتبط بمنطقة)" : "Toll-free (not tied to a place)"}</dd>
            </div>
            <div className="rounded-xl border border-border/70 p-3">
              <dt className="text-[11px] text-muted-foreground flex items-center gap-1"><Clock className="size-3" />{isAr ? "الوقت المحلي هناك" : "Local time there"}</dt>
              <dd className="font-semibold" suppressHydrationWarning>{t ? `${t.time} · ${ac?.tzLabel}` : "—"}</dd>
            </div>
            <div className="rounded-xl border border-border/70 p-3">
              <dt className="text-[11px] text-muted-foreground flex items-center gap-1"><MessageSquareWarning className="size-3" />{isAr ? "آخر بلاغ" : "Latest report"}</dt>
              <dd className="font-semibold">{reports[0] ? formatDate(reports[0].createdAt, isAr) : isAr ? "لا يوجد" : "None yet"}</dd>
            </div>
          </dl>
          {ranked.length > 0 && (
            <div className="space-y-1.5">
              {ranked.map((c) => (
                <div key={c.id} className="flex items-center gap-3 text-xs">
                  <span className="w-36 shrink-0 text-muted-foreground">{isAr ? c.ar : c.en}</span>
                  <div className="flex-1 h-2 rounded-full bg-border/50 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c.tone === "danger" ? "bg-red-500" : c.tone === "warn" ? "bg-amber-500" : c.tone === "safe" ? "bg-emerald-500" : "bg-slate-400"}`}
                      style={{ width: `${Math.round((c.n / total) * 100)}%` }}
                    />
                  </div>
                  <span className="w-6 text-end font-mono">{c.n}</span>
                </div>
              ))}
            </div>
          )}
        </header>

        <section className="glass-panel p-5 sm:p-7 rounded-2xl border border-border/70 space-y-4">
          <h2 id="wcm-report-heading" className="font-display text-lg font-bold flex items-center gap-2">
            <ShieldAlert className="size-5 text-primary" />
            {isAr ? `هل اتصل بك ${parsed.display}؟` : `Did ${parsed.display} call you?`}
          </h2>
          {data.removed ? (
            <p className="text-sm text-muted-foreground">
              {isAr ? "أُزيلت البلاغات عن هذا الرقم بطلب من صاحبه بعد المراجعة." : "Reports for this number were removed at the owner's request after review."}
            </p>
          ) : (
            <ReportForm number={parsed.digits} isAr={isAr} onSubmitted={(r) => r && setAdded((a) => [r, ...a])} />
          )}
        </section>

        {reports.length > 0 && (
          <section className="glass-panel p-5 sm:p-7 rounded-2xl border border-border/70 space-y-4">
            <h2 className="font-display text-lg font-bold">
              {isAr ? `بلاغات الزوار (${total})` : `Visitor reports (${total})`}
            </h2>
            <ReportList reports={reports} isAr={isAr} />
          </section>
        )}

        {!data.ok && (
          <p className="text-xs text-amber-600 flex items-center gap-1.5">
            <AlertTriangle className="size-3.5" />
            {isAr ? "تعذر تحميل البلاغات الآن. أعد تحميل الصفحة بعد قليل." : "Reports could not be loaded right now. Refresh in a moment."}
          </p>
        )}

        <section className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3 text-sm text-foreground/85">
          <h2 className="font-display text-base font-bold flex items-center gap-2">
            <Info className="size-4 text-primary" />
            {isAr ? "ماذا تفعل إذا كانت المكالمة مزعجة؟" : "What to do about an unwanted call"}
          </h2>
          <ul className="list-disc ps-5 space-y-1.5">
            <li>{isAr ? "لا تعطِ رموز التحقق أو بيانات البنك أو رقم الضمان الاجتماعي لأي متصل لم تتصل به أنت." : "Never give verification codes, bank details or your Social Security number to a caller you didn't call first."}</li>
            <li>{isAr ? "الرقم الظاهر قد يكون مزيفاً (Spoofing)، فقد لا يكون صاحب الرقم هو من اتصل." : "Caller ID can be faked (spoofed), so the number's real owner may not be the one who called."}</li>
            <li>
              {isAr ? "أبلغ الجهات الرسمية: " : "Report it officially: "}
              <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">FTC<ExternalLink className="size-3" /></a>
              {" · "}
              <a href="https://www.donotcall.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">Do Not Call Registry<ExternalLink className="size-3" /></a>
              {" · "}
              <a href="https://consumercomplaints.fcc.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">FCC<ExternalLink className="size-3" /></a>
            </li>
            <li>
              <Link to="/guides/$slug" params={{ slug: "how-to-identify-a-caller-by-area-code" }} className="text-primary hover:underline">
                {isAr ? "كيف تعرف المتصل من كود المنطقة" : "How to identify a caller by area code"}
              </Link>
              {" · "}
              <Link to="/guides/$slug" params={{ slug: "area-codes-to-avoid" }} className="text-primary hover:underline">
                {isAr ? "أكواد يجب الحذر منها" : "Area codes to watch out for"}
              </Link>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-base font-bold">
            {ac
              ? isAr
                ? `ابحث عن رقم آخر من كود ${parsed.npa}`
                : `Look up another ${parsed.npa} number`
              : isAr
                ? "ابحث عن رقم آخر"
                : "Look up another number"}
          </h2>
          <NumberLookupForm isAr={isAr} npa={ac ? parsed.npa : undefined} />
          {ac && (
            <Link to="/$npa" params={{ npa: parsed.npa }} className="text-xs text-primary hover:underline inline-block">
              {isAr ? `كل شيء عن كود المنطقة ${parsed.npa} ←` : `Everything about area code ${parsed.npa} →`}
            </Link>
          )}
        </section>

        <footer className="text-[11px] text-muted-foreground space-y-2 leading-relaxed">
          <p>
            {isAr
              ? `البلاغات آراء الزوار ولا يتحقق منها ${COMPANY.name}. لا نعرض اسم صاحب الرقم ولا ندّعي معرفة هويته.`
              : `Reports are visitor opinions and are not verified by ${COMPANY.name}. We do not show or claim to know who owns any number.`}
          </p>
          <RemovalRequestForm number={parsed.digits} isAr={isAr} />
        </footer>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
