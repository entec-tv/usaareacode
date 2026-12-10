import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Globe2, Layers, ShieldCheck, Wrench } from "lucide-react";
import { POSTS } from "@/data/blog";

const STATS = [
  {
    icon: Globe2,
    value: "460+",
    en: "US & Canada area codes",
    ar: "مفتاح منطقة أمريكي وكندي",
    tone: "text-blue-600 dark:text-blue-300 bg-blue-500/10",
  },
  {
    icon: Clock,
    value: "9",
    en: "Live timezones tracked",
    ar: "مناطق زمنية نتابعها مباشرة",
    tone: "text-emerald-600 dark:text-emerald-300 bg-emerald-500/10",
  },
  {
    icon: ShieldCheck,
    value: "8–9",
    en: "Federal TCPA calling window",
    ar: "نافذة الاتصال الفيدرالية (TCPA)",
    tone: "text-amber-600 dark:text-amber-300 bg-amber-500/10",
  },
  {
    icon: Layers,
    value: "Fraud",
    en: "Toll-fraud risk alerts",
    ar: "تنبيهات الاحتيال عبر الاتصال",
    tone: "text-rose-600 dark:text-rose-300 bg-rose-500/10",
  },
];

const STEPS = [
  {
    en: "Check the recipient's area code",
    ar: "تحقق من مفتاح منطقة المتلقي",
    body: "Look up the area code to find the state and timezone the number belongs to.",
    bodyAr: "ابحث عن المفتاح لمعرفة الولاية والمنطقة الزمنية التي ينتمي إليها الرقم.",
  },
  {
    en: "Confirm the local calling hours",
    ar: "تأكد من ساعات الاتصال المحلية",
    body: "Federal TCPA allows calls from 8:00 AM to 9:00 PM local time. Some states, such as Florida, end earlier.",
    bodyAr: "يسمح TCPA الفيدرالي بالاتصال من 8:00 ص إلى 9:00 م بالتوقيت المحلي، وبعض الولايات مثل فلوريدا تنتهي مبكراً.",
  },
  {
    en: "Screen before dialing",
    ar: "افحص قبل الاتصال",
    body: "Check the fraud-risk flag for the code and avoid numbers that match known scam patterns.",
    bodyAr: "راجع تنبيه مخاطر الاحتيال للمفتاح وتجنب الأرقام المطابقة لأنماط الاحتيال المعروفة.",
  },
];

const TOOLS = [
  {
    to: "/converter",
    icon: Clock,
    en: "Time Converter",
    ar: "محول الوقت",
    desc: "Convert a meeting time across US timezones in one click.",
    descAr: "حوّل موعد الاجتماع بين المناطق الزمنية الأمريكية بنقرة واحدة.",
  },
  {
    to: "/extractor",
    icon: Wrench,
    en: "Bulk Extractor",
    ar: "مستخرج الأرقام",
    desc: "Paste a list of numbers and get the area codes and locations.",
    descAr: "الصق قائمة أرقام واحصل على مفاتيح المناطق ومواقعها.",
  },
  {
    to: "/state",
    icon: Globe2,
    en: "Browse by State",
    ar: "تصفح حسب الولاية",
    desc: "See every area code assigned to each US state and territory.",
    descAr: "اعرض كل مفاتيح المناطق المخصصة لكل ولاية وإقليم أمريكي.",
  },
];

