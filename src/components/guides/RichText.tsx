import { Fragment, type ReactNode } from "react";
import { toLocaleHref } from "@/lib/seo-meta";
import type { GuideBlock } from "@/data/guides";

/**
 * Renders the guide inline markup: [text](href) and **bold**.
 * Internal links ("/...") get the /ar prefix on Arabic pages.
 */
export function RichText({ text, isAr }: { text: string; isAr: boolean }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined && m[2] !== undefined) {
      const href = m[2];
      const external = /^https?:\/\//i.test(href);
      out.push(
        external ? (
          <a
            key={i++}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:no-underline"
          >
            {m[1]}
          </a>
        ) : (
          <a
            key={i++}
            href={toLocaleHref(href, isAr ? "ar" : "en")}
            className="text-primary underline underline-offset-2 hover:no-underline"
          >
            {m[1]}
          </a>
        ),
      );
    } else if (m[3] !== undefined) {
      out.push(
        <strong key={i++} className="font-semibold text-foreground">
          {m[3]}
        </strong>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((n, idx) => <Fragment key={idx}>{n}</Fragment>)}</>;
}

/** Plain text (markup stripped), for JSON-LD and meta tags. */
export function stripMarkup(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export function GuideBlockView({ block, isAr }: { block: GuideBlock; isAr: boolean }) {
  if ("p" in block) {
    return (
      <p>
        <RichText text={block.p} isAr={isAr} />
      </p>
    );
  }
  if ("ul" in block || "ol" in block) {
    const items = "ul" in block ? block.ul : block.ol;
    const ListTag = "ul" in block ? "ul" : "ol";
    return (
      <ListTag
        className={`${ListTag === "ul" ? "list-disc" : "list-decimal"} ps-5 space-y-2 marker:text-primary`}
      >
        {items.map((item, idx) => (
          <li key={idx}>
            <RichText text={item} isAr={isAr} />
          </li>
        ))}
      </ListTag>
    );
  }
  if ("note" in block) {
    return (
      <div className="rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm">
        <RichText text={block.note} isAr={isAr} />
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-border/70">
      <table className="w-full text-sm">
        <thead className="bg-card/80">
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 text-start font-semibold text-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-t border-border/60">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-3 py-2 align-top">
                  <RichText text={cell} isAr={isAr} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
