import React from "react";
import { CheckCircle2 } from "lucide-react";

interface TrustBarProps {
  isAr?: boolean;
}

export const TrustBar: React.FC<TrustBarProps> = ({ isAr = false }) => {
  const authorities = [
    { name: "NANPA", status: "Official Registry" },
    { name: "FCC", status: "47 CFR § 64.1200" },
    { name: "CRTC", status: "Canada Rules" },
    { name: "TCPA", status: "Safe Harbor" },
    { name: "LERG", status: "Routing Guide" },
  ];

  return (
    <div className="w-full glass-panel p-4 sm:p-5 rounded-2xl border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground shrink-0">
        {isAr ? "المصادر الرسمية المعتمدة" : "Authoritative Data Sources"}
      </span>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 flex-1">
        {authorities.map((item) => (
          <div
            key={item.name}
            className="px-3 py-2 rounded-xl bg-white/80 dark:bg-card/70 border border-slate-200/90 dark:border-white/10 flex items-center justify-between gap-2"
          >
            <div>
              <div className="text-xs font-bold font-mono text-primary">{item.name}</div>
              <div className="text-[10px] text-muted-foreground truncate">{item.status}</div>
            </div>
            <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustBar;
