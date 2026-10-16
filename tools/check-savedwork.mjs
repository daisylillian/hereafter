// Saved work checks: export, import, merge, undo, blocked storage, entry points. Run: npm run check:savedwork
// (builds dist/hereafter.html first). Needs Playwright + Chromium; set CHROMIUM=/opt/pw-browsers/chromium if needed.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
const SRC = new URL("../dist/hereafter.html", import.meta.url);
let html = readFileSync(SRC, "utf8");
const MARK = "/* ================= INIT ================= */";
html = html.replace(MARK, "window.__sw={SW_VER,SW_FORMAT,swCollect,swExportText,swParse,swPlan,swRule,swMerge,SWS};\n" + MARK);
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

await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll saved-work checks passed.");
process.exit(failures ? 1 : 0);
