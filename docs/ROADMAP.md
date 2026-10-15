# Hereafter: roadmap

*Agreed 15 Oct 2026, after the first classroom trial. Source: the five-file improvement brief in `docs/brief/`, checked against the live page.*

**Aim:** improve Hereafter as much as we can while keeping everything that already works. That means preserving, adding, changing, streamlining and improving, not rebuilding. Every phase keeps all 29 scene illustrations, their animations, the folio look and the existing tools.

**Status key:** ☐ to do · ◐ in progress · ☑ done · ✕ decided against or parked

---

## Phase 1: Trust (correctness) ☑ *done 15 Oct, version 54*
- ☑ Fix the confirmed literary errors: the 1.3 murder claim, 5.1 "alone", the Freytag caption, prose = madness, misused "dramatic irony", Jacobean generalisations.
- ☑ Fix the game marking: Banquet "home table" scoring, the organiser asking for site numbers, the positional quotation checker.
- ☑ `tools/check.mjs`: all quotations checked against the play text, plus a smoke test of every view and scene.
- ☐ *Follow-up, small:* a wider editorial read for other over-confident claims. Label things as text fact / a character's claim / a reading / a staging choice / historical evidence, where that matters. Make the AO guide separate official marks from classroom heuristics.

## Phase 2: Saved work and the move to the school website (P0) ☐ *next*
*Why it is urgent:* saved work lives in each browser **for one web address**. When Hereafter moves to the school website, pupils lose their ticks, drafts, saved quotations and scores unless they can carry them over.
- ☐ **Export my work** (one file) and **Import my work**, covering every `lf-…lf9-` key. Never silently overwrite: show what will change first.
- ☐ A version number on saved data, and a safe message when storage is blocked.
- ☐ Optional: a printable "my notebook" (saved quotations, drafts).
- ☐ Before going public: confirm with school that the Arden edited text and glosses can be published. Find out how the school website will host the page (an uploaded file or an embed). Decide whether the fonts must work offline.
- **Done when:** a pupil can export from the artifact link and import on the school site with nothing lost.

## Phase 3: Safety net (P0) ☐
- ☐ Extend `tools/check.mjs` with key journeys: open a scene → gloss → quotation → trace → back; quiz feedback; save and restore a paragraph; reload and return; Step by step deep links; keyboard dialogue open and close.
- ☐ Screenshots of each scene's illustration to compare before and after a change.
- ☐ Optional: run the checks automatically on GitHub after each push.

## Phase 4: Wayfinding and streamlining (P1) ☐
*Partly done already: the Bindery groups the tabs into four, and the ribbon keeps your place.*
- ☐ **Visible search everywhere.** A result opens the exact scene and line or quotation.
- ☐ **Phone navigation:** a clearly labelled section menu instead of a faded, swipe-only row.
- ☐ **Title page quick starts:** Continue reading (the ribbon), Begin the play, Revise for a test.
- ☐ **One "next step" at the end of each scene,** with optional Understand / Think / Remember.
- ☐ **Spoiler-safe "First reading" mode** for Year 9, hiding later deaths, outcomes and arc endpoints until reached.
- ☐ **One Reading preferences panel.** Bring together Read at, Year 9/GCSE, Display, Clear, Calm and Present, with simple presets. Keep "how much help" separate from "how hard".
- ☐ Distinguish the 24 timeline "moments" from the 29 play "scenes" in labels.
- ☐ Bigger essential labels and tap targets (the 10–12px mono labels).
- **Done when:** a new pupil can find, read, revise or write without help, on a phone too.

## Phase 5: Teaching repairs (P1) ☐
- ☐ Every game ends with a short **transfer task** ("Now use what you noticed in one sentence").
- ☐ **Rival readings** at a few scenes (1.2 heroic or troubling; 1.5 authority or insecurity; 3.1 power or fear; 5.5 nihilism or exhaustion), with evidence for each.
- ☐ **Find evidence against your claim** and **best evidence of three**, in Quotes.
- ☐ **Interpretation clinic:** repair an over-confident claim ("Lady Macbeth controls Macbeth") with evidence for and against it.
- ☐ **Draft → one revision task → compare** in Workshop/Plan.
- ☐ Small game fixes: Diagnose the line asks for the effect of the exact words; Hidden fours accepts a defended alternative group; timed games keep an equally visible untimed option.
- ✕ *Kept as they are:* the Grade 4/6/8 labels (shown as guides) and Step by step's 3→4 / 4→5 purpose.

## Phase 6: Accessibility (P1) ☐
- ☐ Tabs: either complete the tab pattern (arrow keys) or use plain links with `aria-current`.
- ☐ Return focus after re-rendering, closing dialogues and checking quizzes. `Escape` closes everything.
- ☐ A faster keyboard route through the full play text (it currently has many focusable lines).
- ☐ "Hear it" reads whole speeches, not single verse lines.
- ☐ Quieter screen-reader announcements; keyboard equivalents for hover-only effects.
- ☐ A real test with a keyboard and a screen reader (NVDA/VoiceOver), done by a person.

## Phase 7: Connected learning, a pilot (P2) ☐
- ☐ **1.3 as the template:** Enter (the existing vignette) → read a short passage → decide what the witches predict and what Macbeth adds → compare two readings → find the exact words → connect forward (spoiler-aware) → two-sentence argument → revisit later.
- ☐ **Revisit queue:** "three things to revisit", spaced over days, in a different format each time.
- ☐ **Evidence notebook:** turn My quotations into saved thinking (claim, lines, counter-evidence, revised claim), usable in Plan and Workshop.

## Phase 8: Signature features (P2) ☐
- ☐ **Director's Table, 3.4:** two ghost-staging choices plus a short director's note on the audience's knowledge. It builds on the existing "director's choice" block. Trial it in a lesson before extending to 2.1 and 5.5.
- ☐ **"Who knows what?":** four moments (1.6, 2.2, 3.4, 5.1), each showing public claims, private knowledge and the audience's knowledge.
- ☐ **Motif evolution:** blood, sleep, darkness and others, showing changes of use with counter-evidence. Replace the pseudo-precise numbers in Arcs with qualitative markers.

## Parked (P3) ✕
The Museum of Macbeth, the Trial of Macbeth, a rhythm lab, extra set-piece illustrations, and a sound score. Sound is impractical in a computer room of 30. Revisit only after phases 2–7.

## Running throughout: tidy the code gradually ☐
- ☐ Fold each stage's patches into the code it patches while working on that feature, not all at once.
- ☐ Later: split into source files with a small build that joins them back into one `hereafter.html`. The first build must be identical to the live page.

---

## Trial and feedback
- ☐ Feed the Year 11 trial feedback sheets into this list. If pupils got lost, move Phase 4 ahead of Phase 5.
- ☐ After each phase, a short observed test: find the witches' prediction; place a quotation in context; find evidence *against* "Macbeth becomes fearless"; improve a paragraph; return to yesterday's work.
