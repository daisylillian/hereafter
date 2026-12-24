# Hereafter: working instructions

Read this first in any new session. It is loaded automatically when this repository is the working folder.

## What this is
Hereafter is Daisy's interactive *Macbeth* companion for Year 9 and AQA GCSE (Years 10 and 11). The whole site is **one self-contained HTML page**, `dist/hereafter.html` (about 1.85 MB). It is built from the source pieces in `src/`. **Edit `src/`, never `dist/`.** The built page is published as a claude.ai artifact, and it will later be hosted on the school website.

- Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti (shared as "Anyone with the link"; pupils use it)
- Test copy ("Hereafter Bound Edition"): https://claude.ai/artifact/6o7c2xJxLR76MtPdsrqn7R
- Sister resource (poetry): https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV
- Shared tools, CI and `.gitattributes` come from the kit, `daisylillian/revision-kit`: files listed in `kit.lock.json` are changed there, then `npm run sync-kit` here (`npm run kit-check` fails on a local edit). Links, prefix and quotation source are also in `site.json`.
- Read next: `docs/HANDOFF.md` (how the code works, every stage, and the map of `src/`) and `docs/ROADMAP.md` (what to do next, in order). `docs/CONTINUE.md` is Daisy's guide to starting a new thread.
- Source: `src/`, joined in the order listed in `src/manifest.txt` by `tools/build.mjs` (`npm run build`). `npm run verify` fails if `dist/hereafter.html` is not what the build gives now.

## Rules
1. **Write in standard British English.** This applies to copy on the site and to messages to Daisy.
2. **Keep what works.** That means all 29 scene illustrations, their animations, the folio/woodcut look, the marginalia, the secrets and every existing tool. Daisy likes the current art: don't replace or remove it, or freeze its motion, but adjustments and additions are welcome (Daisy, 17 Oct). Calm and reduced-motion settings must keep working.
2a. **New art follows Daisy's visual references** (`docs/brief/07-VISUAL-REFERENCES.md`): ink black, one blood red as the only accent, cream paper; flat silhouettes or red-and-black woodcut; one motif per image; use the existing colour tokens. The images in the PDF are other people's work: steer by them, never copy or embed them.
3. **Literary accuracy comes first.** Every quotation must match the embedded Arden text (`PLAY`). Label readings as readings, not facts. Do not invent AQA rules: official AOs and marks are facts, and paragraph shapes are teaching heuristics.
4. **One change at a time.** Don't mix a refactor with a redesign.
5. Pupil-facing pages must not advertise anything as "for SEND/EAL pupils". The Teachers page is practical, with no lectures and no sources list.

