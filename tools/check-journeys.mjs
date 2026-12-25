// Journey checks: real clicks and keys through the main routes a pupil takes. Run: npm run check:journeys
// (builds dist/hereafter.html first), or on any built page: node tools/check-journeys.mjs <page.html>. Needs Playwright + Chromium; set CHROMIUM=/opt/pw-browsers/chromium if needed.
// Several stages grab clicks in the capture phase, so every action here is a real click or key press.
// window.__x is only used to read state (and to pick a quiz answer).
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
const SRC = process.argv[2] ? resolve(process.argv[2]) : new URL("../dist/hereafter.html", import.meta.url);
let html = readFileSync(SRC, "utf8");
const MARK = "/* ================= INIT ================= */";
if (!html.includes(MARK)) throw new Error("INIT marker not found");
html = html.replace(MARK, "window.__x={setDepth,TB,DRUM,ER,EARSHOT,G3,CTX,S,R,QZ,S7,PLAY,SCI,LINES,LBS,KR,KOQ,TQ,EV,evForScene,YR,QB,TR,PROPH,QV,TR11,NS12,CN12,CQ5,CL_MODES,TM,NT,SAIDAGAIN,GAPALT,gapWord,PLATES,qPlate,RP,TH:typeof TH==='undefined'?null:TH};\n" + MARK);
const HAS3 = html.includes("function thOpen(");   // Three for today is on the test link only until it goes live (see "#test" in src/manifest.txt)
const dir = mkdtempSync(join(tmpdir(), "hereafter-jy-"));
process.on("exit", () => rmSync(dir, { recursive: true, force: true }));   // also on failure and process.exit
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
const URL_ = pathToFileURL(FILE).href;
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });

let checks = 0, failures = 0, runs = 0, passed = 0;
const ok = (c, m) => { checks++; if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const KNOWN = [];   // known issues that still reproduce: reported, never counted as failures
let fixed = false;  // a known issue that no longer reproduces
const T0 = Date.now();

// Smooth scrolling fires scroll events, and the gloss popover closes once its word is out of view or behind the toolbar: wait until the page stops moving.
/* on a phone the Play's reading tools are folded: open them first, as a pupil would */
const readTools = async p => { const f = p.locator(".rt-fold:not([open]) > summary"); if (await f.count()) await f.click(); };
const settle = p => p.evaluate(() => new Promise(r => { let l = -1, s = 0, n = 0; const t = () => { if (scrollY === l) { if (++s >= 3) return r(); } else { s = 0; l = scrollY; } if (++n > 120) return r(); requestAnimationFrame(t); }; t(); }));
const hashIs = async (page, h) => { try { await page.waitForFunction(h => location.hash === h, h, { timeout: 3000 }); return true; } catch { return false; } };
const until = async (page, fn, arg) => { try { await page.waitForFunction(fn, arg, { timeout: 3000 }); return true; } catch { return false; } };
const text = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent.trim() : null; }, sel);
const store = (page, k) => page.evaluate(k => localStorage.getItem(k), k);
const open = page => page.evaluate(() => [...document.querySelectorAll("dialog[open]")].map(d => d.id));
const activeId = page => page.evaluate(() => document.activeElement?.id || null);
// For journeys run with opts.clock. Aim for a time on the page's own clock and measure that it is reached: in Playwright 1.56 (put right in 1.57) a real-time tick that is under way
// when runFor jumps sets the clock back when it ends, so runFor(6000) then runFor(3000) could leave the page only 3 s on, and a message due to close at 8 s stayed up (23 Dec 2026).
const clockNow = page => page.evaluate(() => Date.now());
const clockTo = async (page, t) => { for (let i = 0, left; i < 10 && (left = t - await clockNow(page)) > 0; i++) await page.clock.runFor(left); };
const page_ = page => page.evaluate(() => { const e = document.querySelector("#s7-body .s7page"); return e ? e.dataset.page : null; });

// Below 641px the tabs fold into a Menu button: nav() clicks the tab where it shows, and otherwise goes through the Menu. year() does the same for the Year 9 / GCSE switch.
const menuOpen = page => page.getAttribute("#s9-mb", "aria-expanded").then(v => v === "true");
// the menu folds into groups: open the group that holds the target if it is not showing
const openGroup = async (page, sel) => {
  if (await page.isVisible(sel)) return;
  await page.evaluate(s => document.querySelector(s).closest(".s9-mg").querySelector(".s9-mh").click(), sel);
};
const nav = async (page, v) => {
  if (await page.isVisible("#tab-" + v)) { await page.click("#tab-" + v); return; }
  if (!(await menuOpen(page))) await page.click("#s9-mb");
  await openGroup(page, `[data-s9nav="${v}"]`);
  await page.click(`[data-s9nav="${v}"]`);
};
const year = async (page, y) => {
  const sel = `.yearbox [data-yr="${y}"]`;
  if (await page.isVisible(sel)) { await page.click(sel); return; }
  if (!(await menuOpen(page))) await page.click("#s9-mb");
  await openGroup(page, `.s9-menu [data-yr="${y}"]`);
  await page.click(`.s9-menu [data-yr="${y}"]`);
};

// One fresh context per journey run, so no saved work leaks between them.
const ONLY = process.env.JOURNEY;   // e.g. JOURNEY=J18 runs only the journeys whose name starts with it (a quick look; the full run has no filter)
// JOURNEY_SHARD="i/n" (CI only) runs every n-th journey, starting at the i-th, so the run can be split across parallel jobs.
const SHARD = (process.env.JOURNEY_SHARD || "").match(/^(\d+)\/(\d+)$/); let seen = 0;
async function run(name, opts, fn) {
  if (ONLY && !name.startsWith(ONLY)) return;
  if (SHARD && (seen++ % +SHARD[2]) !== +SHARD[1] - 1) return;
  runs++; const before = failures;
  console.log(`\n${name}`);
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 }, reducedMotion: opts.rm || "no-preference", colorScheme: opts.colorScheme || "light", permissions: opts.permissions || [] });
  ctx.setDefaultTimeout(5000);   // fail quickly: a missing element should not hold the run for 30 s
  // the after-dark secret stays away, so a run at midnight sees what a run at noon sees (not by writing to sessionStorage here: that can lose the tab's trail on a reload)
  await ctx.addInitScript(() => { const h = Date.prototype.getHours; Date.prototype.getHours = function () { const n = h.call(this); return n >= 23 || n < 5 ? 12 : n; }; });
  if (opts.init) await ctx.addInitScript(opts.init);
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.route("**/fonts.gstatic.com/**", r => r.abort());
  try {
    if (opts.clock) await page.clock.install();   // the page's timers can then be moved by hand (page.clock.runFor, pauseAt)
    await page.goto(URL_ + (opts.hash || "")); await page.waitForSelector("#t-help", { state: "attached" });
    await fn(page, ctx);
  } catch (e) { ok(false, "stopped early: " + String(e.message).split("\n").filter((l, i) => !i || /waiting for locator|intercepts|not (visible|stable|enabled)/.test(l)).slice(0, 3).map(l => l.trim().slice(0, 220)).join(" | ")); }   // and what was in the way
  ok(!errors.length, "no page or console errors" + (errors.length ? ": " + [...new Set(errors)].join(" | ") : ""));
  await ctx.close();
  if (failures === before) passed++;
}

// ---------- J1: scene, gloss, quotation, trace, back ----------
async function j1(page, calm) {
  const X = await page.evaluate(() => ({ g0: window.__x.PLAY[window.__x.SCI["1.3"]].g[0][0] }));
  if (calm) {
    await page.click("#t-display"); await page.click("#t-calm"); await page.click("#t-display");
    ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on (<html data-calm=\"1\">)");
  }
  await nav(page, "read"); await page.click('.rd-sc[data-rsc="2"]'); await settle(page);
  ok(await hashIs(page, "#read-1.3"), "scene index opens #read-1.3");
  ok(await text(page, "#rd-title") === "The witches greet Macbeth and Banquo", "scene title: " + await text(page, "#rd-title"));
  ok(await store(page, "lf-read") === "1.3", "lf-read remembers 1.3");
  ok(await page.evaluate(() => !!document.querySelector(".view:not([hidden]) .vig-svg")), "illustration present");
  // gloss: scroll first and wait, or the scroll after the click hides the popover
  const gw = page.locator('#rd-text .gw[data-gw="0"]'); await gw.scrollIntoViewIfNeeded(); await settle(page); await gw.click();
  ok(await page.evaluate(() => document.getElementById("gpop")?.hidden === false), "clicking a glossed word opens the popover");
  ok(await page.evaluate(() => document.querySelector("#gpop b")?.textContent) === X.g0, "popover headword is “" + X.g0 + "”");
  ok(await page.evaluate(() => document.getElementById("gpop")?.dataset.gi) === "0", "popover is for gloss 0");
  await page.keyboard.press("Escape");
  ok(await page.evaluate(() => document.getElementById("gpop")?.hidden === true), "Escape closes the popover");
  // quotation
  await page.click('#rd-text .rl[data-r="2"]', { position: { x: 4, y: 4 } });
  ok(await page.isVisible("#rd-bar") && (await text(page, "#rd-bar")).startsWith("1.3.1 · 1 line"), "line selected, bar says: " + (await text(page, "#rd-bar")).slice(0, 20));
  ok(await page.evaluate(() => document.querySelector('#rd-text .rl[data-r="2"]').classList.contains("sel")), "selected row has .sel");
  await page.click('#rd-bar [data-rb="save"]');
  ok(await text(page, '#rd-bar [data-rb="save"]') === "Saved", "Save button reads Saved");
  const mine = JSON.parse(await store(page, "lf-mine") || "[]")[0] || {};
  ok(mine.t === "Where hast thou been, sister?" && mine.sp === "FIRST WITCH" && mine.ref === "1.3.1" && mine.sc === "1.3", "lf-mine holds the line with speaker, reference and scene");
  // another scene by hash, then back: the first scene, its title and its index button come back
  const T22 = await page.evaluate(() => window.__x.PLAY[window.__x.SCI["2.2"]].t);
  await page.evaluate(() => { location.hash = "#read-2.2"; });
  ok(await hashIs(page, "#read-2.2") && await until(page, t => document.getElementById("rd-title")?.textContent.trim() === t, T22), "a hash change opens 2.2 with its own title: " + T22);
  ok(await store(page, "lf-read") === "2.2", "lf-read follows the hash to 2.2");
  await page.goBack(); await settle(page);
  ok(await hashIs(page, "#read-1.3") && await until(page, () => document.getElementById("rd-title")?.textContent.trim() === "The witches greet Macbeth and Banquo"), "back restores 1.3 and its title");
  ok(await store(page, "lf-read") === "1.3", "lf-read follows back to 1.3");
  ok(await page.evaluate(() => !!document.querySelector('.rd-sc.on[data-rsc="2"]')), "back restores the 1.3 index button as current");
  // trace
  await page.click('.rd-side [data-openev="3"]');
  ok(await hashIs(page, "#e3"), "timeline link goes to #e3");
  ok(await page.evaluate(() => !document.getElementById("view-timeline").hidden && document.getElementById("view-read").hidden && document.getElementById("rd-bar").hidden), "timeline shown, Play hidden, bar hidden");
  const tr = await page.getAttribute("#view-timeline .btn[data-trace]", "data-trace");
  await page.click("#view-timeline .btn[data-trace]");
  ok(await hashIs(page, "#trace-" + tr.replace(":", "-")), "trace link goes to #trace-" + tr.replace(":", "-"));
  ok(await page.evaluate(() => !document.getElementById("thread-block").hidden), "thread block shown");
  ok(await page.evaluate(t => !!document.querySelector(`#view-trace .pick[data-trace="${t}"][aria-pressed="true"]`), tr), "picker shows " + tr + " as pressed");
  ok((await text(page, "#trail")).toLowerCase().includes(tr.split(":")[1]), "trail mentions “" + tr.split(":")[1] + "”");
  // back and forward
  await page.goBack(); ok(await hashIs(page, "#e3") && await page.evaluate(() => !document.getElementById("view-timeline").hidden), "back: timeline");
  await page.goBack(); await settle(page); ok(await hashIs(page, "#read-1.3") && await until(page, () => document.getElementById("rd-title")?.textContent.trim() === "The witches greet Macbeth and Banquo"), "back again: the scene, right title");
  await page.goForward(); ok(await hashIs(page, "#e3"), "forward: #e3");
  // my quotations
  await nav(page, "quotes"); await page.click('[data-qv="mine"]');
  ok((await text(page, '[data-qv="mine"]')).endsWith(" 1"), "My quotations tab counts 1");
  const q = await text(page, "#qv-main");
  ok(q.includes("Where hast thou been, sister?") && q.includes("1.3.1"), "saved line listed with its reference");
  await page.click('[data-mine-read="0"]');
  ok(await hashIs(page, "#read-1.3"), "“read in scene” returns to #read-1.3");
  ok(await until(page, () => !!document.querySelector('.rl.flash[data-r="2"]')), "the saved line flashes");
}

// ---------- J2: quiz feedback ----------
async function j2(page, pick) {
  ok(/1 of 10$/.test(await text(page, "#qz-main .qz-kind")), "first question reads: " + await text(page, "#qz-main .qz-kind"));
  const k = await page.evaluate(p => { const q = window.__x.QZ.qs[window.__x.QZ.k]; const i = q.opts.indexOf(q.ans); return p === "right" ? i : (i + 1) % q.opts.length; }, pick);
  await page.click(`[data-qz-opt="${k}"]`);
  const r = await page.evaluate(() => ({
    fb: document.querySelector("#qz-main .qz-fb")?.className, mono: document.querySelector("#qz-main .qz-fb .mono")?.textContent.trim(), fbt: document.querySelector("#qz-main .qz-fb")?.textContent,
    right: document.querySelector("#qz-main .qz-opt.right")?.textContent, wrong: !!document.querySelector("#qz-main .qz-opt.wrong"),
    dis: [...document.querySelectorAll("#qz-main .qz-opt")].every(b => b.disabled), dot: document.querySelector("#qz-main .score i")?.className, ev: !!document.querySelector("#qz-main .qz-fb [data-openev]"),
  }));
  if (pick === "right") {
    ok(/\bgood\b/.test(r.fb) && r.mono === "Correct", "right answer: green feedback, “Correct”");
  } else {
    ok(/\bbad\b/.test(r.fb), "wrong answer: .qz-fb.bad");
    ok(r.fbt.includes("Not quite · the answer is " + r.right.slice(1)), "feedback names the answer: " + r.mono);
    ok(r.wrong && await page.evaluate(k => document.querySelectorAll("#qz-main .qz-opt")[k].classList.contains("wrong"), k), "clicked option marked wrong");
  }
  ok(r.dis, "every option is disabled");
  const want = pick === "right" ? "ok" : "no";
  ok(new RegExp("\\b" + want + "\\b").test(r.dot) && !new RegExp("\\b" + (want === "ok" ? "no" : "ok") + "\\b").test(r.dot), "first score dot is " + want + " (" + r.dot + ")");
  ok(r.ev, "feedback links to the timeline");
  await page.click("[data-qz-next]");
  ok(/2 of 10$/.test(await text(page, "#qz-main .qz-kind")), "next reads: " + await text(page, "#qz-main .qz-kind"));
  for (let i = 1; i < 10; i++) { await page.click('[data-qz-opt="0"]'); await page.click("[data-qz-next]"); }
  ok(await until(page, () => /Round complete/.test(document.getElementById("qz-main").textContent)), "round completes");
  const end = await page.evaluate(() => ({ t: document.getElementById("qz-main").textContent, ok: document.querySelectorAll("#qz-main .score i.ok").length }));
  const n = +(end.t.match(/Round complete\s*(\d+)\s*\/\s*10/) || [])[1];
  ok(n >= 0 && n === end.ok, `score ${n}/10 matches ${end.ok} green dots`);
  ok(await store(page, "lf-best") === String(n), "lf-best is " + n);
}

// ---------- J3: save and restore a paragraph ----------
// Step by step shows one job at a time: press the real job buttons until the one holding `sel` is open
async function openJob(page, sel) {
  for (let i = 0, n = await page.locator(".oj-bar [data-oj]").count(); i < n; i++) {
    if (await page.locator(sel).first().isVisible()) return true;
    await page.click(`.oj-bar [data-oj="${i}"]`);
  }
  return page.locator(sel).first().isVisible();
}
async function j3(page) {
  const S = ["Shakespeare presents Macbeth as ambitious.", "He calls it his ‘vaulting ambition’.", "This shows desire outrunning judgement.", "It links to his fall."];
  const keys = ["a", "e", "x", "c"].map(s => "pb-ambition-" + s);
  ok(await openJob(page, '#s7pb .s7rounds [data-s7round="4"]'), "the paragraph builder's job opens");
  await page.click('#s7pb .s7rounds [data-s7round="4"]');
  const vis = await page.$$eval("#s7pb textarea[data-s7n]", t => t.filter(x => x.offsetParent).map(x => x.dataset.s7n));
  ok(JSON.stringify(vis) === JSON.stringify(keys), "round 4 shows four boxes: " + vis.join(", "));
  for (let i = 0; i < 4; i++) await page.fill(`#s7pb textarea[data-s7n="${keys[i]}"]`, S[i]);
  const got = await page.evaluate(k => k.map(x => localStorage.getItem("lf7-n-" + x)), keys);
  ok(JSON.stringify(got) === JSON.stringify(S), "each box is saved as lf7-n-…");
  ok(await store(page, "lf7-round") === "4", "lf7-round is 4");
  await page.reload(); await page.waitForSelector(".oj-bar"); await openJob(page, "#s7pb");
  ok(await page.evaluate(() => location.hash) === "#steps-write", "reload keeps #steps-write");
  const back = []; for (const k of keys) back.push(await page.inputValue(`#s7pb textarea[data-s7n="${k}"]`));
  ok(JSON.stringify(back) === JSON.stringify(S), "every box restored after reload");
  await openJob(page, "#s7pb");
  await page.locator(`#s7pb textarea[data-s7n="${keys[0]}"]`).press("End"); await page.keyboard.type(" More.");
  ok(await store(page, "lf7-n-" + keys[0]) === S[0] + " More.", "typing updates storage");
  await page.click('[data-s7copy="pb-ambition"]');
  ok(await until(page, () => document.querySelector('[data-s7copy="pb-ambition"]').textContent.trim() === "Copied"), "Copy button reads Copied");
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
  ok(clip === [S[0] + " More.", S[1], S[2], S[3]].join(" "), "clipboard holds the four sentences joined by spaces");
}

// ---------- J4: reload and return ----------
async function j4(page) {
  await page.evaluate(() => { location.hash = "#read-2.2"; }); await page.reload(); await page.waitForSelector("#rd-title");   // a hash-only goto would not reload
  await readTools(page); await page.click('[data-rgl="margin"]'); await page.reload(); await page.waitForSelector("#rd-title");
  ok(await page.evaluate(() => location.hash) === "#read-2.2", "reload keeps #read-2.2");
  const t22 = await page.evaluate(() => window.__x.PLAY[window.__x.SCI["2.2"]].t);
  ok(await text(page, "#rd-title") === t22, "and shows the 2.2 scene: " + t22);
  ok(await page.getAttribute('[data-rgl="margin"]', "aria-pressed") === "true", "margin glosses stay on");
  ok(await page.evaluate(() => !!document.querySelector(".rd-gl")), "margin glosses drawn");
  ok(await store(page, "lf-rgl") === "margin", "lf-rgl is margin");
  // ribbon
  await page.evaluate(() => { location.hash = "#read-2.1"; }); await hashIs(page, "#read-2.1");
  const label = "2.1 · Banquo’s unease and the dagger";
  await page.evaluate(() => scrollTo(0, 1000)); await settle(page);
  await page.evaluate(() => document.querySelector(".s9-ribbon").click());   // a script click, so the browser does not scroll to the button first
  ok(await page.getAttribute(".s9-ribbon", "aria-pressed") === "true", "ribbon laid");
  const rb = JSON.parse(await store(page, "lf9-ribbon") || "{}");
  ok(rb.h === "#read-2.1" && rb.l === label, "lf9-ribbon holds the place: " + rb.l);
  ok(Math.abs(rb.y - 1000) <= 40, "and the height it was laid at: " + rb.y);
  ok(await page.isVisible("#egg"), "first-time note shown"); await page.click("#egg [data-eggclose]");
  await page.click("#home-btn"); await page.reload(); await page.waitForSelector("[data-s9back]");
  ok((await text(page, "[data-s9back]")) === label + " →", "home offers: " + await text(page, "[data-s9back]"));
  await page.click("[data-s9back]");
  ok(await hashIs(page, "#read-2.1"), "back to #read-2.1");
  ok(await until(page, () => !document.getElementById("view-read").hidden), "Play view shown");
  ok(await until(page, () => document.querySelector(".s9-ribbon")?.getAttribute("aria-pressed") === "true"), "ribbon still laid");
  ok(await until(page, y => Math.abs(scrollY - y) <= 2, rb.y), "lands at the ribbon's place");
  // a view that draws late (the scene is short for 800 ms, as on a slow device): the ribbon still waits for it
  await page.click("#home-btn"); await page.reload(); await page.waitForSelector("[data-s9back]");
  await page.evaluate(() => addEventListener("hashchange", () => { const t = document.getElementById("rd-text"); if (!t) return; t.style.display = "none"; setTimeout(() => { t.style.display = ""; }, 800); }, { once: true }));
  await page.click("[data-s9back]");
  ok(await until(page, y => Math.abs(scrollY - y) <= 2, rb.y), "after a late draw it still lands at the ribbon's place");
  // the same address: the page is on #read-2.1 already (as when the ribbon was laid from an empty address)
  await page.click("#home-btn");
  await page.evaluate(() => { history.replaceState(null, "", "#read-2.1"); scrollTo(0, 0); });
  await page.click("[data-s9back]");
  ok(await until(page, () => !document.getElementById("view-read").hidden), "same address: the Play view shows");
  ok(await until(page, y => Math.abs(scrollY - y) <= 2, rb.y), "same address: it lands at the ribbon's place");
  // a page now shorter than the stored height: it goes to the end of the page within about 2 s, not after the 3 s limit
  await page.evaluate(() => { const m = JSON.parse(localStorage.getItem("lf9-ribbon")); m.y = 99999; localStorage.setItem("lf9-ribbon", JSON.stringify(m)); });
  await page.click("#home-btn"); await page.click("[data-s9back]"); const t0 = Date.now();
  const atEnd = await page.waitForFunction(() => scrollY > 0 && Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)) <= 2, null, { timeout: 2500 }).then(() => true, () => false);
  ok(atEnd && Date.now() - t0 < 2500, "a page shorter than the ribbon’s height scrolls to its end without waiting out the limit (" + (Date.now() - t0) + " ms)");
  // quick starts (on the bookplate on wide screens, under the title below 981px)
  const qv = () => page.evaluate(() => document.querySelector(".s9-qs-plate")?.offsetParent ? ".s9-qs-plate" : ".s9-qs-mini");
  await page.click("#home-btn"); await page.waitForSelector(".s9-qs:visible"); let q = await qv();
  ok((await text(page, q + ' [data-s9qs="2.1"] span')) === "Back to " + label, "quick start (" + q + "): Continue reading " + label);
  ok(await page.evaluate(q => document.querySelector(q + " .s9-qsb")?.matches('.red[data-s9qs="2.1"]'), q), "Continue reading comes first and is the red one");
  await page.evaluate(() => scrollTo(0, 0));
  ok(await page.evaluate(q => document.querySelector(q).getBoundingClientRect().bottom <= innerHeight, q), "all the quick starts are on the first screen");
  await page.click(q + ' [data-home="view:know"]');
  ok(await hashIs(page, "#know"), "quick start: Revise for a test opens #know");
  await page.click("#home-btn"); await page.waitForSelector(".s9-qs:visible"); q = await qv();
  ok(await page.isVisible(q + " [data-s9soon]") && (await text(page, q + " [data-s9soon] b")) === "I have a test soon", "quick start: I have a test soon is offered after Revise for a test");
  await page.click(q + " [data-s9soon]");
  ok(await hashIs(page, "#know") && await page.evaluate(() => window.__x.KR.mode === "soon") && await until(page, () => !!document.querySelector("#kr-main .s9-soon")), "quick start: I have a test soon opens the Organiser with the Test soon session");
  await page.click("#home-btn"); await page.waitForSelector(".s9-qs:visible"); q = await qv();
  await page.click(q + ' [data-s9qs="1.1"]');
  ok(await hashIs(page, "#read-1.1"), "quick start: Begin the play opens #read-1.1");
  ok(await until(page, () => !document.getElementById("view-read").hidden), "and the Play view shows");
  await page.click("#home-btn"); await page.waitForSelector(".s9-qs:visible"); q = await qv();
  ok(await page.isVisible(q + ' [data-s9qs="2.1"]'), "Begin the play keeps Continue reading at 2.1");
}
async function j4c(page) {
  ok(await page.evaluate(() => window.__x.S.view) === "steps", "lf7-on opens Step by step");
  ok(await page_(page) === "extract", "on the last page, extract");
}

// ---------- J5: Step by step deep links ----------
async function j5(page) {
  const here = async (h, want, tab, extra) => {
    await page.evaluate(h => { location.hash = h; }, h);
    await until(page, w => document.querySelector("#s7-body .s7page")?.dataset.page === w, want);
    const r = await page.evaluate(() => ({ p: document.querySelector("#s7-body .s7page")?.dataset.page, a: document.querySelector('#s7tabs [aria-current="page"]')?.dataset.s7go, last: localStorage.getItem("lf7-last"), sbs: document.documentElement.dataset.sbs }));
    ok(r.p === want && r.a === tab && r.sbs === "1" && r.last === (h === "#steps" ? "start" : h.slice(7)), `${h} → ${r.p}, tab ${r.a}, lf7-last ${r.last}`);
    if (extra) ok(await extra(), `${h}: ${extra.label}`);
  };
  await here("#steps", "start", "start");
  await here("#steps-story", "story", "story");
  await here("#steps-quotes", "quotes", "quotes");
  await here("#steps-quotes-vaulting", "quotes-one", "quotes", Object.assign(async () => await text(page, "#s7h1") === "Explode the quote", { label: "heading is “Explode the quote”" }));
  await here("#steps-extract-sleep", "extract", "extract", Object.assign(() => page.evaluate(() => document.querySelector('[data-s7x="sleep"]')?.getAttribute("aria-pressed") === "true"), { label: "sleep extract picked" }));
  await here("#steps-write", "write", "write");
  await here("#steps-exam", "exam", "exam");
  await here("#steps-teachers", "teachers", "teachers");
  // an unknown sub-page falls back to its parent
  // an unknown sub-page falls back to its parent, the address bar is corrected and the parent is saved
  for (const [h, want, fix, last] of [["#steps-quotes-nonsense", "quotes", "#steps-quotes", "quotes"], ["#steps-story-nonsense", "story", "#steps-story", "story"], ["#steps-nonsense", "start", "#steps", "start"]]) {
    await page.evaluate(() => { location.hash = "#steps-exam"; }); await until(page, () => document.querySelector("#s7-body .s7page")?.dataset.page === "exam");
    await page.evaluate(h => { location.hash = h; }, h); await until(page, w => document.querySelector("#s7-body .s7page")?.dataset.page === w, want);
    ok(await page_(page) === want && await hashIs(page, fix) && await store(page, "lf7-last") === last, `${h} → ${want}, address ${fix}, lf7-last ${last}`);
  }
  // card then back
  await page.evaluate(() => { location.hash = "#steps-quotes"; }); await until(page, () => document.querySelector("#s7-body .s7page")?.dataset.page === "quotes");
  const first = await page.getAttribute("[data-s7q]", "data-s7q");
  await openJob(page, "[data-s7q]");
  await page.click("[data-s7q]");
  ok(await hashIs(page, "#steps-quotes-" + first), "first card (" + first + ") opens #steps-quotes-" + first);
  await page.goBack(); ok(await hashIs(page, "#steps-quotes"), "back returns to #steps-quotes");
  // the way-back pill: hidden at tier 1, offered from tier 3
  await page.evaluate(() => { location.hash = "#steps-extract-sleep"; }); await until(page, () => document.querySelector("#s7-body .s7page")?.dataset.page === "extract");
  ok(await page.evaluate(() => document.getElementById("s7pill").hidden && !document.querySelector('#s7-body [data-view-go="extract"]').offsetParent), "at tier 1 the pill and the full-site link are hidden");
  await page.keyboard.press("3");
  await openJob(page, '#s7-body [data-view-go="extract"]');
  const go = page.locator('#s7-body [data-view-go="extract"]'); await go.scrollIntoViewIfNeeded(); await go.click();
  ok(await hashIs(page, "#extract"), "“open in the full site” goes to #extract");
  ok(await until(page, () => !document.getElementById("s7pill").hidden), "pill shown at tier 3");
  await page.click("#s7pill");
  ok(await hashIs(page, "#steps-extract-sleep"), "pill returns to #steps-extract-sleep");
  await page.click("#t-full");
  ok(await hashIs(page, "#home"), "full site goes to #home");
  ok(await store(page, "lf7-on") === "0", "lf7-on is 0");
  ok(await page.evaluate(() => document.getElementById("s7pill").hidden), "pill hidden again");
  // “Read it in the play” from a Step by step quotation card remembers its scene
  await page.evaluate(() => { location.hash = "#steps-quotes-vaulting"; }); await until(page, () => document.querySelector("#s7-body .s7page")?.dataset.page === "quotes-one");
  await page.keyboard.press("3");
  const rd = page.locator("#s7-body [data-s7read]"); const sc = await rd.getAttribute("data-s7read"); await rd.scrollIntoViewIfNeeded(); await rd.click();
  ok(await hashIs(page, "#read-" + sc) && await store(page, "lf-read") === sc, "“Read it in the play” opens #read-" + sc + " and lf-read is " + sc);
}
// ---------- J6: keyboard dialogues ----------
async function j6(page) {
  await page.focus("body").catch(() => {}); await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.keyboard.press("?");
  ok((await open(page)).join() === "dlg-help", "? opens help");
  await page.keyboard.press("Escape"); ok(!(await open(page)).length, "Escape closes it");
  await page.focus("#t-help"); await page.keyboard.press("Enter");
  ok((await open(page)).join() === "dlg-help", "Enter on Help opens it");
  await page.keyboard.press("Escape");
  ok(!(await open(page)).length && await until(page, () => document.activeElement.id === "t-help"), "Escape closes it and focus returns to Help");
  // search
  await page.evaluate(() => document.activeElement.blur()); await page.keyboard.press("/");
  ok((await open(page)).join() === "dlg-search" && await activeId(page) === "srch", "/ opens search with focus in the box");
  await page.keyboard.type("dagger");
  ok(await until(page, () => !!document.querySelector("#srch-res button.srch-it")), "typing “dagger” gives results");
  await page.keyboard.press("Escape"); await page.keyboard.press("Escape");
  ok(!(await open(page)).length, "Escape twice closes search (the first clears the box)");
  // reading
  await page.evaluate(() => { location.hash = "#read-1.3"; }); await hashIs(page, "#read-1.3"); await page.waitForSelector('#rd-text .rl[data-r="2"]');
  await page.focus('#rd-text .rl[data-r="2"]'); await page.keyboard.press("Enter");
  ok(await page.isVisible("#rd-bar"), "Enter on a line opens the bar");
  await page.focus('#rd-text .rl[data-r="2"]'); await page.keyboard.press("Escape");
  ok(await until(page, () => document.getElementById("rd-bar")?.hidden === true && !document.querySelector("#rd-text .rl.sel")), "Escape on the line clears the selection and hides the bar");
  await page.focus('#rd-text .rl[data-r="2"]'); await page.keyboard.press("Enter");
  ok(await page.isVisible("#rd-bar"), "Enter selects the line again");
  await page.focus('#rd-bar [data-rb="explode"]'); await page.keyboard.press("Enter");
  ok(await until(page, () => document.getElementById("dlg-explode").open), "Enter on Explode opens its dialogue");
  await page.keyboard.press("Escape");
  ok(!(await open(page)).length && await until(page, () => document.activeElement.dataset.rb === "explode"), "Escape closes it and focus returns to Explode");
  await page.focus("#rd-title"); await page.keyboard.press("ArrowRight");
  ok(await hashIs(page, "#read-1.4"), "ArrowRight on the title goes to #read-1.4");
  // saved work
  await page.focus("#t-display"); await page.keyboard.press("Enter");
  await page.focus("#display-panel [data-sw-open]"); await page.keyboard.press("Enter");
  ok(await until(page, () => document.getElementById("dlg-sw").open), "Enter on Saved work opens its dialogue");
  await page.keyboard.press("Escape");
  ok(!(await open(page)).length && await until(page, () => document.activeElement.id === "t-display"), "Escape closes it and focus returns to Display");
  // search opened with the button: Enter on “3.4” goes to #e16 and the dialogue stays closed
  await page.evaluate(() => { location.hash = "#home"; }); await hashIs(page, "#home");
  await page.click("#t-search"); await page.keyboard.type("3.4"); await page.keyboard.press("Enter");
  ok(await hashIs(page, "#e16"), "Enter on “3.4” in search goes to #e16");
  await page.waitForTimeout(400);   // a reopening would come after the jump
  ok(!(await open(page)).length && await activeId(page) === "t-search", "search stays closed and focus returns to the Search button");
}

