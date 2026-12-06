/**
 * Records a short (~6s) scrolling preview of every project with a live URL
 * into public/projects/<slug>.webm. Cards play it on hover.
 *
 *   npm run previews               # only missing videos
 *   npm run previews -- --force    # re-record all
 *   npm run previews -- ez-health  # just one slug
 *
 * Uses the ffmpeg build that ships with Playwright to trim the page-load
 * frames off the start. First run: `npx playwright install chromium ffmpeg`
 */
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "projects");
mkdirSync(outDir, { recursive: true });

const src = readFileSync(join(root, "src", "data", "projects.ts"), "utf8");
const targets = [...src.matchAll(/slug:\s*"([^"]+)"[\s\S]*?(?=slug:|$)/g)]
  .map((m) => ({ slug: m[1], live: m[0].match(/live:\s*"([^"]+)"/)?.[1] }))
  .filter((t) => t.live);

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

function findFfmpeg() {
  const base =
    process.env.PLAYWRIGHT_BROWSERS_PATH ||
    (process.platform === "win32"
      ? join(process.env.LOCALAPPDATA || join(homedir(), "AppData", "Local"), "ms-playwright")
      : process.platform === "darwin"
        ? join(homedir(), "Library", "Caches", "ms-playwright")
        : join(homedir(), ".cache", "ms-playwright"));
  const dirs = readdirSync(base).filter((d) => d.startsWith("ffmpeg")).sort().reverse();
  for (const d of dirs) {
    for (const f of readdirSync(join(base, d))) if (f.startsWith("ffmpeg")) return join(base, d, f);
  }
  throw new Error("ffmpeg not found; run `npx playwright install ffmpeg`");
}
const ffmpeg = findFfmpeg();

const DISMISS = /^(accept( all)?|agree|got it|ok(ay)?|close|i understand|continue|אישור( והמשך)?|מאשר(ת)?|הבנתי|סגור|קבל(ה)?|המשך)$/i;
async function dismissPopups(page) {
  const buttons = page.locator("button, [role=button]");
  const n = await buttons.count();
  for (let i = 0; i < n; i++) {
    const b = buttons.nth(i);
    if (!(await b.isVisible().catch(() => false))) continue;
    const text = ((await b.innerText().catch(() => "")) || "").trim();
    if (DISMISS.test(text)) {
      await b.click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(500);
      return;
    }
  }
}

const SIZE = { width: 1280, height: 800 };
const browser = await chromium.launch();

for (const { slug, live } of targets) {
  if (only.length && !only.includes(slug)) continue;
  const file = join(outDir, `${slug}.webm`);
  if (existsSync(file) && !force && !only.length) {
    console.log(`skip  ${slug} (video exists)`);
    continue;
  }
  const tmp = join(tmpdir(), `preview-${slug}-${Date.now()}`);
  const context = await browser.newContext({
    viewport: SIZE,
    colorScheme: "dark",
    recordVideo: { dir: tmp, size: SIZE },
  });
  const started = Date.now();
  const page = await context.newPage();
  try {
    await page.goto(live, { waitUntil: "networkidle", timeout: 45_000 });
    await page.waitForTimeout(1200);
    await dismissPopups(page);
    const trimStart = (Date.now() - started) / 1000;

    // Hold on the hero, then glide down the page.
    await page.waitForTimeout(1200);
    const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const distance = Math.min(height, 2400);
    const steps = 90;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(eased * distance));
      await page.waitForTimeout(45);
    }
    await page.waitForTimeout(800);
    await context.close();

    const raw = await page.video().path();
    const out = join(tmp, "out.webm");
    execFileSync(
      ffmpeg,
      ["-y", "-loglevel", "error", "-ss", trimStart.toFixed(2), "-i", raw, "-t", "7", "-an",
       "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "38", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", out],
      { stdio: "inherit" }
    );
    renameSync(out, file);
    console.log(`saved ${slug}.webm ← ${live}`);
  } catch (err) {
    console.warn(`fail  ${slug}: ${String(err.message).split("\n")[0]}`);
    await context.close().catch(() => {});
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

await browser.close();
