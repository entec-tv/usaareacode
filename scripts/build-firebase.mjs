// Builds the site for Firebase Hosting + a Cloud Function ("ssr", codebase "web").
// Usage: node scripts/build-firebase.mjs && firebase deploy --only hosting,functions:web
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

execSync("npm run build", {
  stdio: "inherit",
  // VITE_GEMINI_API_KEY is blanked so the secret is never baked into public JS.
  env: { ...process.env, NITRO_PRESET: "node-middleware", VITE_GEMINI_API_KEY: "" },
});

const fn = ".output/firebase-fn";
rmSync(fn, { recursive: true, force: true });
mkdirSync(fn, { recursive: true });
cpSync(".output/server", `${fn}/server`, { recursive: true });

writeFileSync(
  `${fn}/package.json`,
  JSON.stringify(
    {
      name: "usaareacodea-ssr",
      private: true,
      type: "module",
      main: "index.mjs",
      engines: { node: "22" },
      dependencies: {
        compression: "^1.8.1",
        "firebase-admin": "^13.8.0",
        "firebase-functions": "^7.2.5",
      },
    },
    null,
    2,
  ),
);

writeFileSync(
  `${fn}/index.mjs`,
  `import { onRequest } from "firebase-functions/v2/https";
import compression from "compression";
import { middleware } from "./server/index.mjs";

// Firebase Hosting does not compress what this function returns, so SSR HTML
// went out raw (the /state page was ~256 KB). gzip it here (~85% smaller).
const compress = compression({ threshold: 1024 });

export const ssr = onRequest(
  { invoker: "public", region: "us-central1", memory: "1GiB", concurrency: 80, maxInstances: 10 },
  (req, res) => {
    // Firebase Hosting proxies with the function's own host; restore the public one
    // so canonicals and 301 Location headers point at usaareacodea.com.
    const fwd = req.headers["x-forwarded-host"];
    if (fwd) req.headers.host = String(fwd).split(",")[0].trim();
    req.headers["x-forwarded-proto"] = "https";
    compress(req, res, () => middleware(req, res));
  },
);
`,
);
// firebase deploy loads the function locally to read its definition, so deps must be installed.
execSync("npm install --omit=dev --no-audit --no-fund", { cwd: fn, stdio: "inherit" });
console.log(`Prepared ${fn}`);