// ---------- J7: a deep-linked scene is remembered; a gloss near the bottom of a phone screen ----------
async function j7(page) {
  ok(await store(page, "lf-read") === "2.2", "a deep link to #read-2.2 sets lf-read");
  await page.click("#home-btn"); await page.reload(); await page.waitForSelector("#tab-read", { state: "attached" });
  await nav(page, "read");
  const T22 = await page.evaluate(() => window.__x.PLAY[window.__x.SCI["2.2"]].t);
  ok(await hashIs(page, "#read-2.2") && await until(page, t => document.getElementById("rd-title")?.textContent.trim() === t, T22), "after a reload the Play tab reopens 2.2");
  // tap mode: put a glossed word 40px above the bottom edge, then click it
  const gw = page.locator('#rd-text .gw[data-gw="6"]'); await gw.scrollIntoViewIfNeeded(); await settle(page);
  const wb = await gw.boundingBox(); await page.mouse.wheel(0, wb.y - (844 - 40)); await settle(page);
  await gw.click();
  const g = () => page.evaluate(() => { const p = document.getElementById("gpop"), w = document.querySelector('#rd-text .gw[data-gw="6"]').getBoundingClientRect(), r = p.getBoundingClientRect(); return { hidden: p.hidden, top: r.top, bottom: r.bottom, wt: w.top, ih: innerHeight }; });
  let r = await g();
  ok(!r.hidden && r.top >= 0 && r.bottom <= r.ih && r.bottom <= r.wt, `the popover opens above the word, on screen (${Math.round(r.top)}–${Math.round(r.bottom)} of ${r.ih})`);
  await page.mouse.wheel(0, 150); await settle(page); r = await g();
  ok(!r.hidden, "a small scroll keeps the popover open");
  await page.mouse.wheel(0, 2000); await settle(page); r = await g();
  ok(r.hidden, "scrolling the word off screen closes it");
  // margin mode on a phone: the glossary sits below the play, so a tap must not jump the page there
  await readTools(page); await page.click('[data-rgl="margin"]'); await settle(page);
  const m = page.locator('#rd-text .gw[data-gw="6"]'); await m.scrollIntoViewIfNeeded(); await settle(page);
  const y0 = await page.evaluate(() => scrollY); await m.click(); await settle(page);
  ok(await page.evaluate(y => Math.abs(scrollY - y) < 4 && !document.getElementById("gpop").hidden, y0), "margin mode at 390px: the page stays put and the popover shows");
}

// ---------- J8: the visible Search control, and search results in context ----------
// Baseline .bar heights (origin/main, version 61, fonts blocked as in this run, height 900): 196.6 px at 1360 and above, 237 at 1355 down to 1280, 279.5 at 1200 down to 981, 368 at 390 (before the phone Menu; with it 215 at 390, fonts blocked). The control may not make the bar taller.
const BAR_BASE = [[1440, 196.6], [1400, 196.6], [1380, 196.6], [1366, 196.6], [1360, 196.6], [1355, 237], [1345, 237], [1280, 237], [1200, 279.5], [1100, 279.5], [981, 279.5]];
async function j8(page) {
  const w = page.viewportSize().width, base = w >= 1000 ? 237 : w < 641 ? 230 : 215;   // 230 on phones: the toolbar's tap targets are 40px (21-legible.css)
  const bh = await page.evaluate(() => document.querySelector(".bar").getBoundingClientRect().height);
  ok(bh <= base + 2, `the toolbar is no taller than before at ${w}px (${bh.toFixed(1)} px, baseline ${base})`);
  if (w < 641) ok(bh <= 368 - 100, `on a phone the toolbar is at least 100px lower than the old 368px (${bh.toFixed(1)} px)`);
  const b = await page.evaluate(() => { const e = document.getElementById("t-search"); return { pill: e.classList.contains("srch-pill"), pop: e.getAttribute("aria-haspopup"), keys: e.getAttribute("aria-keyshortcuts"), name: e.textContent.replace(/\s+/g, " ").trim(), hint: getComputedStyle(e.querySelector(".srch-hint")).display, kbd: getComputedStyle(e.querySelector("kbd")).display, svg: getComputedStyle(e.querySelector("svg")).display }; });
  ok(b.pill && b.pop === "dialog" && b.keys === "/", "the Search button is a pill that announces a dialogue and the / shortcut");
  ok(b.hint === "none" && (w >= 1200 && w <= 1344 ? b.kbd !== "none" : b.kbd === "none"), `the / key shows only from 1200 to 1344px, and the hint words stay hidden so the tools fit one row (${w}px)`);
  if (w >= 1000) {   // the bar is as tall as on main at every width in between, not only at 1280
    const hs = [];
    for (const [vw, bb] of BAR_BASE) { await page.setViewportSize({ width: vw, height: 900 }); const h = await page.evaluate(() => new Promise(r => requestAnimationFrame(() => r(document.querySelector(".bar").getBoundingClientRect().height)))); if (h > bb + 2) hs.push(`${vw}px: ${h.toFixed(1)} > ${bb}`); }
    await page.setViewportSize({ width: w, height: 900 });
    ok(!hs.length, "the toolbar is no taller than main at 1440, 1400, 1380, 1366, 1360, 1355, 1345, 1280, 1200, 1100 and 981px" + (hs.length ? " (" + hs.join("; ") + ")" : ""));
  }
  ok(w > 640 ? b.svg !== "none" : b.svg === "none" && b.name.startsWith("Search"), w > 640 ? "the magnifier shows above 640px" : "on a phone the button keeps its plain footprint (no magnifier)");
  // type-through: a character typed on the focused button opens search with it
  await page.focus("#t-search"); await page.keyboard.press("b");
  ok(await until(page, () => document.getElementById("dlg-search").open && document.activeElement.id === "srch"), "typing b on the Search button opens search with focus in the box");
  ok(await page.inputValue("#srch") === "b", "the box holds exactly the typed character");
  await page.keyboard.type("lood");
  ok(await page.inputValue("#srch") === "blood", "typing carries on after it");
  await page.keyboard.press("Escape"); await page.keyboard.press("Escape");
  ok(!(await open(page)).length && await until(page, () => document.activeElement.id === "t-search"), "Escape closes search and focus returns to the Search button");
  await page.focus("#t-search"); await page.keyboard.press("/");
  ok(await until(page, () => document.getElementById("dlg-search").open) && await page.inputValue("#srch") === "", "/ on the button opens an empty box");
  await page.keyboard.press("Escape");
  // results in context
  const search = async q => {   // open search if needed, put q in the box, wait for the results
    if (!(await open(page)).length) await page.click("#t-search");
    // openSearch refocuses the box and moves the caret 30 ms after opening; filling before that timer fires can leave the old text in the box. Wait for the box to be focused, let the timer settle, then fill and confirm the value (retrying once more if it is not exactly q).
    await until(page, () => document.activeElement && document.activeElement.id === "srch");
    await page.waitForTimeout(80);
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => document.querySelectorAll("#srch-res .srch-n, #srch-res .srch-empty").forEach(e => e.remove()));   // so the wait below cannot be satisfied by the previous search
      await page.fill("#srch", "");
      await page.fill("#srch", q);
      if (await page.inputValue("#srch") === q) break;
      await page.waitForTimeout(80);
    }
    await until(page, () => !!document.querySelector("#srch-res .srch-n, #srch-res .srch-empty"));
  };
  const lineResults = () => page.evaluate(() => [...document.querySelectorAll("#srch-res .srch-line")].map(e => ({ t: e.querySelector("b").textContent, s: e.querySelector(".srch-s").textContent, a: e.dataset.sgo, before: e.querySelector(".srch-before")?.textContent ?? null, after: e.querySelector(".srch-after")?.textContent ?? null })));
  await search("sleep");
  let L = await lineResults();
  const whole = L.map(r => /\bsleep\b/i.test(r.t)), lastWhole = whole.lastIndexOf(true), firstOther = whole.indexOf(false);
  ok(L.length > 20 && lastWhole >= 0 && firstOther > lastWhole, `sleep: every whole-word Line result comes before sleepy, asleep or sleeping (${whole.filter(Boolean).length} whole, ${L.length} in all)`);
  ok(L.slice(0, lastWhole + 1).some(r => r.t.startsWith("And yet I would not sleep.") && r.s.endsWith("(2.1)")), "sleep: the 2.1 line “And yet I would not sleep.” is in the first group");
  ok(L.every(r => !/\d\.\d+\.\d/.test(r.s)) && L.every(r => /^[^·]+ · Act \d, Scene \d \(\d\.\d+\)$/.test(r.s)), "sleep: no Line result shows a line number, only speaker, act and scene");
  ok(await page.evaluate(() => !!document.querySelector("#srch-res .srch-line mark")), "sleep: the word is marked in the line");
  await search("Macbeth does murder sleep");
  L = await lineResults();
  const hit = L.find(r => r.t.startsWith("Macbeth does murder sleep"));
  ok(!!hit && hit.s === "Macbeth · Act 2, Scene 2 (2.2)", "“Macbeth does murder sleep” gives its line with “Macbeth · Act 2, Scene 2 (2.2)”" + (hit ? "" : " (no Line result)"));
  if (hit) {
    const [, si, ri] = hit.a.split(":").map(Number);
    const nb = await page.evaluate(([si, ri]) => { const B = window.__x.LBS[si], j = B.findIndex(l => l.ri === ri); return { b: B[j - 1]?.p, a: B[j + 1]?.p, t: B[j].p, sp: [B[j - 1]?.lab, B[j].lab, B[j + 1]?.lab] }; }, [si, ri]);
    ok(hit.t === nb.t && hit.before === "Before: " + nb.b && hit.after === "After: " + nb.a, "its before and after are the neighbouring lines of the play, word for word");
    const o = await page.evaluate(() => { const e = document.querySelector("#srch-res .srch-line"), r = n => e.querySelector(n).getBoundingClientRect().top, kids = [...e.children].map(c => c.tagName + "." + c.className); return { dom: kids, order: [r(".srch-s"), r(".srch-before"), r("b"), r(".srch-after")] }; });
    ok(o.dom.join() === "SPAN.mono,B.,SPAN.srch-s,SPAN.srch-ctx srch-before,SPAN.srch-ctx srch-after", "in the page order a screen reader gets the line first, then who and where, then the lines either side");
    ok(o.order.every((v, i, a) => !i || v > a[i - 1]), "on screen it reads: who and where, the line before, the line, the line after");
    await page.click("#srch-res .srch-line");
    ok(await hashIs(page, "#read-2.2"), "clicking it opens the Play tab at 2.2");
    ok(await until(page, ri => !!document.querySelector('#rd-text .rl.flash[data-r="' + ri + '"]'), ri), "the line is flashed in the scene");
    ok(await until(page, ri => document.activeElement?.dataset?.r === String(ri) && document.activeElement.classList.contains("rl"), ri), "and keyboard focus is on that line");
    ok(!(await open(page)).length, "the search dialogue has closed");
  }
  // a bank quotation opens the line it starts in, not just the scene
  await search("stars hide your fires");
  const q1 = await page.evaluate(() => { const e = [...document.querySelectorAll("#srch-res .srch-it")].find(x => x.querySelector(".mono").textContent === "Quotation"); const a = e && e.dataset.sgo, [, si, ri] = a ? a.split(":").map(Number) : []; return e ? { a, si, row: window.__x.PLAY[si]?.r[ri]?.[1], sc: window.__x.SCI["1.4"], t: e.querySelector("b").textContent } : null; });
  ok(!!q1 && q1.a.startsWith("read:" + q1.sc + ":") && q1.row.includes("Stars, hide your fires") && q1.t.startsWith("‘Stars, hide your fires"), "stars hide your fires: the Quotation result opens the line in 1.4 that holds it");
  await page.click("#srch-res .srch-it:has(.mono:text-is('Quotation'))");
  ok(await hashIs(page, "#read-1.4") && await until(page, () => document.activeElement?.classList.contains("rl") && /Stars, hide your fires/.test(document.activeElement.textContent)), "clicking it opens #read-1.4 with focus on that line");
  // several lines hold the quotation: the one its speaker says is opened, not the first
  await search("Hail, King of Scotland");
  const q2 = await page.evaluate(() => { const e = [...document.querySelectorAll("#srch-res .srch-it")].find(x => x.querySelector(".mono").textContent === "Quotation" && x.querySelector("b").textContent.startsWith("‘Hail, King of Scotland")); const a = e && e.dataset.sgo, [, si, ri] = a ? a.split(":").map(Number) : []; const L = a ? window.__x.LBS[si].find(l => l.ri === ri) : null; return e ? { si, sc: window.__x.SCI["5.9"], lab: L && L.lab, p: L && L.p } : null; });
  ok(!!q2 && q2.si === q2.sc && /^all\b/i.test(q2.lab) && /Hail, King of Scotland/.test(q2.p), "Hail, King of Scotland (All): the Quotation result opens the line spoken by All in 5.9, not Macduff’s earlier one" + (q2 ? " (" + q2.lab + ")" : ""));
  // accents are folded, and the result still shows the exact text of the play
  await search("weird");
  const wd = await page.evaluate(() => { const r = [...document.querySelectorAll("#srch-res .srch-line")]; return { n: r.length, ok: r.every(e => /we[iï]rd/i.test(e.querySelector("b").textContent)), acc: r.some(e => e.querySelector("b").textContent.includes("weïrd")), mark: r.some(e => /^we[iï]rd/i.test(e.querySelector("b mark")?.textContent || "")) }; });
  const wdDiag = wd.n > 0 ? "" : await page.evaluate(() => JSON.stringify({ q: document.getElementById("srch").value, open: document.getElementById("dlg-search").open, res: document.getElementById("srch-res").textContent.slice(0, 160) }));
  ok(wd.n > 0 && wd.ok && wd.acc, `weird: Line results for weïrd, shown with the play’s own spelling (${wd.n} found)${wdDiag}`);
  ok(wd.mark, "weird: the accented word is marked in the line");
  await search("weïrd");
  ok(await page.evaluate(() => document.querySelectorAll("#srch-res .srch-line").length > 0), "weïrd typed with its accent finds the same lines");
  await search("blessèd");
  ok(await page.evaluate(() => [...document.querySelectorAll("#srch-res .srch-line b")].some(e => /blessed/i.test(e.textContent))), "blessèd typed with its accent finds the play’s “blessed” line");
  // short words are marked as whole words only
  await search("a dagger");
  ok(await page.evaluate(() => { const ms = [...document.querySelectorAll("#srch-res .srch-line b mark")].filter(m => m.textContent.toLowerCase() === "a"); return ms.length > 0 && ms.every(m => !/[A-Za-z]$/.test(m.previousSibling?.textContent || "") && !/^[A-Za-z]/.test(m.nextSibling?.textContent || "")); }), "a dagger: the word a is marked only as a whole word, not inside air-drawn or other words");
  // a very long prose line: clamped on screen, a short name for a screen reader, and clicking still opens the exact line
  await search("porter of Hell Gate");
  const pl = await page.evaluate(() => { const e = [...document.querySelectorAll("#srch-res .srch-line")].find(x => x.querySelector("b").textContent.startsWith("Here’s a knocking indeed")); if (!e) return null; const b = e.querySelector("b"), lh = parseFloat(getComputedStyle(b).lineHeight); return { clamp: getComputedStyle(b).webkitLineClamp, h: b.getBoundingClientRect().height, lh, full: b.textContent.length, label: e.getAttribute("aria-label"), a: e.dataset.sgo }; });
  ok(!!pl && pl.clamp === "4" && pl.h <= pl.lh * 4.5 && pl.full > 900, "porter: the 1,000-character prose line is clamped to about four lines" + (pl ? ` (${pl.h.toFixed(0)} px, line ${pl.lh.toFixed(0)} px)` : ""));
  ok(!!pl && /^Line, Porter, Act 2, Scene 3: Here’s a knocking indeed/.test(pl.label) && pl.label.length <= 150 && pl.label.endsWith("…"), "porter: the Line button’s name is speaker, act and scene, then the line cut at about 120 characters" + (pl ? ` (${pl.label.length} characters)` : ""));
  if (pl) {
    await page.click("#srch-res .srch-line:has(b:text-matches('^Here’s a knocking'))");
    const [, si, ri] = pl.a.split(":").map(Number);
    ok(await until(page, ([si, ri]) => document.activeElement?.dataset?.r === String(ri) && document.activeElement.classList.contains("rl") && /Here’s a knocking indeed/.test(document.activeElement.textContent), [si, ri]), "porter: clicking it opens the exact line in the scene and focuses it");
  }
  await search("sleep");
  ok(await page.evaluate(() => { const e = document.querySelector("#srch-res .srch-line"); return e.getAttribute("aria-label").startsWith("Line, ") && !e.getAttribute("aria-label").includes(e.querySelector(".srch-before")?.textContent.replace(/^Before: /, "") || "\u0000"); }), "the name leaves out the lines either side");
  // a key extract line that is simply a line of the play is not listed twice
  await search("is this a dagger");
  const dg = await page.evaluate(() => { const rows = [...document.querySelectorAll("#srch-res .srch-it")].map(e => ({ k: e.querySelector(".mono").textContent, t: e.querySelector("b").textContent })); const lines = rows.filter(r => r.k === "Line").map(r => r.t); return { lines: lines.length, dup: rows.filter(r => r.k === "Key extract line" && lines.includes(r.t)).length }; });
  ok(dg.lines > 0 && dg.dup === 0, "is this a dagger: a Line result, and no Key extract line repeating it");
  // nothing found: a helpful message, spoken too
  await search("zzqx");
  ok(await text(page, "#srch-res .srch-empty") === "Nothing found for ‘zzqx’. Check the spelling, or try part of the word: sleep also finds sleeping, asleep and sleepy. For a scene, type its number, such as 2.2.", "zzqx: the nothing-found message names the search and says what to try");
  ok(await until(page, () => /^Nothing found for ‘zzqx’/.test(document.getElementById("srch-live").textContent)), "zzqx: the live region says it too");
  await search("so");
  ok(await page.evaluate(() => !document.querySelector("#srch-res .srch-line")), "a two-letter search does not search the lines of the play");
  await search("zq");
  ok(/Type at least three letters to search the lines of the play\./.test(await page.evaluate(() => document.getElementById("srch-res").textContent)), "zq: nothing found, and it says three letters are needed for the lines");
  await search("sea");
  ok(await page.evaluate(() => { const l = [...document.querySelectorAll("#srch-res .srch-line b")].map(e => e.textContent); return l.length > 0 && l.every(t => /\bsea\b/i.test(t)); }), "sea: a three-letter search finds the whole word only (no season, seat or search)");
  // a very common word: the Word hunt is offered
  await search("that");
  ok(await page.isVisible(".srch-more") && await page.evaluate(() => !document.querySelector(".srch-more").classList.contains("srch-it")), "that: more results than are shown, so the Word hunt is offered");
  await page.click(".srch-more");
  ok(await until(page, () => document.getElementById("wh-in")?.value === "that") && !(await open(page)).length, "it opens the Word hunt with “that” in the box, and search has closed");
  // Year 9: the lines of the play are still searchable, but not the GCSE extracts
  await year(page, 9);
  await search("extract");
  ok(await page.evaluate(() => ![...document.querySelectorAll("#srch-res [data-sgo]")].some(e => /^extract:|^view:extract$/.test(e.dataset.sgo))), "Year 9: “extract” offers no extract results");
  await search("sleep");
  ok(await page.evaluate(() => document.querySelectorAll("#srch-res .srch-line").length > 10), "Year 9: “sleep” still gives Line results");
}

