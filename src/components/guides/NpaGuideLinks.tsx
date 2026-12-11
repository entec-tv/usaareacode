import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { getGuide, type Guide } from "@/data/guides";

/** Contextual links from an area code page to the most relevant guides. */
export function NpaGuideLinks({
  code,
  country,
  risk,
  isAr,
}: {
  code: string;
  country: string;
  risk: boolean;
  isAr: boolean;
}) {
  const order =
    country === "TF"
      ? ["toll-free-area-codes", "calls-from-your-own-area-code", "how-to-identify-a-caller-by-area-code"]
      : risk || country === "CARIB"
        ? ["area-codes-to-avoid", "how-to-identify-a-caller-by-area-code", "how-to-call-the-usa-from-abroad"]
        : ["how-to-identify-a-caller-by-area-code", "calls-from-your-own-area-code", "how-to-call-the-usa-from-abroad"];
  const guides = order.map((s) => getGuide(s)).filter((g): g is Guide => Boolean(g));
  if (guides.length === 0) return null;

  return (
    <section
      className="rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 space-y-3"
      aria-labelledby="npa-guides-heading"
    >
      <h2 id="npa-guides-heading" className="font-display text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
        <BookOpen className="size-4 text-primary" />
        {isAr ? `اتصال من ${code}؟ أدلة تساعدك` : `Got a call from ${code}? Helpful guides`}
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {guides.map((g) => {
          const c = isAr ? g.ar : g.en;
          return (
            <li key={g.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: g.slug }}
                className="block h-full rounded-xl border border-border/70 bg-background/40 hover:border-primary/50 p-3 transition-colors"
              >
                <span className="text-sm font-semibold text-foreground line-clamp-2">{c.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
