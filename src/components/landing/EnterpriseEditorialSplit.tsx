import React, { useState } from "react";
import {
  ShieldCheck,
  Clock,
  ArrowRight,
  ShieldAlert,
  Activity,
  Globe2,
} from "lucide-react";

interface EnterpriseEditorialSplitProps {
  onInspectCode?: (code: string) => void;
  onNavigateToConverter: () => void;
  onNavigateToBulk?: () => void;
  isAr: boolean;
}

const TIMEZONE_PRESETS = [
  { id: "ET", offsetHours: -4 },
  { id: "CT", offsetHours: -5 },
  { id: "MT", offsetHours: -6 },
  { id: "PT", offsetHours: -7 },
  { id: "HT", offsetHours: -10 },
];

export const EnterpriseEditorialSplit: React.FC<EnterpriseEditorialSplitProps> = ({
  onNavigateToConverter,
  isAr,
}) => {
  const [selectedTz, setSelectedTz] = useState<(typeof TIMEZONE_PRESETS)[number]>(TIMEZONE_PRESETS[0]!);

  const nowUtc = new Date();
  const utcHours = nowUtc.getUTCHours() + nowUtc.getUTCMinutes() / 60;
  const localHour = (utcHours + selectedTz.offsetHours + 24) % 24;
  const isSafeWindow = localHour >= 8 && localHour < 21;

  const displayTime = () => {
    const wholeHours = Math.floor(localHour);
    const minutes = Math.floor((localHour - wholeHours) * 60);
    const period = wholeHours >= 12 ? "PM" : "AM";
    const h12 = wholeHours % 12 || 12;
    return `${h12}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  return (
    <section>
      <div className="rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-border/80 bg-white dark:bg-card/80 p-4 sm:p-8 shadow-lg space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="size-4 sm:size-5 text-emerald-500 shrink-0" />
            <h2 className="text-base sm:text-2xl font-display font-extrabold text-foreground tracking-tight truncate">
              {isAr ? "نافذة الاتصال القانونية" : "TCPA Safe Window"}
            </h2>
          </div>
          <button onClick={onNavigateToConverter} className="btn-primary shrink-0 text-xs sm:text-sm px-3 py-1.5 sm:px-4 sm:py-2">
            <span>{isAr ? "محول التوقيت" : "Converter"}</span>
            <ArrowRight className="size-3.5 sm:size-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
          <div className="lg:col-span-4 rounded-2xl bg-slate-950/90 border border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs font-mono text-slate-400">{isAr ? "التوقيت المحلي" : "Local Time"}</span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-slate-300">
                <Globe2 className="size-3 text-cyan-400" />
                {selectedTz.id} ({selectedTz.offsetHours}h)
              </span>
            </div>
            <div className="font-mono text-3xl sm:text-4xl font-black text-white tracking-tight">
              {displayTime()}
            </div>
            <div
              className={`px-3 py-1.5 sm:py-2 rounded-xl border flex items-center gap-2 text-xs font-bold ${
                isSafeWindow
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-400"
              }`}
            >
              {isSafeWindow ? <ShieldCheck className="size-4 shrink-0" /> : <ShieldAlert className="size-4 shrink-0" />}
              <span>{isSafeWindow ? (isAr ? "مسموح بالاتصال" : "TCPA Safe") : (isAr ? "خارج الوقت القانوني" : "Curfew Active")}</span>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-slate-50/70 dark:bg-black/20 border border-slate-200/80 dark:border-white/5 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Activity className="size-3.5 sm:size-4 text-blue-500" />
                <span>{isAr ? "النطاق:" : "Zone:"}</span>
              </span>
              <div className="flex items-center gap-1 bg-white dark:bg-black/40 p-1 rounded-xl border border-slate-200 dark:border-white/5">
                {TIMEZONE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedTz(preset)}
                    className={`px-2 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer ${
                      selectedTz.id === preset.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {preset.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="relative h-7 sm:h-9 w-full rounded-xl overflow-hidden flex border border-border/70 bg-slate-100 dark:bg-slate-900">
                <div className="h-full w-[33.33%] bg-rose-500/10 border-r border-rose-500/20" />
                <div className="h-full w-[54.17%] bg-emerald-500/15 border-r border-emerald-500/20 flex items-center justify-center">
                  <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold tracking-wider">
                    8 AM — 9 PM
                  </span>
                </div>
                <div className="h-full w-[12.5%] bg-rose-500/10" />
                <div
                  className="absolute top-0 bottom-0 w-1.5 bg-blue-500 transition-all duration-300 -translate-x-1/2 rounded-full z-10"
                  style={{ left: `${(localHour / 24) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground px-1">
                <span>12 AM</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">8 AM</span>
                <span className="text-rose-600 dark:text-rose-400 font-bold">9 PM</span>
                <span>12 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
