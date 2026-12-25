// Saved work checks: export, import, merge, undo, blocked storage, entry points. Run: npm run check:savedwork
// (builds dist/hereafter.html first). Needs Playwright + Chromium; set CHROMIUM=/opt/pw-browsers/chromium if needed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
const SRC = process.argv[2] || new URL("../dist/hereafter.html", import.meta.url);
let html = readFileSync(SRC, "utf8");
const MARK = "/* ================= INIT ================= */";
html = html.replace(MARK, "window.__sw={SW_VER,SW_FORMAT,swCollect,swExportText,swParse,swPlan,swRule,swMerge,SWS,PLAY,SCI};\n" + MARK);
const dir = mkdtempSync(join(tmpdir(), "hereafter-sw-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
const URL_ = "file://" + FILE;
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const SEED = {
  "lf-mine": JSON.stringify([{ t: "Fair is foul, and foul is fair", sp: "ALL", ref: "1.1.11", sc: "1.1" }]),
  "lf-myx": JSON.stringify([["2.1", 3, 9, 10200030009]]),
  "lf-seen": "[1,2,3]", "lf-conf": JSON.stringify({ 1: 3, 2: 1 }),
  "lf-1b-m": "Fair and foul are swapped: the world is upside down.",
  "lf-x-8-character:macbeth-essay": "Macbeth is presented as ambitious from the start.",
  "lf7-chk": JSON.stringify({ story: [true, false, true] }),
  "lf8-fixta-a-b": "He kills the king.", "lf-best": "7", "lf3-pairs-best-1": "14",
  "lf-eggs": JSON.stringify(["porter", "seyton"]), "lf-size": "l", "lf3-names": "Ann\nBen",
  "lf9-ribbon": JSON.stringify({ h: "#read-2.1", l: "2.1 · The dagger", y: 300 }),
  "lf9-soon": "Learn the 2.4 omens",
};
async function fresh(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 }, acceptDownloads: true });
  if (opts.init) await ctx.addInitScript(opts.init);
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.goto(URL_ + (opts.hash || "")); await page.waitForTimeout(400);
  return { ctx, page, errors };
}
const snap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^lf[3-9]?-/.test(k) && !/^lf-(sw-|ver$)/.test(k)) o[k] = localStorage.getItem(k); } return o; });
const seed = (page, S) => page.evaluate(S => { for (const [k, v] of Object.entries(S)) localStorage.setItem(k, v); }, S);
const openSW = async page => { await page.click("#t-display"); await page.click('#display-panel [data-sw-open]'); await page.waitForSelector("#dlg-sw[open]"); };
const pasteImport = async (page, text) => { await page.click("#dlg-sw .sw-paste summary"); await page.fill("#sw-in", text); await page.click('[data-sw="check"]'); };
const same = (a, b) => JSON.stringify(Object.keys(a).sort().map(k => [k, a[k]])) === JSON.stringify(Object.keys(b).sort().map(k => [k, b[k]]));

console.log("1. Round trip");
{ const { ctx, page, errors } = await fresh();
  await seed(page, SEED); await page.reload(); await page.waitForTimeout(400);
  const before = await snap(page); const text = await page.evaluate(() => window.__sw.swExportText());
  const doc = JSON.parse(text); ok(doc.app === "hereafter" && doc.format === 1 && doc.ver === 1 && Object.keys(SEED).every(k => doc.data[k] === SEED[k]) && !("lf-sw-undo" in doc.data) && !("lf-ver" in doc.data), "export has marker, format, version and every key (" + doc.count + ")");
  await page.evaluate(() => localStorage.clear()); await page.evaluate(() => { location.hash = "people-banquo"; }); await page.reload(); await page.waitForTimeout(400);
  await openSW(page); await pasteImport(page, text);
  ok(await page.isVisible("#sw-h-prev"), "preview shown");
  ok(/Adding this will change \d+ saved items/.test(await page.textContent("#sw-sum")), "summary: " + await page.textContent("#sw-sum"));
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(900);
  const after = await snap(page); const lost = Object.keys(before).filter(k => before[k] !== after[k]); ok(!lost.length, "every exported key back, unchanged" + (lost.length ? ": " + lost.join(", ") : ""));
  ok(await page.evaluate(() => location.hash) === "#people-banquo", "returned to #people-banquo");
  ok(/Your work is in/.test(await page.textContent("#s7toast")), "toast: " + (await page.textContent("#s7toast")).trim());
  ok(await page.evaluate(() => document.documentElement.dataset.size) === "l", "text size setting applied");
  ok(await page.evaluate(() => !!localStorage.getItem("lf-sw-undo")) && !(await page.evaluate(() => localStorage.getItem("lf-sw-return"))), "undo copy kept, return key cleared");
  // same file twice
  await openSW(page); await pasteImport(page, text);
  ok(/Nothing new/.test(await page.textContent("#sw-sum")) && await page.isDisabled('[data-sw="apply"]'), "same file again: nothing new");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }

console.log("2. Merge with conflicts, then undo");
{ const { ctx, page, errors } = await fresh();
  const DEV = { "lf-best": "9", "lf-bz": "5", "lf-seen": "[2,5]", "lf-mine": JSON.stringify([{ t: "Out, damned spot", sp: "LADY MACBETH", ref: "5.1.33", sc: "5.1" }]), "lf-1b-m": "My own note here.", "lf-size": "s", "lf8-gw-best": "6", "lf8-fours-0": "x", "lf8-fix-a": "2/5", "lf7-chk": JSON.stringify({ story: [false, true, false] }), "lf-only-here-x": "kept" };
  await seed(page, DEV); await page.reload(); await page.waitForTimeout(300);
  const before = await snap(page);
  const FILEDATA = { ...SEED, "lf-bz": "8", "lf8-gw-best": "4", "lf8-fours-0": "2", "lf8-fix-a": "4/5", "foo": "1", "lf-sw-undo": "x", "lf2-a": "1", "lf-n": 5 };
  const text = JSON.stringify({ app: "hereafter", kind: "my-work", format: 1, ver: 1, exportedAt: new Date().toISOString(), from: "https://example.claudeusercontent.com", data: FILEDATA });
  await openSW(page); await pasteImport(page, text);
  const prev = await page.textContent(".sw-prev"); console.log("     " + prev.replace(/\s+/g, " ").slice(0, 600));
  ok(/4 items in the file were left out/.test(prev), "disallowed keys reported");
  ok(await page.$$eval("input[data-swr]", r => r.length) >= 4, "choice radios shown");
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  const A = await snap(page);
  ok(A["lf-best"] === "9" && A["lf-bz"] === "8" && A["lf8-gw-best"] === "4" && A["lf8-fours-0"] === "2" && A["lf8-fix-a"] === "4/5", "best scores: better one kept");
  ok(A["lf-seen"] === "[2,5,1,3]", "sets joined: " + A["lf-seen"]);
  ok(JSON.parse(A["lf-mine"]).length === 2, "saved quotations joined");
  ok(A["lf-1b-m"] === "My own note here." && A["lf-size"] === "s", "differing note and setting: this device's kept by default");
  ok(A["lf7-chk"] === JSON.stringify({ story: [true, true, true] }), "ticks: either");
  ok(A["lf-only-here-x"] === "kept" && !("foo" in A), "only-here kept; foreign key not written");
  // undo
  await openSW(page); await page.click('[data-sw="undo"]'); ok(/Press again/.test(await page.textContent("#sw-m-undo")), "undo asks first");
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="undo"]')]); await page.waitForTimeout(800);
  ok(same(before, await snap(page)), "undo restores exactly"); ok(/Import undone/.test(await page.textContent("#s7toast")), "undo toast");
  // use the file's for notes
  await openSW(page); await pasteImport(page, text); await page.check('input[name="sw-r-notes"][value="file"]');
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  const B = await snap(page); ok(B["lf-1b-m"] === SEED["lf-1b-m"] && B["lf-size"] === "s", "'Use the file’s' for notes only");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }

