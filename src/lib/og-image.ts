import { AREA_CODE_MAP } from "../data/areaCodes";
import { getPost } from "../data/blog";
import { getGuide } from "../data/guides";
import { STATE_BY_SLUG } from "./geo-seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text: string, maxChars = 34, maxLines = 3): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length) {
    lines[maxLines - 1] = `${lines[maxLines - 1]!.slice(0, Math.max(0, maxChars - 1))}…`;
  }
  return lines;
}

function renderCardSvg(opts: {
  eyebrow: string;
  headline: string;
  subline: string;
  badgeText: string;
  badgeColor: string;
  pills: string[];
}): string {
  const titleLines = wrapLines(opts.headline, 30, 2);
  const titleY = titleLines.length === 1 ? 290 : 255;

  const pillsSvg = opts.pills
    .slice(0, 5)
    .map((pill, idx) => {
      const x = 76 + idx * 142;
      return (
        `<rect x="${x}" y="445" width="128" height="44" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(56,189,248,0.35)" stroke-width="1.5"/>` +
        `<text x="${x + 64}" y="473" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="20" font-weight="700" fill="#e2e8f0">${escapeXml(pill)}</text>`
      );
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#040814"/>
      <stop offset="55%" stop-color="#0b152b"/>
      <stop offset="100%" stop-color="#060b18"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.2" r="0.6">
      <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="rgba(15,23,42,0.55)" stroke="rgba(148,163,184,0.22)" stroke-width="1.5"/>

  <circle cx="96" cy="96" r="20" fill="rgba(6,182,212,0.18)" stroke="#22d3ee" stroke-width="2"/>
  <text x="96" y="103" text-anchor="middle" font-family="system-ui,Segoe UI,Inter,sans-serif" font-size="18" font-weight="800" fill="#22d3ee">E</text>
  <text x="132" y="103" font-family="system-ui,Segoe UI,Inter,sans-serif" font-size="22" font-weight="800" fill="#f8fafc" letter-spacing="1">ENTEC · ${escapeXml(opts.eyebrow)}</text>

  <rect x="780" y="74" width="344" height="44" rx="22" fill="rgba(15,23,42,0.9)" stroke="${opts.badgeColor}" stroke-width="1.5"/>
  <text x="952" y="102" text-anchor="middle" font-family="system-ui,Segoe UI,Inter,sans-serif" font-size="17" font-weight="700" fill="${opts.badgeColor}">${escapeXml(opts.badgeText)}</text>

  ${titleLines
    .map(
      (line, idx) =>
        `<text x="76" y="${titleY + idx * 66}" font-family="system-ui,Segoe UI,Outfit,Inter,sans-serif" font-size="56" font-weight="800" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join("")}

  <text x="76" y="${titleY + titleLines.length * 66 + 8}" font-family="system-ui,Segoe UI,Inter,sans-serif" font-size="26" font-weight="500" fill="#94a3b8">${escapeXml(opts.subline.slice(0, 72))}</text>

  ${pillsSvg}

  <line x1="76" y1="530" x2="1124" y2="530" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
  <text x="76" y="566" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="20" font-weight="600" fill="#38bdf8">usaareacodea.com</text>
  <text x="1124" y="566" text-anchor="end" font-family="system-ui,Segoe UI,Inter,sans-serif" font-size="19" fill="#94a3b8">NANP · TCPA Calling Hours · Fraud Defense</text>
</svg>`;
}

export function renderOgCardResponse(pathname: string): Response | null {
  if (!pathname.startsWith("/og/")) return null;

  let svg: string | null = null;

  if (pathname === "/og/default.svg") {
    svg = renderCardSvg({
      eyebrow: "PHONE INTELLIGENCE",
      headline: "North American Area Code Lookup",
      subline: "460+ US, Canada & Caribbean NPAs · Live TCPA Calling Windows",
      badgeText: "REAL-TIME TELECOM HUB",
      badgeColor: "#22d3ee",
      pills: ["212 NY", "310 LA", "312 CHI", "416 TOR", "800 TF"],
    });
  } else if (pathname.startsWith("/og/npa/")) {
    const code = pathname.slice("/og/npa/".length).replace(/\.svg$/i, "");
    const item = AREA_CODE_MAP[code]?.[0];
    if (!item) {
      return new Response("Area code OG not found", { status: 404 });
    }
    const primaryCity = item.cities[0] || item.regionName;
    svg = renderCardSvg({
      eyebrow: `NPA ${item.code} DOSSIER`,
      headline: `Area Code ${item.code} — ${primaryCity}, ${item.region}`,
      subline: `${item.regionName} · ${item.tzLabel} · ${item.carrier}`,
      badgeText: item.risk ? "HIGH-RISK WANGIRI TRAP" : "TCPA & TIMEZONE VERIFIED",
      badgeColor: item.risk ? "#fb7185" : "#34d399",
      pills: [
        item.code,
        item.region,
        item.mandatory10Digit ? "10-DIGIT" : "NANP",
        ...item.overlays.slice(0, 2),
      ],
    });
  } else if (pathname.startsWith("/og/state/")) {
    const slug = pathname.slice("/og/state/".length).replace(/\.svg$/i, "").toLowerCase();
    const state = STATE_BY_SLUG[slug];
    if (!state) {
      return new Response("State OG not found", { status: 404 });
    }
    svg = renderCardSvg({
      eyebrow: `${state.region} DIRECTORY`,
      headline: `${state.regionName} Area Codes`,
      subline: `${state.codes.length} Active NPAs · TCPA Curfew Rules & Carriers`,
      badgeText: state.country === "CARIB" ? "TOLL-FRAUD ADVISORY" : `${state.codes.length} INDEXED CODES`,
      badgeColor: state.country === "CARIB" ? "#fb7185" : "#38bdf8",
      pills: state.codes.slice(0, 5).map((c) => c.code),
    });
  } else if (pathname.startsWith("/og/blog/")) {
    const slug = pathname.slice("/og/blog/".length).replace(/\.svg$/i, "");
    const post = getPost(slug);
    if (!post) {
      return new Response("Article OG not found", { status: 404 });
    }
    svg = renderCardSvg({
      eyebrow: `RESEARCH · ${post.category.toUpperCase()}`,
      headline: post.title,
      subline: `Published ${post.date} · ${post.readMins} min read · ${post.author}`,
      badgeText: "ENTEC RESEARCH REPORT",
      badgeColor: "#22d3ee",
      pills: post.relatedCodes.slice(0, 5),
    });
  }

  if (!svg && pathname.startsWith("/og/guide/")) {
    const slug = pathname.slice("/og/guide/".length).replace(/\.svg$/i, "");
    const guide = getGuide(slug);
    if (!guide) return new Response("Guide OG not found", { status: 404 });
    svg = renderCardSvg({
      eyebrow: "GUIDE",
      headline: guide.en.title,
      subline: `Updated ${guide.updated} · ${guide.readMins} min read · Sources: FCC, FTC, NANPA`,
      badgeText: "USAAREACODEA.COM GUIDE",
      badgeColor: "#22d3ee",
      pills: guide.relatedCodes.slice(0, 5),
    });
  }

  if (!svg) return new Response("Not found", { status: 404 });

  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=31536000",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noai, noimageai",
    },
  });
}
