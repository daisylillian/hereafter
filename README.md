# Hereafter

**Hereafter** is an interactive *Macbeth* companion for Year 9 and AQA GCSE English Literature, made by Daisy. It is bound like a First Folio, in oxblood leather with woodcut illustrations, and it holds:

- the full play text with glosses, scene by scene, with an animated illustration for each of the 29 scenes;
- a timeline of 24 key moments, People, Prophecies, Context, Trace (themes, motifs and characters) and Arcs;
- a quotation bank with five-lens "explosions", knowledge organisers for Year 9 and Year 10, quizzes and games;
- exam practice: Extract, Plan, Workshop (paragraph builder, Grade 4/6/8 models, Find and fix, Word explorer), and an AO guide;
- **Step by step**, a calm guided route through Story, Quotes, Extract, Write and Exam;
- Classroom and Resources for teachers.

The whole site is **one self-contained HTML page**, so it can be published anywhere as a single file.

Live: https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti

## What's in this repository

| Path | What it is |
|---|---|
| `src/` | The site, in pieces (styles, markup, data, core code, stages 2 to 9, start-up). Edit these. |
| `src/manifest.txt` | The order the pieces are joined in. |
| `dist/hereafter.html` | The built, single-file site. Never edit it by hand; it is what gets published. |
| `CLAUDE.md` | Working rules and the workflow for every change. Read this first. |
| `docs/HANDOFF.md` | How the site and its code work, and what changed when. |
| `docs/ROADMAP.md` | What to do next, in order. |
| `docs/CONTINUE.md` | How work continues in the claude.ai project (short). |
| `docs/brief/` | The improvement brief (five files) that the roadmap was built from. |
| `src/features/` | Saved work (export, import, undo, storage warning), written as its own pieces. |
| `tools/check-savedwork.mjs` | Checks saved work in a browser (`npm run check:savedwork`). |
| `tools/check-journeys.mjs` | Journey checks with real clicks (`npm run check:journeys`). |
| `tools/shots.mjs`, `tools/png.mjs` | Compares scene illustrations with the last commit (`npm run shots`). |
| `tools/check.mjs` | Checks: quotations against the play text, then every view and scene in a browser. |
| `tools/build.mjs` | Joins `src/` into `dist/hereafter.html` (`npm run build`). `npm run verify` checks the built page is up to date. |
| `tools/from-artifact.py` | Turns a saved copy of the live artifact into a plain page, for comparing with `dist/hereafter.html`. |

## Checking a change

```
npm install        # first time only (installs Playwright)
npm run check      # builds dist/hereafter.html from src/, then checks it
```

`npm run check` also runs the journeys (real clicks through the main routes; `npm run check:journeys` runs them alone).

To check saved work (export, import, undo, blocked storage): `npm run check:savedwork`.

To compare every scene illustration with the last commit (still and mid-animation): `npm run shots`. It exits 1 and writes before/after/diff images if any scene changed.

GitHub runs verify, check and check:savedwork on pushes to main and on pull requests.

To rebuild without checking: `npm run build`. To confirm `dist/` is up to date: `npm run verify`.

The check confirms every quotation (bank, organisers, Step by step, Trace, paragraph builder) appears in the embedded play text. It then opens every view and all 29 scenes at 1280px and 390px, looking for console errors, horizontal scroll and missing illustrations. Expected: all quotations fine; 29 of 29 scenes show their illustration, and 22 of them animate.

## Versions

Each published version is a commit. Add a row here whenever the live artifact is republished.

