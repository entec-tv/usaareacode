import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { OPEN_DATA_FILES, SITE_URL } from "@/lib/open-data";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

const SNIPPET = `<div data-usaac-lookup></div>
<script async src="${SITE_URL}${OPEN_DATA_FILES.widget}"></script>`;

export const Route = createFileRoute("/embed")({
  component: EmbedPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr
        ? `أداة مجانية للبحث عن مفاتيح المناطق لموقعك | ${COMPANY.name}`
        : `Free Area Code Lookup Widget for Your Website | ${COMPANY.name}`,
      description: isAr
        ? "أضف مربع بحث عن مفاتيح المناطق الأمريكية والكندية إلى موقعك بسطرين من الكود: الولاية، المدن، والوقت المحلي. مجاني وخفيف وبدون تتبع."
        : "Add a free US & Canada area code lookup box to any website with two lines of code. Shows state, cities and local time. Lightweight, no cookies, no tracking.",
    });
  },
});

function EmbedPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";
  const [copied, setCopied] = useState(false);

  // Live preview: load the same script third-party sites use.
  useEffect(() => {
    if (document.querySelector(`script[src="${OPEN_DATA_FILES.widget}"]`)) return;
    const s = document.createElement("script");
    s.src = OPEN_DATA_FILES.widget;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const copy = () => {
    void navigator.clipboard?.writeText(SNIPPET).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const steps = isAr
    ? [
        "انسخ الكود أعلاه.",
        'ووردبريس: أضف كتلة "HTML مخصص" في الصفحة أو الشريط الجانبي والصق الكود.',
        'Blogger / Wix / Squarespace: استخدم عنصر "HTML" أو "Embed code" والصق الكود.',
        "يمكنك وضع أكثر من مربع في الصفحة نفسها؛ كل عنصر data-usaac-lookup يصبح أداة بحث.",
      ]
    : [
        "Copy the code above.",
        'WordPress: add a "Custom HTML" block to a page, post or sidebar and paste it.',
        'Blogger, Wix or Squarespace: use the "HTML" / "Embed code" element and paste it.',
        "You can place more than one box on a page; every data-usaac-lookup element becomes a lookup box.",
      ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "أداة البحث عن مفاتيح المناطق لموقعك" : "Area Code Lookup Widget for Your Site"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "مربع بحث مجاني يعرض لزوار موقعك ولاية الكود ومدنه والوقت المحلي فيه. ملف واحد صغير، بدون كوكيز أو تتبع، وكل البيانات داخل الملف."
              : "A free lookup box that shows your visitors the state, main cities and current local time for any US, Canada or Caribbean area code. One small file, no cookies, no tracking; all data is inside the script."}
          </p>
        </div>

        <section className="glass-panel p-5 rounded-2xl border border-border/70 mb-6">
          <h2 className="font-display text-base font-bold mb-2 flex items-center gap-2">
            <Code2 className="size-4 text-primary" /> {isAr ? "الكود" : "Embed code"}
          </h2>
          <pre
            dir="ltr"
            className="overflow-x-auto rounded-lg bg-muted px-3 py-3 text-[11px] sm:text-xs font-mono whitespace-pre"
          >
            {SNIPPET}
          </pre>
          <button
            type="button"
            onClick={copy}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ الكود" : "Copy code"}
          </button>
          <ol className="mt-4 list-decimal ps-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="mb-6">
          <h2 className="font-display text-base font-bold mb-2">
            {isAr ? "معاينة مباشرة" : "Live preview"}
          </h2>
          <div
            dir="ltr"
            className="rounded-2xl border border-dashed border-border p-4 bg-white/60 dark:bg-white/5"
          >
            <div data-usaac-lookup="" />
          </div>
        </section>

        <p className="text-xs text-muted-foreground">
          {isAr ? "تفضّل البيانات الخام؟ " : "Prefer the raw data? "}
          <Link to="/area-code-data" className="text-primary hover:underline">
            {isAr ? "حمّل CSV / JSON مجاناً" : "Download the free CSV / JSON"}
          </Link>
          {isAr ? ". للأسئلة: " : ". Questions: "}
          <Link to="/contact" className="text-primary hover:underline">
            {isAr ? "تواصل معنا" : "contact us"}
          </Link>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
