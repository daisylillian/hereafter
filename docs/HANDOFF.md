# Hereafter: hand-off (current to version 74, 19 Oct 2026; 74 is live (19 Oct, after Daisy's go-ahead), and 73, 72 and 71 were live before it)

This one document replaces the separate hand-offs (v17 of 3 Oct, Stage 9 "the Bindery" of 11 Oct, and the repository note of 15 Oct). Newest changes come first; the reference sections follow.

**Links**
- Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti (version 55; "Anyone with the link")
- Test copy, titled "Hereafter Bound Edition": https://claude.ai/artifact/6o7c2xJxLR76MtPdsrqn7R (version 13; it predates the 15 Oct fixes)
- Repository: github.com/daisylillian/hereafter (private)
- Poetry companion (separate project): https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV

**Status:** Hereafter has been trialled with a class (an independent Year 11 cover lesson, mixed attainment, projected grades 4–8). It works well, and the next round is improvement, not a rebuild. It will move to the school website; until then the artifact link is its home. The department, the head of department and the senior team have received it well. The HoD has asked for *An Inspector Calls* and poetry editions.

---

## 21 Oct 2026: First reading for the title-page games (Phase 5; live as version 78, 21 Oct 2026, a combined build with PRs #45 and #46)

- **Helpers (`src/features/firstread.js`).** `frTagOk(sc)` (a giveaway-scene tag passes once that scene is reached; no tag, or a tag that is not a scene id, always passes), `frSisOk(p)`, `frCqOpt(o)`, `frCqRes(R)`, `frEggOk(e,found)`.
- **Ask the weïrd sisters (stage5.js, plus pushes in stage6.js).** A `PRO5` entry may carry a giveaway scene at index 3 (index 2 stays the GCSE-only `"g"`). `frSisOk` checks that tag, then the destination: `go:` by `frEvOk`, `readsc:` by the reach, `explode:` by `frItemOk`, `ctx:` by `frCtxOk`; `trace:`, `person:`, `tour`, `rand`, `view:arcs`, `view:prophecies`, `view:know` and `view:extract` are unsafe while `frMore()`. Games, word hunts and Resources count as safe. If a sister has nothing safe, her card says "Thou hast not read so far as I can see…" with Read on (`SIS.i` is -1); turning First reading off clears it. The tally is unchanged.
- **Which character art thou (stage5.js).** An option may be `[text, key, scene, safeText]`; a `CQRES` result may carry an 8th field (giveaway scene) and a 9th (replacement fields by index, e.g. `{1:"raven",5:"…"}`). Tagged: Lady Macbeth 5.1 (Beware line, candle glyph), Macduff 4.3 (quotation now 2.3), Malcolm 4.3 (quotation now 1.4), Banquo 3.3 (Beware line). Scoring and `lf5-cq` are unchanged. The "Know thyself" secret quotes 1.4 instead of 2.2 until 2.2 is read. `tools/check.mjs` now checks the quiz quotations and mottos.
- **The Porter's list.** An `EGGS` entry may carry a scene (4th field); an unfound riddle for a scene not reached says "Not read yet". Tags are spread over `05-extracts-secrets.js`, stage3.js, stage5.js and `07-search-display.js`.
- **Still not covered:** the secret pop-ups themselves, and the tools (Organiser, Games, Workshop, Resources, Explosions, Flashcards, Word hunt).
- **Checks.** J14 section 5c: 88 sister draws at 1.1 with no spoiler, the quiz's safe options and Macduff result, the Porter's list rows, a found secret still shown, and the originals back at the last scene (54 of 54 journeys).

## 21 Oct 2026: First reading on the title page and the Context tab (Phase 5; version 77, published live 21 Oct 2026 after Daisy's go-ahead)

- **Title page.** While `frMore()`: the lede stops at 1.3 ("Read on to see where that word leads. This is a map of the whole journey.") instead of quoting 5.5; Who's who goes through `frPersonae()` (src/features/firstread.js). A `PERSONAE` entry may carry a 4th field (the scene that gives it away) and a 5th (the safe line shown until then; `null` leaves the part out, as for Banquo's Ghost before 3.4). Tagged: Macbeth 2.4, Duncan 2.2, Malcolm 1.4, Donalbain 2.3, Fleance 3.3, Macduff 5.9, Lady Macduff and Their son 4.2, Siward 3.6, Young Siward 5.7, the Apparitions 4.1, Captain/Old Man 2.4, Doctor/Gentlewoman 5.1, the Murderers 4.2. A tag that is not a scene id is ignored. The parts count uses the same list. The Context cards' scene links use `frEvTitle`. The line of the day (`dlLine`, stage5.js) picks only from scenes reached. The Freytag pyramid in Five acts (stage9.js) is covered ("frey").
- **Context tab (stage4.js).** `cx4Fr(c,html)`: a card citing a moment not reached (`frCtxOk`) keeps its header and one-line summary, and the rest (facts to Copy/Listen) sits behind "This card looks across the whole play." `cx4Fr9` covers the whole How to use it and Practise panels (keys `ctxm`, `ctxp`). Card search matches only the title, kind, date and summary of a covered card. The Timeline panel is not covered.
- **Still not covered:** on the title page, Ask the weïrd sisters, Which character art thou and the Porter's list riddles; the Organiser, Games, Workshop, Resources, Explosions, Flashcards and Word hunt; `ctxNote` in timeline leaves; Teachers page context. A covered Context card prints with its cover buttons.
- **Checks.** J14 checks the lede, Who's who, the title-page Context links and a Context card cover (54 of 54 journeys).

## 19 Oct 2026: Next step at the end of each scene, and optional content notes (Phase 5; version 74, live 19 Oct after Daisy's go-ahead)
Two features, built as two commits, `49d6b3a` (next step) and `ebc2c1e` (content notes), with a review fix in `6cd36e4`. Not published to the live link; live waits for Daisy's go-ahead. One new saved-work key, `lf9-cn`. Nothing else is stored.
- **Next step (`src/content/06-scene-steps.js`, `src/features/nextstep.js`, `src/styles/22-nextstep.css`).** At the end of each scene in the Play reader, between the last line and the Previous / Next scene bar, a **Next step** block suggests one tool for that scene (Explode, Extract practice, a timeline moment, Trace, a motif highlight or Prophecies), with a line on why. Its button reuses the existing handlers (`data-explode`, `data-sgo`, `data-openev`, `data-motgo`, `data-view-go`), so there is no new navigation code. A closed fold-out holds **Understand** (a question, then "Show one answer"), **Think** (an open question, with a fixed line that there is no single right answer) and **Remember** (one quotation, with Cover it, Find it in the scene and Save to my quotations). The red Next scene button stays the one primary action; the block is a plain `.btn`.
- **Choosing the suggestion (`nsPick`).** The scene's own choice is used if it is available, else its fallback, else no button. Year 9 never gets Extract practice (that tab is hidden there). First reading swaps out explosions and Extract practice, because explosions cite later scenes and Extract practice is not covered; a timeline moment is offered only once `frEvOk` says it is reached.
- **Year 9 and the organisers.** Remember uses the GCSE organiser's line, except for 1.4, 2.1 and 2.2, where Year 9 sees the KS3 organiser's line (`r9`). The **On your organiser** tag is computed (`nsOnKO`), not stored. `applyYear` is wrapped so the block redraws on a class change.
- **Place marker.** `rdWhere()` switches off at the top of the block (`.ns12`), not at the Previous / Next bar, so the strip does not sit over the suggestions.
- **Content notes (`src/content/07-content-notes.js`, `src/features/contentnotes.js`, `src/styles/23-contentnotes.css`).** Off by default. Settings > How much help > **Content notes** turns them on. The setting is stored as `lf9-cn` ("1" or "0"), in `SW_SETTINGS` and `SW_NAMES` in `src/features/savedwork.js`. It must be `lf9-`, because `swAllowed` exports only `lf-` and `lf3-` to `lf9-`. When on, a note sits straight after the scene title, above the summary, in 1.2, 3.3, 4.2, 4.3 and 5.9, with Read on, Skip to the next scene and (First reading only) What happens, in brief. The wording names the kind of content only: no names, scene numbers or outcomes. 1.7 and 5.8 have no note on purpose.
- **Known limit.** A pupil who lands mid-scene (through search, Find or a saved quotation) does not pass the note. That fits "shown only when asked for". No per-scene link is offered: a link on some scenes would itself hint that something hard happens there.
- **Checks.** `tools/check.mjs` checks every Remember quotation and its speaker against `PLAY`, that each quoted phrase occurs by that scene, and the content-note wording rules. Journeys J19 and J20 are in `tools/check-journeys.mjs`. `npm run check:savedwork` has section 11d for `lf9-cn`. Journeys are now 54 of 54.

## 21 Oct 2026: 44px scene grids on phones (Phase 5; version 76, published live 21 Oct 2026 after Daisy's go-ahead)
CSS only, in the phone block (`max-width:640px`) of `src/styles/21-legible.css`. Laptop sizes are unchanged. Nothing is stored; no new keys.
- **Play reader scene numbers** (`.rd-sc`, the grid above the text) are 44×44 on phones (34px before). The act rows already wrap, and the reading-amount bar (`.rd-sc i`) scales with the button.
- **People > On stage** cells (`.pres-act .cell`) are 44×44 on phones (30px before), with labels at .72rem; each act's row now wraps, so later cells start under the act numeral.
- **New tool: `tools/measure.mjs`.** Reports the size of matching elements and whether the page scrolls sideways, at chosen widths, text size and Present, with an optional screenshot. Example: `node tools/measure.mjs --hash read-1.1 --sel .rd-sc --widths 1280,390,360`. Use it rather than writing a new measuring script.
- **Measured:** 44px at 390px and 360px, also at Text size XL with Present at 360px; no sideways scroll. Screenshots: `/mnt/project-files/screenshots/scene-grid-tap-sizes/`.
- **Still left as they are:** `.node > span` inside the 30×40 `.node`, `.w8fopick` (34px, Workshop), the art and the ribbon.

