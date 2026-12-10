import fs from "node:fs";
import path from "node:path";

const HOST = "usaareacodea.com";
const KEY = "e4f8a1b9c2d74e639a05f18b3c7d2e94";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP_DIR = path.resolve(".output/public");
const BATCH_SIZE = 10000;

function extractSitemapUrls() {
  if (!fs.existsSync(SITEMAP_DIR)) return [];
  const files = fs
    .readdirSync(SITEMAP_DIR)
    .filter((f) => /^sitemap-(core|states|npa|blog)\.xml$/.test(f));

  const urls = new Set();
  for (const file of files) {
    const xml = fs.readFileSync(path.join(SITEMAP_DIR, file), "utf8");
    const matches = xml.matchAll(/<loc>([^<]+)<\/loc>/g);
    for (const m of matches) {
      if (m[1]) urls.add(m[1].trim());
    }
  }
  return Array.from(urls);
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");
  const cliUrls = args.filter((a) => !a.startsWith("--"));

  const urlList = cliUrls.length > 0 ? cliUrls : extractSitemapUrls();
  if (urlList.length === 0) {
    console.error("No URLs found. Run `vite build` first or pass URLs as CLI arguments.");
    process.exit(1);
  }

  for (let i = 0; i < urlList.length; i += BATCH_SIZE) {
    const batch = urlList.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };

    if (isDryRun) {
      console.log(`[DRY RUN] Batch ${i / BATCH_SIZE + 1}: ${batch.length} URLs -> ${ENDPOINT}`);
      console.log(`Sample: ${batch.slice(0, 5).join(", ")}`);
      continue;
    }

    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    console.log(`Batch ${i / BATCH_SIZE + 1} (${batch.length} URLs): HTTP ${res.status}`);
    if (!res.ok) {
      console.error(await res.text());
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
