import { Link } from "@tanstack/react-router";
import { BookOpen, Building2, Clock, History, HelpCircle } from "lucide-react";
import type { StateFacts, StateFaq } from "@/lib/state-facts";
import { joinCodes, zoneName } from "@/lib/state-facts";
import { formatNanpaDate } from "@/lib/npa-history";
import { localTime } from "@/lib/nanp";
import { getGuide, type Guide } from "@/data/guides";

function CodeLink({ code }: { code: string }) {
  return (
    <Link to="/$npa" params={{ npa: code }} className="font-mono font-bold text-primary hover:underline">
      {code}
    </Link>
  );
}

function CodeList({ codes, sep = ", " }: { codes: string[]; sep?: string }) {
  return (
    <>
      {codes.map((c, i) => (
        <span key={c}>
          {i > 0 && sep}
          <CodeLink code={c} />
        </span>
      ))}
    </>
  );
}

export function StateFactsSections({
  name,
  facts,
  faqs,
  country,
  isAr,
  now,
}: {
  name: string;
  facts: StateFacts;
  faqs: StateFaq[];
  country: string;
  isAr: boolean;
  now: Date;
}) {
  const lang = isAr ? "ar" : "en";
  const dated = facts.timeline.filter((t) => t.inService);
  const recent = facts.addedSince2000;
  const topCities = facts.cities.slice(0, 18);

  const intro: string[] = [];
  if (facts.originals.length) {
    intro.push(
      isAr
        ? `يعود تاريخ أكواد ${name} إلى عام 1947، حين أُنشئ ${facts.originals.length === 1 ? `الكود ${facts.originals[0]}` : `الأكواد ${joinCodes(facts.originals, lang)}`} ضمن أكواد المناطق الأصلية لخطة الترقيم لأمريكا الشمالية.`
        : `${name}'s area code history starts in 1947, when ${facts.originals.length === 1 ? `area code ${facts.originals[0]} was` : `area codes ${joinCodes(facts.originals, lang)} were`} created as part of the original North American Numbering Plan.`,
    );
  } else if (dated[0]) {
    intro.push(
      isAr
        ? `أقدم كود منطقة حالي في ${name} هو ${dated[0].code}، ودخل الخدمة ${dated[0].inService!.length === 4 ? "عام" : "في"} ${formatNanpaDate(dated[0].inService!, lang)}.`
        : `The oldest current area code in ${name} is ${dated[0].code}, in service since ${formatNanpaDate(dated[0].inService!, lang)}.`,
    );
  }
  if (recent.length && dated.length > 1) {
    intro.push(
      isAr
        ? `ومنذ عام 2000 أُضيف ${recent.length} ${recent.length === 1 ? "كود جديد" : "أكواد جديدة"} مع ازدياد الطلب على الأرقام، معظمها كأكواد متداخلة (overlay) تشترك في نفس المنطقة مع الأكواد القديمة.`
        : `Since 2000, ${recent.length} new ${recent.length === 1 ? "code has" : "codes have"} been added as demand for phone numbers grew, most of them as overlays that share territory with older codes.`,
    );
  }

  const guideOrder =
    country === "CARIB"
      ? ["area-codes-to-avoid", "how-to-call-the-usa-from-abroad", "how-to-identify-a-caller-by-area-code"]
      : ["how-to-identify-a-caller-by-area-code", "calls-from-your-own-area-code", "how-to-call-the-usa-from-abroad", "area-codes-to-avoid"];
  const guides = guideOrder.map((s) => getGuide(s)).filter((g): g is Guide => Boolean(g));

  return (
    <>
      {dated.length > 0 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/80 space-y-4" aria-labelledby="state-history">
          <h2 id="state-history" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <History className="size-4 text-primary" />
            {isAr ? `تاريخ أكواد المناطق في ${name}` : `History of ${name} Area Codes`}
          </h2>
          {intro.length > 0 && <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">{intro.join(" ")}</p>}
          <ol className="relative border-s border-border/70 ms-2 space-y-3">
            {facts.timeline.map((t) => (
              <li key={t.code} className="ps-4">
                <span className="absolute -start-1.5 mt-1.5 size-3 rounded-full bg-primary/70 border-2 border-background" aria-hidden="true" />
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                  <span className="font-mono text-xs text-muted-foreground min-w-[5.5rem]">
                    {t.inService ? formatNanpaDate(t.inService, lang) : isAr ? "غير مسجل" : "Not recorded"}
                  </span>
                  <CodeLink code={t.code} />
                  <span className="text-foreground">{t.cities.join(", ")}</span>
                </div>
                {(t.parent || t.overlays.length > 0) && (
                  <div className="text-xs text-muted-foreground mt-0.5 ms-0 sm:ms-[6rem]">
                    {t.parent && (
                      <span>
                        {isAr ? "أُنشئ من " : "Created from "}
                        <CodeLink code={t.parent} />
                      </span>
                    )}
                    {t.parent && t.overlays.length > 0 && <span> · </span>}
                    {t.overlays.length > 0 && (
                      <span>
                        {isAr ? "يتداخل مع " : "Overlay with "}
                        <CodeList codes={t.overlays} />
                      </span>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
          {facts.upcoming.length > 0 && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-foreground space-y-1">
              {facts.upcoming.map((u) => (
                <p key={u.code}>
                  <strong>{isAr ? `كود قادم: ${u.code}` : `Coming soon: ${u.code}`}</strong>{" "}
                  {isAr
                    ? `خصصته NANPA${u.assigned ? ` في ${formatNanpaDate(u.assigned, lang)}` : ""} كتداخل مع ${joinCodes(u.overlayWith ?? [u.parent!], lang)}${u.plannedInService ? `؛ الموعد المخطط ${formatNanpaDate(u.plannedInService, lang)}` : "؛ لم يُحدد موعد بعد"}.`
                    : `assigned by NANPA${u.assigned ? ` on ${formatNanpaDate(u.assigned, lang)}` : ""} as an overlay of ${joinCodes(u.overlayWith ?? [u.parent!], lang)}${u.plannedInService ? `; planned in-service date ${formatNanpaDate(u.plannedInService, lang)}` : "; no in-service date set yet"}.`}
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {facts.zones.length > 0 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/80 space-y-3" aria-labelledby="state-zones">
          <h2 id="state-zones" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Clock className="size-4 text-primary" />
            {facts.zones.length > 1
              ? isAr
                ? `${name} تمتد على ${facts.zones.length === 2 ? "منطقتين زمنيتين" : `${facts.zones.length} مناطق زمنية`}`
                : `${name} Spans ${facts.zones.length} Time Zones`
              : isAr
                ? `التوقيت في ${name}`
                : `Time Zone in ${name}`}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {facts.zones.map((z) => (
              <div key={z.label} className="rounded-xl border border-border/70 bg-background/40 p-3 space-y-1">
                <div className="text-xs font-semibold text-muted-foreground">{zoneName(z, lang)}</div>
                <div className="font-mono text-xl font-black text-foreground" suppressHydrationWarning>
                  {localTime(z.iana, now).time}
                </div>
                <div className="text-xs text-muted-foreground">
                  {z.mainCodes.length > 0 && (
                    <div>
                      <CodeList codes={z.mainCodes} />
                    </div>
                  )}
                  {z.partialCodes.length > 0 && (
                    <div>
                      {isAr ? "أجزاء من " : "Parts of "}
                      <CodeList codes={z.partialCodes} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          {facts.zones.some((z) => z.partialCodes.length > 0) && (
            <p className="text-[11px] text-muted-foreground">
              {isAr
                ? "«أجزاء من» تعني أن NANPA تسجل هذا الكود في أكثر من منطقة زمنية؛ تأكد من مدينة المتصل قبل الاتصال."
                : "“Parts of” means NANPA lists that code in more than one time zone, so check the caller's city before you call."}
            </p>
          )}
        </section>
      )}

      {topCities.length > 1 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/80 space-y-3" aria-labelledby="state-cities">
          <h2 id="state-cities" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Building2 className="size-4 text-primary" />
            {isAr ? `أهم مدن ${name} وأكوادها` : `Major Cities in ${name} and Their Area Codes`}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-sm">
            {topCities.map((c) => (
              <li key={c.city} className="flex items-baseline justify-between gap-2 border-b border-border/40 py-1">
                <span className="text-foreground">{c.city}</span>
                <span className="text-xs">
                  <CodeList codes={c.codes} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-border/80 space-y-3" aria-labelledby="state-faq">
          <h2 id="state-faq" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="size-4 text-primary" />
            {isAr ? `أسئلة شائعة عن أكواد ${name}` : `${name} Area Code FAQ`}
          </h2>
          <div className="divide-y divide-border/50">
            {faqs.map((f) => (
              <div key={f.question} className="py-3">
                <h3 className="text-sm font-semibold text-foreground">{f.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3" aria-labelledby="state-guides">
          <h2 id="state-guides" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <BookOpen className="size-4 text-primary" />
            {isAr ? "أدلة مفيدة" : "Helpful Guides"}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  to="/guides/$slug"
                  params={{ slug: g.slug }}
                  className="block h-full rounded-xl border border-border/70 bg-background/40 hover:border-primary/50 p-3 text-sm font-semibold text-foreground transition-colors"
                >
                  {(isAr ? g.ar : g.en).title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-[11px] text-muted-foreground">
        {isAr
          ? `المصدر: قاعدة بيانات أكواد المناطق من NANPA (ملف بتاريخ ${formatNanpaDate(facts.source.fileDate, lang)}) للتواريخ والتداخلات والتوقيت وقواعد الاتصال؛ المدن من دليل الموقع. `
          : `Source: NANPA NPA database (file dated ${formatNanpaDate(facts.source.fileDate, lang)}) for dates, overlays, time zones and dialing rules; cities from this site's directory. `}
        <Link to="/methodology" className="underline hover:text-foreground">
          {isAr ? "المنهجية" : "Methodology"}
        </Link>
      </p>
    </>
  );
}
