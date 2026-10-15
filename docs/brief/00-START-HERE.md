# Hereafter — development brief and roadmap

**Purpose:** turn an already rich *Macbeth* resource into a coherent journey from reading → noticing → interpreting → retrieving → arguing. **Do not replace its character.** Keep the folio/woodcut aesthetic, telescope-and-microscope idea, red thread, marginalia, title, distinctive language, useful small discoveries, **all 29 existing scene illustrations/vignettes, their current animations, other established decorative motion**, and the existing tools. Treat the artwork and animation as assets to protect, not features to rationalise away.

**Use:** Treat these five Markdown files as one deduplicated backlog. P0 = correct/establish before expansion; P1 = next iteration; P2 = pilot after fundamentals; P3 = optional. A feature is complete when its learning purpose is demonstrable, not merely when a control works. The accompanying files contain implementation details and examples.

## Delivery sequence

| Phase | Priority | Ship | Acceptance test |
|---|---|---|---|
| 1. Trust | P0 | Correct known literary/quiz errors; remove misleading marking rules; check references; add regression tests | Same scene/quotation is accurate across reader, games, models and links |
| 2. Maintainability | P0 | Modularise source; centralise content IDs; build a **standalone HTML output** | Development uses maintainable modules; the distributable still opens on school devices; existing work survives |
| 3. Wayfinding | P1 | Four navigation families; visible search; home quick starts; relevant next steps; mobile navigation | New pupil can find, read, analyse, revise or write without guided tour |
| 4. Sound teaching | P1 | Distinguish reading depth/support/challenge; repair game incentives; improve quotation and writing sequences | Pupils independently generate, justify, revise and reuse ideas, not just pick answers |
| 5. Inclusive operation | P1 | Keyboard/focus, targets, speech feedback, mobile layouts, reading presets; saved-work export/import | Tasks can be finished with keyboard and on a phone; progress can be recovered |
| 6. Connected learning | P2 | One complete **1.3 pilot**; spaced revisit queue; evidence notebook; linked annotation | Student moves from passage to claim to counterevidence to later recall |
| 7. Signature work | P2–P3 | Three-scene Director's Table; four-moment knowledge map; optional rhythm/motif visualisations | Staging and visuals change *interpretation*, supported by text |

## Hard design rules

1. **Text before technique:** evidence and dramatic situation must anchor the activity. The site may offer interpretations, not pronounce them unquestionable.
2. **Require thought before reveal:** prefer *notice → predict → reveal → challenge* over instant model answers.
3. **Scaffold without lowering ambition:** reading accessibility, instructional help and conceptual challenge are separate controls.
4. **One meaningful next action per working area**; retain full catalogue for expert users.
5. **Preserve existing art and motion:** keep **every existing scene illustration and its animation**, plus established transitions, decorative effects and interactive visual discoveries, in the **default experience**. The current artwork is liked and does **not** need replacing, redrawing or homogenising. Decorative/atmospheric animation is welcome within reason, not an error to eliminate. Add new effects selectively; fix only demonstrable interference/performance issues; honour Calm and reduced-motion preferences. Avoid generic dashboards, heavy gamification or novelty AI feedback.
6. **Progress ≠ clicks:** separate exposure, accurate delayed recall and successful application; do not numerically certify interpretative mastery.
7. **Preserve existing features during refactor:** record baseline behaviour before changes; do not combine architectural migration with visual overhaul. Regression-test **all scene-by-scene animations, original illustrations, transitions, interactions and decorative effects** after each phase.

## Minimal student trial (before/after)

Recruit approximately five contrasting users (new reader, less fluent reader, high-attaining reader, phone user, teacher). Observe without coaching: find the witches' prediction; identify a quotation's context; find evidence *against* “Macbeth becomes fearless”; improve a paragraph; prepare a 10-minute banquet discussion; return to yesterday's work. Check **accuracy, independent completion, explanation quality, retrieval later**, not just clicks/time-on-site. Note real keyboard and screen-reader tests separately.

## Pilot: Act 1 Scene 3 (template, not wholesale redesign)

1. Enter: display the **existing** animated woodcut/vignette unchanged in the normal mode; keep the current atmosphere, with Calm/reduced-motion preferences and spoiler-safe text.
2. Read: short segment with selectively revealed glosses.
3. Decide: what do the witches predict, and what does Macbeth add himself?
4. Rehearse: contrast two readings of his response; avoid prescribing the answer.
5. Analyse: identify exact language before revealing a model.
6. Connect: later consequences only when spoilers are enabled.
7. Argue: two-sentence thesis with evidence and one possible objection.
8. Revisit: delayed retrieval in another format.

**Backlog split:** `01` teaching/editorial; `02` UX/accessibility/art; `03` architecture/testing; `04` feature pilots. Prove each small prototype works before scaling it to 29 scenes; **new visual work should complement, not replace, the current illustrations and animation**. P0/P1 improvements should take precedence over new P3 experiences.
