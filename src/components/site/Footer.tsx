import { Link } from "@tanstack/react-router";
import { Mail, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { COMPANY, NANPA_FILE_DATE } from "@/data/company";
import { SocialLinks } from "./SocialLinks";

const cols = [
  {
    titleEn: "Product & Intelligence",
    titleAr: "المنتجات والأدوات",
    links: [
      { to: "/", labelEn: "Lookup Hub", labelAr: "مركز الاستعلام الرئيسي" },
      { to: "/state", labelEn: "States Directory", labelAr: "دليل الولايات" },
      { to: "/extractor", labelEn: "Bulk Extractor", labelAr: "استخراج الأرقام" },
      { to: "/who-called-me", labelEn: "Who Called Me?", labelAr: "مين كلمني؟" },
      { to: "/converter", labelEn: "Time Converter", labelAr: "محول التوقيت" },
      { to: "/new-area-codes", labelEn: "New Area Codes", labelAr: "أحدث مفاتيح المناطق" },
      { to: "/area-code-data", labelEn: "Free Area Code Data", labelAr: "بيانات مجانية للتحميل" },
      { to: "/embed", labelEn: "Embed Lookup Widget", labelAr: "أداة للتضمين في موقعك" },
    ],
  },
  {
    titleEn: "Company",
    titleAr: "الشركة",
    links: [
      { to: "/about", labelEn: "About ENTEC", labelAr: "عن المنصة" },
      { to: "/methodology", labelEn: "Data Methodology", labelAr: "منهجية البيانات" },
      { to: "/guides", labelEn: "Guides", labelAr: "الأدلة" },
      { to: "/blog", labelEn: "Blog", labelAr: "المدونة" },
      { to: "/contact", labelEn: "Contact Us", labelAr: "تواصل معنا" },
    ],
  },
  {
    titleEn: "Governance & Legal",
    titleAr: "الحوكمة والامتثال",
    links: [
      { to: "/faq", labelEn: "FAQ", labelAr: "الأسئلة الشائعة" },
      { to: "/privacy", labelEn: "Privacy Policy", labelAr: "سياسة الخصوصية" },
      { to: "/terms", labelEn: "Terms of Service", labelAr: "شروط الخدمة" },
    ],
  },
] as const;

export function Footer() {
  const { t, lang } = useI18n();

  return (
    <footer className="mt-10 sm:mt-16 border-t border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-slate-950/90 text-slate-600 dark:text-slate-300 relative overflow-hidden transition-colors">
      {/* Ambient top light beam & mesh glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-36 bg-primary/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="relative mx-auto grid grid-cols-2 gap-6 sm:gap-10 px-4 py-8 sm:py-12 sm:px-6 md:grid-cols-3 lg:grid-cols-5 max-w-7xl">
        {/* Brand & Corporate Column */}
        <div className="col-span-2 md:col-span-3 lg:col-span-2 space-y-3">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-2xl overflow-hidden p-0.5 bg-white dark:bg-slate-900 border border-primary/30 dark:border-primary/40 shadow-sm dark:shadow-[0_0_15px_rgba(59,130,246,0.25)] shrink-0">
              <img
                src="/entec-logo.webp"
                alt="ENTEC Logo"
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold text-slate-900 dark:text-white tracking-tight block leading-none">
                ENTEC
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-primary block mt-1">
                {lang === "ar" ? "منصة ذكاء الاتصالات الموحدة" : "Phone Intelligence Hub"}
              </span>
            </div>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {lang === "ar"
              ? "مرجع مجاني لمفاتيح المناطق في أمريكا وكندا، مبني على بيانات NANPA الرسمية."
              : "A free reference for US and Canadian area codes, built on official NANPA data."}
          </p>

          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${COMPANY.email}`} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-white transition-colors">
                {COMPANY.email}
              </a>
            </li>
          </ul>

          <SocialLinks className="pt-1" />
        </div>

        {/* Navigation & Link Columns */}
        {cols.map((c) => (
          <div key={c.titleEn}>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-900 dark:text-white flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              {lang === "ar" ? c.titleAr : c.titleEn}
            </h3>
            <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3">
              {c.links.map((l) => (
                <li key={l.labelEn}>
                  <Link
                    to={l.to as any}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 transition-colors hover:text-primary dark:hover:text-white"
                  >
                    <span>{lang === "ar" ? l.labelAr : l.labelEn}</span>
                    <ArrowUpRight className="size-3 text-slate-400 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-primary transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Legal & Telemetry Bar */}
      <div className="border-t border-slate-200/90 dark:border-white/10 bg-slate-100/60 dark:bg-black/40 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-300 sm:flex-row">
          <p className="text-slate-600 dark:text-slate-300">
            © {new Date().getFullYear()} {COMPANY.name}. {t("footer_rights")}
          </p>

          <Link
            to="/methodology"
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[11px] text-slate-700 dark:text-slate-200 shadow-2xs hover:text-primary"
          >
            <span className="inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            <span>{lang === "ar" ? `بيانات NANPA بتاريخ ${NANPA_FILE_DATE}` : `NANPA data as of ${NANPA_FILE_DATE}`}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
