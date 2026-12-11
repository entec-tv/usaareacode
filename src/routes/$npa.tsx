import { createFileRoute, Link, notFound, useParams } from "@tanstack/react-router";
import { useEffect, useMemo, useState, Suspense, lazy } from "react";
import { useQuery } from "@tanstack/react-query";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";
import {
  ArrowLeft,
  Copy,
  PhoneCall,
  ShieldAlert,
  Star,
  Zap,
  Globe2,
  Navigation,
  MapPin,
  Radio,
  Layers,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  Activity,
  Phone,
  Clock,
} from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { COMPANY } from "@/data/company";
import { getRelatedPostsForCode } from "@/data/blog";
import {
  AREA_CODES,
  AREA_CODE_MAP,
  carrierFor,
  type AreaCode,
} from "@/data/areaCodes";
import { NpaHistoryFacts } from "@/components/site/NpaHistoryFacts";
import { NpaGuideLinks } from "@/components/guides/NpaGuideLinks";
import { NumberLookupForm } from "@/components/who-called/WhoCalledWidgets";
import { NPA_FACTS } from "@/data/npaFacts";
import { buildIntroducedFaq, buildNpaHistoryParagraph, inServiceYear } from "@/lib/npa-history";
import { getAreaCodeCoordinates } from "@/data/geoCoordinates";
import { localTime, callingWindow, lookup } from "@/lib/nanp";
import {
  getNearbyAreaCodes,
  getStateDialingRule,
  ORIGINAL_1947_NPAS,
  regionToSlug,
} from "@/lib/geo-seo";
import { fetchAreaCodesFromDb, adaptDbRecordToAreaCode, logEngagementEvent } from "@/lib/firebase-lazy";
import { useIdleReady } from "@/hooks/use-idle-ready";
import { useNearViewport } from "@/hooks/use-near-viewport";
import { isFirebaseConfigured } from "@/lib/firebase-lazy";
import { synthesizeAuthoritativeNarrative } from "@/lib/ai-narrative-synth";

// Firestore-backed narrative lookup, loaded on demand to keep the Firebase SDK
// off the critical path of every area code page.
const loadNarrativeService = () => import("@/lib/ai-narrative-service");

import { AreaCodeNarrativeSection } from "@/components/landing/AreaCodeNarrativeSection";
import { GoogleAdBanner } from "@/components/ads/GoogleAdBanner";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const AreaCodeLeafletMap = lazy(() => import("@/components/map/AreaCodeLeafletMap").then(m => ({ default: m.AreaCodeLeafletMap })));