// ---------- J9: the place marker in the play reader ----------
async function j9(page, calm) {
  const narrow = await page.evaluate(() => innerWidth <= 640);
  if (calm) {
    await page.click("#t-display"); await page.click("#t-calm"); await page.click("#t-display");
    ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on");
  }
  await page.waitForSelector("#rd-text .rl");
  const to = async (sel, off) => { await page.evaluate(([sel, off]) => { const r = document.querySelector(sel).getBoundingClientRect(); scrollTo({ top: r.top + scrollY - (off == null ? innerHeight / 2 : off), behavior: "instant" }); }, [sel, off]); await settle(page); await page.waitForTimeout(250); };
  const mk = () => page.evaluate(() => {
    const w = document.querySelector(".rd-where"), p = w.firstElementChild, r = p.getBoundingClientRect(), bar = document.querySelector(".bar").getBoundingClientRect();
    const rss = [...document.querySelectorAll("#rd-text .rs")].filter(e => e.getBoundingClientRect().top <= r.bottom), last = rss[rss.length - 1];
    const vig = [...document.querySelectorAll(".view:not([hidden]) .vig-svg")][0];
    return { on: w.classList.contains("on"), vis: getComputedStyle(w).visibility, op: getComputedStyle(w).opacity, txt: p.textContent, w: p.querySelector(".w") ? p.querySelector(".w").textContent.replace(/^ · /, "") : "",
      want: last ? last.firstChild.nodeValue.trim() : "", top: r.top, bottom: r.bottom, barBottom: bar.bottom, strip: document.getElementById("reach").getBoundingClientRect().bottom, vigBottom: vig ? vig.getBoundingClientRect().bottom : null,
      tVis: getComputedStyle(p.querySelector(".t")).display, hs: document.documentElement.scrollWidth > innerWidth, aria: w.getAttribute("aria-hidden"), z: getComputedStyle(w).zIndex };
  });
  ok(await page.evaluate(() => !!document.querySelector(".rd-page > .rd-where + #rd-text")), "the marker sits directly before the text, inside the leaf");
  await page.waitForSelector(".rd-where .t", { state: "attached" });
  let m = await mk();
  ok(m.aria === "true" && !m.on && m.vis === "hidden", "at the top of the scene the marker is hidden from view and from screen readers");
  await to('#rd-text .rl[data-r="60"]'); m = await mk();
  ok(m.on && m.vis === "visible" && m.op === "1", "scrolled into the scene, the marker shows");
  ok(m.txt.includes("Act I · Scene 3"), "it names the act and scene: " + m.txt);
  ok(m.w !== "" && m.w === m.want, `it names the speaker the text has reached: ${m.w}`);
  ok(Math.abs(m.top - (narrow ? m.strip : m.barBottom)) < 2 && (!narrow || m.strip > 0), `it sits under the ${narrow ? "strip with Menu, Search and Top" : "toolbar"} (${Math.round(m.top)}, that ends ${Math.round(narrow ? m.strip : m.barBottom)})`);
  ok(m.vigBottom == null || m.vigBottom <= m.top + 1, "the illustration is not under it");
  ok(narrow ? m.tVis === "none" : m.tVis !== "none", narrow ? "the scene title is dropped on a phone" : "the scene title is shown");
  ok(!m.hs && Number(m.z) < 40, "no sideways scroll, and it stays below the toolbar (z-index " + m.z + ")");
  // learn lines as Macbeth: the marker never shows hidden line text
  await readTools(page); await page.selectOption("#rd-cue", "macbeth"); await settle(page);
  await to('#rd-text .rl:nth-of-type(40)'); await to('#rd-text .rl:nth-of-type(80)'); m = await mk();
  const hidden = await page.evaluate(() => [...document.querySelectorAll("#rd-text .rl.cue-hide .rt")].map(e => e.textContent.trim()).filter(t => t.length > 3));
  ok(hidden.length > 0, "learn-lines mode hides some lines");
  ok(m.on && m.txt.includes("Act I · Scene 3") && m.w === m.want, "with Learn lines on, the marker still updates: " + m.txt);
  ok(hidden.every(t => !m.txt.includes(t)), "and shows none of the hidden line text");
  await readTools(page); await page.selectOption("#rd-cue", ""); await settle(page);
  // the next scene
  await to('#rd-text .rl:nth-of-type(20)'); await to(".rd-turn", 10);
  // the marker gives way to whichever comes first: the Next step block (.ns12) or the Next scene buttons
  m = await mk(); const tt = await page.evaluate(() => (document.querySelector(".ns12") || document.querySelector(".rd-turn")).getBoundingClientRect().top);
  // on a tall window the page ends before the buttons can pass the marker: then it must at least stay clear of them
  ok(tt < m.bottom ? !m.on : m.on && m.bottom <= tt + 1, `at the foot the marker is gone or clear of the Next scene buttons (buttons ${Math.round(tt)}, marker ends ${Math.round(m.bottom)}, ${m.on ? "on" : "off"})`);
  await page.click(".rd-turn .btn.red"); await settle(page);
  ok(await hashIs(page, "#read-1.4"), "the Next scene button opens #read-1.4");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" })); await settle(page); await page.waitForTimeout(150); m = await mk();
  ok(!m.on && m.vis === "hidden", "back at the top of the new scene the marker is off");
  await to('#rd-text .rl:nth-of-type(30)'); m = await mk();
  ok(m.on && m.txt.includes("Scene 4") && !m.txt.includes("Scene 3"), "reading on, it says Scene 4: " + m.txt);
  await page.emulateMedia({ media: "print" });
  ok(await page.evaluate(() => getComputedStyle(document.querySelector(".rd-where")).display) === "none", "in print the marker is not shown");
  await page.emulateMedia({ media: "screen" });
  // a line reached by Shift+Tab, or by a search, stays clear of the toolbar and the place marker (and of the whole-line bar)
  await page.evaluate(() => { location.hash = "#read-1.3"; }); await page.waitForSelector("#rd-text .rl"); await settle(page);
  const clear = () => page.evaluate(() => { const barh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh")) || 0, a = document.activeElement, r = a.getBoundingClientRect(), rb = document.querySelector("#rd-bar"); return { barh, top: r.top, bottom: r.bottom, h: innerHeight, rbTop: rb && !rb.hidden ? rb.getBoundingClientRect().top : null, isRl: a.classList.contains("rl"), r: a.dataset.r }; });
  const rowsN = await page.evaluate(() => document.querySelectorAll("#rd-text .rl").length);
  await page.evaluate(() => document.querySelectorAll("#rd-text .rl")[80].focus());
  await page.evaluate(() => { const r = document.querySelectorAll("#rd-text .rl")[79].getBoundingClientRect(); const bh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh")) || 0; scrollTo({ top: scrollY + r.top - bh - 4, behavior: "instant" }); }); await settle(page);
  await page.keyboard.press("Shift+Tab"); await settle(page); await page.waitForTimeout(150);
  let c = await clear();
  ok(rowsN > 100 && c.isRl && c.r !== undefined, "Shift+Tab lands on a line mid-1.3 (" + rowsN + " lines, data-r " + c.r + ")");
  ok(c.top >= c.barh + 30 - 1, `the line reached by Shift+Tab is clear of the toolbar and place marker (top ${Math.round(c.top)}, needs ${Math.round(c.barh + 30)})`);
  // select a line (opens the whole-line bar), put the next line under the bar, and Tab onto it
  await page.evaluate(() => { const e = document.querySelectorAll("#rd-text .rl")[80]; e.focus(); }); await page.keyboard.press("Enter"); await until(page, () => document.documentElement.classList.contains("has-sel"));
  await page.evaluate(() => { const r = document.querySelectorAll("#rd-text .rl")[81].getBoundingClientRect(); scrollTo({ top: scrollY + r.bottom - innerHeight + 4, behavior: "instant" }); }); await settle(page);
  await page.evaluate(() => document.querySelectorAll("#rd-text .rl")[80].focus({ preventScroll: true })); await page.keyboard.press("Tab"); await settle(page); await page.waitForTimeout(150);
  c = await clear();
  ok(c.isRl && c.rbTop != null && c.bottom <= c.rbTop + 1, `a line reached by Tab stays above the whole-line bar (bottom ${Math.round(c.bottom)}, bar top ${Math.round(c.rbTop)})`);
  await page.keyboard.press("Escape"); await page.evaluate(() => document.activeElement && document.activeElement.blur());
  // a search jump to a line in the middle of the scene
  const tgt = await page.evaluate(() => { const B = window.__x.LBS[window.__x.PLAY.findIndex(s => s.id === "1.3")], L = B[Math.floor(B.length * 0.6)]; return { ri: L.ri, q: L.p.split(" ").slice(0, 6).join(" ") }; });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" })); await settle(page);
  await page.click("#t-search"); await page.fill("#srch", tgt.q);
  await until(page, () => !!document.querySelector("#srch-res .srch-line"));
  const hitSel = `#srch-res .srch-line[data-sgo$=":${tgt.ri}"]`;
  const has = await page.$(hitSel);
  if (has) await page.click(hitSel); else await page.click("#srch-res .srch-line");
  await until(page, () => !document.getElementById("dlg-search").open);
  await until(page, ri => { const e = document.querySelector('#rd-text .rl[data-r="' + ri + '"]'); return !!e && e.getBoundingClientRect().top < innerHeight; }, tgt.ri);   // the jump scrolls a moment after the scene draws
  await settle(page); await page.waitForTimeout(300);
  const j = await page.evaluate(([ri]) => { const e = document.querySelector('#rd-text .rl[data-r="' + ri + '"]'), barh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh")) || 0, rb = document.querySelector("#rd-bar"); return { top: e.getBoundingClientRect().top, barh, h: innerHeight, flash: e.classList.contains("flash"), inView: e.getBoundingClientRect().bottom <= innerHeight }; }, [tgt.ri]);
  ok(has != null && j.top >= j.barh + 30 - 1 && j.inView, `a search jump puts the line clear of the toolbar and place marker (top ${Math.round(j.top)}, needs ${Math.round(j.barh + 30)}${has ? "" : "; target line not first result"})`);
}

// ---------- J10: select words in the play (#rd-pick) ----------
async function j10(page, calm) {
  const w = page.viewportSize().width, narrow = w <= 640;
  if (calm) {
    await page.click("#t-display"); await page.click("#t-calm"); await page.click("#t-display");
    ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on");
  }
  await page.waitForSelector("#rd-text .rl");
  const pickState = () => page.evaluate(() => {
    const e = document.querySelector("#rd-pick"), bar = document.querySelector(".bar").getBoundingClientRect();
    if (!e) return { shown: false, nsel: document.querySelectorAll("#rd-text .rl.sel").length, rbHidden: !document.querySelector("#rd-bar") || document.querySelector("#rd-bar").hidden };
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e), shown = !e.hidden && cs.visibility !== "hidden" && cs.display !== "none" && r.width > 0;
    const g = getSelection(), sr = g.rangeCount && !g.isCollapsed ? [...g.getRangeAt(0).getClientRects()].filter(x => x.width > 0) : [];
    return { shown, top: r.top, bottom: r.bottom, left: r.left, right: r.right, barBottom: bar.bottom, vw: innerWidth, vh: innerHeight, hs: document.documentElement.scrollWidth > innerWidth,
      selTop: sr.length ? sr[0].top : null, selBottom: sr.length ? sr[sr.length - 1].bottom : null, nsel: document.querySelectorAll("#rd-text .rl.sel").length,
      rbHidden: !document.querySelector("#rd-bar") || document.querySelector("#rd-bar").hidden, role: e.getAttribute("role"), label: e.getAttribute("aria-label"),
      btns: [...e.querySelectorAll("button[data-rdp]")].map(b => b.dataset.rdp + ":" + b.textContent.trim()), z: cs.zIndex, pos: cs.position, trans: cs.transitionDuration };
  });
  // select the exact words in a line of the scene, through a Range over its text nodes
  const selectWords = (phrase, nth, ds, de) => page.evaluate(([phrase, nth, ds, de]) => {
    const rows = [...document.querySelectorAll("#rd-text .rl .rt")].filter(rt => rt.textContent.includes(phrase)), rt = rows[nth || 0];
    if (!rt) return false;
    rt.scrollIntoView({ block: "center", behavior: "instant" });
    const tw = document.createTreeWalker(rt, NodeFilter.SHOW_TEXT), nodes = []; let n, full = "";
    while ((n = tw.nextNode())) { nodes.push([n, full.length]); full += n.nodeValue; }
    const i = full.indexOf(phrase), j = i + phrase.length, find = (o, end) => nodes.find(([nd, s]) => end ? o > s && o <= s + nd.nodeValue.length : o >= s && o < s + nd.nodeValue.length);
    const a = find(i, false), b = find(j, true), r = document.createRange();
    r.setStart(a[0], i - a[1] + (ds || 0)); r.setEnd(b[0], j - b[1] + (de || 0));
    const g = getSelection(); g.removeAllRanges(); g.addRange(r); return true;
  }, [phrase, nth, ds, de]);
  const collapse = async () => { await page.evaluate(() => getSelection().removeAllRanges()); await page.waitForTimeout(350); };
  await page.evaluate(() => { location.hash = "#read-1.4"; }); await page.waitForSelector("#rd-text .rl"); await settle(page);
  // 1. words in one line
  ok(await selectWords("Stars, hide your fires"), "a Range is built over “Stars, hide your fires” in 1.4");
  await page.waitForTimeout(300);
  let p = await pickState();
  ok(p.shown && p.role === "toolbar" && /Act 1 Scene 4/.test(p.label || ""), "the selection toolbar shows, role=toolbar, labelled with act and scene (" + p.label + ")");
  ok(p.top >= p.barBottom + 30 - 0.5, `it sits at least 30px under the toolbar (top ${Math.round(p.top)}, bar ends ${Math.round(p.barBottom)})`);
  ok(p.left >= 0 && p.right <= p.vw && p.top >= 0 && p.bottom <= p.vh && !p.hs, "it is fully inside the viewport and there is no sideways scroll");
  ok(p.pos === "absolute" && p.z === "75" && p.trans.split(",").every(x => parseFloat(x) === 0), `it is absolute, z-index ${p.z}, with no transition`);
  const coarse = await page.evaluate(() => matchMedia("(pointer:coarse)").matches);
  ok(coarse ? p.top >= p.selBottom : p.bottom <= p.selTop + 1 || p.top >= p.selBottom, `placed ${p.bottom <= p.selTop + 1 ? "above" : "below"} the selection (${coarse ? "coarse pointer: below expected" : "fine pointer: above expected when there is room"}; selection ${Math.round(p.selTop)}–${Math.round(p.selBottom)}, toolbar ${Math.round(p.top)}–${Math.round(p.bottom)})`);
  ok(!coarse ? p.bottom <= p.selTop + 1 : true, "with a fine pointer it is above the selection");
  ok(p.nsel === 0 && p.rbHidden, "no whole line is selected and the whole-line bar is hidden");
  ok(["copy", "save"].every(k => p.btns.some(b => b.startsWith(k + ":"))) && !p.btns.some(b => b.startsWith("find")), "buttons for several words: Copy with reference, Save (no Find): " + p.btns.join(" | "));
  // Copy
  await page.click('#rd-pick [data-rdp="copy"]');
  ok(await until(page, () => /Copied/.test(document.querySelector('#rd-pick [data-rdp="copy"]').textContent)), "Copy with reference reads Copied");
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
  ok(clip === "‘Stars, hide your fires’ (Macbeth, 1.4)", "clipboard holds ‘Stars, hide your fires’ (Macbeth, 1.4): " + clip);
  p = await pickState(); ok(p.shown && p.nsel === 0, "the toolbar and the words stay selected after Copy (selection survives a button press)");
  // Save
  await page.click('#rd-pick [data-rdp="save"]');
  ok(await until(page, () => document.querySelector('#rd-pick [data-rdp="save"]').textContent.trim() === "Saved"), "Save reads Saved");
  let mine = JSON.parse(await store(page, "lf-mine") || "[]");
  ok(mine.length === 1 && mine[0].t === "Stars, hide your fires" && mine[0].ref === "1.4" && mine[0].sc === "1.4" && /macbeth/i.test(mine[0].sp), "lf-mine[0] is { t: Stars, hide your fires, ref 1.4 } " + JSON.stringify(mine[0]));
  await page.click('#rd-pick [data-rdp="save"]'); await page.waitForTimeout(100);
  ok((await page.textContent('#rd-pick [data-rdp="save"]')).trim() === "Already saved", "saving the same words again says Already saved");
  ok(JSON.parse(await store(page, "lf-mine") || "[]").length === 1, "saving the same words again does not add a duplicate");
  // Collapse
  await collapse(); p = await pickState();
  ok(!p.shown && p.rbHidden, "collapsing the selection hides the toolbar");
  // Escape
  await selectWords("Stars, hide your fires"); await page.waitForTimeout(300);
  ok((await pickState()).shown, "selected again, the toolbar is back");
  await page.evaluate(() => [...document.querySelectorAll("#rd-text .rl")].find(x => x.textContent.includes("Stars, hide your fires")).focus({ preventScroll: true }));
  await page.keyboard.press("Escape"); await page.waitForTimeout(100);
  ok(!(await pickState()).shown, "Escape hides it");
  await collapse();
  // 1b. a drag that starts and ends inside words gives whole words, never part-words
  ok(await selectWords("Stars, hide", 0, 2, -2), "a Range from inside “Stars” to inside “hide”"); await page.waitForTimeout(300);
  await page.click('#rd-pick [data-rdp="copy"]');
  const clipW = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
  ok(clipW === "‘Stars, hide’ (Macbeth, 1.4)", "a drag from inside “Stars” to inside “hide” copies whole words: " + clipW);
  await collapse();
  // 1c. Learn lines: no toolbar when the selection touches a hidden row
  await readTools(page); await page.selectOption("#rd-cue", "macbeth"); await settle(page);
  const hid = await page.evaluate(() => { const h = document.querySelector("#rd-text .rl.cue-hide"); if (!h) return false; const rows = [...document.querySelectorAll("#rd-text .rl")], i = rows.indexOf(h), a = rows.slice(0, i).reverse().find(x => !x.classList.contains("cue-hide") && x.querySelector(".rt") && x.querySelector(".rt").textContent.trim().length > 4) || h;
    h.scrollIntoView({ block: "center", behavior: "instant" }); const r = document.createRange(); r.setStart(a.querySelector(".rt"), 0); r.setEnd(h.querySelector(".rt"), h.querySelector(".rt").childNodes.length); const g = getSelection(); g.removeAllRanges(); g.addRange(r); return a !== h ? "across" : "inside"; });
  ok(!!hid, "Learn lines as Macbeth hides some of his lines in 1.4, and a Range touches one (" + hid + ")");
  await page.waitForTimeout(400);
  ok(!(await pickState()).shown, "with Learn lines on, a selection that touches a hidden line shows no toolbar");
  await readTools(page); await collapse(); await page.selectOption("#rd-cue", ""); await settle(page);
  // 2. one word: Find
  ok(await selectWords("fires"), "a Range over the word “fires”"); await page.waitForTimeout(300);
  p = await pickState();
  ok(p.shown && p.btns.some(b => b.startsWith("find:") && /fires/.test(b)), "one word of 3+ letters offers Find: " + p.btns.join(" | "));
  await page.click('#rd-pick [data-rdp="find"]');
  ok(await until(page, () => window.__x.S.view === "quotes" && !!document.querySelector("#wh-in")), "Find opens the quotations view (Word hunt)");
  ok(await until(page, () => { const i = document.querySelector("#wh-in"); return i && i.value === "fires"; }), "the Word hunt box holds “fires”");
  ok(!(await pickState()).shown, "the toolbar is gone with the view");
  await page.evaluate(() => { location.hash = "#read-1.4"; }); await page.waitForSelector("#rd-text .rl"); await settle(page);
  // 3. a glossed word
  const gl = await page.evaluate(() => { const g = [...document.querySelectorAll("#rd-text .rl .gw")].find(x => x.getBoundingClientRect().height < 40); return g ? g.textContent.trim() : null; });
  ok(!!gl, "the scene has a glossed word: " + gl);
  if (gl) {
    await page.evaluate(g => { const b = [...document.querySelectorAll("#rd-text .rl .gw")].find(x => x.textContent.trim() === g); b.scrollIntoView({ block: "center", behavior: "instant" }); const r = document.createRange(); r.selectNodeContents(b); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }, gl);
    await page.waitForTimeout(300); p = await pickState();
    const gb = p.btns.find(b => b.startsWith("gloss:"));
    ok(p.shown && !!gb && gb.includes("‘" + gl + "’"), "a glossed word offers “Gloss: ‘" + gl + "’”: " + p.btns.join(" | "));
    if (gb) { await page.click('#rd-pick [data-rdp="gloss"]'); ok(await until(page, () => { const g = document.querySelector("#gpop"); return g && !g.hidden; }), "pressing it shows the gloss popover"); await page.keyboard.press("Escape"); }
    await collapse();
  }
  // 4. mouse drag and double-click do not start whole-line selection
  await page.evaluate(() => { const rts = [...document.querySelectorAll("#rd-text .rl .rt")].filter(x => x.textContent.trim().length > 30 && !x.querySelector(".gw")); rts[2].scrollIntoView({ block: "center", behavior: "instant" }); rts[2].closest(".rl").dataset.dragme = "1"; });
  await settle(page);
  const rect = await page.evaluate(() => { const rt = document.querySelector("[data-dragme] .rt"), r = document.createRange(); r.selectNodeContents(rt); const rs = r.getClientRects(), a = rs[0];
    const tn = rt.firstChild, m = /[A-Za-z]{5,}/.exec(tn.nodeValue), wr = document.createRange(); wr.setStart(tn, m.index); wr.setEnd(tn, m.index + m[0].length); const wb = wr.getBoundingClientRect();
    return { x1: a.left + 2, x2: a.left + Math.min(a.width - 2, 160), y: a.top + a.height / 2, wx: wb.left + wb.width / 2, wy: wb.top + wb.height / 2 }; });
  await page.mouse.move(rect.x1, rect.y); await page.mouse.down(); await page.mouse.move((rect.x1 + rect.x2) / 2, rect.y, { steps: 4 }); await page.mouse.move(rect.x2, rect.y, { steps: 4 }); await page.mouse.up();
  await page.waitForTimeout(350); p = await pickState();
  ok(p.shown && p.nsel === 0 && p.rbHidden, "a mouse drag across a line shows the toolbar and does not select the whole line or open the bar");
  await collapse();
  await page.mouse.click(rect.x1 + 1, rect.y); await page.waitForTimeout(150);
  ok((await pickState()).nsel === 1, "a plain click on a line still selects the whole line (bar opens)");
  await page.keyboard.press("Escape"); await collapse();
  await page.mouse.dblclick(rect.wx, rect.wy); await page.waitForTimeout(400); p = await pickState();
  ok(p.nsel === 0 && p.rbHidden, "double-clicking a word does not select the whole line");
  ok(p.shown, "double-clicking a word shows the toolbar");
  await collapse(); await page.evaluate(() => { getSelection().removeAllRanges(); document.querySelector("[data-dragme]")?.removeAttribute("data-dragme"); });
  // 5. keyboard: Tab to the toolbar, Escape back
  await selectWords("Stars, hide your fires"); await page.waitForTimeout(300);
  await page.evaluate(() => { const rt = [...document.querySelectorAll("#rd-text .rl")].find(x => x.textContent.includes("Stars, hide your fires")); rt.focus({ preventScroll: true }); });
  await page.keyboard.press("Tab");
  ok(await page.evaluate(() => document.activeElement.closest("#rd-pick") && document.activeElement.matches("[data-rdp]")), "Tab from the line moves focus to the first toolbar button");
  await page.keyboard.press("ArrowRight");
  ok(await page.evaluate(() => document.activeElement.dataset.rdp === "save" || document.activeElement.dataset.rdp === "copy"), "arrow keys move between buttons");
  await page.keyboard.press("Shift+Tab");
  ok(await page.evaluate(() => document.activeElement.classList.contains("rl") && document.activeElement.textContent.includes("Stars, hide your fires")), "Shift+Tab returns focus to the line where the selection starts");
  await page.keyboard.press("Tab"); await page.keyboard.press("Tab");
  ok(await page.evaluate(() => !!document.activeElement.closest("#rd-text")), "a second Tab from the toolbar keeps focus in the reader, not the page or skip link");
  await page.keyboard.press("Tab"); await page.keyboard.press("Escape"); await page.waitForTimeout(100);
  ok(!(await pickState()).shown && await page.evaluate(() => document.activeElement.classList.contains("rl")), "Escape hides the toolbar and focus returns to the line");
  await collapse();
  // 6. whole-line route: Enter on a line, then Copy with reference
  await page.evaluate(() => { const rl = [...document.querySelectorAll("#rd-text .rl")].find(x => x.textContent.includes("Stars, hide your fires")); rl.scrollIntoView({ block: "center", behavior: "instant" }); rl.focus({ preventScroll: true }); });
  await page.keyboard.press("Enter"); await until(page, () => document.documentElement.classList.contains("has-sel"));
  ok(await page.evaluate(() => /Copy with reference/.test(document.querySelector('#rd-bar [data-rb="copy"]').textContent)), "the whole-line bar's button reads “Copy with reference”");
  await page.click('#rd-bar [data-rb="copy"]'); await page.waitForTimeout(200);
  const clip2 = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
  ok(/^‘.+’ \([A-Za-z ,]+, 1\.4\)$/.test(clip2 || "") && !/\d\.\d+\.\d/.test(clip2 || ""), "whole-line copy is ‘…’ (Speaker, 1.4) with no line numbers: " + clip2);
  ok(!(await pickState()).shown, "the selection toolbar is not shown for whole-line selection");
  // 7. a whole-line save, then the same words from the toolbar, are one saved quotation
  await page.evaluate(() => localStorage.removeItem("lf-mine"));
  await page.click('#rd-bar [data-rb="save"]'); await page.waitForTimeout(100);
  ok(JSON.parse(await store(page, "lf-mine") || "[]").length === 1, "the whole-line bar saved one quotation");
  await page.evaluate(() => { const rt = [...document.querySelectorAll("#rd-text .rl")].find(x => x.textContent.includes("Stars, hide your fires")).querySelector(".rt"), r = document.createRange(); r.selectNodeContents(rt); const g = getSelection(); g.removeAllRanges(); g.addRange(r); });
  await page.waitForTimeout(350);
  await page.click('#rd-pick [data-rdp="save"]'); await page.waitForTimeout(150);
  mine = JSON.parse(await store(page, "lf-mine") || "[]");
  ok(mine.length === 1, "saving the same line from the toolbar after the whole-line bar does not add a duplicate (" + mine.length + ": " + mine.map(m => m.t + "|" + m.ref).join(" ; ") + ")");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at the end");
}

// ---------- J11: the phone menu (below 641px the tabs fold into a Menu button) ----------
async function j11(page, o) {
  const w = page.viewportSize().width, h = page.viewportSize().height, phone = w < 641;
  const shut = async () => (await page.isHidden("#s9-menu")) && await page.getAttribute("#s9-mb", "aria-expanded") === "false";
  if (o.calm) {   // on a phone the Settings sheet covers the toolbar, so it is closed with its Done button
    await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]");
    ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on");
  }
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px`);
  if (!phone) {   // wide screens are untouched: the tab row stays, and there is no Menu
    ok(await page.isHidden("#s9-mb") && await page.isHidden("#s9-menu"), "1280px: no Menu button and no menu panel");
    ok(await page.evaluate(() => getComputedStyle(document.querySelector(".bar .tabs")).display !== "none" && [...document.querySelectorAll(".bar .tab")].every(t => t.offsetParent)), "1280px: the whole tab row shows");
    ok(await page.isVisible(".yearbox") && await page.isVisible("#t-recall") && await page.isVisible("#t-present") && await page.isVisible("#t-help"), "1280px: Class, Present, Recall and How to use stay in the toolbar");
    ok(await page.evaluate(() => document.querySelector(".bar").getBoundingClientRect().height) <= 239, "1280px: the bar is no taller than before");
    return;
  }
  // 1. closed: the tab row is gone, the button says where you are
  ok(await page.evaluate(() => getComputedStyle(document.querySelector(".bar .tabs")).display) === "none", "the tab row is hidden");
  ok(await page.isVisible("#s9-mb") && await page.evaluate(() => document.getElementById("s9-mb").getBoundingClientRect().height >= 44), "the Menu button shows and is at least 44px tall");
  ok(await page.evaluate(() => document.getElementById("s9-mb").textContent.replace(/\s+/g, " ").trim()) === "Menu, now on Title page", "its name says Menu and where you are: " + await text(page, "#s9-mb"));
  ok(await page.getAttribute("#s9-mb", "aria-controls") === "s9-menu" && await shut(), "closed: aria-expanded is false and the panel is hidden");
  ok(await page.evaluate(() => document.querySelector(".s9-qs-mini").getBoundingClientRect().bottom <= innerHeight), `Start here shows on the first screen at ${w}x${h}`);
  ok(await page.evaluate(() => document.querySelector(".bar").getBoundingClientRect().height) <= 260, "the bar is about 215px tall, not 368px");
  // 2. open
  await page.click("#s9-mb");
  ok(await page.getAttribute("#s9-mb", "aria-expanded") === "true" && await page.isVisible("#s9-menu"), "Menu opens the panel and says aria-expanded true");
  ok(await activeId(page) === "s9-mb", "focus stays on the Menu button");
  const g = await page.evaluate(() => [...document.querySelectorAll("#s9-menu .s9-mh")].map(e => { const u = e.parentElement.querySelector("ul,[role=group]"); return [e.textContent, u.getAttribute("aria-labelledby") === e.id]; }));
  const gstate = () => page.evaluate(() => [...document.querySelectorAll("#s9-menu .s9-mh")].map(e => e.id.replace("s9-mh-", "") + ":" + e.getAttribute("aria-expanded") + (document.getElementById(e.getAttribute("aria-controls")).hidden ? "h" : "v")).join(" "));
  ok(await page.evaluate(() => [...document.querySelectorAll("#s9-menu .s9-mh")].every(e => e.tagName === "BUTTON" && e.getAttribute("aria-expanded") && document.getElementById(e.getAttribute("aria-controls")))), "each group heading is a button with aria-expanded and aria-controls");
  ok(await gstate() === "0:truev 1:falseh 2:falseh 3:falseh t:falseh", "on the Title page only Learn the play is open: " + await gstate());
  ok(await page.evaluate(() => document.getElementById("s9-menu").getBoundingClientRect().height + document.getElementById("s9-mb").getBoundingClientRect().height) <= 620, "the open menu is no taller than 620px: " + await page.evaluate(() => Math.round(document.getElementById("s9-menu").getBoundingClientRect().height)));
  await page.click("#s9-mh-1");
  ok(await gstate() === "0:truev 1:truev 2:falseh 3:falseh t:falseh" && await activeId(page) === "s9-mh-1", "Practise opens beside Learn the play and keeps focus: " + await gstate());
  await page.click("#s9-mh-1");
  ok(await gstate() === "0:truev 1:falseh 2:falseh 3:falseh t:falseh", "and closes again while Learn the play stays open");
  ok(JSON.stringify(g.map(x => x[0])) === JSON.stringify(["Learn the play", "Practise", "The exam", "Teach", "Tools"]) && g.every(x => x[1]), "groups: " + g.map(x => x[0]).join(", ") + ", each list labelled by its heading");
  const items = await page.evaluate(() => ({ menu: [...document.querySelectorAll("#s9-menu [data-s9nav]")].map(e => e.dataset.s9nav).filter(v => v !== "home"), tabs: [...document.querySelectorAll(".bar .tab[data-view]")].map(e => e.dataset.view), first: document.querySelector("#s9-menu").firstElementChild.dataset.s9nav }));
  ok(items.menu.length === items.tabs.length && items.tabs.every(v => items.menu.filter(m => m === v).length === 1), "every tab appears once in the menu (" + items.menu.length + ")");
  ok(items.first === "home" && await page.evaluate(() => document.querySelector('#s9-menu [data-s9nav="home"]').getAttribute("aria-current")) === "page", "Title page comes first and is the current page");
  ok(await page.evaluate(() => [...document.querySelectorAll("#s9-menu [data-s9nav]")].filter(e => e.offsetParent).every(e => e.getBoundingClientRect().height >= 44)), "every showing menu item is at least 44px tall");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "open: no sideways scroll");
  // 3. keyboard
  await page.focus("#s9-mb");
  await page.keyboard.press("Tab");
  ok(await page.evaluate(() => document.activeElement?.dataset.s9nav) === "home", "Tab from Menu reaches the first item");
  await page.keyboard.press("Tab");
  ok(await activeId(page) === "s9-mh-0" && await page.getAttribute("#s9-mh-0", "aria-expanded") === "true", "then the first group heading, open");
  await page.keyboard.press("Tab");
  ok(await page.evaluate(() => document.activeElement?.dataset.s9nav) === "timeline", "and the next Tab the first item in it");
  // 4. choose
  await page.click('#s9-menu [data-s9nav="read"]');
  ok(await until(page, () => location.hash.startsWith("#read-")), "choosing Play opens the Play view: " + await page.evaluate(() => location.hash));
  ok(await until(page, () => !document.getElementById("view-read").hidden), "the Play view shows");
  ok(await shut(), "choosing closes the panel");
  ok(await activeId(page) === "s9-mb", "and focus returns to the Menu button");
  ok(await page.evaluate(() => scrollY) === 0, "and the page is at the top");
  ok(await page.evaluate(() => document.getElementById("s9-mb").textContent.replace(/\s+/g, " ").trim()) === "Menu, now on Play", "the button now says: " + await text(page, "#s9-mb"));
  await page.click("#s9-mb");
  ok(await page.evaluate(() => [...document.querySelectorAll('#s9-menu [aria-current="page"]')].map(e => e.dataset.s9nav).join()) === "read", "only Play is marked as the current page");
  await page.keyboard.press("Escape"); await page.click("#s9-mb");
  ok(await gstate() === "0:truev 1:falseh 2:falseh 3:falseh t:falseh", "reopened on Play, only The play is open");
  await page.keyboard.press("Escape"); await page.evaluate(() => { location.hash = "#quotes"; });
  ok(await until(page, () => !document.getElementById("view-quotes").hidden), "Quotes shows");
  await page.click("#s9-mb");
  ok(await gstate() === "0:falseh 1:truev 2:falseh 3:falseh t:falseh", "reopened on Quotes, only Revise is open: " + await gstate());
  await page.focus("#s9-mh-1"); await page.keyboard.press("Escape");
  ok(await shut() && await activeId(page) === "s9-mb", "Escape from a group heading closes the menu and focuses Menu");
  await page.click("#s9-mb"); await page.click("#s9-mh-0"); await page.click('#s9-menu [data-s9nav="read"]');
  await until(page, () => location.hash.startsWith("#read-"));
  await page.click("#s9-mb");
  // 5. Escape, and a click outside
  await page.keyboard.press("Escape");
  ok(await shut() && await activeId(page) === "s9-mb", "Escape closes the panel and focus is on the Menu button");
  await page.click("#s9-mb"); await page.click("#t-display");
  ok(await shut(), "a click outside closes the panel");
  await page.click("[data-rp9-close]");
  // a gloss word stops the click before the page's own handlers see it: the Menu must still close
  await page.click("#s9-mb");
  const gwPos = await page.evaluate(() => { const g = document.querySelector("#rd-text .gw"); if (!g) return null; g.scrollIntoView({ block: "center" }); const r = g.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return document.elementFromPoint(x, y) === g ? { x, y } : null; });
  ok(!!gwPos, "a gloss word is in view beside the open Menu");
  if (gwPos) {
    await page.mouse.click(gwPos.x, gwPos.y);
    ok(await shut() && await page.isVisible("#gpop"), "tapping a gloss word closes the Menu and still shows the gloss");
  } else { await page.click("#t-display"); await page.click("#t-display"); }
  await page.keyboard.press("Escape");
  // 6. the tools: Year, Recall, How to use
  await page.click("#s9-mb");
  await page.click("#s9-mh-t");
  await page.click('#s9-menu [data-yr="9"]');
  ok(await store(page, "lf-year") === "9" && await page.evaluate(() => document.documentElement.dataset.year) === "9", "Year 9 in the menu sets the class");
  ok(await page.getAttribute('#s9-menu [data-yr="9"]', "aria-pressed") === "true" && await page.getAttribute('#s9-menu [data-yr="10"]', "aria-pressed") === "false", "the menu's Year buttons show Year 9 as pressed");
  ok(await page.isHidden('#s9-menu [data-s9nav="extract"]') && await page.isHidden('#s9-menu [data-s9nav="plan"]'), "Year 9: Extract and Plan are left out of the menu, as they are from the tabs");
  ok(await page.isVisible("#s9-menu"), "the panel stays open while you set the class");
  await page.click('#s9-menu [data-yr="10"]');
  await page.click("#s9-mh-2");
  ok(await page.isVisible('#s9-menu [data-s9nav="extract"]'), "GCSE brings Extract back");
  await page.click('#s9-menu [data-s9tool="t-recall"]');
  ok(await page.getAttribute("#t-recall", "aria-pressed") === "true" && await page.getAttribute('#s9-menu [data-s9tool="t-recall"]', "aria-pressed") === "true", "Recall works from the menu and shows as pressed");
  await page.click('#s9-menu [data-s9tool="t-recall"]');
  ok(await page.getAttribute("#t-recall", "aria-pressed") === "false", "and switches off again");
  await page.click('#s9-menu [data-s9tool="t-help"]');
  ok((await open(page)).length === 1 && await shut(), "How to use opens its dialogue and the panel closes");
  await page.keyboard.press("Escape");
  ok(!(await open(page)).length, "Escape closes the dialogue");
  // 7. no data-s7 on any ancestor; no animation or transition
  ok(await page.evaluate(() => { for (let e = document.getElementById("s9-menu"); e; e = e.parentElement) if ([...e.attributes].some(a => a.name.startsWith("data-s7"))) return false; return true; }), "no data-s7… attribute on the menu or any ancestor");
  await page.click("#s9-mb");
  const mo = await page.evaluate(() => { const all = [document.getElementById("s9-mb"), document.getElementById("s9-menu"), ...document.querySelectorAll("#s9-menu *")]; const bad = all.filter(e => { const c = getComputedStyle(e); return c.animationName !== "none" || c.transitionDuration.split(",").some(d => parseFloat(d) > 0); }); return { n: all.length, bad: bad.length, anim: document.getElementById("s9-menu").getAnimations({ subtree: true }).length }; });
  ok(mo.bad === 0 && mo.anim === 0, `no animation or transition on the menu (${mo.n} parts checked)`);
  // 8. Step by step has its own navigation: the Menu is not shown
  await page.evaluate(() => { location.hash = "#steps"; });
  ok(await until(page, () => document.documentElement.dataset.sbs === "1") && await page.isHidden("#s9-mb") && await page.isHidden("#s9-menu"), "in Step by step the Menu button and panel are hidden");
  // 9. home again: Start here still on the first screen
  await page.evaluate(() => { location.hash = "#home"; });
  ok(await until(page, () => !document.getElementById("view-home").hidden && !document.documentElement.dataset.sbs), "home opens");
  await page.evaluate(() => scrollTo(0, 0)); await settle(page);
  const qb = await page.evaluate(() => document.querySelector(".s9-qs-mini").getBoundingClientRect().bottom);
  ok(qb <= h, `Start here still fits on the first screen at ${w}x${h} (bottom ${Math.round(qb)})`);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at the end");
}

// ---------- J12: I have a test soon ----------
async function j12(page) {
  const w = page.viewportSize().width;
  // seed: 3.1 and 2.4 and 4.1 Not yet, 4.2 and 4.3 Shaky, 1.1 to 1.3 unmarked, every other event Confident; organiser marks break the ties
  const X = await page.evaluate(() => {
    const x = window.__x, ev = sc => x.evForScene(sc).id, conf = {};
    x.EV.forEach(e => { conf[e.id] = 3; });
    [ev("1.1"), ev("1.2"), ev("1.3")].forEach(i => delete conf[i]);
    [ev("3.1"), ev("2.4"), ev("4.1")].forEach(i => { conf[i] = 1; }); [ev("4.2"), ev("4.3")].forEach(i => { conf[i] = 2; });
    const kc = {}; x.KOQ[10].forEach(q => { if (q.sc === "3.1" || q.sc === "4.3") kc[q.n] = 1; else if (q.sc === "4.1") kc[q.n] = 3; });
    localStorage.setItem("lf-conf", JSON.stringify(conf)); localStorage.setItem("lf-kc-10", JSON.stringify(kc)); localStorage.setItem("lf9-soon", "Redo 4.1 from memory");
    return { ev31: ev("3.1"), ev24: ev("2.4"), exp: ["3.1", "2.4", "4.1", "4.3", "4.2"], t24: x.PLAY[x.SCI["2.4"]].t, idx24: x.EV.indexOf(x.evForScene("2.4")), unmarked: ["1.1", "1.2", "1.3"] };
  });
  await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector(".s9-qs:visible");
  const qs = await page.evaluate(() => document.querySelector(".s9-qs-plate")?.offsetParent ? ".s9-qs-plate" : ".s9-qs-mini");
  ok(await text(page, qs + " [data-s9soon] span") === "15 minutes: a Do Now, cover and recall, one next step", "the entry is I have a test soon, with its subtitle on the bookplate");
  await page.click(qs + " [data-s9soon]");
  ok(await hashIs(page, "#know") && await until(page, () => !!document.querySelector("#kr-main .s9-soon")), "the entry opens the Organiser with the session");
  ok(await page.getAttribute('.kr-mode[data-krmode="soon"]', "aria-pressed") === "true", "the hub's Test soon button is pressed");
  ok(await activeId(page) === "s9-soon-h" && (await text(page, "#s9-soon-h")).startsWith("1. Do Now"), "focus is on the step heading: " + await text(page, "#s9-soon-h"));
  ok(await page.getAttribute('.s9-sdots [aria-current="step"]', "data-s9t") === "go:0", "the stage dots mark step 1");
  // ranking
  const R0 = await page.evaluate(() => { const z = window.__x.KR.soon, pos = id => z.rank.indexOf(id); return { top: z.rank.slice(0, 5), n: z.rank.length, unmarkedBeforeConfident: ["1.1", "1.2", "1.3"].every(u => pos(u) >= 5 && pos(u) < 8), dn: z.dn.map(d => d.sc) }; });
  ok(JSON.stringify(R0.top) === JSON.stringify(X.exp), "ranking: Not yet first (tie broken by organiser marks), then Shaky: " + R0.top.join(", "));
  ok(R0.n === 29 && R0.unmarkedBeforeConfident, "unmarked scenes come after Shaky and before every Confident one");
  ok(JSON.stringify(R0.dn) === JSON.stringify(X.exp), "Do Now: one question from each of the five weakest scenes");
  const q1 = await page.evaluate(() => [...document.querySelectorAll("#kr-main .dn-list > li")].map(li => [li.querySelector(".qz-kind").textContent.split(" · ")[1], li.querySelector(".qz-ask").textContent]));
  ok(q1.length === 5 && await page.evaluate(q => q.every(([sc, t]) => window.__x.TQ[sc].dn.some(d => d[0] === t)), q1), "the five questions are Do Now questions for those scenes");
  ok(await page.evaluate(() => !document.querySelector("#kr-main .dn-fb") && !document.querySelector("#kr-main .conf")), "answers and marks are hidden at first");
  ok((await text(page, ".s9-soon-last")).includes("Redo 4.1 from memory"), "last session's line is shown at the top: " + await text(page, ".s9-soon-last"));
  // reveal, then re-mark a scene
  ok(await page.getAttribute('[data-s9t="reveal"]', "aria-expanded") === "false", "Reveal answers says aria-expanded false");
  await page.click('[data-s9t="reveal"]');
  ok(await page.getAttribute('[data-s9t="reveal"]', "aria-expanded") === "true", "and true once the answers show");
  ok(await page.evaluate(() => document.querySelectorAll("#kr-main .dn-fb").length) === 5 && await activeId(page) !== "s9-soon-h" && await page.evaluate(() => document.activeElement?.dataset.s9t) === "reveal", "Reveal shows five answers and focus stays on the button");
  ok(await page.evaluate(() => document.querySelectorAll("#kr-main .conf").length) === 5 && await page.evaluate(() => getComputedStyle(document.querySelector("#kr-main .conf-note")).display) === "none", "each question offers the scene mark, without the note");
  await page.click("#kr-main .dn-list > li:first-child .cf3");
  ok(JSON.parse(await store(page, "lf-conf"))[X.ev31] === 3, "marking Confident writes lf-conf for 3.1");
  // step 2
  await page.click('[data-s9t="next"]');
  ok(await activeId(page) === "s9-soon-h" && (await text(page, "#s9-soon-h")).startsWith("2. Cover and recall"), "Next: focus on the heading " + await text(page, "#s9-soon-h"));
  const Q2 = await page.evaluate(() => window.__x.KR.soon.qs.map(n => { const q = window.__x.KOQ[10].find(x => x.n === n); return { n, sc: q.sc, t: q.q.replace(/ \/ /g, " ").replace(/\s+/g, "") }; }));
  ok(Q2.length === 3 && JSON.stringify(Q2.map(q => q.sc)) === JSON.stringify(["3.1", "4.1", "4.3"]), "three quotations, one each from the weakest scenes that have them: " + Q2.map(q => q.sc).join(", "));
  ok(await page.evaluate(() => [...document.querySelectorAll("#kr-main .kq")].every(k => k.querySelector(".cover[data-cover]") && k.querySelector("blockquote span[hidden]"))), "each quotation is behind the cover button");
  const cov = await page.locator("#kr-main .kq .cover").count();
  for (let i = 0; i < cov; i++) {
    await page.click("#kr-main .kq .cover");
    if (i === 0) ok(await until(page, () => { const a = document.activeElement; return !!a && a.tagName === "SPAN" && !!a.closest("#kr-main .kq blockquote") && a.tabIndex === -1; }), "a revealed quotation takes focus, so it falls nowhere");
  }
  const shown = await page.evaluate(() => [...document.querySelectorAll("#kr-main .kq blockquote")].map(b => b.textContent.replace(/\s+/g, "").replace(/[‘’]/g, "")));
  ok(await page.evaluate(([a, b]) => a.every((t, i) => t === b[i].t.replace(/[‘’]/g, "")), [shown, Q2]), "uncovered, they are the organiser quotations");
  ok((await page.evaluate(() => [...document.querySelectorAll("#kr-main .kq .mono")].map(e => e.textContent))).every((t, i) => t.endsWith(Q2[i].sc)), "each shows its speaker and scene");
  await page.click(`#kr-main [data-kc="${Q2[0].n}:2"]`);
  ok(JSON.parse(await store(page, "lf-kc-10"))[Q2[0].n] === 2, "the organiser mark writes lf-kc-10");
  // memorise, then come back to the session
  await page.click(`[data-s9t="mem:${Q2[1].n}"]`);
  ok(await page.evaluate(() => window.__x.KR.mode === "mem" && !!document.querySelector("#kr-main .mem")) && (await text(page, "#kr-main .mem .qz-kind")).includes("Q" + Q2[1].n), "Memorise it opens Memorise on Q" + Q2[1].n);
  await page.click('.kr-mode[data-krmode="soon"]');
  ok(await until(page, () => !!document.querySelector("#kr-main .s9-soon")) && (await text(page, "#s9-soon-h")).startsWith("2. Cover and recall"), "the Test soon button returns to the session, still at step 2");
  // step 3
  await page.click('[data-s9t="next"]');
  ok(await activeId(page) === "s9-soon-h" && (await text(page, "#s9-soon-h")).startsWith("3. Next step"), "Next: focus on the heading " + await text(page, "#s9-soon-h"));
  const nx = await text(page, ".s9-soon-next");
  ok(nx.includes("2.4 · " + X.t24) && nx.includes("Not yet"), "the next step names the first scene still Not yet or Shaky: " + nx.slice(0, 90));
  ok(await page.getAttribute('.s9-soon [data-home^="go:"]', "data-home") === "go:" + X.idx24 && await page.getAttribute('.s9-soon [data-s9qs]', "data-s9qs") === "2.4", "with Open it on the timeline and Read it for 2.4");
  ok(await page.getAttribute("#s9-soon-in", "maxlength") === "140" && await page.evaluate(() => !!document.querySelector('label[for="s9-soon-in"]')), "a labelled one-line box, 140 characters at most");
  await page.fill("#s9-soon-in", "Learn the 2.4 omens");
  ok(await store(page, "lf9-soon") === "Learn the 2.4 omens", "the line is kept in lf9-soon");
  await page.fill("#s9-soon-in", "   ");
  ok(await store(page, "lf9-soon") === null, "an empty line removes lf9-soon rather than storing an empty string");
  await page.fill("#s9-soon-in", "Learn the 2.4 omens");
  ok(await store(page, "lf9-soon") === "Learn the 2.4 omens" && await page.getAttribute("#s9-soon-in", "aria-describedby") === "s9-soon-keep" && await page.evaluate(() => !document.querySelector('label[for="s9-soon-in"]').contains(document.getElementById("s9-soon-keep"))), "and the line comes back; the 'only in this browser' note describes the box and sits outside the label");
  ok(await page.evaluate(() => !!document.querySelector('.s9-soon .ls-nav [data-krmode="soon"]') && !document.querySelector('.s9-soon .ls-nav [data-s9t="next"]')), "step 3 ends with Back to the organiser, not a disabled Finished");
  await page.click('[data-s9t="prev"]');
  ok(await activeId(page) === "s9-soon-h" && (await text(page, "#s9-soon-h")).startsWith("2."), "Back: focus on the heading");
  await page.click('[data-s9t="next"]'); await page.click('.s9-soon [data-s9qs="2.4"]');
  ok(await hashIs(page, "#read-2.4"), "Read it opens 2.4 in the Play");
  // next time
  await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector(".s9-qs:visible");
  await page.click(qs + " [data-s9soon]");
  ok((await text(page, ".s9-soon-last")).includes("Learn the 2.4 omens"), "next time the line is shown at the top");
  // a mark pressed on the Timeline must not pull focus into the (hidden) session, even for a scene whose question is in it
  await page.click('[data-s9t="reveal"]');
  const dn0 = await page.evaluate(() => { const e = window.__x.evForScene(window.__x.KR.soon.dn[0].sc); return { id: e.id }; });
  await page.evaluate(id => { location.hash = "#e" + id; }, dn0.id);
  ok(await until(page, () => !document.getElementById("view-timeline").hidden), "the Timeline opens at that scene");
  await page.click("#leaf .conf .cf2");
  ok(JSON.parse(await store(page, "lf-conf"))[dn0.id] === 2 && await page.evaluate(() => !document.activeElement?.closest(".s9-soon")), "a Timeline mark writes lf-conf and focus does not move into the hidden Organiser");
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector(".s9-qs:visible");
  await page.click(qs + " [data-s9soon]");
  // nothing weak: Blurt is offered
  await page.evaluate(() => { const c = {}; window.__x.EV.forEach(e => { c[e.id] = 3; }); localStorage.setItem("lf-conf", JSON.stringify(c)); });
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector(".s9-qs:visible");
  await page.click(qs + " [data-s9soon]"); await page.click('[data-s9t="next"]'); await page.click('[data-s9t="next"]');
  ok(await page.isVisible('.s9-soon [data-krmode="blurt"]') && !(await page.locator(".s9-soon [data-s9qs]").count()), "with every scene Confident, a Blurt is offered instead");
  await page.click('.s9-soon .ls-nav [data-krmode="soon"]');
  ok(await until(page, () => !document.querySelector("#kr-main .s9-soon") && window.__x.KR.mode === null) && await page.getAttribute('.kr-mode[data-krmode="soon"]', "aria-pressed") === "false", "Back to the organiser leaves the session");
  await page.click('.kr-mode[data-krmode="soon"]');
  ok(await until(page, () => !!document.querySelector("#kr-main .s9-soon")), "and the Test soon button brings it back");
  // the class changes: the session is rebuilt for it
  await year(page, 9);
  ok(await until(page, () => window.__x.KR.soon.y === 9), "choosing Year 9 rebuilds the session for Year 9 at once");
  await page.click('[data-s9t="go:0"]');
  ok(await page.evaluate(() => window.__x.KR.soon.y === 9 && window.__x.KR.soon.step === 0), "changing class rebuilds the session for Year 9");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll");
}

// ---------- J13: the Settings panel (Reading preferences) ----------
const lsAll = page => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])));
const changedKeys = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]).sort();
async function j13(page, o) {
  const w = page.viewportSize().width, h = page.viewportSize().height;
  const panelOpen = () => page.evaluate(() => !document.getElementById("display-panel").hidden);
  const attr = (sel, a) => page.evaluate(([s, a]) => document.querySelector(s)?.getAttribute(a), [sel, a]);
  const dset = k => page.evaluate(k => document.documentElement.dataset[k] ?? null, k);
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await dset("calm") === "1", "Calm is on"); }
  // 1. open, name, groups in order
  ok((await text(page, "#t-display")) === "Settings" && await attr("#t-display", "title") === "Reading preferences: class, Read at, help and display", "the button says Settings, with a title that names what it holds");
  await page.click("#t-display");
  ok(await panelOpen() && await attr("#t-display", "aria-expanded") === "true", "it opens the panel (aria-expanded true)");
  ok(await text(page, "#display-panel .rp9-title") === "Reading preferences", "the heading is Reading preferences");
  const heads = await page.evaluate(() => [...document.querySelectorAll("#display-panel .rp9-h, #display-panel .rp9-h5")].map(e => e.textContent));
  ok(JSON.stringify(heads) === JSON.stringify(["Quick set-ups", "Who’s reading", "How hard: Read at", "How much help", "How it looks"]), "groups in order: " + heads.join(" | "));
  ok(await page.evaluate(() => { const p = document.getElementById("display-panel"), e = [...p.children].map(c => c.className); return p.lastElementChild.classList.contains("sw-disp") && !!p.querySelector("[data-sw-open]"); }), "Your work stays at the foot");
  ok(await page.evaluate(() => [...document.querySelectorAll("#display-panel [data-rp9]")].map(b => b.dataset.rp9).join()) === "first,gcse,plain,board", "four quick set-ups: first, gcse, plain, board");
  ok(await page.evaluate(() => ["d1", "t-clear", "t-present", "t-recall", "t-calm"].every(id => document.querySelectorAll("#" + id).length === 1)), "the real controls keep unique ids");
  // 2. Who's reading
  await page.click('#display-panel [data-yr="9"]');
  ok(await store(page, "lf-year") === "9" && await panelOpen(), "Year 9 in the panel sets the class and the panel stays open");
  ok(await page.evaluate(() => [...document.querySelectorAll('[data-yr="9"]')].every(b => b.getAttribute("aria-pressed") === "true") && [...document.querySelectorAll('[data-yr="10"]')].every(b => b.getAttribute("aria-pressed") === "false")), "every Year 9 / GCSE switch (toolbar, bookplate, menu, panel) shows Year 9 as pressed");
  ok(await page.evaluate(() => document.getElementById("tab-extract").hidden && document.getElementById("tab-plan").hidden && document.documentElement.dataset.year === "9"), "Extract and Plan are hidden for Year 9");
  await page.click('#display-panel [data-yr="10"]');
  ok(await page.evaluate(() => !document.getElementById("tab-extract").hidden && !document.getElementById("tab-plan").hidden), "GCSE brings them back");
  // 3. Read at
  await page.click('#display-panel [data-depth="3"]');
  ok(await store(page, "lf-depth") === "3" && await panelOpen(), "Stretch in the panel stores lf-depth 3, panel open");
  ok(await attr("#d3", "aria-pressed") === "true" && await attr("#d1", "aria-pressed") === "false" && await attr('#display-panel [data-depth="3"]', "aria-pressed") === "true", "the toolbar's Read at and the panel's both show Stretch");
  ok(await page.evaluate(() => document.body.dataset.depth) === "3" && (await page.evaluate(() => document.getElementById("depth-hint").textContent)) === "Argue about it.", "the hint reads: Argue about it.");
  await page.click('#display-panel [data-depth="1"]');
  ok(await attr("#d1", "aria-pressed") === "true" && await attr('#display-panel [data-depth="1"]', "aria-pressed") === "true", "and back to Story");
  // 4. Present and Recall proxies
  await page.click('#display-panel [data-rp9t="t-present"]');
  ok(await dset("present") === "1" && await attr("#t-present", "aria-pressed") === "true" && await attr('[data-rp9t="t-present"]', "aria-pressed") === "true" && await panelOpen(), "Present in the panel turns Present on, shows pressed, and the panel stays open");
  await page.click('#display-panel [data-rp9t="t-present"]');
  ok(await dset("present") === null && await attr('[data-rp9t="t-present"]', "aria-pressed") === "false", "and off again");
  await page.click('#display-panel [data-rp9t="t-recall"]');
  ok(await page.evaluate(() => window.__x.S.recall) === true && await attr('[data-rp9t="t-recall"]', "aria-pressed") === "true", "Recall in the panel sets S.recall and shows pressed");
  await page.click('#display-panel [data-rp9t="t-recall"]');
  ok(await page.evaluate(() => window.__x.S.recall) === false, "and switches off");
  // 5. presets: each changes only what it names
  const preset = async (k, allowed, check, label) => {
    const before = await lsAll(page); await page.click(`#display-panel [data-rp9="${k}"]`); const after = await lsAll(page);
    const ch = changedKeys(before, after);
    ok(ch.every(x => allowed.includes(x)), `${label}: only ${allowed.join(", ")} may change (changed: ${ch.join(", ") || "none"})`);
    ok(await check(), `${label}: the settings it names are set`);
    ok(await panelOpen(), `${label}: the panel stays open`);
    ok((await text(page, "#announce")).toLowerCase().startsWith("quick set-up"), `${label}: it says so in the live region`);
  };
  await preset("first", ["lf-year", "lf-depth", "lf9-first", "lf9-reach"], async () => await store(page, "lf-year") === "9" && await store(page, "lf-depth") === "1" && await attr("#d1", "aria-pressed") === "true" && await store(page, "lf9-first") === "1" && await attr('[data-fr9="toggle"]', "aria-pressed") === "true", "First time through");
  await preset("gcse", ["lf-year", "lf-depth", "lf9-first"], async () => await store(page, "lf-year") === "10" && await store(page, "lf-depth") === "2" && await attr("#d2", "aria-pressed") === "true" && await store(page, "lf9-first") === "0" && await attr('[data-fr9="toggle"]', "aria-pressed") === "false", "Revising for GCSE");
  await page.click('#display-panel [data-size="l"]');
  await preset("plain", ["lf-clear", "lf-calm", "lf-spacing"], async () => await dset("read") === "clear" && await dset("calm") === "1" && await dset("spacing") === "wide" && await dset("size") === "l" && await dset("contrast") === null && await dset("ov") === null, "Plain and steady");
  ok(await attr("#t-clear", "aria-pressed") === "true" && await attr("#t-calm", "aria-pressed") === "true", "Plain and steady: Clear reading and Calmer motion show as pressed");
  await preset("plain", [], async () => await dset("read") === "clear" && await dset("calm") === "1", "Plain and steady again (nothing to change)");
  await preset("board", ["lf-calm"], async () => await dset("present") === "1" && await dset("calm") === "1" && await attr('[data-rp9t="t-present"]', "aria-pressed") === "true", "On the board");
  ok(await dset("read") === "clear" && await dset("spacing") === "wide", "On the board leaves Clear reading and spacing as they were");
  await page.click('#display-panel [data-rp9t="t-present"]');
  // 6. the sheet
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px with the panel open`);
  const sh = await page.evaluate(() => { const p = document.getElementById("display-panel"), r = p.getBoundingClientRect(); return { fits: r.top >= -1 && r.bottom <= innerHeight + 1, sc: p.scrollHeight > p.clientHeight, oy: getComputedStyle(p).overflowY, h: Math.round(r.height) }; });
  ok(sh.fits && sh.oy === "auto", `the panel fits the window (${sh.h}px of ${h}px) and scrolls when it is taller (${sh.sc ? "it is" : "it is not"})`);
  if (h <= 700) {
    ok(sh.sc, "at " + w + "x" + h + " the panel scrolls");
    await page.evaluate(() => { const p = document.getElementById("display-panel"); p.scrollTop = p.scrollHeight; });
    ok(await page.evaluate(() => { const p = document.getElementById("display-panel").getBoundingClientRect(), b = document.querySelector("#display-panel [data-sw-open]").getBoundingClientRect(); return b.bottom <= p.bottom && b.top >= p.top; }), "scrolled to the end, Save or move my work is in view");
    ok(await page.evaluate(() => { const p = document.getElementById("display-panel"); p.scrollTop = 0; const d = document.querySelector("#display-panel [data-rp9-close]").getBoundingClientRect(); p.scrollTop = p.scrollHeight; const d2 = document.querySelector("#display-panel [data-rp9-close]").getBoundingClientRect(); return Math.abs(d.top - d2.top) < 2; }), "the Done button stays at the top as the sheet scrolls");
  }
  // 7. Escape, and Done
  await page.focus('#display-panel [data-rp9="gcse"]'); await page.keyboard.press("Escape");
  ok(!(await panelOpen()) && await activeId(page) === "t-display" && await attr("#t-display", "aria-expanded") === "false", "Escape from inside the panel closes it and focus returns to the Settings button");
  await page.click("#t-display"); await page.click("[data-rp9-close]");
  ok(!(await panelOpen()) && await activeId(page) === "t-display", "Done closes it and focus returns to the Settings button");
  // 8. Step by step: the class, Read at and help groups stay out of it
  await page.evaluate(() => { location.hash = "#steps"; });
  ok(await until(page, () => document.documentElement.dataset.sbs === "1"), "Step by step opens");
  await page.click("#t-display");
  ok(await page.evaluate(() => [...document.querySelectorAll("#display-panel .rp9-g")].filter(g => !g.classList.contains("sw-disp")).every(g => getComputedStyle(g).display === "none") && getComputedStyle(document.querySelector("#display-panel .rp9-h5")).display !== "none" && !!document.querySelector("#display-panel #t-calm").offsetParent), "in Step by step the first four groups are hidden; the display choices and Your work remain");
  await page.click("[data-rp9-close]");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at the end");
}

// ---------- J14: First reading (no spoilers) ----------
async function j14(page, o) {
  const w = page.viewportSize().width;
  const inner = (sel) => page.evaluate(s => document.querySelector(s)?.innerText ?? "", sel);   // innerText leaves out hidden content (textContent would not)
  const reach = () => store(page, "lf9-reach");
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await hashIs(page, h); await page.waitForTimeout(250); };
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on"); }
  ok(await store(page, "lf9-first") === null, "nothing is stored for First reading until it is turned on");
  // 1. turn it on at 2.2
  await page.waitForSelector("#rd-title");
  await page.click("#t-display");
  ok(await page.isHidden("#fr9-atw") && await page.getAttribute('[data-fr9="toggle"]', "aria-pressed") === "false", "off: the toggle is not pressed and \"I have read up to\" is hidden");
  await page.click('[data-fr9="toggle"]');
  ok(await store(page, "lf9-first") === "1" && await reach() === "2.2", "on at 2.2: lf9-first is 1 and lf9-reach is 2.2");
  ok(await page.isVisible("#fr9-atw") && await page.evaluate(() => document.getElementById("fr9-at").value) === "2.2" && await page.getAttribute('[data-fr9="toggle"]', "aria-pressed") === "true", "the select shows 2.2 and the toggle is pressed");
  const opts = await page.evaluate(() => [...document.getElementById("fr9-at").options].map(o => o.textContent));
  ok(opts.length === 29 && opts[0] === "Act 1, Scene 1" && !opts.some(t => /[a-z]{4,}\s[a-z]{4,}\s[a-z]{4,}/i.test(t.replace(/Act \d, Scene \d/, ""))), "the select has 29 options, numbers only, no titles (" + opts[0] + " … " + opts[28] + ")");
  ok(/Revision tools still cover the whole play/.test(await text(page, "#display-panel")), "the panel says what First reading covers and what it leaves");
  await page.click("[data-rp9-close]");
  // 2. the Play
  ok((await inner(".rd-turn .red")).trim() === "Next: 2.3 →", "Play: the Next button reads " + JSON.stringify((await inner(".rd-turn .red")).trim()));
  ok(!/Porter/.test(await inner("#view-read")), "Play at 2.2: the word Porter is not visible");
  ok(!(await page.evaluate(() => document.querySelector(".rd-sum").open)) && /what happens in this scene/i.test(await inner(".rd-sum")), "the scene summary is folded");
  ok(await page.evaluate(() => [...document.querySelectorAll(".rd-sc")].filter(b => +b.dataset.rsc > window.__x.SCI["2.2"]).every(b => /Not read yet/.test(b.title) && !/[a-z]{5}/.test(b.title.replace("Not read yet", "")))), "scene index tooltips after 2.2 say Not read yet");
  ok(!(await page.evaluate(() => [...document.querySelectorAll(".rd-links .sclink")].some(b => /Porter|3\.|4\.|5\./.test(b.innerText)))), "On the timeline: no event past 2.2");
  await page.click(".rd-turn .red");
  ok(await until(page, () => document.getElementById("rd-title")?.textContent.trim() === "The Porter and the discovery") && await reach() === "2.3", "Next opens 2.3 and moves the reach to 2.3");
  ok((await inner(".rd-turn .red")).trim() === "Next: 2.4 →", "and Next now reads Next: 2.4");
  // a jump ahead asks first
  const act4 = page.locator('[data-ract="4"]'); if (await act4.isVisible()) await act4.click();   // on a phone the index shows one act at a time
  await page.evaluate(() => { const b = document.querySelector('.rd-sc[data-rsc="' + window.__x.SCI["4.1"] + '"]'); b.scrollIntoView({ block: "center" }); });
  await page.click('.rd-sc[data-rsc="' + await page.evaluate(() => window.__x.SCI["4.1"]) + '"]');
  ok(await page.isVisible(".fr9-jump") && /jumped ahead to 4\.1\. You had read up to 2\.3/.test(await inner(".fr9-jump")), "jumping to 4.1 shows the bar: " + (await inner(".fr9-jump")).replace(/\s+/g, " ").slice(0, 80));
  ok(await reach() === "2.3", "the reach has not moved");
  await page.click("[data-fr9keep]");
  ok(await page.isHidden(".fr9-jump") && await reach() === "2.3", "Keep 2.3 closes the bar and leaves the reach at 2.3");
  ok(await activeId(page) === "rd-title", "focus goes to the scene title");
  // 3. Timeline
  await go("#e15");
  ok(await page.isVisible("#leaf .fr9-top") && /You have not reached 3\.3 yet/.test(await inner("#leaf")), "#e15 (3.3) shows the cover: " + (await inner("#leaf")).replace(/\s+/g, " ").slice(0, 70));
  ok(!/Banquo is murdered|murder/i.test(await inner("#leaf")), "no visible mention of the murder on the covered page");
  ok(await page.evaluate(() => [...document.querySelectorAll("#act-cards .acard")].every(c => c.querySelector("h3").textContent === "Not read yet")), "Act 3's cards all say Not read yet");
  ok(await page.evaluate(() => [...document.querySelectorAll(".node")].filter(n => +n.dataset.i >= 12 && +n.dataset.i <= 15).every(n => /: not read yet$/.test(n.getAttribute("aria-label")) && n.querySelector(".tip").textContent === "Not read yet")), "thread nodes for 3.1 to 3.4 are neutral in label and tip");
  ok(await page.evaluate(() => document.querySelector('.node[data-i="10"]').getAttribute("aria-label") === "Moment 11 of " + window.__x.EV.length + " (2.3): " + window.__x.EV[10].title), "a reached node keeps its title");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll on the covered page");
  await page.click("#leaf [data-fr9show]");
  ok(await page.isVisible("#leaf-title") && await activeId(page) === "leaf-title", "Show it anyway reveals the page and puts focus on its title");
  ok(await reach() === "2.3", "and it does not change the reach");
  // the page of the next event: the catchword and Therefore stay neutral
  await go("#e11");
  ok(/Read on to find out/.test(await inner("#leaf .then")) && /Not read yet/.test(await inner("#leaf .turnbar")), "2.3: Therefore says Read on to find out, and the catchword says Not read yet");
  // 4. Search
  await page.click("#t-search"); await page.keyboard.type("Banquo");
  ok(await until(page, () => !!document.querySelector("#srch-res .srch-it")), "searching Banquo gives results");
  const late = /\b(3\.[1-9]|4\.[1-9]|5\.[1-9])\b/;
  const items = async () => page.evaluate(() => [...document.querySelectorAll("#srch-res .srch-it")].map(e => e.innerText.replace(/\s+/g, " ")));
  const sr = await items();
  ok(!sr.some(t => late.test(t)), "no result cites a scene after 2.3 (" + sr.length + " results)");
  ok(/more results? (is|are) from scenes you have not read yet/.test(await inner("#srch-res .fr9-more")), "the footer says so: " + (await inner("#srch-res .fr9-more")).replace(/\s+/g, " ").slice(0, 60));
  const n1 = (await text(page, "#srch-res .srch-n"));
  await page.click('#srch-res [data-fr9all="search"]');
  ok((await items()).some(t => late.test(t)), "Show them brings the later results back (" + n1 + " then " + (await text(page, "#srch-res .srch-n")) + ")");
  await page.keyboard.press("Escape"); await page.keyboard.press("Escape");
  // 5. Quotes, Trace, Prophecies, Arcs, People
  await go("#quotes");
  const qb = await text(page, "#qb-count");
  const qn = +(qb.match(/Showing (\d+) of (\d+)/)?.[1]), qt = +(qb.match(/Showing (\d+) of (\d+)/)?.[2]);
  ok(qn === qt && qt < 74 && qb.includes(`${74 - qt} more quotations are from scenes you have not read yet`), "Quotes: " + qb.replace(/\s+/g, " ").slice(0, 100));
  await page.click('#qb-count [data-fr9all="qb"]');
  ok(/Showing 74 of 74/.test(await text(page, "#qb-count")), "Show them brings all 74 back");
  await go("#trace-motif-blood");
  const full = await page.evaluate(() => window.__x.TR.motif.find(m => m.id === "blood").steps.length);
  const steps = await page.evaluate(() => document.querySelectorAll("#trail .step").length);
  ok(steps > 0 && steps < full && /so far/i.test(await inner("#trail .count")) && /thread to the end of the play/.test(await inner("#trail .trail-head")), `Trace (blood): ${steps} of ${full} moments, "so far", summary covered`);
  ok(/more moments? (is|are) in scenes you have not read yet/.test(await inner("#trail .fr9-more")), "Trace: a line counts the others");
  await go("#prophecies");
  ok((await page.evaluate(() => document.querySelectorAll("#ledger .fr9-lrow").length)) === 3 && !/Beware Macduff/.test(await inner("#ledger")) && /A later prophecy \(4\.1\)/.test(await inner("#ledger")), "Prophecies: the three from 4.1 are one neutral line each");
  ok(await page.evaluate(() => [...document.querySelectorAll("#ledger .lrow:not(.head):not(.fr9-lrow)")].every(r => /1\.3/.test(r.innerText))) && (await page.evaluate(() => document.querySelectorAll("#ledger .lrow .fr9-cv").length)) >= 2, "Prophecies: Did and Happened are covered while they come later");
  await go("#arcs");
  ok(/The arcs follow each character to the end of the play/.test(await inner("#arcs-body")) && !/body count/i.test(await inner("#arcs-body")), "Arcs are covered, the body count included");
  await go("#people-macbeth");
  const edges = await page.evaluate(() => document.querySelectorAll(".map-box line.me").length);
  ok(edges < 14 && /Some links come later in the play/.test(await inner(".rel-panel")) && !/\(3\.3\)|\(4\.2\)|\(5\.8\)/.test(await inner(".rel-panel")), `People: ${edges} of 14 links, none citing a later scene, and a line says some come later`);
  ok(/page follows them through the whole play/.test(await inner(".person-page")), "People: Macbeth's page is covered");
  // 5b. the title page and the Context tab at 2.3
  await go("#home");
  ok(!/died hereafter/.test(await inner("#home-body .tp-lede")) && /Read on to see where that word leads/.test(await inner("#home-body .tp-lede")), "title page: the lede does not give away the ending: " + (await inner("#home-body .tp-lede")).replace(/\s+/g, " ").slice(0, 120));
  ok(!/kills Macbeth/.test(await inner("#home-body .cast")) && !(await page.evaluate(() => [...document.querySelectorAll("#home-body .cast dt")].some(d => /Banquo’s Ghost/.test(d.textContent)))), "Who's who: nobody kills Macbeth, and Banquo's Ghost is left out");
  ok(await page.evaluate(() => [...document.querySelectorAll("#home-body .ctx .sclinks [data-openev]")].some(b => /Not read yet/.test(b.textContent))), "title page: Context links to scenes not read yet say Not read yet");
  const cxId = await page.evaluate(() => { const X = window.__x, at = X.SCI["2.3"]; const c = X.CTX.find(c => c.ev.some(id => { const e = X.EV.find(x => x.id === id); return X.SCI[e.sc.split("–").pop()] > at; })); return c && c.id; });
  ok(!!cxId, "some Context card cites a moment after 2.3 (" + cxId + ")");
  await go("#context-" + cxId);
  ok(await page.isVisible("#cx-" + cxId + " .fr9-top") && await page.isHidden("#cx-" + cxId + " .cx-why"), "Context: the card keeps its header and a cover hides the rest");
  await page.click("#cx-" + cxId + " [data-fr9show^='ctx:']");
  ok(await page.isVisible("#cx-" + cxId + " .cx-why") && await page.isVisible("#cx-" + cxId + " .cx4-acts"), "Show it anyway reveals the card's facts and tools");
  // 5b2. the Organiser is covered; Flashcards deal only cards from scenes read
  await go("#know");
  ok(await page.isVisible("#know-body .fr9-top") && /maps the whole play/.test(await inner("#know-body")) && !/this dead butcher|Macduff kills/.test(await inner("#know-body")), "Organiser: one cover over the tools and sections");
  await page.click("#know-body [data-koquiz]");
  ok(await page.isHidden("#know-body .fr9-top") && await page.isVisible("#ko-quiz .qz-card, #ko-quiz > *"), "Organiser: Test me opens the cover and shows the quiz");
  await go("#quotes"); await page.click('[data-qv="flash"]');
  const fcLate = () => page.evaluate(() => { const X = window.__x, at = X.SCI["2.3"]; return X.QV.fc.deck.filter(i => { const e = X.EV.find(x => x.id === X.QB[i].e); return X.SCI[e.sc.split("–").pop()] > at; }).length; });
  const fcN = await page.evaluate(() => window.__x.QV.fc.deck.length);
  ok(fcN > 0 && fcN < 74 && await fcLate() === 0 && /more cards are from scenes you have not read yet/.test(await inner("#qv-main .fr9-more")), `Flashcards: ${fcN} of 74 cards, none from after 2.3, and a line counts the others`);
  await page.click('#qv-main [data-fr9all="fc"]');
  ok(await page.evaluate(() => window.__x.QV.fc.deck.length) === 74 && !(await page.$("#qv-main .fr9-more")), "Show them deals all 74");
  await page.click('[data-qv="explode"]'); await page.click("#xf-res [data-explode]"); await page.click('#dlg-explode [aria-label="Previous quotation"]');
  ok(await page.isVisible("#dlg-explode .fr9-top"), "Explode: a quotation from a later scene is covered");
  await page.click('#dlg-explode .fr9-top [data-sgo^="readsc:"]');
  ok(await until(page, () => !document.querySelector("dialog[open]")) && /^#read-/.test(await page.evaluate(() => location.hash)), "Read on in the pop-up closes it and opens the next scene");
  await go("#quotes"); await page.click('[data-qv="bank"]');
  // 5c. the title-page games at 1.1: the sisters, the character quiz and the Porter's list give nothing away
  const reachTo = async sc => { await page.click("#t-display"); await page.selectOption("#fr9-at", sc); await page.click("[data-rp9-close]"); ok(await reach() === sc, "read up to " + sc); };
  await reachTo("1.1"); await go("#home");
  const sisSpoil = /\b(1\.[2-9]|[2-5]\.\d)\b|Banquo’s debt|grieve|chair is filled|Lay on|ending of a life|woman born|Birnam|wood begins|sleepwalking|Sleep no more|ghost|hands shall|damned spot|idiot|dagger|poor player|pricking|Double, double, less/i;
  const drawn = new Set(); let spoilt = "";
  for (const w of ["0", "1", "2", "-1"]) for (let k = 0; k < 22; k++) {
    await page.click(w === "-1" ? '.sis5-foot [data-h5ask="-1"]' : '.sis5-three [data-h5ask="' + w + '"]');
    const q = (await inner("#sis5-out blockquote")).replace(/\s+/g, " ").trim(); drawn.add(q); if (sisSpoil.test(q)) spoilt = q;
  }
  ok(!spoilt && drawn.size >= 6, `the sisters at 1.1: ${drawn.size} different prophecies in 88 asks, none gives a later scene away` + (spoilt ? " (but: " + spoilt + ")" : ""));
  const cqPick = () => page.evaluate(() => { const k = document.querySelectorAll(".cq5-dots i.on").length, q = window.__x.CQ5[k][1]; for (const key of ["macduff", "banquo", "witches", "porter"]) { const i = q.findIndex(o => o[1] === key); if (i >= 0) return String(i); } return "0"; });
  await page.click('#h5-cq [data-h5cq="start"]');
  const cqSeen = [];
  for (let k = 0; k < 8; k++) { cqSeen.push(...await page.evaluate(() => [...document.querySelectorAll("#h5-cq .cq5-o")].map(b => b.textContent))); await page.click('#h5-cq .cq5-o[data-h5cq="' + await cqPick() + '"]'); }
  ok(cqSeen.includes("A letter with news that cannot wait.") && !cqSeen.some(t => /candle|Birnam|walk about in it|should have come later|Wash your hands|murdered it|What’s done|feel it as a man|Grieve properly/.test(t)), "the character quiz at 1.1 shows the safe options (" + cqSeen.length + " seen)");
  ok(/Macduff/.test(await inner("#h5-cq h2")) && /limited service/.test(await inner("#h5-cq .cq5-line")) && !/worst possible moment|4\.3/.test(await inner("#h5-cq")), "the result (Macduff) quotes 2.3, not 4.3, and does not say he leaves home");
  const pl = async () => page.evaluate(() => [...document.querySelectorAll("#home-body .porter li")].map(l => l.textContent.replace(/\s+/g, " ")));
  let rows = await pl();
  ok(rows.filter(t => /Not read yet/.test(t)).length >= 6 && !rows.some(t => /a guest is there|damnèd|rub the stain|march while tyrants/.test(t)), "the Porter's list at 1.1: " + rows.filter(t => /Not read yet/.test(t)).length + " riddles say Not read yet, the ghost's among them");
  const eggs0 = await page.evaluate(() => localStorage.getItem("lf-eggs"));
  await page.evaluate(() => localStorage.setItem("lf-eggs", JSON.stringify(["ghost"]))); await go("#read-1.1"); await go("#home");
  ok((await pl()).some(t => /✓ Found \(from a scene you have not read yet\)/.test(t)) && !(await pl()).some(t => /guest at the feast|a guest is there/.test(t)), "a secret already found from a later scene shows as found, without its name or riddle");
  await page.evaluate(v => v == null ? localStorage.removeItem("lf-eggs") : localStorage.setItem("lf-eggs", v), eggs0);
  await reachTo(await page.evaluate(() => window.__x.PLAY[window.__x.PLAY.length - 1].id)); await go("#home");
  rows = await pl();
  ok(!rows.some(t => /Not read yet/.test(t)) && rows.some(t => /a guest is there/.test(t)), "at the last scene the Porter's list shows every riddle");
  await page.click('#h5-cq [data-h5cq="start"]');
  const cqAll = [];
  for (let k = 0; k < 8; k++) { cqAll.push(...await page.evaluate(() => [...document.querySelectorAll("#h5-cq .cq5-o")].map(b => b.textContent))); await page.click('#h5-cq .cq5-o[data-h5cq="' + await cqPick() + '"]'); }
  ok(cqAll.includes("A candle, kept burning all night.") && /feel it as a man/.test(await inner("#h5-cq .cq5-line")) && /worst possible moment/.test(await inner("#h5-cq")), "at the last scene the quiz and its result are as written");
  const drawnAll = new Set();
  for (let k = 0; k < 60; k++) { await page.click('.sis5-foot [data-h5ask="-1"]'); drawnAll.add((await inner("#sis5-out blockquote")).replace(/\s+/g, " ").trim()); }
  ok([...drawnAll].some(q => sisSpoil.test(q)), `at the last scene the sisters may draw any prophecy (${drawnAll.size} different in 60 asks)`);
  await reachTo("2.3");
  // 6. it persists, and turning it off restores everything
  await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  ok(await store(page, "lf9-first") === "1" && await reach() === "2.3", "after a reload the setting and the reach are still there");
  await go("#e15");
  ok(await page.isVisible("#leaf .fr9-top"), "and the covers are back");
  await page.click("#t-display"); await page.click('[data-fr9="toggle"]'); await page.click("[data-rp9-close]");
  ok(await store(page, "lf9-first") === "0" && await page.isVisible("#leaf-title") && !(await page.evaluate(() => !!document.querySelector("#leaf .fr9-cv"))), "turning it off shows the page without a cover");
  await go("#quotes");
  ok(/Showing 74 of 74/.test(await text(page, "#qb-count")) && !/not read yet/.test(await text(page, "#qb-count")), "Quotes: all 74, no note");
  await go("#home");
  ok(/She should have died hereafter/.test(await inner("#home-body .tp-lede")), "title page: with First reading off, the lede is whole again");
  await go("#arcs");
  ok(!/follow each character to the end/.test(await inner("#arcs-body")), "Arcs: back in full after a view switch");
  await go("#people-macbeth");
  ok(!/follows them through the whole play/.test(await inner(".person-page")) && (await page.evaluate(() => document.querySelectorAll(".map-box line.me").length)) === 14, "People: all 14 links and the page");
  await go("#read-2.2");
  ok(!/Next: /.test(await inner(".rd-turn .red")), "Play: titles are back");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px at the end`);
}

