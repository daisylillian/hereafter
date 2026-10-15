// Builds dist/hereafter.html from the pieces listed in src/manifest.txt.
// Run: node tools/build.mjs            (writes dist/hereafter.html)
//      node tools/build.mjs --verify   (fails unless dist/hereafter.html is exactly what the build gives now)
// Plain Node, no dependencies. Files are read and written as bytes, so no line endings or encodings change.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "dist", "hereafter.html");

export function build() {
  const manifest = readFileSync(join(ROOT, "src", "manifest.txt"), "utf8").split("\n");
  const parts = [];
  for (const line of manifest) {
    if (line === "" || line.startsWith("#")) continue;
    if (line.startsWith(">")) {
      parts.push(Buffer.from((line.startsWith("> ") ? line.slice(2) : line.slice(1)) + "\n", "utf8"));
    } else {
      parts.push(readFileSync(join(ROOT, line)));
    }
  }
  return Buffer.concat(parts);
}

if (process.argv.includes("--verify")) {
  const built = build();
  let current;
  try { current = readFileSync(OUT); } catch { current = Buffer.alloc(0); }
  if (built.equals(current)) {
    console.log(`verify: dist/hereafter.html is identical to the build (${built.length.toLocaleString("en-GB")} bytes)`);
  } else {
    console.log(`verify: FAILED. dist/hereafter.html is not the current build. Run: npm run build`);
    process.exit(1);
  }
} else {
  const built = build();
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, built);
  console.log(`built dist/hereafter.html (${built.length.toLocaleString("en-GB")} bytes)`);
}
