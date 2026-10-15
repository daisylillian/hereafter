"""Turn a saved copy of the live artifact (Artifact tool, action "read") back into a plain page, for comparing with dist/hereafter.html.

The artifact host wraps the page in its own skeleton (<!doctype html><html><head>…</head><body> … </body></html>).
This strips that wrapper so the result can be compared with dist/hereafter.html. Never copy it over the built page: change src/ and rebuild.

Usage: python3 tools/from-artifact.py <saved-artifact.html> <out.html>
"""
import sys
src = open(sys.argv[1], encoding="utf-8").read()
start = src.find("<title>Hereafter")
if start < 0:
    sys.exit("No <title>Hereafter…</title> found: is this the right file?")
end = src.rfind("</body></html>")
body = src[start:end if end > start else len(src)]
if len(sys.argv) < 3: sys.exit("Usage: python3 tools/from-artifact.py <saved-artifact.html> <out.html>")
out = sys.argv[2]
open(out, "w", encoding="utf-8").write(body)
print(f"Wrote {out} ({len(body):,} characters)")
