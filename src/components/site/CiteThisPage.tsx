import { useState } from "react";
import { Check, Copy, Quote } from "lucide-react";

/** "Cite / link to this page" box: makes it easy for writers to credit the page. */
export function CiteThisPage({ url, title, isAr }: { url: string; title: string; isAr: boolean }) {
  const html = `<a href="${url}">${title}</a>`;
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(html).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <section className="glass-panel mt-8 p-5 rounded-2xl border border-border/70">
      <div className="flex items-center gap-2 mb-2">
        <Quote className="size-4 text-primary" />
        <h2 className="font-display text-base font-bold">
          {isAr ? "استشهد بهذه الصفحة" : "Cite or link to this page"}
        </h2>
      </div>
      <p className="text-xs sm:text-sm text-muted-foreground mb-3">
        {isAr
          ? "يمكنك استخدام هذه البيانات في مقالك أو موقعك مجاناً. نرجو ذكر المصدر مع رابط لهذه الصفحة:"
          : "You're welcome to use these figures in your article, report or site. Please credit the source with a link to this page:"}
      </p>
      <div className="flex gap-2 items-stretch">
        <code
          dir="ltr"
          className="flex-1 min-w-0 overflow-x-auto whitespace-nowrap rounded-lg bg-muted px-3 py-2 text-[11px] sm:text-xs font-mono"
        >
          {html}
        </code>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ" : "Copy"}
        </button>
      </div>
    </section>
  );
}
