# Hereafter: hand-off

How the code works and where things live. What changed in each version is in the README's Versions table, the PRs and git history (`git log -p docs/HANDOFF.md` has the old per-version notes).

**Links**
- Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti ("Anyone with the link")
- Test copy, titled "Hereafter Bound Edition": https://claude.ai/artifact/6o7c2xJxLR76MtPdsrqn7R
- Repository: github.com/daisylillian/hereafter (public: nothing private in code, commits or PRs)
- Poetry companion (separate project): https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV

**Status:** Hereafter has been trialled with a class (an independent Year 11 cover lesson, mixed attainment, projected grades 4–8). It works well, and the next round is improvement, not a rebuild. It will move to the school website; until then the artifact link is its home. The department, the head of department and the senior team have received it well. The HoD has asked for *An Inspector Calls* and poetry editions.

Current live version: the last row of the README Versions table.

---

## Start here: where to look
One line per area; `grep -rn "text" src/` finds the rest. Later stages patch earlier functions, so check `src/stages/` and `src/features/` too.

| Area | File |
|---|---|
| Title page, quotation bank, quiz, Plan | `src/core/03-home-bank-quiz-plan.js` (title page patched in `stages/stage5.js`) |
| Timeline, Thread, Trace, Arcs, Prophecies | `src/core/02-thread-views.js`, `src/core/11-arcs-mine-events.js`, data in `src/content/01-03` |
| People and the character map | `src/core/04-people.js` |
| Play reader, glosses, selection, word hunt | `src/core/09-whole-play.js`; text in `src/content/05-play.js` |
| Explosions, Context (AO3), AO guide | `src/stages/stage2.js`, Context rebuilt in `stage4.js` |
| Scene illustrations and props | `src/stages/stage3.js` (`VIG`, `PROPS`) |
| Games, Classroom, secrets | `src/core/06-games-classroom.js`, `05-extracts-secrets.js`, `stages/stage3.js`, `stage8.js` |
| Extract practice | `src/core/05-extracts-secrets.js` |
| Organisers and flashcards | `src/core/10-organiser.js`, `07-search-display.js` |
| Step by step, Workshop, Resources | `stages/stage7.js`, `stage8.js`, `stage6.js` |
| Bindery (tab groups, Present mode) | `src/stages/stage9.js` |
| Act for what you select, Your trail | `stages/stage10.js`, `stage11.js` |
| Next step, content notes, scene index | `src/features/nextstep.js`, `contentnotes.js`, `sceneindex.js` |
| Test soon, Settings, First reading | `src/features/testsoon.js`, `prefs.js`, `firstread.js` |
| Saving, export, import, undo | `src/features/savedwork.js`, `undo.js`, `savedwork-version.js` |
| Search, Display, speech | `src/core/07-search-display.js` |
| Views, routing, start-up | `src/core/08-dialogs-control.js` (`setView`, `go`), `src/init.js` (`routeHash`) |
| Styles | `src/styles/` (one file per stage or feature, listed below) |

**CI.** `.github/workflows/check.yml` runs verify, the view checks, the journeys (three shards via `JOURNEY_SHARD=i/3`) and saved-work checks as parallel jobs; docs-only changes (`docs/`, top-level `.md`) run verify only. Locally, `npm run check` still runs everything in one go.

---

## Map of the pieces

