/**
 * Cross-browser / cross-device smoke + UX test.
 *   node scripts/qa/device-matrix.mjs [baseUrl] [screenshotDir]
 */
import { chromium, firefox, webkit, devices } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = (process.argv[2] || "https://www.itay-twito.com").replace(/\/$/, "");
const SHOTS = process.argv[3] || "qa-shots";
mkdirSync(SHOTS, { recursive: true });

const ALL = [
  { name: "iPhone SE", engine: webkit, device: devices["iPhone SE"] },
  { name: "iPhone 15 Pro Max", engine: webkit, device: devices["iPhone 15 Pro Max"] },
  { name: "Pixel 7", engine: chromium, device: devices["Pixel 7"] },
  { name: "Galaxy S9+", engine: chromium, device: devices["Galaxy S9+"] },
  { name: "Small 320", engine: chromium, device: { ...devices["Galaxy S9+"], viewport: { width: 320, height: 640 } } },
  { name: "Firefox mobile 390", engine: firefox, device: { viewport: { width: 390, height: 844 }, userAgent: devices["Pixel 7"].userAgent } },
  { name: "iPad Mini", engine: webkit, device: devices["iPad Mini"] },
  { name: "Desktop Chrome 1440", engine: chromium, device: { viewport: { width: 1440, height: 900 } } },
  { name: "Desktop Firefox 1440", engine: firefox, device: { viewport: { width: 1440, height: 900 } } },
  { name: "Desktop Safari 1440", engine: webkit, device: { viewport: { width: 1440, height: 900 } } },
  { name: "Laptop 1024", engine: chromium, device: { viewport: { width: 1024, height: 700 } } },
];

const ONLY = process.argv[4];
const matrix = ONLY ? ALL.filter((m) => m.name === ONLY) : ALL;
const PAGES = ["/", "/ai", "/projects/ez-health", "/projects/mn-burger"];
const report = [];
const issue = (dev, msg) => report.push(`[${dev}] ${msg}`);

async function scrollThrough(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
}

async function overflowCheck(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    if (document.documentElement.scrollWidth > vw + 1) out.push(`page scrollWidth ${document.documentElement.scrollWidth} > ${vw}`);
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (!r.width || getComputedStyle(el).position === "fixed") continue;
      if (r.right > vw + 2 || r.left < -2) {
        // ignore elements inside an overflow-hidden/clip ancestor
        let p = el.parentElement, clipped = false;
        while (p && p !== document.body) {
          const o = getComputedStyle(p);
          if (o.overflowX === "hidden" || o.overflowX === "clip" || o.overflow === "hidden" || o.overflowX === "auto") { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")} [${Math.round(r.left)}..${Math.round(r.right)}]`);
      }
    }
    // text wider than its own box (clipped by an overflow-hidden ancestor)
    for (const el of document.querySelectorAll("h1, h2, h3, p, a, button")) {
      if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX === "visible" && el.clientWidth > 0 && !el.closest("[aria-hidden=true]") && !el.classList.contains("record"))
        out.push(`clipped text: ${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 30)}" (${el.scrollWidth}>${el.clientWidth})`);
      const r = el.getBoundingClientRect();
      if (r.width && r.right > vw + 2) out.push(`off-screen: ${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 30)}" right=${Math.round(r.right)}`);
    }
    return [...new Set(out)].slice(0, 8);
  });
}

