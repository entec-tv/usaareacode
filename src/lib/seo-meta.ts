export type AppLang = "en" | "ar";

export const INDEXNOW_KEY = "e4f8a1b9c2d74e639a05f18b3c7d2e94";

export function isArabicPathname(pathname?: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/ar" || pathname.startsWith("/ar/");
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/ar") return "/";
  if (pathname.startsWith("/ar/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export function toLocaleHref(publicHref: string, targetLang: AppLang): string {
  const url = new URL(publicHref || "/", "https://usaareacodea.com");
  const stripped = stripLocalePrefix(url.pathname);
  const nextPathname =
    targetLang === "ar"
      ? stripped === "/"
        ? "/ar"
        : `/ar${stripped}`
      : stripped;
  return `${nextPathname}${url.search}${url.hash}`;
}

export function isArabicMatchContext(ctx: any): boolean {
  const matchCtx = ctx?.match?.context as { isAr?: boolean } | undefined;
  if (typeof matchCtx?.isAr === "boolean") return matchCtx.isAr;
  const rootCtx = ctx?.matches?.[0]?.context as { isAr?: boolean } | undefined;
  return Boolean(rootCtx?.isAr);
}

export function buildLocaleHeadMeta(opts: {
  title: string;
  description: string;
  keywords?: string;
  ogType?: string;
  ogImage?: { url: string; width?: string; height?: string; alt?: string };
  extraMeta?: Array<Record<string, string>>;
}) {
  const ogImageMeta: Array<Record<string, string>> = opts.ogImage
    ? [
        { property: "og:image", content: opts.ogImage.url },
        ...(opts.ogImage.url.endsWith(".svg") ? [{ property: "og:image:type", content: "image/svg+xml" }] : []),
        { property: "og:image:width", content: opts.ogImage.width ?? "1200" },
        { property: "og:image:height", content: opts.ogImage.height ?? "630" },
        ...(opts.ogImage.alt ? [{ property: "og:image:alt", content: opts.ogImage.alt }] : []),
        { name: "twitter:image", content: opts.ogImage.url },
        ...(opts.ogImage.alt ? [{ name: "twitter:image:alt", content: opts.ogImage.alt }] : []),
      ]
    : [];

  const meta: Array<Record<string, string>> = [
    { title: opts.title },
    { name: "description", content: opts.description },
    ...(opts.keywords ? [{ name: "keywords", content: opts.keywords }] : []),
    ...(opts.ogType ? [{ property: "og:type", content: opts.ogType }] : []),
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    ...ogImageMeta,
    ...(opts.extraMeta ?? []),
  ];
  return { meta };
}