// ---------- J15: Read it in the play, from a bank card and from My quotations ----------
const MINE15 = [
  { t: "hide your fires", sp: "MACBETH", ref: "1.4", sc: "1.4" },
  { t: "Is this a dagger which I see before me", sp: "MACBETH", ref: "2.1.33" },
  { t: "Stars, hide your fires, / Let not light see my black and deep desires.", sp: "Macbeth, aside", ref: "1.3", sc: "1.3" },
  { t: "Stars", sp: "MACBETH", ref: "1.4", sc: "1.4" },
  { t: "xyzzy plugh", sp: "MACBETH", ref: "1.4", sc: "1.4" },
  { t: "xyzzy nothing", sp: "", ref: "", sc: "" },
];
const MINE15INIT = `try { if (!localStorage.getItem("lf-mine")) localStorage.setItem("lf-mine", ${JSON.stringify(JSON.stringify(MINE15))}); } catch (e) {}`;
// First reading on, read up to 1.2, through the Settings panel (as a pupil would)
const firstOn12 = async page => {
  await page.click("#t-display"); await page.click('[data-fr9="toggle"]'); await page.selectOption("#fr9-at", "1.2"); await page.click("[data-rp9-close]");
  ok(await store(page, "lf9-first") === "1" && await store(page, "lf9-reach") === "1.2", "First reading is on, read up to 1.2");
};
const fold15 = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
async function j15(page, o) {
  const w = page.viewportSize().width;
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await hashIs(page, h); await page.waitForTimeout(200); };
  // the line that has keyboard focus: its row text (folded), and whether it is clear of the toolbar
  const landed = () => page.evaluate(() => { const a = document.activeElement, rl = a && a.closest && a.closest("#rd-text .rl"); if (!rl) return null; const barh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh")) || 0, r = rl.getBoundingClientRect(); return { t: rl.textContent, top: r.top, barh, r: rl.dataset.r }; });
  // the jump scrolls smoothly a moment after the scene draws: wait for the focused line to be in view and the page to be still
  const waitLanded = async () => { const f = await until(page, () => { const a = document.activeElement, rl = a && a.closest && a.closest("#rd-text .rl"); return !!rl && rl.getBoundingClientRect().top < innerHeight; }); await settle(page); await page.waitForTimeout(150); return f; };
  const bank = async q => { await go("#quotes"); if (await page.getAttribute('[data-qv="bank"]', "aria-pressed") !== "true") await page.click('[data-qv="bank"]'); await page.fill("#qb-search", q); await page.waitForTimeout(150); return page.locator("#qb-results .qcard", { hasText: q }).first(); };
  // 1. a bank card: Stars, hide your fires
  let card = await bank("Stars, hide your fires");
  ok(await card.locator("[data-qip]").count() === 1 && (await card.locator(".acts button").allTextContents()).join(" · ").startsWith("Explode · Read it · ") && await card.locator(".who3 [data-openev]").count() === 1, "the bank card has Read it after Explode, and its moment is a link in the line under the quotation: " + (await card.locator(".acts button").allTextContents()).join(" · "));
  await card.locator("[data-qip]").click();
  ok(await hashIs(page, "#read-1.4"), "it opens #read-1.4");
  ok(await waitLanded(), "the keyboard is on a line of the play");
  let L = await landed();
  ok(L && fold15(L.t).includes("stars hide your fires"), "the focused line holds the quotation: " + (L ? L.t.trim().slice(0, 60) : "none"));
  ok(L && L.top >= L.barh + 30 - 1 && L.top < page.viewportSize().height - 20, `and it is on screen, clear of the toolbar and place marker (top ${L ? Math.round(L.top) : "?"}, needs ${L ? Math.round(L.barh + 30) : "?"})`);
  // 2. a quotation over two lines opens at its first
  card = await bank("Is this a dagger");
  await card.locator("[data-qip]").click();
  ok(await hashIs(page, "#read-2.1") && await waitLanded(), "Is this a dagger… opens #read-2.1 at a line");
  L = await landed(); ok(L && fold15(L.t).includes("is this a dagger which i see before me") && !fold15(L.t).includes("the handle toward"), "the focused line is the first of the two: " + (L ? L.t.trim().slice(0, 60) : "none"));
  // 3. a bank quotation from an event over two scenes, whose words are in the second
  const rg = await page.evaluate(() => { const X = window.__x, f = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
    for (const x of X.QB) { const e = X.EV.find(v => v.id === x.e); if (!e || !e.sc.includes("–")) continue; const [a, b] = e.sc.split("–"); const k = f(x.q.t.split(" / ")[0].split("…")[0]); if (k.length < 12) continue;
      const has = sc => X.LBS[X.SCI[sc]].some(L => f(L.p).includes(k.slice(0, 24))); if (!has(a) && has(b)) return { q: x.q.t.split(" / ")[0].slice(0, 24), sc: b, ev: e.sc, k: k.slice(0, 24) }; } return null; });
  ok(!!rg, "found a bank quotation from a two-scene event whose words are in the second scene" + (rg ? ": " + rg.ev + ", ‘" + rg.q + "’" : ""));
  if (rg) { card = await bank(rg.q); await card.locator("[data-qip]").click();
    ok(await hashIs(page, "#read-" + rg.sc) && await waitLanded() && fold15((await landed()).t).includes(rg.k), "it opens the second scene, " + rg.sc + ", at that line"); }
  // 4. keyboard: focus the button and press Enter
  card = await bank("Stars, hide your fires");
  await card.locator("[data-qip]").focus(); await page.keyboard.press("Enter");
  ok(await hashIs(page, "#read-1.4") && await waitLanded() && fold15((await landed()).t).includes("stars hide your fires"), "Enter on the button: the same landing, with focus on the line");
  // 5. My quotations
  await go("#quotes"); await page.click('[data-qv="mine"]');
  const mine = async i => { await go("#quotes"); if (await page.getAttribute('[data-qv="mine"]', "aria-pressed") !== "true") await page.click('[data-qv="mine"]'); await page.click(`[data-mine-read="${i}"]`); };
  await mine(0);
  ok(await hashIs(page, "#read-1.4") && await waitLanded() && fold15((await landed()).t).includes("stars hide your fires"), "a part-line save (‘hide your fires’) lands on its line, with focus");
  await mine(1);
  ok(await hashIs(page, "#read-2.1") && await waitLanded() && fold15((await landed()).t).includes("is this a dagger which i see before me"), "a save with no scene (ref 2.1.33) lands in 2.1 on its line");
  await mine(2);
  ok(await hashIs(page, "#read-1.4") && await waitLanded() && fold15((await landed()).t).includes("stars hide your fires"), "a bank save stored under 1.3 (event 1.3–1.4) lands in 1.4 on its line");
  await mine(3);
  ok(await hashIs(page, "#read-1.4") && await until(page, () => !document.getElementById("view-read").hidden), "a one-word save (‘Stars’) opens 1.4");
  ok(await waitLanded() && /stars/.test(fold15((await landed()).t)), "on the first line in 1.4 holding the word: " + ((await landed())?.t || "").trim().slice(0, 50));
  await mine(4);
  ok(await hashIs(page, "#read-1.4") && await until(page, () => !document.getElementById("view-read").hidden && scrollY < 400), "words not in the scene open 1.4 at the top");
  await page.evaluate(() => { document.getElementById("announce").textContent = ""; });
  await mine(5); await page.waitForTimeout(250);
  ok(await page.evaluate(() => location.hash) === "#quotes" && await page.evaluate(() => !document.getElementById("view-quotes").hidden), "words with no scene that cannot be found: the page stays on My quotations");
  ok(await text(page, "#announce") === "Couldn’t find that line in the play.", "and says: " + await text(page, "#announce"));
  // 7. no sideways scroll with every card shown
  await go("#quotes"); await page.click('[data-qv="bank"]'); await page.fill("#qb-search", ""); await page.waitForTimeout(150);
  const more = page.locator("#qb-results ~ * button, .s9-more button").filter({ hasText: /Show all|more/i });
  if (await more.count()) await more.first().click().catch(() => {});
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll on the quotation bank at ${w}px (${await page.evaluate(() => document.querySelectorAll("#qb-results .qcard").length)} cards)`);
  // 6. First reading: a later quotation opens with the jump bar, and the reach stays
  await firstOn12(page);
  const q3 = await page.evaluate(() => { const X = window.__x, x = X.QB.find(x => X.EV.find(e => e.id === x.e).sc.startsWith("3.")); return x.q.t.split(" / ")[0].slice(0, 20); });
  await go("#quotes"); await page.click('[data-qv="bank"]'); await page.fill("#qb-search", q3);
  await until(page, () => !!document.querySelector('#qb-count [data-fr9all="qb"]') && !document.querySelector("#qb-results .qcard"));
  ok(!(await page.locator("#qb-results .qcard [data-qip]").count()) && await page.isVisible('#qb-count [data-fr9all="qb"]'), "First reading: the 3.x quotation ‘" + q3 + "’ is behind Show them");
  await page.click('#qb-count [data-fr9all="qb"]');
  await page.locator("#qb-results .qcard [data-qip]").first().click();
  ok(await until(page, () => /^#read-3\./.test(location.hash)), "First reading: a 3.x quotation opens " + await page.evaluate(() => location.hash));
  ok(await until(page, () => { const j = document.querySelector(".fr9-jump"); return !!j && !!j.offsetParent; }), "the jump bar shows");
  ok(await store(page, "lf9-reach") === "1.2", "and lf9-reach is still 1.2");
}

// ---------- J16: Your trail (#tr11) ----------
async function j16(page, o) {
  const w = page.viewportSize().width, narrow = w <= 640;
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await hashIs(page, h); await page.waitForTimeout(200); };
  const shown = () => page.evaluate(() => { const n = document.getElementById("tr11"); return !!n && !n.hidden && !!n.offsetParent; });
  const crumbs = () => page.evaluate(() => [...document.querySelectorAll("#tr11 .tr11-b:not(.tr11-more)")].map(e => e.textContent));
  const cur = () => page.evaluate(() => document.querySelector('#tr11 [aria-current="location"]')?.textContent ?? null);
  const data = () => page.evaluate(() => window.__x.TR11.c.map(c => c.k));
  const expand = async () => { if (await page.locator("#tr11 [data-tr11-more]").count()) await page.click("#tr11 [data-tr11-more]"); };
  const sync = () => page.waitForTimeout(120);
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on"); }
  // 1. a fresh tab: no trail; Read it in the play makes two places
  await page.waitForSelector("#qb-results .qcard"); await sync();
  ok(!(await shown()), "fresh, on the quotation bank: the trail is hidden (one place)");
  await page.fill("#qb-search", "Stars, hide your fires"); await page.waitForTimeout(150);
  await page.locator("#qb-results .qcard", { hasText: "Stars, hide your fires" }).first().locator("[data-qip]").click();
  await hashIs(page, "#read-1.4"); await sync();
  ok(await shown(), "after Read it in the play the trail shows");
  ok(JSON.stringify(await crumbs()) === JSON.stringify(["Quotation bank", "Play 1.4"]), "crumbs: " + (await crumbs()).join(" › "));
  ok(await page.evaluate(() => { const b = [...document.querySelectorAll("#tr11 .tr11-b")]; return b[b.length - 1].getAttribute("aria-current") === "location" && b[b.length - 1].tagName === "SPAN"; }), "the last is the current place (aria-current, not a button)");
  ok(await page.evaluate(() => !!sessionStorage.getItem("lf10-trail") && !Object.keys(localStorage).some(k => k.startsWith("lf10-"))), "it is kept in sessionStorage (lf10-trail), and nothing lf10- is in localStorage");
  // 2. scroll in 1.4, then the timeline from On the timeline
  await page.evaluate(() => scrollTo({ top: Math.min(1200, document.documentElement.scrollHeight - innerHeight), behavior: "instant" })); await settle(page); await page.waitForTimeout(150);
  const yRead = await page.evaluate(() => Math.round(scrollY));
  await page.evaluate(() => document.querySelector(".rd-links .sclink").click());   // a script click, so the browser does not scroll to the link first
  await until(page, () => /^#e\d+$/.test(location.hash)); await sync();
  const tlLab = await page.evaluate(() => "Timeline " + window.__x.EV[window.__x.S.i].sc);
  const yKept = await page.evaluate(() => window.__x.TR11.c.find(c => c.k === "read-1.4")?.y);
  ok(Math.abs(yKept - yRead) <= 2, `the Play 1.4 crumb keeps its scroll position (${yKept}, scrolled to ${yRead})`);
  // 3. a thread, 4. Plan
  if (await page.locator('#view-timeline [data-trace="motif:dark"]:visible').count()) await page.locator('#view-timeline [data-trace="motif:dark"]:visible').first().click(); else await go("#trace-motif-dark");
  await hashIs(page, "#trace-motif-dark"); await sync();
  await nav(page, "plan"); await hashIs(page, "#plan"); await sync();
  const five = ["Quotation bank", "Play 1.4", tlLab, "Darkness & light", "Plan"];
  await expand();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(five), "five places: " + (await crumbs()).join(" › "));
  // 5. back to Play 1.4, at the same height
  await expand();
  await page.click('#tr11 [data-tr11="1"]');
  ok(await hashIs(page, "#read-1.4"), "the Play 1.4 crumb opens #read-1.4");
  ok(await until(page, y => Math.abs(scrollY - y) <= 60, yRead), `at the same place on the page (${await page.evaluate(() => Math.round(scrollY))}, was ${yRead})`);
  await sync(); await expand();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(five) && await cur() === "Play 1.4", "the trail keeps all five, Plan still last; current is Play 1.4");
  ok(await page.evaluate(() => document.activeElement?.getAttribute("aria-current") === "location" && document.activeElement.closest("#tr11")), "focus is on the current crumb");
  ok(await text(page, "#announce") === "Back to Play 1.4", "it says: " + await text(page, "#announce"));
  // 6. forward to Plan again
  await expand(); await page.click('#tr11 [data-tr11="4"]');
  ok(await hashIs(page, "#plan"), "the Plan crumb opens #plan"); await sync(); await expand();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(five) && await cur() === "Plan", "still five, current Plan");
  // 7. browser Back moves the marker
  await page.goBack(); await hashIs(page, "#read-1.4"); await sync(); await expand();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(five) && await cur() === "Play 1.4", "Back: the marker moves to Play 1.4, still five");
  // 12. keyboard: from the top of the page, Tab reaches the trail first; Enter routes and focus is on the current crumb
  await page.evaluate(() => { scrollTo(0, 0); document.getElementById("main").focus(); });
  await page.keyboard.press("Tab");
  if (await page.evaluate(() => document.activeElement?.hasAttribute("data-tr11-more"))) { await page.keyboard.press("Enter"); await sync(); }
  const kb = await page.evaluate(() => ({ in: !!document.activeElement?.closest("#tr11"), t: document.activeElement?.textContent }));
  ok(kb.in && kb.t === "Quotation bank", "Tab from the top of the page reaches the trail first: " + kb.t);
  await page.keyboard.press("Enter");
  ok(await hashIs(page, "#quotes"), "Enter on the Quotation bank crumb opens #quotes");
  ok(await until(page, () => document.activeElement?.getAttribute("aria-current") === "location" && document.activeElement.textContent === "Quotation bank"), "and focus is on the current crumb");
  ok(await page.getAttribute('[data-qv="bank"]', "aria-pressed") === "true", "in the bank");
  // 8. reading on does not flood the trail; another tool on the same page updates the crumb
  await go("#read-1.4"); await sync();
  await page.click("#tr11 [data-tr11-x]"); await sync();
  ok(!(await shown()) && JSON.stringify(await data()) === JSON.stringify(["read-1.4"]) && await text(page, "#announce") === "Trail cleared", "Clear: one place left, the row hides, and it says Trail cleared");
  await page.click(".rd-turn .red"); await hashIs(page, "#read-1.5"); await sync();
  await page.click(".rd-turn .red"); await hashIs(page, "#read-1.6"); await sync();
  ok(JSON.stringify(await data()) === JSON.stringify(["read-1.6"]) && !(await shown()), "Next scene twice: still one place (Play 1.6), the row hidden");
  await nav(page, "quotes"); await hashIs(page, "#quotes"); await sync();
  await page.click('[data-qv="mine"]'); await sync();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(["Play 1.6", "My quotations"]), "Quotes, then My quotations: " + (await crumbs()).join(" › "));
  await page.click('[data-qv="bank"]'); await sync();
  ok(JSON.stringify(await crumbs()) === JSON.stringify(["Play 1.6", "Quotation bank"]), "and the bank in the same view: " + (await crumbs()).join(" › "));
  // 9. at most six places
  for (const h of ["#e5", "#arcs", "#trace-theme-ambition", "#know", "#prophecies", "#people-banquo", "#aos", "#workshop-words"]) { await go(h); await sync(); }
  const d9 = await data();
  ok(d9.length === 6 && !d9.includes("read-1.6") && !d9.includes("quotes:bank") && d9[5] === "workshop-words" && await page.evaluate(() => window.__x.TR11.i === 5), "eight more places: six kept, the oldest gone, the current last (" + d9.join(", ") + ")");
  await expand();
  const c9 = await crumbs();
  ok(c9[0] === "Ambition" && c9[3] === "Banquo" && c9[5] === "Workshop: Word explorer" && await cur() === c9[5], "labels: " + c9.join(" › "));
  // 10. a reload keeps it
  await page.reload(); await page.waitForSelector("#t-help", { state: "attached" }); await sync(); await sync();
  ok(JSON.stringify(await data()) === JSON.stringify(d9) && await page.evaluate(() => window.__x.TR11.i === 5), "after a reload: the same places and the same current one");
  // 14. phones: the last two show, with +N earlier
  if (narrow) {
    ok(await page.evaluate(() => document.querySelectorAll("#tr11 .tr11-b:not(.tr11-more)").length) === 2 && await text(page, "#tr11 [data-tr11-more]") === "+4 earlier", "390px: two crumbs and +4 earlier");
    await page.click("#tr11 [data-tr11-more]");
    ok((await crumbs()).length === 6 && await page.evaluate(() => document.activeElement?.textContent === "Ambition"), "pressing it shows all six, focus in the trail");
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at 390px with the trail open");
    const ov = await page.evaluate(() => { const a = document.querySelector("#tr11 [data-tr11-x]").getBoundingClientRect(), r = document.querySelector(".s9-ribbon")?.getBoundingClientRect(); if (!r) return false; return !(a.right <= r.left || r.right <= a.left || a.bottom <= r.top || r.bottom <= a.top); });
    ok(!ov, "Clear is not under the ribbon");
    await page.setViewportSize({ width: 320, height: 640 }); await sync();
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at 320px");
    await page.setViewportSize({ width: 390, height: 844 }); await sync();
  } else {
    ok((await crumbs()).length === 6 && !(await page.locator("#tr11 [data-tr11-more]").count()), "wide screens show all six, with no +N earlier");
    ok(await page.evaluate(() => { const n = document.getElementById("tr11").getBoundingClientRect(), b = document.querySelector(".bar").getBoundingClientRect(); return n.top >= b.bottom - 1; }), "the trail sits below the toolbar");
  }
  if (o.dark) ok(await page.evaluate(() => { const c = document.querySelector('#tr11 [aria-current="location"]'); return getComputedStyle(c).color !== getComputedStyle(document.body).backgroundColor && getComputedStyle(c).color === getComputedStyle(document.documentElement).getPropertyValue("--blood").trim().replace(/^#(..)(..)(..)$/, (m, r, g, b) => `rgb(${parseInt(r, 16)}, ${parseInt(g, 16)}, ${parseInt(b, 16)})`); }), "dark: the current crumb is in the dark blood red");
  // 11. where it hides: the title page, Step by step, Present
  await go("#home"); await sync();
  ok(!(await shown()), "the title page hides it");
  await go("#steps"); await sync();
  ok(!(await shown()) && !(await data()).some(k => k.startsWith("steps")), "Step by step hides it and is not recorded");
  await go("#arcs"); await sync();
  await page.waitForFunction(() => { const n = document.getElementById("tr11"); return !!n && !n.hidden && !!n.offsetParent; }, null, { timeout: 4000 }).catch(() => {});   // the trail is redrawn after the view changes: wait for it, don't rely on a fixed pause
  ok(await shown(), "back on Arcs it shows");
  await page.click("#t-display"); await page.click('#display-panel [data-rp9t="t-present"]'); await page.click("[data-rp9-close]");
  ok(await page.evaluate(() => document.documentElement.dataset.present === "1") && !(await shown()), "Present hides it");
  await page.click("#t-display"); await page.click('#display-panel [data-rp9t="t-present"]'); await page.click("[data-rp9-close]");
  ok(await shown(), "Present off: it shows again");
  // 15. the ribbon still takes the pupil back (its return is shared with the trail)
  await go("#read-2.1"); await page.evaluate(() => scrollTo({ top: 900, behavior: "instant" })); await settle(page);
  await page.evaluate(() => document.querySelector(".s9-ribbon").click());
  if (await page.isVisible("#egg")) await page.click("#egg [data-eggclose]");
  const ry = JSON.parse(await store(page, "lf9-ribbon") || "{}").y;
  await page.click("#home-btn"); await page.click("[data-s9back]");
  ok(await hashIs(page, "#read-2.1") && await until(page, y => Math.abs(scrollY - y) <= 2, ry), "the ribbon still returns to its place (" + ry + ")");
  // 13. First reading: labels are numbers, thread names and tools, never titles; a place beyond the reach is left out unless it is the current one
  await firstOn12(page);
  const e3 = await page.evaluate(() => window.__x.EV.find(e => e.sc.startsWith("3.")));
  await go("#e" + e3.id); await sync(); await go("#read-4.2"); await sync(); await expand();
  const c13 = await crumbs();
  const leak = await page.evaluate(cs => { const X = window.__x, t = [...X.EV.map(e => e.title), ...X.PLAY.map(p => p.t)].filter(Boolean); return cs.filter(c => t.some(x => c.includes(x) || x === c)); }, c13);
  ok(!c13.includes("Timeline " + e3.sc) && c13.includes("Play 4.2") && !leak.length, "First reading: no crumb beyond the reach but the current one; " + c13.slice(-3).join(" › ") + (leak.length ? " (titles: " + leak.join(", ") + ")" : ", no titles"));
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px at the end`);
}

