# Hereafter: working instructions

Read this first in any new session. It is loaded automatically when this repository is the working folder.

## What this is
Hereafter is Daisy's interactive *Macbeth* companion for Year 9 and AQA GCSE (Years 10 and 11). The whole site is **one self-contained HTML page**, `hereafter.html` (about 1.85 MB and 11,000 lines). It is published as a claude.ai artifact, and it will later be hosted on the school website.

- Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti (shared as "Anyone with the link"; pupils use it)
- Test copy ("Hereafter Bound Edition"): https://claude.ai/artifact/6o7c2xJxLR76MtPdsrqn7R
- Sister resource (poetry): https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV
- Read next: `docs/HANDOFF.md` (how the code works, every stage) and `docs/ROADMAP.md` (what to do next, in order). `docs/CONTINUE.md` is Daisy's guide to starting a new thread.

## Rules
1. **Write in standard British English.** This applies to copy on the site and to messages to Daisy.
2. **Keep what works.** That means all 29 scene illustrations, their animations, the folio/woodcut look, the marginalia, the secrets and every existing tool. Do not redraw, freeze or remove art or motion. Calm and reduced-motion settings must keep working.
3. **Literary accuracy comes first.** Every quotation must match the embedded Arden text (`PLAY`). Label readings as readings, not facts. Do not invent AQA rules: official AOs and marks are facts, and paragraph shapes are teaching heuristics.
4. **One change at a time.** Don't mix a refactor with a redesign.
5. Pupil-facing pages must not advertise anything as "for SEND/EAL pupils". The Teachers page is practical, with no lectures and no sources list.

## Workflow for every change
1. If the live artifact may have changed since the last commit, read it with the Artifact tool (`action: "read"`). Then run `python3 tools/from-artifact.py <saved file> /tmp/live.html` and `diff` it against `hereafter.html`. If they differ, commit the live version first, so nothing is lost. (A new conversation must read the artifact before it can publish to it anyway.)
2. Edit `hereafter.html`. Use exact, unique string replacements (a Python read/replace/assert-count-1 script works well), never bulk regex over literary text.
3. Run `npm run check`, or `node tools/check.mjs`. It checks every quotation against `PLAY`, then opens every view and all 29 scenes at 1280px and 390px. Expected: all quotations fine, and 29 of 29 scenes with their illustration (22 of them animate, as in the baseline). No console errors or horizontal scroll.
4. Test the specific change in the browser. Chromium is at `/opt/pw-browsers` in cloud sessions. To reach internal state, make a copy that inserts `window.__x={…}` just before `/* ================= INIT ================= */`.
5. Commit with a clear message, then push. (Pushing tags is blocked from cloud sessions, so record each published version in the README's Versions table instead.)
6. Publish `hereafter.html` to the live URL with the Artifact tool. For risky work, publish to the test URL first.
7. Update `docs/HANDOFF.md` (what changed) and tick off `docs/ROADMAP.md`. If the change matters to Daisy's planning, also update the project docs on claude.ai.

## Code gotchas (details in docs/HANDOFF.md)
- Everything is in one IIFE. Later "stages" patch earlier functions (`const _renderX=renderX; renderX=function(){…}`). Stage blocks sit just before INIT.
- The view lists in `setView` and `routeHash` are hard-coded.
- Never put a `data-s7…` attribute on `<html>` or any ancestor element. Avoid existing class names (`.gap`, `.tab`, `.acard`) and data attributes that the main handler reads (`data-step`, `data-go`, `data-reveal`, `data-model`).
- `.glyph .r` sets a CSS transform, so wrap red SVG parts in a transformed `<g>`.
- Storage keys are prefixed `lf-`, `lf3-` … `lf9-`. Saved work is per browser **and per web address**.