console.log("3. Refusals");
{ const { ctx, page } = await fresh(); await seed(page, { "lf-best": "3" }); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  const tries = [["{not json", /doesn’t look like/], [JSON.stringify({ app: "hereafter", format: 2, data: { "lf-best": "1" } }), /newer version/], [JSON.stringify({ app: "hereafter", format: 1, ver: 2, data: { "lf-best": "1" } }), /newer version/], [JSON.stringify({ app: "commonplace", format: 1, data: {} }), /another app \(‘commonplace’\)/], [JSON.stringify({ app: "hereafter", format: 1, data: { foo: "1" } }), /no saved work/], ["", /nothing to check/], ["Here it is: " + JSON.stringify({ app: "hereafter", format: 1, data: { "lf-best": "1" } }) + " thanks", null]];
  for (const [t, re] of tries) { if (!(await page.isVisible("#sw-in"))) await page.click("#dlg-sw .sw-paste summary"); await page.fill("#sw-in", t); await page.click('[data-sw="check"]');
    if (re) ok(re.test(await page.textContent("#sw-m-in")) && !(await page.$("#sw-h-prev")), "refused: " + (await page.textContent("#sw-m-in")).slice(0, 60));
    else { ok(!!(await page.$("#sw-h-prev")), "text with words around it is still read"); await page.click('[data-sw="cancel"]'); } }
  await ctx.close(); }

console.log("4. Blocked storage");
{ const { ctx, page, errors } = await fresh({ init: () => { for (const n of ["localStorage", "sessionStorage"]) Object.defineProperty(window, n, { configurable: true, get() { throw new DOMException("denied", "SecurityError"); } }); } });
  ok(await page.isVisible("#sw-warn") && /isn’t being saved/.test(await page.textContent("#sw-warn")), "warning shown");
  const views = await page.$$eval(".view", els => els.map(e => e.id.replace(/^view-/, "")));
  let shown = 0; for (const v of views) { await page.evaluate(n => { location.hash = n; }, v); await page.waitForTimeout(150); if (await page.evaluate(id => !document.getElementById("view-" + id).hidden, v)) shown++; }
  ok(shown >= views.length - 1, "views open: " + shown + " of " + views.length);
  await openSW(page); ok(await page.isVisible(".sw-alert") && !(await page.$('[data-sw="save"]')), "dialogue explains, no save buttons");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }

console.log("5. Storage full during import, and mid-session");
{ const { ctx, page, errors } = await fresh(); await seed(page, { "lf-best": "3", "lf-1b-m": "mine" }); await page.reload(); await page.waitForTimeout(300);
  const before = await snap(page); const text = JSON.stringify({ app: "hereafter", format: 1, ver: 1, data: SEED });
  await openSW(page); await pasteImport(page, text);
  await page.evaluate(() => { const o = Storage.prototype.setItem; let n = 0; Storage.prototype.setItem = function (k, v) { if (k !== "lf-sw-undo" && ++n > 3) throw new DOMException("full", "QuotaExceededError"); return o.call(this, k, v); }; });
  await page.click('[data-sw="apply"]'); await page.waitForTimeout(300);
  ok(/nothing was changed/.test(await page.textContent("#sw-m-in")), "message: " + await page.textContent("#sw-m-in"));
  ok(same(before, await snap(page)) && !(await page.evaluate(() => localStorage.getItem("lf-sw-undo"))), "rolled back, no undo copy left");
  await page.keyboard.press("Escape");
  await page.evaluate(() => { Storage.prototype.setItem = function () { throw new DOMException("full", "QuotaExceededError"); }; });
  await page.click("#t-display"); await page.click('button[data-size="xl"]'); await page.waitForTimeout(100);
  ok(await page.isVisible("#sw-warn") && /running out of room/.test(await page.textContent("#sw-warn")), "warning after a failed save");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }

console.log("6. Saving the file");
{ const { ctx, page } = await fresh(); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click('[data-sw="save"]')]);
  ok(/^hereafter-my-work-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()), "no window.claude: browser download " + dl.suggestedFilename());
  const body = JSON.parse(readFileSync(await dl.path(), "utf8")); ok(Object.keys(SEED).every(k => body.data[k] === SEED[k]), "downloaded file has every key"); await ctx.close(); }
for (const [name, init, expect] of [
  ["claude host saves", () => { window.claude = { use: async n => n === "downloads" ? Object.freeze({ save: async r => { window.__saved = r; return { status: "saved" }; } }) : null }; }, /^Saved\./],
  ["claude host: declined", () => { window.claude = { use: async () => ({ save: async () => { throw { code: "declined", message: "no" }; } }) }; }, /Not saved/],
  ["claude host: unavailable", () => { window.claude = { use: async () => ({ save: async () => { throw { code: "unavailable", message: "no" }; } }) }; }, /shown as text/],
]) { const { ctx, page } = await fresh({ init }); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  await page.click('[data-sw="save"]'); await page.waitForTimeout(400);
  ok(expect.test(await page.textContent("#sw-m-save")), name + ": " + await page.textContent("#sw-m-save"));
  if (name === "claude host saves") ok(await page.evaluate(() => window.__saved && /^hereafter-my-work-/.test(window.__saved.filename) && JSON.parse(window.__saved.data).app === "hereafter"), "save() got the filename and the JSON");
  if (/unavailable/.test(name)) ok(await page.isVisible("#sw-out") && (await page.inputValue("#sw-out")).startsWith("{"), "text box shown with the work");
  await ctx.close(); }
for (const [name, init] of [["use() resolves null", () => { window.claude = { use: async () => null }; }], ["use() never answers", () => { window.claude = { use: () => new Promise(() => {}) }; }]]) {
  const { ctx, page } = await fresh({ init }); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 5000 }), page.click('[data-sw="save"]')]); ok(!!dl, name + ": falls back to a browser download"); await ctx.close(); }
{ const { ctx, page } = await fresh({ init: () => { const c = { writeText: () => Promise.reject(new Error("no")) }; Object.defineProperty(Navigator.prototype, "clipboard", { get: () => c, configurable: true }); document.execCommand = () => false; } });
  await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page); await page.click('[data-sw="copy"]'); await page.waitForTimeout(200);
  const shownText = await page.inputValue("#sw-out"); ok(await page.isVisible("#sw-out") && Object.keys(SEED).every(k => JSON.parse(shownText).data[k] === SEED[k]), "copy blocked: text box with everything");
  await ctx.close(); }
{ const { ctx, page } = await fresh(); await openSW(page); await page.click('[data-sw="save"]'); ok(/nothing saved/.test(await page.textContent("#sw-m-save")), "empty storage: said kindly"); await ctx.close(); }

console.log("7. Keyboard, entry points, #mywork, layout");
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const { ctx, page, errors } = await fresh({ viewport: vp }); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300);
  await page.focus("#t-display"); await page.keyboard.press("Enter"); await page.focus('#display-panel [data-sw-open]'); await page.keyboard.press("Enter"); await page.waitForSelector("#dlg-sw[open]");
  ok(await page.evaluate(() => document.activeElement.id) === "sw-title", vp.width + "px: focus on the title");
  ok(await page.evaluate(() => { const d = document.querySelector("#dlg-sw"); return d.scrollWidth <= d.clientWidth + 1; }), vp.width + "px: no sideways scroll in the dialogue");
  await page.keyboard.press("Escape"); await page.waitForTimeout(100);
  ok(await page.evaluate(() => !document.querySelector("#dlg-sw").open && document.activeElement.id === "t-display"), vp.width + "px: Escape closes, focus back on Display");
  await page.evaluate(() => { location.hash = "home"; }); await page.waitForTimeout(300);
  const b = await page.$(".s9-plate [data-sw-open]"); ok(!!b, vp.width + "px: bookplate button"); await b.click(); await page.click('#dlg-sw [data-close]');
  ok(await page.evaluate(() => document.activeElement.matches(".s9-plate [data-sw-open]")), vp.width + "px: focus back on the bookplate button");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), vp.width + "px: no page sideways scroll");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
{ const { ctx, page } = await fresh({ hash: "#mywork" }); await page.waitForTimeout(300);
  ok(await page.evaluate(() => document.querySelector("#dlg-sw").open && location.hash === "#home"), "#mywork opens My work over the title page"); await ctx.close(); }
{ const { ctx, page } = await fresh(); await page.keyboard.press("?"); await page.waitForSelector("#dlg-help[open]"); await page.fill("#hp-q", "safe"); 
  const hb = await page.$('#dlg-help [data-sw-open]'); ok(!!hb && await hb.isVisible(), "How to use lists it"); await hb.click(); await page.waitForTimeout(100);
  ok(await page.evaluate(() => !document.querySelector("#dlg-help").open && document.querySelector("#dlg-sw").open), "help closes, My work opens"); await ctx.close(); }


