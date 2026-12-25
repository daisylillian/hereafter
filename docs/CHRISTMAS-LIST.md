# Christmas round (started 25 December 2026)

Daisy asked for as much improvement as possible, on every front, in one long session, and for the list to keep growing. This file is the list and the "what is next" note. Tick things here as they go live; `docs/ROADMAP.md` keeps the older plan.

**What is next:** the first item below without a tick. Changes that save nothing new go live once checked. Anything that adds or changes saved work waits on the test link.

## Round one
- ☑ Shorter pages: the extract beside its task, long scenes in beats, Step by step one job at a time, a person in four tabs, an index of words, folded tools on the AO guide, Quotes, Organiser and Plan, a shorter title page
- ☑ Labels in Folio small capitals, not a typewriter face
- ☑ Desktop scale (Daisy asked, 25 Dec): `src/styles/44-scale.css`
- ☑ **Brief candles**, a daily puzzle
- ☑ **Who knows what?** at 1.6, 2.3, 3.4, 4.3 and 5.1: what is said in public, what each person knows, what we know
- ☐ A woodcut **Bestiary**: the play's creatures, the lines they come in, and what each might do there
- ☐ The **Print shop**: a pupil makes a broadside from a line, a woodcut, a border and a reason
- ☐ **Birnam Wood** walks towards Dunsinane as the 24 moments are opened
- ☐ A folded teacher's note for each major scene
- ☐ Printable sheets: a scene at a glance, a rehearsal script, a debate sheet
- ☐ **Class word**: three words on the board set the same tasks for everybody
- ☐ **Three for today** and a revisit list (saved work: test link)
- ☐ A literary accuracy review of what is new and what was there before

## Round two
**Learning and exam**
- ☐ Try before the reveal: write a line, then see the model
- ☐ By heart: a quotation that loses a word at a time until it is known
- ☐ Mark an answer: three short answers to the same question, put in order, then matched to AQA's levels
- ☐ A whole essay, planned and annotated, that opens a paragraph at a time
- ☐ Same words, different mouth: echoes between characters (‘fair is foul’ and ‘so foul and fair’)
- ☐ Shown, heard or reported: which violence we see, and why the rest is told
- ☐ Methods by scene: what Shakespeare is doing here, and three to name with confidence
- ☐ Interpretation dial: soften or strengthen a claim (might, suggests, insists) and see what it now has to prove
- ☐ The question under the question: turn any exam wording into a claim you can argue

**Games**
- ☐ A two-team game for the board
- ☐ Order the night: put 2.1 to 2.3 back in order, with the bell, the knocking and the owl
- ☐ Finish the line, spoken: say it, then see it
- ☐ Mystery cards: five clues to a moment, drawn as woodcuts

**Teachers**
- ☐ Five-minute starters, one for each scene
- ☐ Lesson links: a scene, a board and a task in one address
- ☐ Cover lesson: a self-running 50 minutes on one scene
- ☐ Questions that go up in difficulty for each major scene

**Fun, seasons, repeat visits**
- ☐ Twelfth Night, Candlemas, Beltane, St Bartholomew's Fair and All Hallows on the title page, in the same small way as Advent
- ☐ The Porter opens more doors: who else would he let in, and why
- ☐ A candle that burns down beside a timed answer
- ☐ Weather that follows the play: the page's edge darkens a little at night scenes
- ☐ More secrets, each with a line to learn inside it
- ☐ Insults and compliments: build one only from words in the play

**Look, art, motion**
- ☐ A drop cap woodcut for each act
- ☐ Motif pictures that change across the play: the crown, the candle, the hands
- ☐ Decorated end-pieces between sections, in place of plain rules
- ☐ A look over every drawing at full size, mending the weakest
- ☐ Scene pictures that answer to one touch where the scene turns on a gesture

**Finding your way, phones, reach**
- ☐ On a phone, Menu beside the title so that the page starts sooner
- ☐ One or two lines of introduction on a phone, not four
- ☐ A long phrase with a gloss wraps like ordinary text on a phone (3.4, ‘Tis better thee without’)
- ☐ Arrow keys on every row of tabs
- ☐ Hear a whole speech, with the line marked as it is read

**Under the bonnet**
- ☐ Fold stage patches into the functions they patch, one stage at a time
- ☐ Drop styles that nothing uses
- ☐ Read every line of pupil copy again for clichés, slogans and anything vague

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
