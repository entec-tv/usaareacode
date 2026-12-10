import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { isArabicPathname } from "./lib/seo-meta";

export const getRouter = () => {
  const queryClient = new QueryClient();
  let activeLang: "en" | "ar" = "en";

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: {
      input: ({ url }) => {
        if (isArabicPathname(url.pathname)) {
          activeLang = "ar";
          url.pathname = url.pathname.slice(3) || "/";
        } else {
          activeLang = "en";
        }
        return url;
      },
      output: ({ url }) => {
        const isStaticAsset =
          url.pathname.startsWith("/assets/") ||
          url.pathname.startsWith("/api/") ||
          /\.[a-z0-9]{2,5}$/i.test(url.pathname);
        if (activeLang === "ar" && !isStaticAsset && !isArabicPathname(url.pathname)) {
          url.pathname = url.pathname === "/" ? "/ar" : `/ar${url.pathname}`;
        }
        return url;
      },
    },
  });

  return router;
};
