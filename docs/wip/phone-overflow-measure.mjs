// Phone overflow and tap-target measurement for Hereafter.
// Run: node measure.mjs [page.html] [--widths=360,320] [--sizes=m,xl,present,clearxl] [--nofonts] [--y9] [--touch] [--dark] [--only=view,...]
// Exit 1 if any page overflow (document or element past the right edge) is found.
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find(x => x.startsWith("--" + k + "=")); return a ? a.split("=")[1] : d; };
const flag = k => args.includes("--" + k);
const SRC = resolve(args.find(a => !a.startsWith("--")) || "/home/user/hereafter/dist/hereafter.html");
const WIDTHS = opt("widths", "360,320").split(",").map(Number);
const SIZES = opt("sizes", "m,xl,present").split(",");
const ONLY = opt("only", "") ? opt("only").split(",") : null;
let html = readFileSync(SRC, "utf8");
const MARK = "/* ================= INIT ================= */";
html = html.replace(MARK, "window.__x={S,R,PLAY,EV,PEOPLE,YR};\n" + MARK);
const CSS = opt("css", "") ? readFileSync(resolve(opt("css")), "utf8") : "";
if (CSS) html = html + "\n<style id=ms-trial>" + CSS + "</style>";
const dir = mkdtempSync(join(tmpdir(), "hereafter-ms-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");

// fonts: served from the local cache (fonts/fonts.css + files), unless --nofonts
const FD = join(HERE, "fonts");
const fontRoute = async page => {
  if (flag("nofonts") || !existsSync(join(FD, "fonts.css"))) { await page.route("**/fonts.googleapis.com/**", r => r.abort()); await page.route("**/fonts.gstatic.com/**", r => r.abort()); return; }
  await page.route("**/fonts.googleapis.com/**", r => r.fulfill({ status: 200, contentType: "text/css", body: readFileSync(join(FD, "fonts.css"), "utf8") }));
  await page.route("**/fonts.gstatic.com/**", r => { const f = join(FD, new URL(r.request().url()).pathname.slice(1).replace(/\//g, "_")); if (existsSync(f)) r.fulfill({ status: 200, contentType: "font/woff2", body: readFileSync(f), headers: { "access-control-allow-origin": "*" } }); else r.abort(); });
};

const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });

const VIEWS = [
  "home", "e1", "e12", "read-1.1", "read-1.3", "read-2.2", "read-3.4", "read-5.1", "read-5.8",
  "know", "people", "people-macbeth", "people-lady", "people-banquo", "people-witches", "people-duncan", "people-macduff", "people-malcolm",
  "trace", "trace-character-macbeth", "trace-theme-ambition", "arcs", "prophecies", "quotes", "extract", "quiz", "plan", "classroom",
  "context", "context-timeline", "context-method", "context-practise", "aos", "resources",
  "workshop-build", "workshop-models", "workshop-fix", "workshop-words",
  "steps", "steps-story", "steps-quotes", "steps-extract", "steps-write", "steps-exam", "steps-teachers",
];
const TARGETS = [".tr11-b", ".tr11-x", "[data-tr11-more]", ".cx4-dot", ".node", ".node > span", ".pres-act .cell", ".rd-sc", ".act-lab", "#clear-trace"];

function inPage(TARGETS) {
  const vw = document.documentElement.clientWidth;
  const name = e => { let s = e.tagName.toLowerCase(); if (e.id) s += "#" + e.id; if (typeof e.className === "string" && e.className.trim()) s += "." + e.className.trim().split(/\s+/).slice(0, 3).join("."); return s; };
  const path = e => { const p = []; let x = e; for (let i = 0; x && x !== document.body && i < 4; i++, x = x.parentElement) p.unshift(name(x)); return p.join(" > "); };
  const clipped = e => { for (let p = e.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.overflowX !== "visible") return true; } return false; };
  const fixed = e => { for (let p = e; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === "fixed") return true; return false; };
  const off = new Set(), info = new Map();
  for (const e of document.body.querySelectorAll("*")) {
    if (e.closest("svg") && e.tagName.toLowerCase() !== "svg") continue;
    const r = e.getBoundingClientRect(); if (r.width <= 1 || r.height <= 0) continue;
    const over = r.right - vw, under = -r.left;
    if (over <= 0.5 && under <= 0.5) continue;
    const cs = getComputedStyle(e); if (cs.visibility === "hidden" || cs.display === "none") continue;
    if (clipped(e) || fixed(e)) continue;
    off.add(e); info.set(e, { over: Math.round(over * 10) / 10, under: Math.round(under * 10) / 10 });
  }
  // text that runs past the right edge without its box doing so (a long word in a narrow box)
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const txt = new Map();
  for (let n; (n = tw.nextNode());) { if (!n.nodeValue.trim()) continue; const e = n.parentElement; if (!e || off.has(e) || (e.closest("svg"))) continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect(); if (r.width <= 1) continue;
    const over = r.right - vw, under = -r.left; if (over <= 0.5 && under <= 0.5) continue;
    const cs = getComputedStyle(e); if (cs.visibility === "hidden" || e.getBoundingClientRect().width <= 1 || e.closest(".sr-only")) continue; if (clipped(e) || fixed(e)) continue;
    const k = path(e); const o = txt.get(k); if (!o || o.over < over) txt.set(k, { over: Math.round(over * 10) / 10, under: Math.round(under * 10) / 10, t: n.nodeValue.trim().slice(0, 30), font: cs.fontSize }); }
  const roots = [...off].filter(e => !off.has(e.parentElement)).map(e => ({ sel: path(e), ...info.get(e), font: getComputedStyle(e).fontSize, w: Math.round(e.getBoundingClientRect().width), leaves: [...e.querySelectorAll("*")].filter(c => off.has(c) && ![...c.children].some(k => off.has(k))).slice(0, 3).map(c => name(c) + " +" + info.get(c).over) }));
  const T = {};
  for (const s of TARGETS) { const els = [...document.querySelectorAll(s)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }); if (!els.length) continue;
    const rs = els.map(e => e.getBoundingClientRect()); T[s] = { n: els.length, minW: Math.round(Math.min(...rs.map(r => r.width)) * 10) / 10, minH: Math.round(Math.min(...rs.map(r => r.height)) * 10) / 10, maxW: Math.round(Math.max(...rs.map(r => r.width))), maxH: Math.round(Math.max(...rs.map(r => r.height))) }; }
  roots.push(...[...txt].map(([k, o]) => ({ sel: "TEXT " + k + " «" + o.t + "»", over: o.over, under: o.under, font: o.font, w: 0, leaves: [] })));
  const dbg = (document.documentElement.scrollWidth > vw && !roots.length) ? [...document.body.querySelectorAll("*")].filter(e => { const r = e.getBoundingClientRect(); return r.right > vw + 0.5 && r.width > 0 && !e.closest("svg"); }).slice(0, 6).map(e => path(e) + " R" + Math.round(e.getBoundingClientRect().right) + " " + getComputedStyle(e).position) : [];
  if (dbg.length) roots.push(...dbg.map(d => ({ sel: "DBG " + d, over: 0, under: 0, font: "", w: 0, leaves: [] })));
  roots.push(...(document.documentElement.scrollWidth > vw && !roots.length ? [{ sel: "DBG scrollX=" + scrollX + " iw=" + innerWidth + " vw=" + vw, over: 0, under: 0, font: "", w: 0, leaves: [] }] : []));
  return { sw: document.documentElement.scrollWidth - document.documentElement.clientWidth, bsw: document.body.scrollWidth - document.body.clientWidth, roots, T };
}

let bad = 0;
const allT = {};
for (const w of WIDTHS) for (const size of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 640 }, hasTouch: flag("touch"), isMobile: flag("touch"), colorScheme: flag("dark") ? "dark" : "light" });
  await ctx.addInitScript(([size, y9]) => { try { if (!sessionStorage.getItem("ms-init")) { sessionStorage.setItem("ms-init", "1"); localStorage.clear(); if (size === "xlwider") { localStorage.setItem("lf-size", "xl"); localStorage.setItem("lf-spacing", "wider"); } if (size === "xl" || size === "clearxl") localStorage.setItem("lf-size", "xl"); if (size === "l") localStorage.setItem("lf-size", "l"); if (size === "clearxl" || size === "clear") localStorage.setItem("lf-clear", "1"); if (y9) localStorage.setItem("lf-year", "9"); } } catch (e) {} }, [size, flag("y9")]);
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await fontRoute(page);
  await page.goto("file://" + FILE); await page.waitForSelector("#t-help", { state: "attached" });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  if (size === "present") await page.evaluate(() => { document.documentElement.dataset.present = "1"; const b = document.getElementById("t-present"); if (b) b.setAttribute("aria-pressed", "true"); });
  const fs = await page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
  console.log(`\n=== ${w}px · ${size} (root ${fs})${flag("y9") ? " · Year 9" : ""}${flag("nofonts") ? " · fallback fonts" : ""}${flag("touch") ? " · touch" : ""}`);
  for (const v of VIEWS) {
    if (ONLY && !ONLY.some(o => v.startsWith(o))) continue;
    await page.evaluate(h => { location.hash = h; }, v);
    await page.waitForTimeout(220);
    // open what is folded: Organiser buttons, details
    if (!flag("closed")) await page.evaluate(() => { const vw = document.querySelector(".view:not([hidden])"); if (!vw) return; vw.querySelectorAll(".s9-kob[aria-expanded=false]").forEach(b => b.click()); vw.querySelectorAll("details:not([open])").forEach(d => { d.open = true; }); });
    await page.waitForTimeout(flag("closed") ? 60 : +opt("wait", "450"));
    const r = await page.evaluate(inPage, TARGETS);
    for (const [s, t] of Object.entries(r.T)) { const k = `${w}/${size}/${s}`; if (!allT[k] || t.minH < allT[k].minH || t.minW < allT[k].minW) allT[k] = { ...t, v }; }
    if (r.sw > 0 || r.roots.length) {
      bad++;
      console.log(`  ${v}: doc +${r.sw}px` + (r.roots.length ? "" : " (no element found)"));
      for (const o of r.roots.slice(0, 8)) console.log(`     +${o.over}${o.under > 0.5 ? " (left " + o.under + ")" : ""}  w${o.w} fs${o.font}  ${o.sel}${o.leaves.length ? "  leaves: " + o.leaves.join(", ") : ""}`);
    }
  }
  if (errors.length) console.log("  page errors: " + [...new Set(errors)].join(" | "));
  await ctx.close();
}
console.log("\nTargets (smallest seen, CSS px):");
for (const [k, t] of Object.entries(allT)) console.log(`  ${k}: n${t.n} min ${t.minW}x${t.minH} max ${t.maxW}x${t.maxH} (${t.v})`);
await browser.close();
console.log(bad ? `\n${bad} view(s) with overflow.` : "\nNo overflow.");
process.exit(bad ? 1 : 0);
