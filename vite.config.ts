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

// Node builds (Firebase Cloud Function): keep firebase-admin out of the bundle.
// Bundled, @google-cloud/firestore breaks at runtime (createContextKey error);
// traced, it is loaded from node_modules as published.
const isNodeBuild = (process.env["NITRO_PRESET"] ?? "").startsWith("node");

export default defineConfig({
  ...(isNodeBuild ? { nitro: { traceDeps: ["firebase-admin*", "@google-cloud/firestore*"] } as never } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [entecSplitSitemapPlugin()],
  },
});