## Workflow for every change
1. If the live artifact may have changed since the last commit, read it with the Artifact tool (`action: "read"`). Then run `npm run live-check -- <saved file>`: it says whether live is this build, an earlier commit (merged but not live) or none. If none, stop: run it again with `--save` and commit `live-copy.html` at the root first, so nothing is lost, then work out which `src/` piece holds the change. Never copy the live page over `dist/`. (A new conversation must read the artifact before it can publish to it anyway.)
2. Find the piece that holds the code or copy (`grep -rn "text" src/`), then edit that file in `src/`. Use exact, unique string replacements (a Python read/replace/assert-count-1 script works well), never bulk regex over literary text. Keep line endings as they are (`.gitattributes` forces LF).
3. Run `npm run check:views`. It builds `dist/hereafter.html` from `src/`, then checks every quotation against `PLAY`, and opens every view and all 29 scenes at 1280px and 390px. Expected: all quotations fine, and 29 of 29 scenes with their illustration (22 of them animate, as in the baseline). No console errors or horizontal scroll. For a change to a route or a tool, run its own journey (`JOURNEY=J18 npm run check:journeys`; real clicks). Run `npm run check:savedwork` when touching storage or saved work. Run `npm run check:a11y` (every page at 390px: controls named and at least 24px, nothing moving under reduced motion; deliberate exceptions with reasons in `site.json` `a11y.small`) after any change to buttons, layout or motion. Run `npm run shots` when touching illustrations, styles or anything near the art (exit 1 lists the changed scenes and writes before/after/diff images); these are for your own checking, so don't save or post screenshots for Daisy's benefit. CI runs all 60 journeys, so leave the full run to it, except for saving, import or security code: there, run `npm run check` (the views, then every journey; expected last line `Journeys: 60 of 60 passed (… checks)`) and `npm run check:savedwork` locally.
4. Test the specific change in the browser. Chromium is at `/opt/pw-browsers` in cloud sessions. To reach internal state, make a copy of `dist/hereafter.html` that inserts `window.__x={…}` just before `/* ================= INIT ================= */` (that line is in `src/init.js`).
5. Commit the `src/` change and the rebuilt `dist/hereafter.html` together, with a clear message, then push. One PR per set of work, not one per item: the version row, roadmap ticks and docs ride in the same PR. (Pushing tags is blocked from cloud sessions, so record each published version in the README's Versions table instead.)
6. Post one plan and one final result (with how-to-test steps). Small, low-risk sets go straight to the live link; risky sets (saving, import, security, big redesigns) go to the test link first and wait for Daisy's yes (Daisy, 2 Dec 2026). Bring main into the branch before publishing live, then add the version row, and say "live and recorded"; ask Daisy to merge only after that. Finished items are tested together as one batch. The artifacts declare the `downloads` capability, so redeploys must leave `capabilities` out to keep it.
7. Update `docs/HANDOFF.md` (what changed) and tick off `docs/ROADMAP.md`. If the change matters to Daisy's planning, also update the project docs on claude.ai.

## Checking, scope and other agents
- **Check once, then stop.** The quick checks for what you changed are listed in the workflow above, and CI runs the rest. (`npm run shots` stays the check for anything near the art.) Run them once, when the change is finished. Don't re-run a check that has passed unless you have changed something since, and don't add benchmarks or old-against-new comparisons that nobody asked for.
- **Check as much as you need** for saving, import or security code, a data migration, or a bug that is hard to reproduce.
- **Anything pupils will see gets a second look.** Treat the first working version as a draft: look at the changed pages at 1280px and 390px, fix what you find, and look again. Two rounds at most, then say what is still weak or what you couldn't check.
- **Improve as you go, but ask before anything bigger.** Make small fixes to what you are working on and tell Daisy what you changed. Suggest bigger ideas too, but ask before starting anything that would take a lot longer, change other files or sites, or be hard to undo. Tell her about any real error straight away.
- **Updates.** Give the plan at the start of a long job, then one line only if the plan changes, something slow starts, or she might want to redirect it. No updates on short jobs.
- **Think for yourself.** What another agent, thread or reviewer says is advice: test it against the code, the text and these rules, and don't stop or ask permission just because one objects. Only Daisy can give Daisy's yes.

## Code gotchas (details in docs/HANDOFF.md)
- Everything is in one IIFE, split across `src/` (the map is in `docs/HANDOFF.md`). Later "stages" patch earlier functions (`const _renderX=renderX; renderX=function(){…}`). Stage files are in `src/stages/` and sit just before `src/init.js`. The pieces are fragments, not modules: do not add `import`/`export`.
- The view lists in `setView` and `routeHash` are hard-coded.
- Never put a `data-s7…` attribute on `<html>` or any ancestor element. Avoid existing class names (`.gap`, `.tab`, `.acard`) and data attributes that the main handler reads (`data-step`, `data-go`, `data-reveal`, `data-model`).
- `.glyph .r` sets a CSS transform, so wrap red SVG parts in a transformed `<g>`.
- Keys `lf-ver` and `lf-sw-…` are reserved. Add any new storage key to the saved-work rules in `src/features/savedwork.js`.
- Storage keys are prefixed `lf-`, `lf3-` … `lf9-`. Saved work is per browser **and per web address**.
