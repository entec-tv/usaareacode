import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import interLatinWoff2 from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import { AREA_CODE_MAP } from "../data/areaCodes";
import { COMPANY } from "../data/company";
import { I18nProvider } from "../lib/i18n";
import { STATE_BY_ABBR, STATE_BY_SLUG } from "../lib/geo-seo";
import { isArabicMatchContext, isArabicPathname } from "../lib/seo-meta";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error("Root error boundary caught error:", error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => ({
    isAr: isArabicPathname(location.publicHref),
  }),
  head: (ctx: any) => {
    const matches = Array.isArray(ctx?.matches) ? ctx.matches : [];
    const leafMatch = matches.length > 0 ? matches[matches.length - 1] : undefined;
    const isAr = isArabicMatchContext(ctx);
    const leafParams = leafMatch?.params as { npa?: string; state?: string } | undefined;
    const isInvalidNpa =
      leafMatch?.routeId === "/$npa" &&
      Boolean(leafParams?.npa) &&
      !(AREA_CODE_MAP[leafParams!.npa!]?.length);
    const stateSlugParam = leafParams?.state?.trim().toLowerCase() ?? "";
    const isInvalidState =
      leafMatch?.routeId === "/state/$state" &&
      Boolean(stateSlugParam) &&
      !STATE_BY_SLUG[stateSlugParam] &&
      !STATE_BY_ABBR[stateSlugParam];
    const isNotFoundState = Boolean(
      isInvalidNpa ||
        isInvalidState ||
        leafMatch?.status === "notFound" ||
        leafMatch?.globalNotFound ||
        matches[0]?.globalNotFound
    );

    const rawPath: string = leafMatch?.pathname || ctx?.match?.pathname || "/";
    const enPath = rawPath === "/" ? "" : rawPath.replace(/\/+$/, "");
    const arPath = `/ar${enPath}`;
    const canonicalPath = isAr ? arPath : enPath;

    const title = isAr
      ? `${COMPANY.name} | دليل مفاتيح المناطق الأمريكية والكندية وذكاء الاتصالات`
      : `${COMPANY.name} | ${COMPANY.tagline}`;
    const description = isAr
      ? "البحث الفوري في أكثر من 460 مفتاح منطقة أمريكي وكندي، التوقيت المحلي الحي، نوافذ الاتصال القانونية TCPA، وكشف احتيال وانجيري."
      : COMPANY.description;

    const seoLinks = isNotFoundState
      ? []
      : [
          { rel: "canonical", href: `${COMPANY.url}${canonicalPath}` },
          { rel: "alternate", hrefLang: "en", href: `${COMPANY.url}${enPath}` },
          { rel: "alternate", hrefLang: "ar", href: `${COMPANY.url}${arPath}` },
          { rel: "alternate", hrefLang: "x-default", href: `${COMPANY.url}${enPath}` },
        ];

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
        { title },
        { name: "description", content: description },
        {
          name: "keywords",
          content:
            "area codes, phone intelligence, NANPA lookup, NPA NXX, TCPA calling window, timezone converter, US area code, Canada area code, telecom carrier lookup, bulk phone cleanser, robocall scam alert, reverse phone lookup, phone number verification, local area codes, dial codes, phone code finder, carrier identification, line type check, VoIP detection, الاستعلام عن أرقام الهواتف, كود المنطقة, التحقق من رقم الهاتف, مفاتيح الدول, أرقام الهواتف الأمريكية, كشف المتصل",
        },
        { name: "author", content: `${COMPANY.name} (${COMPANY.legalName})` },
        // Combine indexing directives with AI training opt-out in a single robots tag
        {
          name: "robots",
          content: isNotFoundState
            ? "noindex, follow"
            : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1, noai, noimageai",
        },
        { name: "ai-training", content: "prohibited" },
        { name: "theme-color", content: "#0f172a" },
        { name: "color-scheme", content: "light dark" },
        { name: "application-name", content: COMPANY.name },
        { name: "apple-mobile-web-app-title", content: COMPANY.name },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
        // Google AdSense Account Verification
        { name: "google-adsense-account", content: "ca-pub-7997346618896033" },

        // Open Graph (Facebook, LinkedIn, Discord, WhatsApp)
        { property: "og:site_name", content: COMPANY.brand },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${COMPANY.url}${canonicalPath}` },
        { property: "og:image", content: `${COMPANY.url}/entec-logo.webp` },
        { property: "og:image:width", content: "1024" },
        { property: "og:image:height", content: "1024" },
        { property: "og:image:alt", content: "ENTEC Phone Intelligence Logo" },
        { property: "og:locale", content: isAr ? "ar_EG" : "en_US" },
        { property: "og:locale:alternate", content: isAr ? "en_US" : "ar_EG" },

        // Twitter Cards (X)
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: `${COMPANY.url}/entec-logo.webp` },
        { name: "twitter:image:alt", content: "ENTEC Phone Intelligence Logo" },
      ],
      links: [
        // Self-hosted Latin body font, preloaded so most text renders in its final
        // font without waiting for the stylesheet. Outfit (headings) loads via CSS.
        { rel: "preload", as: "font", type: "font/woff2", href: interLatinWoff2, crossOrigin: "anonymous" },
        { rel: "stylesheet", href: appCss },
        // Primary Favicon - Generated ENTEC Logo
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
        { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon.png" },
        { rel: "icon", type: "image/jpeg", href: "/entec-logo.webp" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
        ...seoLinks,
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const publicHref = useRouterState({
    select: (s) => s.location.publicHref || s.location.href || "/",
  });
  const isAr = isArabicPathname(publicHref);

  return (
    <html lang={isAr ? "ar" : "en"} dir={isAr ? "rtl" : "ltr"} className="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(COMPANY.jsonLd).replace(/</g, '\\u003c') }}
        />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [
                {
                  where: {
                    and: [
                      { href_matches: "/*" },
                      { not: { href_matches: "/api/*" } },
                    ],
                  },
                  eagerness: "moderate",
                },
              ],
            }),
          }}
        />
        {/* Deferred Third-Party Scripts (AdSense & Analytics) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                let scriptsInjected = false;
                function injectScripts() {
                  if (scriptsInjected) return;
                  scriptsInjected = true;
                  
                  // AdSense
                  const adScript = document.createElement('script');
                  adScript.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7997346618896033";
                  adScript.async = true;
                  adScript.crossOrigin = "anonymous";
                  document.head.appendChild(adScript);
                  
                  // GTM
                  const gtagScript = document.createElement('script');
                  gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-XDZD19YSQS";
                  gtagScript.async = true;
                  document.head.appendChild(gtagScript);
                  
                  window.dataLayer = window.dataLayer || [];
                  window.gtag = function(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-XDZD19YSQS');
                }

                setTimeout(injectScripts, 3500);
                ['scroll', 'mousemove', 'touchstart'].forEach(function(e) {
                  window.addEventListener(e, injectScripts, { once: true, passive: true });
                });
              })();
            `,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </I18nProvider>
    </QueryClientProvider>
  );
}