// ---------- J17: Choose a scene by picture (V06) ----------
async function j17(page, o) {
  const w = page.viewportSize().width;
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on"); }
  if (o.first) { await firstOn12(page); await page.waitForSelector("[data-rpics]"); }
  await page.waitForSelector("[data-rpics]");
  // 1. closed: nothing drawn
  ok(await page.evaluate(() => document.querySelectorAll(".rd-sc").length) === 29, "the 29 numbered scene buttons are still there");
  ok(await page.getAttribute("[data-rpics]", "aria-expanded") === "false" && await page.getAttribute("[data-rpics]", "aria-controls") === "rd-pics", "Choose by picture: aria-expanded is false and it controls #rd-pics");
  ok(await page.evaluate(() => { const p = document.getElementById("rd-pics"); return !!p && p.hidden && p.querySelectorAll("svg").length === 0; }), "closed: #rd-pics is hidden and holds no drawing");
  // 2. open by keyboard
  await page.focus("[data-rpics]"); await page.keyboard.press("Enter");
  ok(await page.getAttribute("[data-rpics]", "aria-expanded") === "true" && await page.evaluate(() => document.activeElement.matches("[data-rpics]")), "Enter opens the panel and focus stays on the button");
  ok(await page.evaluate(() => document.querySelectorAll("#rd-pics .rd-th[data-rpic]").length) === 29, "29 pictures in the panel");
  // 3. what is inside
  const I = await page.evaluate(() => { const P = document.getElementById("rd-pics"), ths = [...P.querySelectorAll(".rd-th")]; return {
    bad: P.querySelectorAll(".vg-prop,[tabindex],.vig,.vig-svg").length,
    anim: P.getAnimations({ subtree: true }).length,
    svgs: [...P.querySelectorAll("svg")].length, hid: [...P.querySelectorAll("svg")].every(s => s.getAttribute("aria-hidden") === "true"),
    names: ths.every(t => /^[1-5]\.[1-9] · ./.test(t.getAttribute("aria-label")) && t.getAttribute("aria-label") === t.title),
    cur: ths.filter(t => t.getAttribute("aria-current") === "true").map(t => t.dataset.rpic),
    unread: ths.filter(t => t.classList.contains("unread")).map(t => ({ n: +t.dataset.rpic, svg: t.querySelectorAll("svg").length, lab: t.getAttribute("aria-label") })),
    groups: P.querySelectorAll('[role="group"][aria-labelledby]').length }; });
  ok(I.bad === 0, "no hidden-prop button, tab stop, .vig or .vig-svg inside the panel");
  ok(I.anim === 0, "nothing in the panel animates (" + I.anim + " animations)");
  ok(I.hid && I.svgs > 0, "every drawing is aria-hidden (" + I.svgs + " drawings)");
  ok(I.names, "every button's aria-label is \"1.3 · title\" and equals its title");
  ok(I.groups === 5, "five act groups, each labelled");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll with the panel open at ${w}px`);
  if (!o.first) {
    ok(I.cur.length === 1 && I.cur[0] === "0" && I.svgs === 29 && I.unread.length === 0, "the current scene (1.1) is marked aria-current, and all 29 have a drawing");
    // 4. pick 1.3
    const props0 = await store(page, "lf-props");
    await page.click('.rd-th[data-rpic="2"]');
    ok(await hashIs(page, "#read-1.3") && await until(page, () => document.getElementById("rd-title")?.textContent.trim() === "The witches greet Macbeth and Banquo"), "picking the 1.3 picture opens #read-1.3");
    ok(await page.evaluate(() => document.getElementById("rd-pics").hidden) && await page.getAttribute("[data-rpics]", "aria-expanded") === "false", "the panel closes");
    ok(await activeId(page) === "rd-title", "focus goes to the scene title");
    ok(await store(page, "lf-props") === props0, "picking a picture does not touch the props game (lf-props)");
    ok(await page.evaluate(() => { const v = document.querySelector(".view:not([hidden]) .vig-svg"); return !!v && !!v.closest("figure.vig") && !v.closest("#rd-pics"); }), "the real, animated picture is still the scene's first .vig-svg");
    // 5. Escape returns to the button
    await page.focus("[data-rpics]"); await page.keyboard.press("Enter");
    await page.focus('.rd-th[data-rpic="0"]'); await page.keyboard.press("Escape");
    ok(await page.evaluate(() => document.getElementById("rd-pics").hidden) && await page.evaluate(() => document.activeElement.matches("[data-rpics]")), "Escape closes the panel and focus returns to Choose by picture");
    // 6. Highlight bars
    await readTools(page); await page.selectOption("#rd-mot", await page.evaluate(() => document.querySelector("#rd-mot option:not([value=''])").value));
    await page.focus("[data-rpics]"); await page.keyboard.press("Enter");
    ok(await page.evaluate(() => { const b = [...document.querySelectorAll("#rd-pics .rd-th i")]; return b.length === 29 && b.every(i => /--h/.test(i.getAttribute("style"))); }), "Highlight on: each picture has a bar with --h");
  } else {
    // First reading, read up to 1.2
    ok(I.unread.length === 27 && I.unread.every(u => u.svg === 0 && /· Not read yet$/.test(u.lab) && !/[a-z]{5}/.test(u.lab.replace("Not read yet", ""))), "First reading: " + I.unread.length + " pictures not reached are blank leaves named Not read yet");
    ok(I.svgs === 2, "only the two reached scenes have a drawing (" + I.svgs + ")");
  }
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px at the end`);
}

