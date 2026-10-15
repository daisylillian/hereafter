"""Turn a saved copy of the live artifact (Artifact tool, action "read") back into hereafter.html.

The artifact host wraps the page in its own skeleton (<!doctype html><html><head>…</head><body> … </body></html>).
This strips that wrapper so the result can be compared with, or replace, hereafter.html.

Usage: python3 tools/from-artifact.py <saved-artifact.html> [out.html]
"""
import sys
src = open(sys.argv[1], encoding="utf-8").read()
start = src.find("<title>Hereafter")
if start < 0:
    sys.exit("No <title>Hereafter…</title> found: is this the right file?")
end = src.rfind("</body></html>")
body = src[start:end if end > start else len(src)]
out = sys.argv[2] if len(sys.argv) > 2 else "hereafter.html"
open(out, "w", encoding="utf-8").write(body)
print(f"Wrote {out} ({len(body):,} characters)")