| Live version | Date | Commit | What changed |
|---|---|---|---|
| 51 | 11 Oct 2026 | `838a5e5` | Baseline: the page as live before the repository existed (Stage 9, the Bindery) |
| 54 | 15 Oct 2026 | `5a44caa` | Editorial corrections and game-marking fixes; checks added |
| 55 | 15 Oct 2026 | `5fa3727` | Published from the build (`dist/hereafter.html`); the page is split into `src/`. No visible change |
| 56 | 16 Oct 2026 | `e31df2b` | Saved work (Phase 3): save or move my work to a file or as text, import with preview and undo, and a storage-blocked warning. Declares the `downloads` capability |
| 57 | 16 Oct 2026 | `9fd4375` | Editorial pass (Phase 1 follow-up): over-confident claims hedged or attributed, AO guide separates AQA wording from classroom advice, Macbeth's courage acknowledged in the graces, Holinshed and Basilikon Doron wording corrected. Wording only |
| 58 | 16 Oct 2026 | `5971251` | Phase 4 bug fixes: search Enter, phone glosses, Play tab remembers linked scene, bad Step by step addresses. Published live 16 Oct |
| 59 | 17 Oct 2026 | `3a7f65c` | Extract practice no longer offers a model explosion for very short lines ("When?", "Now.", "Ay."); also carries the invisible clean-ups from PRs #11 and #12. Published live 17 Oct |
| 60 | 17 Oct 2026 | `ec03d54` | Extract practice: "Stuck in my throat." (2.2) now offers model 9b, and pupils' own explosions are no longer offered as a model. Published live 17 Oct |
| 61 | 17 Oct 2026 | `0baf832` | Title page quick starts (Phase 5): a Start here list with Continue reading, Begin the play and Revise for a test, the suggested one filled red, on the first screen on laptops and phones. Published live 17 Oct |
| 62 | 18 Oct 2026 | `d8728e8` | Search (Phase 5): the toolbar Search is a search-box pill that opens search with the first letter typed; line results show speaker, act and scene and the lines either side; quotations open the exact line; whole-word matches first, accents ignored. Published live 18 Oct |
| 63 | 18 Oct 2026 | `107e885` | Place marker (Phase 5): in the Play tab a slim strip under the toolbar shows the act, scene and current speaker once the scene's text has scrolled under it. Published live 18 Oct |
| 64 | 18 Oct 2026 | `84e49aa` | Play reader (Phase 5): selecting words shows a toolbar (Gloss, Copy with reference, Save, Find across the play); copies read ‘text’ (Speaker, act.scene); focused and jumped-to lines stay clear of the toolbar and place marker. Published live 18 Oct after Daisy's yes |
| 65 | 18 Oct 2026 | `564bad8` | Phone menu and test session (Phase 5): below 641px a Menu button replaces the swipe row and the header is shorter, so Start here shows on short phones; a new quick start, “I have a test soon”, opens a fifteen-minute session in the Organiser (Do Now, cover and recall, one next step); new saved-work key `lf9-soon`. Published live 18 Oct after Daisy's yes |
| 66 | 18 Oct 2026 | `12ea83a` | Phone header: the divider beside the wordmark no longer cuts across the school crest (the crest's negative margin was sized for the old gap). Published live 18 Oct after Daisy's yes |
| 67 | 18 Oct 2026 | `9eb9bdc` | Small fixes (PR #30): fonts no longer block first paint; no sideways scroll at 320px (title page and Extract picker); exam wording matched to the reference files (Step by step plan 8 min and check 5 min; Meaning and Feeling lenses carry AO1 and AO2; two sentence starters reworded). Published live 18 Oct after Daisy's yes |
| 68 | 19 Oct 2026 | PR #32 | Reading preferences and First reading (Phase 5), Published live 19 Oct after Daisy's yes: the Display button becomes Settings, a panel with four quick set-ups (First time through, Revising for GCSE, Plain and steady, On the board), class, Read at, Recall, display choices and Present; and a spoiler-safe First reading mode that covers later events in the Play, Timeline, People, Quotes, Trace, Prophecies, Arcs and Search until the pupil has read up to them. New keys `lf9-first`, `lf9-reach`; journeys J13 and J14 |
| 69 | 19 Oct 2026 | `44318a5` | Saving and Find and fix fixes (outside review, 19 Oct): imported Find and fix scores are checked and escaped; the saved best takes wrongly flagged sentences off; saving a quotation says Saved, Already saved, Couldn’t save or list full through one shared save; My quotations warns from 180 and refuses at 200, and the import says what did not fit; the ribbon waits for the page to draw; `npm run check` now fails on a missing view, a still scene or a wrong quotation scene. Published live 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 70 | 19 Oct 2026 | `4b90cea` | Read it in the play and Your trail (Phase 5): each quotation bank card has a Read it in the play button that opens the exact line in the Play tab, and a Your trail row at the top of each page lists up to six places visited in this tab, so a tap goes back to one at the same place. Published live 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 71 | 19 Oct 2026 | PR #36 | Scene index with the art and timeline moments (Phase 5): on the Play tab, a Choose by picture button opens small pictures of the 29 scenes, grouped by act, and First reading shows unread scenes as blank leaves; the 24 timeline moments are now labelled as moments, not scenes, so the labels match what is on the page. Escape closes the picture panel first, and the timeline buttons say Open the moment. Published live 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 72 | 19 Oct 2026 | `f40bdc7` | Live from 19 Oct 2026 after Daisy's go-ahead: Undo after removing a quotation from My quotations; the import and the page use one rule for the same quotation (words and scene) |
| 73 | 19 Oct 2026 | PR #38 | Phone Menu groups fold open on tap; no sideways scroll in Present on phones; bigger labels and tap targets on phones. Published live 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 74 | 19 Oct 2026 | PR #39 | A Next step at the end of each scene in the Play tab: one suggested tool for that scene, with a line on why, and a fold-out of three short parts: Understand (a question to check yourself against), Think (an open question to argue about, with no single right answer) and Remember (one quotation, to cover, find in the scene or save). Settings > How much help has a Content notes setting, off by default, that puts a short note without spoilers before five of the most distressing scenes. Published live 19 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 75 | 19 Oct 2026 | PR #42 | No sideways scroll at 360px and 320px at the largest text sizes, and bigger tap targets on phones (Phase 5: Your trail, Context dots, act labels). Published live 20 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 76 | 21 Oct 2026 | PR #43 | Bigger tap targets on phones: the play reader's scene numbers and People's On stage boxes are 44px. Published live 21 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 78 | 21 Oct 2026 | PRs #45, #46, #47 | One combined build of main (v77) plus the footer privacy note (#45), the "Kept in this browser" note with Export a copy (#46) and First reading for the title-page games (#47). Published live 21 Oct 2026 after Daisy's go-ahead ("all live"; downloads permission unchanged) |
| 77 | 21 Oct 2026 | PR #44 | First reading covers the title page (lede, Who's who, Context links, line of the day, the Five acts pyramid) and the Context tab (cards behind a cover, How to use it and Practise). Published live 21 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 79 | 21 Oct 2026 | PRs #50, #51 | One combined build of main (v78) plus the "Now use it" transfer task after every game (#50) and First reading for the Organiser, Games, Workshop, Flashcards, Explosions, Word hunt and secrets (#51). Published live 21 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 80 | 21 Oct 2026 | `a7fae65` | Rival readings at 1.2, 1.5, 3.1 and 5.5; Weigh the evidence in Quotes. Published live 21 Oct 2026 |
| 81 | 21 Oct 2026 | PR #53 | Interpretation clinic in Quotes; Diagnose the line asks for the effect of the exact words; Hidden fours accepts a defended group; untimed options for Against the clock and the Banquet; Draft, revise, compare in Plan. Published live 21 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 82 | 22 Oct 2026 | PR #54 | What the paraphrase loses (1.3), Persuasion in 1.7, Scene hinges (2.2, 2.3, 3.4, 4.1, 4.3, 5.1) in the Read view. Published live 22 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 83 | 22 Oct 2026 | PR #55 | Extract and whole play (GCSE, 3.4), Closed-book precision (GCSE, Know) and Year 9 way in (1.5, 1.7: Who wants what, Untangle a sentence). Published live 22 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 84 | 22 Oct 2026 | PR #57 | Read view tasks (Rival readings, paraphrase, Persuasion, Scene hinges) are now collapsible and closed by default. Published live 22 Oct 2026 (downloads permission unchanged) |
| 85 | 22 Oct 2026 | PR #59 | Commonplace burst icon on the "Explode the quote" buttons. Published live 22 Oct 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 86 | 15 Nov 2026 | PR #60 | Remembered line, new question (GCSE Know view) and Does the plan hold together? (Plan view); CI runners pinned to ubuntu-24.04. Published live 15 Nov 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 87 | 21 Nov 2026 | PR #62 | Lay on, Macduff: each question's options are shuffled, so the answer is no longer usually B. Published live 21 Nov 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 88 | 2 Dec 2026 | PR #61 | Classroom group card (3.4, 1.7), False friends (Read view, nine scenes) and Set the question (GCSE Read, 1.7, 2.2, 3.4, 5.1), with main's Lay on, Macduff shuffle merged in. Published live 2 Dec 2026 after Daisy's go-ahead (downloads permission unchanged) |
| 89 | 2 Dec 2026 | PR (consistency set) | Classroom: Board mode joins Full screen, Copy text and Print, the same four controls in the same order as Commonplace and Reckoning; Escape or Leave board mode returns. Published straight to the live link (small, low-risk; downloads permission unchanged) |
| 90 | 2 Dec 2026 | PR #66 | Header and toolbar set, matching Commonplace and Reckoning: the Menu button takes over from the tabs at 1100px and under (was phones only), at the right of the masthead on tablets; the hint after Read at shows only while the toolbar fits on one row; the Settings panel opens rightwards when the toolbar wraps, instead of running off the page. Toolbar lettering unchanged (the other sites now match it). Published straight to the live link (downloads permission unchanged) |
| 91 | 7 Dec 2026 | PR #67 | Through the year: on set days a small trim hangs below the masthead. Advent lights 1 to 24 Dec (one more blood-red bulb lit each day; today's bulb opens a moment from the play, with earlier doors), holly and ivy, then a Christmas card, Hogmanay (31 Dec, 1 Jan) with a lump of coal, Halloween bats, Guy Fawkes' lantern, a heart and dagger for Valentine's and a quill for Shakespeare's birthday, each with an exact line from the play; holly on the title plate and slow snow on the endpaper at Christmas. Hidden while the menu or a panel is open; still under Calmer motion and reduced motion. Tested on the test link first, then published live with Daisy's yes (downloads permission unchanged) |
| 92 | 11 Dec 2026 | live 1796995290-e80c | Names and wayfinding like the sister sites (cross-site set A): the tabs and the tools strip each fit one row on a laptop (1101 to 1399px), Step by step joins the title page's Start here card, the Menu groups read Learn the play, Practise, The exam, Teach, and How to use opens with "Choose your year and how much to show". |
| 93 | 11 Dec 2026 | live 1796995599-48ba | AQA set (cross-site set E): the AO guide (GCSE) ends with Before you finish, six questions for the last minutes, including extract and whole play, AO4, and leaving 50 minutes for the novel. |
| 94 | 11 Dec 2026 | live 1797008242-356a | Small fixes (cross-site set F): a viewport tag in the page head, for when the page is hosted on the school website. |
| 95 | 12 Dec 2026 | live 1797096162-143d | Comfort settings (cross-site set C, part 1): Bigger buttons in Settings (`lf-big`), so all four sites offer the same spacing, contrast and button choices. |
| 96 | 12 Dec 2026 | live 1797103748-be7e | Lighting row like the sister sites: Auto, Fair day (“So foul and fair a day”) and Thick night (“Come, thick night”), replacing the Thick night button; the choice is kept (`lf-theme`). |
| 97 | 12 Dec 2026 | live 1797108947-ebcc | The advent lights fit on phones: the side ornaments hide and the page sits a little lower so the bulbs clear the cover. |
| 98 | 12 Dec 2026 | live 1797109890-9325 | Set C part 2: quotation cards end Keep, Copy as on the sister sites; every game and game group says what it trains. |
| 99 | 12 Dec 2026 | live 1797110666-88a2 | Set D: board names match the sister sites (A line, Explode a line, Timer) and a new Hinge question board. |
| 100 | 12 Dec 2026 | live 1797111713-e498 | Advent lights on phones: a few glow at a time (no wave), and the end pieces and the page no longer overlap the bulbs. |
| 101 | 16 Dec 2026 | live 1797423305-9b38 | Phones: today's advent light has a bigger tap area (the bulb does not move). |
| 102 | 16 Dec 2026 | live 1797427294-f7b9 | Phones: AO chips, Step by step AO tags, fold headings and the Resources Watch links are at least 24px to tap; new shared check `check:a11y`. |
| 103 | 22 Dec 2026 | live 1797903483-1e3e | Arcs: Night and day, a woodcut of the light in all 29 scenes, with a dagger where somebody is killed. |
| 104 | 22 Dec 2026 | live 1797908248-6db7 | Menu, Search and Top always in reach; Next step at the foot of every main page; Arcs charts shaded between the lines; seven scene buttons to a row on phones. |
| 105 | 22 Dec 2026 | live 1797908397-82d7 | The small AO buttons are a pixel taller, so they never measure under 24px on a phone. |
| 106 | 23 Dec 2026 | live 1798023987-6a07 | Woodcuts for Fleance, Lady Macduff, Donalbain and all 19 games; the people map redrawn, with a layout for phones; Step by step opens on a stair up to Duncan’s door; quotation cards, Plan and Prophecies laid out again; Who said it? shows a woodcut beside each name; the quotation stays in view while exploding it; plainer headings; ruled boxes in place of coloured edge stripes. |
| 107 | 24 Dec 2026 | live 1798132989-f765 | Stage it: direct six moments on a woodcut stage and see what each choice does; the exam set out as a 1623 half-title on the AO guide; a line in Folio spelling over every page; woodcuts in the Menu. |
| 108 | 25 Dec 2026 | live 1798159031-f8c0 | Shorter pages: the extract stays beside its task, one step at a time; the 19 longest scenes in named beats; Step by step shows one job at a time; a person in four tabs; an index of words in the Word explorer; smaller tools folded on the AO guide, Quotes, Organiser and Plan; a shorter title page. Labels in Folio small capitals. |
| 109 | 25 Dec 2026 | live 1798159812-62ad | Desktop scale: type about an eighth smaller from 1101px, the page as wide as before (wider on a big screen), headings beside their introductions, a shorter header. Brief candles, a daily puzzle: name the scene from six clues. Who knows what? at 1.6, 2.3, 3.4, 4.3 and 5.1. Context cards in two columns on a laptop. |
| 110 | 25 Dec 2026 | live 1798160637-a77c | Creatures: a woodcut bestiary in Context, with a scene's creatures in its margin. Print shop: set a line as a poster with a woodcut and a reason, print it or save it. Birnam Wood marches on the title page. |
| 111 | 25 Dec 2026 | live 1798161495-0478 | Class quiz: three pictures on the board give every pupil the same ten questions. Teach a scene, with three sheets to print. 38 corrections from a read-through of what was there, and plainer wording. |
| 112 | 25 Dec 2026 | live 1798178108-ff5c | Games with pictures and movement: a duel in Lay on, Macduff, scales in More or less?, a candle in Against the clock, tables that fill in Banquet, a working insult machine; a list of mistakes to look at again, and a round that starts with them; likelier wrong answers in Old words. 230 lines reworded or corrected, and four games that could mark a right answer wrong put right. Arcs no longer starts with a gap on a computer. |
| 113 | 25 Dec 2026 | live 1798194900-dd06 | 107 new woodcuts: one for each step of ten motifs on Trace and one for every quotation in the bank, also on flashcards and in Explode. New game, Read the picture. Workshop: Mark an answer, and A whole essay opened a paragraph at a time. The Plan page shows its scene, the Organiser shows the crown act by act, and on a phone Menu sits beside the title |
| 114 | 25 Dec 2026 | live 1798195420-7d1f | Classroom tools stand in five groups (Plan, Start, Talk, Check, Run). A five-minute starter for every scene, with a candle for a timer. Two teams, a tug of war for the crown. New game, Order the night. Finish the quotation offers wrong words that would fit, and asks why Shakespeare’s word is the better one |
| 115 | 25 Dec 2026 | live 1798195690-5604 | Arcs: the body count drawn in three bands (seen, heard, told), and Said again, ten words that travel between characters. |
| 116 | 25 Dec 2026 | live 1798196361-d4c6 | Workshop: Make a claim, six exam questions with a dial from might to proves. New game, At Hell Gate. Seven more days on the title page, from Twelfth Night to Bartholomew Fair. |
| 117 | 25 Dec 2026 | live 1798197431-771e | The Play: 87 margin notes that stand beside their lines, reading tools folded on a phone, long glosses that wrap; five questions, each harder than the last, for twelve scenes, with a siege ladder to climb; a fifty-minute cover lesson that runs itself, with a plan to print |
| 118 | 25 Dec 2026 | live 1798213111-b489 | All 29 scene pictures recut with graver’s lines, floors and stonework; Birnam Wood moves along the foot of the pages; the phone’s scene index shows one act at a time; arrow keys and focus kept after every redraw; any page prints clean; Choose eight, a new Quotes tool; shorter introductions |
| 119 | 25 Dec 2026 | live 1798213682-ea4c | False witness, a new game; a heading for each act, numbered as the First Folio does it; hatched margins in night scenes; eight scene pictures that move when touched; Take the whole speech; a candle that burns down beside the exam clock; Finish the line is said aloud first at Study and Stretch |
| 120 | 25 Dec 2026 | live 1798214365-0ea0 | Fresh look at every page: the Resources numbers became a bookshelf, Paragraph builder a ruled page, Step by step headings gained a stair, and on a phone Trace opens on its thread and Arcs lists people two to a line. Five more secrets, and typed secrets work from Search. Styles nothing used taken out. |
| 121 | 25 Dec 2026 | live 1798215585-9655 | Readers, a new Context tab: seven people who really argued about the play, 1765 to 1904, as cut-paper portraits. Within earshot, a game about asides and soliloquies played with chessmen. Fifteen corrections to the round’s new notes after a second reading against the play, and about thirty-five sentences rewritten. |
| 122 | 25 Dec 2026 | live 1798215907-d068 | Word help: at Story and Study a hard word in the guide’s own sentences has a dotted line, and pressing it gives a plain meaning. |
| 123 | 25 Dec 2026 | live 1798216516-3c3f | The drum, a new game: find the beat in a line and it becomes a castle wall. Printing: nothing prints half-built, cover lessons fit one side, the scene at a glance uses two sides, Step 4 is 13 pages shorter. |
| 124 | 25 Dec 2026 | live 1798288245-f6bb | Three for today: three lines from memory each day, and a seed bed that grows with them. It saves one new thing (`lf9-three`), which Export and Import carry. Daisy's yes, 26 Dec. |
| 125 | 25 Dec 2026 | live 1798289800-da3f | The same inky edge on every picture, small ones and Birnam Wood included. Horses redrawn in the bestiary, 2.4 and 3.1, and Macbeth's hair now stands on end like hair. |