// ---- fixes from the review of this feature (each of these fails on the code before the fixes) ----
const rawSnap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const mkDoc = data => JSON.stringify({ app: "hereafter", format: 1, ver: 1, data });
/* a fake quota: setItem throws QuotaExceededError once the characters stored (keys and values) would pass the limit */
const installQuota = (page, cfg) => page.evaluate(cfg => {
  const o = Storage.prototype.setItem, size = () => { let n = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + localStorage.getItem(k).length; } return n; };
  let cap = cfg.cap == null ? null : cfg.cap;
  window.__qcap = c => { cap = c; }; window.__qsize = size;
  Storage.prototype.setItem = function (k, v) { v = String(v);
    if (cfg.capAfterUndo != null && k === "lf-sw-undo" && cap == null) { o.call(this, k, v); cap = size() + cfg.capAfterUndo; return; }
    if (cap != null) { const old = this.getItem(k), after = size() - (old == null ? 0 : k.length + old.length) + k.length + v.length;
      if (after > cap) { if (cfg.tight) cap = size(); throw new DOMException("full", "QuotaExceededError"); } }
    return o.call(this, k, v); };
}, cfg);
const LONG = "long device note ".repeat(200);   /* about 3,400 characters */
const BIGSEEN = JSON.stringify(Array.from({ length: 800 }, (_, i) => i + 2));
const rollbackFile = mkDoc({ "lf-1b-m": "short", "lf-seen": BIGSEEN, "lf3-zz-bs": "x".repeat(2000) });
const PRIOR_UNDO = JSON.stringify({ at: "2026-10-01T10:00:00.000Z", n: 1, before: { "lf-best": "3" } });

console.log("8. Rollback under a real quota keeps work, and says so honestly");
{ const { ctx, page, errors } = await fresh(); await seed(page, { "lf-1b-m": LONG, "lf-seen": "[1]", "lf-best": "3", "lf-sw-undo": PRIOR_UNDO }); await page.reload(); await page.waitForTimeout(300);
  const before = await rawSnap(page); await openSW(page); await pasteImport(page, rollbackFile); await page.check('input[name="sw-r-notes"][value="file"]');
  await installQuota(page, { capAfterUndo: 100 }); await page.click('[data-sw="apply"]'); await page.waitForTimeout(300);
  ok(/nothing was changed/.test(await page.textContent("#sw-m-in")), "clean rollback says so: " + await page.textContent("#sw-m-in"));
  ok(same(before, await rawSnap(page)), "every key back exactly (the long note too), and the last import's safety copy is back");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
{ const { ctx, page } = await fresh(); await seed(page, { "lf-1b-m": LONG, "lf-seen": "[1]" }); await page.reload(); await page.waitForTimeout(300);
  const before = await snap(page); await openSW(page); await pasteImport(page, rollbackFile); await page.check('input[name="sw-r-notes"][value="file"]');
  await installQuota(page, { capAfterUndo: 100, tight: true }); await page.click('[data-sw="apply"]'); await page.waitForTimeout(300);
  const msg = await page.textContent("#sw-m-in");
  ok(/not everything could be put back/.test(msg) && !/nothing was changed/.test(msg), "unclean rollback is honest: " + msg);
  ok(await page.evaluate(() => !!localStorage.getItem("lf-sw-undo")) && await page.isVisible('[data-sw="undo"]'), "safety copy kept, Undo offered");
  ok(!(await page.$(".sw-prev")) && !(await page.$('[data-sw="apply"]:not([disabled])')) && await page.evaluate(() => !window.__sw.SWS.file), "after an unclean rollback the preview is gone, so Add to my work cannot be pressed again");
  ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.sw === "undo"), "focus moves to Undo that import");
  await page.evaluate(() => window.__qcap(null)); if (await page.$('[data-sw="undo"]')) { await page.click('[data-sw="undo"]'); await page.click('[data-sw="undo"]'); } await page.waitForTimeout(800);
  const after = await snap(page); ok(same(before, after), "Undo then puts every key back (the long note is " + (after["lf-1b-m"] || "").length + " characters)"); await ctx.close(); }

console.log("9. Quota error shows the warning even when a small test write fits");
{ const { ctx, page } = await fresh(); await installQuota(page, { cap: null });
  await page.evaluate(() => window.__qcap(window.__qsize() + 300));
  await page.evaluate(() => { const t = document.createElement("textarea"); t.dataset.note = "1b-m"; document.body.append(t); t.value = "word ".repeat(100); t.dispatchEvent(new Event("input", { bubbles: true })); });
  await page.waitForTimeout(150);
  ok(await page.evaluate(() => localStorage.getItem("lf-1b-m") === null), "the long note did not fit");
  ok(await page.isVisible("#sw-warn") && /running out of room/.test(await page.textContent("#sw-warn")), "warning: running out of room"); await ctx.close(); }

console.log("10. Empty strings: a cleared box is not a difference");
{ const { ctx, page } = await fresh(); await seed(page, { "lf-1b-m": "", "lf-1b-i": "My careful imagery note.", "lf-x-8-character:macbeth-ck1": "", "lf-x-8-character:macbeth-ck2": "1" }); await page.reload(); await page.waitForTimeout(300);
  const F = { "lf-1b-m": "The file’s meaning note.", "lf-1b-i": "", "lf-x-8-character:macbeth-ck1": "1", "lf-x-8-character:macbeth-ck2": "" };
  const P = await page.evaluate(F => window.__sw.swPlan(F, {}), F);
  ok(P.writes["lf-1b-m"] === F["lf-1b-m"] && P.cats.notes.new === 1, "device \"\" is like a missing key: the file’s note is new");
  ok(!("lf-1b-i" in P.writes) && !("lf-x-8-character:macbeth-ck2" in P.writes), "file \"\" is never written");
  ok(P.cats.notes.differ.length === 0 && P.cats.ticks.differ.length === 0, "and is not “different”");
  ok(P.writes["lf-x-8-character:macbeth-ck1"] === "1", "tick: device \"\" and file \"1\" is new");
  const P2 = await page.evaluate(F => window.__sw.swPlan(F, { notes: "file", ticks: "file" }), F);
  ok(!("lf-1b-i" in P2.writes) && !("lf-x-8-character:macbeth-ck2" in P2.writes), "not even when the file’s choices are used");
  await openSW(page); await pasteImport(page, mkDoc(F)); ok(!(await page.$("input[data-swr]")), "no choice asked in the preview");
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  const A = await snap(page); ok(A["lf-1b-m"] === F["lf-1b-m"] && A["lf-1b-i"] === "My careful imagery note." && A["lf-x-8-character:macbeth-ck2"] === "1", "after applying: new note in, device notes and ticks kept"); await ctx.close(); }

