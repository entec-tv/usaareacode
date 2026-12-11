import fs from "node:fs";
import path from "node:path";
import { AREA_CODES, REGIONS } from "../data/areaCodes";
import { POSTS } from "../data/blog";
import { GUIDES, LATEST_GUIDE_DATE } from "../data/guides";
import { regionToSlug } from "./geo-seo";

const BASE_URL = "https://usaareacodea.com";
const REGISTRY_SNAPSHOT_DATE = "2026-11-29";
const LEGAL_EFFECTIVE_DATE = "2026-01-01";

export interface SitemapEntry {
  enPath: string;
  arPath: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priorityEn: string;
  priorityAr: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlXml(
  locPath: string,
  enPath: string,
  arPath: string,
  lastmod: string,
  changefreq: string,
  priority: string,
): string {
  const loc = escapeXml(`${BASE_URL}${locPath}`);
  const enHref = escapeXml(`${BASE_URL}${enPath}`);
  const arHref = escapeXml(`${BASE_URL}${arPath}`);

  return (
    `  <url>\n` +
    `    <loc>${loc}</loc>\n` +
    `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` +
    `    <changefreq>${changefreq}</changefreq>\n` +
    `    <priority>${priority}</priority>\n` +
    `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="ar" href="${arHref}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}"/>\n` +
    `  </url>`
  );
}

export function renderUrlset(entries: SitemapEntry[]): string {
  const urls: string[] = [];
  for (const entry of entries) {
    urls.push(
      buildUrlXml(
        entry.enPath,
        entry.enPath,
        entry.arPath,
        entry.lastmod,
        entry.changefreq,
        entry.priorityEn,
      ),
    );
    urls.push(
      buildUrlXml(
        entry.arPath,
        entry.enPath,
        entry.arPath,
        entry.lastmod,
        entry.changefreq,
        entry.priorityAr,
      ),
    );
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls.join("\n")}\n` +
    `</urlset>\n`
  );
}

function renderSitemapIndex(
  files: Array<{ file: string; lastmod: string }>,
): string {
  const nodes = files
    .map(
      (f) =>
        `  <sitemap>\n` +
        `    <loc>${escapeXml(`${BASE_URL}/${f.file}`)}</loc>\n` +
        `    <lastmod>${escapeXml(f.lastmod)}</lastmod>\n` +
        `  </sitemap>`,
    )
    .join("\n");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${nodes}\n` +
    `</sitemapindex>\n`
  );
}