## 19 Oct 2026: No sideways scroll at 360px on phones, bigger tap targets (Phase 5; version 75, published live 20 Oct 2026 after Daisy's go-ahead)
Phone fixes in `src/styles/21-legible.css`, checked at 360px and 320px at the largest text sizes (Text size XL and Present). Nothing is stored; no new keys.
- **No sideways scroll at the largest sizes.** The masthead motto, the title-page catalogue heading and stat, People names (sized to their box), reader tools and selects (they wrap), the Context grid, quotation-page headings, the Word hunt table, the Organiser top bar (it wraps at large sizes), the colophon and the `.s7two` grids, and the phone spine label.
- **Present reading text on phones** is `min(1.5rem,6.2vw)`, so it shrinks only where needed.
- **Tap targets on phones.** Your trail buttons are 44px. Context dots have a 44×44 tap area; the visible 16px dot is drawn by `::before`, and the dots sit in two rows of six, spaced wider. In high contrast the dots have a 3px focus ring. Act labels have a taller tap area.
- **Left as they are:** `.node > span` inside the 30×40 `.node`, the `.rd-sc` (34px) and `.pres-act .cell` (30px) grids, the art and the ribbon.
- **Checks.** `npm run check` passed (quotations fine, 29 of 29 scenes, 22 animating, journeys 54 of 54). `npm run shots`: 0 of 29 scenes changed. Overflow measured none at 360px and 320px at Text size XL and Present. Screenshots: `/mnt/project-files/screenshots/phone-overflow-tap-targets/`.

## 19 Oct 2026: Phone Menu groups, Present without sideways scroll, bigger tap targets (Phase 5; version 73, live 19 Oct after Daisy's go-ahead)
Three phone fixes, all at phone width (below 641px, or 390px for the scroll), from the outside review and from checking every view at 390px. Nothing is stored; no new keys.
- **Phone Menu groups.** The group headings in the Menu (The play, Revise, Write, Teach, Tools) are buttons (`.s9-mh`, ids `s9-mh-<i>` and `s9-mh-t`, with `aria-expanded` and `aria-controls`) that fold their lists (`.s9-ml`, ids `s9-ml-*`, `hidden`). `grp9()` in `src/stages/stage9.js` opens or closes one group. `menuOpen9(true)` opens the group holding the current page, or The play if none; several groups can be open at once. The open menu is about 543px tall at 390px wide, down from about 1001px. The chevron is CSS only, with no transition.
- **Present with no sideways scroll on phones.** The hidden owl bubble `.owl5-b` is now `display:none` unless it has the `.shriek` class (`src/styles/06-stage5.css`); `owlEgg` (`src/stages/stage5.js`) removes `shriek` after 1.9 s. `#plan-e` has `max-width:100%`, and `.plan-controls label` has `min-width:0` (`src/styles/01-base.css`). The page is 0px wider than the screen at 390px on every view.
- **Bigger labels and tap targets on phones.** New `src/styles/21-legible.css`, last in the swcss block of `src/manifest.txt`. On phones the mono labels are at least .72rem, main controls at least 44px high, small buttons, `button.chip` and `button.tag` 40px, and `#clear-trace` 44×44. At all widths: a 24px minimum for `.lrow .links button`, `#clear-trace` and `.linkish`, and a .64rem floor for labels under 10px.
- **Journeys.** Journey J8's phone toolbar limit rose from 215 to 230px on purpose, because the toolbar buttons are now 40px (`tools/check-journeys.mjs`, line 390). J11 uses a new helper, `openGroup`, in `nav()` and `year()`, with new checks for the folding groups.
- **Not changed (see the ROADMAP follow-up).** Version 75 fixed the sideways scroll and the tap targets listed in its entry above, `.act-lab` included. Still not changed: `.node > span` (inside the 30×40 `.node`), the `.rd-sc` (34px) and `.pres-act .cell` (30px) grids, the ribbon and the art.

## 19 Oct 2026: Undo after removing a quotation (live as version 72 on 19 Oct 2026 after Daisy's go-ahead; test link version 34; downloads permission unchanged)
Remove in My quotations is the only destructive delete in the site (no `confirm()`, no draft Clear buttons, no plan reordering). It now offers **Undo** in the toast for 8 seconds.
- **Piece.** `src/features/undo.js`, joined after `sceneindex.js` and before `savedwork.js`, so after `stage7.js` (where `s7toast` is defined) and before `init.js`. `UD12` is memory only (no storage key). `undoOffer(msg, restore, back)` shows `<p class="mono">My quotations</p>`, the message and an `Undo` button (`data-ud12`) in `#s7toast`, and replaces any earlier offer (only the last removal can be undone). Focus goes to Undo only when Remove was pressed from the keyboard (`ev.detail===0`); after a mouse or tap it goes to the list item (`back()`), so the toast does not hold on. One delegated click listener on `[data-ud12]`; Escape dismisses it only when focus is inside the toast. After Undo the toast shows its result for a moment ("Put back in My quotations." and the other messages); focus goes to `back()`, then to the My quotations tab, then to the view heading, never to the body. Removing a quotation again from the bank (`sv5Toggle`) calls `undoCancel()`, so an old Undo cannot bring it back.
- **`s7toast(html, o)`** (`src/stages/stage7.js`) takes an optional `{ms, hold}`: `ms` is the time shown (default 6.5 s); with `hold` the timer waits while the pointer is over the toast or keyboard focus (`:focus-visible`) is inside it (the pattern of stage 3's `arm()`), so a mouse or tap user is never held. `undo.js` wraps `s7toast` so any other toast cancels a pending undo.
- **Remove.** `mineRemove(i)` in `src/core/11-arcs-mine-events.js`. If `setMine` fails, the toast says "Couldn’t remove it: this browser didn’t keep the change." and the list stays as it was. Otherwise it redraws, calls `sv5Count()` (the tab count was stale before) and offers Undo. Undo reads `getMine()` afresh: the same `mineKey` already there gives "It’s already back in My quotations."; a full list gives "Couldn’t put it back: My quotations is full."; a refused write gives "Couldn’t put it back: this browser didn’t keep it."; otherwise it is put back at its old place, the list and the bank's pressed Save buttons are redrawn, and focus goes to the restored item (`tabindex="-1"`). Focus never drops to the body.
- **One quotation identity.** `mineKey(o)` in `src/core/09-whole-play.js` (the words plus the scene, or the scene taken from the reference when there is none) is now used by `mineSave`, by Undo and by the saved-work merge (`swMineJoin`, was words plus reference). On an empty device `swPlan` now also writes the de-duplicated list.
- **CSS.** `src/styles/14-savedwork.css`: focus ring on the toast's small buttons, and 44px minimum height below 641px.
- **Checks.** Journey J18 (1280px and 390px) in `tools/check-journeys.mjs`; `JOURNEY=J18 node tools/check-journeys.mjs` runs only the journeys whose names start with it. J18 runs with a faked page clock (`clock: true` in the run options: `page.clock.runFor`, `pauseAt`, `resume`), so the 8 s timing is exact on a slow runner. `npm run check:savedwork` has new cases for the same words and scene with a different reference. Journeys were 45 of 45 then; they are now 54 of 54 (see the next-step entry above).

## 19 Oct 2026: Moments and scenes (wording only)
The rule: the **Timeline** (its thread, leaf pages, tour, confidence marks, search results of kind Moment, and any button that opens `data-openev`) is made of 24 **moments**; the **Play** tab (and anything that opens `data-rsc`, `data-rscid` or `readsc`) is made of 29 **scenes**. Scene references such as "1.3" and "Act 1 · Scene 3" stay, because a moment is located in a scene. The thread dots, the live-region announcement and the tour now read "Moment 11 of 24 (2.3): title". Buttons that open a moment say "Open the moment"; the Organiser's button that opens a play scene says "Read the scene →". Not changed: Test soon, the witches' rhymes, the search hint "For a scene, type its number", Play's own previous/next scene and Plan's "from any scene". Beyond the first plan, the People page's quotation-card button (`data-openev`) also reads "Open the moment". Journeys J14 and J15 were updated for the new strings.
- **Review follow-up (version 71).** The buttons that open a moment on a timeline page now say "Open the moment" everywhere, not only the earlier ones: the quiz feedback (`src/core/03-home-bank-quiz-plan.js`), the three game cards (`src/core/06-games-classroom.js`) and Equivocation (`src/stages/stage3.js`), as well as the People page's quotation card. Nothing else changed in the wording.

## 19 Oct 2026: Scene index pictures (Phase 5, V06; version 71, live 19 Oct after Daisy's go-ahead)
A **Choose by picture** button at the end of the numbered scene index on the Play tab opens a panel of small, still copies of the 29 scene pictures, one row per act, with the scene number under each. Tapping one opens that scene, closes the panel and puts focus on the scene title. The numbered buttons are unchanged. Nothing is stored (the panel closes on every pick), so there is no new storage key.
- **Pieces.** `src/features/sceneindex.js` (before `savedwork.js`; function declarations only, with state behind `rdPicsS()`, because `renderRead` calls them), `src/styles/20-sceneindex.css`, and two exact edits in `sceneIndex()` (`src/core/09-whole-play.js`): the strip and the panel are wrapped in `<div id="rd-ix">`, and `rdPicsRedraw` replaces only that.
- **Lazy and cached.** Closed, the panel is an empty hidden `<div id="rd-pics">`. Each copy is built once per visit from `VIG[id].d()` and kept as a string.
- **Why the copies are not the real pictures.** `rdThumbSVG` strips the hidden-prop button (`<g class="vg-prop" …>`; otherwise the stage 3 capture handlers would act on 29 extra props), has no `.vig` or `.vig-svg` (so `padProps`, the off-screen pause, `tools/check.mjs` and `tools/shots.mjs` ignore them), drops the `#rough` filter, and uses `.rd-th-art *{animation:none!important}` in every mode. The crop is `viewBox="90 0 300 150"`.
- **Click order.** Thumbnails use `data-rpic`, not `data-rsc`: the main Play click handler (`11-arcs-mine-events.js`) is a capture listener registered first and would take `data-rsc` clicks. Do not change this.
- **First reading.** A scene not reached shows a blank hatched leaf, its number and the name "3.4 · Not read yet"; its picture is never drawn. The current scene always shows its picture.
- **Accessibility.** Each button has `aria-label` and `title` "1.3 · title"; the SVG is `aria-hidden`; acts are labelled groups; the toggle has `aria-expanded` and `aria-controls`; Escape closes the panel and returns focus to the toggle. The Escape listener sits on `window` in the capture phase, so one Escape closes one layer: with a line selected and the picture panel open, it closes the panel first. Highlight shows a 4px bar (`--h`) under each picture. Hidden in print.
- **Checks.** Journey J17 (1280px, 360x640, reduced motion and Calm, First reading). Journeys were 43 of 43 then; see the 19 Oct entry above for Undo (45 of 45 then; 54 of 54 now). `npm run shots` should show no changed scenes, as the panel is closed by default.
- **Checks.** Journey J17 (1280px, 360x640, reduced motion and Calm, First reading). Journeys are now 43 of 43. `npm run shots` should show no changed scenes, as the panel is closed by default.

## 19 Oct 2026: Read it in the play and Your trail (Phase 5; version 70, live 19 Oct)
Two commits, `0e7059b` and `f361310`. Published to the test link, then live on 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged). No new saved-work keys. One new session key, `lf10-trail`, which is not saved work.
1. **Read it in the play (`src/stages/stage11.js`).** Each quotation bank card has a **Read it in the play** button (`button[data-qip]`, between Explode and Open scene). It opens the Play tab at the line the quotation starts in, flashed and focused like a search result. My quotations' existing "Read it in the play" uses the same resolver. `qipFind(text, sis, sp)` tries `qLine` first, then a whole-word match of the opening words in those scenes, else the top of the first scene; `qipGo` opens it through `sGo("read:si:ri")`, or says "Couldn’t find that line in the play." when no scene is known. Search results already did this, so they are unchanged. A selection toolbar outside the reader was judged unnecessary: a button per card does the job.
2. **Your trail (`#tr11`).** A row under the toolbar at the top of `<main>`, after `#sw-warn` (`tr11Nav`, `tr11Render`, styles in `src/styles/19-trail.css`). It lists up to six places visited in this tab, newest on the right. Labels come from `tr11Lab`: Play 1.4, Timeline 1.3–1.4, thread names, people, tool names, never scene or event titles. Tapping a crumb goes back at the same scroll position through `tr11Go`, which calls `back9go`, the ribbon's return. Revisiting moves the marker; a new place goes at the end, and the oldest drops off past six. The next or previous scene, a neighbouring event or another tool on the same page updates the current crumb in place (`sameStop11`). Clear empties the trail.
   - **Recording.** A `setView` wrapper and a rAF-debounced MutationObserver on `#main` call `tr11Soon()` (which runs `tr11Sync`). The observer ignores changes inside `#tr11`. The scroll position of the current place is saved on scroll, debounced by 500 ms.
   - **Hidden** on the Title page (`home`), Step by step (`steps`), in Present and in print, and with fewer than two places. In Year 9 it hides crumbs for hidden tabs. In First reading it hides crumbs for scenes or events beyond the reach (`frSiOk`, `frEvOk`), except the current one.
   - **Phones (640px and below, `TR11MQ`).** The last three crumbs and a "+N earlier" button (`data-tr11-more`). A scroll back up to the Menu does not overwrite the saved place (the check against `#s9-mb`).
   - **Storage.** `lf10-trail` in sessionStorage, shaped `{c:[crumbs], i:index}`. `tr11Load` rejects anything malformed, and a crumb's address must match its own fields (`tr11H`). It is per tab and is not in the saved-work rules; a comment in `src/features/savedwork.js` says so.