console.log("11. Files with values of the wrong shape");
{ const { ctx, page, errors } = await fresh();
  const BAD = [["lf-mine", '{"x":1}'], ["lf-mine", '[1,null]'], ["lf-mine", '[{"t":1}]'], ["lf-mine", "garbage"], ["lf-myx", '{"a":1}'], ["lf-myx", '[[1]]'], ["lf-myx", '[["9.9",1,2,3]]'], ["lf-myx", '[["2.1",5,2,3]]'],
    ["lf-seen", '"str"'], ["lf-eggs", "{}"], ["lf-props", "5"], ["lf3-fam", "3"], ["lf-conf", "[1]"], ["lf-kc-9", "[]"], ["lf-kc-10", '{"1":"x"}'], ["lf5-fulfilled", "7"], ["lf5-fulfilled", "{}"], ["lf5-days", '{"a":1}'], ["lf5-days", '["a"]'],
    ["lf4-cxseen", "5"], ["lf4-cxseen", "{}"], ["lf4-cxconf", '"x"'], ["lf4-cxbest", "5"], ["lf6-seen", "{}"], ["lf6-seen", "5"], ["lf7-chk", "5"], ["lf7-chk", '{"story":5}'], ["lf7-chk", '{"story":"abc"}'],
    ["lf5-hs", "5"], ["lf5-hs", "[]"], ["lf6-rs", "5"], ["lf6-rs", "[]"], ["lf9-ko", "3"], ["lf9-ko", '{"a":"x"}'], ["lf9-three", "[1]"], ["lf9-three", '{"1":[9,1,1]}'], ["lf9-three", '{"1":"x"}'], ["lf9-ribbon", "[1]"], ["lf9-ribbon", '{"h":5}'], ["lf3-clf", "[1]"], ["lf3-clf", '{"sc":5}'],
    ["lf8-fix-lady", '<img src=x onerror="window.__xss=1">'], ["lf8-fix-lady", "5"], ["lf8-fix-lady", "6/5"], ["lf8-fix-lady", "3/5 "], ["lf8-fix-lady", '"3/5"']];
  const left = await page.evaluate(BAD => BAD.filter(([k, v]) => { const r = window.__sw.swParse(JSON.stringify({ app: "hereafter", format: 1, data: { [k]: v } })); return !(r.err === "nothing" && r.skipped === 1); }).map(x => x.join("=")), BAD);
  ok(!left.length, "all " + BAD.length + " wrong shapes are left out" + (left.length ? ": " + left.join(", ") : ""));
  const GOOD = { "lf-mine": SEED["lf-mine"], "lf-myx": SEED["lf-myx"], "lf-seen": "[1,\"a\"]", "lf5-days": "[20700,20701]", "lf9-ribbon": SEED["lf9-ribbon"], "lf3-clf": '{"sc":"1.1","ch":"","th":""}', "lf5-hs": '{"a":true}', "lf6-rs": '{}', "lf9-ko": '{"9:x":false}', "lf7-chk": SEED["lf7-chk"], "lf-conf": SEED["lf-conf"], "lf4-cxbest": '{"weave":4}', "lf9-ribbon-x": "x", "lf-mine-empty": "", "lf8-fix-lady": "3/5" };
  const acc = await page.evaluate(GOOD => Object.keys(window.__sw.swParse(JSON.stringify({ app: "hereafter", format: 1, data: GOOD })).F || {}), GOOD);
  ok(["lf-mine", "lf-myx", "lf-seen", "lf5-days", "lf9-ribbon", "lf3-clf", "lf5-hs", "lf6-rs", "lf9-ko", "lf7-chk", "lf-conf", "lf4-cxbest", "lf8-fix-lady"].every(k => acc.includes(k)), "right shapes are kept (" + acc.length + " of " + Object.keys(GOOD).length + ")");
  ok(await page.evaluate(() => { const m = window.__sw.swMerge; return m("set", "[1]", '[2,{"a":1},null,"x"]') === '[1,2,"x"]' && m("days", "[3]", '[1,"z",null]') === "[1,3]" && m("mine", "[]", '[null,{"t":1},{"t":"a","sp":"b","ref":"c","sc":"d"}]') === '[{"t":"a","sp":"b","ref":"c","sc":"d"}]' && m("obj", '{"1":2}', '{"2":"x","3":1,"__proto__":{"p":1}}') === '{"1":2,"3":1}' && m("chk", '{"a":[true]}', '{"a":5,"b":[false]}') === '{"a":[true],"b":[false]}'; }), "merging skips entries of the wrong shape");
  ok(await page.evaluate(() => ['{"story":[null,true]}', '{"story":[null,null,null,true]}', '{"story":[true,false,true]}'].every(v => window.__sw.swParse(JSON.stringify({ app: "hereafter", format: 1, data: { "lf7-chk": v } })).F["lf7-chk"] === v) && !("lf7-chk" in (window.__sw.swParse(JSON.stringify({ app: "hereafter", format: 1, data: { "lf7-chk": '{"story":[null,"x"]}' } })).F || {}))), "Step by step ticks with gaps are kept; junk in them is not");
  ok(await page.evaluate(() => window.__sw.swMerge("chk", '{"story":[true]}', '{"story":[null,true]}') === '{"story":[true,true]}' && window.__sw.swMerge("chk", '{"story":[null,true]}', '{"story":[true]}') === '{"story":[true,true]}'), "ticks with gaps merge as either-ticked");
  // end to end: the good key goes in, the bad ones are reported, and every view still opens
  await openSW(page); await pasteImport(page, mkDoc({ "lf-best": "6", ...Object.fromEntries(BAD.slice(0, 1)), "lf5-days": '{"a":1}', "lf-seen": '"str"', "lf7-chk": '{"story":5}', "lf5-fulfilled": "7", "lf4-cxseen": "{}" }));
  ok(/6 items in the file were left out/.test(await page.textContent(".sw-prev")), "preview reports them as left out");
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  const views = await page.$$eval(".view", els => els.map(e => e.id.replace(/^view-/, ""))); let shown = 0;
  for (const v of views) { await page.evaluate(n => { location.hash = n; }, v); await page.waitForTimeout(120); if (await page.evaluate(id => !document.getElementById("view-" + id).hidden && document.getElementById("view-" + id).textContent.length > 50, v)) shown++; }
  ok(shown >= views.length - 1 && (await snap(page))["lf-best"] === "6", "every view opens (" + shown + " of " + views.length + ") and the good key is in");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }

console.log("11b. Test soon: the pupil's own line");
{ const { ctx, page } = await fresh();
  ok(await page.evaluate(() => window.__sw.swRule("lf9-soon").join()) === "notes,text", "lf9-soon groups under Notes and drafts, as plain text");
  await seed(page, { "lf9-soon": "My own line." }); await page.reload(); await page.waitForTimeout(300);
  await openSW(page); await pasteImport(page, mkDoc({ "lf9-soon": "The file has another line." }));
  const prev = await page.textContent(".sw-prev"); ok(/Notes and drafts/.test(prev) && /Test soon/.test(prev) && !/lf9-soon/.test(prev), "labelled as the Test soon note, not by its key");
  await page.check('input[name="sw-r-notes"][value="file"]'); await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok((await snap(page))["lf9-soon"] === "The file has another line.", "'Use the file’s' brings the file's line in");
  await ctx.close(); }

console.log("11c. First reading: its two keys");
{ const { ctx, page } = await fresh();
  ok(await page.evaluate(() => window.__sw.swRule("lf9-first").join() + " " + window.__sw.swRule("lf9-reach").join()) === "settings,text ticks,hi", "lf9-first is a setting; lf9-reach keeps the furthest scene (ticks, hi)");
  await seed(page, { "lf9-first": "1", "lf9-reach": "2.2" }); await page.reload(); await page.waitForTimeout(300);
  const ex = await page.evaluate(() => JSON.parse(window.__sw.swExportText()).data || {});
  ok(ex["lf9-first"] === "1" && ex["lf9-reach"] === "2.2", "both keys are exported: " + JSON.stringify({ first: ex["lf9-first"], reach: ex["lf9-reach"] }));
  ok(await page.evaluate(() => window.__sw.swMerge("hi", "2.2", "4.1") === "4.1" && window.__sw.swMerge("hi", "4.1", "2.2") === "4.1"), "merging 2.2 with 4.1 keeps 4.1, whichever side holds it");
  await openSW(page); await pasteImport(page, mkDoc({ "lf9-reach": "4.1", "lf9-first": "1" }));
  const prev = await page.textContent(".sw-prev"); ok(/Ticks and progress1 joined together/.test(prev) && /Settings and bookmarks1 already here/.test(prev) && !/lf9-/.test(prev), "the reach is joined (Ticks and progress) and the setting is already here (Settings), neither by its key: " + prev.replace(/\s+/g, " ").slice(0, 120));
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok((await snap(page))["lf9-reach"] === "4.1", "after the import the reach is the further scene, 4.1");
  await ctx.close(); }
{ const { ctx, page } = await fresh({ hash: "#read-2.3" }); await seed(page, { "lf9-first": "1", "lf9-reach": "9.9", "lf-read": "2.3" }); await page.reload(); await page.waitForTimeout(500);
  ok((await page.evaluate(() => document.querySelector(".rd-turn .red")?.innerText.trim())) === "Next: 2.4 →", "a bad reach (9.9) falls back to the last scene read (2.3)"); await ctx.close(); }

