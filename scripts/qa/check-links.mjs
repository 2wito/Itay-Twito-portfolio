/**
 * Crawls every page in the sitemap and checks that each link, image, video,
 * icon and share-image URL responds. Also checks per-page SEO basics.
 *
 *   node scripts/qa/check-links.mjs [baseUrl]
 */
const BASE = (process.argv[2] || "https://www.itay-twito.com").replace(/\/$/, "");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36";

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, BASE));
console.log(`Pages in sitemap: ${pages.length}`);

const targets = new Map(); // url -> Set(pages)
const pageIssues = [];
const add = (url, from) => {
  if (!url || url.startsWith("mailto:") || url.startsWith("tel:") || url.startsWith("data:") || url.startsWith("#")) return;
  const abs = new URL(url, from).href.split("#")[0];
  if (!targets.has(abs)) targets.set(abs, new Set());
  targets.get(abs).add(new URL(from).pathname);
};

for (const page of pages) {
  const res = await fetch(page, { headers: { "User-Agent": UA } });
  if (!res.ok) { pageIssues.push(`${page} -> HTTP ${res.status}`); continue; }
  const html = await res.text();
  const attr = (re) => [...html.matchAll(re)].map((m) => m[1].replace(/&amp;/g, "&"));
  attr(/<a [^>]*href="([^"]+)"/g).forEach((u) => add(u, page));
  attr(/<img [^>]*src="([^"]+)"/g).forEach((u) => add(u, page));
  attr(/<video [^>]*src="([^"]+)"/g).forEach((u) => add(u, page));
  attr(/<link [^>]*href="([^"]+)"/g).filter((u) => !u.includes("/_next/static/media")).forEach((u) => add(u, page));
  attr(/<meta [^>]*(?:property|name)="(?:og:image|twitter:image)"[^>]*content="([^"]+)"/g).forEach((u) => add(u, page));
  attr(/<meta [^>]*content="([^"]+)"[^>]*(?:property|name)="(?:og:image|twitter:image)"/g).forEach((u) => add(u, page));

  // SEO basics per page
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = /<meta name="description" content="[^"]+"/.test(html);
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const og = /property="og:image"/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const lang = /<html lang="en"/.test(html);
  const missing = [!title && "title", !desc && "description", !canon && "canonical", !og && "og:image", h1 !== 1 && `h1 count=${h1}`, !lang && "lang"].filter(Boolean);
  if (missing.length) pageIssues.push(`${new URL(page).pathname}: ${missing.join(", ")}`);
  if (canon && !canon.startsWith("https://www.itay-twito.com")) pageIssues.push(`${new URL(page).pathname}: canonical points to ${canon}`);
}

// Check every collected URL (limited concurrency)
const results = [];
const queue = [...targets.keys()];
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, { method, redirect: "follow", headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) });
      if (r.ok || method === "GET") return { url, status: r.status, type: r.headers.get("content-type") || "" };
    } catch (e) {
      if (method === "GET") return { url, status: "ERR " + (e.cause?.code || e.name) };
    }
  }
}
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) results.push(await check(queue.shift()));
  })
);

const bad = results.filter((r) => typeof r.status !== "number" || r.status >= 400);
console.log(`Checked ${results.length} unique URLs`);
console.log(`Page/SEO issues: ${pageIssues.length}`);
pageIssues.forEach((i) => console.log("  - " + i));
console.log(`Broken URLs: ${bad.length}`);
bad.forEach((b) => console.log(`  - ${b.status} ${b.url}  (on ${[...targets.get(b.url)].join(", ")})`));
const ext = results.filter((r) => !r.url.startsWith(BASE));
console.log(`External links OK: ${ext.length - bad.filter((b) => !b.url.startsWith(BASE)).length}/${ext.length}`);