export function HomeSections({ isAr = false }: { isAr?: boolean }) {
  const latest = [...POSTS]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  return (
    <section className="mt-12 sm:mt-16 space-y-10 sm:space-y-14">
      {/* Key figures */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {STATS.map((s) => (
          <div
            key={s.en}
            className="rounded-2xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 p-4 sm:p-5 shadow-sm"
          >
            <div className={`inline-flex size-9 items-center justify-center rounded-xl ${s.tone}`}>
              <s.icon className="size-4" />
            </div>
            <div className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-foreground">{s.value}</div>
            <div className="mt-0.5 text-xs sm:text-sm text-muted-foreground">{isAr ? s.ar : s.en}</div>
          </div>
        ))}
      </div>

      {/* Feature: call centers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center rounded-3xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 p-4 sm:p-6 shadow-sm">
        <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-slate-900">
          <img
            src="/images/callcenter-pro.webp"
            alt={isAr ? "مركز اتصالات حديث" : "Modern call center floor"}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
            {isAr ? "لفرق المبيعات والتحصيل" : "For sales & collections teams"}
          </span>
          <h2 className="text-lg sm:text-2xl font-display font-extrabold text-foreground tracking-tight leading-snug">
            {isAr
              ? "اتصل في الوقت الصحيح، وابتعد عن المخالفات"
              : "Dial at the right time, and stay compliant"}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {isAr
              ? "ابدأ بتحليل مفتاح كل رقم قبل الاتصال، وتعرّف على ساعات الاتصال المحلية لكل منطقة. هكذا تقلل المكالمات المرفوضة وتحافظ على سمعة فريقك."
              : "Analyze every number's area code before dialing and check local calling hours for each region. That cuts rejected calls and protects your team's reputation."}
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-foreground">
            {(isAr
              ? ["تحديد الولاية والمنطقة الزمنية لكل رقم", "تنبيهات مخاطر الاحتيال قبل الطلب", "تصدير النتائج كملف CSV"]
              : ["State and timezone for every number", "Fraud-risk flags before you dial", "Export results as CSV"]
            ).map((line) => (
              <li key={line} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Feature: coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center rounded-3xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 p-4 sm:p-6 shadow-sm">
        <div className="space-y-4 order-2 lg:order-1">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
            {isAr ? "تغطية شاملة" : "Full coverage"}
          </span>
          <h2 className="text-lg sm:text-2xl font-display font-extrabold text-foreground tracking-tight leading-snug">
            {isAr ? "من الساحل الشرقي إلى ألاسكا وكندا" : "From coast to coast, across North America"}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {isAr
              ? "نغطي مفاتيح الولايات المتحدة وكندا ومناطق الكاريبي، مع خرائط تفاعلية تعرض مراكز التوجيه والمناطق الزمنية."
              : "We cover US, Canadian, and Caribbean area codes, with interactive maps showing rate centers and timezones."}
          </p>
          <Link to="/state" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline">
            {isAr ? "تصفح الولايات" : "Browse states"}
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-slate-900 order-1 lg:order-2">
          <img
            src="/images/hero-na-map.webp"
            alt={isAr ? "رسم توضيحي لشبكات الاتصال عبر أمريكا الشمالية" : "Illustration of telecom networks across North America"}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* How to call legally */}
      <div className="space-y-4">
        <h2 className="text-base sm:text-xl font-display font-extrabold text-foreground tracking-tight">
          {isAr ? "كيف تتصل بشكل قانوني؟" : "How to call legally"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {STEPS.map((step, i) => (
            <div
              key={step.en}
              className="rounded-2xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {i + 1}
                </span>
                <h3 className="font-bold text-sm text-foreground">{isAr ? step.ar : step.en}</h3>
              </div>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {isAr ? step.bodyAr : step.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="space-y-4">
        <h2 className="text-base sm:text-xl font-display font-extrabold text-foreground tracking-tight">
          {isAr ? "أدوات مفيدة" : "Useful tools"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {TOOLS.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="group rounded-2xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 hover:border-primary/50 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <tool.icon className="size-4" />
                </div>
                <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                  {isAr ? tool.ar : tool.en}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {isAr ? tool.descAr : tool.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Image banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-300/70 dark:border-white/10 shadow-md">
        <img
          src="/images/hero-orbital.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/30" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5 p-6 sm:p-10">
          <div className="max-w-xl space-y-2.5">
            <h2 className="text-lg sm:text-2xl font-display font-extrabold text-white tracking-tight">
              {isAr ? "جاهز لأول بحث؟" : "Ready for your first lookup?"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
              {isAr
                ? "اكتب مفتاح المنطقة أو الرقم أو اسم المدينة في أعلى الصفحة، واحصل على التفاصيل فوراً."
                : "Type an area code, phone number, city, or state at the top of the page and get details instantly."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-primary inline-flex items-center gap-2 self-start md:self-auto shrink-0 text-xs sm:text-sm px-4 py-2.5 sm:px-5 sm:py-3 cursor-pointer"
          >
            {isAr ? "ابدأ البحث" : "Start searching"}
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Latest guides */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base sm:text-xl font-display font-extrabold text-foreground tracking-tight flex items-center gap-2">
            <BookOpen className="size-4 sm:size-5 text-primary" />
            {isAr ? "أحدث الأدلة" : "Latest guides"}
          </h2>
          <Link to="/blog" className="text-xs font-semibold text-primary hover:underline shrink-0">
            {isAr ? "كل المقالات ←" : "All articles →"}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {latest.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group rounded-2xl bg-white dark:bg-card/90 border border-slate-300/70 dark:border-white/10 hover:border-primary/50 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-2.5"
            >
              <span className="self-start text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
                {post.category}
              </span>
              <h3 className="font-bold text-sm leading-snug text-foreground group-hover:text-primary transition-colors">
                {isAr && post.titleAr ? post.titleAr : post.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
                {isAr && post.excerptAr ? post.excerptAr : post.excerpt}
              </p>
              <span className="mt-auto pt-1 text-[11px] font-mono text-muted-foreground">
                {post.date} • {post.readMins} {isAr ? "د قراءة" : "min read"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
