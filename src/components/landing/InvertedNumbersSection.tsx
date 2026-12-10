import React from "react";

interface InvertedNumbersSectionProps {
  onSelectCode?: (code: string) => void;
  isAr: boolean;
}

export const InvertedNumbersSection: React.FC<InvertedNumbersSectionProps> = ({ isAr }) => {
  const stats = [
    {
      value: "460+",
      label: isAr ? "كود منطقة موثق" : "Area Codes Indexed",
      accent: "text-white",
    },
    {
      value: "$1,500",
      label: isAr ? "أقصى غرامة TCPA متفاداة" : "Max TCPA Fine Avoided",
      accent: "text-emerald-400",
    },
    {
      value: "9 Zones",
      label: isAr ? "نطاقات توقيت متزامنة" : "Live Timezones",
      accent: "text-white",
    },
    {
      value: "< 1 ms",
      label: isAr ? "سرعة الاستعلام" : "Instant Lookup",
      accent: "text-amber-400",
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-[#040813] text-slate-100 border border-slate-800 dark:border-blue-900/40 p-6 sm:p-8 shadow-xl">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => (
          <div
            key={item.value}
            className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 sm:p-5 space-y-1"
          >
            <div className={`font-mono text-2xl sm:text-3xl font-black tracking-tight ${item.accent}`}>
              {item.value}
            </div>
            <div className="text-xs font-medium text-slate-300">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