// ---------- J18: Undo a removed quotation ----------
const MINE18 = [
  { t: "Out, damned spot: out, I say.", sp: "Lady Macbeth", ref: "5.1.35", sc: "5.1", k: "20" },
  { t: "Is this a dagger which I see before me, / The handle toward my hand?", sp: "Macbeth", ref: "2.1.33", sc: "2.1", k: "8" },
  { t: "Stars, hide your fires, / Let not light see my black and deep desires.", sp: "Macbeth, aside", ref: "1.4.50", sc: "1.4", k: "4" },
];
const MINE18INIT = `try { if (!localStorage.getItem("lf-mine")) localStorage.setItem("lf-mine", ${JSON.stringify(JSON.stringify(MINE18))}); } catch (e) {}`;
async function j18(page) {
  const w = page.viewportSize().width;
  const mineList = () => page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine") || "[]").map(x => x.t.slice(0, 8)));
  const names = a => a.map(x => x.t.slice(0, 8));
  const tabCount = async () => (await text(page, '[data-qv="mine"]')).replace(/\D+/g, "");
  const toast = () => page.evaluate(() => { const t = document.getElementById("s7toast"); return { hidden: t.hidden, text: t.textContent, hasUndo: !!t.querySelector("[data-ud12]"), undoFocused: document.activeElement?.matches?.("[data-ud12]") || false }; });
  const lis = () => page.evaluate(() => [...document.querySelectorAll("#qv-main .mine li")].map(l => l.querySelector("blockquote").textContent.slice(1, 9)));
  const focusedLi = () => page.evaluate(() => { const a = document.activeElement, li = a && a.closest && a.closest("#qv-main .mine li"); return li ? [...li.parentNode.children].indexOf(li) : -1; });
  const notBody = () => page.evaluate(() => !!document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement);
  const inside = () => page.evaluate(() => { const r = document.getElementById("s7toast").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; });
  const noSide = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const toMine = async () => { await page.evaluate(() => { location.hash = "#quotes"; }); await hashIs(page, "#quotes"); if (await page.getAttribute('[data-qv="mine"]', "aria-pressed") !== "true") await page.click('[data-qv="mine"]'); await page.waitForSelector("#qv-main .mine li"); };
  // Remove from the keyboard (focus the button, press Enter) or with the mouse
  const kbRemove = async i => { await page.focus(`[data-mine-del="${i}"]`); await page.keyboard.press("Enter"); };
  // the page's clock is faked (see the run options): time passes as usual until we ask for more, so the 8 s are not left to a slow runner
  await toMine();
  ok(await tabCount() === "3" && (await lis()).length === 3, "three saved quotations, tab counts 3");
  // 1. Remove the second from the keyboard: two left, the toast offers Undo and the button has focus
  await kbRemove(1);
  let T = await toast();
  ok((await mineList()).join() === names([MINE18[0], MINE18[2]]).join(), "Remove: lf-mine holds the other two");
  ok(!T.hidden && T.text.includes("Quotation removed.") && T.hasUndo, "the toast says Quotation removed. and offers Undo");
  ok(T.undoFocused, "Remove from the keyboard: Undo has focus");
  ok(await tabCount() === "2" && (await lis()).length === 2, "the tab count and the list both say 2");
  await page.waitForTimeout(700);   // the toast slides in
  ok(await inside() && await noSide(), `the toast is inside the screen and the page does not scroll sideways at ${w}px`);
  if (w < 641) ok(await page.evaluate(() => document.querySelector("#s7toast [data-ud12]").getBoundingClientRect().height >= 43.5), "the Undo button is at least 44px tall");
  await clockTo(page, await clockNow(page) + 30000);
  T = await toast();
  ok(!T.hidden && T.hasUndo && T.undoFocused, "with keyboard focus on Undo the offer waits (30 s later it is still there)");
  // 2. Undo: the same list in the same order, focus on the restored item, and a moment's confirmation
  await page.click("#s7toast [data-ud12]");
  ok(JSON.stringify(await page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine")))) === JSON.stringify(MINE18), "Undo: lf-mine is exactly what it was, in the same order");
  T = await toast();
  ok(!T.hidden && /Put back in My quotations\./.test(T.text) && !T.hasUndo, "the toast says Put back in My quotations., without another Undo");
  ok(await focusedLi() === 1 && await tabCount() === "3" && (await lis()).length === 3, "focus is on the restored quotation (second), and the tab count is 3 again");
  // 3. Remove two with the mouse, Undo: only the last one comes back
  await page.click('[data-mine-del="0"]');
  T = await toast();
  ok(T.hasUndo && !T.undoFocused && await notBody(), "Remove with the mouse: focus stays in the list, not on Undo or the body");
  await page.click('[data-mine-del="0"]');
  ok((await mineList()).join() === names([MINE18[2]]).join(), "two removed, one left");
  await page.click("#s7toast [data-ud12]");
  ok((await mineList()).join() === names([MINE18[1], MINE18[2]]).join(), "Undo brings back only the second one removed, in its place");
  // 4. Remove, save the same quotation again from the bank, then Undo: no duplicate. The clock is paused so a slow runner cannot lose the offer.
  await page.click('[data-mine-del="0"]');
  ok((await mineList()).length === 1, "removed again, one left");
  await page.clock.pauseAt(await clockNow(page) + 1000);   // a second ahead: a slow runner must not ask for a time already gone
  await page.click('[data-qv="bank"]'); await page.fill("#qb-search", "Is this a dagger"); await page.clock.runFor(500); await page.waitForTimeout(250);
  await page.locator("#qb-results .qcard", { hasText: "Is this a dagger" }).first().locator("[data-sv5]").click();
  ok((await mineList()).length === 2, "saved again from the bank: two");
  ok(!(await toast()).hidden && (await toast()).hasUndo, "the Undo is still on offer");
  await page.click("#s7toast [data-ud12]");
  T = await toast();
  ok(/already back/.test(T.text) && (await mineList()).length === 2 && (await mineList()).filter(x => x === "Is this ").length === 1, "Undo says it is already back, and there is no duplicate");
  ok(await notBody(), "pressed from the bank tab, focus is not left on the page body");
  // 4b. Remove again with an Undo waiting, then save and remove the same quotation in the bank: the Undo is gone, so it cannot bring back what was removed last
  await page.click('[data-qv="mine"]'); await page.waitForSelector("#qv-main .mine li");
  await page.click('[data-mine-del="0"]');
  ok((await toast()).hasUndo && (await mineList()).length === 1, "removed again: Undo on offer, one left");
  await page.click('[data-qv="bank"]'); await page.fill("#qb-search", "Is this a dagger"); await page.clock.runFor(500); await page.waitForTimeout(250);
  const dagger = () => page.locator("#qb-results .qcard", { hasText: "Is this a dagger" }).first().locator("[data-sv5]");
  await dagger().click(); await dagger().click();
  T = await toast();
  ok((await mineList()).length === 1 && (T.hidden || !T.hasUndo), "saved and removed again in the bank: the earlier Undo is gone");
  await page.clock.resume();
  // 5. The browser refuses to keep it: Undo says so and the list is unchanged. (Back to three, then remove one.)
  await page.evaluate(v => localStorage.setItem("lf-mine", v), JSON.stringify(MINE18)); await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await toMine();
  await page.click('[data-mine-del="0"]');
  const before = await store(page, "lf-mine");
  await page.evaluate(() => { Storage.prototype.setItem = function () { throw new Error("quota"); }; });
  await page.click("#s7toast [data-ud12]");
  T = await toast();
  ok(/Couldn’t put it back/.test(T.text) && await store(page, "lf-mine") === before && (await lis()).length === (await mineList()).length, "storage refuses: Undo says Couldn’t put it back, and the list is as it was");
  ok(await focusedLi() >= 0 || await page.evaluate(() => !!document.activeElement?.closest?.("#qv-main")), "focus stays in the list");
  await page.click('[data-mine-del="0"]');
  T = await toast();
  ok(/Couldn’t remove it/.test(T.text) && !T.hasUndo && await store(page, "lf-mine") === before && (await lis()).length === (await mineList()).length, "storage refuses: Remove says Couldn’t remove it, with no Undo, and the quotation stays");
  // 6. After a mouse Remove the offer closes by itself, and waits while the pointer is over it. Escape elsewhere (the Settings panel) leaves it alone.
  await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await page.evaluate(v => localStorage.setItem("lf-mine", v), JSON.stringify(MINE18)); await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await toMine();
  await page.click('[data-mine-del="0"]'); await page.mouse.move(2, 2);
  ok(!(await toast()).hidden, "the toast is up after a mouse Remove");
  await page.click("#t-display"); await page.keyboard.press("Escape");
  ok(!(await toast()).hidden && (await toast()).hasUndo, "Escape in the Settings panel does not dismiss the Undo");
  await page.mouse.move(2, 2);
  const from = await clockNow(page);
  await clockTo(page, from + 6000);
  ok(!(await toast()).hidden, "6 s on, it is still there");
  await clockTo(page, from + 9000);
  const held = await page.evaluate(() => { const t = document.getElementById("s7toast"); return t.hidden ? "" : ` (still up: hover ${t.matches(":hover")}, focus ${document.activeElement?.id || document.activeElement?.tagName}, text ${t.textContent.trim().slice(0, 60)})`; });
  ok(!held, "9 s on, with nothing holding it, the toast has closed by itself" + held);
  // 7. Escape dismisses from the keyboard, and focus stays in the list
  await page.keyboard.press("Escape");   // closes the Settings panel if it is still open
  await page.evaluate(v => localStorage.setItem("lf-mine", v), JSON.stringify(MINE18)); await page.reload(); await page.waitForSelector("#t-help", { state: "attached" });
  await toMine();
  const n0 = (await lis()).length;
  await kbRemove(0);
  ok((await toast()).undoFocused, "Undo is focused after a keyboard Remove");
  await page.keyboard.press("Escape");
  T = await toast();
  ok(T.hidden, "Escape closes the toast");
  ok(await page.evaluate(() => !!document.activeElement?.closest?.("#qv-main")) && await notBody(), "and focus is in the list, not on the page body");
  ok((await lis()).length === n0 - 1, "the quotation stays removed");
  ok(await noSide(), `no sideways scroll at ${w}px at the end`);
}

// ---------- J19: Next step at the end of each scene ----------
async function j19(page, o) {
  const w = page.viewportSize().width;
  const noSide = async m => ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), m + ` (${w}px)`);
  const goScene = async id => { await page.evaluate(h => { location.hash = h; }, "#read-" + id); await hashIs(page, "#read-" + id); await until(page, id => document.getElementById("rd-title") && document.querySelector(".ns12") && document.querySelector(".rd-page"), id); await page.waitForTimeout(150); };
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on"); }
  if (o.second) return j19b(page);
  // 1. where it sits
  await page.waitForSelector(".ns12");
  const A = await page.evaluate(() => { const n = document.querySelector(".ns12"), nav = document.querySelector("nav.rd-turn");
    return { before: n.nextElementSibling === nav && n.parentElement === nav.parentElement && nav.parentElement.classList.contains("rd-page"), btns: n.querySelectorAll(".ns12-btn").length, red: n.querySelectorAll(".red").length, reds: nav.querySelectorAll(".btn.red").length, closed: !n.querySelector("details.ns12-more").open, h: n.querySelector("h4")?.textContent.trim(), lab: n.getAttribute("aria-labelledby") }; });
  ok(A.before, ".ns12 is the element just before nav.rd-turn inside .rd-page");
  ok(A.btns === 1 && A.red === 0 && A.reds === 1, "one suggestion button, not red; the only red button in the end area is Next scene");
  ok(A.closed && /^.?\s*Next step$/.test(A.h) && A.lab === "ns12-h", "the fold-out is closed; heading Next step labels the section");
  await noSide("no sideways scroll");
  // 2. the suggestion: Explode, opened without scrolling to the top
  ok(await text(page, ".ns12-btn") === "Explode ‘Stars, hide your fires’ →", "the button reads: " + await text(page, ".ns12-btn"));
  await page.locator(".ns12-btn").scrollIntoViewIfNeeded(); await settle(page);
  await page.click(".ns12-btn");
  ok(await until(page, () => document.getElementById("dlg-explode")?.open), "a real click opens the explosion dialogue");
  ok(await page.evaluate(() => scrollY) > 100, "the page has not scrolled to the top");
  await page.keyboard.press("Escape");
  ok(await until(page, () => !document.getElementById("dlg-explode").open), "Escape closes it");
  ok(await page.evaluate(() => document.activeElement?.classList.contains("ns12-btn")), "focus returns to the button");
  // 3. the fold-out
  await page.focus(".ns12-more > summary"); await page.keyboard.press("Enter");
  ok(await page.evaluate(() => document.querySelector(".ns12-more").open), "Enter on the summary opens the fold-out");
  ok(await page.evaluate(() => [...document.querySelectorAll(".ns12 h5")].map(h => h.textContent).join()) === "Understand,Think,Remember", "three parts: Understand, Think, Remember");
  ok(/There is no single right answer/.test(await text(page, ".ns12-note")), "the Think part says there is no single right answer");
  ok(await page.evaluate(() => !document.querySelector(".ns12-ans").open), "the answer starts hidden");
  await page.focus(".ns12-ans > summary"); await page.keyboard.press("Enter");
  ok(/^One answer:/.test(await text(page, ".ns12-ans p")) && await page.evaluate(() => document.querySelector(".ns12-ans").open), "Show one answer reveals “One answer: …”");
  // 4. Remember and Cover
  const R14 = await page.evaluate(() => ({ r: window.__x.NS12["1.4"].r[0], whole: window.__x.PLAY[window.__x.SCI["1.4"]].r.filter(r => r[0] === "v" || r[0] === "p").map(r => r[1]).join(" / ") }));
  ok(await text(page, ".ns12-q") === R14.r && R14.whole.includes(R14.r), "Remember is NS12[1.4].r[0], an exact quotation of the scene");
  ok(await page.evaluate(() => !!document.querySelector(".ns12-ko")), "the “On your organiser” tag shows (GCSE)");
  await page.click('[data-ns12="cover"]');
  ok(await page.evaluate(() => document.querySelector(".ns12-q").hidden && !document.querySelector(".ns12-cov").hidden && document.querySelector('[data-ns12="cover"]').getAttribute("aria-pressed") === "true" && getComputedStyle(document.querySelector(".ns12-q")).display === "none"), "Cover it hides the words (hidden, not blurred) and sets aria-pressed");
  await page.click('[data-ns12="cover"]');
  ok(await page.evaluate(() => !document.querySelector(".ns12-q").hidden && document.querySelector('[data-ns12="cover"]').textContent === "Cover it"), "Show it brings them back");
  // 5. Save
  const mine = async () => JSON.parse(await store(page, "lf-mine") || "[]");
  const m0 = (await mine()).length;
  await page.click('[data-ns12="save"]');
  const m1 = await mine();
  ok(m1.length === m0 + 1 && m1[0].sc === "1.4" && m1[0].t === R14.r, "Save to my quotations adds it to lf-mine, scene 1.4");
  await page.click('[data-ns12="save"]');
  ok(await text(page, '[data-ns12="save"]') === "Already saved" && (await mine()).length === m1.length, "a second press says Already saved and lf-mine is unchanged");
  // 6. Place marker (before Find redraws the page)
  const mid = await page.evaluate(() => { const r = document.querySelector("#rd-text").getBoundingClientRect(); return scrollY + r.top + r.height / 2; });
  await page.evaluate(y => window.scrollTo(0, y), mid); await settle(page); await page.waitForTimeout(250);
  ok(await page.evaluate(() => document.querySelector(".rd-where").classList.contains("on")), "control: the place marker shows in the middle of the text");
  await page.evaluate(() => { const n = document.querySelector(".ns12"); window.scrollTo(0, scrollY + n.getBoundingClientRect().top - 8); }); await settle(page); await page.waitForTimeout(250);
  ok(await page.evaluate(() => !document.querySelector(".rd-where").classList.contains("on")), "with Next step under the strip, the place marker is off");
  // 7. Find it in the scene
  await page.locator('[data-ns12="find"]').scrollIntoViewIfNeeded(); await page.click('[data-ns12="find"]');
  ok(await until(page, () => { const a = document.activeElement; return !!a && a.classList.contains("rl") && /Stars, hide your fires/.test(a.textContent); }) && await page.evaluate(() => !!document.querySelector(".rl.flash")), "Find it flashes the line and puts focus on it");
  // print, motion, theme
  await page.emulateMedia({ media: "print" });
  ok(await page.evaluate(() => getComputedStyle(document.querySelector(".ns12")).display) === "none", "print: the block is not printed");
  await page.emulateMedia({ media: "screen" });
  await page.waitForSelector(".ns12");
  if (o.calm) ok(await page.evaluate(() => document.querySelector(".ns12").getAnimations({ subtree: true }).length) === 0, "Calm and reduced motion: nothing in the block animates");
  if (o.dark) ok(await page.evaluate(() => { const t = v => { const e = document.createElement("i"); e.style.color = "var(" + v + ")"; document.body.appendChild(e); const c = getComputedStyle(e).color; e.remove(); return c; };
    return getComputedStyle(document.querySelector(".ns12-p h5")).color === t("--blood") && getComputedStyle(document.querySelector(".ns12-q")).color === t("--ink"); }), "dark: the headings use --blood and the text uses --ink (tokens)");
  // 8. Next scene: the next block, fold-out still open
  await page.locator("nav.rd-turn .btn.red").scrollIntoViewIfNeeded(); await page.click("nav.rd-turn .btn.red");
  ok(await hashIs(page, "#read-1.5") && await until(page, () => document.getElementById("rd-title")?.textContent.trim().length > 0 && !!document.querySelector(".ns12")), "Next scene opens 1.5");
  ok(await text(page, ".ns12-btn") === "Trace Lady Macbeth →", "1.5's button: " + await text(page, ".ns12-btn"));
  ok(await page.evaluate(() => document.querySelector(".ns12-more").open), "the fold-out is still open on the next scene");
  await noSide("no sideways scroll at the end");
}
// a second route: Year 9 and First reading
async function j19b(page) {
  const goScene = async id => { await page.evaluate(h => { location.hash = h; }, "#read-" + id); await hashIs(page, "#read-" + id); await until(page, () => !!document.querySelector(".ns12")); await page.waitForTimeout(200); };
  await year(page, 9);
  await goScene("1.7");
  ok(await text(page, ".ns12-btn") === "Open the moment ‘Macbeth chooses murder’ →", "Year 9, 1.7: the button is a timeline moment, not Practise: " + await text(page, ".ns12-btn"));
  await page.locator(".ns12-btn").scrollIntoViewIfNeeded(); await page.click(".ns12-btn");
  ok(await hashIs(page, "#e7"), "a click opens the moment (#e7)");
  await goScene("2.2");
  ok(await text(page, ".ns12-q") === "Will all great Neptune’s ocean wash this blood / Clean from my hand?" || await page.evaluate(() => /^Will all great Neptune/.test(document.querySelector(".ns12-q").textContent)), "Year 9, 2.2: Remember is Macbeth’s Neptune line");
  ok(await page.evaluate(() => !!document.querySelector(".ns12-ko")), "Year 9, 2.2: it is on the organiser");
  await year(page, 10);
  await goScene("2.2");
  ok(await text(page, ".ns12-btn") === "Practise lines 45–75 →", "GCSE, 2.2: " + await text(page, ".ns12-btn"));
  // First reading, read up to 2.2
  await page.click("#t-display"); await page.click('[data-fr9="toggle"]'); await page.click("[data-rp9-close]");
  ok(await store(page, "lf9-first") === "1" && await store(page, "lf9-reach") === "2.2", "First reading is on, read up to 2.2");
  await page.waitForSelector(".ns12");
  ok(await text(page, ".ns12-btn") === "Highlight ‘Blood’ words in this scene →", "First reading, 2.2: no Explode or Practise, a motif instead: " + await text(page, ".ns12-btn"));
  await page.locator(".ns12-btn").scrollIntoViewIfNeeded(); await page.click(".ns12-btn");
  ok(await until(page, () => document.querySelectorAll("mark.mot").length > 0), "a click highlights the words (mark.mot)");
  ok(await page.evaluate(() => location.hash) === "#read-2.2" && await page.evaluate(() => scrollY) < 400, "the hash stays #read-2.2 and the page is at the top of the scene");
  await goScene("1.1");
  ok(await text(page, ".ns12-btn") === "Open the moment ‘Fair is foul’ →", "First reading, 1.1 (read): " + await text(page, ".ns12-btn"));
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at the end");
}

// ---------- J20: Content notes (optional, off unless turned on) ----------
// J21: the board controls every site shares, in the same order: Board mode, Full screen, Copy text, Print
async function j21(page) {
  await page.waitForSelector(".cl-tools");
  ok((await page.$$eval(".cl-tools button", b => b.map(x => x.textContent.trim()))).join(",") === "Board mode,Full screen,Copy text,Print", "the four board controls, in order");
  await page.click('.cl-tools [data-cl3="board"]');
  ok(await page.evaluate(() => document.documentElement.dataset.clfs === "board" && getComputedStyle(document.querySelector(".bar")).display === "none"), "Board mode hides the bar");
  ok(await page.evaluate(() => getComputedStyle(document.querySelector(".board-exit")).display !== "none"), "a Leave board mode button shows");
  await page.keyboard.press("Escape");
  ok(await page.evaluate(() => !document.documentElement.dataset.clfs), "Escape leaves board mode");
  await page.click('.cl-tools [data-cl3="board"]'); await page.click(".board-exit");
  ok(await page.evaluate(() => !document.documentElement.dataset.clfs), "the button leaves it too");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "no sideways scroll");
}
async function j22(page) {
  await page.click('.arc-top button:has-text("Night and day")');
  ok(await until(page, () => document.querySelectorAll("[data-light]").length === 29), "Arcs has Night and day, with all 29 scenes");
  await page.click('[data-light="2.4"]');
  ok(await page.getAttribute('[data-light="2.4"]', "aria-pressed") === "true" && /^2\.4/.test((await page.textContent(".lt-say .mono")).trim()), "choosing a scene shows its light and its line");
  ok(await page.evaluate(() => document.activeElement?.dataset.light === "2.4"), "the keyboard stays on the scene chosen");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "no sideways scroll");
}
/* always in reach: the strip on a phone, the tabs on a laptop, and a Next step at the foot */
async function j23(page) {
  const w = page.viewportSize().width, down = () => page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
  await down();
  if (w > 1100) {
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => { const r = document.querySelector(".bar .tabs").getBoundingClientRect(); return r.top >= 0 && r.bottom < 80; }), "the tabs stay in view");
  } else {
    ok(await until(page, () => !document.getElementById("reach").hidden), "scrolled down: Menu, Search and Top are in reach");
    await page.click('[data-reach="menu"]');
    ok(await until(page, () => scrollY === 0 && !document.getElementById("s9-menu").hidden), "Menu opens the real menu");
    await page.keyboard.press("Escape");
    ok(await until(page, () => Math.abs(scrollY - 1500) < 4), "closed without choosing: back to the same place");
    await page.click('[data-reach="top"]');
    ok(await until(page, () => scrollY === 0 && document.getElementById("reach").hidden), "Top goes to the top");
  }
  ok(await page.evaluate(() => document.querySelectorAll("#pnx .pnx-b").length) === 2, "the page ends with a Next step");
  await page.click("#pnx .pnx-b");
  ok(await until(page, () => location.hash.startsWith("#quiz") && scrollY === 0), "and it goes there");
}
// ---------- J24: Stage it, from the scene and from Games; the exam's half-title; woodcuts in the Menu ----------
async function j24(page) {
  await page.click(".sg-door .btn");
  ok(await page.isVisible(".sg-st.shut"), "the scene's door opens Stage it with the curtain down");
  await page.click('[data-sg12="o:1"]');
  ok(await page.isVisible(".sg-st:not(.shut)") && /It is harder to believe/.test(await page.textContent("#sg-say")), "a choice raises the curtain and says what it gives up");
  await page.click('[data-sg12="lit:day"]');
  ok(await page.isVisible(".sg-st.lit-day"), "the light changes");
  await page.fill("#sg-ta", "He reaches for nothing."); await page.click('[data-sg12="next"]'); await page.click('[data-sg12="k:1"]'); await page.click('[data-sg12="o:2"]');
  ok(await page.inputValue("#sg-ta") === "He reaches for nothing.", "the sentence waits for this visit");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "no sideways scroll");
  await page.evaluate(() => { location.hash = "aos"; }); await page.waitForTimeout(250);
  ok(await page.$$eval(".ht-way li", l => l.length) === 4, "the half-title has the four steps");
  await page.click('.ht-way [data-aonav="view:extract"]');
  ok(await page.isVisible("#view-extract"), "a step opens its page");
  if (page.viewportSize().width < 1100) { await page.click("#s9-mb"); ok(await page.$$eval("#s9-menu li .glyph", g => g.length) === 16, "every page in the Menu has a woodcut"); }
}
async function j20(page, o) {
  const w = page.viewportSize().width;
  const settingsToggle = async () => { await page.click("#t-display"); await page.click('[data-cn12="toggle"]'); await page.click("[data-rp9-close]"); };
  const goScene = async id => { await page.evaluate(h => { location.hash = h; }, "#read-" + id); await hashIs(page, "#read-" + id); await until(page, id => document.getElementById("rd-title") && location.hash === "#read-" + id && !!document.querySelector(".ns12"), id); await page.waitForTimeout(150); };
  const note = () => page.evaluate(() => { const n = document.querySelector(".cn12"); return n ? { text: n.querySelector(".cn12-t")?.textContent, role: n.getAttribute("role"), btns: [...n.querySelectorAll("button")].map(b => b.textContent.trim()) } : null; });
  await page.waitForSelector(".ns12");
  if (o.calm) { await page.click("#t-display"); await page.click("#t-calm"); await page.click("[data-rp9-close]"); ok(await page.evaluate(() => document.documentElement.dataset.calm) === "1", "Calm is on"); }
  if (o.first) return j20b(page, settingsToggle, goScene, note);
  // 1. default: nothing
  const base = await page.evaluate(() => ({ svg: document.querySelectorAll(".vig-svg").length, rl: document.querySelectorAll("#rd-text .rl").length, svgHTML: document.querySelector(".vig-svg")?.outerHTML.length }));
  ok(await page.evaluate(() => !document.querySelector(".cn12") && !/Content note/.test(document.getElementById("read-body").textContent)), "default: no note, and no mention of a note in the Play page");
  ok(await store(page, "lf9-cn") === null, "lf9-cn is not written yet");
  await page.click("#t-display");
  ok(await page.getAttribute('[data-cn12="toggle"]', "aria-pressed") === "false", "the Settings toggle is not pressed");
  // 2. turn it on
  await page.click('[data-cn12="toggle"]');
  ok(await store(page, "lf9-cn") === "1" && await page.getAttribute('[data-cn12="toggle"]', "aria-pressed") === "true", "turned on: lf9-cn is 1 and the toggle is pressed");
  ok(await text(page, "#announce") === "Content notes on.", "the live region says: " + await text(page, "#announce"));
  await page.click("[data-rp9-close]");
  const N = await page.evaluate(() => { const n = document.querySelector(".cn12[role=note]"); return n ? { after: n.previousElementSibling?.matches("h3#rd-title") && !!n.closest("header.rd-top"), before: n.nextElementSibling?.matches("details.rd-sum, p.rd-sum"), t: n.querySelector(".cn12-t").textContent, want: window.__x.CN12["4.2"], svg: document.querySelectorAll(".vig-svg").length, rl: document.querySelectorAll("#rd-text .rl").length, svgHTML: document.querySelector(".vig-svg").outerHTML.length } : null; });
  ok(!!N && N.after && N.before, "the note is straight after the scene title and before the summary");
  ok(!!N && N.t === N.want, "its text is CN12[4.2]: " + (N && N.t));
  ok(!!N && N.svg === base.svg && N.rl === base.rl && N.svgHTML === base.svgHTML, "the scene picture and text are unchanged");
  ok((await note()).btns.join("|") === "Read on|Skip to 4.3", "buttons (First reading off): " + (await note()).btns.join("|"));
  // 3. which scenes
  await goScene("1.1"); ok(await note() === null, "1.1 has no note");
  await goScene("4.3"); ok((await note()) !== null, "4.3 has a note");
  await goScene("5.9"); const n59 = await note(); ok(n59 !== null && !n59.btns.some(b => /^Skip/.test(b)), "5.9 has a note and no Skip button");
  // 4. Read on
  await goScene("4.2");
  await page.click('[data-cn12="on"]');
  ok(await page.evaluate(() => !document.querySelector(".cn12")), "Read on removes the note");
  ok(await page.evaluate(() => document.activeElement === document.querySelector("#rd-text .rl")), "focus is on the first line of the scene");
  await goScene("4.3"); await goScene("4.2");
  ok(await note() === null, "back at 4.2 in the same visit: still no note");
  await page.reload(); await page.waitForSelector(".ns12");
  ok((await note()) !== null, "after a reload the note is back");
  // 7. phone
  await page.click('[data-cn12="skip"]', { trial: true });
  if (w < 641) {
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll with the note open (${w}px)`);
    ok(await page.evaluate(() => [...document.querySelectorAll(".cn12 .btn")].every(b => b.getBoundingClientRect().height >= 43.5)), "the note's buttons are at least 44px high");
  }
  if (o.calm) ok(await page.evaluate(() => document.querySelector(".cn12").getAnimations({ subtree: true }).length) === 0, "Calm and reduced motion: nothing in the note animates");
  // 5. Skip
  await page.click('[data-cn12="skip"]');
  ok(await hashIs(page, "#read-4.3") && await page.evaluate(() => document.activeElement?.id) === "rd-title", "Skip to 4.3 opens it with focus on the scene title");
  // 8. off
  await goScene("4.2");
  ok((await note()) !== null, "the note shows at 4.2 again (a fresh scene visit after Skip)") ;
  await settingsToggle();
  ok(await note() === null && await store(page, "lf9-cn") === "0", "turned off: no note at 4.2, lf9-cn is 0");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at the end (${w}px)`);
}
async function j20b(page, settingsToggle, goScene, note) {
  // First reading, read up to 4.1, then open 4.2 with the Next button
  await goScene("4.1");
  await page.click("#t-display"); await page.click('[data-fr9="toggle"]'); await page.click('[data-cn12="toggle"]'); await page.click("[data-rp9-close]");
  ok(await store(page, "lf9-first") === "1" && await store(page, "lf9-reach") === "4.1" && await store(page, "lf9-cn") === "1", "First reading is on (read up to 4.1) and content notes are on");
  await page.locator("nav.rd-turn .btn.red").scrollIntoViewIfNeeded(); await page.click("nav.rd-turn .btn.red");
  ok(await hashIs(page, "#read-4.2") && await until(page, () => !!document.querySelector(".cn12")), "Next opens 4.2 with its note");
  ok((await note()).btns.join("|") === "Read on|What happens, in brief|Skip to 4.3", "buttons: " + (await note()).btns.join("|"));
  await page.click('[data-cn12="sum"]');
  ok(await page.evaluate(() => document.querySelector(".rd-top details.fr9-sum").open && document.activeElement === document.querySelector(".rd-top details.fr9-sum summary")), "What happens, in brief opens the summary and focuses it");
  await page.click('[data-cn12="skip"]');
  ok(await hashIs(page, "#read-4.3") && await store(page, "lf9-reach") === "4.3", "Skip moves the reach on to 4.3");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll at the end");
}

