// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import fs from "node:fs";
import { writeSplitSitemaps } from "./src/lib/sitemap-builder";
import {
  buildOpenDataCsv,
  buildOpenDataJson,
  buildOpenDataRows,
  buildWidgetJs,
} from "./src/lib/open-data";

function entecSplitSitemapPlugin(): Plugin {
  return {
    name: "entec-split-sitemap",
    apply: "build",
    closeBundle() {
      writeSplitSitemaps(".output/public");
      // Free dataset + embeddable widget (link-earning assets): /data/*, /widget/*
      const rows = buildOpenDataRows();
      fs.mkdirSync(".output/public/data", { recursive: true });
      fs.mkdirSync(".output/public/widget", { recursive: true });
      fs.writeFileSync(".output/public/data/area-codes.csv", buildOpenDataCsv(rows));
      fs.writeFileSync(".output/public/data/area-codes.json", buildOpenDataJson(rows));
      fs.writeFileSync(".output/public/widget/area-code-lookup.js", buildWidgetJs(rows));
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [entecSplitSitemapPlugin()],
  },
});
