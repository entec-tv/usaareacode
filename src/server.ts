import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import {
  isAiBot,
  isSearchEngineBot,
  isRateLimited,
  getClientIp,
  botBlockedResponse,
  rateLimitedResponse,
} from "./lib/bot-protection";
import { renderOgCardResponse } from "./lib/og-image";
import { INDEXNOW_KEY } from "./lib/seo-meta";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Security headers added to every HTML response
const SECURITY_HEADERS: Record<string, string> = {
  "X-Robots-Tag": "noai, noimageai",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "interest-cohort=(), browsing-topics=()",
};

// ── Legacy URL redirects (old site → v2) ────────────────────────────
// The previous site used /code/NNN and *.html pages. 301 them to the new
// URLs so search engines transfer existing ranking signals.
const LEGACY_HTML_PAGES = new Set([
  "faq", "blog", "about", "contact", "privacy", "terms",
  "methodology", "extractor", "converter", "state",
]);

function legacyRedirectTarget(url: URL): string | null {
  const path = url.pathname;

  // /code/212 or /ar/code/212 → /212
  const codeMatch = path.match(/^(\/ar)?\/code\/(\d{3})\/?$/);
  if (codeMatch) return `${codeMatch[1] ?? ""}/${codeMatch[2]}`;

  // Codes that were listed by mistake but are not assigned by NANPA → state hub
  const removedCode = path.match(/^(\/ar)?\/(328|675)\/?$/);
  if (removedCode) return `${removedCode[1] ?? ""}/state/indiana`;

  // /index.html → /
  if (path === "/index.html") return "/";

  // /article.html?slug=xyz → /blog/xyz (falls back to /blog)
  if (path === "/article.html") {
    const slug = url.searchParams.get("slug") ?? url.searchParams.get("id");
    return slug && /^[a-z0-9-]+$/i.test(slug) ? `/blog/${slug}` : "/blog";
  }

  // /faq.html → /faq, etc.
  const htmlMatch = path.match(/^\/([a-z-]+)\.html$/);
  if (htmlMatch && LEGACY_HTML_PAGES.has(htmlMatch[1]!)) return `/${htmlMatch[1]}`;

  return null;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      // ── Bot & AI protection ──────────────────────────────────────
      const userAgent = request.headers.get("user-agent") ?? "";
      const clientIp = getClientIp(request);

      if (isAiBot(userAgent)) {
        return botBlockedResponse();
      }

      if (!isSearchEngineBot(userAgent) && isRateLimited(clientIp)) {
        return rateLimitedResponse();
      }
      // ────────────────────────────────────────────────────────────

      const url = new URL(request.url);

      const legacyTarget = legacyRedirectTarget(url);
      if (legacyTarget) {
        return new Response(null, {
          status: 301,
          headers: {
            Location: legacyTarget, // relative: behind Firebase Hosting url.origin is http
            "Cache-Control": "public, max-age=86400",
          },
        });
      }

      // Serve IndexNow verification key directly
      if (url.pathname === `/${INDEXNOW_KEY}.txt`) {
        return new Response(INDEXNOW_KEY, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=86400",
          },
        });
      }

      // Live sitemap of "who called me" number pages that have enough approved reports
      if (url.pathname === "/sitemap-numbers.xml") {
        const [{ listIndexableNumbers }, { renderUrlset }, { parseNanpNumber }] = await Promise.all([
          import("./lib/who-called/store.server"),
          import("./lib/sitemap-builder"),
          import("./lib/who-called/shared"),
        ]);
        const rows = await listIndexableNumbers();
        const entries = rows.flatMap((r) => {
          const p = parseNanpNumber(r.number);
          if (!p) return [];
          return [{
            enPath: `/number/${p.slug}`,
            arPath: `/ar/number/${p.slug}`,
            lastmod: (r.lastReportAt || new Date().toISOString()).slice(0, 10),
            changefreq: "weekly" as const,
            priorityEn: "0.5",
            priorityAr: "0.4",
          }];
        });
        return new Response(renderUrlset(entries), {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      }

      // Dynamic Edge Open Graph image cards (/og/...)
      const ogResponse = renderOgCardResponse(url.pathname);
      if (ogResponse) {
        return ogResponse;
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      
      // Cache valid HTML responses on the CDN & inject security headers
      if (normalized.status === 200 && normalized.headers.get("content-type")?.includes("text/html")) {
        const headers = new Headers(normalized.headers);
        // "Who called me" pages change whenever someone reports: keep the CDN copy short.
        const isLive = /^(\/ar)?\/(number\/|who-called-me\/?$)/.test(url.pathname);
        headers.set(
          "Cache-Control",
          isLive
            ? "public, max-age=60, s-maxage=300, stale-while-revalidate=60"
            : "public, max-age=300, s-maxage=86400, stale-while-revalidate=3600",
        );
        // Inject AI / security headers
        for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
          headers.set(key, value);
        }
        return new Response(normalized.body, {
          status: normalized.status,
          statusText: normalized.statusText,
          headers,
        });
      }

      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
