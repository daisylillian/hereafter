# Hereafter

An interactive *Macbeth* companion for Year 9 and AQA GCSE.

- `hereafter.html` — the whole site in one self-contained page. This is what is published to the artifact and the school website.
- `tools/` — checking scripts (quotations against the embedded play text, browser smoke tests).

Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti

## Checking a change

```
node tools/check.mjs
```

This checks every quotation in the bank, organisers, Step by step, Trace and the paragraph builder against the embedded play text (`PLAY`), then opens every view and all 29 scenes at 1280px and 390px, looking for console errors, horizontal scroll and missing illustrations. Baseline (v51): 318 quotations fine; 29 of 29 scenes show their illustration, 22 animating.