3. **Retrace your steps.** A How to use entry in the Start here group (`HOWTO`, placed after "Find anything" in `HT5`).
4. **Ribbon (`src/stages/stage9.js`).** `back9` now calls a new `back9go(m)` with the ribbon's address (`m.h`, `m.y`). The trail uses the same function, so both go back in the same way. The ribbon's behaviour is unchanged.
5. **Checks.** J15 (Read it in the play) and J16 (Your trail), each at 1280px and 390px, in `tools/check-journeys.mjs`. Journeys were 39 of 39 then; see the 19 Oct entry above for the current count.
6. **Map.** `src/stages/stage11.js` (after `stage10.js`, before `init.js`) and `src/styles/19-trail.css`. The Phase 5 items "Open in play outside the reader" and "Research trail" are ticked in `docs/ROADMAP.md`.

## 19 Oct 2026: saving and Find and fix fixes (version 69; live, published 19 Oct)
The outside review's five items plus the check-tooling item, as eight commits (`c536330` to `44318a5`). Published live on 19 Oct 2026 after Daisy's go-ahead. No new storage keys; one new field `o` inside the reserved `lf-sw-return` value.
1. **Check tooling (`tools/check.mjs`).** The quotation bank is now really checked (it was read as an object, so its 74 quotations were skipped); the scene comes from the event, and ranges such as 1.3–1.4 are allowed. A tagged scene that is not in the play fails; a bank item with no text or no event fails; a view that does not open by its own address fails (timeline is `#e<id>`); fewer than 22 animating scenes fails.
2. **Imported Find and fix score (`savedwork.js`, `stage8.js`).** `swOk` has a new container type `"s"` (the raw string, not JSON); `frac` is `["s", …]` and accepts only `score/total` with the score no more than the total. The page reads a saved best through `w8fxBest(id)` (same test; anything else counts as no best) and shows it through `esc()`. An unused variable in `w8fxInner` was dropped. check:savedwork has a section for markup in a score.
3. **Find and fix score.** `w8fxScore(F,S)` is mistakes found less fine sentences flagged, never below 0, stored as `n/m` (so `swMerge`'s `frac` still keeps the higher). Feedback says how the score was worked out when a fine sentence was flagged. Show all the mistakes gives no score line, and only flags with a kind chosen count. Bests saved before this fix (possibly guessed full scores) are kept.
4. **Saving quotations.** `lsSet` now returns true or false (whether the browser kept the value). The reader's bar, the selection toolbar and the quotation bank all save through one `mineSave` (the same words from the same scene are kept once) and report through `mineSaid`: Saved, Already saved, Couldn’t save, or Not saved: list full, with a note when a save fails. The bank's small button uses short refusal labels.
5. **My quotations cap.** `MINE_MAX` is 200. A full list refuses a new save instead of dropping the oldest, with a note and Export a copy. From 180 a save and the My quotations page say how full it is. In the import, `swMineJoin` keeps this device's entries when the join would pass 200, and `P.over` counts how many did not fit; the preview and the message after the reload (the `o` field in `lf-sw-return`) report it, and on an empty device only 200 are written. A full-list preview says Nothing will be added; the over count ignores a device's own surplus.
6. **Ribbon.** `back9` (`stage9.js`) opens the ribbon's address (routing directly when it is the same or empty), then scrolls once the routed view is shown and the page has stayed still and tall enough, checking each frame for up to 3 s. It stops on the pupil's own scroll, pointerdown, key press or a change of view, and removes its listeners. A ribbon laid from an empty address gets its view's own address. Toast buttons gained a hover.
7. **J8 search helper.** `openSearch` refocuses the box and moves the caret 30 ms later, which could race Playwright's fill (the "weird" / "weïrd" flake). The helper waits for focus, lets the timer settle, clears, fills and confirms the value before reading results.
**Known follow-up:** the import still treats two saves as the same only when words and line reference match, unlike the page (words and scene); see `docs/ROADMAP.md`.

## 18 Oct 2026: Reading preferences panel and First reading (Phase 5; live as version 68, 19 Oct)
Two commits, in this order. Published live 19 Oct as version 68.
1. **Settings / Reading preferences.** The toolbar button that said Display now says **Settings** (title "Reading preferences: class, Read at, help and display"); `#t-display` and `#display-panel` keep their ids. The panel has groups, top to bottom: **Quick set-ups** (`button.small-btn[data-rp9=first|gcse|plain|board]`), **Who's reading** (`data-yr`), **How hard: Read at** (`data-depth`, no ids), **How much help** (Recall), **How it looks** (the old rows and toggles, plus Present), **Your work**. Code: `src/features/prefs.js` (joined after `testsoon.js`), `src/styles/17-prefs.css`. Year and Read at are duplicated buttons that `applyYear` and `setDepth` already keep in step. Present and Recall are proxies (`data-rp9t`) that call the real buttons' `onclick` handlers directly (a `.click()` on `#t-present` would reach the core "click outside closes the panel" rule, because that button sits outside the panel); `rp9Sync()` copies their pressed state when the panel opens or a proxy is used. A preset sets only what it names and stores nothing of its own: First time through = Year 9, Read at Story, First reading on; Revising for GCSE = GCSE, Read at Study, First reading off; Plain and steady = Clear reading, Calmer motion, spacing Wide; On the board = Present, Calmer motion. A sticky **Done** button (`data-rp9-close`) closes the panel, because on phones the sheet now covers the toolbar; Escape from inside the panel also closes it and returns focus to Settings. In Step by step the first four groups are hidden (`:root[data-sbs] .disp-panel .rp9-g`). At 1345 to 1399px the toolbar gaps are 11px so the longer word keeps the bar one row (J8's height check).
2. **First reading (no spoilers).** `src/features/firstread.js` (after `prefs.js`) and `src/styles/18-firstread.css`. Keys: `lf9-first` ("1"/"0", a setting; not written at start-up) and `lf9-reach` (the furthest scene reached, e.g. "2.2"; saved-work kind `ticks,hi`, so an import keeps the further scene). `frAt()` is `SCI[lf9-reach]`, else `SCI[lf-read]`, else 0. Opening the scene straight after the reach moves it on (`frRead` in `renderRead`); a bigger jump shows a bar (Count 4.1 as read / Keep 2.3); the reach never goes back except through the "I have read up to" select in the panel. An event counts as reached only when its **last** scene is. Core builders call the helpers (`frOn`, `frEvOk`, `frSiOk`, `frCover`, `frJumpBar`, …, all function declarations; state behind `fr9S()`): Play (next button, scene index tooltips, folded summary, "On the timeline" links), Timeline (thread nodes and act names via `frThread()`, act head and cards, covered leaf with Read on / Show it anyway, Therefore, catchword, Later, Going deeper, echoes), Title page (dots, Revise next, Five acts), Quotation bank (filter and "N more… Show them"), Trace (`traceItem()` returns the steps reached; thesis covered; "so far"), Prophecies (neutral row, Did and Happened covered, equivocation footer), Arcs (whole body covered), People (links citing a later scene left out; the person page covered), Search (results past the reach dropped, "N more… Show them"). Covers are hidden content, never blurred; "Show it anyway" lasts for the visit only. Covers that need the whole play (Arcs, person pages, Going deeper, the Trace summary) apply only while something is unread (`frMore()`). **Deferred (the panel note says so):** Organiser, Games, Workshop, Context, Resources, Step by step, Quotes explosions, word hunt and flashcards, secrets, the masthead strapline, the title page's "Continue reading" and cast list, and Arcs drawn up to the reach.
3. **Checks.** J13 (Settings panel) and J14 (First reading) in `tools/check-journeys.mjs`; J11 now closes the phone sheet with Done. `tools/check-savedwork.mjs` section 11c covers the two keys. Copy audit of `EV` for later-scene content: only `arc` cites later scenes (16 events), and "Later" is replaced while the play is unfinished; insights that say "later" are replaced by a neutral line while the play is unfinished (`02-thread-views.js`), and the People link "Takes the crown that should be his" counts as the last scene (`frCited`). Review fixes: focus after a timeline jump goes to the leaf cover only if it is a direct child; `frRead` moves the reach only when the open scene changes; toggling First reading clears Show it anyway and Keep. Not yet covered: the title page (lede, Who's who, Context cards).
## 18 Oct 2026: exam check and small fixes (in `src/`, not yet published)
## 18 Oct 2026: exam check and small fixes (published live as version 67, 18 Oct, after Daisy's yes)
**Exam check** against `Reference/` (mark scheme, AOs, past questions, explosion method, both organisers): consistent apart from three small drifts, now fixed. `S7SHAPE`, the Exam page heading and its checklist (`src/stages/stage7.js`) now say Plan 8 min and Check 5 min, as the organiser's 8/37/5; `LENSAO` (`src/stages/stage2.js`) gives Meaning and Feeling AO1 and AO2; the Step by step starters for Feeling and Writer's aims (`S7LENS`) no longer say "the audience feel" or "Shakespeare wants to show".
**Fonts.** `src/markup/00-head.html`: the Google Fonts `<link id="hf-fonts">` is `media="print"` and the script after it sets `all` on load (or at once if `l.sheet` exists). Failed request: the page stays in the fallback fonts.
**320px.** The title page's `.s9-binding` single column is now `minmax(0,1fr)` and `.s9-spine`, `.s9-endpaper` have `min-width:0` (`src/styles/13-bindery.css`), which removed the 9px scroll (and the 2px on People). The Extract picker `#x-sel` is capped at `min(320px,calc(100vw - 32px))` (`src/styles/01-base.css`). Every view now has zero sideways scroll at 300, 320 and 340px.
**Still open:** Present mode scrolls sideways at 390px (see the Phase 5 follow-up).

---

## 18 Oct 2026: phone menu and "I have a test soon" (Phase 5; published live as version 65, 18 Oct, after Daisy's yes)
Nothing here is published to the live link. Two changes, both in `src/`.
**Phone menu.** Below 641px the masthead tabs (which were one faded, swipeable row) fold into a single **Menu** button (`.s9-mb`, `#s9-mb`, in `src/markup/02-header.html`) that shows the current page's name. It opens an in-page list (`nav.s9-menu`, `#s9-menu`) with a Title page button, the four groups (The play, Revise, Write, Teach) and a Tools group (Year 9 / GCSE, Present, Recall, How to use). From version 73 each group heading is a button that folds its list open or shut (`grp9()`; see the 19 Oct 2026 entry above). `menu9()` in `src/stages/stage9.js` builds the panel once from the real tabs, so the two cannot drift apart; `menuCur9()` marks the current page (`aria-current`), hides tabs that are hidden, and syncs the pressed state of the tools and the class switch; `menuOpen9()` opens or closes it (`aria-expanded`), and when it opens it opens the group holding the current page. The tool buttons call the real toolbar buttons' `click()`. The menu closes on Escape (unless a dialog is open), on a click outside it, on choosing a page, and on any view change (`setView` is wrapped). Focus returns to the Menu button. The strapline, depth hint, year box and the three tools are hidden on phones to shorten the bar. Two columns between 360px and 640px. Hidden in print and in Step by step (`:root[data-sbs]`). Styles are in `src/styles/13-bindery.css`. `tabs9()` (scroll the tab row to the chosen tab) is removed because the row no longer scrolls.
**Test soon.** A fifth mode in the Organiser hub ("Test soon: 15 minutes, weakest scenes first"), plus a Start here button (`data-s9soon`). Code in `src/features/testsoon.js` (new, joined before `init.js`), styles in `src/styles/16-soon.css` (new), class `.s9-soon` and `.s9-soon-*`; `KR.soon` and the `soon` mode are wired into `src/stages/stage2.js`. Three steps: (1) Do Now, about 4 minutes: five questions from `TQ`, one for each of the weakest scenes, answers revealed together, then the pupil marks how well they knew the scene; (2) Cover and recall, about 8 minutes: three organiser quotations (`KOQ`), covered until tapped, with the organiser marks, Memorise it and Read it in the play; (3) Next step, about 3 minutes: the weakest marked scene to reopen (or a Blurt if none is Not yet or Shaky), and one line for next time. Ranking (`soonRank`): scenes are sorted weakest first by their timeline mark (`lf-conf`: Not yet, Shaky, unmarked, Confident), then by the lowest organiser mark (`lf-kc-9`, `lf-kc-10`) on quotations from that scene; ties are random. State lives in `KR.soon` only and is rebuilt if the class changes. **New storage key `lf9-soon`** (the pupil's one line, 140 characters, this browser only), added to the saved-work rules in `src/features/savedwork.js` (category "notes") and its names list; `tools/check-savedwork.mjs` covers it.
**Checks.** `tools/check-journeys.mjs`: **J11** (phone menu) and **J12** (Test soon); see the journeys line in the Testing section. The quick-start buttons on the phone mini list are narrower (`flex:1 1 28%`) to fit three across.
**Known, not fixed:** the phone menu is about 1000px tall; Present mode scrolls 11px sideways at phone width (see ROADMAP Phase 5 follow-ups).

---

## 18 Oct 2026: selection actions in the play reader (Phase 5, in `src/`, not yet published)
Three separate commits, in this order. No new storage keys; `lf-mine` is the existing saved-quotations key.
1. **Focused and jumped-to lines stay clear of the toolbar.** `.rd-text .rl` and `.rd-text .gw` have a `scroll-margin-top` of `--barh` + 44px (30px strip + 14px gap), in `src/styles/01-base.css`. The margin alone does not move a line that is already partly in view, so `src/core/11-arcs-mine-events.js` also has a capture-phase `focusin` nudge: only when focus arrives within 150ms of a Tab or Shift+Tab press, it scrolls the line (or word) to just under the strip (or above `#rd-bar` when that is open). Search-result and link jumps use `scrollIntoView({block:"start"})` in `renderRead` instead of the fixed `-160` scroll; the Listen scroll tests against `--barh` + 44.
2. **Copy with reference.** `refCopy(t,sp,sc)` (`src/core/09-whole-play.js`) gives ‘text’ (Speaker, 1.4): speaker and scene, no line numbers, as the bank cards do. The selection bar's Copy button is now "Copy with reference" and uses it; so does "Copy them all" on My quotations (`src/stages/stage5.js`, scene taken from the first two parts of the stored ref). The bar's own label, Save and Explode keep line numbers; stage 3 `boardText` and stage 7 `s7copy` are unchanged.
3. **Act for what you select (`#rd-pick`).** `src/stages/stage10.js` (after stage 9) and `src/styles/15-pick.css`. Selecting words inside `#rd-text` (mouse drag, double-click, long-press, Shift+arrows) shows a small toolbar (`role="toolbar"`, `button.small-btn[data-rdp]`) with: Gloss (one button per glossed word in the selection, at most two; none when glosses are off), Copy with reference, Save to my quotations (`{t,sp,ref:scene,sc}` in `lf-mine`, exact duplicates skipped), and Find (one word of 3+ letters: opens the Word hunt for that word across the play, as the search "hunt" route does).
   - `rdpSnap()` takes the snapshot used by every button: for each `.rl` the range touches (not Learn-lines hidden rows), the range is clipped to the row's `.rt`, `.rn` and ruby `rt` are dropped, `<br>` and row boundaries become " / ", and the result is checked (folded) against the row text in `PLAY`; if it is not a substring the whole rows' text is used, so a saved or copied quotation always matches the Arden text. Limits: 2+ characters, at most six lines, anchor and focus both inside `#rd-text`, read view only.
   - Position: `position:absolute` at z-index 75 (above `#rd-bar` 70, below `#gpop` 80). Fine pointer: above the selection, else below; touch (`pointer:coarse`): below, 28px under the last line. Never higher than `.bar` bottom + 38px (clear of the place marker), never lower than the viewport foot (less the whole-line bar when open). If the selection is scrolled out of view it is hidden by `visibility` and comes back on scroll.
   - Events: `selectionchange` (debounced 200ms), immediate check on pointer up and on keyup with Shift; not shown while the pointer is still down. Hidden when the selection collapses or leaves the text, on Escape (that selection then stays dismissed), on `renderRead` and `setView` (wrapped). Pointer and mouse down on the toolbar call `preventDefault` so the selection survives. No copy or context-menu handler, so normal copying still works.
   - Keyboard: Tab from a line or word moves to the toolbar; arrows, Home and End move between its buttons (roving tabindex; the handlers sit on `window` capture so the reader's own ArrowLeft/ArrowRight scene change does not run); Shift+Tab or Escape returns to the line where the selection starts, selection kept. After a Shift-key selection, the live region says "Options for the selected words: press Tab". Lines are not editable, so selecting text by keyboard needs caret browsing (F7); the main keyboard route stays whole-line selection (Enter or Space on a line opens `#rd-bar`), where a new **Gloss** button (when the chosen lines have glossed words; each press shows the next one) sits next to Copy.
   - Core change to existing behaviour: the row click handler (`src/core/11-arcs-mine-events.js`) no longer toggles whole-line selection when the click ends a drag over text in `#rd-text`, or is the second click of a double-click (the first click's toggle is put back, `selUndo`). A plain click still selects the line.
   - Known: in Chromium a mouse drag cannot start on a glossed word that wraps across two lines (button text); it can start anywhere else, and end on any word. `.rd-text .gw{user-select:text}` fixes single-line words. Open in play and Note are not in this version (ROADMAP).
   - Journeys: **J10** (`tools/check-journeys.mjs`, at 1280px, 390px, and 1280px with reduced motion and Calm) covers the toolbar's position, Copy, Save (and no duplicate), Gloss, Find, drag and double-click not selecting whole lines, a plain click still selecting one, collapse, Escape, the keyboard route and the whole-line Copy with reference. **J9** now also checks a line reached by Shift+Tab, by Tab under the whole-line bar, and by a search jump (top at or below `--barh` + 30). Journeys: 20 of 20 (491 checks). `npm run check`, `check:savedwork` pass; `npm run shots` (also against 7836f3a): 29 compared, 0 changed. Checked by hand in Chromium at 1280px, 390px (mouse and touch) and with reduced motion.
   - **Review fixes** (same day): Learn lines: `rdpSnap` returns null (no toolbar) when the selection touches a hidden row (`cue-hide`), glossed words in hidden rows are skipped, and the `.gw` user-select rule is scoped to `.rl:not(.cue-hide)`. `rdpWiden` moves the range out to whole words (letters and apostrophes) before the snapshot, so a drag from inside "Stars" to inside "hide" gives "Stars, hide" (still folded and checked against `PLAY`). Tab (without Shift) from a toolbar button returns focus to the start line, like Shift+Tab, so focus never leaves the reader. Save's duplicate check is `m.t===sn.text&&m.sc===sn.sc` (a whole-line save stores a line ref such as 1.4.50, the toolbar the scene). The per-item Copy on My quotations uses `refCopy` with title-case speaker and scene, as Copy them all does. J10 now covers all of these (512 checks).
   - Test note: the mouse tests run with a fine pointer even at 390px, so the toolbar is placed above the selection there; the touch rule (below) is not exercised by a journey.

---

## 18 Oct 2026: Daisy's visual references (docs only, nothing published)
Daisy's mood board is saved as `docs/brief/07-visual-references.pdf`, with a written description and the conventions it suggests in `docs/brief/07-VISUAL-REFERENCES.md`. CLAUDE.md gains rule 2a (new art: ink black, one blood red, cream, flat silhouettes or woodcut, one motif per image, existing colour tokens; the images are other people's work, so steer by them, never copy or embed them). ROADMAP gains R01 to R08 (illustrated line card, one emblem per motif, a Folio-style catalogue, tipped-in plates, Birnam Wood and Dunsinane vignettes, a "Seeing Macbeth" gallery, a collage cover task, and a written art style note). The page and `src/` are unchanged.

## 18 Oct 2026: place marker in the play reader (Phase 5; published live as version 63, 18 Oct)
A slim strip (`.rd-where`, `aria-hidden`, no layout height) sits inside `.rd-page` just before `#rd-text` and sticks under the toolbar (`top = --barh`). Once the scene's text has scrolled under the toolbar it shows `Act I · Scene 3 · title · SPEAKER` (title dropped at 640px and under; no line numbers). It stays off while the heading and vignette are in view, and switches off again when the Previous/Next scene buttons reach it (only on short windows).
- `rdWhere()` (`src/core/09-whole-play.js`) works out on/off and the speaker: the last `#rd-text .rs` at or above the strip's bottom, found by binary search; the label is the Arden speaker text before any `<em>`. It writes the DOM only when the scene, speaker or state changes, and never reads line text, so Learn lines mode leaks nothing. `renderRead` calls it through `requestAnimationFrame`.
- Listeners (`src/core/11-arcs-mine-events.js`): one passive rAF-throttled scroll listener, plus resize and a `ResizeObserver` on `.bar`, so a toolbar that wraps updates the strip without a scroll. The gloss popover now also closes when its word goes under the strip.
- `renderRead` now calls `syncBarH()` for `--barh`, so it is 0 on phones where the toolbar is static (it used to be the toolbar's height there).
- CSS beside `.rd-tools` in `src/styles/01-base.css`; hidden in print; Calm and reduced motion remove the fade.
- Journey J9 (1280px, 390px, and 1280px with Calm and reduced motion): off at the top, on with the right act, scene and speaker, sits exactly under the toolbar (or at the top on phones), clear of the vignette, still right in Learn lines, Scene 4 after Next scene, hidden in print. Journeys: 17 of 17. `npm run shots`: 29 compared, 0 changed.
- Test fix: the J8 search helper could be satisfied by the previous search's results (an occasional "weird" failure); it now clears the old result markers first.
- Known: a line focused by keyboard or jumped to can sit under the toolbar and strip (fixed on 18 Oct, see above).

## 18 Oct 2026: visible Search control and search results in context (Phase 5, in `src/`, not yet published)
`#t-search` (`src/markup/02-header.html`) is now a pill that looks like a search box (`.srch-pill`, `src/styles/01-base.css`): magnifier and "Search" from 641px, plus the italic hint "a word, line or scene" and a `/` key cap from 1200px to 1344px only (the key cap is hidden on touch screens, `(hover:none)`). On phones it keeps its old plain footprint, so the first screen is unchanged; it stays hidden in Step by step (the `data-sbs` rule). It carries `aria-haspopup="dialog"` and `aria-keyshortcuts="/"`.
- **Type-through:** with the Search button focused, one printable character (not space, `/` or `?`, which keep their own shortcuts, and not with Ctrl, Alt or Meta) opens search with that character in the box: `openSearch(q)` in `src/core/07-search-display.js`, keydown branch in `src/core/08-dialogs-control.js`.
- **Toolbar height:** the bar is exactly as tall as origin/main at every width (fonts blocked, 900px high: 196.6 px from 1360px up, 237 px from 1355px down to 1280px, 279.5 px at 1200px to 981px, 368 px at 390px). The hint and key cap show only from 1200px to 1344px, and the magnifier is left out from 1345px to 1399px (where its 21px alone would make the bar a row taller). These thresholds were measured with the fonts blocked; with the web fonts loaded they could sit a few pixels off, so re-measure if the toolbar changes.
- Journey J8 (`tools/check-journeys.mjs`, run at 1280px and 390px) covers the control and the results below; `window.__x` now also holds `LINES` and `LBS`. The toolbar-height checks hard-code the baselines (`BAR_BASE`, measured on origin/main as above, ±2 px); the 1280px run also resizes the window to 1440, 1400, 1380, 1366, 1360, 1355, 1345, 1280, 1200, 1100 and 981px.

**Search results in context** (`src/core/07-search-display.js`, styles beside `.srch-it` in `src/styles/01-base.css`):
- A **Line** result (`button.srch-it.srch-line`) shows the line itself (query words marked), then `Speaker · Act 2, Scene 2 (2.2)` (`spk(L)`: the label with brackets dropped, title case), the line before and the line after (`.srch-ctx`, clamped to two lines; the hit is never clamped), taken from `LBS[si][j±1]`, so they stay inside the scene and are always `L.p` straight from `PLAY`. A neighbour spoken by someone else gets an italic `Speaker:` prefix. **No line numbers appear anywhere in search**, because they can be one out. The page order is kind, line, meta, before, after; CSS grid rows give the visual order meta, before, line, after.
- **Bank quotations** open the line they start in (`qLine(text, scenes)`): the text before any "…" is folded and stripped of punctuation, then looked for at the start of a play line, joined with the following lines for multi-line quotations, first in the event's own scenes (`evScenes`, so "1.3–1.4" is two scenes), then as a single match in the whole play. 198 of 200 match; the two that do not are stage directions and keep `go:` (the timeline scene). The shown text is still the bank's. A quotation that starts mid-line opens that line.
- A **Key extract line** that is also a line of the play (same plain text, same scene) is no longer listed twice.
- **Ranking:** `snorm` now turns sentence full stops into spaces (`sleep.` is the whole word `sleep`) and keeps `3.4` and `1.3.1`. Lines are searched from three letters, but a three-letter search matches whole words only. The cap is 60; when a single word of three or more letters is cut off, a "Every use of ‘word’ … in the Word hunt" button (`.srch-more`, `data-sgo="hunt:word"`, not `.srch-it`, so Enter still opens the first result) sits under the count. The hunt branch of `sGo` now closes the dialogue first.
- **Copy:** the empty box, and "Nothing found for ‘…’" with what to try (plus "Type at least three letters…" for one- and two-letter searches). `#srch-live` (inside the dialogue, `aria-live="polite"`) is updated 600 ms after typing stops with "N results" or the nothing-found text.
- **Landing:** a `read:` result that names a line flashes it (as before) and now also puts keyboard focus on that row (`sGo`, 60 ms after the scene draws, `preventScroll`).
- Year 9 is unchanged (`y9Blocked`): no extract results, but the lines of the play are still searchable.

**Review fixes to search** (same day):
- `qLine(text, scenes, speaker)`: when several lines hold a quotation, the one spoken by the bank item's speaker wins, otherwise the first (so "Hail, King of Scotland." (All) opens All's line in 5.9, row 46, not Macduff's at row 44). Trace-step quotations carry no speaker and still take the first match.
- `snorm` folds accents with `normalize("NFD")` (so `weird` finds `weïrd`, and typing `blessèd` finds `blessed`); `hl(t, re, 1)` highlights on a length-preserving folded copy but writes the exact `PLAY` text, so a Line result still shows `weïrd`. Query words under three letters are marked as whole words only (`a` no longer marks the letters inside `air-drawn`). The "lone `.` token" leftovers were already gone, so nothing changed there.
- A Line result's hit line is clamped to four lines (`.srch-line b`, `-webkit-line-clamp`), and each Line button has `aria-label="Line, Speaker, Act 2, Scene 2: the hit line cut at about 120 characters…"` (the lines either side are left out of the name; clicking still opens the exact line). A long hit may be clamped away from the marked word on screen, but the whole line opens when chosen.
- J8 now also checks all of this (All's line, weird, blessèd, whole-word `a`, the 1,000-character porter line, the label, the heights above). Journeys: 14 of 14.

---

## 17 Oct 2026: title page quick starts (Phase 5, first item; published live as version 61, 17 Oct)
The bookplate (`bind9` in `src/stages/stage9.js`) now has a **Start here** list from `qs9HTML()`, just under "Ex libris" and above "Who's reading?". Below 981px that copy is hidden and a compact one (`qs9HTML(true)`, `.s9-qs-mini`) sits in the folio just under the title (above the subtitle), so it is on the first screen of a 390×844 phone; on shorter phones (375×667) the tall masthead and toolbar still push it below. Neither copy prints. The first button is filled red (`.red`, with a hidden "(suggested)" for screen readers) as the suggested step:
- **Continue reading** opens the Play tab at the last scene opened (`lf-read`), "Back to 3.4 · …". It is left out when there is none or it is 1.1. The quick-start click does not write `lf-read` itself (opening a scene by any route still does).
- **Begin the play** opens the Play tab at 1.1 (`data-s9qs`, handled in the stage 9 click listener).
- **Revise for a test** opens the knowledge organiser (`data-home="view:know"`) for both Year 9 and GCSE.
The ribbon line ("Your ribbon is at … →") is unchanged. To tell the Play tab and the Timeline apart, two catalogue tiles were relabelled: "Begin at the beginning" now reads "The timeline, from 1.1 · Fair is foul", and "Carry on reading" is now "Carry on in the timeline". No new storage keys. Styles: `.s9-qs`, `.s9-qsb` in `src/styles/13-bindery.css`. The ribbon journey (j4) now also clicks all three quick starts.

## 16 Oct 2026: editorial pass (Phase 1 follow-up, wording only, published as version 57)
30 findings, 65 wording edits in `src/`. No code, art or motion changed.
- Claims about James I watching, or the play being written for him, are hedged.
- Beliefs of the time are attributed ("many people then believed…") rather than stated as fact.
- The AO guide now separates official AQA wording and marks from classroom advice.
- Readings are labelled as readings.
- Left open for Daisy: see "Left for Daisy to decide or check" under Phase 1 in `docs/ROADMAP.md`.

## 17 Oct 2026: Extract practice model-match guard (in `src/`, published live as version 59, 17 Oct)
`xqHTML` in `src/core/05-extracts-secrets.js` now requires the chosen line to have more than 8 letters (`const MINL=8`) before offering "Compare with a model explosion", so very short lines ("When?", "Now.", "Ay.", "Hail.", "Macbeth.", "Speak.") no longer match wrongly. Only those 8 lines changed; `MINL` must not exceed 9 (shortest real match is 10 letters), because raising it would move 10 to 12-letter models onto whole-q matching.

Follow-up (PR #14, published live as version 60, 17 Oct): model 9b is now reachable. When a model's first segment is 8 letters or fewer, `xqHTML` matches against the model's whole q, so "Stuck in my throat." (2.2) offers 9b. EXPLODE keys starting with "u" (pupils' own explosions) are now skipped in the lookup. Checked over all 1,118 pickable lines: only that one line changed.

## 16 Oct 2026: Phase 4 bug fixes (version 58, published live 16 Oct)
Four bugs found while building the journeys, fixed one by one. Journeys now 12 of 12 (203 checks), no known issue.
- Search: Enter no longer reopens the dialogue (`ev.preventDefault()`, `src/core/08-dialogs-control.js`).
- Phone glosses: the popover stays open on a small scroll, closes once its word is out of view or behind the sticky toolbar, and flips above only if it clears the toolbar.
- Play tab: a scene reached by link, back/forward or deep link is remembered (`lf-read`).
- Step by step: an unknown sub-page address is no longer kept in the address bar or saved as the last page.

## 16 Oct 2026: the safety net (Phase 4, tooling only, not published)
Nothing pupils see changed. Playwright is pinned to 1.56.1.
- `tools/check-journeys.mjs` (`npm run check:journeys`, also the last step of `npm run check`): journey runs (J1 to J12, at several widths), using real clicks and key presses; J11 is the phone menu and J12 is Test soon. It can also test any built page: `node tools/check-journeys.mjs <page.html>`. `window.__x` is used only to read state. Expected last line: `Journeys: 26 of 26 passed (… checks)`, with no known issue.
- **Known issues:** the `KNOWN` array in that file holds issues that still reproduce. They are reported with `!` and never counted as failures. When one is fixed, the run says so: remove its entry.
- `tools/shots.mjs` (`npm run shots`) renders all 29 illustrations, still (reduced motion) and frame (animations paused at 1.5 s), and compares them with `dist/hereafter.html` at HEAD, rendered in the same browser. Options: `--ref <rev>` (another revision), `--file <page.html>` (any built page), `--out <dir>` (where images go). Changed scenes get `<id>-<mode>-before|after|diff.png`. Exit codes: 0 no change, 1 changed, 2 error. `tools/png.mjs` is its PNG reader and differ. Baselines are not stored.
- `.github/workflows/check.yml` runs `npm run verify`, `npm run check` and `npm run check:savedwork` on pushes to main and on pull requests.
- **Gotcha:** capture-phase click listeners with `stopImmediatePropagation` (stages 2 to 8, and `src/core/11-arcs-mine-events.js`) intercept clicks, so a script that calls `element.click()` or dispatches synthetic events can miss the real behaviour. Journeys must use real clicks.
- **Found while building it:** all four are fixed in version 58 (see the entry above).

## 16 Oct 2026: saved work (Phase 3, version 56, live)

**Status.** Built on the branch `claude/hereafter-next-roadmap-item-jj2nwz` (commits `f9f4a31`, `176fc0a` and `49d90cd`; the later two fix what a code review and a pupil-style test found). Daisy hand-checked it on the test link ("it went well") and approved publishing. It is live as version 56 (commit `e31df2b`, which also drops "or the school website" from the dialogue introduction). The artifact declares the `downloads` capability; later redeploys must leave `capabilities` out to keep it.

**What pupils see.** A button, **Save or move my work**, in four places: on the title page's bookplate, in the Display panel, in How to use, and by opening a link that ends `#mywork`. It opens a dialogue with:
- **Save to a file**, and **Copy as text** (always works, even if a download is blocked).
- **Bring in work**: choose a file (or paste text), then a preview, by group, of what would change. **Add to my work** applies it. Nothing is applied before the pupil presses that button.
- **Undo the last import**, from a safety copy taken just before the import.
- A **storage warning** at the top of the page when the browser blocks storage or is full. Before this, lost work was silent. If the browser is blocking storage, the dialogue says so instead of offering save and import.
Counts in the preview are in "things", not keys. The page reloads after an import, because about 25 keys are read only at start-up. It returns the pupil to the same place with a short message.

**How merging works.** Each key has a rule (group and merge type):
- Lists are joined (opened pages, secrets found, saved quotations, days visited).
- Best scores keep the better one (highest, or lowest where fewer is better).
- Ticks are kept: a tick on either side stays ticked.
- Text and settings that differ are chosen per group. The default is this device's. The pupil can pick "Use the file's" for a group, or for everything.
- A value on this device that equals the start-up default counts as not set, so the file's value is used. (A fresh page writes about 11 default keys on its first load.)
- Empty values in the file are ignored.
- Items found only on this device are always kept. There is no "Replace everything".
- The shape of each value in a file is checked (`SW_SHAPE`) before it is accepted. A file that is not from Hereafter, or is from a newer format, is refused with a plain message.
- Pupil extracts are capped at 30 and saved quotations at 200, as the page does.
If a write fails part-way, the import is rolled back from the safety copy.

**Files.**
- `src/features/savedwork-version.js` (joined just after `src/core/01-glyphs-state.js`): `SW_VER`, `swMigrate`, `swMigrateData` and `swFail`.
- `src/features/savedwork.js` (joined just before `src/init.js`): the rules, export, preview, merge, apply, undo, the dialogue and the warning.
- `src/styles/14-savedwork.css`: its styles, inside `<style id="swcss">`.
- `tools/check-savedwork.mjs`: `npm run check:savedwork` builds the page and tests export, import, merge, undo, blocked storage and bad files in a browser.
- Not stage patches: no existing function is wrapped. The view lists in `setView` and `routeHash` are untouched.

**One-line edits to existing files.** `src/core/01-glyphs-state.js` (`lsSet` calls `swFail(e)` when a write fails), `src/markup/02-header.html` (the Display panel button), `src/markup/03-views.html` (the warning paragraph and the dialogue), `src/stages/stage9.js` (the bookplate button, in `bind9`), `src/manifest.txt` and `package.json` (the new script). The How to use entry is not an edit: `savedwork.js` pushes it into `HOWTO`/`HT5`, as stages 3 to 7 do.

**Keys.** `lf-ver` holds the saved-data version (1 is the shape as of version 55; missing means 1). Keys starting `lf-sw-` are reserved for this feature (`lf-sw-undo`, `lf-sw-return`, `lf-sw-probe`) and are never exported or imported.

**Adding a new storage key later.** Add it to the rules in `src/features/savedwork.js`, or it is exported as group "other", merged as text. Use `SW_EXACT` for one fixed key, `SW_SETTINGS` for a setting, and `SW_PAT` for a pattern of keys. If its value is JSON, also add a shape to `SW_SHAPE`. Then run `npm run check:savedwork`.

**Changing the shape of saved data.** Raise `SW_VER` in `savedwork-version.js`, then add a step to both `swMigrate` (this device) and `swMigrateData` (an imported file). Files with a newer version than the page are refused.

**The `downloads` capability.** On claude.ai, *Save to a file* needs the artifact to declare it. Publish with `capabilities: {downloads: true}`. Later redeploys must leave `capabilities` out, so the page keeps it. Without it, the dialogue falls back to showing the text to copy.

**Still to prove.** Export from the artifact and import into a local copy of `dist/hereafter.html`, and later on the real school site once its address is known.

---

## 15 Oct 2026: the source files (Phase 2, version 55)

**What changed.** Published as version 55 with no visible change. The page is built from `src/`. `dist/hereafter.html` is the build output and is what gets published; nobody edits it by hand. The old root `hereafter.html` is removed. Its history stays in git: the last single-file version is commit `c173c8c`.

**Byte check.** The first build of the pieces is byte-identical to that file (1,847,091 bytes, sha256 `c4ce294c…2f0f2818f`). `npm run check` on the built page passes: 318 of 318 quotations fine, 29 of 29 scenes with their illustration, 22 animating, no console errors. A one-word test edit (the masthead button "How to use" changed to "How to use it" in `src/markup/02-header.html`) appeared in `dist/` and only there. It was then reverted, and the rebuild is identical again.

**Tools.** `tools/build.mjs` (plain Node, no dependencies) reads `src/manifest.txt`, joins the pieces and writes `dist/hereafter.html`. Files are read and written as bytes. `npm run build`, `npm run verify` (fails unless `dist/` is the current build) and `npm run check` (build, then checks). `.gitattributes` forces LF line endings. `tools/check.mjs` now reads `dist/hereafter.html`.

**Map of the pieces, in build order.** Line numbers are those of the single-file 1.54 page. Each piece is a contiguous run of lines, so joining them restores the page exactly. A line in the manifest that starts with `>` is literal text: the page's `<style>`, `<script>` and closing tags.

| Piece | Lines | What it holds |
|---|---|---|
| `src/markup/00-head.html` | 1–4 | Page title, font links |
| `src/styles/01-base.css` | 6–1439 | Main stylesheet: folio layout, views, dialogues, responsive, title page, quiz, games |
| `src/styles/02-stage2.css` | 1440–1612 | Stage 2 styles |
| `src/styles/03-stage3.css` | 1613–1885 | Stage 3 styles: scene pictures, games, classroom |
| `src/markup/01-skip.html` | 1887–1897 | Rough-edge SVG filter, skip link |
| `src/styles/04-crest.css` | 1899–1909 | Crest and masthead lockup |
| `src/styles/05-stage4.css` | 1910–2160 | Stage 4 styles: Context |
| `src/styles/06-stage5.css` | 2161–2326 | Stage 5 styles: title page, sisters, saved quotations |
| `src/styles/07-stage6.css` | 2327–2451 | Stage 6 styles: Resources |
| `src/styles/08-stage7.css` | 2452–3186 | Stage 7 styles: Step by step |
| `src/styles/09-stage8.css` | 3187–3406 | Stage 8 styles: Workshop and puzzles |
| `src/styles/10-tabs.css` | 3409–3411 | Tab spacing; Arcs and quiz card widths |
| `src/styles/11-overlay.css` | 3414–3434 | Colour overlay, contrast, spacing |
| `src/styles/12-display-panel.css` | 3437–3460 | Display panel and small secret styles |
| `src/styles/13-bindery.css` | 3463–3793 | Stage 9 styles: the Bindery (`<style id="s9css">`) |
| `src/markup/02-header.html` | 3795–3858 | Masthead and tabs |
| `src/markup/03-views.html` | 3859–3916 | `<main>` and the view containers |
| `src/markup/04-dialogues.html` | 3917–3920 | Hidden overlays, ruler, Step by step pill, toast |
| `src/core/00-open.js` | 3922–3932 | IIFE opening, view cache |
| `src/content/01-timeline.js` | 3933–4286 | DATA: acts, chapters, the 24 timeline events (`ACTS`, `CH`, `EV`) |
| `src/content/02-trails.js` | 4287–4498 | Trails: characters, themes, motifs (`TR`) |
| `src/content/03-echoes-charts.js` | 4499–4611 | `ECHOES`, `EXPLODE`, `PROPH`, `CHARTS` |
| `src/content/04-more-data.js` | 4612–4882 | MORE DATA: act summaries, people, terms, quotation bank (`QB`), glyph data, and an empty `HOWTO` array that the stages fill |
| `src/core/01-glyphs-state.js` | 4883–4946 | Cut-paper glyphs, state helpers |
| `src/core/02-thread-views.js` | 4947–5143 | Thread, Timeline, Trace, Arcs, Prophecies views; leaf helpers |
| `src/core/03-home-bank-quiz-plan.js` | 5144–5325 | Title page, quotation bank, quiz, Plan |
| `src/core/04-people.js` | 5326–5466 | People: data, map, panel |
| `src/core/05-extracts-secrets.js` | 5467–5605 | Extract practice (`EXTRACTS`), the Porter's secrets |
| `src/core/06-games-classroom.js` | 5606–5749 | Games, Classroom, more secrets |
| `src/core/07-search-display.js` | 5750–5918 | Search, Display, speech, revision confidence, the 90-second tour, the sisters' question, flashcards, overlays, candlelight |
| `src/core/08-dialogs-control.js` | 5919–6171 | Dialogues, control (`setView`, `setHash`, `go`, `renderAll`) |
| `src/content/05-play.js` | 6172–6173 | `PLAY`: the full Arden text, 29 scenes (data only) |
| `src/core/09-whole-play.js` | 6174–6401 | Reading view helpers, glosses, selection, listening, word hunt |
| `src/core/10-organiser.js` | 6402–6555 | Organisers: data (`KOQ`, `KO9`, `KO10`), decode tool, self-test |
| `src/core/11-arcs-mine-events.js` | 6556–6671 | Arcs charts, new games, My quotations, cold read, ruler, year group, events |
| `src/stages/stage2.js` | 6672–7880 | Stage 2: quote explosions (three parts), Context (AO3), AO guide, teaching layers |
| `src/stages/stage3.js` | 7881–8865 | Stage 3: scene pictures, props, games, teaching bank, teacher tools, hooks and familiars |
| `src/stages/stage4.js` | 8866–9160 | Stage 4: Context rebuilt |
| `src/stages/stage5.js` | 9161–9412 | Stage 5: title page, sisters, saved quotations |
| `src/stages/stage6.js` | 9413–9549 | Stage 6: Resources |
| `src/stages/stage7.js` | 9550–10386 | Stage 7: Step by step |
| `src/stages/stage8.js` | 10387–10879 | Stage 8: Workshop, Hidden fours, Guess who? |
| `src/stages/stage9.js` | 10880–11084 | Stage 9: the Bindery |
| `src/stages/stage10.js` | (after stage 9) | Stage 10: Act for what you select |
| `src/stages/stage11.js` | (new, after stage 10) | Stage 11: Read it in the play, and Your trail (`#tr11`) |
| `src/styles/19-trail.css` | (new) | Your trail styles |
| `src/init.js` | 11085–11136 | INIT: start-up, routing, the IIFE's closing `})();` |
| `src/styles/14-savedwork.css` | (new, after the 1.54 numbering) | Saved work styles (Phase 3) |
| `src/styles/16-soon.css` | (new) | Test soon styles (Phase 5) |
| `src/features/testsoon.js` | (new) | Test soon: the 15-minute Organiser session; joined before `init.js` |
| `src/styles/17-prefs.css` | (new) | Settings panel styles (Phase 5) |
| `src/features/prefs.js` | (new) | Settings panel: quick set-ups and proxies; joined after `testsoon.js` |
| `src/styles/18-firstread.css` | (new) | First reading styles |
| `src/features/firstread.js` | (new) | First reading: reach, covers, helpers; joined after `prefs.js` |
| `src/features/undo.js` | (new) | Undo after Remove in My quotations (`undoOffer`, in the toast); joined after `sceneindex.js`, before `savedwork.js` |
| `src/features/savedwork-version.js` | (new) | Saved-data version, migration hooks, `swFail`; joined after `core/01` |
| `src/features/savedwork.js` | (new) | Saved work: export, import, merge, undo, dialogue, warning; joined before `init.js` |
| `src/content/06-scene-steps.js` | (new) | Next step data: one suggested tool, a why line, Understand, Think and Remember for each of the 29 scenes (`NS12`) |
| `src/features/nextstep.js` | (new) | Next step: the block, `nsPick` and its fallbacks, Cover, Find and Save; joined after `sceneindex.js`, before `savedwork.js` |
| `src/styles/22-nextstep.css` | (new) | Next step styles |
| `src/content/07-content-notes.js` | (new) | Content notes: the five notes and their wording |
| `src/features/contentnotes.js` | (new) | Content notes: the note above a scene's summary, and the Settings toggle (`lf9-cn`) |
| `src/styles/23-contentnotes.css` | (new) | Content notes styles |

The three rows above were added in Phase 3, so they have no line numbers in the 1.54 page.

**How the cut was made.** The old script is one IIFE in which data, helper functions and stage patches are interleaved. So the pieces are cut only at line boundaries, where a new section starts. Some core pieces hold both data and functions, as the labels show. `PLAY` has a file of its own. Stages 2 to 9 each have one file. The pieces are fragments of one IIFE, not modules: do not add `import` or `export`.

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

**Changing the page.** Find the piece with `grep -rn "text" src/`, edit it, then `npm run check`. Publishing is a separate step; see the roadmap.

## 15 Oct 2026: repository and correctness fixes (version 54)

**Repository set up.** The commit after the initial one (`838a5e5`) is the live page exactly as published on 11 Oct, with the host's wrapper stripped. Every change since is a commit. The code has deliberately **not** been split into modules yet; bug fixes came first.

**Fixed (commit `5a44caa`):**
- **1.3 quiz:** the explanation said nobody mentions murder in 1.3. It now says the word comes from Macbeth's aside ("My thought, whose murder yet is but fantastical"), while the witches only predict.
- **5.1:** "asleep and alone" is now "asleep, watched by a Doctor and a Gentlewoman she does not know are there".
- **Freytag caption:** "one way to map" the play onto the pyramid, with rival turning points (2.2, 3.4) and a question for the pupil.
- **Prose:** the glossary entry and an organiser note no longer equate prose with madness. The glossary now lists letters, comedy, servants and the Porter, plain talk, and disturbed minds.
- **Grade 6 model (ambition, 1.7):** "dramatic irony, because the audience sees that he knows exactly what will happen" was wrong. It is now "the audience knows what Duncan, at supper in the castle, does not". The Word explorer sentence that quotes it was updated to match (Word explorer sentences must appear verbatim in a model).
- **Jacobean generalisations:** these are qualified ("King James I taught the Divine Right of Kings…", "Many in a Jacobean audience…") in the Grade 6/8 models, the context ladder's "Better" example, the paragraph builder and the Word explorer.
- **"Dramatic irony" elsewhere:** two loose uses were reworded. The 1.1 Stretch note is now "a riddle that comes true twice", and the 2.2 water note is now "bitterly ironic in hindsight".
- **The Banquet:** a quotation now earns 2 points at its home theme **or** at any theme of its event (`e.themes`). The feedback says "one quotation can serve more than one argument". The maximum score is still guests × 2, so saved best scores stay comparable.
- **Organiser self-test:** "Which number is this quotation on the organiser?" became "Which scene is it from?" (`kind==="num"` in `koQuizGen`).
- **Learn by heart (`memCheck`):** this now aligns the words with a longest common subsequence instead of comparing them by position. One missed word no longer marks every later word wrong. Extra words show as "(+N extra words)" and prevent full credit. Punctuation-only tokens count as matched.

**Tools added:**
- `tools/check.mjs` (`npm run check`) checks 318 quotations against `PLAY`: the bank (`QB`), the organisers (`KOQ`), Step by step (`S7Q`), Trace (`TR`) and the paragraph builder (`W8PB`). It then opens all 18 views and all 29 scenes at 1280px and 390px, failing on console errors, horizontal scroll or a missing illustration. Baseline: 29 of 29 scenes show their illustration and 22 animate. It was tested against a deliberately broken quotation and caught it.
- `tools/from-artifact.py` strips the host's wrapper from a saved artifact read. It reproduces the baseline byte for byte.

**Deliberately not changed (decisions):**
- The Grade 4/6/8 labels stay, marked as guides. Pupils find them useful.
- Step by step keeps its 3→4 and 4→5 purpose (Daisy's steer).
- The "against her nature" reading stays, because it is already framed as one side of a debate.

---

## 11 Oct 2026: Stage 9, the Bindery (version 51)

**The idea:** Hereafter is bound as the sister volume to Commonplace. Commonplace is navy cloth; Hereafter is oxblood goatskin with gilt tooling. The references were the First Folio, red-and-black woodcut pages, cut-paper silhouettes, ribbon bookmarks and decorated endpapers.

- **Masthead:** an oxblood leather band with a gilt wordmark. The tabs are in four groups (the play, revise, write, teach) split by thin gilt rules, and each tab has a hover description. On phones (below 641px) the tabs fold into a Menu button and a panel (see the 18 Oct phone menu entry). The leather grain is a 5 KB PNG tile.
- **Toolbar:** "Read at" (Story / Study / Stretch), formerly "Depth", shows on the title page, Timeline, Context and Quotes. Its hint reads "What happens." / "Why it matters." / "Argue about it."
- **Ribbon bookmark:** a button. On any page it keeps your place, and the bookplate then offers "Your ribbon is at … →" (below the Start here quick starts, added 17 Oct). On desktop it hangs from the sticky masthead in the right gutter; on phones it hangs from the top of the leather band.
- **Title page:** the spine, the endpaper and a sticky bookplate (Who's reading? Year 9 / GCSE; the ribbon; progress) beside the First Folio title leaf. The subtitle is "Every scene, line, quotation and thread of the play." The leaf also has a † footnote (the Folio is Macbeth's only early text), a woodcut (the thread, a blinking eye, the full stop dripping into the cauldron) and the imprint.
- **Catalogue** headpiece above the ways in. On phones the ways are compact two-column tiles. **Colophon:** Finis., the printer's device and "What's done, cannot be undone".
- **Print conventions:** chain lines, the running head, printer's flowers, ¶ rubrics, and one woodcut initial per page title.
- **Secrets:** 43 in all.
- **Freytag's pyramid** sits inside "Five acts, five sentences" and draws itself on open. Its caption was revised on 15 Oct.
- **Title spread above 980px:** Commonplace's proportions (board 0.86 to leaf 1.14, a 56px spine, a bookplate up to 400px), with a sticky, slightly tilted bookplate.
- **Less scrolling (v18.3):** the home sections and Resources shelves start closed (`HS5` and `RS6OPEN` defaults are 0, but saved choices win). The organiser sections fold (`lf9-ko`). The quotation bank shows 12 quotations, then "Show all 74 quotations". "In their own words" shows 6 per character. At 390px, the home page went from 14.9 to 7.1 screenfuls and the organiser from 19.4 to 3.5.
- **Earlier fixes:** a clipped Display panel, the initials, duplicate eyebrows, the Latin scene line, animated art drawn outside the filter, a slow crown animation (the SVG-filter grain was replaced), organiser card columns and tab dividers.
- **Code:** CSS is in `<style id="s9css">` before `<header class="bar">`. The JS block `STAGE 9 · THE BINDERY` sits before INIT. A rAF-debounced MutationObserver on `#main` runs `ini9` (initials), `ko9` (organiser folds) and `qb9` (the "show all" lists). Other pieces are `bind9`, `frey9`, the `stopEgg` override, `ribbon9` / `lay9` / `back9` (which calls `back9go(m)`, also used by Your trail), `menu9` / `menuCur9` / `menuOpen9` (the phone menu; `tabs9` has gone), the `setDepth` wrapper and `EGGS.push`. Desktop title-spread rules are in `@media (min-width:981px)` just before `/* ---------- the catalogue ---------- */`.

---

## 3 Oct 2026: Stage 8, Workshop and puzzles (version 38)

- **New view, Workshop** (`#workshop`, `#workshop-build|models|fix|words`; `sGo` kind `wk:<tool>`). It holds four tools that render into `[data-w8box="w8pb|w8mod|w8fix|w8voc"]` and are found with `.view:not([hidden]) [data-w8box=…]`, because the same tools also appear in Step by step. Clicks go through one **window capture** listener on `data-w8…` attributes. Storage uses `lf8-`.
- **Paragraph builder** (`W8PB`, six paragraphs). Pieces are of these kinds: stem, point/analysis, quotation, context, link, plus two labelled decoys. They can be dragged (pointer events, touch, auto-scroll), tapped, or moved with the keyboard. **Check** marks pieces that follow on correctly. **Compare with the model** colour-codes both paragraphs.
- **Grades 4, 6 and 8** (`W8MOD`: ambition 1.7, guilt 5.1). The inline markup `[t|…][q|…][m|…][c|…][w|…][i|…]` is counted automatically by `w8count` for the "At a glance" table.
- **Find and fix** (`W8FIX`, four essays, seven mistake types in `W8FT`). Drafts are stored in `lf8-fixta-…` and best scores in `lf8-fix-<id>`.
- **Word explorer** (`W8VOC`, 35 words). Each `m` sentence must appear verbatim in the models, the builder or the fix essays.
- **Puzzles:** Hidden fours (`W8FOURS`, eight puzzles) and Guess who? (16 characters, 14 questions, evidence in `W8GWF`).
- These tools are also linked from Step by step's Step 4 and Step 5.

## 2 Oct 2026: Stage 7, Step by step (version 31)

- **A mode inside the site.** It has its own calm masthead: Start · 1 Story · 2 Quotes · 3 Extract · 4 Write · 5 Exam · Teachers. Routes: `#steps`, `#steps-<page>`, `#steps-quotes-<id>`, `#steps-extract-<id>`. While `lf7-on`=1, a "← Back to Step by step" pill shows on full-site views, and the bare URL reopens the mode at `lf7-last`.
- **Show:** Must know / + Useful / + Stretch (cumulative; keys 1/2/3; `lf7-tier`). Tier shapes: ■ red, ● gilt, ▲ blue. The body font is Atkinson Hyperlegible; Shakespeare's words stay in IM Fell. "Hear it" uses speechSynthesis (en-GB).
- **Every step has the same page shape:** goal, "In short", Must know, Useful, Stretch, "Check yourself" (three ticks, `lf7-chk`), a folded "Teaching this step" note, and prev/next.
- **Data:** `S7SPINE`, `S7WHY`, `S7Q` (6 + 6 + 3 quotations), `S7FIVE`, `S7X` (six extracts, four passes), `S7XFIVE`, `S7PBDEV`, `S7AIM`. The Start page has a "Which grade are you working towards?" chooser (`lf7-aim`).
- **Teachers page:** practical, with no sources list. It covers towards a 4 / towards a 5, finding the bottleneck, a 25-minute session, six weeks, prompt cards, feedback codes, EAL and SEND as features to use, access arrangements 2026/27, tracking and printing.
- **Source pack:** Daisy's SEND / EAL / Grade 4 guidance (ten Markdown files, 2 Oct).

## Earlier stages (3–6), in brief
- Stage 3 (`lf3-`): games, including The Equivocator, Double double, Diagnose the line, More or less?, Lay on Macduff and The Banquet. Stage 3 CSS is at the end of the main `<style>`; Stage 4–8 CSS is at the end of the small crest `<style>` before `<a class="skip">`.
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
- **Saved work** (per browser, per web address): confidence ratings, weave drafts, saved quotations, fulfilled prophecies, quiz and puzzle results, opened resources, Step by step notes, ticks and paragraphs, and Find and fix drafts. Export, import and the keys' rules are described in "16 Oct 2026: saved work" above.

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