console.log("11c2. Three for today: its one key");
{ const { ctx, page } = await fresh();
  ok(await page.evaluate(() => window.__sw.swRule("lf9-three").join()) === "ticks,three", "lf9-three counts as progress, with its own way of joining");
  const M = (h, f) => page.evaluate(([h, f]) => JSON.parse(window.__sw.swMerge("three", JSON.stringify(h), JSON.stringify(f))), [h, f]);
  let m = await M({ 1: [3, 370, 360], 2: [1, 300, 299] }, { 1: [0, 366, 365], 2: [4, 200, 190], 5: [2, 361, 358] });
  ok(JSON.stringify(m) === JSON.stringify({ 1: [0, 366, 365], 2: [1, 300, 299], 5: [2, 361, 358] }), "the more recent answer wins, line by line, and new lines are added: " + JSON.stringify(m));
  m = await M({ 1: [1, 370, 360] }, { 1: [2, 363, 360] }); ok(m[1][0] === 2, "answered on the same day in both places: the taller plant is kept");
  m = await M({ 1: [1, 370, 360] }, { 1: "x", 2: [9, 1, 1], 3: [1, 2], 4: [1, 2.5, 3] }); ok(JSON.stringify(m) === JSON.stringify({ 1: [1, 370, 360] }), "entries of the wrong shape are left out");
  if (await page.$("#hs-three")) {   // the page part is on the test link only until it goes live; the rules above are always checked
  await seed(page, { "lf9-three": JSON.stringify({ 1: [2, 1, 1], 999: [1, 1, 1], 2: [7, 1, 1] }) }); await page.reload(); await page.waitForTimeout(400);
  ok((await page.getAttribute("#hs-three .th-bed", "aria-label")) === "Your seed bed: 1 seedling", "a saved line that no longer exists, or a stage out of range, is passed over without an error");
  await openSW(page); await pasteImport(page, mkDoc({ "lf9-three": JSON.stringify({ 1: [3, 50, 40], 3: [0, 41, 40] }) }));
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok((await page.getAttribute("#hs-three .th-bed", "aria-label")) === "Your seed bed: 1 seed, 1 sapling", "after an import both devices' plants are in one bed");
  }
  await ctx.close(); }

console.log("11d. Content notes: its one key");
{ const { ctx, page } = await fresh();
  ok(await page.evaluate(() => window.__sw.swRule("lf9-cn").join()) === "settings,text", "lf9-cn is a setting, plain text (Settings and bookmarks)");
  await seed(page, { "lf9-cn": "1" }); await page.reload(); await page.waitForTimeout(300);
  const ex = await page.evaluate(() => JSON.parse(window.__sw.swExportText()).data || {});
  ok(ex["lf9-cn"] === "1", "it is exported: " + JSON.stringify(ex["lf9-cn"]));
  await openSW(page); await pasteImport(page, mkDoc({ "lf9-cn": "0" }));
  const prev = await page.textContent(".sw-prev"); ok(/Settings and bookmarks/.test(prev) && /Content notes before scenes/.test(prev) && !/lf9-cn/.test(prev), "labelled as Content notes before scenes, not by its key: " + prev.replace(/\s+/g, " ").slice(0, 140));
  await page.check('input[name="sw-r-settings"][value="file"]'); await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok((await snap(page))["lf9-cn"] === "0", "'Use the file’s' brings 0 in");
  await ctx.close(); }

console.log("12. Explosion ids with underscores");
{ const { ctx, page } = await fresh(); const ids = ["x3_5", "x3_6", "x4_2", "x5_4", "x5_6", "x5_7"];
  const rules = await page.evaluate(ids => ids.flatMap(id => ["m", "i", "f", "a", "l", "solo"].map(l => window.__sw.swRule("lf-" + id + "-" + l).join())), ids);
  ok(rules.every(r => r === "notes,text"), "all " + rules.length + " lens-note keys group under Notes and drafts");
  await seed(page, { "lf-x3_5-m": "My own meaning note on this one." }); await page.reload(); await page.waitForTimeout(300);
  await openSW(page); await pasteImport(page, mkDoc({ "lf-x3_5-m": "The file has a different and longer meaning note." }));
  const prev = await page.textContent(".sw-prev"); ok(/Notes and drafts/.test(prev) && /Explosion notes · .* · Meaning/.test(prev) && !/lf-x3_5-m/.test(prev), "labelled as an explosion note, not by its key"); await ctx.close(); }

console.log("13. Pupil extracts over the page’s cap of 30");
{ const { ctx, page } = await fresh();
  const mk = (from, n) => page.evaluate(([from, n]) => { const { PLAY, SCI } = window.__sw, si = PLAY.findIndex(s => s.r.length > 70), id = PLAY[si].id; return JSON.stringify(Array.from({ length: n }, (_, i) => [id, from + i, from + i + 1, 1e10 + si * 1e8 + (from + i) * 1e4 + from + i + 1])); }, [from, n]);
  const dev = await mk(0, 20), more = await mk(20, 20), few = await mk(20, 8);
  await seed(page, { "lf-myx": dev }); await page.reload(); await page.waitForTimeout(300);
  const P = await page.evaluate(F => window.__sw.swPlan(F, {}), { "lf-myx": more });
  ok(P.cats.quotes.differ.includes("lf-myx") && !("lf-myx" in P.writes), "20 + 20 would pass 30: the pupil is asked, nothing is merged");
  const P2 = await page.evaluate(F => window.__sw.swPlan(F, {}), { "lf-myx": few });
  ok(!P2.cats.quotes.differ.length && JSON.parse(P2.writes["lf-myx"]).length === 28, "20 + 8 still joins (28)");
  const P3 = await page.evaluate(F => window.__sw.swPlan(F, { quotes: "file" }), { "lf-myx": more });
  ok(P3.writes["lf-myx"] === more, "choosing the file’s uses it as it is"); await ctx.close(); }

console.log("14. One click, one file");
{ const { ctx, page } = await fresh({ init: () => { window.__dlClicks = 0; const c = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { if (this.download) window.__dlClicks++; return c.apply(this, arguments); }; } });
  await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  await page.evaluate(() => { const b = document.querySelector('[data-sw="save"]'); b.click(); b.click(); }); await page.waitForTimeout(300);
  ok(await page.evaluate(() => window.__dlClicks) === 1, "a double click starts one download (" + await page.evaluate(() => window.__dlClicks) + ")");
  await page.waitForTimeout(1600); await page.click('[data-sw="save"]'); await page.waitForTimeout(300);
  ok(await page.evaluate(() => window.__dlClicks) === 2, "and a later click still works (" + await page.evaluate(() => window.__dlClicks) + ")"); await ctx.close(); }

