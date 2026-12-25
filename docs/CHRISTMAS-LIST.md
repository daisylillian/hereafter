# Christmas round (started 25 December 2026)

Daisy asked for as much improvement as possible, on every front, in one long session, and for the list to keep growing. This file is the list and the "what is next" note. Tick things here as they go live; `docs/ROADMAP.md` keeps the older plan.

**What is next:** the first item below without a tick. Changes that save nothing new go live once checked. Anything that adds or changes saved work waits on the test link.

## Round one
- ☑ Shorter pages: the extract beside its task, long scenes in beats, Step by step one job at a time, a person in four tabs, an index of words, folded tools on the AO guide, Quotes, Organiser and Plan, a shorter title page
- ☑ Labels in Folio small capitals, not a typewriter face
- ☑ Desktop scale (Daisy asked, 25 Dec): `src/styles/44-scale.css`
- ☑ **Brief candles**, a daily puzzle
- ☑ **Who knows what?** at 1.6, 2.3, 3.4, 4.3 and 5.1: what is said in public, what each person knows, what we know
- ☑ A woodcut **Bestiary**, now the Creatures tab in Context: the play's creatures, the lines they come in, and what each might do there
- ☑ The **Print shop**: a pupil makes a broadside from a line, a woodcut, a border and a reason
- ☑ **Birnam Wood** walks towards Dunsinane as the 24 moments are opened
- ☑ **Teach a scene** (Classroom): a page for each of sixteen scenes
- ☑ Printable sheets: the teaching page, a scene at a glance, a rehearsal script by beat
- ☑ **Class quiz**: three pictures on the board give every pupil the same ten questions
- ◐ **Three for today** (saved work): built, on the test link until Daisy says yes. Its pieces are marked `#test` in `src/manifest.txt`; `node tools/test-build.mjs` makes the page. To put it live, take the marks off and drop the two “until it goes live” conditions in the checks
- ☑ A literary accuracy review: 38 corrections. The rest (stages 5, 6, 9, 10 and 11, `stageit.js`, core 06, 10 and 11) read on Christmas Day: one more correction

## Round two
**Learning and exam**
- ☑ Try before the reveal: write a line, then see the model
- ☑ By heart: Memorise, on the Organiser, already takes a word away at a time
- ☑ Mark an answer: three short answers to each of two questions, checked, matched to AQA's level words, and given a next step
- ☑ A whole essay, planned and annotated, that opens a paragraph at a time
- ☑ Same words, different mouth: echoes between characters (‘fair is foul’ and ‘so foul and fair’)
- ☑ Shown, heard or reported: which violence we see, and why the rest is told
- ☑ Methods by scene: what Shakespeare is doing here, and three to name with confidence
- ☑ Interpretation dial: soften or strengthen a claim (might, suggests, insists) and see what it now has to prove
- ☑ The question under the question: turn any exam wording into a claim you can argue

**Games**
- ☑ Improve the games already there (Daisy, 25 Dec): feedback that teaches, woodcuts, clearer starts and ends
- ☑ A two-team game for the board
- ☑ Order the night: put 2.1 to 2.3 back in order, with the bell, the knocking and the owl
- ☑ Finish the line, spoken: say it, then see it
- ☑ Read the picture: a woodcut, and which line or moment it shows

