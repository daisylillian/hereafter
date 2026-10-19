// Hereafter checks: quotations against the embedded play text, then a browser smoke test of every view.
// Run: npm run check   (builds dist/hereafter.html from src/, then needs Playwright + Chromium)
// Or on any file: node tools/check.mjs <path>
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }

const SRC = process.argv[2] ? new URL("file://" + (process.argv[2].startsWith("/") ? process.argv[2] : process.cwd() + "/" + process.argv[2])) : new URL("../dist/hereafter.html", import.meta.url);
let html = readFileSync(SRC, "utf8");
const MARK = "/* ================= INIT ================= */";
if (!html.includes(MARK)) throw new Error("INIT marker not found");
html = html.replace(MARK, "window.__t={EV,TR,QB,PLAY,KOQ,S7Q,W8PB};\n" + MARK);
const dir = mkdtempSync(join(tmpdir(), "hereafter-"));
const page_ = join(dir, "test.html");
writeFileSync(page_, "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");

const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0;
const fail = (m) => { failures++; console.log("  ✗ " + m); };

// ---------- 1. quotations ----------
{
  const page = await browser.newPage();
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.goto("file://" + page_);
  const T = await page.evaluate(() => window.__t);
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[’‘`]/g, "'").replace(/\s*\[[^\]]*\]\s*/g, " ").replace(/[^a-z' ]+/g, " ")
    .replace(/'/g, "").replace(/\s+/g, " ").trim();
  const sceneText = {}; let whole = "";
  for (const sc of T.PLAY) {
    const t = norm(sc.r.filter(r => r[0] === "v" || r[0] === "t" || r[0] === "p").map(r => r[1]).join(" "));
    sceneText[sc.id] = t; whole += " " + t;
  }
  const ids = T.PLAY.map(s => s.id);
  // a scene id, or a range such as "1.3–1.4" (an event may span scenes)
  const scText = sc => { const m = /^(\d\.\d)[–-](\d\.\d)$/.exec(sc); if (!m) return sceneText[sc]; const a = ids.indexOf(m[1]), z = ids.indexOf(m[2]); return a >= 0 && z >= a ? ids.slice(a, z + 1).map(i => sceneText[i]).join(" ") : undefined; };
  const items = []; let bankBad = 0;
  T.QB.forEach(q => { const ev = T.EV.find(e => e.id === q.e);
    if (!q.q || !q.q.t) { bankBad++; fail(`Quotation bank ${q.key}: has no quotation text`); }
    else if (!ev) { bankBad++; fail(`Quotation bank ${q.key}: its event ${q.e} is not found`); }
    else items.push(["Quotation bank " + q.key, q.q.t, ev.sc]); });
  for (const y of Object.keys(T.KOQ)) T.KOQ[y].forEach(q => items.push(["Organiser Y" + y + " #" + q.n, q.q, q.sc]));
  T.S7Q.forEach(q => { items.push(["Step by step " + q.id, q.full, q.sc]); items.push(["Step by step " + q.id + " (short)", q.t, q.sc]); });
  for (const k of Object.keys(T.TR)) (T.TR[k] || []).forEach(th => (th.steps || []).forEach(s => { if (s.q && !/^\[/.test(s.q)) items.push(["Trace " + th.id, s.q, null]); }));
  T.W8PB.forEach(p => p.p.filter(x => x[0] === "q").forEach(x => items.push(["Paragraph builder " + p.id, x[1], p.sc])));
  let bad = 0, wrongScene = 0, noScene = 0;
  console.log("Quotations: checking " + items.length);
  for (const [where, q, sc] of items) {
    if (!q) continue;
    // a quotation may skip words with … : check each part
    const parts = String(q).split(/…|\.\.\./).map(norm).filter(p => p.split(" ").length >= 2 || p.length > 6);
    const missing = parts.filter(p => !whole.includes(p));
    if (missing.length) { bad++; fail(`${where}: not in the play text — “${q}”`); continue; }
    if (sc) {
      const st = scText(sc);
      if (st == null) { noScene++; fail(`${where}: tagged with scene ${sc}, which is not in the play — “${q}”`); continue; }
      if (parts.some(p => !st.includes(p)) && !/5\.[89]/.test(sc)) { wrongScene++; fail(`${where}: found in the play, but not in ${sc} — “${q}”`); }
    }
  }
  console.log(`  ${items.length - bad - wrongScene - noScene} fine, ${bad + bankBad} not found, ${wrongScene} in a different scene, ${noScene} with a scene that doesn't exist`);
  await page.close();
}

const ANIM_MIN = 22;   // the baseline: 22 of the 29 scenes animate

// ---------- 2. smoke test: every tab, desktop and phone ----------
for (const [w, h] of [[1280, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.goto("file://" + page_);
  await page.waitForTimeout(400);
  const tabs = await page.$$eval("header .tab[data-view], header [role=tab]", els => [...new Set(els.map(e => e.dataset.view || e.getAttribute("aria-controls") || e.textContent.trim()))]);
  const views = await page.$$eval(".view", els => els.map(e => e.id));
  const ADDR = { timeline: "e" + (await page.evaluate(() => window.__t.EV[0].id)) };   // a view whose address is not its name
  const results = [];
  for (const v of views) {
    const name = v.replace(/^view-/, "");
    const addr = ADDR[name] || name;
    await page.evaluate(n => { location.hash = n; }, addr);
    await page.waitForTimeout(250);
    const r = await page.evaluate(id => {
      const el = document.getElementById(id);
      return { shown: el && !el.hidden, text: el ? el.innerText.length : 0, scroll: document.documentElement.scrollWidth > innerWidth + 1 };
    }, v);
    results.push([name, r]);
    if (!r.shown) fail(`${w}px · ${name}: does not open by its address #${addr}`);
    if (r.shown && r.scroll) fail(`${w}px · ${name}: horizontal scroll`);
  }
  const shown = results.filter(([, r]) => r.shown).map(([n]) => n);
  console.log(`Views at ${w}px: ${shown.length} of ${views.length} opened by URL (${shown.join(", ")})`);
  // every play scene renders, with its vignette
  const scenes = await page.evaluate(() => window.__t.PLAY.map(s => s.id));
  let vig = 0, moving = 0;
  for (const id of scenes) {
    await page.evaluate(id => { location.hash = "read-" + id; }, id);
    await page.waitForTimeout(150);
    const r = await page.evaluate(() => {
      const v = document.querySelector(".view:not([hidden]) .vig-svg");
      if (!v) return { art: false, anim: 0 };
      v.scrollIntoView({ block: "center" });
      return { art: true, anim: v.getAnimations({ subtree: true }).length };
    });
    if (r.art) vig++; if (r.anim) moving++;
    if (!r.art) fail(`${w}px: scene ${id} has no illustration`);
  }
  if (moving < ANIM_MIN) fail(`${w}px: only ${moving} scenes animating, fewer than the baseline of ${ANIM_MIN}`);
  console.log(`  play scenes: ${vig} of ${scenes.length} show their illustration, ${moving} animating`);
  for (const e of [...new Set(errors)]) fail(`${w}px console error: ${e}`);
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
