# Hereafter: roadmap

*Agreed 15 Oct 2026, after the first classroom trial. Source: the five-file improvement brief in `docs/brief/`, checked against the live page.*

*Added 17 Oct 2026: a short selection from two further idea files, `docs/brief/05-FURTHER-IDEAS.md` and `docs/brief/06-NEW-IDEAS-KS3-GCSE-DESIGN.md`, marked "from the idea files" below, alongside a few of Claude's own suggestions marked "suggested by Claude". The rest of those files is a menu to come back to, not a commitment. Codes such as N09 or G05 point to the idea in those files.*

*Added 18 Oct 2026: items R01 to R08, from Daisy's visual references (`docs/brief/07-visual-references.pdf`, described in `docs/brief/07-VISUAL-REFERENCES.md`), marked "from the visual references" below. They are all art or look-and-feel ideas; none changes the existing art.*

*Added 19 Oct 2026: five fixes and one check from an outside code review (`hereafter-improvements.md`, Daisy's upload), each checked against the code first. Most of that review's other suggestions were already here or already built, so they were not added twice; its speed suggestions were left out because the 18 Oct measurements found nothing slow.*

**Aim:** improve Hereafter as much as we can while keeping everything that already works. That means preserving, adding, changing, streamlining and improving, not rebuilding. Every phase keeps all 29 scene illustrations, their animations, the folio look and the existing tools. Daisy likes the current art: adjustments and additions are welcome, but don't replace it (Daisy, 17 Oct).

**Status key:** ☐ to do · ◐ in progress · ☑ done · ✕ decided against or parked

---

## Phase 1: Trust (correctness) ☑ *done 15 Oct, version 54*
- ☑ Fix the confirmed literary errors: the 1.3 murder claim, 5.1 "alone", the Freytag caption, prose = madness, misused "dramatic irony", Jacobean generalisations.
- ☑ Fix the game marking: Banquet "home table" scoring, the organiser asking for site numbers, the positional quotation checker.
- ☑ `tools/check.mjs`: all quotations checked against the play text, plus a smoke test of every view and scene.
- ☑ *Follow-up, small:* a wider editorial read for other over-confident claims. Label things as text fact / a character's claim / a reading / a staging choice / historical evidence, where that matters. Make the AO guide separate official marks from classroom heuristics. *(done 16 Oct: 30 findings, 65 wording edits; published as version 57)*

**Left for Daisy to decide or check** (from the editorial pass):
- ☑ Step by step said Macbeth has "none" of the king-becoming graces. Resolved on 16 Oct per Daisy's review: the gap-fill, model, Kingship paragraph example and related notes now say Macbeth has courage in battle but lacks key moral virtues such as justice and mercy (gap answers are now "good qualities" and "moral virtues").
- ☑ The organiser's "AQA, June 2024" label: decided on 16 Oct to keep it (AQA GCSE English Literature 8702/1, June 2024, Q1: Act 1 Scene 7 extract, Lady Macbeth as a strong female character, 30 marks + 4 AO4). The exam-question wording could not be compared with the paper from the build environment (the host was blocked), so the displayed wording is unchanged. **Still to check by hand:** compare it with the paper, pages 4–5.
- ☑ "Holinshed's Duncan is young": resolved on 16 Oct. It now says that in Holinshed Duncan is a gentle but ineffective ruler and Banquo helps Macbeth kill him; Shakespeare makes Duncan an older, virtuous king and removes Banquo's part (the effect is labelled as a reading). The quiz item in the Timeline game was reworded to match.
- ☑ The *Basilikon Doron* "rules through fear" wording: resolved on 16 Oct. It now says James I's *Basilikon Doron* (1599) contrasts a good king, who serves his people, with a tyrant, who serves himself and keeps power through division and oppression; reading Macbeth's fear-driven violence as tyranny is labelled as our analysis, not James's words. Precise edition and page citations are still to be added if the claim is ever made more specific.
- ☑ The `EXPLODE` entries and `CONTEXT` array in `src/content/04-more-data.js` were dead data, replaced at load by `XNEW` and `CTX` in `stage2.js`. Done 16 Oct as a separate clean-up: the `Object.assign(EXPLODE,…)` block, the 6 `CONTEXT` entries and the 20 dead `HOWTO` entries are removed (`const HOWTO=[];` stays; `const CONTEXT=[];` went in the follow-up below). Nothing pupils see changed. One edge: the one-word line "When?" in Extract practice now opens model 1b instead of 7b (both were wrong matches; the matcher accepts very short lines). The small follow-up, a minimum-length guard, is ☑ done 17 Oct in `src/` (live as version 59, 17 Oct): see the next item.
- ☑ *Follow-up, small:* minimum-length guard in Extract practice's model match. `xqHTML` in `src/core/05-extracts-secrets.js` now also needs the chosen line to have more than 8 letters (`const MINL=8`), so very short lines ("When?", "Now.", "Ay.", "Hail.", "Macbeth.", "Speak.") no longer offer a wrong "Compare with a model explosion". Checked across all 1,118 pickable extract lines: only those 8 short lines changed; the shortest real match is 10 letters ("I shall do so," → model 19), so `MINL` must not exceed 9. *(done 17 Oct; live as version 59, 17 Oct)*
- ☑ *Follow-up, small:* (a) model 9b could never be offered, because its first segment ("'Amen'") is only 4 letters, so picking "Stuck in my throat." in 2.2 gave no button; (b) pupils' own explosions ("u"+hash entries from `explodeOwn`) were not filtered out of the `xqHTML` lookup, unlike `s7xkey` and `koXKey`. *(done 17 Oct, PR #14: `xqHTML` now skips EXPLODE keys starting with "u", and when a model's first segment is 8 letters or fewer it matches against the model's whole q, so model 9b now offers a button for "Stuck in my throat." (2.2). Checked over all 1,118 pickable lines: exactly one line changed (that one, now 9b); the 62 earlier matches are unchanged; the short lines still get no button; "I shall do so," still gets model 19. Live as version 60, 17 Oct.)*
- ☑ Two Workshop-model hedges ("the audience would think Macbeth was evil" and "...she is being punished"): resolved on 16 Oct. The Grade 4 model text is unchanged; the feedback beside each now says that "the audience would think..." claims one reaction for everyone, and that stronger answers qualify it ("some Jacobean spectators might...") and support it with the words of the play.

## Phase 2: Split the file into source files (P0) ☑ *done 15 Oct, version 55*
*Why now, not later:* every later phase adds code. In the current single file, new work goes on as yet another "stage" that patches earlier code, which is the pattern that already makes the page fragile. Splitting first means Phase 3 (export/import) and everything after it is written once, in the right place. The split is safe to do now because it is **mechanical**. It is proven by rebuilding a file identical, byte for byte, to the live page, so it needs no wider test suite first. The larger, behaviour-changing tidy-up (folding the stage patches together) does need that safety net, so it comes later and gradually (see "Running throughout").

*What it is not:* no change anyone can see, no redesign, no rewriting into JavaScript modules, no framework, no minifying. The page that pupils use stays exactly the same.

**What needs to be done, in order (about one session):**
1. ☑ **Protect the bytes.** Add `.gitattributes` (`* text eol=lf`) so that editing on Windows can't change line endings and break the identical-rebuild check.
2. ☑ **Map the seams.** List the file's natural parts, in order, with line numbers:
   - the stylesheets: the main `<style>`, the crest `<style>` holding the Stage 4–8 CSS, and `s9css`;
   - the page markup: header, views, dialogues;
   - the script: the start of the IIFE; the content data (`EV`, `TR`, `EXTRACTS`, `PLAY`, `KOQ`, `S7Q`, `W8…` and the rest); the core functions; each stage block (3 to 9); INIT; the vignette observers; the end of the IIFE.
   Record the map in `docs/HANDOFF.md`.
3. ☑ **Cut along the seams** into `src/`: `src/styles/*.css`, `src/markup/*.html`, `src/content/*.js` (one file per data set; `PLAY` gets a file of its own), `src/core/*.js`, `src/stages/stage3.js` … `stage9.js` and `src/init.js`. Add `src/manifest.txt` listing every piece in build order. The script pieces stay inside the one shared IIFE, so they are fragments, not stand-alone modules. That is expected, and it's what keeps behaviour identical.
4. ☑ **Write `tools/build.mjs`.** Plain Node with no dependencies: it reads the manifest, joins the pieces and writes `dist/hereafter.html`. Add `npm run build`, plus `npm run verify`, which builds and confirms the output is byte-identical to the current `hereafter.html`.
5. ☑ **Prove it.** `npm run verify` must report *identical*. Then `npm run check` must pass on the built file, with all 318 quotations fine and 29 of 29 illustrations (22 animating). Then make one deliberate one-word change in a source file and confirm that it, and only it, appears in the output.
6. ☑ **Switch the workflow over.**
   - The built `dist/hereafter.html` becomes the file that is published, and nobody edits it by hand.
   - Remove the old root `hereafter.html`, whose history stays in git.
   - Point `tools/check.mjs` and `tools/from-artifact.py` at `dist/`.
   - Update `CLAUDE.md`, `README.md`, `docs/CONTINUE.md` and `docs/HANDOFF.md`, saying where each feature now lives and "edit `src/`, build, check, publish".
7. ◐ **Publish once from the build** (no visible change) and record it in the README's Versions table. Published as version 55 on 15 Oct. ☑ Macbeth-folder copy done (it mirrors the repo as of version 55). ☐ Still to do (Daisy): the claude.ai project docs.

**Done when:** the build reproduces the live page exactly, the checks pass on the built file, and a new thread following `CLAUDE.md` would edit `src/` rather than the built file.

## Phase 3: Saved work and the move to the school website (P0) ◐
*Built, hand-checked and published as version 56 on 16 Oct. What remains is the school questions and the move itself.*

*Why it is urgent:* saved work lives in each browser **for one web address**. When Hereafter moves to the school website, pupils lose their ticks, drafts, saved quotations and scores unless they can carry them over.
- ☑ **Export my work** (one file) and **Import my work**, covering every `lf-…lf9-` key. Never silently overwrite: show what will change first.
- ☑ A version number on saved data, and a safe message when storage is blocked.
- ☐ Optional: a printable "my notebook" (saved quotations, drafts).
- ☑ Before going public: the school has confirmed the Arden edited text can be published. The glosses are Daisy's own (Daisy, 16 Oct).
- ☑ The fonts do not need to work offline (Daisy, 16 Oct).
- ☐ Find out how the school website will host the page (an uploaded file or an embed).
- ☐ **A plain "saved on this device" note** where pupils save work, with "Export a copy" beside it, saying simply that a shared school computer may not keep it. (U09) *from the idea files, 17 Oct*
- ☐ **A short "What's changed" note for teachers** when the page moves, so lessons built on old routes still work. (Q06) *from the idea files, 17 Oct*
- ☐ **Check speed on school machines** before the move. Measured in Chromium on 18 Oct (version 64): about 0.7 s to load on a desktop and 1 to 1.6 s on a phone slowed 4 to 6 times, with 60 fps animations and scrolling, search under 130 ms, and no effect from 350 KB of saved work. Still to do: open it once on a real school laptop or Chromebook, on the school network, and see whether the fonts host is held up by the filter. Fix only what is measurably slow. *suggested by Claude, 17 Oct; measured 18 Oct*
- ☑ **Don't let the fonts hold up the page:** the Google Fonts stylesheet blocks the first paint. When a request to it stalled for 8 s (as a school filter can), the page stayed blank for 8 s; when it failed at once, the page appeared in 0.1 s. Load the font stylesheet without blocking, so the page shows straight away in the fallback fonts and switches when the fonts arrive. The fonts still need not work offline. *suggested by Claude, 18 Oct* *(built 18 Oct; live as version 67, 18 Oct: the stylesheet link starts as `media="print"` and a small inline script switches it to `all` when it loads, so the page paints at once in the fallback fonts. With the fonts request held for 8 s, first paint went from 8.2 s to 0.06 s.)*
- ☐ **A short privacy note** for the school site, for pupils, parents and staff: no accounts, nothing is sent anywhere, saved work stays in this browser until you export it. *suggested by Claude, 17 Oct*
- ☑ Build it as its own source file (`src/features/savedwork.js`), not as another stage patch.
- ◐ **Done when:** a pupil can export from the artifact link and import on the school site with nothing lost. Not yet proven: test on the real school site.

## Phase 4: Safety net (P0) ☑ *built 16 Oct; tooling only, nothing pupils see changed*
- ☑ Key journeys (open a scene → gloss → quotation → trace → back; quiz feedback; save and restore a paragraph; reload and return; Step by step deep links; keyboard dialogue open and close). `tools/check-journeys.mjs`: 12 journey runs, 203 checks, part of `npm run check`.
- ☑ Screenshots: `npm run shots` compares all 29 illustrations, still and mid-animation, against the last commit. Baselines are not stored.
- ☑ GitHub Actions (`.github/workflows/check.yml`) runs verify, check and check:savedwork on pushes to main and on pull requests.

**Found while building it: fixed 16 Oct (version 58, published live 16 Oct):**
1. ☑ Search reopens itself after pressing Enter when opened with the Search button. Fixed: `ev.preventDefault()` in the search Enter branch, `src/core/08-dialogs-control.js`. The known issue is gone from the journeys.
2. ☑ On a phone, a gloss near the bottom of the screen opened off-screen, and scrolling to it hid it. Fixed: the gloss now stays open on a small scroll and closes once its word is out of view or behind the sticky toolbar; it flips above only if it clears the toolbar.
3. ☑ The Play tab forgot a scene reached by link, back/forward or deep link. Fixed: the linked scene is now saved (`lf-read`) when the route changes.
4. ☑ Minor: an unknown Step by step sub-page stayed in the address bar and was saved as the last page. Fixed: a bad address is no longer kept or saved.

**Found in an outside review, 19 Oct (checked against the code; fix next, as one small set):**
1. ☑ **An imported score can carry page code.** Find and fix scores (`lf8-fix-…`, kind "frac") have no shape check in `swOk` (`src/features/savedwork.js`), and the essay chips put the stored value into the page unescaped (`w8fxInner`, `src/stages/stage8.js`). A doctored saved-work file could run a script when the Step by step page that holds Find and fix is shown. Check the "n/m" shape on import, `esc()` it on display, and add a check:savedwork case with markup in a score. (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)
2. ☑ **"Saved" even when nothing was saved.** The reader's Save (`src/core/09-whole-play.js`) and the selection toolbar's Save (`src/stages/stage10.js`) turn the button to "Saved" whatever happened, because `lsSet` swallows the error. The page-wide storage warning does appear, unless the pupil has hidden it. Have `lsSet` report success, and say "Couldn't save" on the button when it fails. The two Saves and the quotation bank's (`sv5Toggle`, `stage5.js`) also check for duplicates in different ways (by reference, by scene, by text); give them one shared save. (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)
3. ☑ **My quotations quietly stops at 200.** `setMine` (`src/core/09-whole-play.js`) keeps only the newest 200 and drops the oldest with no message; an import merge also cuts the joined list to 200 without saying so. Warn as the list nears 200 and before anything is dropped, with "Export a copy" beside it. (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)
4. ☑ **Find and fix rewards guessing.** The saved best score counts the mistakes found but ignores sentences flagged wrongly, so flagging every sentence saves a full score (the feedback on screen already lists the wrong flags). Save a best that takes wrong flags into account, or show both numbers. (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)
5. ☑ **The ribbon's "take me back" can land in the wrong place.** The bookplate's ribbon button calls `back9()` (`src/stages/stage9.js`), which scrolls after a fixed 350 ms; that can come before a slow view has drawn. It also stops early when the address already matches, so it would not scroll at all on the same page. Scroll once the view has rendered. (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)
6. ☐ **Follow-up: the import compares saves differently from the page.** The import still treats two saved quotations as the same only when the words and line reference match, whereas the page (`mineSave`) uses the words and the scene. Make the import use the same rule. Also note: old Find and fix bests saved before the fix (possibly guessed full scores) are kept, because there is no way to tell which were guessed. *follow-up, 19 Oct*

## Phase 5: Wayfinding and streamlining (P1) ◐
*Partly done already: the Bindery groups the tabs into four, and the ribbon keeps your place.*
- ☑ **Visible search everywhere.** The toolbar's Search button is now a search-box pill (hint and `/` key cap on wide screens), typing on it opens search with that character, and a result opens the exact scene and line or quotation (bank quotations open the Play tab at the line they start in). Built 18 Oct, in `src/`, not yet published.
- ☑ **Search results in context:** each result shows the speaker, act and scene, and the line before and after, so pupils can pick two uses of a word such as *sleep* and cite both. Exact word first; a helpful message when nothing is found. Extends the search above. (N19, U04) *from the idea files, 17 Oct*. Built 18 Oct (see `docs/HANDOFF.md`).
- ☑ **A place marker in the play reader:** the current act, scene and speaker stay visible while reading a long scene, without covering the text or the vignette. (U02) *from the idea files, 17 Oct*. Built 18 Oct (see `docs/HANDOFF.md`). Live as version 63, 18 Oct.
- ☑ **Keep focused and jumped-to lines clear of the toolbar:** a line reached by Shift+Tab, a search result or a link can sit under the sticky toolbar (and now the place marker). A `scroll-margin-top` on `.rd-text .rl` of `--barh` plus about 40px, or a focus nudge, would fix it. *found in the place-marker review, 18 Oct*. Built 18 Oct; live as version 64, 18 Oct (see `docs/HANDOFF.md`).
- ☑ **Act for what you select:** selecting words in the play text offers Gloss / Copy with reference / Save / Find, without leaving the page; normal copying still works. (U03) *from the idea files, 17 Oct*. Built 18 Oct; live as version 64, 18 Oct (see `docs/HANDOFF.md`). Note and Compare were dropped from the first version.
- ☑ **Open in play outside the reader:** a Read it in the play button on each quotation bank card opens the exact scene and line in the Play tab; My quotations use the same resolver, and search results already did. A selection toolbar was judged unnecessary, as one button per card does the job. *follow-up, 18 Oct*. Built 19 Oct; on the test link, not yet live (version 70; see `docs/HANDOFF.md`).
- ☑ **Copy with reference:** any line or quotation can be copied with its act and scene, for example "Stars, hide your fires" (1.4), ready to paste into notes. Act and scene only, as line numbers can be one out. *suggested by Claude, 17 Oct*. Built 18 Oct; live as version 64, 18 Oct: copies ‘text’ (Speaker, 1.4), as the quotation bank does (see `docs/HANDOFF.md`).
- ☐ **Undo** after deleting a note, clearing a draft or reordering a plan. (U07) *from the idea files, 17 Oct*
- ☐ **Scene index with the art:** small thumbnails of the existing illustrations as a visual way to pick a scene. (V06) *from the idea files, 17 Oct*
- ☐ **Test the labels with pupils** (Trace, Arcs, Explode, AO guide, Organiser) and add a short subtitle where they stumble, keeping the names. (U12) *from the idea files, 17 Oct*
- ☑ **Phone navigation:** a clearly labelled section menu instead of a faded, swipe-only row. *(built 18 Oct; live as version 65, 18 Oct: below 641px a Menu button shows the current page and opens the four groups plus Tools; closes on Escape, outside click and view change; journey J11. See HANDOFF.)*
  - ☐ Follow-up: the menu on phones is an in-page list about 1000px tall; consider a shorter or two-column compact form. The outside review (19 Oct) suggested folding groups (Play / Revise / Write / Teach) that open on tap.
  - ☐ Follow-up: Present mode scrolls 11px sideways at phone width (`.s9-spine` and `.s9-endpaper` end at 401px at 390 width; this existed before the menu).
- ☑ **Title page quick starts:** Continue reading, Begin the play, Revise for a test. *(built 17 Oct: a "Start here" list on the bookplate. Continue reading opens the last scene read in the Play tab; the ribbon keeps its own line below. Revise opens the knowledge organiser. Two catalogue tiles now say "timeline" so they aren't confused with the Play tab. Follow-up the same day, after Daisy's feedback that the opening should lead straight to learning: the first button (Continue, or Begin for a new reader) is filled red as the suggested step; Continue is left out when the last scene is 1.1; at 1280×800 the buttons sit above "Who's reading?" so all three show on the first screen; below 981px a compact copy sits under the title so it shows on a 390×844 phone's first screen. On shorter phones the masthead and toolbar (about 370px) still push it down; that belongs to the phone navigation item above. Live as version 61, 17 Oct.)*
- ☑ **"I have a test soon":** a short, structured revision session (for example 15 minutes: a Do Now, then Cover and recall on the weakest scenes), offered from the quick starts. For now "Revise for a test" opens the knowledge organiser. *(from Daisy's feedback, 17 Oct; built 18 Oct; live as version 65, 18 Oct: "Test soon" is a mode in the Organiser hub with three steps (Do Now, Cover and recall, Next step), ranking the weakest scenes by `lf-conf` then `lf-kc`; new key `lf9-soon`; journey J12. The Start here button for it is in place.)*
- ☑ **Research trail:** a small clickable trail of the pupil's route through one train of thought, e.g. Quotation → Scene 1.4 → Darkness → My paragraph, so they can step back without losing their place. Build on the ribbon and the existing cross-links rather than replacing them. *(from Daisy's feedback, 17 Oct)* Built 19 Oct as Your trail: up to six places visited in this tab; each tap goes back at the same scroll position; labels are numbers, thread names, people and tool names, never scene titles. On the test link, not yet live (version 70; see `docs/HANDOFF.md`).
- ☐ **One "next step" at the end of each scene,** with optional Understand / Think / Remember.
- ☑ **Spoiler-safe "First reading" mode** for Year 9, hiding later deaths, outcomes and arc endpoints until reached. *(built 18 Oct; live as version 68, 19 Oct. First version covers the Play, Timeline, People, Quotes bank, Trace, Prophecies, Arcs and Search.)*
- ☐ **Optional content notes** for the most distressing scenes (for example 4.2), shown only when asked for and worded without spoilers. (U17) *from the idea files, 17 Oct*
- ☑ **One Reading preferences panel.** Bring together Read at, Year 9/GCSE, Display, Clear, Calm and Present, with simple presets. Keep "how much help" separate from "how hard". *(built 18 Oct; live as version 68, 19 Oct: see `docs/HANDOFF.md`.)*
  - ☐ Follow-up for First reading: the title page (lede, Who's who, Context cards) and the Organiser, Games, Workshop, Context, Resources, Explosions, Flashcards and Word hunt still cover the whole play; extend the covers there.
- ☐ Distinguish the 24 timeline "moments" from the 29 play "scenes" in labels.
- ☐ Bigger essential labels and tap targets (the 10–12px mono labels).
- **Done when:** a new pupil can find, read, revise or write without help, on a phone too.

## Phase 6: Teaching repairs (P1) ☐
- ☐ Every game ends with a short **transfer task** ("Now use what you noticed in one sentence").
- ☐ **Rival readings** at a few scenes (1.2 heroic or troubling; 1.5 authority or insecurity; 3.1 power or fear; 5.5 nihilism or exhaustion), with evidence for each.
- ☐ **Find evidence against your claim** and **best evidence of three**, in Quotes.
- ☐ **Interpretation clinic:** repair an over-confident claim ("Lady Macbeth controls Macbeth") with evidence for and against it.
- ☐ **Draft → one revision task → compare** in Workshop/Plan.
- ☐ Small game fixes: Diagnose the line asks for the effect of the exact words; Hidden fours accepts a defended alternative group; timed games keep an equally visible untimed option.
- ☐ **What the paraphrase loses** (1.3): a careful paraphrase beside one that sounds fluent but adds certainty, for example one that has the witches order Duncan's murder; pupils find what it smuggles in and fix it. (N09) *from the idea files, 17 Oct*
- ☐ **Persuasion in 1.7:** reveal Lady Macbeth's moves in order, choose the word or question where Macbeth's resolve turns, and notice which of his reasons she never answers. Hand-tagged, one speech first. (N04, L03, L04) *from the idea files, 17 Oct*
- ☐ **Scene hinges** for six major scenes (start with 2.3): how it starts, what turns it, how it ends, and the question it leaves for the next scene. Pupils try first, then see a suggested account. (N15) *from the idea files, 17 Oct*
- ☐ **Extract and whole play together** (GCSE): from one detail in an extract (start with 3.4), find an earlier or later moment that develops or contradicts it, then write one joined-up point rather than two halves. (G01) *from the idea files, 17 Oct*
- ☐ **Closed-book precision** (GCSE): with the text hidden, recall an exact quotation, close wording or an accurate scene reference, and learn that an accurate reference beats an invented quotation. The text comes back to check. Builds on Cover and recall. (G05, G06) *from the idea files, 17 Oct*
- ☐ **Year 9 way in:** "Who wants what, right now?" (character, desire, obstacle) and "Untangle a sentence" (who does what, to whom), piloted on 1.5 and 1.7. Comprehension before technique, without giving away an interpretation. (K03, K08) *from the idea files, 17 Oct*
- ☐ **Classroom:** a four-role group discussion card (reader, director, sceptic, editor) for 3.4 or 1.7, printable; and a teacher-controlled reveal in Present (passage → question → readings → counter-example). (N18, T03) *from the idea files, 17 Oct*
- ☐ **Remembered line, new question** (GCSE): a well-known quotation (for example "Stars, hide your fires") with an unexpected question about secrecy, power or morality; pupils pick the exact words that make it relevant instead of reciting a learned explanation. (G16) *from the idea files, 17 Oct*
- ☐ **Does the plan hold together?** In Plan, show only the thesis and each paragraph's claim, so pupils can see whether the argument reads without the evidence, and reorder it. (G09) *from the idea files, 17 Oct*
- ☐ **False friends:** words that look modern but mislead (for example *weird*, *success*, *present*): first guess, the line, then the sense in context, linked to the glosses. (K06) *from the idea files, 17 Oct*
- ☐ **Set the question:** pupils write an exam-style question on a short extract, check that it is arguable and answerable from the extract and the whole play, and pick two moments to answer it. Never presented as a real AQA question. (N16) *from the idea files, 17 Oct*
- ☐ **Try before the reveal:** go through the model answers and reveals and, where it makes sense, ask for a quick try first (a word, a choice or a sentence), with a visible "just show me" for anyone stuck. The brief's "notice, predict, reveal, challenge" rule. *suggested by Claude, 17 Oct*
- ☐ **Teachers: a note per major scene** (folded, on the Teachers side): the usual confusion, a good prompt, and a complication worth raising. (T07) *from the idea files, 17 Oct*
- ☐ **Teachers: lesson links.** Choose a scene, a task and a support level, and get a link pupils open straight into it, plus a printable sheet; two fixed templates first. Includes a cover-lesson route (read → check the plot → find evidence → write) that needs no teacher to run it. (T08, N23, T04) *from the idea files, 17 Oct*
- ☐ **Printable sheets:** scene at a glance, a rehearsal script with wide margins, and a debate sheet with a blank counter-argument, using small vignettes from the existing art. Print styles, not a PDF tool. (N21, V11) *from the idea files, 17 Oct*
- ✕ *Kept as they are:* the Grade 4/6/8 labels (shown as guides) and Step by step's 3→4 / 4→5 purpose.

## Phase 7: Accessibility (P1) ☐
- ☐ Tabs: either complete the tab pattern (arrow keys) or use plain links with `aria-current`.
- ☐ Return focus after re-rendering, closing dialogues and checking quizzes. `Escape` closes everything.
- ☐ A faster keyboard route through the full play text (it currently has many focusable lines).
- ☐ "Hear it" reads whole speeches, not single verse lines.
- ☑ "Hear it" highlights the line being spoken, so pupils can follow the words as they listen. *suggested by Claude, 17 Oct* *(already built in the Play tab: the reader's Listen gives the line being read the `.rl.speaking` highlight and scrolls it into view, `src/core/09-whole-play.js`. The smaller "Hear it" buttons in Step by step and the Workshop speak without highlighting. Found in the outside review, 19 Oct.)*
- ☐ Quieter screen-reader announcements; keyboard equivalents for hover-only effects.
- ☐ A real test with a keyboard and a screen reader (NVDA/VoiceOver), done by a person.

## Phase 8: Connected learning, a pilot (P2) ☐
- ☐ **1.3 as the template:** Enter (the existing vignette) → read a short passage → decide what the witches predict and what Macbeth adds → compare two readings → find the exact words → connect forward (spoiler-aware) → two-sentence argument → revisit later.
- ☐ **Revisit queue:** "three things to revisit", spaced over days, in a different format each time.
- ☐ **Evidence notebook:** turn My quotations into saved thinking (claim, lines, counter-evidence, revised claim), usable in Plan and Workshop.
- ☐ **The question I want to come back to:** one optional note when leaving a passage, shown beside Continue reading next time and linked to the line. In First reading mode, an optional prediction slip that is offered again at the scene that answers it. (N20, N17) *from the idea files, 17 Oct*
- ☐ **The art as a memory cue:** in the revisit queue, show a detail from the scene's own illustration, but only after a first try without it. (V02) *from the idea files, 17 Oct*
- ☐ **Understand or approve?** After 1.7, 2.2 and 4.2, pupils note separately whether they understand Macbeth's reasoning and whether they approve, then see their earlier answer and explain any change. Saved on the device only; no scores. (N13) *from the idea files, 17 Oct*

## Phase 9: Signature features (P2) ☐
- ☐ **Director's Table, 3.4:** two ghost-staging choices plus a short director's note on the audience's knowledge. It builds on the existing "director's choice" block. Trial it in a lesson before extending to 2.1 and 5.5.
- ☐ **"Who knows what?":** four moments (1.6, 2.2, 3.4, 5.1), each showing public claims, private knowledge and the audience's knowledge.
- ☐ **Motif evolution:** blood, sleep, darkness and others, showing changes of use with counter-evidence. Replace the pseudo-precise numbers in Arcs with qualitative markers.
- ☐ **Words passed between characters:** genuine verbal echoes side by side, starting with "what’s done, is done" (3.2) and "What’s done, cannot be undone" (5.1): what do the changed words do? Could sit with Motif evolution. (N06) *from the idea files, 17 Oct*
- ☐ **Illustration details:** a few details in the existing vignettes (a crown, a candle, a letter) open a line reference when tapped or focused. Added on top of the current art (which can be adjusted where needed); it must not get in the way of scene navigation. Trial on one scene. A "show the reading" toggle could add labels and arrows over a vignette in the same way. (V04, V03) *from the idea files, 17 Oct*
- ☐ **Echo windows:** two illustrations side by side (the welcome and the banquet; bloody hands and the sleepwalking), with a comparison pupils then check against two passages. (V05) *from the idea files, 17 Oct*
- ☐ **New and adjusted art:** small additions in the same woodcut style where they help, for example vignettes for the timeline moments or printable sheets, and a quick ink transition between scenes if it helps orientation without slowing anything. Keep the current illustrations as the base. (V09) *from the idea files, 17 Oct*
- ☐ **Puzzles that need the text:** a scene mystery card (what does the audience actually see of Duncan's murder?), a suspicious statement to disprove ("The witches made Macbeth kill Duncan"), and a line out of place to return to its scene. (F03, F04, F12) *from the idea files, 17 Oct*
- ☐ **More secrets:** new Porter's-list secrets that reward close reading (an odd image, a word whose meaning has shifted, a structural echo), each tied to a real line; and an illustrated bestiary (owl, serpent, scorpions, horses) as a hidden index with two possible effects per entry. (F02, F15) *from the idea files, 17 Oct*
- ☐ **Animation that teaches:** motion that shows the idea, not decoration. Clauses slide into order in "Untangle a sentence"; Lady Macbeth's moves appear one at a time in "Persuasion in 1.7"; the red thread draws itself between scenes when tracing a motif or following the research trail; a model answer inks in when revealed. Short, never in the way of reading, and Calm shows the end state at once. *suggested by Claude, 17 Oct*
- ☐ **Illustrated line card:** a quotation set beneath a small red-and-black woodcut on a cream card in a period face, like the broadside cards in the references, for the Quotation bank, Present and printable sheets. Start with one card ("To morrow, and to morrow", 5.5). The quotation must match `PLAY`, with act and scene. (R01) *from the visual references, 18 Oct*
- ☐ **One emblem per motif:** a matching set of small black, red and cream emblems (crown, dagger, hands, candle, eye in the cauldron, stair, hourglass) that can serve as the motif stamps (V08), the scene-index markers (V06) and the printable-sheet vignettes (V11). Draw two or three first and look at them next to the existing vignettes before doing more. (R02) *from the visual references, 18 Oct*
- ☐ **The title-page catalogue in the Folio's own manner:** restyle the catalogue tiles after the Folio's printed *Catalogue* page (a column of titles with dotted leaders, the act and scene where the page number would be). Styling only; the tiles keep their labels and routes. (R03) *from the visual references, 18 Oct*
- ☐ **Tipped-in plates:** an occasional full-page woodcut plate at the opening of a section (Play, Quotes, Plan), as in the bound editions, with the ribbon and endpaper that the Bindery already has. New art in the existing style; Calm shows it still. (R04) *from the visual references, 18 Oct*
- ☐ **Birnam Wood and a red-sun Dunsinane:** two new vignettes in the cut-paper style, one of them used as the "animated secret" above and the other for the 5.x timeline moments. (R05) *from the visual references, 18 Oct*
- ☐ **Seeing Macbeth:** a short, optional gallery of how artists and printers have pictured the play (for example Sargent's Lady Macbeth, 1889, and seventeenth-century woodcuts), each with one question about what the picture chooses to show. Public-domain images only, with credit and licence checked first. Related to V01 and V07. (R06) *from the visual references, 18 Oct*
- ☐ **Make a cover:** pupils build a collage cover from a few of the play's own words, one motif and one quotation, then give the line that justifies each choice. Print or save; no marks. (R07) *from the visual references, 18 Oct*
- ☐ **A candle that burns down:** a small candle on the title page shortens as the pupil reads more scenes, showing progress in the art itself ("Out, out, brief candle", 5.5). Still shown in Calm, just without the flicker. *suggested by Claude, 17 Oct*
- ☐ **An animated secret:** once every scene has been read, Birnam Wood edges across the masthead (or something similar), with an entry in the Porter's list. *suggested by Claude, 17 Oct*

## Parked (P3) ✕
The Museum of Macbeth, the Trial of Macbeth, a rhythm lab and a sound score. (Extra illustrations moved to Phase 9, 17 Oct.) Sound is impractical in a computer room of 30. Revisit only after phases 2–8.

## Running throughout, after Phase 4: fold the stages together ☐
*This needed the Phase 4 safety net, because unlike the split it changes how the code runs. The safety net is now built, so this work is unblocked.*
- ☐ Whenever a phase works on a feature, fold that feature's stage patches (`const _renderX=renderX; renderX=function(){…}`) into the original function in `src/`. Remove the patch, run `npm run check` and the Phase 4 journeys, and commit that one fold on its own.
- ☐ Move features out of `src/stages/` into `src/features/` as they are folded. When a stage file is empty, delete it.
- ☐ Cut the remaining data sets out of the mixed pieces into `src/content/`. `docs/HANDOFF.md` ("Pieces that still mix data and code") lists which can be cut now with the page unchanged, and which need the Phase 4 checks first.
- ☑ Follow-up to the dead-data clean-up (done 17 Oct): the Plan view in `03-home-bank-quiz-plan.js` now reads `CTX`; `CONTEXT` and its refill in `stage2.js` are gone; the dead `HOWTO` pushes in stages 3 to 8 (which `stage8.js` splices away) are removed. `HOWTO` itself stays, as the live list is built in `stage8.js` and `savedwork.js`. Nothing pupils see changed (How to use and all 624 Plan states compared identical), so no publish is needed.
- ☐ Later and optional: turn the big data sets (`PLAY`, `EXTRACTS`) into JSON files that the build inlines, so content can be edited without touching code.
- ☐ **A "ready for pupils" checklist** for every new activity: accurate prompt with a line reference, works by keyboard and on a phone, thinking before the reveal, no sound needed, a print or no-device fallback, tried by two readers. Any new animation pauses off-screen like the vignettes, respects Calm and reduced motion, and shows up in `npm run shots`. Add it to `CLAUDE.md`'s workflow. (Q05) *from the idea files, 17 Oct*
- ☐ **Art style note for new drawings (R08):** before any new illustration, emblem or card is built, a short write-up of the colours (`--ink`, `--blood`, `--paper`, with the dark theme), shapes, stroke weights and the Calm still version, so that additions sit next to the 29 existing scenes. CLAUDE.md rule 2a is the short form. *from the visual references, 18 Oct*
- ☐ **Check saved data on read:** the page trusts what it reads from storage, so a bad stored value can break a view (see Known limits in `docs/HANDOFF.md`). Fall back to the default for any value that fails a simple check. *suggested by Claude, 17 Oct*
- ☐ **Make two checks reliable:** the keyboard journey "Escape closes it and focus returns to Display" failed once in CI, and `npm run shots` differed on 2.3, 2.4 and 3.1 even against HEAD. Both should give the same answer every run. *suggested by Claude, 17 Oct*
- ☑ **Make `npm run check` fail, not just count:** a view that doesn't open by its address, or fewer than 22 scenes animating, only changes the printed counts; and a quotation tagged with a scene id that doesn't exist is skipped rather than failed. Turn all three into failures. *from the outside review, 19 Oct* (built 19 Oct; live as version 69, 19 Oct: see `docs/HANDOFF.md`)

---

## Trial and feedback
- ☐ Feed the Year 11 trial feedback sheets into this list. If pupils got lost, move Phase 5 (wayfinding) ahead of Phase 6 (teaching).
- ☐ After each phase, a short observed test: find the witches' prediction; place a quotation in context; find evidence *against* "Macbeth becomes fearless"; improve a paragraph; return to yesterday's work.
