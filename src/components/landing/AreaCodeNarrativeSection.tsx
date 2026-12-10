import React from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import type { AreaCodeNarrative } from "../../types/narrative";

interface AreaCodeNarrativeSectionProps {
  narrative: AreaCodeNarrative | null;
  isLoading?: boolean;
  isAr?: boolean;
  onRefresh?: () => void;
}

export const AreaCodeNarrativeSection: React.FC<AreaCodeNarrativeSectionProps> = ({
  narrative,
  isLoading = false,
  isAr = false,
}) => {
  if (isLoading) {
    return (
      <div className="my-6 rounded-2xl border border-border/70 bg-card/60 p-5 animate-pulse">
        <div className="h-4 w-48 rounded bg-primary/20 mb-3" />
        <div className="h-4 w-full rounded bg-muted/50" />
      </div>
    );
  }

  if (!narrative) {
    return null;
  }

  const sections = [
    {
      title: isAr ? "التاريخ" : "History",
      body: narrative.history,
    },
    {
      title: isAr ? "التغطية الجغرافية" : "Geographic Reach",
      body: narrative.geographicCoverage,
    },
    {
      title: isAr ? "الملف الاقتصادي" : "Commercial Profile",
      body: narrative.economicProfile,
    },
    {
      title: isAr ? "قواعد الاتصال" : "Dialing & TCPA Rules",
      body: narrative.dialingRules,
    },
  ];

  return (
    <section
      className="my-6 w-full rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-4"
      aria-labelledby="area-code-narrative-title"
    >
      <div className="flex items-center gap-2">
        <BookOpen className="size-4 text-primary shrink-0" />
        <h2
          id="area-code-narrative-title"
          className="text-base sm:text-lg font-display font-bold text-foreground tracking-tight"
        >
          {isAr
            ? `ملخص مفتاح المنطقة ${narrative.code} (${narrative.city})`
            : `Area Code ${narrative.code} Overview (${narrative.city})`}
        </h2>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{narrative.summary}</p>

      <details className="group border-t border-border/60 pt-3">
        <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-semibold text-primary hover:underline">
          <span>
            {isAr
              ? "عرض التفاصيل الكاملة (التاريخ، التغطية، وقواعد الاتصال)"
              : "Show Full Telecom Details (History, Coverage & Dialing Rules)"}
          </span>
          <ChevronDown className="size-4 group-open:rotate-180 transition-transform" />
        </summary>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {sections.map((sec) => (
            <div key={sec.title} className="rounded-xl border border-border/60 bg-background/50 p-4 space-y-1">
              <h3 className="text-xs font-semibold text-foreground">{sec.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        {narrative.funFacts && narrative.funFacts.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground list-disc list-inside">
            {narrative.funFacts.map((fact, idx) => (
              <li key={idx}>{fact}</li>
            ))}
          </ul>
        )}
      </details>
    </section>
  );
};

export default AreaCodeNarrativeSection;
