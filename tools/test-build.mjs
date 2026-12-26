// Makes a page for the test link: the normal build plus the pieces marked "#test " in src/manifest.txt. dist/ is not touched.
// Run: node tools/test-build.mjs [out.html]   (default: test-build.html in the system's temporary folder)
// Check it: node tools/check-journeys.mjs <out.html>, node tools/check-savedwork.mjs <out.html>
import { cpSync, mkdtempSync, readFileSync, writeFileSync, copyFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), T = mkdtempSync(join(tmpdir(), "hereafter-test-build-"));
const out = resolve(process.argv[2] || join(tmpdir(), "test-build.html"));
for (const f of ["src", "tools", "package.json"]) cpSync(join(ROOT, f), join(T, f), { recursive: true });
mkdirSync(join(T, "dist"), { recursive: true });
const M = join(T, "src", "manifest.txt"), s = readFileSync(M, "utf8"), mark = /^#test (?=src\/)/gm, n = (s.match(mark) || []).length;
writeFileSync(M, s.replace(mark, ""));
execFileSync(process.execPath, [join(T, "tools", "build.mjs")]);
copyFileSync(join(T, "dist", "hereafter.html"), out); rmSync(T, { recursive: true, force: true });
console.log(`test build: ${out} (${n} test piece${n === 1 ? "" : "s"} added)`);