for (const m of matrix) {
  const browser = await m.engine.launch();
  const isMobile = (m.device.viewport?.width ?? 1440) < 768;
  const ctxOpts = { ...m.device };
  if (m.engine === firefox) delete ctxOpts.isMobile;
  const context = await browser.newContext({ ...ctxOpts, reducedMotion: "no-preference" });
  if (m.engine === chromium) await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.split("\n")[0]));
  page.on("console", (msg) => msg.type() === "error" && !(BASE.includes("localhost") && msg.text().includes("404")) && errors.push("console: " + msg.text().slice(0, 160)));
  page.on("response", (r) => r.url().startsWith(BASE) && r.status() >= 400 && !r.url().includes("/_vercel/") && errors.push(`HTTP ${r.status()} ${r.url().replace(BASE, "")}`));

  try {
    for (const path of PAGES) {
      await page.goto(BASE + path, { waitUntil: "load", timeout: 60000 });
      await page.waitForTimeout(800);
      await scrollThrough(page);
      const ov = await overflowCheck(page);
      if (ov.length) issue(m.name, `${path} horizontal overflow: ${ov.join(" | ")}`);
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== "lazy").map((i) => i.currentSrc || i.src)
      );
      if (broken.length) issue(m.name, `${path} broken images: ${broken.join(", ")}`);
      const h1 = await page.locator("h1").first().isVisible();
      if (!h1) issue(m.name, `${path} h1 not visible`);
      if (path === "/" || path === "/ai")
        await page.screenshot({ path: join(SHOTS, `${m.name.replace(/\W+/g, "_")}${path.replace(/\W+/g, "_")}.png`), fullPage: !(await page.evaluate(() => document.body.scrollHeight * devicePixelRatio > 32000)) });
    }

    // ---- Home page interactions
    await page.goto(BASE + "/", { waitUntil: "load" });
    await page.waitForTimeout(600);

    // small text / tap targets on mobile
    const menuMode = await page.getByRole("button", { name: "Open menu" }).isVisible();
    if (isMobile || menuMode) {
      const small = await page.evaluate(() => {
        const out = { tiny: [], targets: [] };
        for (const el of document.querySelectorAll("a, button, [role=button], input")) {
          const r = el.getBoundingClientRect();
          if (!r.width || getComputedStyle(el).visibility === "hidden") continue;
          if (el.closest(".sr-only")) continue;
          // a link whose ::after stretches over its card has the card as its tap area
          const after = getComputedStyle(el, "::after");
          if (after.position === "absolute" && after.content !== "none") continue;
          if (r.width < 40 || r.height < 40) out.targets.push(`${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`);
        }
        for (const el of document.querySelectorAll("p, span, li, a, dt, dd")) {
          if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const fs = parseFloat(getComputedStyle(el).fontSize);
          if (fs < 11 && el.getBoundingClientRect().width) out.tiny.push(`${el.textContent.trim().slice(0, 25)} ${fs}px`);
        }
        return { tiny: [...new Set(out.tiny)].slice(0, 8), targets: [...new Set(out.targets)].slice(0, 12) };
      });
      if (small.tiny.length) issue(m.name, `text under 11px: ${small.tiny.join(" | ")}`);
      if (small.targets.length) issue(m.name, `tap targets under 40px: ${small.targets.join(" | ")}`);

      // mobile menu
      const menuBtn = page.getByRole("button", { name: "Open menu" });
      if (await menuBtn.isVisible()) {
        await menuBtn.click();
        await page.waitForTimeout(300);
        const link = page.locator("#mobile-menu a", { hasText: "Projects" });
        if (!(await link.isVisible())) issue(m.name, "mobile menu did not open");
        else {
          await link.click();
          await page.waitForTimeout(2000);
          const top = await page.evaluate(() => document.getElementById("projects").getBoundingClientRect().top);
          if (Math.abs(top) > 160) issue(m.name, `menu link Projects did not scroll to section (top=${Math.round(top)})`);
          if (await page.locator("#mobile-menu").isVisible()) issue(m.name, "mobile menu stayed open after navigating");
        }
      } else issue(m.name, "menu button not visible on mobile");
    } else {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" }).click();
      await page.waitForTimeout(1200);
      const top = await page.evaluate(() => document.getElementById("projects").getBoundingClientRect().top);
      if (Math.abs(top) > 160) issue(m.name, `nav link Projects did not scroll (top=${Math.round(top)})`);
    }

    // theme toggle (in the bar, or inside the menu on very small phones)
    const toggleTheme = async () => {
      const t = page.getByRole("button", { name: "Toggle light and dark mode" });
      if (!(await t.first().isVisible())) {
        await page.getByRole("button", { name: "Open menu" }).click();
        await page.waitForTimeout(300);
      }
      await t.locator("visible=true").first().click();
      await page.waitForTimeout(300);
      if (await page.locator("#mobile-menu").isVisible()) {
        await page.getByRole("button", { name: "Close menu" }).click();
        await page.locator("#mobile-menu").waitFor({ state: "detached" });
      }
    };
    const before = await page.evaluate(() => document.documentElement.className);
    await toggleTheme();
    const after = await page.evaluate(() => document.documentElement.className);
    if (before === after) issue(m.name, "theme toggle did nothing");
    await toggleTheme();

    // Home button returns to the top
    await page.evaluate(() => window.scrollTo(0, 2000));
    await page.getByRole("link", { name: "Home", exact: true }).locator("visible=true").first().click();
    await page.waitForTimeout(1500);
    if ((await page.evaluate(() => scrollY)) > 5) issue(m.name, "Home button did not return to the top");

    // filters
    await page.getByRole("button", { name: /^Backend & DevOps/ }).click();
    await page.waitForTimeout(700);
    const cards = await page.locator("#projects button[aria-haspopup=dialog]").count();
    if (cards !== 1) issue(m.name, `filter Backend & DevOps shows ${cards} cards (expected 1)`);
    await page.getByRole("button", { name: /^All/ }).click();
    await page.waitForTimeout(700);

    // drawer
    await page.locator("#projects button[aria-haspopup=dialog]").first().click();
    await page.waitForTimeout(700);
    const dialog = page.getByRole("dialog");
    if (!(await dialog.isVisible())) issue(m.name, "project drawer did not open");
    else {
      const ov = await overflowCheck(page);
      if (ov.length) issue(m.name, `drawer overflow: ${ov.join(" | ")}`);
      const pageLink = dialog.getByRole("link", { name: "Project page" });
      if (!(await pageLink.isVisible())) issue(m.name, "drawer: Project page link not visible");
      await page.keyboard.press("Escape");
      await page.waitForTimeout(900);
      if (await dialog.isVisible()) issue(m.name, "drawer did not close on Escape");
      const locked = await page.evaluate(() => document.body.style.overflow);
      if (locked === "hidden") issue(m.name, "page scroll still locked after closing drawer");
    }

    // copy email (chromium only; others block clipboard in headless)
    if (m.engine === chromium) {
      await page.getByRole("button", { name: "Copy Email" }).click();
      await page.waitForTimeout(400);
      if (!(await page.getByText("Email copied").isVisible())) issue(m.name, "copy email toast did not appear");
    }

    // CV download link
    const cv = await page.locator('a[download]').first().getAttribute("href");
    const cvRes = await page.request.get(BASE + cv);
    if (cvRes.status() !== 200 || !(cvRes.headers()["content-type"] || "").includes("pdf")) issue(m.name, `CV link ${cv} -> ${cvRes.status()}`);

    // project page nav
    await page.goto(BASE + "/projects/ez-health", { waitUntil: "load" });
    await page.getByRole("link", { name: /Next/ }).click();
    await page.waitForURL(/\/projects\/(?!ez-health)/, { timeout: 10000 }).catch(() => issue(m.name, "project page Next link did not navigate"));
    await page.getByRole("link", { name: "All projects" }).click();
    await page.waitForURL((u) => u.pathname === "/", { timeout: 10000 }).catch(() => issue(m.name, "All projects link did not go home"));
  } catch (e) {
    const where = (e.stack || "").split("\n").find((l) => l.includes("device-matrix")) || "";
    issue(m.name, "TEST CRASH: " + e.message.split("\n").slice(0, 3).join(" / ") + " @ " + where.trim());
  }

  const uniqueErrors = [...new Set(errors)];
  if (uniqueErrors.length) issue(m.name, `errors: ${uniqueErrors.slice(0, 6).join(" || ")}`);
  console.log(`done: ${m.name}`);
  await browser.close();
}

console.log("\n==== REPORT ====");
console.log(report.length ? report.join("\n") : "No issues found");