console.log("15. The claude.ai frame fallback is never silent");
for (const [name, init] of [["use() resolves null", () => { window.claude = { use: async () => null }; }], ["use() never answers", () => { window.claude = { use: () => new Promise(() => {}) }; }]]) {
  const { ctx, page } = await fresh({ init }); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 5000 }), page.click('[data-sw="save"]')]); await page.waitForTimeout(200);
  ok(!!dl && await page.isVisible("#sw-out") && (await page.inputValue("#sw-out")).startsWith("{") && /If no file appeared, select all the text below and copy it/.test(await page.textContent("#sw-m-save")), name + ": download and the text to copy"); await ctx.close(); }
{ const { ctx, page } = await fresh({ init: () => { let open = false; window.claude = { use: async () => ({ save: () => open ? Promise.reject({ code: "rate_limited", message: "x" }) : (open = true, new Promise(() => {})) }) }; } }); await seed(page, SEED); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  await page.click('[data-sw="save"]'); await page.waitForTimeout(1000); ok(/Getting your file ready/.test(await page.textContent("#sw-m-save")), "while waiting: getting ready");
  await page.waitForTimeout(8000); ok(/Still waiting\. If no save box appeared, you can use Copy as text/.test(await page.textContent("#sw-m-save")), "after 8 seconds: " + await page.textContent("#sw-m-save"));
  await page.click('[data-sw="save"]'); await page.waitForTimeout(500); const rl = await page.textContent("#sw-m-save"); ok(/A save box is already open\. Finish with that one first, then try again\. If you can’t see one, use Copy as text\./.test(rl), "after “Still waiting”, Save can be pressed again; a busy host (rate_limited) shows a way out: " + rl); await ctx.close(); }

console.log("16. Counts agree, the safety copy is flagged, pasted text hint, tap targets");
{ const { ctx, page } = await fresh(); await seed(page, { "lf-seen": "[2,5]", "lf-best": "2" }); await page.reload(); await page.waitForTimeout(300);
  await openSW(page); await pasteImport(page, JSON.stringify({ app: "hereafter", format: 1, ver: 1, data: { ...SEED, "lf-seen": "[1,2,3]" } }));
  const grp = (await page.$$eval(".sw-ct", e => e.map(x => x.textContent))).join(" "), sum = await page.textContent("#sw-sum");
  const groups = [...grp.matchAll(/(\d+) (?:new|joined together)/g)].reduce((a, m) => a + +m[1], 0), said = +(sum.match(/change (\d+) saved/) || [])[1];
  ok(groups === said && groups > 0, "summary (" + said + ") matches the group lines (" + groups + ")"); ok(!/replaces the safety copy/.test(sum), "no earlier safety copy: no warning");
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok(+((await page.textContent("#s7toast")).match(/(\d+) items? added/) || [])[1] === said, "toast says the same number (" + said + ")");
  await openSW(page); await pasteImport(page, mkDoc({ "lf-bz": "9" })); ok(/replaces the safety copy from your last import/.test(await page.textContent("#sw-sum")), "second import: summary says it replaces the safety copy");
  await page.click('[data-sw="cancel"]'); await page.click("#dlg-sw .sw-paste summary"); await page.fill("#sw-in", "{not json"); await page.click('[data-sw="check"]');
  ok(/choose the saved file instead/.test(await page.textContent("#sw-m-in")), "pasted text that fails: " + await page.textContent("#sw-m-in")); await ctx.close(); }
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const { ctx, page } = await fresh({ viewport: vp }); await seed(page, { "lf-1b-m": "mine", "lf-1b-i": "mine too", "lf-size": "s" }); await page.reload(); await page.waitForTimeout(300); await openSW(page);
  await pasteImport(page, mkDoc({ "lf-1b-m": "file", "lf-1b-i": "file too", "lf-best": "1", "lf-size": "xl" }));
  await page.evaluate(() => { const d = document.querySelector("#dlg-sw .sw-diff"); if (d) d.open = true; });
  const hs = await page.$$eval("#dlg-sw .sw-row .small-btn, #dlg-sw .sw-diff summary", els => els.map(e => e.getBoundingClientRect().height));
  await page.click('[data-sw="cancel"]'); hs.push(...await page.$$eval("#dlg-sw .sw-paste summary", els => els.map(e => e.getBoundingClientRect().height)));
  ok(hs.length >= 4 && hs.every(h => h >= 35.9), vp.width + "px: “for everything”, “See what’s different”, “Paste text instead” are at least 36px (" + hs.map(h => Math.round(h)).join(", ") + ")"); await ctx.close(); }
console.log("17. Review fixes: gaps in Step by step ticks, Undo under a tight quota, summary count");
{ const a = await fresh({ hash: "#steps" }); const page = a.page; await page.waitForTimeout(500);
  for (let n = 0; n < 6 && !(await page.$("[data-s7chk]")); n++) { let done = false; for (const b of await page.$$(".s7stone button, .s7go1 [data-s7go]")) { if (await b.isVisible()) { await b.click(); done = true; break; } } if (!done) break; await page.waitForTimeout(300); }
  const jobs = await page.$$(".oj-bar [data-oj]"); if (jobs.length) await jobs[jobs.length - 1].click();   // "Check yourself" is the last job
  let clicked = null; for (const b of await page.$$("[data-s7chk]")) { const v = await b.getAttribute("data-s7chk"); if (/:1$/.test(v) && await b.isVisible()) { await b.click(); clicked = v; break; } }
  const raw = await page.evaluate(() => localStorage.getItem("lf7-chk")); ok(!!clicked && /^\{"[a-z]+":\[null,true\]\}$/.test(raw || ""), "the real second box leaves a gap: " + raw);
  const text = await page.evaluate(() => window.__sw.swExportText()); ok(JSON.parse(text).data["lf7-chk"] === raw, "the export keeps that tick");
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(400);
  await openSW(page); await pasteImport(page, text); await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  ok((await snap(page))["lf7-chk"] === raw, "imported on a cleared device, the tick is back: " + (await snap(page))["lf7-chk"]); await a.ctx.close(); }
{ const { ctx, page } = await fresh(); await seed(page, { "lf-1b-m": LONG, "lf-seen": "[1]" }); await page.reload(); await page.waitForTimeout(300);
  const before = await snap(page); await openSW(page); await pasteImport(page, rollbackFile); await page.check('input[name="sw-r-notes"][value="file"]');
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  await installQuota(page, {}); await page.evaluate(() => window.__qcap(window.__qsize() + 200));
  await openSW(page); await page.click('[data-sw="undo"]'); await Promise.all([page.waitForEvent("load", { timeout: 5000 }).catch(() => null), page.click('[data-sw="undo"]')]); await page.waitForTimeout(800);
  ok(same(before, await snap(page)), "Undo succeeds with storage nearly full (a key that shrinks goes back before one that grows)"); await ctx.close(); }
{ const { ctx, page } = await fresh(); await seed(page, { "lf-1b-m": LONG, "lf-seen": "[1]" }); await page.reload(); await page.waitForTimeout(300);
  const before = await snap(page); await openSW(page); await pasteImport(page, mkDoc({ "lf-1a-m": "y".repeat(4000), "lf-1b-m": "short" })); await page.check('input[name="sw-r-notes"][value="file"]');
  await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(800);
  await installQuota(page, {}); await page.evaluate(() => window.__qcap(window.__qsize() + 200));
  await openSW(page); await page.click('[data-sw="undo"]'); await Promise.all([page.waitForEvent("load", { timeout: 5000 }).catch(() => null), page.click('[data-sw="undo"]')]); await page.waitForTimeout(800);
  ok(same(before, await snap(page)), "Undo succeeds when the key that grows comes first in the file and storage is tight"); await ctx.close(); }
{ const { ctx, page } = await fresh(); await seed(page, { "lf-1b-m": LONG, "lf-seen": "[1]" }); await page.reload(); await page.waitForTimeout(300);
  await openSW(page); await pasteImport(page, rollbackFile); await page.check('input[name="sw-r-notes"][value="file"]');
  await installQuota(page, { capAfterUndo: 100, tight: true }); await page.click('[data-sw="apply"]'); await page.waitForTimeout(300);
  const f = await page.evaluate(() => ({ d: document.activeElement.getAttribute("aria-describedby"), t: document.activeElement.textContent, u: document.querySelector("#sw-h-undo").parentElement.querySelector("p").textContent }));
  ok(f.d === "sw-m-in" && /Undo/.test(f.t), "after an unclean rollback the focused Undo button is described by the message (" + f.d + ")");
  ok(/An import did not finish/.test(f.u) && !/item/.test(f.u), "and the Undo section says the import did not finish, with no count: " + f.u); await ctx.close(); }
{ const { ctx, page } = await fresh(); await seed(page, { "lf-conf": "oops" }); await page.reload(); await page.waitForTimeout(300);
  const n = await page.evaluate(() => { const r = window.__sw.swParse(JSON.stringify({ app: "hereafter", format: 1, data: { "lf-conf": '{"1":3,"2":1,"3":2}' } })); return window.__sw.swPlan(r.F, { ticks: "file" }).things; });
  ok(n === 1, "a different key taken from the file counts as 1 thing (" + n + ")"); await ctx.close(); }