// ---------- J25: a scene in beats, the extract beside its task, one job at a time, the People tabs, the word index, folded tools ----------
async function j25(page) {
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); };
  // beats
  await page.waitForSelector(".bt-bar");
  const phone = await page.evaluate(() => innerWidth < 700);
  const n = await page.locator("#rd-text .bt-h").count();
  ok(n > 3, `3.4 has ${n} beats, each with its heading in the text`);
  const total = await page.locator("#rd-text .rl").count();
  await page.click('.bt-bar [data-btone="1"]');
  const shown = await page.locator("#rd-text .rl:visible").count();
  ok(shown > 5 && shown < total / 2, `one beat at a time shows ${shown} of ${total} lines`);
  await page.click(".bt-turn .btn.red");
  ok(/^Beat 2 of/.test(await text(page, ".bt-c")), "Next opens beat 2");
  ok(await page.evaluate(() => document.activeElement.closest(".bt-h")?.dataset.bth === "1"), "and the focus goes to its heading");
  await page.click('.bt-bar [data-btone="0"]');
  ok(await page.locator("#rd-text .rl:visible").count() === total, "Whole scene brings every line back");
  // extract
  await go("#extract"); await page.waitForSelector(".xs-bar");
  ok(await page.locator(".xstep:visible").count() === 1, "the extract page shows one step");
  await page.click('.xs-bar [data-xgo="4"]');
  ok(await page.locator(".xstep:visible").count() === 1 && await page.locator(".xsteps > .xstep").nth(3).isVisible(), "step 4 opens on its own");
  if (!phone) ok(await page.evaluate(() => { const r = document.getElementById("x-paper").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), "with the extract still in view");
  else { await page.click(".xs-jump"); ok(await until(page, () => /Step 4/.test(document.querySelector(".xs-jump").textContent)), "on a phone the button goes to the extract and offers the way back"); }
  await page.click('.xs-foot [data-xgo="0"]');
  ok(await page.locator(".xstep:visible").count() === 4, "Show all four shows all four");
  // Step by step
  await go("#steps-write"); await page.waitForSelector(".oj-bar");
  ok(await page.locator(".s7body > .s7sec[data-t]:visible").count() === 1, "Step by step shows one job");
  await page.click(".oj-foot .btn.red");
  ok(await page.locator('.oj-bar [data-oj="1"][aria-current="step"]').count() === 1, "Next job moves on by one");
  await page.click("[data-ojall]");
  ok(await page.locator("#s7-check").isVisible() && await page.locator(".s7body > .s7sec[data-t]").first().isVisible(), "Show the whole page shows the rest");
  await page.evaluate(() => { location.hash = "#home"; });
  // people
  await page.evaluate(() => { document.documentElement.dataset.sbs = "0"; location.hash = "#people-macbeth"; }); await page.waitForSelector("[data-pptab]");
  const tabs = await page.locator("[data-pptab]").count();
  for (let i = 0; i < tabs; i++) { await page.locator("[data-pptab]").nth(i).click(); ok(await page.locator("[data-pppan]:visible").count() === 1, "People tab " + (i + 1) + " shows one part"); }
  // word explorer
  await go("#workshop-words"); await page.waitForSelector("[data-w8vgo]");
  const w = page.locator("[data-w8vi]").nth(4); const word = (await w.textContent()).trim(); await w.click();
  ok(await page.evaluate(w => [...document.querySelectorAll("#view-workshop h3,#view-workshop h2,#view-workshop h4")].some(h => h.offsetParent && h.textContent.toLowerCase().includes(w.toLowerCase())), word), "the word index opens " + word);
  // folded tools
  await go("#aos"); await page.waitForSelector(".fd-b");
  const f = page.locator("#aos-body .fd-b").first();
  ok(await f.getAttribute("aria-expanded") === "false", "the AO guide's tools start folded");
  await f.click(); ok(await f.getAttribute("aria-expanded") === "true" && await page.locator("#aos-body .ao-model > *:not(.fd-b):visible").count() > 0, "and open");
  ok(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), "no sideways scroll");
}

// ---------- J26: Brief candles and Who knows what? ----------
async function j26(page) {
  await page.waitForSelector('[data-bc="open"]');
  await page.click('[data-bc="open"]');
  const lit = () => page.evaluate(() => document.querySelectorAll(".bc-f").length), clues = () => page.locator(".bc-cl > li").count();
  ok(await lit() === 6 && await clues() === 1, "six candles burn over one clue");
  await page.click('[data-bc="more"]');
  ok(await lit() === 5 && await clues() === 2, "another clue puts one out");
  const lab = await page.getAttribute(".bc-svg", "aria-label"); ok(lab === "five of six candles burning", "the picture says so: " + lab);
  // the scene for a date is the same for everybody, and 29 days in a row use all 29 scenes: read it from the summary clue on a second go
  const say = async id => { await page.click(`[data-bc="act:${id[0]}"]`); await page.click(`[data-bc="say:${id}"]`); };
  const id = await page.evaluate(() => { const w = document.querySelector(".bc-cl .bc-v").textContent.replace(/[‘’]$|^[‘’]/g, "").toLowerCase(); return window.__x.PLAY.find(s => s.r.some(r => (r[0] === "v" || r[0] === "p") && r[1].toLowerCase().includes(w))).id; });
  const wrong = id === "1.1" ? "5.8" : "1.1";
  await say(wrong);
  ok(await lit() === 4 && (await text(page, "#bc-say")).startsWith("Not " + wrong + ". Look " + (wrong === "1.1" ? "later" : "earlier")), "a wrong guess costs a candle and points the way: " + await text(page, "#bc-say"));
  ok(await page.evaluate(() => document.activeElement.id === "bc-say"), "and the focus is on what it says");
  await say(id);
  ok((await text(page, "#bc-say")).includes("It is " + id) && await page.locator(".bc-pic .vig-svg").isVisible(), "the right scene ends it, with its picture: " + id);
  await page.click('[data-bc="yest"]'); ok(await lit() === 6 && /24|yesterday|scene for/i.test(await text(page, ".bc-when")), "yesterday's scene is still open");
  for (let i = 0; i < 6; i++) await page.click('[data-bc="more"]');
  ok(/^Out, out\. It was /.test(await text(page, "#bc-say")) && await lit() === 0, "with every candle out it names the scene");
  await page.click('[data-bc="free"]'); ok(await lit() === 6, "Another scene lights them again");
  // Who knows what?
  await page.evaluate(() => { location.hash = "#read-3.4"; }); await page.waitForSelector(".kn12", { state: "attached" });
  await page.click('details[data-tk12="kn-3.4"] > summary');
  await page.click('[data-kn="t:0-0"]'); ok(await page.getAttribute('[data-kn="t:0-0"]', "aria-pressed") === "true", "Who knows what: a person can be marked");
  await page.click('[data-kn="check"]');
  ok(/You placed \d+ of 16/.test(await text(page, ".kn-sum")) && await page.locator(".kn-n").count() === 4, "Check gives a note and a line for each fact");
  await page.fill("#kn12-in", "We know."); await page.click('[data-kn="again"]'); ok(await page.locator('[data-kn="check"]').isVisible(), "Start again clears it");
  ok(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), "no sideways scroll");
}

