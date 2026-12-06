/**
 * Captures a 1440x900 screenshot of every project with a live URL into
 * public/projects/<slug>.png.
 *
 *   npm run screenshots              # only missing images
 *   npm run screenshots -- --force   # overwrite all
 *   npm run screenshots -- ez-health # just one slug
 *
 * First run: `npx playwright install chromium`
 */
import { chromium } from "playwright";
import { existsSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "projects");
mkdirSync(outDir, { recursive: true });

// Read slug/live pairs straight from the data file so there's one source of truth.
const src = readFileSync(join(root, "src", "data", "projects.ts"), "utf8");
const targets = [...src.matchAll(/slug:\s*"([^"]+)"[\s\S]*?(?=slug:|$)/g)]
  .map((m) => {
    const live = m[0].match(/live:\s*"([^"]+)"/)?.[1];
    return { slug: m[1], live };
  })
  .filter((t) => t.live);

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "dark" });

for (const { slug, live } of targets) {
  if (only.length && !only.includes(slug)) continue;
  const file = join(outDir, `${slug}.png`);
  const hasAny = ["png", "jpg", "webp"].some((ext) => existsSync(join(outDir, `${slug}.${ext}`)));
  if (hasAny && !force && !only.length) {
    console.log(`skip  ${slug} (image exists)`);
    continue;
  }
  try {
    await page.goto(live, { waitUntil: "networkidle", timeout: 45_000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: file });
    console.log(`saved ${slug} ← ${live}`);
  } catch (err) {
    console.warn(`fail  ${slug}: ${err.message.split("\n")[0]}`);
  }
}

await browser.close();
