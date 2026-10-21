// Measure sizes on the built page: for each width, open a view and report the size of the first match of each selector,
// the smallest match (useful for tap targets) and whether the page scrolls sideways.
// Run: node tools/measure.mjs --hash read-1.1 --sel ".rd-sc" [--sel ".other"] [--widths 1280,390,360] [--size xl] [--present]
//      --file <page.html> measures another built page (default dist/hereafter.html). --shot <dir> also saves a screenshot per width.
// --size sets data-size on <html> (m, l, xl) and --present sets data-present, as the Display panel does.
// Needs Playwright + Chromium; set CHROMIUM=/opt/pw-browsers/chromium if needed.
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }

const args = process.argv.slice(2), sels = [];
let hash = "", file = "dist/hereafter.html", widths = [1280, 390], size = null, present = false, shot = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--hash") hash = args[++i];
  else if (a === "--sel") sels.push(args[++i]);
  else if (a === "--file") file = args[++i];
  else if (a === "--widths") widths = args[++i].split(",").map(Number);
  else if (a === "--size") size = args[++i];
  else if (a === "--present") present = true;
  else if (a === "--shot") shot = args[++i];
}
if (!sels.length) { console.error("Give at least one --sel"); process.exit(2); }
const url = pathToFileURL(resolve(file)).href + (hash ? "#" + hash : "");
const browser = await pw.chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 800 } });
  await page.goto(url);
  await page.waitForTimeout(600);
  if (size || present) {
    await page.evaluate(([s, p]) => { const h = document.documentElement; if (s === "m") delete h.dataset.size; else if (s) h.dataset.size = s; if (p) h.setAttribute("data-present", ""); }, [size, present]);
    await page.waitForTimeout(200);
  }
  const out = await page.evaluate((sels) => sels.map((s) => {
    const all = [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length);
    if (!all.length) return s + ": none visible";
    const r = (e) => e.getBoundingClientRect(), f = r(all[0]);
    const min = all.reduce((m, e) => Math.min(m, r(e).width, r(e).height), Infinity);
    const right = Math.max(...all.map((e) => r(e).right));
    return s + ": " + all.length + " visible, first " + f.width.toFixed(1) + "x" + f.height.toFixed(1) + ", smallest side " + min.toFixed(1) + ", rightmost edge " + right.toFixed(0);
  }), sels);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(w + "px: " + (sw > w ? "SIDEWAYS SCROLL (" + sw + "px)" : "no sideways scroll"));
  for (const l of out) console.log("  " + l);
  if (shot) {
    mkdirSync(shot, { recursive: true });
    const el = await page.$(sels[0]);
    if (el) await el.scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(shot, (hash || "page") + "-" + w + ".png") });
  }
  await page.close();
}
await browser.close();
