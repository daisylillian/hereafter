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
html = html.replace(MARK, "window.__t={EV,TR,QB,PLAY,KOQ,S7Q,W8PB,NS12,CN12,SPNAME,EXPLODE,EXTRACTS,CQRES,CQ5,RR12,EV12A,EV12B,CL12,SG12:SG12.map(m=>({sc:m.sc,t:m.t,o:m.o})),PL12,PS12,HG12,XW12,CB12,RQ12,FF12,SQ12,GR12,WI12,UT12,YR12,LIGHT,BEATS,CANDLES,KN12,BEASTS,READERS,EARSHOT,DRUM,TEACH,INSW,ESSAY,MARKME,STARTERS,NIGHT,DEATHS,SAIDAGAIN,CLAIMS,GATE,WITNESS,TCH,MARGIN,LADDER,EIGHTQ,RV12T:RV12T.map(x=>x.slice(0,5))};window.__tmot=(id,si)=>{const i=MOT.findIndex(m=>m.id===id);return i>=0&&(motMap()[i]||[])[si]>0};\n" + MARK);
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
  // Next step (src/content/06-scene-steps.js): the Remember lines go through the same check
  const NS = T.NS12 || {};
  for (const sc of Object.keys(NS)) { const n = NS[sc];
    if (n.r) items.push(["Next step " + sc + " (Remember)", n.r[0], sc]);
    if (n.r9) items.push(["Next step " + sc + " (Remember, Year 9)", n.r9[0], sc]); }
  // Which character art thou (stage5.js): each result's quotation and its First reading stand-in, and the quoted mottos
  for (const [k, R] of Object.entries(T.CQRES || {})) {
    items.push(["Character quiz " + k, R[2], String(R[3]).split(" · ")[1]]);
    if (R[8] && R[8][2]) items.push(["Character quiz " + k + " (First reading)", R[8][2], String(R[8][3] || R[3]).split(" · ")[1]]);
  }
  (T.CQ5 || []).forEach((q, n) => q[1].forEach(o => [o[0], o[3]].forEach(t => { const m = /^‘(.*)’$/.exec(t || ""); if (m) items.push(["Character quiz question " + (n + 1), m[1], null]); })));
  // Rival readings (src/features/rivals.js): every evidence line, in its scene
  for (const [sc, d] of Object.entries(T.RR12 || {})) d.ev.forEach((e, i) => items.push(["Rival readings " + sc + " #" + (i + 1), e[0], sc]));
  (T.SG12 || []).forEach(m => m.o.forEach(o => items.push(["Stage it " + m.t, o.l, m.sc])));
  // Weigh the evidence (src/features/evidence.js): every line of both tasks, in its scene
  [["Evidence against", T.EV12A], ["Best evidence of three", T.EV12B]].forEach(([nm, L]) => (L || []).forEach((d, n) => d.l.forEach((x, i) => items.push([nm + " " + (n + 1) + " #" + (i + 1), x[0], x[1]]))));
  // Interpretation clinic (src/features/clinic.js): every line for and against each claim, in its scene
  (T.CL12 || []).forEach((d, n) => d.f.concat(d.a).forEach((x, i) => items.push(["Interpretation clinic " + (n + 1) + " #" + (i + 1), x[0], x[1]])));
  // Scene work (src/features/scenework.js): paraphrase lines and the ‘quoted’ words in their notes (1.3), every persuasion line (1.7), every hinge line
  (T.PL12 || []).forEach((d, n) => { d.l.forEach((x, i) => items.push(["Paraphrase " + (n + 1) + " #" + (i + 1), x[0], "1.3"])); d.s.concat(d.m).forEach(x => { for (const m of String(x).matchAll(/‘([^’]+)’/g)) items.push(["Paraphrase " + (n + 1) + " (note)", m[1], "1.3"]); }); });
  if (T.PS12) ["m", "t", "u"].forEach(k => T.PS12[k].forEach((x, i) => items.push(["Persuasion " + k + " #" + (i + 1), x[0], "1.7"])));
  const qw = (nm, sc, s) => { for (const m of String(s).matchAll(/‘([^’]+)’/g)) items.push([nm + " (note)", m[1], sc]); };
  if (T.PS12) { T.PS12.m.forEach((x, i) => qw("Persuasion m #" + (i + 1), "1.7", x[2])); T.PS12.u.forEach((x, i) => qw("Persuasion u #" + (i + 1), "1.7", x[2])); T.PS12.t.forEach((x, i) => qw("Persuasion t #" + (i + 1), "1.7", x[1])); }
  for (const [sc, d] of Object.entries(T.HG12 || {})) d.t.forEach((x, i) => qw("Scene hinge " + sc + " turn #" + (i + 1), sc, x[1]));
  for (const [sc, d] of Object.entries(T.HG12 || {})) [d.s[1], d.e[1], ...d.t.map(x => x[0])].forEach((q, i) => items.push(["Scene hinge " + sc + " #" + (i + 1), q, sc]));
  // Extract and whole play, Closed-book precision (src/features/wholeplay.js), Way in (src/features/wayin.js): every line, and ‘quoted’ words in notes and models
  for (const [sc, X] of Object.entries(T.XW12 || {})) X.d.forEach((d, n) => { items.push(["Extract and whole play " + sc + " detail " + (n + 1), d.q, sc]); qw("Extract and whole play " + sc + " detail " + (n + 1), sc, d.n);
    d.m.forEach((m, i) => { items.push(["Extract and whole play " + sc + " detail " + (n + 1) + " moment " + (i + 1), m[0], m[1]]); qw("Extract and whole play " + sc + " moment " + (i + 1), null, m[4]); });
    qw("Extract and whole play " + sc + " two halves " + (n + 1), null, d.two); qw("Extract and whole play " + sc + " joined up " + (n + 1), null, d.one); });
  (T.CB12 || []).forEach((d, n) => { const q = (T.KOQ[10] || []).find(x => x.n === d.n); if (q) items.push(["Closed-book " + (n + 1) + " key words", d.k, q.sc]); [d.p, d.r, d.c].forEach(t => qw("Closed-book " + (n + 1), null, t)); });
  (T.RQ12 || []).forEach((d, n) => { const q = (T.KOQ[10] || []).find(x => x.n === d.n); if (q) d.w.forEach((w, i) => items.push(["Remembered line " + (n + 1) + " words " + (i + 1), w, q.sc])); qw("Remembered line " + (n + 1), null, d.why); qw("Remembered line " + (n + 1) + " question", null, d.q); });
  // False friends, Set the question, Group card (src/features/groupwork.js): every line, and ‘quoted’ words in notes and readings
  for (const [sc, L] of Object.entries(T.FF12 || {})) L.forEach((d, n) => { items.push(["False friends " + sc + " #" + (n + 1), d.l, sc]); qw("False friends " + sc + " #" + (n + 1), sc, d.n); });
  for (const [sc, d] of Object.entries(T.SQ12 || {})) { d.x.forEach((r, i) => items.push(["Set the question " + sc + " extract #" + (i + 1), r[1], sc])); d.p.forEach((p, i) => items.push(["Set the question " + sc + " moment #" + (i + 1), p[0], p[1]])); qw("Set the question " + sc, null, d.why); }
  for (const [sc, d] of Object.entries(T.GR12 || {})) { d.x.forEach((r, i) => items.push(["Group card " + sc + " passage #" + (i + 1), r[1], sc])); d.c1.forEach((q, i) => items.push(["Group card " + sc + " counter #" + (i + 1), q, sc])); d.r.concat([d.c]).concat(d.role).forEach(t => qw("Group card " + sc, null, t)); qw("Group card " + sc + " question", null, d.q); }
  for (const [sc, L] of Object.entries(T.WI12 || {})) L.forEach((d, n) => [d.wl, d.ol].forEach((l, i) => { items.push(["Who wants what " + sc + " #" + (n + 1) + "." + (i + 1), l[0], sc]); qw("Who wants what " + sc + " #" + (n + 1), sc, l[1]); }));
  for (const [sc, L] of Object.entries(T.UT12 || {})) L.forEach((d, n) => items.push(["Untangle " + sc + " #" + (n + 1), d.q.replace(/\{([^|}]+)\|[wvo]\}/g, "$1"), sc]));
  // Through the year (src/features/year.js): each day's quotation in its scene, and ‘quoted’ words in its note
  for (const [sc, , q] of T.LIGHT || []) if (q) items.push(["Night and day " + sc, q, sc]);
  for (const [k, d] of Object.entries(T.YR12 || {})) { items.push(["Through the year " + k, d.q, d.sc]); qw("Through the year " + k, null, d.n); }
  // Draft, revise, compare (src/features/revise.js): any ‘quoted’ words in the example moves
  (T.RV12T || []).forEach(x => { for (const m of String(x[3]).matchAll(/‘([^’]+)’/g)) items.push(["Revision task " + x[0] + " (example)", m[1], null]); });
  // The scene in beats (src/content/09-beats.js): real scenes, rows in order and inside the scene, starting with the first; ‘quoted’ words exact
  for (const [sc, L] of Object.entries(T.BEATS || {})) {
    const s = T.PLAY.find(x => x.id === sc); if (!s) { fail("Beats: no scene " + sc); continue; }
    if (L[0][0] !== 0 || L.some((b, i) => !(b[0] < s.r.length) || (i && b[0] <= L[i - 1][0]))) fail("Beats " + sc + ": the rows must start at 0, go up and stay inside the scene");
    L.forEach((b, i) => { qw("Beat " + sc + " #" + (i + 1), sc, b[1]); qw("Beat " + sc + " #" + (i + 1), sc, b[2]); });
  }
  // Brief candles (src/content/10-candles.js): every scene once; its word in that scene and no other; its line and its stage direction word for word
  {
    const ids = T.PLAY.map(s => s.id), C = T.CANDLES || {}, low = x => x.toLowerCase();
    if (ids.some(id => !C[id]) || Object.keys(C).length !== ids.length) fail("Brief candles: one entry a scene is needed");
    const rows = (s, d) => s.r.filter(r => d ? r[0] === "d" : r[0] === "v" || r[0] === "p").map(r => r[1]).join(" / ");
    for (const [sc, c] of Object.entries(C)) {
      const has = T.PLAY.filter(s => new RegExp("(^|[^a-zïè])" + low(c.w) + "([^a-zïè]|$)").test(low(rows(s, 0)))).map(s => s.id);
      if (has.join() !== sc) fail("Brief candles " + sc + ": ‘" + c.w + "’ is in " + (has.join(", ") || "no scene"));
      const s = T.PLAY.find(x => x.id === sc);
      if (!s.r.some(r => r[0] === "d" && r[1].includes(c.d))) fail("Brief candles " + sc + ": no stage direction with ‘" + c.d + "’");
      if (!rows(s, 0).includes(c.l)) fail("Brief candles " + sc + ": the line is not word for word — “" + c.l + "”");
    }
  }
  // Who knows what? (src/content/11-knows.js)
  for (const [sc, d] of Object.entries(T.KN12 || {})) {
    d.f.forEach((f, i) => { items.push(["Who knows what " + sc + " #" + (i + 1), f[3], f[4]]); qw("Who knows what " + sc + " #" + (i + 1), null, f[2]); if (f[1].length !== d.p.length + 1 || /[^yng]/.test(f[1])) fail("Who knows what " + sc + " #" + (i + 1) + ": one letter a person, then us"); });
    items.push(["Who knows what " + sc + " line", d.s[0], sc]);
  }
  // Teach a scene (src/content/14-teach.js): the lines to dwell on, in their scenes
  Object.entries(T.TEACH || {}).forEach(([sc, t]) => t.d.forEach((d, i) => items.push(["Teach " + sc + " #" + (i + 1), d[0].replace(/ \/ /g, " … "), sc])));
  // The whole essay and the answers to mark (src/content/17-essay.js): every quotation inside them, wherever it comes in the play
  const inQ = (nm, t) => { for (const m of String(t).replace(/\[\[(.+?)\|\d\|.+?\]\]/g, "$1").matchAll(/‘((?:[^‘’]|’(?=\p{L}))+)’/gu)) items.push([nm, m[1].replace(/ \/ /g, " … "), null]); };
  if (T.ESSAY) { T.ESSAY.p.forEach((p, i) => inQ("Essay paragraph " + (i + 1), p.t)); T.ESSAY.plan.forEach(x => inQ("Essay plan", x)); T.ESSAY.sw.forEach(s => s[1].forEach(r => inQ("Essay, " + s[0], r[2]))); }
  Object.entries(T.TCH || {}).forEach(([sc, t]) => { items.push(["Scene picture " + sc, t[1], sc]); inQ("Scene picture " + sc, t[3]); });
  (T.WITNESS || []).forEach(w => { w.l.forEach((l, i) => { const nm = "False witness, " + w.n + " #" + (i + 1); items.push([nm, l[1].replace(/ \/ /g, " … "), w.sc]); if (l[2]) inQ(nm, l[2]); }); inQ("False witness, " + w.n, w.q + " " + w.s); });
  (T.GATE || []).forEach(c => [["line", c.q], ["let in", c.in], ["sent away", c.out]].forEach(([k, q]) => { items.push(["At Hell Gate, " + c.n + ", " + k, q[1], q[0]]); inQ("At Hell Gate, " + c.n, q[2]); }));
  if (T.MARGIN) T.PLAY.forEach(s => { const m = T.MARGIN[s.id]; if (!m || m.length !== 3) return fail("Margin notes, " + s.id + ": there should be three"); m.forEach(([w, n, t]) => { items.push(["Margin note, " + s.id + ", " + n, w, s.id]); inQ("Margin note, " + s.id, t); if (!s.r.some(r => (r[0] === "v" || r[0] === "p") && r[1].includes(w))) fail("Margin note, " + s.id + ": ‘" + w + "’ is not in one line"); }); });
  { const K = new Set(T.QB.map(q => q.key)); for (const q of T.EIGHTQ) q[2].split(" ").forEach(k => { if (!K.has(k)) fail("Choose eight, " + q[0] + ": no line " + k + " in the quotation bank"); }); }
  for (const [sc, L] of Object.entries(T.LADDER || {})) { if (L.length !== 5 || L.some(r => r.length !== 3)) fail("Five questions, " + sc + ": there should be five, each with a hint and an answer"); L.forEach((r, i) => r.forEach(t => inQ("Five questions, " + sc + " " + (i + 1), t.replace("‘someone’", "")))); }
  (T.DRUM || []).forEach(d => { items.push(["The drum, " + d.sc, d.s.map(s => s[0]).join(" ").replace(/- /g, ""), d.sc]); inQ("The drum, " + d.sc, d.w); });
  (T.EARSHOT || []).forEach((e, i) => { items.push(["Within earshot " + (i + 1), e.l, e.sc]); inQ("Within earshot " + (i + 1), e.w + " " + e.x); if (e.h.some(k => !e.on[k])) fail("Within earshot " + (i + 1) + ": a hearer isn't on the stage"); });
  (T.READERS || []).forEach(a => a.r.forEach(r => { inQ("Two readers, " + r.n, r.l.map(l => l[3]).join(" ")); }));
  (T.READERS || []).forEach(a => { if (a.r.length !== 2 || a.s.length !== 2) fail("Two readers, " + a.n + ": a part is missing"); a.r.forEach(r => { r.l.forEach((l, i) => items.push(["Two readers, " + r.n + " " + (i + 1), l[1], l[0]])); if (r.l.length !== 3 || r.l.filter(l => l[2]).length !== 2) fail("Two readers, " + r.n + ": two lines of three should help"); }); });
  (T.CLAIMS || []).forEach(c => { c.d.forEach((d, i) => { items.push(["Make a claim, " + c.n + " " + (i + 1), d[2][1], d[2][0]]); inQ("Make a claim, " + c.n, d[3]); }); if (c.d.length !== 4 || c.ask.length !== 3 || !(c.b >= 0 && c.b < 3)) fail("Make a claim, " + c.n + ": a part is missing"); });
  (T.MARKME || []).forEach((q, i) => q.a.forEach((a, k) => { inQ("Answer to mark " + (i + 1) + "ABC"[k], a.t); if (a.b >= a.nx.length || a.d.length !== 5) fail("Answer to mark " + (i + 1) + "ABC"[k] + ": its marking is incomplete"); }));
  // The starters and the night (src/content/18-starters.js)
  Object.entries(T.STARTERS || {}).forEach(([sc, s]) => [s.d, s.a, s.n, ...(s.L || [])].forEach(x => inQ("Starter " + sc, x)));
  (T.NIGHT || []).forEach(n => items.push(["The night, " + n[0], n[2].replace(/ \/ /g, " … "), n[0]]));
  // Arcs: deaths, and words said again (src/content/19-echo.js)
  (T.DEATHS || []).forEach(d => { items.push(["Death of " + d.n, d.q[1].replace(/ \/ /g, " … "), d.q[0]]); inQ("Death of " + d.n, d.t); });
  (T.SAIDAGAIN || []).forEach(x => { x.L.forEach(l => { items.push(["Said again, " + x.k, l[2].replace(/ \/ /g, " … "), l[0]]); l[3].forEach(w => { if (!l[2].includes(w)) fail("Said again, " + x.k + ": ‘" + w + "’ is not in the line"); }); }); inQ("Said again, " + x.k, x.n.replace(/‘hereafter’/g, "")); });
  // The Bestiary (src/content/13-beasts.js): its lines in their scenes
  (T.INSW || []).flat().forEach(w => items.push(["Insult machine " + w[0], w[3] || w[0], w[1]]));
  (T.BEASTS || []).forEach(b => b.l.forEach((l, i) => items.push(["Bestiary " + b.id + " #" + (i + 1), l[0].replace(/ \/ /g, " … "), l[1]])));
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

  // ---------- 1b. Next step data: stricter rules ----------
  {
    const before = failures;
    const rowsOf = (sc, kinds) => sc.r.filter(r => kinds.includes(r[0])).map(r => r[1]);
    const exactText = {}, upTo = {};
    T.PLAY.forEach((sc, i) => { exactText[sc.id] = rowsOf(sc, ["v", "p"]).join(" / "); upTo[sc.id] = norm(T.PLAY.slice(0, i + 1).map(s => rowsOf(s, ["d", "v", "p"]).join(" ")).join(" ")); });
    const keys = Object.keys(NS);
    if (keys.length !== ids.length || keys.some((k, i) => k !== ids[i])) fail("Next step: NS12 must have one entry for each of the " + ids.length + " scenes, in play order");
    const FR_SAFE = ["ev", "tr", "mot", "pr"];
    const evLast = e => ids.indexOf(String(e.sc).split(/[–-]/).pop());
    const target = (sc, g, label, isFallback) => {
      if (!g) return;
      const [k, v] = g, si = ids.indexOf(sc), n = NS[sc];
      if (isFallback && !FR_SAFE.includes(k)) fail(`Next step ${sc}: the fallback kind ${k} is not safe in First reading`);
      if (k === "ex") { if (!T.EXPLODE[v]) fail(`Next step ${sc}: ${label} Explode key ${v} does not exist`); }
      else if (k === "xp") { const x = T.EXTRACTS.find(e => e.id === v); if (!x) fail(`Next step ${sc}: ${label} extract ${v} does not exist`); else { if (x.sc !== sc) fail(`Next step ${sc}: extract ${v} is in ${x.sc}`); if (!String(n.l).includes(x.ln)) fail(`Next step ${sc}: the label "${n.l}" does not name the extract's lines (${x.ln})`); } }
      else if (k === "ev") { const e = T.EV.find(x => x.id === v); if (!e) fail(`Next step ${sc}: ${label} moment ${v} does not exist`); else if (evLast(e) > si) fail(`Next step ${sc}: the moment ${v} ends after this scene`); }
      else if (k === "tr") { const [t, id] = String(v).split(":"); if (!(T.TR[t] || []).some(x => x.id === id)) fail(`Next step ${sc}: ${label} trace ${v} does not exist`); }
      else if (k === "mot") { /* checked in the page below */ }
      else if (k === "pr") { /* the Prophecies page */ }
      else fail(`Next step ${sc}: unknown kind ${k}`);
    };
    for (const sc of keys) { const n = NS[sc]; if (!n) continue; const si = ids.indexOf(sc);
      if (si < 0) { fail(`Next step ${sc}: not a scene in the play`); continue; }
      target(sc, n.go, "go", false); target(sc, n.f, "fallback", true);
      if (n.go && (n.go[0] === "ex" || n.go[0] === "xp") && !n.f) fail(`Next step ${sc}: an ${n.go[0]} step needs a fallback (First reading)`);
      for (const g of [n.go, n.f]) if (g && g[0] === "mot" && !(await page.evaluate(([id, i]) => window.__tmot(id, i), [g[1], si]))) fail(`Next step ${sc}: the motif ${g[1]} has no match in this scene`);
      for (const r of [n.r, n.r9].filter(Boolean)) if (!exactText[sc].includes(r[0])) fail(`Next step ${sc}: the Remember line is not an exact quotation of the scene — “${r[0]}”`);
      // the speaker named for the Remember line must be the speaker of the row where its first words are spoken
      for (const r of [n.r, n.r9].filter(Boolean)) {
        const sp = x => String(x).replace(/[\[(].*$/, "").toLowerCase().replace(/^the /, "").trim();
        const first = r[0].split(" / ")[0], keys = [norm(first), norm(first).split(" ").slice(0, 3).join(" ")];
        const rows = T.PLAY[si].r; let cur = "", found = null;
        for (const key of keys) { cur = ""; for (const row of rows) { if (row[0] === "s") cur = row[1]; else if ((row[0] === "v" || row[0] === "p") && (" " + norm(row[1]) + " ").includes(" " + key + " ")) { found = cur; break; } } if (found != null) break; }
        if (found == null) fail(`Next step ${sc}: cannot find where “${r[0]}” starts, to check its speaker`);
        else if (!(sp(found) === sp(r[1]) || (sp(found) === "all" && sp(r[1]) === "witches"))) fail(`Next step ${sc}: the Remember line is spoken by ${found}, not ${r[1]}`);
      }
      // every phrase in ‘single quotation marks’ must be in the play, no later than this scene; no later scene number
      const texts = [n.l, n.w, n.k, ...(n.u || [])].filter(Boolean);
      for (const t of texts) {
        for (let a = t.indexOf("‘"); a >= 0; a = t.indexOf("‘", a + 1)) {
          const stop = t.indexOf("‘", a + 1), end = stop < 0 ? t.length : stop;
          let best = null;
          for (let c = t.indexOf("’", a + 1); c >= 0 && c < end; c = t.indexOf("’", c + 1)) {
            if (/[A-Za-z]/.test(t[c + 1] || " ")) continue;
            const ph = norm(t.slice(a + 1, c));
            if (ph && (" " + upTo[sc] + " ").includes(" " + ph + " ")) best = c;
          }
          if (best == null) fail(`Next step ${sc}: a quoted phrase is not in the play up to this scene — “${t.slice(a + 1, Math.min(end, a + 60))}…”`);
        }
        for (const m of t.matchAll(/\b(\d\.\d)\b/g)) { const j = ids.indexOf(m[1]); if (j > si) fail(`Next step ${sc}: names a later scene (${m[1]})`); }
      }
    }
    // Rival readings: each line must be an exact quotation of its scene (line breaks as " / ")
    for (const [sc, d] of Object.entries(T.RR12 || {})) { if (!exactText[sc]) { fail(`Rival readings ${sc}: not a scene in the play`); continue; }
      d.ev.forEach(e => { if (!exactText[sc].includes(e[0])) fail(`Rival readings ${sc}: not an exact quotation of the scene — “${e[0]}”`); if (!d[e[1]]) fail(`Rival readings ${sc}: unknown reading ${e[1]}`); }); }
    // Stage it: three stagings for each moment, each with a line that is an exact quotation of its scene, a reading and a cost
    (T.SG12 || []).forEach(m => { if (!exactText[m.sc]) return fail(`Stage it ${m.t}: ${m.sc} is not a scene in the play`); if (m.o.length !== 3) fail(`Stage it ${m.t}: needs three stagings`);
      m.o.forEach(o => { if (!exactText[m.sc].includes(o.l)) fail(`Stage it ${m.t}: not an exact quotation of ${m.sc} — “${o.l}”`); if (!o.d || !o.r || !o.c) fail(`Stage it ${m.t}: a staging lacks what we see, a reading or a cost`); }); });
    // Weigh the evidence: each line an exact quotation of its scene; one line against each claim; a full ranking with a reason per line
    [["Evidence against", T.EV12A], ["Best evidence of three", T.EV12B]].forEach(([nm, L]) => (L || []).forEach((d, n) => {
      d.l.forEach(x => { if (!exactText[x[1]]) fail(`${nm} ${n + 1}: ${x[1]} is not a scene in the play`); else if (!exactText[x[1]].includes(x[0])) fail(`${nm} ${n + 1}: not an exact quotation of ${x[1]} — “${x[0]}”`); });
      if (d.r) { if (d.l.length !== 3 || [...d.r].sort().join() !== "0,1,2" || (d.w || []).length !== 3) fail(`${nm} ${n + 1}: needs three lines, a full ranking and a reason for each`); }
      else if (d.l.filter(x => x[2]).length !== 1) fail(`${nm} ${n + 1}: needs exactly one line against the claim`); }));
    // Interpretation clinic: each line an exact quotation of its scene; evidence both ways; three versions, the fairest one named; at least one over-confident word
    (T.CL12 || []).forEach((d, n) => { const nm = "Interpretation clinic " + (n + 1);
      d.f.concat(d.a).forEach(x => { if (!exactText[x[1]]) fail(`${nm}: ${x[1]} is not a scene in the play`); else if (!exactText[x[1]].includes(x[0])) fail(`${nm}: not an exact quotation of ${x[1]} — “${x[0]}”`); });
      if (!d.f.length || !d.a.length) fail(`${nm}: needs evidence for and against`);
      if ((d.o || []).length !== 3 || !d.o[d.b] || !(d.m || []).length) fail(`${nm}: needs three versions, the fairest one named, and what makes it fairer`);
      if (!/\[[^\]]+\]/.test(d.c)) fail(`${nm}: the claim marks no over-confident words`); });
    // Scene work: each line an exact quotation of its scene; one note per smuggled phrase; one suggested turn per hinge
    const exq = (nm, sc, q) => { if (!exactText[sc]) fail(`${nm}: ${sc} is not a scene in the play`); else if (!exactText[sc].includes(q)) fail(`${nm}: not an exact quotation of ${sc} — “${q}”`); };
    (T.PL12 || []).forEach((d, n) => { const nm = "Paraphrase " + (n + 1); d.l.forEach(x => exq(nm, "1.3", x[0]));
      const k = (d.f.match(/\[[^\]]+\]/g) || []).length; if (!k || k !== d.s.length) fail(`${nm}: needs one note for each smuggled phrase (${k} marked, ${d.s.length} notes)`); });
    if (T.PS12) { ["m", "t", "u"].forEach(k => T.PS12[k].forEach(x => exq("Persuasion " + k, "1.7", x[0]))); if (!T.PS12.t[T.PS12.b]) fail("Persuasion: the turn is not one of the lines"); }
    for (const [sc, d] of Object.entries(T.HG12 || {})) { const nm = "Scene hinge " + sc; [d.s[1], d.e[1], ...d.t.map(x => x[0])].forEach(q => exq(nm, sc, q));
      if (d.t.length !== 3 || !d.t[d.b] || !d.q) fail(`${nm}: needs three possible turns, the suggested one named, and a question`); }
    // Extract and whole play: exact lines; develops or contradicts; at least two moments up to the extract's scene, the model's one among them; the joins quote the model
    for (const [sc, X] of Object.entries(T.XW12 || {})) X.d.forEach((d, n) => { const nm = "Extract and whole play " + sc + " detail " + (n + 1); exq(nm, sc, d.q);
      d.m.forEach(m => { exq(nm, m[1], m[0]); if (!["d", "c"].includes(m[3])) fail(`${nm}: a moment must develop (d) or contradict (c) the detail`); });
      if (!d.m[0] || !(ids.indexOf(d.m[0][1]) < ids.indexOf(sc))) fail(`${nm}: the joined-up model's moment (the first) must come before ${sc}, for First reading`);
      if (d.m.filter(m => ids.indexOf(m[1]) <= ids.indexOf(sc)).length < 2) fail(`${nm}: needs at least two moments up to ${sc}, for First reading`);
      for (const m of [d.m[0][0].split(" / ")[0].replace(/[;:,.]$/, "")]) if (!d.one.includes(m)) fail(`${nm}: the joined-up model does not quote its moment — “${m}”`);
      (d.j || []).forEach(t => { for (const m of String(t).matchAll(/‘([^’]+)’/g)) if (!m[1].split("…").every(p => d.one.includes(p.trim()))) fail(`${nm}: a join quotes words not in the joined-up model — “${m[1]}”`); }); });
    // Closed-book precision: a real organiser quotation; the key words exact in it; the invented quotation must NOT be in the play
    (T.CB12 || []).forEach((d, n) => { const nm = "Closed-book " + (n + 1), q = (T.KOQ[10] || []).find(x => x.n === d.n);
      if (!q) { fail(`${nm}: GCSE organiser quotation ${d.n} does not exist`); return; }
      if (!q.q.includes(d.k)) fail(`${nm}: the key words are not exact words of the quotation — “${d.k}”`);
      if (whole.includes(norm(d.x))) fail(`${nm}: the invented quotation is in the play, so it is not invented — “${d.x}”`);
      if (!d.p || !d.r || !d.c) fail(`${nm}: needs a prompt, an accurate reference and close wording`); });
    // Remembered line, new question: a real organiser quotation; the suggested words exact in it, in order; a question and a reading
    (T.RQ12 || []).forEach((d, n) => { const nm = "Remembered line " + (n + 1), q = (T.KOQ[10] || []).find(x => x.n === d.n);
      if (!q) { fail(`${nm}: GCSE organiser quotation ${d.n} does not exist`); return; }
      let at = 0; d.w.forEach(w => { const j = norm(q.q).indexOf(norm(w), at); if (j < 0) fail(`${nm}: the suggested words are not exact words of the quotation, in order — “${w}”`); else at = j + 1; });
      if (!d.q || !d.why || !d.w.length) fail(`${nm}: needs a question, suggested words and a reading`);
      if (!/^A reading/.test(d.why)) fail(`${nm}: the reading must be labelled as a reading`); });
    // False friends: the line is exact and holds the word; its glossary entry exists; three senses, the fitting one and the modern trap named and different
    for (const [sc, L] of Object.entries(T.FF12 || {})) L.forEach((d, n) => { const nm = "False friends " + sc + " #" + (n + 1); exq(nm, sc, d.l);
      if (!norm(d.l).includes(norm(d.w))) fail(`${nm}: the line does not contain the word “${d.w}”`);
      if (!T.PLAY.find(s => s.id === sc).g.some(g => g[0] === d.g)) fail(`${nm}: no glossary entry “${d.g}” in ${sc}`);
      if (d.o.length !== 3 || !d.o[d.a] || !d.o[d.m] || d.a === d.m) fail(`${nm}: needs three senses, the fitting one and a different modern trap`); });
    // Set the question: exact extract; six moments up to the extract's scene; the two suggested ones among them; the reading labelled
    for (const [sc, d] of Object.entries(T.SQ12 || {})) { const nm = "Set the question " + sc;
      d.x.forEach(r => exq(nm, sc, r[1]));
      if (d.p.length !== 6) fail(`${nm}: needs six moments`);
      d.p.forEach(p => { exq(nm, p[1], p[0]); if (!(ids.indexOf(p[1]) <= ids.indexOf(sc))) fail(`${nm}: the moment from ${p[1]} comes after ${sc}, so First reading would show a spoiler`); });
      if (d.m.length !== 2 || d.m.some(i => !d.p[i])) fail(`${nm}: the suggested moments must be two of the six`);
      if (!d.q || !/^A reading/.test(d.why)) fail(`${nm}: needs a question and a reading labelled as a reading`); }
    // Group card: exact passage and counter-example lines; each reading labelled; four role prompts
    for (const [sc, d] of Object.entries(T.GR12 || {})) { const nm = "Group card " + sc;
      d.x.forEach(r => exq(nm, sc, r[1])); d.c1.forEach(q => exq(nm, sc, q));
      if (d.r.length !== 2 || d.r.some(t => !/^A reading/.test(t))) fail(`${nm}: needs two readings, each labelled as a reading`);
      if (d.role.length !== 4 || !d.q || !d.c) fail(`${nm}: needs a question, a counter-example and four role prompts`); }
    // Way in: exact lines; answers among the options
    for (const [sc, L] of Object.entries(T.WI12 || {})) L.forEach((d, n) => { const nm = "Who wants what " + sc + " #" + (n + 1); [d.wl, d.ol].forEach(l => exq(nm, sc, l[0]));
      [d.w, d.o].forEach(o => { if (!o[0][o[1]] || o[0].length < 2) fail(`${nm}: the answer is not one of the options`); }); });
    for (const [sc, L] of Object.entries(T.UT12 || {})) L.forEach((d, n) => { const nm = "Untangle " + sc + " #" + (n + 1); exq(nm, sc, d.q.replace(/\{([^|}]+)\|[wvo]\}/g, "$1"));
      ["w", "v", "o"].forEach(r => { if (!new RegExp("\\|" + r + "\\}").test(d.q)) fail(`${nm}: no words marked ${r}`); }); if ((d.a || []).length !== 3 || !d.p) fail(`${nm}: needs three questions and everyday words`); });
    // Content notes (src/content/07-content-notes.js): the kind of content only, never a name, a place, a scene number or an outcome
    const CN = T.CN12 || {}, names = [...new Set(Object.values(T.SPNAME).map(n => n.replace(/^(The|A) /, "").toLowerCase()))], places = ["fife", "inverness", "dunsinane", "birnam", "scotland", "england", "forres", "scone"];
    for (const sc of Object.keys(CN)) { const t = CN[sc];
      if (!ids.includes(sc)) fail(`Content note ${sc}: not a scene in the play`);
      if (typeof t !== "string" || !t.trim()) { fail(`Content note ${sc}: empty`); continue; }
      if (t.length >= 160) fail(`Content note ${sc}: ${t.length} characters, not under 160`);
      const low = t.toLowerCase();
      for (const n of [...names, ...places]) if (new RegExp("(^|[^a-z])" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z]|$)").test(low)) fail(`Content note ${sc}: names “${n}”`);
      if (/\b\d\.\d\b/.test(t)) fail(`Content note ${sc}: contains a scene number`);
    }
    console.log(failures === before ? "  Next step data: 29 scenes, all targets, quotations and phrases fine" + (Object.keys(CN).length ? "; " + Object.keys(CN).length + " content notes fine" : "") : `  Next step data: ${failures - before} problem(s)`);
  }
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
