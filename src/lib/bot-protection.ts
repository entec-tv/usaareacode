// AI Agent / Bot User-Agent blocklist
// Based on known crawlers that train AI models or perform aggressive scraping.
// NOTE: AI *search* agents (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…)
// are intentionally NOT blocked: they surface and link to the site in AI search answers.
export const AI_BOT_PATTERNS: RegExp[] = [
  /GPTBot/i,
  /CCBot/i,
  /anthropic-ai/i,
  /Claude-Web/i,
  /ClaudeBot/i,
  /cohere-ai/i,
  /Google-Extended/i,
  /YouBot/i,
  /Omgilibot/i,
  /Omgili/i,
  /FacebookBot/i,
  /Applebot-Extended/i,
  /Amazonbot/i,
  /Bytespider/i,
  /PetalBot/i,
  /DataForSeoBot/i,
  /img2dataset/i,
  /Diffbot/i,
  /Timpibot/i,
  /Scrapy/i,
  /python-requests/i,
  /python-httpx/i,
  /libwww-perl/i,
  /curl\//i,
  /wget\//i,
  /Go-http-client/i,
  /Java\//i,
  /okhttp/i,
  /axios\//i,
];

// Legitimate search engine & ad verification crawlers exempt from tight IP rate-limiting
// (Note: AI training variants like Google-Extended and Applebot-Extended are checked by AI_BOT_PATTERNS first.)
export const SEARCH_ENGINE_BOT_PATTERNS: RegExp[] = [
  /Googlebot/i,
  /Google-InspectionTool/i,
  /AdsBot-Google/i,
  /Mediapartners-Google/i,
  /Bingbot/i,
  /DuckDuckBot/i,
  /Slurp/i,
  /Applebot(?!-Extended)/i,
  /Twitterbot/i,
  /facebookexternalhit/i,
  /LinkedInBot/i,
  /Slackbot/i,
  /WhatsApp/i,
  /Discordbot/i,
  /TelegramBot/i,
  // AI search agents (cite & link back, no model training)
  /OAI-SearchBot/i,
  /ChatGPT-User/i,
  /PerplexityBot/i,
  /Perplexity-User/i,
  /Claude-SearchBot/i,
  /Claude-User/i,
];

// Rate limiting: track request counts per IP (in-memory, resets on worker restart)
// For production, consider using Cloudflare KV or Durable Objects
const ipRequestCounts = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
// 120/min: speculation-rules prerendering multiplies requests per real visitor
const RATE_LIMIT_MAX_REQUESTS = 120; // max 120 requests/min per IP
const MAX_TRACKED_IPS = 5_000;

export function isAiBot(userAgent: string): boolean {
  if (!userAgent) return false;
  return AI_BOT_PATTERNS.some((pattern) => pattern.test(userAgent));
}

export function isSearchEngineBot(userAgent: string): boolean {
  if (!userAgent) return false;
  return SEARCH_ENGINE_BOT_PATTERNS.some((pattern) => pattern.test(userAgent));
}

export function isRateLimited(ip: string): boolean {
  // Never rate-limit when the client IP is unknown: otherwise every visitor
  // without an IP header would share one bucket and get 429s together.
  if (!ip || ip === "unknown") return false;
  const now = Date.now();
  if (ipRequestCounts.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of ipRequestCounts) {
      if (now > entry.resetAt) ipRequestCounts.delete(key);
    }
  }

  const record = ipRequestCounts.get(ip);

  if (!record || now > record.resetAt) {
    ipRequestCounts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  record.count += 1;
  if (record.count > RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  return false;
}

export function getClientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/** Returns a 403 response for blocked bots */
export function botBlockedResponse(): Response {
  return new Response(
    "Access Denied: Automated access is not permitted on this site.",
    {
      status: 403,
      headers: {
        "Content-Type": "text/plain",
        "X-Robots-Tag": "noai, noimageai, noindex",
        "Cache-Control": "no-store",
      },
    }
  );
}

/** Returns a 429 response for rate-limited IPs */
export function rateLimitedResponse(): Response {
  return new Response("Too Many Requests. Please slow down.", {
    status: 429,
    headers: {
      "Content-Type": "text/plain",
      "Retry-After": "60",
      "Cache-Control": "no-store",
    },
  });
}