export const Route = createFileRoute("/$npa")({
  loader: ({ params }) => {
    const matches = AREA_CODE_MAP[params.npa] ?? [];
    if (matches.length === 0) {
      throw notFound();
    }
    return { npa: params.npa };
  },
  component: NpaRouteComponent,
  notFoundComponent: NpaNotFoundComponent,
  head: (ctx) => {
    const { npa } = ctx.params;
    const isAr = isArabicMatchContext(ctx);
    const matches = AREA_CODE_MAP[npa] ?? [];
    const item = matches[0];

    if (!item) {
      return {
        meta: [
          {
            title: isAr
              ? `مفتاح المنطقة ${npa} غير موجود | ${COMPANY.name}`
              : `${npa} Area Code Not Found | ${COMPANY.name}`,
          },
          {
            name: "description",
            content: isAr
              ? `لم يتم العثور على مفتاح المنطقة ${npa} في خطة الترقيم بأمريكا الشمالية.`
              : `No records found for area code ${npa} in the North American Numbering Plan.`,
          },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }

    const primaryCity = item.cities[0] || item.regionName;
    const since = inServiceYear(NPA_FACTS[npa]);
    const title = isAr
      ? `كود المنطقة ${npa}: ${primaryCity}، ${item.region} – الموقع والتوقيت | ${COMPANY.name}`
      : `${npa} Area Code: ${primaryCity}, ${item.region} – Location & Time Zone | ${COMPANY.name}`;
    const description = isAr
      ? `استعلام فوري عن مفتاح المنطقة ${npa} في ${item.cities.slice(0, 3).join("، ")} (${item.regionName})${since ? `، في الخدمة منذ ${since}` : ""}. التوقيت الحي ${item.tzLabel}، ساعات الاتصال المسموحة TCPA، والمشغلون الرئيسيون.`
      : `Instant lookup for the ${npa} area code serving ${item.cities.slice(0, 3).join(", ")} in ${item.regionName}${since ? ` (in service since ${since})` : ""}. Live ${item.tzLabel} clock, TCPA calling windows, overlays${item.overlays.length ? ` (${item.overlays.join(", ")})` : ""}, and carrier data.`;
    const keywords = isAr
      ? `مفتاح ${npa}, كود ${npa}, فتح خط ${npa}, ${primaryCity}, ${item.regionName}, توقيت ${npa}`
      : `area code ${npa}, ${npa} area code, ${item.regionName} area code, ${primaryCity} phone code, ${npa} timezone, ${npa} calling window`;

    return buildLocaleHeadMeta({
      title,
      description,
      keywords,
      ogImage: {
        url: `${COMPANY.url}/og/npa/${npa}.svg`,
        alt: `Area Code ${npa} (${primaryCity}, ${item.region}) — ${COMPANY.name}`,
      },
    });
  },
});

function NpaNotFoundComponent() {
  const { npa } = useParams({ strict: false }) as { npa?: string };
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const code = npa ?? "";

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-12">
        <div className="glass-panel p-8 sm:p-12 text-center rounded-3xl border border-dashed border-border/90">
          <h1 className="text-xl font-bold text-foreground">
            {isAr ? `لا توجد نتائج مطابقة للكود "${code}"` : `No matching records found for area code "${code}"`}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            {isAr ? "تأكد من إدخال مفتاح منطقة صحيح مكون من 3 أرقام." : "Verify you entered a valid 3-digit North American area code."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link to="/" className="btn-primary inline-flex">
              {isAr ? "العودة للصفحة الرئيسية" : "Return Home"}
            </Link>
            {["212", "310", "305", "416", "800"].map((sample) => (
              <Link
                key={sample}
                to="/$npa"
                params={{ npa: sample }}
                className="px-3 py-2 rounded-xl border border-border bg-card text-xs font-mono font-semibold hover:border-primary/50"
              >
                {sample}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Reusable Area Code Intelligence Dossier Card
function UsFlagBadge({ className = "w-4 h-2.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#b22234" d="M0 0h640v400H0z" />
      <path stroke="#fff" strokeWidth="30.77" d="M0 46.15h640M0 107.7h640M0 169.2h640M0 230.8h640M0 292.3h640M0 353.8h640" />
      <path fill="#3c3b6e" d="M0 0h256v215.4H0z" />
      <circle cx="42.6" cy="35.9" r="7" fill="#fff" />
      <circle cx="85.3" cy="35.9" r="7" fill="#fff" />
      <circle cx="128" cy="35.9" r="7" fill="#fff" />
      <circle cx="170.6" cy="35.9" r="7" fill="#fff" />
      <circle cx="213.3" cy="35.9" r="7" fill="#fff" />
      <circle cx="64" cy="71.8" r="7" fill="#fff" />
      <circle cx="106.6" cy="71.8" r="7" fill="#fff" />
      <circle cx="149.3" cy="71.8" r="7" fill="#fff" />
      <circle cx="192" cy="71.8" r="7" fill="#fff" />
      <circle cx="42.6" cy="107.7" r="7" fill="#fff" />
      <circle cx="85.3" cy="107.7" r="7" fill="#fff" />
      <circle cx="128" cy="107.7" r="7" fill="#fff" />
      <circle cx="170.6" cy="107.7" r="7" fill="#fff" />
      <circle cx="213.3" cy="107.7" r="7" fill="#fff" />
      <circle cx="64" cy="143.6" r="7" fill="#fff" />
      <circle cx="106.6" cy="143.6" r="7" fill="#fff" />
      <circle cx="149.3" cy="143.6" r="7" fill="#fff" />
      <circle cx="192" cy="143.6" r="7" fill="#fff" />
      <circle cx="42.6" cy="179.5" r="7" fill="#fff" />
      <circle cx="85.3" cy="179.5" r="7" fill="#fff" />
      <circle cx="128" cy="179.5" r="7" fill="#fff" />
      <circle cx="170.6" cy="179.5" r="7" fill="#fff" />
      <circle cx="213.3" cy="179.5" r="7" fill="#fff" />
    </svg>
  );
}

function CaFlagBadge({ className = "w-4 h-2.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#d80027" d="M0 0h160v320H0zM480 0h160v320H480z" />
      <path fill="#fff" d="M160 0h320v320H160z" />
      <path fill="#d80027" d="m320 60 16 46 36-12-16 40 44 8-32 30 18 36-40-16-10 40-16-40-40 16 18-36-32-30 44-8-16-40 36 12 16-46z" />
    </svg>
  );
}

function AreaCodeCard({
  item,
  now,
  isFav,
  onToggleFavorite,
  onCopyDossier,
  onInspectCode,
  isAr = false,
  t,
}: {
  item: AreaCode;
  now: Date;
  isFav: boolean;
  onToggleFavorite: (code: string) => void;
  onCopyDossier: (item: AreaCode) => void;
  onInspectCode?: ((code: string) => void) | undefined;
  isAr?: boolean | undefined;
  t: (k: string) => string;
}) {
  const clock = localTime(item.timezone, now);
  const [timeValue, ampm] = clock.time.split(" ");
  const win = callingWindow(clock.hour);
  const carrier = item.carrier || carrierFor(item.code, item.country);
  const [copiedSample, setCopiedSample] = useState(false);
  const samplePhoneNumber = `+1 (${item.code}) 555-0199`;

  const copySampleNumber = () => {
    navigator.clipboard.writeText(`+1${item.code}5550199`);
    setCopiedSample(true);
    setTimeout(() => setCopiedSample(false), 2000);
    logEngagementEvent({ action: "copy_phone", target: item.code });
  };

  const relatedCodes = AREA_CODES.filter(
    (a) => a.region === item.region && a.code !== item.code && !item.overlays?.includes(a.code)
  );

  return (
    <div
      key={`${item.code}-${item.region}`}
      className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col space-y-4"
    >
      {/* Header Row: Time Focus */}
      <div className="flex items-start justify-between gap-4">
        {/* HUGE Time */}
        <div className="flex flex-col gap-1 sm:gap-1.5">
          <div className="flex items-center gap-3">
            <Clock className="size-7 sm:size-10 text-primary/80" />
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="text-5xl sm:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tighter tabular-nums leading-none">
                {timeValue}
              </span>
              {ampm && (
                <span className="text-lg sm:text-2xl font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                  {ampm}
                </span>
              )}
            </div>
          </div>
          <div className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400 pl-10 sm:pl-13 flex items-center gap-1.5">
            <Globe2 className="size-3.5 sm:size-4" />
            <span>{item.tzLabel}</span>
          </div>
        </div>

        <button
          onClick={() => onToggleFavorite(item.code)}
          title={isFav ? "Saved to favorites" : "Save area code"}
          className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
            isFav
              ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
              : "bg-slate-50 text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:bg-slate-800 dark:text-slate-500 dark:hover:text-amber-400 dark:hover:bg-slate-700"
          }`}
        >
          <Star className={`size-4 ${isFav ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* NPA & Region Info Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none">{item.code}</span>
          <span className="text-slate-300 dark:text-slate-600 leading-none">—</span>
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300 tracking-tight leading-none">
            {item.cities[0] || item.regionName}, {item.region}
          </h3>
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
            {item.country === "US" ? (
              <UsFlagBadge className="w-3 h-2 rounded-xs" />
            ) : item.country === "CA" ? (
              <CaFlagBadge className="w-3 h-2 rounded-xs" />
            ) : item.country === "TF" ? (
              <Phone className="size-2.5 text-emerald-500" />
            ) : (
              <Globe2 className="size-2.5 text-amber-500" />
            )}
            {item.country}
          </span>
        </div>
        
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            win.status === "good"
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
              : win.status === "caution"
                ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                : "bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20"
          }`}
        >
          <span className={`size-1.5 rounded-full ${win.status === "good" ? "bg-emerald-500" : win.status === "caution" ? "bg-amber-500" : "bg-rose-500"}`} />
          {win.status === "good" ? (isAr ? "مسموح الاتصال" : "Safe to call") : win.status === "caution" ? (isAr ? "نافذة الاتصال تغلق" : "Closing soon") : (isAr ? "ممنوع الاتصال" : "Do not call")}
        </span>
      </div>

      {item.risk && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 p-2.5 text-[11px] text-rose-700 dark:text-rose-300 flex items-start gap-2">
          <ShieldAlert className="size-3.5 shrink-0 mt-0.5" />
          <span>{t("risk_body")}</span>
        </div>
      )}

      {/* Grid of Mini Cards for Specs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/60">
        <div className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">{isAr ? "المشغل الأساسي بالمنطقة" : "Incumbent Carrier"}</span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate" title={carrier}>{carrier}</span>
        </div>
        <div className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">{isAr ? "المدن" : "Cities"}</span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate" title={item.cities.join(", ")}>
            {item.cities.slice(0, 2).join(", ")} {item.cities.length > 2 ? `+${item.cities.length - 2}` : ""}
          </span>
        </div>
        <div className="col-span-2 sm:col-span-1 flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">{isAr ? "تراكبات" : "Overlays"}</span>
          <div className="flex items-center gap-1 flex-wrap">
            {item.overlays && item.overlays.length > 0 ? (
              item.overlays.map((ov) => (
                <Link
                  key={ov}
                  to="/$npa"
                  params={{ npa: ov }}
                  onClick={() => onInspectCode?.(ov)}
                  className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-[10px] font-mono font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors cursor-pointer"
                >
                  {ov}
                </Link>
              ))
            ) : (
              <span className="text-xs text-slate-400 dark:text-slate-500">-</span>
            )}
          </div>
        </div>
      </div>

      {relatedCodes.length > 0 && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex flex-col gap-2">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
            {isAr ? "مفاتيح أخرى في " + item.regionName : `Other codes in ${item.regionName}`}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {relatedCodes.slice(0, 10).map((a) => (
              <Link
                key={a.code}
                to="/$npa"
                params={{ npa: a.code }}
                onClick={() => onInspectCode?.(a.code)}
                className="px-1.5 py-0.5 bg-slate-50 border border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 rounded font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors cursor-pointer"
              >
                {a.code}
              </Link>
            ))}
            {relatedCodes.length > 10 && (
              <span className="text-[10px] text-slate-400 font-medium pl-1">
                +{relatedCodes.length - 10} {isAr ? "أخرى" : "more"}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/60 mt-1 flex-wrap">
        <button
          onClick={copySampleNumber}
          className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 py-1"
        >
          {copiedSample ? <CheckCircle2 className="size-3.5 text-emerald-500" /> : <PhoneCall className="size-3.5" />}
          <span>{copiedSample ? (isAr ? "تم النسخ" : "Copied!") : samplePhoneNumber}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onCopyDossier(item)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Copy className="size-3.5" />
            <span className="hidden sm:inline">{t("copy")}</span>
          </button>
          
          {onInspectCode && (
            <button
              onClick={() => onInspectCode(item.code)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Activity className="size-3.5" />
              <span>{isAr ? "تحليل" : "Inspect"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function AreaCodeMapCard({
  item,
  t,
  isAr = false,
}: {
  item: AreaCode;
  t: (k: string) => string;
  isAr?: boolean | undefined;
}) {
  // Leaflet (~150 KB JS + map tiles) only loads once the map is near the
  // viewport. On phones the map sits below the area code card, so it no longer
  // competes with first paint.
  const [ref, inView] = useNearViewport<HTMLDivElement>();
  const fallback = (
    <div className="w-full h-full min-h-[380px] sm:min-h-[400px] flex items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-3xl">
      <div className="animate-pulse text-slate-400">Loading Map...</div>
    </div>
  );
  return (
    <div ref={ref} className="h-full min-h-[380px] sm:min-h-[400px]">
      {inView ? (
        <Suspense fallback={fallback}>
          <AreaCodeLeafletMap item={item} t={t} isAr={isAr} />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}

function buildNpaFaqs(item: AreaCode) {
  const primaryCity = item.cities[0] || item.regionName;
  const countryName =
    item.country === "US"
      ? "the United States"
      : item.country === "CA"
        ? "Canada"
        : item.country === "TF"
          ? "North America (Toll-Free)"
          : "the Caribbean NANP region";

  const dialingAnswer =
    item.overlays.length > 0
      ? `Yes. Area code ${item.code} shares its boundary with overlay area codes (${item.overlays.join(", ")}), so 10-digit dialing is mandatory for all local calls.`
      : item.mandatory10Digit
        ? `Area code ${item.code} uses 10-digit dialing under North American Numbering Plan rules.`
        : `Area code ${item.code} operates under standard NANP dialing rules.`;

  const riskNote = item.risk
    ? " Note: This Caribbean NANP area code is flagged for potential Wangiri (one-ring) international toll fraud."
    : "";
  const rule = getStateDialingRule(item.region, item.country);
  const introducedFaq = buildIntroducedFaq(item.code);

  return [
    {
      question: `Where is area code ${item.code} located?`,
      answer: `Area code ${item.code} serves ${item.regionName} (${item.region}) in ${countryName}, covering cities and rate centers including ${item.cities.join(", ")}.`,
    },
    {
      question: `What time zone is area code ${item.code} in?`,
      answer: `Area code ${item.code} operates in the ${item.tzLabel} timezone (${item.timezone}).`,
    },
    {
      question: `What are the legal calling hours for area code ${item.code}?`,
      answer: rule.detailEn,
    },
    {
      question: `Does area code ${item.code} have overlays or require 10-digit dialing?`,
      answer: `${dialingAnswer}${riskNote}`,
    },
    ...(introducedFaq ? [introducedFaq] : []),
  ];
}

function NpaRouteComponent() {
  const { npa } = Route.useParams();
  const { t, lang } = useI18n();
  const isAr = lang === "ar";

  const [now, setNow] = useState(new Date());
  const [copiedToast, setCopiedToast] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedHeroMatchIdx, setSelectedHeroMatchIdx] = useState(0);

  useEffect(() => {
    setSelectedHeroMatchIdx(0);
  }, [npa]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      const favs = localStorage.getItem("entec:favorites");
      if (favs) setFavorites(JSON.parse(favs));
    } catch {
      // ignore
    }
  }, []);

  const toggleFavorite = (code: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code];
      localStorage.setItem("entec:favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const triggerToast = (msg: string) => {
    setCopiedToast(msg);
    setTimeout(() => setCopiedToast(null), 2500);
  };

  const firestoreReady = useIdleReady();
  const { data: dbAreaCodes } = useQuery({
    queryKey: ["areaCodesList"],
    queryFn: fetchAreaCodesFromDb,
    // Deferred until the browser is idle so Firestore stays off the critical path.
    enabled: isFirebaseConfigured && firestoreReady,
  });

  const activeAreaCodes: AreaCode[] = useMemo(() => {
    if (!dbAreaCodes || dbAreaCodes.length === 0) return AREA_CODES;
    const dbCodesMap = new Map<string, AreaCode>();
    for (const record of dbAreaCodes) {
      dbCodesMap.set(record.code, adaptDbRecordToAreaCode(record));
    }
    const merged: AreaCode[] = [];
    for (const base of AREA_CODES) {
      if (dbCodesMap.has(base.code)) {
        const db = dbCodesMap.get(base.code)!;
        merged.push({
          ...base,
          ...db,
          region: (db.region && db.region.length === 2) ? db.region : base.region,
          regionName: db.regionName || base.regionName,
          carrier: (db.carrier && db.carrier !== "Major NANP Carrier") ? db.carrier : base.carrier,
          cities: (db.cities && db.cities.length > 0 && db.cities[0] !== db.regionName) ? db.cities : base.cities,
          overlays: NPA_FACTS[base.code] ? base.overlays : (db.overlays && db.overlays.length > 0) ? db.overlays : base.overlays,
          timezone: db.timezone || base.timezone,
          tzLabel: db.tzLabel || base.tzLabel,
          country: db.country || base.country,
        });
        dbCodesMap.delete(base.code);
      } else {
        merged.push(base);
      }
    }
    for (const extra of dbCodesMap.values()) {
      merged.push(extra);
    }
    return merged.sort((a, b) => a.code.localeCompare(b.code));
  }, [dbAreaCodes]);

  const activeAreaCodeMap = useMemo(() => {
    return activeAreaCodes.reduce((acc, a) => {
      (acc[a.code] ||= []).push(a);
      return acc;
    }, {} as Record<string, AreaCode[]>);
  }, [activeAreaCodes]);

  const lookupResult = useMemo(() => {
    return lookup(npa, activeAreaCodes, activeAreaCodeMap);
  }, [npa, activeAreaCodes, activeAreaCodeMap]);

  const activeHeroMatch = useMemo(() => {
    if (!lookupResult.matches || lookupResult.matches.length === 0) return null;
    const clamped = Math.min(selectedHeroMatchIdx, lookupResult.matches.length - 1);
    return lookupResult.matches[clamped] || lookupResult.matches[0];
  }, [lookupResult.matches, selectedHeroMatchIdx]);

  const nearbyCodes = useMemo(
    () => (activeHeroMatch ? getNearbyAreaCodes(activeHeroMatch, activeAreaCodes, 6) : []),
    [activeHeroMatch, activeAreaCodes],
  );

  const heroCoords = useMemo(
    () => (activeHeroMatch ? getAreaCodeCoordinates(activeHeroMatch) : null),
    [activeHeroMatch],
  );

  const stateRule = useMemo(
    () =>
      activeHeroMatch
        ? getStateDialingRule(activeHeroMatch.region, activeHeroMatch.country)
        : null,
    [activeHeroMatch],
  );

  const stateSlug = activeHeroMatch ? regionToSlug(activeHeroMatch.regionName) : "";
  const relatedPosts = useMemo(
    () => (activeHeroMatch ? getRelatedPostsForCode(activeHeroMatch.code, 2) : []),
    [activeHeroMatch],
  );

  const fallbackNarrative = useMemo(() => {
    if (!activeHeroMatch) return null;
    const primaryCity =
      (activeHeroMatch.cities && activeHeroMatch.cities.length > 0 && activeHeroMatch.cities[0]) ||
      activeHeroMatch.regionName ||
      activeHeroMatch.region;
    return synthesizeAuthoritativeNarrative({
      code: activeHeroMatch.code,
      city: primaryCity,
      region: activeHeroMatch.regionName || activeHeroMatch.region,
      state: activeHeroMatch.regionName || activeHeroMatch.region,
      country: activeHeroMatch.country || "US",
      timezone: activeHeroMatch.tzLabel || activeHeroMatch.timezone || "Eastern Time (ET)",
      carrier: activeHeroMatch.carrier || "",
      cities: activeHeroMatch.cities,
      overlays: activeHeroMatch.overlays,
      mandatory10Digit: activeHeroMatch.mandatory10Digit,
      ...(heroCoords ? { coords: heroCoords } : {}),
      nearbyCodes: nearbyCodes.map((n) => ({
        code: n.item.code,
        city: n.item.cities[0] || n.item.regionName,
        distanceMi: n.distanceMi,
      })),
      ...(stateRule ? { ruleSummaryEn: stateRule.detailEn } : {}),
      risk: activeHeroMatch.risk,
    });
  }, [activeHeroMatch, heroCoords, nearbyCodes, stateRule]);

  const { data: activeNarrative, isLoading: isNarrativeLoading } = useQuery({
    queryKey: ["areaNarrative", activeHeroMatch?.code],
    queryFn: async () => {
      if (!activeHeroMatch) return null;
      const { getAreaNarrative, generateAndSaveNarrative } = await loadNarrativeService();
      const existing = await getAreaNarrative(activeHeroMatch.code);
      if (existing) return existing;

      const primaryCity =
        (activeHeroMatch.cities && activeHeroMatch.cities.length > 0 && activeHeroMatch.cities[0]) ||
        activeHeroMatch.regionName ||
        activeHeroMatch.region;

      const generated = await generateAndSaveNarrative({
        code: activeHeroMatch.code,
        city: primaryCity,
        region: activeHeroMatch.regionName || activeHeroMatch.region,
        state: activeHeroMatch.regionName || activeHeroMatch.region,
        country: activeHeroMatch.country || "US",
        timezone: activeHeroMatch.tzLabel || activeHeroMatch.timezone || "Eastern Time (ET)",
        carrier: activeHeroMatch.carrier || "",
      });
      return generated;
    },
    enabled: Boolean(activeHeroMatch?.code) && firestoreReady,
    staleTime: 1000 * 60 * 60 * 24,
  });

  // History always comes from NANPA records when available, never from generated text.
  const displayedNarrative = useMemo(() => {
    const n = activeNarrative ?? fallbackNarrative;
    if (!n || !activeHeroMatch) return n;
    const nanpaHistory = buildNpaHistoryParagraph(activeHeroMatch.code, activeHeroMatch.regionName, "en");
    return nanpaHistory ? { ...n, history: nanpaHistory } : n;
  }, [activeNarrative, fallbackNarrative, activeHeroMatch]);

  const npaFaqs = useMemo(
    () => (activeHeroMatch ? buildNpaFaqs(activeHeroMatch) : []),
    [activeHeroMatch],
  );

  const npaJsonLd = useMemo(() => {
    if (!activeHeroMatch) return null;
    const primaryCity = activeHeroMatch.cities[0] || activeHeroMatch.regionName;
    const homeUrl = isAr ? `${COMPANY.url}/ar` : COMPANY.url;
    const pageUrl = isAr ? `${COMPANY.url}/ar/${activeHeroMatch.code}` : `${COMPANY.url}/${activeHeroMatch.code}`;
    const stateUrl = isAr ? `${COMPANY.url}/ar/state/${stateSlug}` : `${COMPANY.url}/state/${stateSlug}`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: homeUrl },
            { "@type": "ListItem", position: 2, name: activeHeroMatch.regionName, item: stateUrl },
            { "@type": "ListItem", position: 3, name: isAr ? `مفتاح ${activeHeroMatch.code}` : `Area Code ${activeHeroMatch.code}`, item: pageUrl },
          ],
        },
        {
          "@type": "WebPage",
          name: `Area Code ${activeHeroMatch.code} — ${primaryCity}, ${activeHeroMatch.regionName} Phone Intelligence`,
          description: `Lookup timezone (${activeHeroMatch.tzLabel}), TCPA calling hours, carrier info, and cities for area code ${activeHeroMatch.code} in ${activeHeroMatch.regionName}.`,
          url: pageUrl,
          author: { "@id": `${COMPANY.url}/#organization` },
          publisher: { "@id": `${COMPANY.url}/#organization` },
          about: {
            "@type": "Place",
            name: `${primaryCity}, ${activeHeroMatch.regionName}`,
            ...(heroCoords
              ? {
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: heroCoords[0],
                    longitude: heroCoords[1],
                  },
                }
              : {}),
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: activeHeroMatch.regionName,
            },
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: npaFaqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        },
      ],
    };
  }, [activeHeroMatch, npaFaqs, isAr, stateSlug, heroCoords]);

  const copyDossierHandler = (item: AreaCode) => {
    const clock = localTime(item.timezone, now);
    const win = callingWindow(clock.hour);
    const carrier = item.carrier || carrierFor(item.code, item.country);
    const info = `ENTEC Official NPA Telecommunications Record:
Area Code: ${item.code}
State/Region: ${item.regionName} (${item.region})
Country: ${item.country}
Primary Cities: ${item.cities.join(", ")}
Timezone: ${item.tzLabel} (${clock.time})
TCPA Window: ${win.label} (${win.detail})
Dominant Carrier: ${carrier}
Overlays: ${item.overlays.join(", ") || "None"}
Dialing Rule: ${item.mandatory10Digit ? "10-Digit Mandatory" : "7/10-Digit"}
Caribbean Fraud Risk: ${item.risk ? "YES - HIGH RISK" : "No"}`;
    navigator.clipboard.writeText(info);
    triggerToast(isAr ? `تم نسخ معلومات ${item.code}` : `Copied NPA ${item.code} details!`);
    logEngagementEvent({
      action: "copy_dossier",
      target: item.code,
      details: { region: item.region, country: item.country, carrier },
    });
  };

  if (!activeHeroMatch) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-12">
          <div className="glass-panel p-8 sm:p-12 text-center rounded-3xl border border-dashed border-border/90">
            <h1 className="text-xl font-bold text-foreground">
              {isAr ? `لا توجد نتائج مطابقة للكود "${npa}"` : `No matching records found for area code "${npa}"`}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {isAr ? "تأكد من إدخال مفتاح منطقة صحيح مكون من 3 أرقام." : "Verify you entered a valid 3-digit North American area code."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link to="/" className="btn-primary inline-flex">
                {isAr ? "العودة للصفحة الرئيسية" : "Return Home"}
              </Link>
              {["212", "310", "305", "416", "800"].map((sample) => (
                <Link
                  key={sample}
                  to="/$npa"
                  params={{ npa: sample }}
                  className="px-3 py-2 rounded-xl border border-border bg-card text-xs font-mono font-semibold hover:border-primary/50"
                >
                  {sample}
                </Link>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <div className="pointer-events-none fixed inset-0 opacity-[0.035] dark:opacity-[0.14] [background-image:radial-gradient(#2563eb_1.25px,transparent_1.25px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_30%,transparent_90%)]" />

      {copiedToast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-card border border-primary/40 px-4 py-2.5 text-sm font-semibold text-primary shadow-xl glow-ring animate-in fade-in slide-in-from-bottom-3">
          {copiedToast}
        </div>
      )}

      <main className="flex-1 mx-auto max-w-6xl w-full px-4 sm:px-6 py-6 sm:py-10 z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-between flex-wrap gap-2">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="inline-flex items-center gap-1.5 font-medium hover:text-foreground transition-colors">
                <ArrowLeft className="size-3.5 rtl:rotate-180" />
                <span>{isAr ? "الرئيسية" : "Home"}</span>
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                to="/state/$state"
                params={{ state: stateSlug }}
                className="font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {activeHeroMatch.regionName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-mono font-bold text-primary">{activeHeroMatch.code}</li>
          </ol>
        </nav>

        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h1 className="font-display text-xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
                <Zap className="size-4 sm:size-5 text-primary shrink-0" />
                <span>
                  {isAr
                    ? `مفتاح ${activeHeroMatch.code} — ${activeHeroMatch.cities[0] || activeHeroMatch.regionName} (${activeHeroMatch.region})`
                    : `Area Code ${activeHeroMatch.code} — ${activeHeroMatch.cities[0] || activeHeroMatch.regionName}, ${activeHeroMatch.region}`}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                {isAr
                  ? `${activeHeroMatch.regionName} · ${activeHeroMatch.tzLabel}`
                  : `${activeHeroMatch.regionName} · ${activeHeroMatch.tzLabel} Live Time & TCPA Status`}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
              <AreaCodeCard
                item={activeHeroMatch}
                now={now}
                isFav={favorites.includes(activeHeroMatch.code)}
                onToggleFavorite={toggleFavorite}
                onCopyDossier={copyDossierHandler}
                isAr={isAr}
                t={t}
              />

              <AreaCodeMapCard
                item={activeHeroMatch}
                t={t}
                isAr={isAr}
              />
            </div>

            <AreaCodeNarrativeSection
              narrative={displayedNarrative ?? null}
              isLoading={isNarrativeLoading && !displayedNarrative}
              isAr={isAr}
            />

            {/* Programmatic Data Depth: Verified Specs, Jurisdictional Curfew & Neighboring Codes */}
            <section className="rounded-2xl border border-border/80 bg-card/60 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-background/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">
                    {isAr ? "الإحداثيات" : "Coordinates"}
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    {heroCoords ? `${heroCoords[0].toFixed(2)}°, ${heroCoords[1].toFixed(2)}°` : "—"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-background/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">
                    {isAr ? "التصنيف" : "Classification"}
                  </span>
                  <span className="font-semibold text-foreground">
                    {ORIGINAL_1947_NPAS.has(activeHeroMatch.code)
                      ? isAr ? "أصلي (1947)" : "Original 1947 NPA"
                      : activeHeroMatch.overlays.length > 0
                        ? isAr ? "مفتاح متداخل" : "Overlay NPA"
                        : isAr ? "مفتاح مستقل" : "Dedicated NPA"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-background/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">
                    {isAr ? "قاعدة التوقيت" : "Curfew Rule"}
                  </span>
                  <span className="font-semibold text-foreground truncate block">
                    {stateRule ? (isAr ? stateRule.windowAr : stateRule.windowEn) : activeHeroMatch.tzLabel}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-background/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">
                    {isAr ? "دليل الولاية" : "Jurisdiction Hub"}
                  </span>
                  <Link
                    to="/state/$state"
                    params={{ state: stateSlug }}
                    className="font-semibold text-primary hover:underline truncate block"
                  >
                    {activeHeroMatch.regionName} ({activeHeroMatch.region}) →
                  </Link>
                </div>
              </div>

              {nearbyCodes.length > 0 && (
                <div className="pt-3 border-t border-border/60 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    {isAr ? "أكواد مجاورة جغرافياً:" : "Nearby Area Codes:"}
                  </span>
                  {nearbyCodes.map(({ item: n, distanceMi }) => (
                    <Link
                      key={n.code}
                      to="/$npa"
                      params={{ npa: n.code }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background/80 hover:bg-primary/15 hover:border-primary/40 border border-border/70 text-xs transition-colors"
                    >
                      <span className="font-mono font-bold text-primary">{n.code}</span>
                      <span className="text-muted-foreground">{n.cities[0] || n.region}</span>
                      <span className="text-[10px] font-mono text-muted-foreground/80">
                        · {distanceMi}mi
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {relatedPosts.length > 0 && (
                <div className="pt-3 border-t border-border/60 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    {isAr ? "أدلة ذات صلة:" : "Related Guides:"}
                  </span>
                  {relatedPosts.map((post) => (
                    <Link
                      key={post.slug}
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="px-2.5 py-1 rounded-lg bg-background/80 hover:bg-primary/15 hover:border-primary/40 border border-border/70 text-xs font-medium text-foreground/90 hover:text-primary transition-colors"
                    >
                      {isAr && post.titleAr ? post.titleAr : post.title} →
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <NpaHistoryFacts
              code={activeHeroMatch.code}
              regionName={activeHeroMatch.regionName}
              isAr={isAr}
            />

            {/* Programmatic SEO FAQ matching FAQPage JSON-LD (collapsible to keep UI clean) */}
            <section className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3" aria-labelledby="npa-faq-heading">
              <h2 id="npa-faq-heading" className="font-display text-base sm:text-lg font-bold text-foreground">
                {isAr ? `أسئلة شائعة: كود ${activeHeroMatch.code}` : `Quick Answers: Area Code ${activeHeroMatch.code}`}
              </h2>
              <div className="divide-y divide-border/60">
                {npaFaqs.map((faq, idx) => (
                  <details key={idx} className="group py-2.5">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm font-semibold text-foreground hover:text-primary transition-colors">
                      <span>{faq.question}</span>
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground group-open:rotate-180 transition-transform" />
                    </summary>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section
              className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3"
              aria-labelledby="npa-wcm-heading"
            >
              <h2 id="npa-wcm-heading" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <PhoneCall className="size-4 text-primary" />
                {isAr ? `مين كلمني من ${activeHeroMatch.code}؟` : `Who called me from ${activeHeroMatch.code}?`}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isAr
                  ? "اكتب باقي الرقم لترى بلاغات الزوار عنه أو لتبلغ عن مكالمة مزعجة."
                  : "Type the rest of the number to read visitor reports about it or report an unwanted call."}
              </p>
              <NumberLookupForm isAr={isAr} npa={activeHeroMatch.code} />
            </section>

            <NpaGuideLinks
              code={activeHeroMatch.code}
              country={activeHeroMatch.country}
              risk={activeHeroMatch.risk}
              isAr={isAr}
            />

            <GoogleAdBanner format="horizontal" />
          </div>
        </div>
      </main>
      <Footer />
      {npaJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(npaJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </div>
  );
}