**Teachers**
- ☑ Five-minute starters, one for each scene
- ☐ Lesson links: a scene, a board and a task in one address (waits until the site is on the school’s own address: a claude.ai link can’t be relied on to carry the part after #)
- ☑ Cover lesson: a self-running 50 minutes on one scene
- ☑ Questions that go up in difficulty for each major scene

**Fun, seasons, repeat visits**
- ☑ Twelfth Night, Candlemas, Beltane, St Bartholomew's Fair and All Hallows on the title page, in the same small way as Advent
- ☑ The Porter opens more doors: who else would he let in, and why
- ☑ A candle that burns down beside a timed answer
- ☑ Weather that follows the play: the page's edge darkens a little at night scenes
- ☑ More secrets, each with a line to learn inside it
- ☑ Insults and compliments: build one only from words in the play

**Look, art, motion** (Daisy, 25 Dec: keep pushing pictures, movement and layout in every batch)
- ☑ A woodcut heading for each act, numbered as the First Folio does it
- ☑ Motif pictures that change across the play: 62 woodcuts, one for each step of ten motifs; 45 more, so every bank quotation has one
- ☑ Decorated end-pieces between sections, in place of plain rules
- ☑ A look over every drawing at full size, mending the weakest
- ☑ Scene pictures that answer to one touch where the scene turns on a gesture

**Finding your way, phones, reach**
- ☑ On a phone, Menu beside the title so that the page starts sooner
- ☑ One or two lines of introduction on a phone, not four
- ☑ A long phrase with a gloss wraps like ordinary text on a phone (3.4, ‘Tis better thee without’)
- ☑ Arrow keys on every row of tabs
- ☑ Hear a whole speech, with the line marked as it is read

**Under the bonnet**
- ☐ Fold stage patches into the functions they patch, one stage at a time
- ☑ Drop styles that nothing uses
- ☑ Read every line of pupil copy again for clichés, slogans, repetition and anything vague; clear at Story, Study and Stretch alike (Daisy, 25 Dec)

## Where things are (25 Dec)
| What | File |
|---|---|
| Beats: titles and rows | `src/content/09-beats.js`, drawn by `src/features/beats.js` |
| Extract beside its task | `src/features/extractsteps.js` |
| Step by step, one job | `src/features/onejob.js` |
| Folded tools, Plan's tabs on a phone | `src/features/folds.js` |
| People tabs | `src/core/04-people.js` (`PPTABS`) |
| Word index | `src/stages/stage8.js` (`w8vGo`) |
| Styles for all of these | `src/styles/41-steps.css` |
| Labels (`--f-lab`, `--f-num`) | `src/styles/01-base.css`, `src/styles/40-lettering.css` |
| Desktop scale and page width | `src/styles/44-scale.css` |
| Brief candles | `src/content/10-candles.js`, `src/features/candles.js`, `src/styles/42-candles.css` |
| Who knows what? | `src/content/11-knows.js`, `src/features/knows.js`, `src/styles/43-knows.css` |
| Creatures | `src/content/12-beasts-art.js`, `src/content/13-beasts.js`, `src/features/beasts.js`, `src/styles/45-beasts.css` |
| Print shop | `src/features/printshop.js`, `src/styles/46-printshop.css` |
| Birnam Wood | `src/features/wood.js`, `src/styles/47-wood.css` |
| Class quiz | `src/features/classquiz.js`, `src/styles/48-classquiz.css` |
| Teach a scene and its sheets | `src/content/14-teach.js`, `src/features/teach.js`, `src/styles/49-teach.css` |
| Three for today (test link) | `src/features/three.js`, `src/styles/50-three.css`, rules in `src/features/savedwork.js` |
| Woodcuts for motifs and quotations, Read the picture, the crown on the Organiser | `src/content/15-plates.js`, `src/content/16-plates-quotes.js`, `src/features/plates.js`, `src/styles/52-plates.css` |
| Mark an answer, A whole essay | `src/content/17-essay.js`, `src/features/essay.js`, `src/styles/53-essay.css` |
| Classroom groups, starters, two teams | `src/content/18-starters.js`, `src/features/board.js`, `src/styles/54-board.css` |
| Order the night; better wrong answers (`GAPALT`) | `src/content/18-starters.js`, `src/features/night.js`, `src/styles/54-board.css` |
| Deaths seen, heard or told; Said again | `src/content/19-echo.js`, `src/features/arcsmore.js`, `src/styles/55-arcsmore.css` |
| Make a claim | `src/content/20-claims.js`, `src/features/claims.js`, `src/styles/56-claims.css` |
| At Hell Gate | `src/content/21-gate.js`, `src/features/gate.js`, `src/styles/57-gate.css` |
| Margin notes in the Play; reading tools folded on a phone | `src/content/22-margin.js`, `src/features/margin.js`, `src/styles/58-margin.css` |
| Five questions up the wall (the Play and the Classroom) | `src/content/23-ladder.js`, `src/features/ladder.js`, `src/styles/59-ladder.css` |
| Cover lesson | `src/features/cover.js`, `src/styles/60-cover.css` |
| Birnam Wood at the foot of a page | `src/features/birnam.js`, `src/styles/61-birnam.css` |
| The keyboard’s place, arrow keys on tabs | `src/features/keepfocus.js`, `src/features/tabkeys.js` |
| Printing any page; high contrast | `src/features/paper.js`, `src/styles/62-print.css` |
| Choose eight (Quotes) | `src/content/24-eight.js`, `src/features/eight.js`, `src/styles/63-eight.css` |
| Days on the title page | `src/features/year.js` (`YR12`, `YR_ORDER`, `YR_WIN`, `YR_SOLO`), `src/styles/34-year.css` |
| Pictures, movement and reviews in the games | `src/features/gamestage.js`, `src/styles/51-gamestage.css` |

## Round three: a fresh look at every page
- ☑ Resources as a bookshelf, Paragraph builder as a ruled page, a stair on each step, People's traits two to a row, phone starts for Trace and Arcs
- ☑ **Readers** in Context: Johnson, Lamb, Hazlitt, De Quincey, Siddons, Coleridge and Bradley disagree, and the pupil finds the lines
- ☑ **Within earshot**: asides, soliloquies and who hears them, with chessmen
- ☑ A count of repeated sentence shapes in our own prose, and a rewrite of the worst
- ☑ A second reader for this round’s new notes: 15 corrections
- ☑ **Word help**: plain meanings for hard words in our own sentences
- ☑ **The drum**: the witches’ beat and Macbeth’s, as castle walls
- ☑ **Printing**: every sheet printed and looked at; blank boxes, half-empty pages and stray last lines gone
- ◐ The test link: Three for today (test version 1798215909-c9dd, 25 Dec) waits for Daisy’s yes. Saved-work checks run against a build with it in: all passed
