// Submit every URL in the live sitemaps to IndexNow (Bing, Yandex, Seznam, Naver...).
// Usage: node scripts/indexnow.mjs [--dry-run]   (Node 18+, no deps)
const HOST = "usaareacodea.com";
const KEY = "0a8523792217898bc36ae3246692c654";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const ROOTS = [`https://${HOST}/sitemap.xml`, `https://${HOST}/sitemap-guides.xml`];
const BATCH_SIZE = 10000;

const locs = (xml, tag) =>
  [...xml.matchAll(new RegExp(`<${tag}>[\\s\\S]*?<loc>\\s*([^<]+?)\\s*</loc>`, "g"))].map((m) =>
    m[1].replace(/&amp;/g, "&"),
  );

async function collect(sitemapUrl, urls, seen) {
  if (seen.has(sitemapUrl)) return;
  seen.add(sitemapUrl);
  const res = await fetch(sitemapUrl);
  if (!res.ok) throw new Error(`${sitemapUrl}: HTTP ${res.status}`);
  const xml = await res.text();
  for (const child of locs(xml, "sitemap")) await collect(child, urls, seen);
  for (const u of locs(xml, "url")) urls.add(u);
}

const urls = new Set();
const seen = new Set();
for (const root of ROOTS) await collect(root, urls, seen);
const urlList = [...urls].filter((u) => new URL(u).host === HOST);
console.log(`Sitemaps read: ${seen.size}, URLs: ${urlList.length}`);
if (urlList.length === 0) process.exit(1);

for (let i = 0; i < urlList.length; i += BATCH_SIZE) {
  const batch = urlList.slice(i, i + BATCH_SIZE);
  if (process.argv.includes("--dry-run")) {
    console.log(`[dry run] batch ${i / BATCH_SIZE + 1}: ${batch.length} URLs, e.g. ${batch[0]}`);
    continue;
  }
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
  });
  const ok = res.status === 200 || res.status === 202;
  console.log(`Batch ${i / BATCH_SIZE + 1} (${batch.length} URLs): HTTP ${res.status} ${ok ? "ok" : "FAILED"}`);
  if (!ok) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}