await run("J1 scene, gloss, quotation, trace, back (1280px)", {}, p => j1(p, false));
await run("J1 scene, gloss, quotation, trace, back (390px)", { viewport: { width: 390, height: 844 } }, p => j1(p, false));
await run("J1 scene, gloss, quotation, trace, back (1280px, reduced motion and Calm)", { rm: "reduce" }, p => j1(p, true));
await run("J2 quiz, right answer", { hash: "#quiz" }, p => j2(p, "right"));
await run("J2 quiz, wrong answer", { hash: "#quiz" }, p => j2(p, "wrong"));
await run("J3 save and restore a paragraph", { hash: "#steps-write", permissions: ["clipboard-read", "clipboard-write"] }, j3);
await run("J4 reload and return (1280px)", { hash: "#home" }, j4);
await run("J4 reload and return (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, j4);
await run("J4 reopens on Step by step", { init: () => { try { if (!localStorage.getItem("lf7-on")) { localStorage.setItem("lf7-on", "1"); localStorage.setItem("lf7-last", "extract-sleep"); } } catch {} } }, j4c);
await run("J5 Step by step deep links", { hash: "#steps" }, j5);
await run("J6 keyboard dialogues", { hash: "#home" }, j6);
await run("J7 deep link and a gloss near the bottom (390px)", { hash: "#read-2.2", viewport: { width: 390, height: 844 } }, j7);

await run("J8 search in context (1280px)", { hash: "#home" }, j8);
await run("J8 search in context (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, j8);

await run("J9 place marker (1280px)", { hash: "#read-1.3" }, p => j9(p, false));
await run("J9 place marker (390px)", { hash: "#read-1.3", viewport: { width: 390, height: 844 } }, p => j9(p, false));
await run("J9 place marker (1280px, reduced motion and Calm)", { hash: "#read-1.3", rm: "reduce" }, p => j9(p, true));

await run("J10 select words in the play (1280px)", { hash: "#read-1.4", permissions: ["clipboard-read", "clipboard-write"] }, p => j10(p, false));
await run("J10 select words in the play (390px)", { hash: "#read-1.4", viewport: { width: 390, height: 844 }, permissions: ["clipboard-read", "clipboard-write"] }, p => j10(p, false));
await run("J10 select words in the play (1280px, reduced motion and Calm)", { hash: "#read-1.4", rm: "reduce", permissions: ["clipboard-read", "clipboard-write"] }, p => j10(p, true));

await run("J11 phone menu (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, p => j11(p, {}));
await run("J11 phone menu (360x640)", { hash: "#home", viewport: { width: 360, height: 640 } }, p => j11(p, {}));
await run("J11 phone menu (390px, reduced motion and Calm)", { hash: "#home", viewport: { width: 390, height: 844 }, rm: "reduce" }, p => j11(p, { calm: true }));
await run("J11 wide screens keep the tab row (1280px)", { hash: "#home" }, p => j11(p, {}));

await run("J12 I have a test soon (1280px)", { hash: "#home" }, j12);
await run("J12 I have a test soon (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, j12);

await run("J13 Settings panel (1280px)", { hash: "#home" }, p => j13(p, {}));
await run("J13 Settings panel (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, p => j13(p, {}));
await run("J13 Settings panel (360x640)", { hash: "#home", viewport: { width: 360, height: 640 } }, p => j13(p, {}));
await run("J13 Settings panel (1280px, reduced motion and Calm)", { hash: "#home", rm: "reduce" }, p => j13(p, { calm: true }));
await run("J14 First reading (1280px)", { hash: "#read-2.2" }, p => j14(p, {}));
await run("J14 First reading (390px)", { hash: "#read-2.2", viewport: { width: 390, height: 844 } }, p => j14(p, {}));
await run("J14 First reading (1280px, reduced motion and Calm)", { hash: "#read-2.2", rm: "reduce" }, p => j14(p, { calm: true }));

await run("J15 Read it in the play (1280px)", { hash: "#home", init: MINE15INIT }, p => j15(p, {}));
await run("J15 Read it in the play (390px)", { hash: "#home", viewport: { width: 390, height: 844 }, init: MINE15INIT }, p => j15(p, {}));
await run("J16 Your trail (1280px)", { hash: "#quotes" }, p => j16(p, {}));
await run("J16 Your trail (390px)", { hash: "#quotes", viewport: { width: 390, height: 844 } }, p => j16(p, {}));
await run("J16 Your trail (1280px, reduced motion and Calm)", { hash: "#quotes", rm: "reduce" }, p => j16(p, { calm: true }));
await run("J16 Your trail (1280px, dark)", { hash: "#quotes", colorScheme: "dark" }, p => j16(p, { dark: true }));

await run("J17 Choose by picture (1280px)", { hash: "#read-1.1" }, p => j17(p, {}));
await run("J17 Choose by picture (360x640)", { hash: "#read-1.1", viewport: { width: 360, height: 640 } }, p => j17(p, {}));
await run("J17 Choose by picture (1280px, reduced motion and Calm)", { hash: "#read-1.1", rm: "reduce" }, p => j17(p, { calm: true }));
await run("J17 Choose by picture, First reading (1280px)", { hash: "#read-1.1" }, p => j17(p, { first: true }));

await run("J18 Undo a removed quotation (1280px)", { hash: "#quotes", init: MINE18INIT, clock: true }, p => j18(p));
await run("J18 Undo a removed quotation (390px)", { hash: "#quotes", viewport: { width: 390, height: 844 }, init: MINE18INIT, clock: true }, p => j18(p));

await run("J19 Next step (1280px)", { hash: "#read-1.4" }, p => j19(p, {}));
await run("J19 Next step (390px)", { hash: "#read-1.4", viewport: { width: 390, height: 844 } }, p => j19(p, {}));
await run("J19 Next step (360x640, reduced motion and Calm)", { hash: "#read-1.4", viewport: { width: 360, height: 640 }, rm: "reduce" }, p => j19(p, { calm: true }));
await run("J19 Next step (1280px, dark)", { hash: "#read-1.4", colorScheme: "dark" }, p => j19(p, { dark: true }));
await run("J19 Next step, Year 9 and First reading (1280px)", { hash: "#read-1.4" }, p => j19(p, { second: true }));

await run("J20 Content notes (1280px)", { hash: "#read-4.2" }, p => j20(p, {}));
await run("J20 Content notes (390px)", { hash: "#read-4.2", viewport: { width: 390, height: 844 } }, p => j20(p, {}));
await run("J20 Content notes (1280px, reduced motion and Calm)", { hash: "#read-4.2", rm: "reduce" }, p => j20(p, { calm: true }));
await run("J20 Content notes, First reading (1280px)", { hash: "#read-4.1" }, p => j20(p, { first: true }));

await run("J21 Classroom board controls (1280px)", { hash: "#classroom" }, j21);
await run("J21 Classroom board controls (390px)", { hash: "#classroom", viewport: { width: 390, height: 844 } }, j21);

await run("J22 Night and day (1280px)", { hash: "#arcs" }, j22);
await run("J22 Night and day (390px)", { hash: "#arcs", viewport: { width: 390, height: 844 } }, j22);

await run("J23 Always in reach (1280px)", { hash: "#quotes" }, j23);
await run("J23 Always in reach (390px)", { hash: "#quotes", viewport: { width: 390, height: 844 } }, j23);

await run("J24 Stage it, the exam half-title and the Menu woodcuts (1280px)", { hash: "#read-2.1" }, j24);
await run("J24 Stage it, the exam half-title and the Menu woodcuts (390px)", { hash: "#read-2.1", viewport: { width: 390, height: 844 } }, j24);

await run("J25 Shorter pages (1280px)", { hash: "#read-3.4" }, j25);
await run("J25 Shorter pages (390px)", { hash: "#read-3.4", viewport: { width: 390, height: 844 } }, j25);

// ---------- J27: Creatures, the Print shop and Birnam Wood ----------
async function j27(page) {
  await page.waitForSelector("#bs-page");
  ok(await page.locator(".bs-ix [data-bs]").count() === 16, "sixteen creatures");
  await page.click('.bs-ix [data-bs="6"]');
  ok((await text(page, "#bs-h")) === "Of the Owle." && await page.evaluate(() => document.activeElement.id === "bs-page"), "one click opens the owl, and the focus follows");
  await page.click('#bs-page [data-ps="beast"]'); await page.waitForSelector("#ps-cv");
  ok(/it was the owl that shrieked/.test(await page.getAttribute("#ps-cv", "aria-label")) && await page.getAttribute('[data-ps="c:owl"]', "aria-pressed") === "true", "Make a poster takes the line and the woodcut to the Print shop");
  const pic = () => page.evaluate(() => new Promise(r => setTimeout(() => r(document.querySelector("#ps-cv").toDataURL().length), 300)));
  const p0 = await pic(); await page.click('[data-ps="w:4"]'); const p1 = await pic(); ok(p1 !== p0, "a large word changes the poster");
  await page.fill("#ps-why", "Because nobody answers it."); ok(await pic() !== p1 && /Because nobody answers it/.test(await page.getAttribute("#ps-cv", "aria-label")), "the reason is printed on it");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.click('[data-ps="save"]')]); ok(/^macbeth-[a-z-]+\.png$/.test(dl.suggestedFilename()), "Save gives a picture: " + dl.suggestedFilename());
  await page.click('[data-ps="deal"]'); ok(/^The .+, with a line from \d\.\d/.test(await text(page, "#ps-m")), "Deal me a pair: " + await text(page, "#ps-m"));
  await page.evaluate(() => { location.hash = "#read-3.4"; }); await page.waitForSelector(".bs-side", { state: "attached" });
  await page.click('.bs-side [data-bsgo]'); await page.waitForSelector("#bs-page"); ok(/^Of the /.test(await text(page, "#bs-h")), "a scene's creature opens its page: " + await text(page, "#bs-h"));
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector(".wd");
  const n = await page.evaluate(() => [document.querySelectorAll(".wd .wm > g").length, document.querySelectorAll(".wd .wo").length]); ok(n[0] + n[1] === 24 && n[0] > 0, "Birnam Wood: " + n[0] + " marching, " + n[1] + " still standing");
}
await run("J27 Creatures, Print shop, Birnam Wood (1520px)", { hash: "#context-creatures", viewport: { width: 1520, height: 700 } }, j27);
await run("J27 Creatures, Print shop, Birnam Wood (390px)", { hash: "#context-creatures", viewport: { width: 390, height: 844 } }, j27);

// ---------- J28: Class quiz, Teach a scene and its sheets ----------
async function j28(page) {
  await page.waitForSelector('[data-cl-mode="class"]'); await page.click('[data-cl-mode="class"]');
  const w = await page.evaluate(() => [...document.querySelectorAll(".clq-big b")].map(b => b.textContent)); ok(w.length === 3, "the board shows three pictures: " + w.join(", "));
  await page.click('[data-kq="bshow"]'); const key = await page.evaluate(() => [...document.querySelectorAll(".clq-key li > b")].map(b => b.textContent)); ok(key.length === 10, "ten answers for the teacher");
  await page.evaluate(() => { location.hash = "#class"; }); await page.waitForSelector(".clq-grid"); ok(await page.isDisabled('[data-kq="start"]'), "Start waits for three");
  for (const x of w) await page.click(`.clq-grid button:has(b:text-is("${x}"))`);
  await page.click('[data-kq="start"]'); const got = [];
  for (let i = 0; i < 10; i++) {   // answer the first one wrongly, the rest from the teacher's key
    const o = await page.evaluate(() => [...document.querySelectorAll("[data-kqo]")].map(b => b.lastChild.nodeType === 3 ? b.lastChild.textContent : b.childNodes[1].textContent)); const r = o.indexOf(key[i]); got.push(r);
    await page.click(`[data-kqo="${i ? r : (r + 1) % o.length}"]`); await page.click('[data-kq="next"]');
  }
  ok(got.every(r => r >= 0), "the pupil's ten questions are the teacher's ten"); ok(/^9/.test(await text(page, "#clq-end")) && await page.locator(".clq-bad li").count() === 1, "nine out of ten, and the one missed is shown");
  await page.evaluate(() => { location.hash = "#classroom"; window.print = () => { window.__printed = (window.__printed || 0) + 1; }; }); await page.waitForSelector('[data-cl-mode="teach"]'); await page.click('[data-cl-mode="teach"]');
  ok(await page.locator("#ts-sc option").count() === 16, "sixteen scenes to teach"); await page.selectOption("#ts-sc", "3.4"); ok(/^3\.4\./.test(await text(page, ".ts .cl-title")), "choose one: " + await text(page, ".ts .cl-title"));
  for (const [k, sel] of [["page", ".sheet .sh-aim"], ["glance", ".sheet .sh-b li"], ["script", ".sheet .sh-tx .s"]]) { await page.click(`[data-ts="${k}"]`); ok(await page.locator(sel).count() > 0, "sheet to print: " + k); await page.waitForFunction(() => window.__printed); await page.evaluate(() => { window.__printed = 0; window.dispatchEvent(new Event("afterprint")); }); }
  ok(await page.locator(".sheet").count() === 0, "the sheet goes when the printing is done");
  await page.click('[data-ts="stage"]'); await page.waitForSelector(".sg12"); ok(await page.locator('.sg12 [aria-pressed="true"]').first().isVisible(), "Stage it opens at the scene's moment");
}
await run("J28 Class quiz and Teach a scene (1520px)", { hash: "#classroom", viewport: { width: 1520, height: 700 } }, j28);
await run("J28 Class quiz and Teach a scene (390px)", { hash: "#classroom", viewport: { width: 390, height: 844 } }, j28);

// ---------- J30: the games, staged ----------
async function j30(page) {
  const game = async m => { if (await page.locator(".gg-fold:not([open]) > summary").count()) await page.click(".gg-fold > summary"); await page.click(`[data-qz-mode="${m}"]`); };
  // ten questions, two of them wrong: they come back first in the next round
  await game("round");
  for (let i = 0; i < 10; i++) { const k = await page.evaluate(w => { const Q = window.__x.QZ, q = Q.qs[Q.k]; return q.opts.findIndex(o => (o === q.ans) !== w); }, i === 2 || i === 5); await page.click(`[data-qz-opt="${k}"]`); await page.click("[data-qz-next]"); }
  ok(await page.locator(".gs-miss li").count() === 2, "the end of a round lists the two that went wrong");
  const miss = await page.evaluate(() => window.__x.QZ.qs.filter((q, i) => window.__x.QZ.res[i] === false).map(q => q.ask + q.quote));
  await page.click('[data-gs="again"]');
  ok(await page.evaluate(m => { const Q = window.__x.QZ; return Q.qs.length === 10 && Q.k === 0 && m.every((x, i) => Q.qs[i].ask + Q.qs[i].quote === x); }, miss), "and a new round of ten begins with them");
  // the duel
  await game("layon"); await page.click('[data-g3="lo-tier:3"]'); const a = await page.evaluate(() => window.__x.G3.lo.q.a);
  await page.click(`[data-g3="lo-ans:${a}"]`); ok(await page.locator(".gs-duel.hit").count() === 1 && await page.locator(".gs-duel .dt").count() > 0, "a right answer lands a blow and moves the wood");
  // the balance
  await game("moreless"); await page.click('[data-g3="ml-pick:0"]'); const t = await page.evaluate(() => [window.__x.G3.ml.q.x > window.__x.G3.ml.q.y, +document.querySelector(".gs-bal").style.getPropertyValue("--t")]);
  ok(t[0] ? t[1] < 0 : t[1] > 0, "the balance tips to the side with more: " + t.join());
  // the insult machine
  await game("insult"); const words = () => page.$$eval(".gi-w b", L => L.map(b => b.textContent)); const w0 = await words();
  await page.click('[data-gs="hold:1"]'); await page.click('[data-gs="crank"]'); const w1 = await words(); ok(w0[1] === w1[1] && w0[0] !== w1[0] && w0[2] !== w1[2], "the handle turns two reels and keeps the one that is held: " + w0.join(" ") + " / " + w1.join(" "));
  // be Macbeth
  await game("be"); ok(await page.locator(".gs-pic svg").count() === 1, "Be Macbeth shows the scene"); await page.click('[data-be="0"]'); await page.click("[data-be-next]"); ok(/1\.3, as Shakespeare/.test(await page.getAttribute(".gs-trail", "aria-label")), "and the trail says what was chosen");
  // where the line falls
  await game("where"); await page.click('[data-wg="0"]'); ok(/^The line is in \d\.\d/.test(await page.getAttribute(".gs-map", "aria-label")), "the four line games show where the line falls");
}
await run("J30 The games, staged (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j30);
await run("J30 The games, staged (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j30);

// ---------- J31: a picture for every step and every quotation ----------
async function j31(page) {
  const w = page.viewportSize().width;
  const gaps = await page.evaluate(() => { const X = window.__x; return [X.TR.motif.filter(m => (X.PLATES[m.id] || []).length !== m.steps.length).map(m => m.id), X.QB.filter(q => !X.qPlate(q.q.t)).map(q => q.q.t)]; });
  ok(!gaps[0].length && !gaps[1].length, "every step of a motif and every bank quotation has a picture " + JSON.stringify(gaps));
  const pk = async () => { const b = page.locator('#pk-b[aria-expanded="false"]:visible'); if (await b.count()) await b.click(); }; await pk();
  await page.click('[data-trace="motif:sleep"]'); await pk();
  if (w > 1000) { await page.click('[data-tp="3"]'); ok(/^3\.4/.test(await text(page, "#tp-cap")) && await page.locator(".step.now .sc-no").innerText().then(t => t.startsWith("3.4")), "choosing a small picture shows it and marks its step");
    await pk(); await page.click('[data-trace="character:banquo"]'); ok(await page.locator("#tp-pic .vig-svg").count() === 1 && await page.locator("[data-tp]").count() === 0, "a character's thread shows the scene instead"); await page.click('[data-trace="motif:sleep"]'); await page.click("[data-tpgame]"); }
  else { ok(await page.locator(".step .tp-in:visible").count() === 5, "on a phone each step carries its picture"); await page.evaluate(() => { location.hash = "#quiz"; }); if (await page.locator(".gg-fold:not([open]) > summary").count()) await page.click(".gg-fold > summary"); await page.click('[data-qz-mode="plates"]'); }
  const right = r => page.evaluate(r => { const R = window.__x.RP, q = R.q[R.i]; return q.o.findIndex(o => (o === q.x) === r); }, r);
  for (let i = 0; i < 8; i++) { await page.click(`[data-rp="pick:${await right(i !== 2)}"]`); await page.click('[data-rp="next"]'); }
  ok(await text(page, "#rp-h") === "7 of 8" && await page.locator(".rp-miss li").count() === 1, "Read the picture: seven of eight, and the missed one comes back");
  await page.evaluate(() => { location.hash = "#quotes"; }); await page.waitForSelector("#qb-results .qp svg"); await page.click('#quotes-body .qv [data-qv="flash"]'); await page.click("[data-qpic]"); ok(await page.locator(".fc-front .qp svg").count() === 1, "a flashcard gives its picture as a clue");
  await page.evaluate(() => { location.hash = "#know"; }); await page.waitForSelector(".ko-cr li"); ok(await page.locator(".ko-cr li").count() === 5, "the Organiser shows the crown in five acts");
}
await run("J31 Pictures (1520px)", { hash: "#trace", viewport: { width: 1520, height: 700 } }, j31);
await run("J31 Pictures (390px)", { hash: "#trace", viewport: { width: 390, height: 844 } }, j31);

// ---------- J32: a whole essay, and marking an answer ----------
async function j32(page) {
  ok(await page.locator('.w8tool[aria-selected="true"]').getAttribute("data-w8tool") === "essay", "the address opens the essay");
  ok(await page.locator(".es-p").count() === 2 && await page.locator(".es-p.shut").count() === 1 && !await page.locator("#es-sw").count(), "one paragraph open, the next one asked about first");
  await page.click('[data-es="open"]'); ok(await page.evaluate(() => document.activeElement === document.querySelector("#es-1 h4")) && await page.locator("#es-1 .es-m").count() === 2, "opening the next paragraph moves to it, with its notes");
  await page.click('[data-es="all"]'); ok(await page.locator(".es-p").count() === 7 && !await page.locator(".es-p.shut").count() && !/\[\[|\]\]/.test(await text(page, ".es-l")), "the whole essay opens, with no markup showing");
  await page.click('[data-es="sw:2"]'); ok(/what she sees in him/.test(await text(page, "#es-sw ul")) && await page.locator("#es-sw li").count() === 7, "a new question says what to keep, change and drop");
  await page.click('[data-w8tool="mark"]'); await page.waitForSelector(".mk"); ok(await page.locator('[data-mk="go"]').isDisabled() && /#workshop-mark$/.test(page.url()), "no comparison until a level is chosen");
  for (const k of ["t:0", "t:2", "l:4", "go"]) await page.click(`[data-mk="${k}"]`);
  const em = await page.locator(".mk-v em").allInnerTexts(); ok(em.join("|") === "you agree|you missed this|not yet, we thought|you agree|you agree" && /^One level apart. We said Level 3/.test(await text(page, ".mk-why")), "the two markings are compared: " + em.join(", "));
  await page.click('[data-mk="n:0"]'); ok(await page.locator(".mk-nx .right").count() === 1 && await page.locator(".mk-nx .wrong").count() === 1, "the best next step is shown");
  await page.click('[data-mk="next"]'); ok(await page.locator('[data-mk="a:1"][aria-pressed="true"]').count() === 1 && !await page.locator(".mk-why").count(), "the next answer starts clean");
  await page.click('[data-mk="q:1"]'); ok(/Lady Macbeth/.test(await text(page, ".mk-l .es-qt")), "the other question opens");
}
await run("J32 Exam answers (1520px)", { hash: "#workshop-essay", viewport: { width: 1520, height: 700 } }, j32);
await run("J32 Exam answers (390px)", { hash: "#workshop-essay", viewport: { width: 390, height: 844 } }, j32);

// ---------- J33: classroom tools by purpose, starters, two teams; Order the night ----------
async function j33(page) {
  ok(await page.locator(".clg-g").count() === 5 && await page.locator(".clg-g [data-cl-mode]").count() === await page.evaluate(() => window.__x.CL_MODES.length), "every classroom tool stands in one of five groups");
  await page.click('[data-cl-mode="starter"]'); ok(await page.locator("#st5-sc option").count() === 29, "a starter for every scene");
  await page.selectOption("#st5-sc", "5.1"); await page.click('[data-st5="show"]'); ok(/The bell before Duncan/.test(await text(page, ".st5-a")), "the answer shows when asked for");
  await page.click('[data-st5="t"]'); ok(await until(page, () => /^4:5/.test(document.getElementById("st5-t").textContent)), "the candle burns and the time runs"); await page.click('[data-st5="t"]');
  await page.selectOption("#cl-lim", "5"); await page.waitForSelector("#st5-sc"); ok(await page.locator('#st5-sc option[value="5.1"]').count() === 0 && await page.locator("#st5-sc").inputValue() === "1.5", "a class part way through sees no later starter");
  await page.click('[data-cl-mode="teams"]'); const pos = () => page.evaluate(() => window.__x.TM.pos);
  await page.click('[data-tm="s:2"]'); ok(!await page.locator(".tm-q .hg-opts").count(), "two steps: no choices given"); await page.click('[data-tm="show"]'); await page.click('[data-tm="w:0"]'); ok(await pos() === -2, "the first team moves the crown two steps");
  await page.click('[data-tm="s:1"]'); ok(await page.locator(".tm-q .hg-opts li").count() > 2, "one step: choices given"); await page.click('[data-tm="show"]'); await page.click('[data-tm="w:0"]'); ok(await pos() === -3, "a steal is worth one step");
  await page.click('[data-tm="s:2"]'); await page.click('[data-tm="show"]'); await page.click('[data-tm="w:0"]'); ok(/Dunsinane takes the crown/.test(await text(page, "#tm-h")), "four steps win it");
  ok(await page.evaluate(() => { const X = window.__x; return X.QB.filter(q => q.q.gap && !(X.GAPALT[q.key] && X.GAPALT[q.key].length === 3 && !X.GAPALT[q.key].some(w => w.toLowerCase() === X.gapWord(q.q.gap).toLowerCase()))).map(q => q.key).join(); }) === "", "every missing word has three wrong answers that would fit");
  await page.evaluate(() => { location.hash = "#quiz"; }); if (await page.locator(".gg-fold:not([open]) > summary").count()) await page.click(".gg-fold > summary"); await page.click('[data-qz-mode="night"]');
  const later = await page.evaluate(() => window.__x.NT.o.find(k => k !== 0)); await page.click(`[data-nt="p:${later}"]`); ok(await page.locator(".nt-o .no").count() === 1, "an event that comes later is refused, and says so");
  for (let i = 0; i < 11; i++) await page.click(`[data-nt="p:${i}"]`);
  ok(/one slip/.test(await text(page, "#nt-h")) && await page.locator(".nt-row .in").count() === 12, "the night ends with twelve pictures and one slip"); await page.click(".nt-list summary"); ok(await page.locator(".nt-list li.slip").count() === 1, "the slip is marked in the list");
}
await run("J33 Boards and the night (1520px)", { hash: "#classroom", viewport: { width: 1520, height: 700 } }, j33);
await run("J33 Boards and the night (390px)", { hash: "#classroom", viewport: { width: 390, height: 844 } }, j33);

// ---------- J34: Arcs: how each death reaches us, and words said again ----------
async function j34(page) {
  await page.click('[data-chart="bodies"]'); ok((await page.locator(".dt-r .dt-c").evaluateAll(L => L.slice(0, 3).map(l => l.querySelectorAll("button").length))).join() === "4,3,3", "ten deaths: four seen, three heard, three told");
  await page.click('[data-dt="7"]'); ok(/The Queen, my lord, is dead/.test(await text(page, "#dt-d")) && await page.evaluate(() => document.activeElement.dataset.dt === "7"), "choosing a figure tells its story and keeps the place");
  await page.click('[data-chart="said"]'); const n = await page.locator('.sa-k [data-sa]').count(); ok(n === 10, "ten words to follow");
  for (let i = 0; i < n; i++) { await page.click(`[data-sa="k:${i}"]`); const who = await page.evaluate(i => window.__x.SAIDAGAIN[i].L[1][1], i), names = await page.locator(".sa-o button span:last-child").allInnerTexts(); if (names.filter(x => x === who).length !== 1 || new Set(names).size !== 4) ok(false, "word " + i + " offers four people, one of them right: " + names); await page.locator(".sa-o button").nth(names.indexOf(who)).click(); if (!(await text(page, ".sa-n .lab")).startsWith("Yes") || !await page.locator(".sa-l.in mark").count()) ok(false, "word " + i + " is answered"); }
  ok(true, "each word can be answered, and its later lines are marked");
}
await run("J34 Deaths and words said again (1520px)", { hash: "#arcs", viewport: { width: 1520, height: 700 } }, j34);
await run("J34 Deaths and words said again (390px)", { hash: "#arcs", viewport: { width: 390, height: 844 } }, j34);

// ---------- J35: Workshop: from an exam question to a claim ----------
async function j35(page) {
  ok(await page.locator('.w8tool[aria-selected="true"]').getAttribute("data-w8tool") === "claim" && await page.locator(".w8tool").count() === 8 && !await page.locator(".cm-dial").count(), "the address opens the tool, and the dial waits for the question");
  await page.click('[data-cm="a:1"]'); ok(/^Not this one/.test(await text(page, ".cm .qz-fb")) && !await page.locator(".cm-dial").count(), "a question of fact is explained, and the pupil can choose again");
  await page.click('[data-cm="a:0"]'); ok(await page.evaluate(() => document.activeElement.id) === "cm-h" && /might/.test(await text(page, ".cm-claim em")), "the question to argue opens the dial at might");
  await page.click('.cm-stops [data-cm="d:1"]'); await page.click('.cm-stops [data-cm="d:2"]'); ok(/shows/.test(await text(page, ".cm-claim em")) && /One more to try/.test(await text(page, ".cm-left")) && !await page.locator(".cm-3").count(), "each stop changes the claim, and the page counts what is left");
  await page.locator(".cm-seg.s3 path").first().click(); ok(await page.locator(".cm-claim.far").count() === 1 && /breaks it/.test(await text(page, ".cm-r")) && /We would go for ‘shows’/.test(await text(page, ".cm-best")), "the dial itself turns: proves goes too far, and the best stop is named");
  ok(await page.locator(".cm-frame").count() === 1, "then the pupil writes their own");
  await page.click('[data-cm="next"]'); ok(/Lady Macbeth/.test(await text(page, "#cm-q")) && !await page.locator(".cm-dial").count(), "the next question starts clean");
}
await run("J35 Make a claim (1520px)", { hash: "#workshop-claim", viewport: { width: 1520, height: 700 } }, j35);
await run("J35 Make a claim (390px)", { hash: "#workshop-claim", viewport: { width: 390, height: 844 } }, j35);

// ---------- J36: At Hell Gate ----------
async function j36(page) {
  await page.locator("button", { hasText: "At Hell Gate" }).first().click(); await page.waitForSelector(".gt");
  ok(await page.locator(".gt-names button").count() === 10 && await page.locator(".gt-cl li").count() === 1, "one riddle, ten names");
  await page.click('[data-gt="k"]'); await page.click('[data-gt="k"]'); ok(await page.locator(".gt-cl li").count() === 3 && !await page.locator('[data-gt="k"]').count(), "each knock brings another clue, three at most");
  let open = 0, evid = 0;
  for (let i = 0; i < 5; i++) {
    for (let n = 0; n < 10 && await page.locator(".gt-names").count(); n++) await page.locator(".gt-names button:not([disabled])").first().click();
    open += await page.locator(".gt-art.open").count(); await page.click(`[data-gt="v:${i % 2 ? "out" : "in"}"]`); evid += await page.locator(".gt-ev section").count();
    await page.click('[data-gt="next"]');
  }
  ok(open === 5 && evid === 10, "naming the caller opens the gate, and either choice shows a line on both sides");
  ok(await page.locator(".gt-list section:first-child li").count() === 3 && await page.locator(".gt-list section:last-child li").count() === 2, "the list at the end keeps who was let in and who was sent away");
}
await run("J36 At Hell Gate (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j36);
await run("J36 At Hell Gate (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j36);

// ---------- J37: the Play: methods in the margin; phrases that wrap; tools folded on a phone ----------
async function j37(page, phone) {
  await page.waitForSelector(".mg"); ok(await page.locator(".mg").count() === 3 && await page.locator(".mg[open]").count() === (phone ? 0 : 3), "three notes, " + (phone ? "folded under their lines" : "open beside their lines"));
  if (phone) { await page.locator(".mg summary").first().click(); ok(/hard sound three times/.test(await text(page, ".mg[open] .mg-b")), "a tap opens one"); }
  else { const r = await page.evaluate(() => { const m = document.querySelector(".mg"), l = m.nextElementSibling, a = m.getBoundingClientRect(), b = l.querySelector(".rt").getBoundingClientRect(); return { side: a.left >= b.right - 1, level: Math.abs(a.top - b.top) < 12, line: l.textContent }; }); ok(r.side && r.level && /cabined, cribbed, confined/.test(r.line), "the first stands level with its line: " + JSON.stringify(r)); }
  const g = page.locator("#rd-text span.gw", { hasText: "Tis better thee without" }); await g.scrollIntoViewIfNeeded(); await g.focus(); await page.keyboard.press("Enter"); await settle(page);
  ok(/^’Tis/.test(await g.textContent()) && await page.locator("#gpop").isVisible(), "a glossed phrase keeps its apostrophe, and Enter opens it"); await page.keyboard.press("Escape");
  if (phone) { ok(!await page.locator("[data-mg]").isVisible(), "the reading tools are folded"); await page.click(".rt-fold summary"); }
  await page.click("[data-mg]"); ok(!await page.locator(".mg").count() && await page.locator("[data-mg]").getAttribute("aria-pressed") === "false" && await page.locator("[data-mg]").isVisible(), "the notes can be put away");
}
await run("J37 Margin notes (1520px)", { hash: "#read-3.4", viewport: { width: 1520, height: 700 } }, p => j37(p, false));
await run("J37 Margin notes (390px)", { hash: "#read-3.4", viewport: { width: 390, height: 844 } }, p => j37(p, true));

// ---------- J38: five questions, each harder than the last, in the Play and on the board ----------
async function j38(page) {
  const box = page.locator('[data-tk12="ld"]'); await box.locator("summary").first().click(); ok(await box.locator(".ld-n button").count() === 5 && !await box.locator(".ld-a").count(), "five questions, with no answer showing");
  await box.locator("textarea").fill("the daggers"); await box.locator('[data-ld="hint"]').click(); ok(await box.locator("textarea").inputValue() === "the daggers" && /notices before he does/.test(await box.locator(".ld-h").textContent()), "a hint leaves what was typed alone");
  await box.locator('[data-ld="show"]').click(); ok(/The daggers/.test(await box.locator(".ld-a").textContent()) && await page.evaluate(() => document.activeElement.dataset.ld) === "g:1", "the answer, then the next question ready");
  await box.locator('.q-actions [data-ld="g:1"]').click(); ok(await box.locator("textarea").inputValue() === "" && await box.locator('.ld-n [aria-current="step"]').textContent() === "2Say what it means", "the next question has its own empty box");
  await box.locator('.ld-n [data-ld="g:0"]').click(); ok(await box.locator("textarea").inputValue() === "the daggers", "going back finds what was typed");
  await page.goto(page.url().replace(/#.*/, "#classroom")); await page.waitForSelector("#cl-main"); await page.locator("[data-cl-mode=ladder]").click(); await page.selectOption("#ld-sc", "5.1");
  for (let k = 0; k < 5; k++) { await page.click(`.ld.board .ld-n [data-ld="g:${k}"]`); await page.click('.ld.board [data-ld="show"]'); }
  ok(await page.locator(".ld-art.done").count() === 1 && !await page.locator(".ld.board textarea").count(), "on the board, five answers raise the flag");
}
await run("J38 Five questions (1520px)", { hash: "#read-2.2", viewport: { width: 1520, height: 700 } }, j38);
await run("J38 Five questions (390px)", { hash: "#read-2.2", viewport: { width: 390, height: 844 } }, j38);

// ---------- J39: a cover lesson that moves itself on ----------
async function j39(page) {
  await page.click("[data-cl-mode=cover]"); await page.selectOption("#cv-sc", "3.4"); ok(await page.locator(".cv-s li").count() === 6 && /5:00/.test(await text(page, "#cv-t")) && /Start the lesson/.test(await text(page, '[data-cv="run"]')), "six stages, five minutes on the first");
  await page.evaluate(() => { const r = Date.now; window.__skip = 0; Date.now = () => r() + window.__skip; });
  await page.click('[data-cv="run"]'); await page.evaluate(() => { window.__skip = 301000; }); await page.waitForFunction(() => /What happens in 3.4/.test(document.querySelector("#cv-m").textContent), null, { timeout: 4000 });
  ok(await page.locator('.cv-s [aria-current="step"]').getAttribute("data-cv") === "to:1" && await page.locator(".cv-b li").count() === 8, "when the time is up it moves on by itself");
  await page.click('[data-cv="run"]'); const a = await text(page, "#cv-t"); await page.evaluate(() => { window.__skip += 60000; }); await page.waitForTimeout(1200); ok(await text(page, "#cv-t") === a && /Carry on|Start the clock/.test(await text(page, '[data-cv="run"]')), "the clock can be held");
  await page.click('.cv-s [data-cv="to:3"]'); await page.click('[data-cv="hint"]'); ok(await page.locator(".cv-q li em").count() === 5, "five questions, with hints when they are wanted");
  await page.evaluate(() => { window.print = () => { window.__printed = document.querySelector(".sheet").innerText; }; }); await page.click('[data-cv="print"]'); await page.waitForFunction(() => window.__printed); ok(/Cover lesson, fifty minutes/.test(await page.evaluate(() => document.querySelector(".sheet").textContent)) && await page.locator(".sheet li").count() === 10, "the plan prints with its questions and answers");
}
await run("J39 Cover lesson (1520px)", { hash: "#classroom", viewport: { width: 1520, height: 700 } }, j39);
await run("J39 Cover lesson (390px)", { hash: "#classroom", viewport: { width: 390, height: 844 } }, j39);

// ---------- J40: arrow keys on tabs, and the act numerals on a phone ----------
async function j40(page) {
  await page.focus('.w8tool[aria-selected="true"]'); const n = await page.locator(".w8tool").count(), at = () => page.evaluate(() => [...document.querySelectorAll(".w8tool")].indexOf(document.activeElement));
  const i = await at(); await page.keyboard.press("ArrowRight"); ok(await at() === (i + 1) % n && await page.evaluate(() => document.activeElement.getAttribute("aria-selected")) === "true", "the right arrow opens the next Workshop tool and keeps the focus");
  await page.keyboard.press("End"); ok(await at() === n - 1, "End goes to the last tool");
  await nav(page, "read"); ok(await page.locator(".rd-act:visible").count() === 1 && await page.locator("[data-ract]:visible").count() === 5, "on a phone the Play shows one act's scenes at a time");
  await page.click('[data-ract="5"]'); ok(await page.locator(".rd-sc[data-rsc]:visible").count() === 9, "a numeral opens its act"); await page.locator(".rd-sc[data-rsc]:visible").nth(4).click(); await settle(page);
  ok(/Birnam/.test(await text(page, "#rd-title")) && await page.getAttribute('[data-ract="5"]', "aria-pressed") === "true", "and a number opens the scene");
}
await run("J40 Tabs and acts (390px)", { hash: "#workshop", viewport: { width: 390, height: 844 } }, j40);

// ---------- J41: the keyboard's place, printing any page, and Birnam Wood ----------
async function j41(page) {
  const at = () => page.evaluate(() => { const e = document.activeElement; return e === document.body ? "body" : [...e.attributes].filter(a => a.name.startsWith("data-")).map(a => a.name + "=" + a.value).join() || e.tagName; });
  const press = async sel => { await page.locator(sel + ":visible").first().focus(); const a = await at(); await page.keyboard.press("Enter"); await page.waitForTimeout(120); return [a, await at()]; };
  let [a, b] = await press('[data-qf^="th:"]'); ok(a === b, "a filter keeps the focus after the page is drawn again");
  await nav(page, "workshop"); [a, b] = await press("[data-w8tool=models]"); ok(a === b, "a Workshop tool keeps it too");
  await nav(page, "people"); [a, b] = await press("[data-openev]"); ok(b !== "body", "a button that opens another page leaves the focus there, not at the top");
  await page.emulateMedia({ colorScheme: "dark" }); ok(await page.evaluate(() => { dispatchEvent(new Event("beforeprint")); const t = document.documentElement.getAttribute("data-theme"); dispatchEvent(new Event("afterprint")); return t; }) === "light" && await page.evaluate(() => document.documentElement.getAttribute("data-theme")) !== "light", "a page prints light, then goes back");
  await nav(page, "quotes"); const far = () => page.evaluate(() => +getComputedStyle(document.querySelector(".bw")).getPropertyValue("--p"));
  await page.locator(".bw").scrollIntoViewIfNeeded(); await page.waitForTimeout(700); const p1 = await far(); await nav(page, "trace"); await nav(page, "arcs"); await page.locator(".bw").scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
  ok(await far() > p1 && await page.locator(".bw-q q").count() === 1, "each new page brings the wood nearer, with a line from the play"); await nav(page, "timeline"); ok(await page.locator(".bw").isHidden(), "the title page keeps its own wood");
}
await run("J41 Keyboard, print, wood (1280px)", { hash: "#quotes", viewport: { width: 1280, height: 800 } }, j41);

// ---------- J42: Choose eight ----------
async function j42(page) {
  await page.click('[data-qv="eight"]'); ok(await page.locator(".e8-show li").count() === 8 && await page.locator(".e8-qs li").count() === 12 && await page.locator(".e8-show .on").count() === 0, "eight places in the line and twelve topics");
  const pick = async (act, k) => { await page.click('[data-e8act="' + act + '"]'); await page.click('.e8-l[data-e8="' + k + '"]'); };
  await pick(1, "5"); ok(/Seven more/.test(await text(page, ".e8-say")) && await page.locator(".e8-qs .half").count() === 5 && await page.locator(".e8-qs .lit").count() === 0, "one line gives five topics a start");
  await pick(2, "10b"); ok(await page.locator(".e8-qs .lit").count() === 2, "a second line from another act covers two");
  for (const [a, k] of [[1, "x3c"], [3, "13"], [3, "x14b"], [3, "16"], [4, "19b"], [5, "23b"]]) await pick(a, k);
  ok(await page.locator(".e8-qs .lit").count() === 12 && await page.locator(".e8-doom").isVisible(), "eight lines can cover all twelve");
  await page.click('[data-e8act="1"]'); await page.click('.e8-l[aria-pressed="false"]'); ok(await page.locator(".e8-show .on").count() >= 8 && await page.locator(".e8-qs .lit").count() === 12, "a ninth is turned away");
  const n = await page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine") || "[]").length); await page.click('[data-e8do="save"]'); ok(await page.evaluate(() => JSON.parse(localStorage.getItem("lf-mine")).length) === n + 8, "they can be saved to My quotations");
  await page.locator(".e8-x").first().click(); ok(await page.locator(".e8-show li.on").count() === 7, "and one can be taken out");
}
await run("J42 Choose eight (1520px)", { hash: "#quotes", viewport: { width: 1520, height: 700 } }, j42);
await run("J42 Choose eight (390px)", { hash: "#quotes", viewport: { width: 390, height: 844 } }, j42);

// ---------- J43: False witness ----------
async function j43(page) {
  await page.locator("button", { hasText: "False witness" }).first().click(); await page.waitForSelector(".fw-who button"); ok(await page.locator(".fw-who button").count() === 6, "six witnesses");
  await page.click('[data-fw="w:0"]'); ok(/Three of these lines/.test(await text(page, ".fw-do")) && await page.locator(".fw-l button").count() === 8 && await page.locator('[data-fw="go"]').isDisabled(), "the Captain gives eight lines, three of them invented");
  await page.click('[data-fw="d:2"]'); await page.click('[data-fw="d:3"]'); await page.click('[data-fw="go"]');
  ok(/You doubt two lines\. One is invented, and one is in the play\. Two still to find/.test(await text(page, ".fw-do")), "the first check gives a count and not the answers: " + await text(page, ".fw-do"));
  await page.click('[data-fw="d:3"]'); await page.click('[data-fw="d:4"]'); await page.click('[data-fw="d:6"]'); await page.click('[data-fw="go"]');
  ok(/You caught all three/.test(await text(page, "#fw-h")) && await page.locator(".fw-no").count() === 3 && await page.locator(".fw-ev").count() === 8, "then every line has its evidence");
  await page.click('[data-fw="new"]'); ok(/Heard/.test(await text(page, '[data-fw="w:0"]')), "another can be called, and the Captain has been heard");
}
await run("J43 False witness (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j43);
await run("J43 False witness (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j43);

// ---------- J44: In the playhouse ----------
async function j44(page) {
  ok(await page.locator(".ph-act").count() === 1 && await page.getAttribute("#read-body", "data-sky") === "n", "2.1 opens Act 2, at night");
  await page.click("[data-tc]"); ok(await page.locator(".vig-read.go").count() === 1 && /I have thee not/.test(await text(page, ".tc-l")), "reaching for the dagger brings its line");
  await page.locator('.rl[data-r]', { hasText: "I have thee not" }).first().locator(".rn").click({ force: true }); await page.waitForSelector('[data-rb="speech"]');
  await page.click('[data-rb="speech"]'); const sp = await page.evaluate(() => [...new Set([...document.querySelectorAll(".rl.sel")].map(e => e.dataset.sp))].join()); ok(sp === "macbeth" && await page.locator(".rl.sel").count() > 25 && await page.locator('[data-rb="speech"]').count() === 0, "the whole speech can be taken at once: " + await page.locator(".rl.sel").count() + " lines");
  await page.evaluate(() => { location.hash = "#read-2.2"; }); await page.waitForFunction(() => /2\.2/.test(document.querySelector(".vig-read").dataset.sc)); ok(await page.locator(".ph-act").count() === 0, "2.2 has no act heading");
  await page.evaluate(() => { location.hash = "#quiz"; }); await page.evaluate(() => window.__x.setDepth(2)); await page.locator("button", { hasText: "Finish the line" }).first().click(); await page.waitForSelector(".qz-quote");
  ok(await page.locator(".qz-opt").count() === 0, "at Study, say it first: no choices yet"); await page.click("[data-wg-said]"); ok(await page.locator(".qz-opt").count() === 4, "then four choices");
}
await run("J44 In the playhouse (1520px)", { hash: "#read-2.1", viewport: { width: 1520, height: 700 } }, j44);
await run("J44 In the playhouse (390px)", { hash: "#read-2.1", viewport: { width: 390, height: 844 } }, j44);

// ---------- J45: five more secrets ----------
async function j45(page) {
  const got = async id => page.evaluate(i => JSON.parse(localStorage.getItem("lf-eggs") || "[]").includes(i), id);
  await page.keyboard.type("hurly-burly"); ok(await got("hurly"), "the hurly-burly is typed"); await page.keyboard.type("aroynt"); ok(await got("aroynt"), "so is the sailor’s wife’s answer");
  await page.locator(".bw-svg").scrollIntoViewIfNeeded(); const b = await page.locator(".bw-svg").boundingBox(); for (let i = 0; i < 3; i++) await page.mouse.click(b.x + b.width - 40, b.y + b.height - 20); ok(await got("castle"), "three knocks on the castle at the foot of the page");
  await page.evaluate(() => document.querySelector("#dlg-search").showModal()); await page.evaluate(() => { const i = document.querySelector("#srch"); for (const v of ["multi", "multitud", "multitudinous"]) { i.value = v; i.dispatchEvent(new InputEvent("input", { bubbles: true })); } });
  ok(await got("seas") && await page.evaluate(() => !!document.querySelector("#dlg-search #egg:not([hidden])")), "a phone’s keyboard finds one through Search, and it shows in front");
  await page.evaluate(() => document.querySelector("#dlg-search").close()); await page.waitForTimeout(50); ok(await page.evaluate(() => document.querySelector("#egg").parentNode === document.body || !document.querySelector("#dlg-search #egg")), "and goes back when Search closes");
  await page.evaluate(() => { location.hash = "#quiz"; }); await page.locator("button", { hasText: "False witness" }).first().click();
  const bad = [[2, 4, 6], [2, 4], [1, 3, 5], [1, 3, 6], [1, 4, 7], [0, 2, 3, 5]];
  for (let w = 0; w < 6; w++) { await page.click('[data-fw="w:' + w + '"]'); for (const i of bad[w]) await page.click('[data-fw="d:' + i + '"]'); await page.click('[data-fw="go"]'); await page.click('[data-fw="new"]'); }
  await page.waitForTimeout(900); ok(await got("oath"), "six perfect hearings");
}
await run("J45 Five more secrets (1520px)", { hash: "#people", viewport: { width: 1520, height: 700 } }, j45);
await run("J45 Five more secrets (390px)", { hash: "#people", viewport: { width: 390, height: 844 } }, j45);

// ---------- J46: two readers ----------
async function j46(page) {
  const c = s => page.click('[data-vr="' + s + '"]'), GOOD = [[[0, 2], [0, 2]], [[0, 1], [0, 2]], [[0, 1], [0, 1]], [[0, 2], [0, 1]]];
  await page.waitForSelector(".vr-stage"); ok(await page.locator(".vr-pick button").count() === 4 && await page.locator(".vr-ev").count() === 0, "four arguments, and nobody’s side taken yet");
  for (let q = 0; q < 4; q++) { if (q) await c("q:" + q);
    for (let s = 0; s < 2; s++) { await c("s:" + s); ok(await page.locator(".vr-stage.s" + s + " .vr-who.on").count() === 1, "the candle moves to a side");
      const g = GOOD[q][s], no = [0, 1, 2].find(i => !g.includes(i)); await c("l:" + no); ok(await page.locator(".vr-ev li.no").count() === 1 && /helps/.test(await text(page, ".vr-ev li.no")) && await page.locator(".vr-use").count() === 0, "a line for the other side says so");
      await c("l:" + g[0]); await c("l:" + g[1]); ok(await page.locator(".vr-ev li.yes").count() === 2 && await page.locator(".vr-use").count() === 1, "two good lines, and the argument is ready to use"); } }
  await page.locator('.vr-use [data-vr="q:0"]').click(); ok(/witches/.test(await text(page, "#vr-q")) && await page.evaluate(() => document.activeElement && document.activeElement.id === "vr-q"), "the next argument starts at its question");
}
await run("J46 Two readers (1520px)", { hash: "#context-readers", viewport: { width: 1520, height: 700 } }, j46);
await run("J46 Two readers (390px)", { hash: "#context-readers", viewport: { width: 390, height: 844 } }, j46);

// ---------- J47: within earshot ----------
async function j47(page) {
  await page.waitForSelector(".gg-b"); await page.evaluate(() => { document.querySelectorAll(".gg-fold").forEach(d => { d.open = true; }); }); await page.click('[data-qz-mode="earshot"]'); await page.waitForSelector(".er-st"); ok(await page.locator('[data-er="say"]').isDisabled(), "nothing is said until somebody is chosen");
  for (let n = 0; n < 6; n++) {
    const e = await page.evaluate(() => { const x = window.__x, i = x.ER.set[x.ER.i]; return { ...x.EARSHOT[i] }; });
    if (n === 1) { if (e.h.length) await page.click('[data-er="us"]'); else if (e.on.length) await page.click('[data-er="p:0"]'); else await page.click('[data-er="us"]'); }
    else if (e.h.length) for (const h of e.h) await page.click('[data-er="p:' + h + '"]'); else await page.click('[data-er="us"]');
    await page.click('[data-er="say"]'); const good = n !== 1 || (!e.h.length && !e.on.length); ok((good ? /^Yes/ : /^Not quite/).test(await text(page, ".er-v")), "the stage answers: " + (await text(page, ".er-v")).slice(0, 60));
    ok(await page.locator(".er-row .hr").count() === e.h.length && await page.locator(".er-k button").count() === 3, "the hearers are lit, and there are three names to choose from");
    if (n === 2) { const w = await page.evaluate(k => [...document.querySelectorAll(".er-k button")].map(b => b.dataset.er).find(d => d !== "k:" + k), e.k); await page.click('[data-er="' + w + '"]'); ok(await page.locator(".er-k .no").count() === 1 && await page.locator(".er-why").count() === 0, "a wrong name is explained, and can be tried again"); }
    await page.click('[data-er="k:' + e.k + '"]'); ok(await page.locator(".er-why").count() === 1, "then why it matters"); await page.click('[data-er="next"]'); }
  ok(await page.locator(".er-log li").count() === 6 && /Lewis chessmen/.test(await text(page, ".er")), "all six are listed at the end: " + await text(page, "#er-h"));
}
await run("J47 Within earshot (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j47);
await run("J47 Within earshot (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j47);

// ---------- J48: word help ----------
async function j48(page) {
  await page.waitForSelector(".wh:visible"); const n = await page.locator(".wh:visible").count(), all = await page.evaluate(() => document.querySelector("#view-people").textContent.length);
  ok(n > 0 && n <= 12, n + " hard words marked"); ok(await page.evaluate(() => ![...document.querySelectorAll(".wh")].some(s => s.parentElement.closest("q,blockquote,button,h1,h2,h3,h4"))), "none of them in a quotation, a button or a heading");
  const w = page.locator(".wh:visible").first(); await w.click(); ok(await page.locator("#whp").count() === 1 && await page.evaluate(() => { const r = document.querySelector("#whp").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), "a plain meaning, inside the window: " + await text(page, "#whp p"));
  await page.keyboard.press("Escape"); ok(await page.locator("#whp").count() === 0 && await page.evaluate(() => document.activeElement.classList.contains("wh")), "Escape closes it and goes back to the word");
  await page.keyboard.press("Enter"); ok(await page.locator("#whp").count() === 1, "Enter opens it"); await page.click("[data-whx]");
  await page.evaluate(() => window.__x.setDepth(3)); await page.waitForTimeout(500); ok(await page.locator(".wh").count() === 0, "none at Stretch");
  await page.evaluate(() => window.__x.setDepth(1)); await page.waitForTimeout(500); ok(await page.evaluate(() => document.querySelector("#view-people").textContent.length) === all && await page.locator(".wh:visible").count() === n, "the page’s words are the same as before");
}
await run("J48 Word help (1520px)", { hash: "#people", viewport: { width: 1520, height: 700 } }, j48);
await run("J48 Word help (390px)", { hash: "#people", viewport: { width: 390, height: 844 } }, j48);

// ---------- J49: the drum ----------
async function j49(page) {
  await page.waitForSelector(".gg-b"); await page.evaluate(() => { document.querySelectorAll(".gg-fold").forEach(d => { d.open = true; }); }); await page.click('[data-qz-mode="drum"]'); await page.waitForSelector(".tb-w"); ok(await page.locator('[data-tb="go"]').isDisabled(), "nothing to check yet");
  for (let n = 0; n < 6; n++) { const d = await page.evaluate(() => window.__x.DRUM[window.__x.TB.i]);
    if (n === 1) { await page.click('[data-tb="s:0"]'); await page.click('[data-tb="go"]'); ok(await page.locator(".tb-w .bad").count() === 0 && /syllable/.test(await text(page, ".tb-v")), "a first try gives only a count: " + (await text(page, ".tb-v")).slice(0, 24)); await page.click('[data-tb="go"]'); ok(await page.locator(".tb-w .bad").count() > 0, "a second marks them"); await page.click('[data-tb="s:0"]'); }
    for (let i = 0; i < d.s.length; i++) if (d.s[i][1]) await page.click('[data-tb="s:' + i + '"]');
    await page.click('[data-tb="go"]'); ok(await page.locator(".tb-w .up").count() === d.s.filter(s => s[1]).length && await page.locator(".tb .er-k button").count() === 3, "the wall is built for " + d.sc);
    if (n === 0) { await page.click('[data-tb="play"]'); await page.waitForTimeout(500); ok(await page.locator(".tb-w .now").count() === 1, "the drum follows the line"); await page.click('[data-tb="k:ia"]'); ok(await page.locator("#tb-why").count() === 0, "a wrong pattern can be tried again"); }
    await page.click('[data-tb="k:' + d.k + '"]'); await page.click('[data-tb="next"]'); }
  ok(await page.locator(".tb-two .tb-w").count() === 2, "two walls side by side at the end: " + await text(page, "#tb-h"));
}
await run("J49 The drum (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j49);
await run("J49 The drum (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j49);

// ---------- J29: Three for today ----------
async function j29(page) {
  await page.waitForSelector("#hs-three"); await page.click('[data-th="open"]'); await page.waitForSelector(".th [data-tho]");
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("lf9-three") || "{}"));
  const answer = right => page.evaluate(r => { const T = window.__x.TH; document.querySelectorAll("[data-tho]")[T.opts.opts.findIndex(o => (o === T.opts.ans) === r)].click(); }, right);
  await answer(true); let S = Object.values(await saved()); ok(S.length === 1 && S[0][0] === 1 && S[0][1] === S[0][2] + 1, "a right answer grows a shoot, due tomorrow: " + S[0]);
  await page.click('[data-th="next"]'); await answer(false); S = Object.values(await saved()); ok(S.length === 2 && S.some(a => a[0] === 0), "a wrong one is planted again");
  await page.click('[data-th="next"]'); await answer(true); await page.click('[data-th="next"]');
  ok(/^Two of the three grew/.test(await text(page, "#th-end")) && await page.locator(".th-r li").count() === 3, "the end says what grew: " + await text(page, "#th-end"));
  await page.evaluate(() => { location.hash = "#home"; }); await page.waitForSelector("#hs-three"); ok(/Today’s three are done/.test(await text(page, "#hs-three")), "the title page knows that today is done");
  // a fortnight later: a sapling is asked for from its scene and speaker, and grows into a tree
  await page.evaluate(() => { const o = JSON.parse(localStorage.getItem("lf9-three")), k = Object.keys(o)[0], t = o[k][2]; localStorage.setItem("lf9-three", JSON.stringify({ [k]: [3, t - 1, t - 15] })); location.hash = "#three"; });
  await page.evaluate(() => { window.__x.TH.ids = null; location.hash = "#home"; }); await page.waitForSelector("#hs-three"); await page.click('[data-th="open"]'); await page.waitForSelector("#th-in"); ok(/Say it from a cue · sapling/i.test(await text(page, ".th")), "a sapling is asked from a cue");
  await page.click('[data-th="show"]'); await page.click('[data-th="m:2"]'); S = Object.values(await saved()); ok(S.some(a => a[0] === 4 && a[1] === a[2] + 16), "I had it: a tree, back in sixteen days");
  ok(/tree/.test(await page.getAttribute(".th .th-bed", "aria-label")), "the bed says what is in it: " + await page.getAttribute(".th .th-bed", "aria-label"));
}
if (HAS3) await run("J29 Three for today (1520px)", { hash: "#home", viewport: { width: 1520, height: 700 } }, j29);
if (HAS3) await run("J29 Three for today (390px)", { hash: "#home", viewport: { width: 390, height: 844 } }, j29);

await run("J26 Brief candles and Who knows what? (1520px)", { hash: "#quiz", viewport: { width: 1520, height: 700 } }, j26);
await run("J26 Brief candles and Who knows what? (390px)", { hash: "#quiz", viewport: { width: 390, height: 844 } }, j26);

await browser.close();
console.log(`\nJourneys: ${passed} of ${runs} passed (${checks} checks, ${((Date.now() - T0) / 1000).toFixed(1)} s)` + (KNOWN.length ? `, ${KNOWN.length} known issue${KNOWN.length > 1 ? "s" : ""} not counted` : "") + (fixed ? ". A known issue no longer reproduces: remove it from the KNOWN array" : ""));
process.exit(failures ? 1 : 0);