console.log("18. Find and fix scores never become page code");
{ const { ctx, page, errors } = await fresh({ hash: "#workshop-fix" });
  await seed(page, { "lf8-fix-lady": '<img src=x onerror="window.__xss=1">', "lf8-fix-witch": "2/6" }); await page.reload(); await page.waitForTimeout(500);
  const r = await page.evaluate(() => ({ xss: !!window.__xss, imgs: document.querySelectorAll(".w8chips img").length, witch: [...document.querySelectorAll(".w8chips [data-w8fxi]")].map(b => (b.querySelector(".w8tick") || {}).textContent || "") }));
  ok(!r.xss && r.imgs === 0, "a doctored score is not run as page code");
  ok(r.witch[1] === "2/6" && r.witch[0] === "", "a good score shows (" + r.witch.join("|") + ") and a bad one shows no tick");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
console.log("18b. Find and fix does not reward flagging every sentence");
{ const { ctx, page, errors } = await fresh({ hash: "#workshop-fix" });
  const flagAll = async ids => { for (const id of ids) { await page.click('[data-w8s="' + id + '"]'); await page.click('.w8pick [data-w8ft]:not([data-w8ft=""])'); } };
  const ids = await page.$$eval("[data-w8s]", els => els.map(e => e.dataset.w8s));
  await flagAll(ids); await page.click('[data-w8fx="check"]'); await page.waitForTimeout(200);
  const c = await page.evaluate(() => ({ found: document.querySelectorAll(".w8s.found").length, wrong: document.querySelectorAll(".w8s.wrongflag").length, missed: document.querySelectorAll(".w8s.missed").length, fb: document.querySelector(".w8fb").textContent, got: localStorage.getItem("lf8-fix-lady"), ids: [...document.querySelectorAll(".w8s.found")].map(e => e.dataset.w8s) }));
  const n = c.found + c.missed;
  ok(c.wrong > 0 && c.got === Math.max(0, c.found - c.wrong) + "/" + n && c.got !== n + "/" + n, "flagging every sentence saves " + c.got + " (found " + c.found + ", fine ones flagged " + c.wrong + "), not " + n + "/" + n);
  ok(/your score .* out of/.test(c.fb), "the feedback says how the score was worked out");
  await page.click('[data-w8fx="again"]'); await flagAll(c.ids); await page.click('[data-w8fx="check"]'); await page.waitForTimeout(200);
  const g = await page.evaluate(() => ({ got: localStorage.getItem("lf8-fix-lady"), fb: document.querySelector(".w8fb").textContent }));
  ok(g.got === n + "/" + n && !/your score/.test(g.fb), "a clean run replaces the best (" + g.got + ")");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
console.log("18c. Show all the mistakes never earns or changes a score");
{ const { ctx, page, errors } = await fresh({ hash: "#workshop-fix" });
  const flag = async id => { await page.click('[data-w8s="' + id + '"]'); await page.click('.w8pick [data-w8ft]:not([data-w8ft=""])'); };
  await page.click('[data-w8fx="show"]'); await page.waitForTimeout(200);
  ok(!/your score/.test(await page.textContent(".w8fb")) && (await page.evaluate(() => localStorage.getItem("lf8-fix-lady"))) === null, "Show on its own saves nothing and gives no score");
  await page.click('[data-w8fx="again"]'); await flag("0-0"); await flag("0-1"); await page.click('[data-w8fx="check"]'); await page.waitForTimeout(200);
  const best = await page.evaluate(() => localStorage.getItem("lf8-fix-lady"));
  ok(/your score/.test(await page.textContent(".w8fb")) && best === "0/5", "Check with a fine sentence flagged shows the score and saves it (" + best + ")");
  await page.click('[data-w8fx="show"]'); await page.waitForTimeout(200);
  ok(!/your score/.test(await page.textContent(".w8fb")) && (await page.evaluate(() => localStorage.getItem("lf8-fix-lady"))) === best, "Check then Show drops the score line and leaves the best alone");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
console.log("19. My quotations at 200");
{ const mk = (n, from = 0) => JSON.stringify(Array.from({ length: n }, (_, i) => ({ t: "Line " + (from + i), sp: "X", ref: "1.1", sc: "1.1" })));
  const saveLine = async page => { await page.click("#rd-text .rl .rt"); await page.waitForSelector('#rd-bar:not([hidden]) [data-rb="save"]'); await page.click('#rd-bar [data-rb="save"]'); await page.waitForTimeout(200); };
  const mineLen = page => page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine") || "[]").length);
  { // the import
    const { ctx, page, errors } = await fresh(); await seed(page, { "lf-mine": mk(195) }); await page.reload(); await page.waitForTimeout(300);
    const doc = mkDoc({ "lf-mine": mk(10, 1000) });
    const P = await page.evaluate(doc => { const r = window.__sw.swParse(doc); const p = window.__sw.swPlan(r.F, {}); return { over: p.over, w: JSON.parse(p.writes["lf-mine"]).map(x => x.t) }; }, doc);
    ok(P.over === 5 && P.w.length === 200 && P.w[0] === "Line 0" && P.w[194] === "Line 194" && P.w[195] === "Line 1000", "a file with 10 new on a device of 195: 5 left out, the device’s 195 first, 200 written (" + P.over + ", " + P.w.length + ")");
    await openSW(page); await pasteImport(page, doc);
    ok(/5 saved quotations in the file won’t be added/.test(await page.textContent(".sw-prev")), "the preview says 5 won’t be added");
    await page.click('[data-sw="cancel"]'); await page.evaluate(() => localStorage.setItem("lf-mine", JSON.stringify(Array.from({ length: 200 }, (_, i) => ({ t: "Line " + i, sp: "X", ref: "1.1", sc: "1.1" }))))); await page.reload(); await page.waitForTimeout(300);
    await openSW(page); await pasteImport(page, doc);
    ok(/Nothing will be added: My quotations is full\./.test(await page.textContent("#sw-sum")), "with 200 already here the summary says Nothing will be added: My quotations is full");
    await page.click('[data-sw="cancel"]'); await page.evaluate(() => localStorage.setItem("lf-mine", JSON.stringify(Array.from({ length: 195 }, (_, i) => ({ t: "Line " + i, sp: "X", ref: "1.1", sc: "1.1" }))))); await page.reload(); await page.waitForTimeout(300);
    await openSW(page); await pasteImport(page, doc);
    await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(1500);
    ok(/5 saved quotations from the file didn’t fit/.test(await page.textContent("#s7toast")) && await mineLen(page) === 200, "after the reload the note says 5 didn’t fit, and 200 are kept");
    ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
  { // an empty device and a file of 205
    const { ctx, page } = await fresh();
    const P = await page.evaluate(doc => { const r = window.__sw.swParse(doc); const p = window.__sw.swPlan(r.F, {}); return { over: p.over, n: JSON.parse(p.writes["lf-mine"]).length }; }, mkDoc({ "lf-mine": mk(205) }));
    ok(P.over === 5 && P.n === 200, "an empty device and a file of 205: 5 left out, 200 written (" + P.over + ", " + P.n + ")"); await ctx.close(); }
  { // the same words in the same scene are one quotation, whatever the reference says
    const { ctx, page } = await fresh();
    const dev = JSON.stringify([{ t: "Stars, hide your fires", sp: "MACBETH", ref: "1.4", sc: "1.4" }]);
    const file = JSON.stringify([{ t: "Stars, hide your fires", sp: "MACBETH", ref: "1.4.50", sc: "1.4" }, { t: "Stars, hide your fires", sp: "MACBETH", ref: "5.5", sc: "5.5" }]);
    const R = await page.evaluate(([dev, file, doc]) => { const S = window.__sw, m = JSON.parse(S.swMerge("mine", dev, file)); const r = S.swParse(doc), p = S.swPlan(r.F, {}); return { n: m.length, scs: m.map(x => x.sc), joined: p.cats[S.swRule("lf-mine")[0]].joined }; }, [dev, file, mkDoc({ "lf-mine": file })]);
    ok(R.n === 2 && R.scs.join() === "1.4,5.5", "the same words and scene with a different reference are not added again: 2 kept, not 3 (" + R.n + ")");
    await seed(page, { "lf-mine": dev }); await page.reload(); await page.waitForTimeout(300);
    const R2 = await page.evaluate(doc => { const S = window.__sw, p = S.swPlan(S.swParse(doc).F, {}); return p.cats[S.swRule("lf-mine")[0]].joined; }, mkDoc({ "lf-mine": file }));
    ok(R2 === 1, "the plan counts 1 quotation joined (" + R2 + ")");
    await ctx.close(); }
  { // an empty device: a file that holds one quotation twice writes it once
    const { ctx, page } = await fresh();
    const file = JSON.stringify([{ t: "Out, damned spot", sp: "LADY MACBETH", ref: "5.1.33", sc: "5.1" }, { t: "Out, damned spot", sp: "LADY MACBETH", ref: "5.1", sc: "5.1" }]);
    const n = await page.evaluate(doc => { const S = window.__sw, p = S.swPlan(S.swParse(doc).F, {}); return JSON.parse(p.writes["lf-mine"]).length; }, mkDoc({ "lf-mine": file }));
    ok(n === 1, "an empty device and a file with the same quotation twice in one scene: 1 written (" + n + ")"); await ctx.close(); }
  { // near the limit
    const { ctx, page } = await fresh(); await seed(page, { "lf-mine": mk(179) }); await page.goto(URL_ + "#read-1.4"); await page.reload(); await page.waitForSelector("#rd-text .rl");
    await saveLine(page);
    ok((await page.textContent('#rd-bar [data-rb="save"]')).trim() === "Saved" && await mineLen(page) === 180, "the 180th save works and reads Saved");
    ok(/180 of 200/.test(await page.textContent("#s7toast")) && !!(await page.$("#s7toast [data-sw-open]")), "and a note says 180 of 200, with Export a copy"); await ctx.close(); }
  { // full
    const { ctx, page } = await fresh(); await seed(page, { "lf-mine": mk(200) }); await page.goto(URL_ + "#read-1.4"); await page.reload(); await page.waitForSelector("#rd-text .rl");
    await saveLine(page);
    const m = await page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine")));
    ok((await page.textContent('#rd-bar [data-rb="save"]')).trim() === "Not saved: list full" && m.length === 200 && m[199].t === "Line 199", "at 200 the save is refused and the oldest is kept");
    ok(/is full/.test(await page.textContent("#s7toast")), "and the note says the list is full");
    await page.click("#s7toast [data-sw-open]"); await page.waitForSelector("#dlg-sw[open]", { timeout: 3000 }).catch(() => null);
    ok(await page.evaluate(() => document.getElementById("dlg-sw").open), "Export a copy in the note opens Save or move my work"); await ctx.close(); }
  { // the My quotations page, and the bank
    const { ctx, page } = await fresh({ hash: "#quotes" }); await seed(page, { "lf-mine": mk(200) }); await page.reload(); await page.waitForSelector("[data-sv5]");
    await page.click("[data-sv5]"); await page.waitForTimeout(200);
    const q = await page.evaluate(() => ({ p: document.querySelector("[data-sv5]").getAttribute("aria-pressed"), n: JSON.parse(localStorage.getItem("lf-mine")).length }));
    ok(q.p === "false" && q.n === 200, "the quotation bank cannot add a 201st (" + q.p + ", " + q.n + ")");
    await page.click('[data-qv="mine"]'); await page.waitForSelector(".mine5-cap");
    ok(/full/.test(await page.textContent(".mine5-cap")) && !!(await page.$(".mine5-cap [data-sw-open]")), "My quotations says it is full, with Export a copy");
    await page.click("[data-mine-del]"); await page.waitForTimeout(200);
    ok(/199 of 200/.test(await page.textContent(".mine5-cap")), "after one Remove it says 199 of 200"); await ctx.close(); }
}
console.log("20. A Save that fails says so");
{ const { ctx, page, errors } = await fresh({ hash: "#read-1.4" }); await page.waitForSelector("#rd-text .rl");
  await installQuota(page, {}); await page.evaluate(() => window.__qcap(window.__qsize()));
  // (a) the whole-line bar
  await page.click("#rd-text .rl .rt"); await page.waitForSelector("#rd-bar:not([hidden]) [data-rb=\"save\"]");
  await page.click('#rd-bar [data-rb="save"]'); await page.waitForTimeout(150);
  ok((await page.textContent('#rd-bar [data-rb="save"]')).trim() === "Couldn’t save" && (await page.evaluate(() => localStorage.getItem("lf-mine"))) === null, "the reader’s bar says Couldn’t save, and nothing was kept");
  ok(await page.isVisible("#sw-warn"), "and the storage warning shows");
  // (b) the selection toolbar
  await page.evaluate(() => { const r0 = document.querySelector("#rd-bar [data-rb=\"clear\"]"); if (r0) r0.click(); });
  const sel = await page.evaluate(phrase => {
    const rt = [...document.querySelectorAll("#rd-text .rl .rt")].find(x => x.textContent.includes(phrase)); if (!rt) return false;
    rt.scrollIntoView({ block: "center", behavior: "instant" });
    const tw = document.createTreeWalker(rt, NodeFilter.SHOW_TEXT), nodes = []; let n, full = "";
    while ((n = tw.nextNode())) { nodes.push([n, full.length]); full += n.nodeValue; }
    const i = full.indexOf(phrase), j = i + phrase.length, find = (o, end) => nodes.find(([nd, st]) => end ? o > st && o <= st + nd.nodeValue.length : o >= st && o < st + nd.nodeValue.length);
    const a = find(i, false), b = find(j, true), r = document.createRange(); r.setStart(a[0], i - a[1]); r.setEnd(b[0], j - b[1]);
    const g = getSelection(); g.removeAllRanges(); g.addRange(r); return true;
  }, "Stars, hide your fires");
  await page.waitForSelector('#rd-pick:not([hidden]) [data-rdp="save"]', { timeout: 3000 }).catch(() => null);
  ok(sel && !!(await page.$('#rd-pick [data-rdp="save"]')), "the selection toolbar shows for “Stars, hide your fires”");
  await page.click('#rd-pick [data-rdp="save"]'); await page.waitForTimeout(150);
  ok((await page.textContent('#rd-pick [data-rdp="save"]')).trim() === "Couldn’t save" && (await page.evaluate(() => localStorage.getItem("lf-mine"))) === null, "the selection toolbar says Couldn’t save, and nothing was kept");
  ok(/isn’t in My quotations/.test(await page.textContent("#s7toast")), "a note says it is not in My quotations");
  ok(!errors.length, "no console errors " + errors.join("; ")); await ctx.close(); }
{ const { ctx, page } = await fresh({ hash: "#quotes" }); await page.waitForSelector("[data-sv5]");
  await installQuota(page, {}); await page.evaluate(() => window.__qcap(window.__qsize()));
  await page.click("[data-sv5]"); await page.waitForTimeout(150);
  const q = await page.evaluate(() => { const b = document.querySelector("[data-sv5]"); return { p: b.getAttribute("aria-pressed"), l: b.querySelector(".sv5-l").textContent.trim(), m: localStorage.getItem("lf-mine") }; });
  ok(q.p === "false" && q.l === "Not saved" && q.m === null, "the quotation bank stays unpressed and its small button says Not saved (" + q.p + ", " + q.l + ")"); await ctx.close(); }
await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll saved-work checks passed.");
process.exit(failures ? 1 : 0);
