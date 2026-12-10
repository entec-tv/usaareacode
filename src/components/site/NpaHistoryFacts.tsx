import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { History } from "lucide-react";
import { AREA_CODE_MAP } from "@/data/areaCodes";
import { NPA_FACTS, NPA_FACTS_SOURCE } from "@/data/npaFacts";
import {
  buildNpaHistoryParagraph,
  describeLocalDialing,
  describeNanpaTimeZone,
  formatNanpaDate,
} from "@/lib/npa-history";

function CodeChip({ code }: { code: string }) {
  if (AREA_CODE_MAP[code]) {
    return (
      <Link
        to="/$npa"
        params={{ npa: code }}
        className="px-1.5 py-0.5 rounded bg-background/80 border border-border/70 font-mono font-semibold text-primary hover:bg-primary/15 transition-colors"
      >
        {code}
      </Link>
    );
  }
  return (
    <span className="px-1.5 py-0.5 rounded bg-background/80 border border-border/70 font-mono font-semibold text-foreground/80">
      {code}
    </span>
  );
}

function Chips({ codes }: { codes: string[] }) {
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {codes.map((c) => (
        <CodeChip key={c} code={c} />
      ))}
    </span>
  );
}

/**
 * "History & NANPA facts" block for one area code. Renders nothing when NANPA
 * has no record for the code, so no page ever shows guessed data.
 */
export function NpaHistoryFacts({
  code,
  regionName,
  isAr,
}: {
  code: string;
  regionName: string;
  isAr: boolean;
}) {
  const f = NPA_FACTS[code];
  if (!f) return null;
  const lang = isAr ? "ar" : "en";
  const paragraph = buildNpaHistoryParagraph(code, regionName, lang);
  const tz = f.nonGeographic ? undefined : describeNanpaTimeZone(f.tz, lang);
  const dialing = f.nonGeographic ? undefined : describeLocalDialing(f.localDialing, lang);

  const rows: { label: string; value: ReactNode }[] = [];
  if (f.inService) {
    rows.push({
      label: isAr ? "تاريخ بدء الخدمة" : "In service since",
      value:
        f.inService === "1947"
          ? isAr
            ? "1947 (من الأكواد الأصلية)"
            : "1947 (original area code)"
          : formatNanpaDate(f.inService, lang),
    });
  }
  if (f.parent) {
    rows.push({
      label: isAr ? "أُنشئ من الكود" : "Created from",
      value: <Chips codes={[f.parent]} />,
    });
  }
  if (f.overlays?.length) {
    rows.push({
      label: isAr ? "الأكواد المتداخلة (نفس المنطقة)" : "Overlay complex",
      value: <Chips codes={f.overlays} />,
    });
  }
  if (f.children?.length) {
    rows.push({
      label: isAr ? "أكواد نشأت منه لاحقًا" : "Later codes created from it",
      value: <Chips codes={f.children} />,
    });
  }
  if (tz) rows.push({ label: isAr ? "المنطقة الزمنية (NANPA)" : "Time zone (NANPA)", value: tz });
  if (dialing)
    rows.push({ label: isAr ? "طلب المكالمات المحلية" : "Local call dialing", value: dialing });
  if (f.reliefPlanning) {
    rows.push({
      label: isAr ? "تخطيط لكود جديد" : "Relief planning",
      value: isAr ? "جارٍ (قد يُضاف كود جديد)" : "In progress (a new code may be added)",
    });
  }
  if (!rows.length && !paragraph) return null;

  return (
    <section
      className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3"
      aria-labelledby="npa-history-heading"
    >
      <h2
        id="npa-history-heading"
        className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2"
      >
        <History className="size-4 text-primary" aria-hidden="true" />
        {isAr ? `تاريخ وحقائق كود المنطقة ${code}` : `Area Code ${code} History & Facts`}
      </h2>
      {paragraph && <p className="text-sm text-muted-foreground leading-relaxed">{paragraph}</p>}
      {rows.length > 0 && (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="p-3 rounded-xl bg-background/60 border border-border/60">
              <dt className="text-[10px] uppercase font-mono text-muted-foreground">{r.label}</dt>
              <dd className="mt-1 font-semibold text-foreground">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="text-[11px] text-muted-foreground/80">
        {isAr ? "المصدر: " : "Source: "}
        <a
          href={NPA_FACTS_SOURCE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary"
        >
          {NPA_FACTS_SOURCE.name}
        </a>
        {NPA_FACTS_SOURCE.fileDate
          ? isAr
            ? ` (بيانات بتاريخ ${formatNanpaDate(NPA_FACTS_SOURCE.fileDate, "ar")})`
            : ` (data as of ${formatNanpaDate(NPA_FACTS_SOURCE.fileDate, "en")})`
          : ""}
      </p>
    </section>
  );
}