The page is built from `src/` in the order of `src/manifest.txt`. A manifest line starting with `>` is literal text (the page's `<style>`, `<script>` and closing tags). The pieces are fragments of one IIFE, not modules: do not add `import` or `export`. Cuts fall at line boundaries, so some pieces hold both data and functions.

| Piece | What it holds |
|---|---|
| `src/markup/00-head.html` | Page title, font links |
| `src/styles/01-base.css` | Main stylesheet: folio layout, views, dialogues, responsive, title page, quiz, games |
| `src/styles/02-stage2.css` | Stage 2 styles |
| `src/styles/03-stage3.css` | Stage 3 styles: scene pictures, games, classroom |
| `src/markup/01-skip.html` | Rough-edge SVG filter, skip link |
| `src/styles/04-crest.css` | Crest and masthead lockup |
| `src/styles/05-stage4.css` | Stage 4 styles: Context |
| `src/styles/06-stage5.css` | Stage 5 styles: title page, sisters, saved quotations |
| `src/styles/07-stage6.css` | Stage 6 styles: Resources |
| `src/styles/08-stage7.css` | Stage 7 styles: Step by step |
| `src/styles/09-stage8.css` | Stage 8 styles: Workshop and puzzles |
| `src/styles/10-tabs.css` | Tab spacing; Arcs and quiz card widths |
| `src/styles/11-overlay.css` | Colour overlay, contrast, spacing |
| `src/styles/12-display-panel.css` | Display panel and small secret styles |
| `src/styles/13-bindery.css` | Stage 9 styles: the Bindery (`<style id="s9css">`) |
| `src/styles/14-savedwork.css` | Saved work styles (Phase 3) |
| `src/styles/15-pick.css` | Act for what you select styles |
| `src/styles/16-soon.css` | Test soon styles (Phase 5) |
| `src/styles/17-prefs.css` | Settings panel styles (Phase 5) |
| `src/styles/18-firstread.css` | First reading styles |
| `src/styles/19-trail.css` | Your trail styles |
| `src/styles/20-sceneindex.css` | Scene index pictures styles |
| `src/styles/22-nextstep.css` | Next step styles |
| `src/styles/23-contentnotes.css` | Content notes styles |
| `src/styles/24-transfer.css` | Styles for the "Now use it" transfer block under finished games |
| `src/styles/25-rivals.css` | Styles for the Rival readings block in the Read view |
| `src/styles/26-evidence.css` | Styles for the Weigh the evidence block under the Quotation bank |
| `src/styles/27-clinic.css` | Styles for the Interpretation clinic block under Weigh the evidence |
| `src/styles/28-revise.css` | Styles for the Draft, revise, compare block in Plan |
| `src/styles/30-wholeplay.css` | Styles for Extract and whole play, Closed-book precision and the Year 9 Way in |
| `src/styles/39-folio.css` | Styles for the running heads, the half-title, the Menu woodcuts and Stage it |
| `src/styles/21-legible.css` | Bigger labels and tap targets on phones (loads last) |
| `src/markup/02-header.html` | Masthead and tabs |
| `src/markup/03-views.html` | `<main>` and the view containers |
| `src/markup/04-dialogues.html` | Hidden overlays, ruler, Step by step pill, toast |
| `src/core/00-open.js` | IIFE opening, view cache |
| `src/content/01-timeline.js` | DATA: acts, chapters, the 24 timeline events (`ACTS`, `CH`, `EV`) |
| `src/content/02-trails.js` | Trails: characters, themes, motifs (`TR`) |
| `src/content/03-echoes-charts.js` | `ECHOES`, `EXPLODE`, `PROPH`, `CHARTS` |
| `src/content/04-more-data.js` | MORE DATA: act summaries, people, terms, quotation bank (`QB`), glyph data, and an empty `HOWTO` array that the stages fill |
| `src/core/01-glyphs-state.js` | Cut-paper glyphs, state helpers |
| `src/features/savedwork-version.js` | Saved-data version, migration hooks, `swFail`; joined after `core/01` |
| `src/core/02-thread-views.js` | Thread, Timeline, Trace, Arcs, Prophecies views; leaf helpers |
| `src/core/03-home-bank-quiz-plan.js` | Title page, quotation bank, quiz, Plan |
| `src/core/01-woodcuts.js` | More woodcut glyphs: people with no page, and the games (23 Dec 2026) |
| `src/core/04-people.js` | People: data, map, panel |
| `src/core/05-extracts-secrets.js` | Extract practice (`EXTRACTS`), the Porter's secrets |
| `src/core/06-games-classroom.js` | Games, Classroom, more secrets |
| `src/core/07-search-display.js` | Search, Display, speech, revision confidence, the 90-second tour, the sisters' question, flashcards, overlays, candlelight |
| `src/core/08-dialogs-control.js` | Dialogues, control (`setView`, `setHash`, `go`, `renderAll`) |
| `src/content/05-play.js` | `PLAY`: the full Arden text, 29 scenes (data only) |
| `src/content/06-scene-steps.js` | Next step data: one suggested tool, a why line, Understand, Think and Remember for each of the 29 scenes (`NS12`) |
| `src/content/07-content-notes.js` | Content notes: the five notes and their wording |
| `src/core/09-whole-play.js` | Reading view helpers, glosses, selection, listening, word hunt |
| `src/core/10-organiser.js` | Organisers: data (`KOQ`, `KO9`, `KO10`), decode tool, self-test |
| `src/core/11-arcs-mine-events.js` | Arcs charts, new games, My quotations, cold read, ruler, year group, events |
| `src/stages/stage2.js` | Stage 2: quote explosions (three parts), Context (AO3), AO guide, teaching layers |
| `src/stages/stage3.js` | Stage 3: scene pictures, props, games, teaching bank, teacher tools, hooks and familiars |
| `src/stages/stage4.js` | Stage 4: Context rebuilt |
| `src/stages/stage5.js` | Stage 5: title page, sisters, saved quotations |
| `src/stages/stage6.js` | Stage 6: Resources |
| `src/stages/stage7.js` | Stage 7: Step by step |
| `src/stages/stage8.js` | Stage 8: Workshop, Hidden fours, Guess who? |
| `src/stages/stage9.js` | Stage 9: the Bindery |
| `src/stages/stage10.js` | Stage 10: Act for what you select |
| `src/stages/stage11.js` | Stage 11: Read it in the play, and Your trail (`#tr11`) |
| `src/features/testsoon.js` | Test soon: the 15-minute Organiser session; joined before `init.js` |
| `src/features/prefs.js` | Settings panel: quick set-ups and proxies; joined after `testsoon.js` |
| `src/features/firstread.js` | First reading: reach, covers, helpers; joined after `prefs.js` |
| `src/features/sceneindex.js` | Scene index pictures: strip and panel, `rdThumbSVG`, `rdPicsRedraw` |
| `src/features/undo.js` | Undo after Remove in My quotations (`undoOffer`, in the toast); joined after `sceneindex.js`, before `savedwork.js` |
| `src/features/nextstep.js` | Next step: the block, `nsPick` and its fallbacks, Cover, Find and Save; joined after `sceneindex.js`, before `savedwork.js` |
| `src/features/contentnotes.js` | Content notes: the note above a scene's summary, and the Settings toggle (`lf9-cn`) |
| `src/features/transfer.js` | "Now use it" transfer task under finished games: `tr12End(mode)` reads each game's state, a MutationObserver on `#quiz-body` adds or removes the block; prompts in `TR12`; nothing saved |
| `src/features/rivals.js` | Rival readings at 1.2, 1.5, 3.1 and 5.5: data in `RR12` (question, two readings, four evidence lines tagged `a`/`b` with a note); wraps `renderRead` and inserts the block before `.ns12`; state per scene for this visit only (`rr12S`), nothing saved; `tools/check.mjs` checks each line is an exact quotation of its scene Collapsible since 22 Oct (live as version 84). |
| `src/features/evidence.js` | Weigh the evidence (Quotes, bank mode; live as version 80): Find evidence against (`EV12A`: claim, three lines with one tagged against, notes, a fairer claim) and Best evidence of three (`EV12B`: claim, three lines, suggested order `r`, reasons `w`); wraps `renderQuotes` and appends the block to `#quotes-body`; First reading offers only items whose scenes are reached; state for this visit only (`ev12S`), nothing saved; `tools/check.mjs` checks the quotations |
| `src/features/clinic.js` | Interpretation clinic (Quotes, bank mode, after `.ev12`; built 21 Oct; live as version 81, 21 Oct 2026): data in `CL12` (claim with the over-confident words in `[brackets]`, lines for `f` and against `a`, three repaired versions `o` with notes, the fairest `b`, the moves `m`); tap the words → evidence both ways → pick the fairest version → suggested repair, own version, Copy. Wraps `renderQuotes`; First reading offers only claims whose scenes are reached; state `cl12S()`, nothing saved; `tools/check.mjs` checks the lines |
| `src/features/scenework.js` | Three Read-view blocks inserted before `.ns12` (built 21 Oct): What the paraphrase loses (`PL12`, scene 1.3, tap the added words, fix it, compare), Persuasion in 1.7 (`PS12`: eight moves, where the resolve turns, what she never answers) and Scene hinges (`HG12`: 2.2, 2.3, 3.4, 4.1, 4.3, 5.1). Reuses `cl12Toks`; nothing saved; `tools/check.mjs` checks every line and quoted note. Styles `src/styles/29-scenework.css` (`.sk12-`) Collapsible since 22 Oct (live as version 84). |
| `src/features/wholeplay.js` | GCSE mode only (built 22 Oct). Extract and whole play (`XW12`, Read view at 3.4, before Next step): choose a detail, link an earlier or later moment as develops/contradicts (a reading), write one joined-up point, compare "two halves" with "joined up"; First reading hides moments in scenes not reached. Closed-book precision (`CB12`, Organiser, appended after the organiser outside the First reading cover): recall with the text hidden, bring it back, self-classify (exact / close / reference / not yet; `cb12Guess` offers a first guess), four ways to use the moment including an invented quotation to avoid; items keyed to `KOQ[10]` numbers, filtered by scene reached. Wraps `renderRead` and `renderKnow`; defines `wp12Redo` (also used by `wayin.js`); nothing saved. `tools/check.mjs` checks every line, quoted note and model, and that each invented quotation is not in the play |
| `src/features/remembered.js` | GCSE Know view, after Closed-book precision (built 15 Nov). Remembered line, new question (`RQ12`, keyed to `KOQ[10]` numbers): an unexpected question, the line as word buttons, pick the exact words, then a suggested selection with a labelled reading; First reading filters by scene reached; nothing saved. `tools/check.mjs` checks the words are exact and in order |
| `src/features/plantogether.js` | Plan view, after the Plan grid (built 15 Nov). Does the plan hold together? Reads `#plan-thesis` live, about three claim boxes (memory only, keyed by extract and focus, no `data-plan-note`), Move up/down, Join with the next, "Read it as an argument" (thesis and claims only) with rule-of-thumb checks, Copy. Wraps `renderPlanOut` after `revise.js` |
| `src/features/groupwork.js` | Built 15 Nov, three tasks. False friends (`FF12`, Read view, nine scenes: the line, a three-way first guess, the sense in context, the scene's own glossary entry), Set the question (`SQ12`, Read view, GCSE only, 1.7, 2.2, 3.4, 5.1: extract, own question with shape hints that are never marks, four self-checks, pick two of six moments up to that scene, one defensible choice) and Group card (`GR12`, Classroom mode "group", 3.4 and 1.7: staged reveal by button, arrows or R, four role cards, printable via `print-board print-gr`). `renderRead` and `renderCL` are wrapped. Nothing is stored. Own clicks `data-ff12`, `data-sq12`, `data-gr12`; `tools/check.mjs` checks every quotation, glossary key and the moment scenes. Styles: `src/styles/33-groupwork.css`. |
| `src/features/year.js` | Built 7 Dec 2026, Through the year. `yrTrim()` hangs a trim (`#yr`) from the foot of the masthead (`.bar`) on certain days: advent lights 1 Dec to 6 Jan (24 bulbs, one more lit each day to the 24th; today's bulb opens door n = the play's moment `EV[n-1]`, with ← and → through earlier doors; from the 25th the holly opens the Christmas card, or Hogmanay on 31 Dec and 1 Jan), bats 24–31 Oct, Guy Fawkes' lantern 2–6 Nov, heart and dagger 7–14 Feb, quill 23–26 Apr. Day cards (`YR12`) use `toast()`; First reading covers a card from an unread scene. Found days and doors are kept in `lf9-yr` (secrets, set). `porterList` is wrapped to add a Through the year list. Clicks are taken in a window capture listener (`data-yrt`, `data-yrdoor`, `data-yrread`; not `data-yr`, which is the Year 9 / GCSE switch). `tools/check.mjs` checks `YR12` quotations and quoted note words. Styles: `src/styles/34-year.css` (calm and reduced motion: still; hidden in print). Lit bulbs glow with a halo (`i::after`) and dim only to brightness .82; the trim hides while the menu or a panel is open (`.bar:has([aria-expanded="true"])`). Over Christmas (advent to 6 Jan) `yrTrim` sets `yr-xmas` on `<html>`: holly on the title-page plate (`.s9-plate::before`) and slow snow on the endpaper (`.s9-endpaper::after`, off under calm and reduced motion). To see another day, set the browser's date (Playwright `page.clock.setFixedTime`). |
| `src/features/wayin.js` | Year 9 mode only (built 22 Oct): Way in at 1.5 and 1.7, before Rival readings / scene work. Who wants what, right now? (`WI12`: character, desire, obstacle, each with its line) and Untangle a sentence (`UT12`: `{words|w}` who, `{words|v}` does, `{words|o}` to whom/what; plain order and everyday words). Wraps `renderRead`; nothing saved; `tools/check.mjs` checks the lines. Styles for both files: `src/styles/30-wholeplay.css` (reuses `.sk12-`) |
| `src/features/revise.js` | Draft, revise, compare (Plan, after `.plan-grid`; built 21 Oct; live as version 81, 21 Oct 2026): draft → one task from `RV12T` (picked by a pattern check of the draft: quotation, word-level zoom, hedge, link, else sharpen the opening; "A different task" cycles) → draft and revision side by side with a word diff (`rv12Diff`). Wraps `renderPlanOut`; state per question (`rv12S`, key `P.e:P.f`) for this visit only, nothing saved |
| `src/features/stageit.js` | Stage it: six moments to direct (Games, and a door in the Play) |
| `src/features/folio.js` | 1623 running heads, the exam's half-title, woodcuts in the Menu |
| `src/features/savedwork.js` | Saved work: export, import, merge, undo, dialogue, warning; joined before `init.js` |
| `src/init.js` | INIT: start-up, routing, the IIFE's closing `})();` |

**Tools.** `tools/build.mjs` (plain Node, no dependencies) reads `src/manifest.txt`, joins the pieces and writes `dist/hereafter.html`. Files are read and written as bytes. `npm run build`, `npm run verify` (fails unless `dist/` is the current build) and `npm run check` (build, then checks). `.gitattributes` forces LF line endings. `tools/check.mjs` now reads `dist/hereafter.html`.

**Pieces that still mix data and code (to refine later).** The cut kept every line in its original order, so several pieces hold data sets alongside the code that uses them. Sizes are approximate.

*Can be cut out now without moving anything.* Each block below is one unbroken run of data, so it can become its own file in `src/content/` just by cutting the piece in two and adding the new file to the manifest. The page doesn't change. To prove that, run `npm run build` and confirm `git diff dist/` is empty.
- `src/core/04-people.js`: `PEOPLE` (15 KB).
- `src/core/06-games-classroom.js`: `DEC`, `HEAD`, `INSULTS`, `BODIES` (8 KB, game data).
- `src/core/10-organiser.js`: `YR`, `KOQ`, `KOTAG`, `KOCH`, `KO9`, `KO10`, `KON` (15 KB, organiser content).
- `src/stages/stage2.js`: the explosions `XNEW` and `XADD`, context `CTX` and `CTXHOW`, and the AO guide `AOG` (141 KB). These run from the start of the file up to "STAGE 2 · teaching layers".
- `src/stages/stage3.js`: the game data from `EQV` to `TAUNTS`, and the teaching bank from `TQ` to `X3` (about 70 KB).
- `src/stages/stage4.js`: `CX4G` to `CX4PAIR` (8 KB). `src/stages/stage5.js`: `SIS5`, `PRO5` (5 KB). `src/stages/stage6.js`: `RS6` (10 KB).
- `src/stages/stage7.js`: from `S7SPINE` to `S7DIAG` (63 KB). `src/stages/stage8.js`: from `W8FOURS` to `W8VOC` (42 KB).

*Needs code moved, so wait for the Phase 4 safety net.* Here the data is interleaved with functions, or one structure mixes data with drawing code. Separating it changes the order of the page, so it has to be tested by behaviour, not by the identical check. This belongs to the "fold the stages together" work on the roadmap.
- `src/core/01-glyphs-state.js`: the glyph shapes `GL` (11 KB) sit among the glyph functions.
- `src/core/03-home-bank-quiz-plan.js` (`GEN`, `QZ`) and `src/core/09-whole-play.js` (`MOT`, `OLDW`): small data sets between functions.
- `src/stages/stage3.js`: the scene pictures `VIG` (29 KB) are data mixed with drawing helpers, and `PROPS` sits among the props functions.
- `src/stages/stage9.js`: the Bindery art `A9` (8 KB) is functions, not plain data.
- `src/content/04-more-data.js` holds several unrelated sets (act summaries, people, terms, `QB`, glyph data, and an empty `HOWTO` array that stages fill). These could be split into one file each by cutting alone.

**Changing the page.** Find the piece with `grep -rn "text" src/`, edit it, then run the quick checks in `CLAUDE.md` (workflow, step 3). Publishing is a separate step; see the roadmap.

---

## Earlier stages (3–6), in brief
- Stage 3 (`lf3-`): games, including The Equivocator, Double double, Diagnose the line, More or less?, Lay on Macduff and The Banquet. Diagnose the line asks for the effect of the exact words (`G3.dg.why`, `.eff`, memory only) before the note; the Banquet's timed levels have a No clock choice (`G3.bqOff`, memory only); Against the clock (`core/06`) offers "Ten questions, no clock" beside Start. Lay on, Macduff shuffles each question's options in `loQ` (21 Nov 2026; the answer had been B in 23 of 36), so no option or `why` in `LAYON` may refer to a position ("the first", "the third"). Hidden fours (`stage8.js`) lets a pupil defend a wrong four in a sentence (`W8.fo.last/def/why/alt`): accepted, listed, and the mistake given back; nothing saved. (Built 21 Oct; live as version 81, 21 Oct 2026.) Stage 3 CSS is at the end of the main `<style>`; Stage 4–8 CSS is at the end of the small crest `<style>` before `<a class="skip">`.
- Stage 4 (`lf4-`): Context (`CX4`).
- Stage 5 (`lf5-`): the quotation explosions. A window capture listener overrides an older document capture listener on `[data-mine-exp]`.
- Stage 6 (`lf6-`): Resources (`RS6`), from Daisy's Resources.md (2 Oct).
- The core: a 24-event timeline (`EV`), the full Arden text `PLAY` (29 scenes, 2,263 lines, 1,658 glosses), 41 booklet `EXTRACTS`, the Year 9 and Year 10 knowledge organisers (`KOQ`, `KO9`, `KO10`), Trace (`TR`), Arcs, People, Prophecies, Quotes (`QB`, 74 quotations), Quiz, Plan, Extract, Classroom, AO guide and Search (`SINDEX`).

## Code reference
- **Structure:** one IIFE, split across `src/` (see the map above). Few stage wraps remain: only `setView`, `setDepth` and `renderHome` are still wrapped (all in `src/stages/stage9.js`). What stages 2 to 8 do add is capture-phase click listeners that use `stopImmediatePropagation`. Stage files sit just before `src/init.js`. The view lists in `setView` and the INIT `routeHash` are hard-coded: add a view there, or wrap `setView` as Stage 9 does.
- **Routes:** `#e<id>` (timeline event), `#read-<1.1>` (play scene), `#people-<id>`, `#trace-<type>-<id>`, `#context-<sub>`, `#resources-<shelf>`, `#workshop…`, `#steps…`, and plain view names.
- **Click handling:** Stage 7's capture listener matches `[data-s7…]` with `closest()`, so never put a `data-s7…` attribute on `<html>` or any ancestor element (the root uses `data-sbs`/`data-sbstier`). Avoid the existing class names `.gap`, `.tab` and `.acard`, and the data attributes `data-step`, `data-go`, `data-reveal` and `data-model`.
- **Glyphs:** `.glyph .r` sets a CSS transform that overrides an SVG `transform` attribute, so wrap the red part in a transformed `<g>`.
- **Art:** the scene index pictures (`.rd-th-art`, `src/features/sceneindex.js`) are still copies of the `VIG` drawings and are deliberately not `.vig` / `.vig-svg` (the checks, `padProps` and the off-screen pause would count them). The scene vignettes are `.vig` / `.vig-svg`. An IntersectionObserver pauses animations that are off-screen (`vig-off`), and a ResizeObserver pads tap targets for hidden props (`padProps`).
- **Saved work:** per browser and per web address; it includes confidence ratings, weave drafts, saved quotations, quiz and puzzle results, Step by step notes and Find and fix drafts. Rules, export, import, merge, undo and the dialogue are in `src/features/savedwork.js`; styles in `src/styles/14-savedwork.css`; `npm run check:savedwork` tests them.
- **New storage key:** add it to `src/features/savedwork.js` (`SW_EXACT` for one key, `SW_SETTINGS` for a setting, `SW_PAT` for a pattern; add a shape to `SW_SHAPE` if the value is JSON), or it exports as group "other". Only `lf-` and `lf3-` to `lf9-` keys are exported (`swAllowed`). `lf-ver` and `lf-sw-…` are reserved and never exported.
- **Changing the shape of saved data:** raise `SW_VER` in `src/features/savedwork-version.js`, then add a step to both `swMigrate` (this device) and `swMigrateData` (an imported file). Newer files are refused. `lsSet` calls `swFail(e)` when a write fails.
- **`swOk` container types** include `"s"` (a raw string, not JSON), used for the Find and fix best score (`w8fxBest(id)` reads it).
- **`downloads` capability:** *Save to a file* needs the artifact to declare it. Publish with `capabilities: {downloads: true}` once; later redeploys leave `capabilities` out.
- **Settings keys:** `lf9-first` (First reading, "1"/"0"), `lf9-reach` (furthest scene reached; kind `ticks,hi`), `lf9-cn` (content notes, "1"/"0"). `lf-read` is the last scene opened (any route writes it); `lf-mine` holds saved quotations. `frAt()` gives the First reading position; `frEvOk` says whether a timeline moment is reached.
- **`lf10-trail`** is Your trail, in sessionStorage, not saved work (`tr11Load` rejects malformed data; a crumb's address must match its fields via `tr11H`). Code is in `src/stages/stage11.js`.
- **First reading covers (tools):** Organiser, Games and Workshop use one `frCover` each (Organiser key `know`; `frKnowOpen()` opens it before Test me / "I have a test soon" draw). Flashcards (`fcFr`), Explosions (`xfr`), Word hunt (`whFr`) and the secrets (`eggFr`, `porterList`) filter by `frTagOk`/`frSiOk`. Resources is unchanged.
- **Next step** (`src/features/nextstep.js`, data `NS12` in `src/content/06-scene-steps.js`): `nsPick` takes the scene's own choice, else its fallback, else no button. Year 9 never gets Extract practice; First reading swaps out explosions and Extract practice.
- **Content notes:** wording in `src/content/07-content-notes.js`, logic in `src/features/contentnotes.js`; off by default.
- **Undo** (`src/features/undo.js`): `undoOffer(msg, restore, back)` shows an Undo button (`data-ud12`) in `#s7toast`; only the last removal can be undone; memory only, no key.
- **Scene index** (`src/features/sceneindex.js`): function declarations only, state behind `rdPicsS()`; `sceneIndex()` wraps the strip and panel in `#rd-ix`, and `rdPicsRedraw` replaces only that. `rdThumbSVG` strips the hidden-prop button and the `#rough` filter, and its copies have no `.vig` class.
- **Act for what you select** (`src/stages/stage10.js`, `src/styles/15-pick.css`): `#rd-pick` toolbar (`role="toolbar"`, `button.small-btn[data-rdp]`).
- **Test soon** (`src/features/testsoon.js`): `KR.soon` and the `soon` mode are wired into `src/stages/stage2.js`; button `data-s9soon`.
- **Settings panel** (`src/features/prefs.js`): quick set-ups and proxies.
- **Search:** the visible Search control, results in context and the play place marker are in the Play and Search code; the toolbar height has hard-coded baselines (`BAR_BASE`) in journey J8.
- **Step by step** keys: `lf7-on`, `lf7-last`, `lf7-tier`, `lf7-aim`, `lf7-chk`; data `S7SPINE`, `S7Q`, `S7X` and others in `src/stages/stage7.js`.
- **Checks:** `npm run check` ends with the journeys (`tools/check-journeys.mjs`, J1 onwards, real clicks). `JOURNEY=J18 node tools/check-journeys.mjs` runs only journeys whose names start with J18; `node tools/check-journeys.mjs <page.html>` tests any built page. Some journeys fake the page clock (`clock: true`). In those, move time on with `clockTo(page, t)`, never two bare `page.clock.runFor` calls: in the pinned Playwright 1.56.1 the clock can be set back between them (put right in 1.57), which is why J18 failed now and then until 23 Dec 2026.
- **J9** (the place marker) measures the Next step block (`.ns12`) when there is one, else the footer.
- **`window.__x`:** insert it before `/* ================= INIT ================= */` in a copy of `dist/` to read state in tests (J8 reads `LINES` and `LBS`).
- **`npm run shots`** (`tools/shots.mjs`) renders all 29 illustrations still and mid-animation and compares with `dist/hereafter.html` at HEAD. Options: `--ref <rev>`, `--file <page.html>`, `--out <dir>`. Exit 1 lists changed scenes with before/after/diff images.
- **`tools/measure.mjs`** reports element sizes and sideways scroll at chosen widths, text size and Present: `node tools/measure.mjs --hash read-1.1 --sel .rd-sc --widths 1280,390,360`. Use it rather than a new script.
- **Phones:** tap targets are 44px minimum below 641px; the phone Menu has groups; Present must not scroll sideways at 360px.
- **CI:** `.github/workflows/check.yml` runs `verify`, `check` and `check:savedwork` on pushes to main and on pull requests.
- **Wording to keep:** "moments" are timeline events; "scenes" are play scenes.

## Known limits
- Line numbers between the booklet's printed anchors can be one out (2.2 has a duplicate 35). Step by step shows only line ranges on extracts.
- The printed organisers use a few non-Arden forms; the page uses Arden wording.
- Hecate (3.5) is flagged as probably Middleton's.
- Artifact pages block embedded players (YouTube), so the page links out to them instead.
- Step by step's "Print this page" depends on the browser allowing printing from the artifact frame.
- With 16 tabs the masthead wraps at about 1300px (the Bindery groups help).
- Saved work can now be exported and imported (Phase 3, live in version 56). Bad values already stored in a browser (not from a file) can still break views, because the page trusts what it reads from storage.
- **Before the move to the school website:** the school has confirmed the Arden edited text can be published, and the glosses are Daisy's own. The fonts do not need to work offline. Still to find out: how the school website will host the page (an uploaded file or an embed). (Daisy, 16 Oct 2026.)

## Ideas not built (from earlier rounds)
- "Mark my paragraph" / "Ask Claude" (needs the `sample` capability; signed-in viewers only).
- A class wall or leaderboard (needs `db`).
- Flashcards from My quotations with spaced repetition.
- More Grade 4/6/8 questions, more Find and fix essays, and a teacher-made Hidden fours.
- More Step by step extracts (4.3, 1.2), and bilingual glosses.
- An *An Inspector Calls* edition.


## Shared tools: the kit (2 Dec 2026)
`tools/build.mjs`, `tools/live-check.mjs`, `tools/from-artifact.py`, `tools/sync-kit.mjs`, the CI workflow, its Playwright setup and `.gitattributes` are kit files from `daisylillian/revision-kit` (each starts "Kit file"; the list and their hashes are in `kit.lock.json`). Change them in the kit, then run `npm run sync-kit` in every site with the kit cloned beside it; CI's `npm run kit-check` fails if one is edited here. `site.json` holds the site's links, storage prefix and quotation source. They read the site name from `package.json`. `npm run live-check -- <saved artifact>` says whether the live page is this build, an earlier commit (and lists what is merged but not live), or no recent build (`--save` writes `live-copy.html`). CI skips commits that change only `docs/` and Markdown files.

## Consistency set (2 Dec 2026)
Small changes so the three sites behave alike (audit: https://claude.ai/artifact/Kp1HRfvr5qMHHK8TxsJr6h). Here: Classroom has Board mode (`data-cl3="board"` sets `html[data-clfs="board"]`, the full-screen layout without asking the browser), then Full screen, Copy text and Print, as on Commonplace and Reckoning. A fixed `.board-exit` button and Escape leave it. Journey J21 checks the four controls at 1280 and 390 (56 journeys now). How to use was already the model the others now follow.

## Header and toolbar set (2 Dec 2026)
The three sites' headers now behave alike. Here: the Menu button (`#s9-mb`, stage9.js) takes over from the tabs at 1100px and under, as on Commonplace (Reckoning at 1179px, where its tabs stop fitting); on tablets (641–1100px) it sits at the right of the masthead, the tools stay in the strip and the menu's Tools group is hidden. The hint after Read at (`#depth-hint`) shows only while the whole tools strip fits on one row (`fitHint9`, run after setDepth, setView, clicks, resize and font load). Toolbar lettering stays in spaced capitals, which Commonplace and Reckoning now share (Daisy, 2 Dec 2026).
The Settings panel (`fitDisp`, 07-search-display.js) opens rightwards when its button sits near the left edge, which happens whenever the toolbar wraps.

## Through the year set (7 Dec 2026)
Seasonal touches on all three sites, each in its own look (Commonplace: crayon lights on the red margin; Reckoning: gaslight bulbs on the red thread). Here: `src/features/year.js` above. Unobtrusive by design: nothing appears on arrival, the trim hangs below the masthead and waits to be tapped.

## Cross-site set A (11 Dec 2026)
Names and wayfinding aligned with the sister sites: tabs and tools strip on one row on a laptop (`src/styles/35-proportions.css`); Step by step on the title page's Start here card (not the phone copy, which must fit the first screen); Menu groups Learn the play, Practise, The exam, Teach; How to use opens with "Choose your year and how much to show". Version 92. Shared vocabulary from now on: **My notebook** (kept lines and notes), **Save or move my work** (the saving dialog), **How much to show** and **year** together as How to use's first step.

## Advent lights on phones (12 Dec 2026)
On phones (640px and under) the side ornaments hide and the page drops a little lower when the advent lights hang, so the bulbs clear the cover (12 Dec 2026).

## Set C part 2: shared tools (12 Dec 2026)
Quotation cards: Explode, Read it in the play, Open the moment, Keep, Copy (Keep before Copy, as on the sister sites). Games: each group shows its line under the label, and `GBLURB` now holds a line for every game, shown for the chosen game under the groups (`.gg-now`).

## Set D: Classroom and teacher notes (12 Dec 2026)
Classroom board names match the sister sites: A line (was Quotation on the board), Explode a line (was Quote explosion), Timer (was Task timer). New Hinge question board (`src/features/hinge.js`, after groupwork.js in the manifest): one `mcqF` question, big, keeping to We have read up to and the filters; answer covered until shown.

## Tap areas (16 Dec 2026)
Today's advent light has a 32px tap area on phones (the bulb does not move).

## Phone and motion check (16 Dec 2026)
- `tools/check-a11y.mjs` (kit 1.1.0, `npm run check:a11y`, its own CI job) walks the page at 390px from the title page and the routes in `site.json` `a11y.routes`, opens every fold, and fails on a control with no name, a control under 24 × 24px that is not inline in text, a console error, or anything still animating with reduced motion on. Deliberate exceptions live in `site.json` `a11y.small`, each with its reason.
- Fixes it asked for: every `summary` at least 24px tall, AO chips (`.aochip`) and Step by step AO tags (`.s7ao`) 24px tall, the Resources Watch link (`.rs6-yt`) on a 24px line (in `src/styles/35-proportions.css`).

## Craft pass (22 Dec 2026)
- **Night and day** (Arcs, last tab): the light in all 29 scenes as one long woodcut, a dagger where somebody is killed. Data `LIGHT` (`[scene, n|e|m|d|u, line, note]`) and `LIGHT_KILL` in `src/content/08-light.js`; drawing and page in `src/features/daylight.js` (`renderLight()`); styles in `src/styles/36-daylight.css`. `u` means the text does not say: do not guess the light for those scenes. The chosen scene is in `S.light` only, so nothing new is saved.
- `check.mjs` checks every `LIGHT` line against `PLAY`; journey J22 clicks through it at both widths.

## Quality pass (22 Dec 2026)
Improving what was there, no new tools.
- **Always in reach** (`src/features/reach.js`, `src/styles/38-reach.css`). Where the tabs fold into the Menu (1100 px and narrower, or a very short window), a fixed strip `#reach` appears once the header has scrolled away: Menu with the page's name, Search, Top. Menu goes to the top and opens the real menu; closed with the button or Escape, it returns to the same place. Wider, the brand row scrolls away and the tabs and tools stay: `headPin()` measures the row and `--bar-pin` lifts `.bar`; `cx4BarH()` and `--barh` are now the height that stays in view (46 where the strip shows). Hereafter keeps its own `#totop` on wide screens. No storage.
- **Your trail on a phone** is one line: the last two places, with the rest behind “+N earlier”.
- **Next step on every main page** (`src/features/pagenext.js`, `PNX`): two places to go, never one whose tab is put away. The Play keeps its own after each scene.
- **Arcs line charts**: `chartGap()` shades between the two lines (red where the second is higher, hatched where the first is) and rings the crossings; each line is named at its start (`lab` in `CHARTS` moves a name), and each act has a woodcut sign (`CHART_ACT`). Styles in `src/styles/37-arcs.css`.
- **Phones**: the scene buttons on Play and People sit seven to a row.
- Journey J23 covers the strip, the pinned tabs and the Next step.

## Improving what exists (23 Dec 2026)
Every page of the four sites looked at again on a laptop and a phone, light and dark, and the weak parts redone. No new tools and nothing new saved. The 29 scene illustrations are untouched.
- **Woodcuts** (`src/core/01-woodcuts.js`): thirteen more glyphs in `GL`, cut like the rest: a wren for Lady Macduff, Fleance fleeing, a smile with a dagger in it for Donalbain, and ten for the games. Every person on the map and every game now has one (`MAP.art`, `GGLYPH`).
- **The people map** (`src/core/04-people.js`): positions, name sides and a layout for narrow screens in `MAP` (`nodes`, `ph`); a small dagger on each violent link points at the person harmed.
- **Games** (`src/stages/stage3.js`): a woodcut beside each game in the list and over the game being played; choosing one brings it to the top of the window, and on a phone the list folds away behind “Choose another game”. **Who said it?** shows the speaker’s woodcut beside each name (`faceG(name)`, with `FACEX` for people who have no page, in `src/core/03-home-bank-quiz-plan.js`).
- **Step by step** opens on a stair of five steps up to Duncan’s door (`s7stair()` in `src/stages/stage7.js`); a step turns gilt when its three ticks are kept, and the bare footprints go up it once.
- **Quotation cards** keep their four buttons on one row; filters are one row each on a phone; **Plan** gives My argument the full width; **Prophecies** laid out again.
- **Exploding a line**: the quotation stays in view while a pupil writes in the five boxes (`src/features/pinquote.js` sets `--pin-h`).
- **Headings** say what the page is for (“Games to learn the play.”, “The characters, and how they are linked.”).
- No coloured stripes down the left edge of a box anywhere: a box is ruled all round.

## More its own, and new tools (24 Dec 2026)
- **Running heads** (`src/features/folio.js`, `FH23`): one line in 1623 spelling over every main page, with a page number (the First Folio prints *Macbeth* on pages 131 to 151). The plain heading underneath still says what the page is for; change the joke, never the heading.
- **The exam's half-title** (`ht23()` in the same file): at the top of the AO guide, GCSE only. The question set out like an old title page, beside four steps that open Extract, Plan, Workshop and Quotes. The minutes are labelled advice.
- **Menu**: a woodcut beside each page (`MG23`), added in `menuCur9`.
- **Stage it** (`src/features/stageit.js`): a game mode (`QZ.mode==="stage"`, Big picture group) and a door to it in the Play before Next step at 1.3, 2.1, 2.2, 3.4, 5.1 and 5.9. Data in `SG12`: six moments, three stagings each with what we see (`d`), what it could suggest (`r`, a reading), its line (`l`, exact, checked) and what it gives up (`c`); `f` moves the candlelight. The pictures are `SG12A`, built from `sg12Fig` (one cloaked figure with options) and the `GL` glyphs, in fixed print colours so that they look the same in the dark. Light: `SG12L`. Nothing is saved; `SG12S` lasts for the visit. Styles for all of this: `src/styles/39-folio.css`. Journey J24.

## Christmas round (from 25 Dec 2026)
The list, what is next and where the new pieces are: `docs/CHRISTMAS-LIST.md`.
- **Shorter pages.** `beats.js`, `extractsteps.js`, `onejob.js` and `folds.js` each wrap a render function and rearrange what it drew; none saves anything. In Step by step, scroll to a section with `s7scrollTo` (it opens the job first), never `scrollIntoView`. A new tool added to the foot of the AO guide, Quotes, Organiser or Plan needs a line in `FD.L`.
- **Labels.** Use `--f-lab` (small capitals, no `text-transform`) for labels and `--f-num` for numbers. `--f-mono` is only for keys and typed text. The toolbar keeps its spaced capitals.
- **Checks.** `check.mjs` reads `BEATS`. In journeys, `openJob(page, sel)` opens the Step by step job holding `sel`. Journeys run as if it were daytime, because the after-dark secret would otherwise appear at night.
- **Desktop scale.** From 1101px the base is 15px (`44-scale.css`); smaller labels never drop under 12.5px (`max(12.5px, …rem)`); the page is `clamp(1320px, 84vw, 1520px)`. Daisy's window is about 1520 by 650, so look at that size as well as 1280 and 390. A page heading (`.arc-top > div:first-child > h2`) has its introduction beside it.
- **Brief candles.** `bcFor(day)` gives the scene for a day; 29 days use all 29 scenes. **Who knows what?** marks each person with y, n or g (may guess).
- **Creatures** (`BEASTS`): each has `lines` as [scene, words]; `check.mjs` checks them against `PLAY`. The woodcuts are functions, because `GL` gets some of its glyphs from stage 3, which loads later.
- **Print shop**: `psDraw(canvas, scale)` draws the poster; screen, print and PNG all use it. It repaints when the web fonts arrive.
- **Class quiz**: the three pictures are the code. `KQ` turns them into a scene limit and a seed, so every device builds the same questions with nothing sent. Changing the order of the 32 pictures or of the question makers changes every code.
- **Teach a scene** (`TEACH`): `shPrint(html)` prints one sheet through a block that only shows on paper.
- **Woodcuts for motifs and quotations.** `PLATES[motif][i]` is `[draw, caption]` for step i; `PLATEQ` holds the extra ones for bank quotations, and `qPlate(text)` finds the right one for any bank line (`j31` fails if one is missing). In a drawing, `.n` is a shape inside a night plate (with its `.nb` background) and `.np` a paper-coloured shape on an ordinary plate; `.r` has a CSS transform, so place red shapes through a `<g transform>`. Small ones use the filter `#rough`, large ones `#rough-l`.
- **Mark an answer and A whole essay** (`ESSAY`, `MARKME`): `[[words|AO|note]]` marks a phrase in the essay. `check.mjs` checks every quotation in them against the play. The level words and mark bands are AQA's; the paragraphs and their marking are ours.
- **Classroom** (`board.js`): the tools stand in groups by purpose (`CLG`). `STARTERS` has one five-minute task for each of the 29 scenes. `burnCandle(f)` draws the candle that burns down as the time goes. `GAPALT` gives each gapped quotation three wrong words that would fit the line: add a line there with every new gap.
- **Arcs** (`arcsmore.js`): `DEATHS` says how each death reaches us (on stage, offstage, told); `SAIDAGAIN` holds ten words that pass between characters.
- **Make a claim** (`CLAIMS`): the first of the three `ask` questions is always the one to argue; the page mixes the order. The fourth stop of the dial always goes too far, and its line is the one that breaks it.
- **False witness** (`witness.js`, `WITNESS` in `25-witness.js`): six minor characters tell a scene each. A line with a third part is invented, and that part says what is wrong. Every line, true or invented, carries the quotation that settles it. Stretch isn’t told how many are invented.
- **In the playhouse** (`playhouse.js`): the act headings (Latin, as the First Folio numbers them), the hatched margins of night scenes (from `LIGHT`) and `TCH`, the eight scene pictures that answer to a touch. The groups that move are the `tc-` classes in `VIG` (stage3.js); a redrawn picture must keep them.
- **Five more secrets** (`secretsmore.js`): castle, hurly, aroynt, seas, oath (`oath` is awarded from `witness.js`). Typed secrets also work from the Search box, so a phone can find them; `#egg` moves into the open Search dialog so that it shows in front.
- **Resources, Paragraph builder, Step by step** (25 Dec): `rs6Shelf()` draws the resources as a bookshelf; the builder is a ruled page; `s7stair(at)` stands beside each step's heading. On a phone Trace's threads wait behind one button (`pkOpen`, `folds.js`).
- **Readers** (Context, `#context-readers`; `readers.js`, `READERS` in `26-readers.js`): four arguments between seven real readers, 1765 to 1904. Their words were checked against printed editions; the check script can only check the lines from the play, so check any new one by hand. Each reader has three lines and exactly two of them help.
- **Within earshot** (`earshot.js`, `EARSHOT` in `27-earshot.js`): who on the stage hears a line, then what it is called. The people are drawn after the Lewis chessmen (`ERMAN`, `ERDEV` for shields); the speaker is a red piece.
- **Word help** (`wordhelp.js`, `PLAINW` in `28-plain.js`): a dotted line under the first use of a hard word in our own sentences, and a plain meaning when pressed. Up to twelve on a page at Story, eight at Study, none at Stretch or while presenting. A MutationObserver on `main` marks new text about a sixth of a second after a redraw. `WHNOT` lists where it never goes (quotations, buttons, headings, games); put `data-wh-no` on anything else to keep it out.
- **The inky edge** (26 Dec, Daisy: some pictures looked too clean): roughness is set in the picture’s own units, so a picture drawn small came out smooth. `#rough` is for pictures near full size, `#rough-l` for plates drawn large, `#rough-s` for a 200 to 240-wide picture shown under about 150px (one rule at the end of `52-plates.css`). A new picture needs one of them. Only the charts (Arcs, the thread, the story shape) stay clean, so that their labels and lines read. `mpHair` is hair on end, not a crown; the horses in the bestiary, 2.4 and 3.1 have proper heads.
- **The drum** (`drum.js`, `DRUM` in `29-drum.js`): six lines cut into syllables. A strong syllable is a tall block, so a line becomes a battlement; the first check gives a count, the second marks them. The sound is two oscillator shapes made on the spot. The check script joins the syllables and compares them with `PLAY`.
- **Printing** (`62-print.css`, `49-teach.css`): every sheet was printed to PDF and looked at. In print all animation is off, because anything part-way through (the paragraph being built, the ladder) printed blank. Step 4 went from 30 pages to 17, the cover lesson fits one side for every scene, and the scene at a glance is two sides on purpose: notes on the front, writing on the back (`.sh-ov`).
- **At Hell Gate** (`GATE`): the riddles are this guide's and the page says so; each caller needs a line for letting them in and one for sending them away.
- **Margin notes** (`MARGIN`): three methods for each scene as [words, method, note]; the words must sit in one line of the scene. They float beside the line from 1240px and fold under it below that. A glossed phrase of more than one word is a `span role="button"`, because a button can’t wrap; `margin.js` gives it Enter and Space.
- **Five questions** (`LADDER`): twelve scenes, five questions each as [question, hint, one good answer], always in the order of `LADNAMES`. **Cover lesson** (`cover.js`) is built from `LADDER`, `STARTERS`, `BEATS` and `NS12`, so a new `LADDER` scene becomes a cover lesson by itself. Its clock runs from the time of day, so it keeps going on another page.
- **In journeys**, `readTools(page)` opens the Play’s folded reading tools on a phone.
- **Scene pictures** (`stage3.js`): the 29 pictures were cut again with a graver. `vCut(c,d,w)` draws lines that show paper through black, or ink on paper; `vFig`, `vWitch`, `vGround`, `vCastle`, `vTree` and `vCloud` add their own, and `vFloor`, `vBeams` and `vShield` are new. The small copies in Choose by picture hide `.vg-cut`.
- **Birnam Wood** (`birnam.js`, not to be confused with `wood.js`, the title page’s wood): counts the pages and scenes opened in this visit, 12 to the castle, and saves nothing.
- **Keyboard** (`keepfocus.js`, early in the manifest because it must hear the key before the older handlers stop it): after a key press the focus returns to the same control when its part of the page has been drawn again.
- **Print** (`paper.js`, `62-print.css`): Ctrl+P on any page prints light, without the controls. The sheets keep their own rules.
- **Choose eight** (`eight.js`, `EIGHTQ` in `24-eight.js`): Quotes, sixth tool. Twelve topics, each with the bank keys that help; a topic is covered by two lines from different acts. The choice is kept for the visit only; Save uses My quotations as it is.
- **Days** (`year.js`): `YR_SOLO` holds the small hanging picture for a day that isn't Christmas. Each day shows on every page, by the date on the pupil's device.
- **Test-link pieces**: a manifest line starting `#test ` is left out of the live build and put in by `node tools/test-build.mjs out.html`. The journey and saved-work checks take a page path, so check that page too.