export function writeSplitSitemaps(outDir: string): {
  totalUrls: number;
  files: string[];
} {
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const latestBlogDate =
    POSTS.map((p) => p.date)
      .sort()
      .pop() || REGISTRY_SNAPSHOT_DATE;

  const coreEntries: SitemapEntry[] = [
    {
      enPath: "/",
      arPath: "/ar",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "daily",
      priorityEn: "1.0",
      priorityAr: "0.9",
    },
    {
      enPath: "/state",
      arPath: "/ar/state",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "weekly",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/extractor",
      arPath: "/ar/extractor",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "weekly",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/converter",
      arPath: "/ar/converter",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "weekly",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/blog",
      arPath: "/ar/blog",
      lastmod: latestBlogDate,
      changefreq: "weekly",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/guides",
      arPath: "/ar/guides",
      lastmod: LATEST_GUIDE_DATE,
      changefreq: "weekly",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/who-called-me",
      arPath: "/ar/who-called-me",
      lastmod: new Date().toISOString().slice(0, 10),
      changefreq: "daily",
      priorityEn: "0.9",
      priorityAr: "0.8",
    },
    {
      enPath: "/new-area-codes",
      arPath: "/ar/new-area-codes",
      lastmod: "2026-12-11",
      changefreq: "monthly",
      priorityEn: "0.8",
      priorityAr: "0.6",
    },
    {
      enPath: "/area-code-data",
      arPath: "/ar/area-code-data",
      lastmod: "2026-12-11",
      changefreq: "monthly",
      priorityEn: "0.8",
      priorityAr: "0.6",
    },
    {
      enPath: "/embed",
      arPath: "/ar/embed",
      lastmod: "2026-12-11",
      changefreq: "monthly",
      priorityEn: "0.8",
      priorityAr: "0.6",
    },
    {
      enPath: "/faq",
      arPath: "/ar/faq",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "monthly",
      priorityEn: "0.8",
      priorityAr: "0.7",
    },
    {
      enPath: "/methodology",
      arPath: "/ar/methodology",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "monthly",
      priorityEn: "0.8",
      priorityAr: "0.7",
    },
    {
      enPath: "/about",
      arPath: "/ar/about",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "monthly",
      priorityEn: "0.7",
      priorityAr: "0.6",
    },
    {
      enPath: "/contact",
      arPath: "/ar/contact",
      lastmod: REGISTRY_SNAPSHOT_DATE,
      changefreq: "monthly",
      priorityEn: "0.6",
      priorityAr: "0.5",
    },
    {
      enPath: "/privacy",
      arPath: "/ar/privacy",
      lastmod: LEGAL_EFFECTIVE_DATE,
      changefreq: "yearly",
      priorityEn: "0.3",
      priorityAr: "0.3",
    },
    {
      enPath: "/terms",
      arPath: "/ar/terms",
      lastmod: LEGAL_EFFECTIVE_DATE,
      changefreq: "yearly",
      priorityEn: "0.3",
      priorityAr: "0.3",
    },
  ];

  const uniqueStateSlugs = Array.from(
    new Set(REGIONS.map((r) => regionToSlug(r.regionName))),
  );
  const stateEntries: SitemapEntry[] = uniqueStateSlugs.map((slug) => ({
    enPath: `/state/${slug}`,
    arPath: `/ar/state/${slug}`,
    lastmod: REGISTRY_SNAPSHOT_DATE,
    changefreq: "weekly",
    priorityEn: "0.8",
    priorityAr: "0.7",
  }));

  const uniqueNpaCodes = Array.from(new Set(AREA_CODES.map((a) => a.code))).sort();
  const npaEntries: SitemapEntry[] = uniqueNpaCodes.map((code) => ({
    enPath: `/${code}`,
    arPath: `/ar/${code}`,
    lastmod: REGISTRY_SNAPSHOT_DATE,
    changefreq: "weekly",
    priorityEn: "0.8",
    priorityAr: "0.7",
  }));

  const blogEntries: SitemapEntry[] = POSTS.map((post) => ({
    enPath: `/blog/${post.slug}`,
    arPath: `/ar/blog/${post.slug}`,
    lastmod: post.date,
    changefreq: "monthly",
    priorityEn: "0.8",
    priorityAr: "0.7",
  }));

  const guideEntries: SitemapEntry[] = GUIDES.map((g) => ({
    enPath: `/guides/${g.slug}`,
    arPath: `/ar/guides/${g.slug}`,
    lastmod: g.updated,
    changefreq: "monthly",
    priorityEn: "0.9",
    priorityAr: "0.8",
  }));

  const outputs: Array<{ file: string; content: string; lastmod: string; count: number }> = [
    {
      file: "sitemap-core.xml",
      content: renderUrlset(coreEntries),
      lastmod: REGISTRY_SNAPSHOT_DATE,
      count: coreEntries.length * 2,
    },
    {
      file: "sitemap-states.xml",
      content: renderUrlset(stateEntries),
      lastmod: REGISTRY_SNAPSHOT_DATE,
      count: stateEntries.length * 2,
    },
    {
      file: "sitemap-npa.xml",
      content: renderUrlset(npaEntries),
      lastmod: REGISTRY_SNAPSHOT_DATE,
      count: npaEntries.length * 2,
    },
    {
      file: "sitemap-blog.xml",
      content: renderUrlset(blogEntries),
      lastmod: latestBlogDate,
      count: blogEntries.length * 2,
    },
    {
      file: "sitemap-guides.xml",
      content: renderUrlset(guideEntries),
      lastmod: LATEST_GUIDE_DATE,
      count: guideEntries.length * 2,
    },
  ];

  for (const out of outputs) {
    fs.writeFileSync(path.join(outDir, out.file), out.content, "utf8");
  }

  // sitemap-numbers.xml is served live by src/server.ts from Firestore
  // (only numbers with enough approved reports are listed).
  const indexXml = renderSitemapIndex([
    ...outputs.map((o) => ({ file: o.file, lastmod: o.lastmod })),
    { file: "sitemap-numbers.xml", lastmod: new Date().toISOString().slice(0, 10) },
  ]);
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), indexXml, "utf8");

  return {
    totalUrls: outputs.reduce((sum, o) => sum + o.count, 0),
    files: ["sitemap.xml", ...outputs.map((o) => o.file)],
  };
}
