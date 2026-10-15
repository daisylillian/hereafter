# Hereafter — UX, accessibility, illustration and motion

**Aim:** preserve the scholarly-book identity, **the existing illustrations in all 29 scenes, their animations, and other decorative motion**, while reducing wayfinding effort. Clarify controls without redesigning the artwork or turning animated scenes into static pages.

## Information architecture and task flow — P1

- Replace the 16 equally prominent destinations with four navigational families, while keeping every tool discoverable: **Discover** (Timeline, Play, People, Context, Prophecies); **Explore** (Trace/themes/motifs, Arcs, Quotes/analysis); **Practise** (Organiser/recall, Games, Extract, Plan, Workshop, AO guide, Step by step); **Teach** (Classroom, Resources, Presentation). Labels can be tested with pupils.
- On home/folio keep personality but give immediate actions above the fold: **Continue reading**, **Begin the play**, **Revise for a test**; show last place and a short task-based entrance catalogue. A beautiful cover should open quickly.
- At the end of each scene put one primary next action with optional **Understand / Think / Remember** choices; let relevant local tools sit beside work rather than in a remote global toolbar.
- Make existing whole-play **Search** visible and universal. A search hit should open the exact relevant scene/line/extract or quotation, not just the parent view.
- Support **Read / Investigate / Practise** for a passage: clearer content/tool hierarchy, annotation/inquiry, retrieval/writing; preserve the user's place **and the existing scene illustration/animation** across switches. A simpler reading layout does not imply a static scene.
- Offer **research-trail breadcrumbs/history** (quote → line → motif → draft). Enable back to previous scroll position, selected line and unsaved draft. Shareable links should reproduce scene, passage, question, activity and sensible settings.
- Show 24 **editorial timeline learning units** versus 29 **full-text play scenes** explicitly, rather than calling both simply “scenes”.
- Spoiler-safe **First Reading**: optionally hide later deaths, interpretations, arc endpoints and prophecy outcomes until reached. Revision mode can reveal everything.
- Consolidate accessibility settings into a **Reading preferences** panel with plain-language presets (Comfortable, Focused, Classroom) plus advanced controls; avoid multiple unexplained overlapping modes.

## Small UI and mobile corrections — P1

- Make mobile navigation obviously expandable; the currently scrollable, partly faded tab row can hide destinations. Use a labelled section menu or clear horizontal affordance.
- Increase essential 10–12 px monospace labels and undersized targets; test on actual narrow screens and school laptops. Do not rely on users discovering a font-size control first.
- Keep at most one visual primary action in a local working area; use direct instruction wording in tasks, with historic phrasing mainly as flavour (e.g. `Dark mode · Thick night`).
- Give exact text selection and marginalia **anchored relationships**: selecting “scorpions” highlights its note via a fine red rule on wide screens, inline expansion on phones. Explain *which words* an interpretation derives from.
- Clarify what is available offline, where locally saved work resides and how to export/import it; consider a compact printable summary of notebooks and quotes.
- Resources should present a **watch/read/listen for X** question and short return task; Classroom should save a prepared lesson sequence with a working student deep link.

## Accessibility acceptance checks — P1

- Decide between conventional navigation links with `aria-current` and a genuinely implemented tabs pattern (appropriate arrow keys, focus rules, roles). Avoid partial tab semantics.
- The full play currently has many focusable text rows and glosses: provide a more efficient keyboard strategy such as an explicit select-line mode or roving focus.
- After rerender, navigation, quiz checks and dialogue close, restore logical focus; manage dialogue opener/return, `Escape`, labelling and scroll without disorienting users.
- Keep status announcements succinct; verify timers and whole-page live regions don't create screen-reader chatter.
- Reading-ruler/candle effects should be operable with keyboard or have a usable equivalent; no meaning conveyed solely by hover or colour.
- Check touch target sizes (WCAG 2.2 minimum generally 24×24 CSS px with exceptions; favour larger common controls), high-contrast themes, scalable type, reduced motion, charts' text alternatives, and usability with VoiceOver/NVDA.
- Test end-to-end journeys in **Play, Quotation explosion, Games, Extract, Workshop**, rather than only checking automated accessibility scores.

## Visual/illustration language — P2

- **Protect as-is by default:** the **29 existing scene illustrations, their animated behaviour**, woodcut silhouettes, parchment/ink/red/gold palette, typography, marginalia, narrative thread, print texture, discoveries and other decorative/interactive effects. The current illustrations are a strength, **not a redesign brief**. Avoid generic stock imagery, glossy photo treatment and unnecessary visual clutter.
- **Optional interpretative overlays or cross-links**, using existing imagery: track crown, hand, candle and other motifs across scenes. Do not alter the current illustration set or suggest that a symbol has only one meaning.
- **No general vignette redraw.** Retain existing compositions, characters, silhouettes, movement and staging. If a specific illustration ever needs an evidenced fix (clarity, accuracy or accessibility), propose that **individual** change separately; otherwise leave it alone. Where useful, identify a depicted staging as one interpretation.
- **Optional, low-priority additions only:** reuse the **existing illustrations** as visual memory cues across scenes, recall, timeline and teaching. If genuinely useful, add a small number of supplementary set-piece images for key moments (dagger, banquet, sleepwalking, Birnam Wood); **never as replacements for current scene artwork**, and only after testing that the additional art improves learning.
- Develop prop hunt into a **curated evidence collection**: found object → one sentence about function → link to a second scene/object; e.g. candle → 5.1 → “brief candle” 5.5.
- **Animation policy — keep what exists.** Preserve **every currently animated scene, every animated vignette, existing transitions, atmospheric/decorative movement and interactive effects** in normal mode, including during reading. These are intentional strengths. **No blanket motion reduction, default freeze, replacement with stills, or removal during refactors.** Additional pedagogical animation is optional (echo links, staged choices, prophecy consequences). Address only specific issues such as jank, flashing or interference with text/input; do not infer that decoration is inherently a problem. Keep user-controlled Calm and OS `prefers-reduced-motion` alternatives and accessible still equivalents for meaningful content.
- A small **sound score** (knocking, bell, owl, cries, alarums) may aid dramatic reading if optional, subtle and tied to text rather than played indiscriminately.

## Usability research — P1

Test real tasks with varied students and teachers: start unfamiliar, find evidence, use a reader gloss, move to a motif, write/revise an argument, return to saved work, project classroom mode. Watch hesitations, misread labels, mobile discoverability, mistaken assumptions and whether the pupil can **explain** something afterwards. Iteratively test before expanding features.

**Done when:** a first-time pupil can choose a sensible route in seconds; a screen-reader/keyboard user can complete real learning tasks; **all 29 original scene illustrations are retained and their current animations still run in the default experience**, including after switching views; calm/reduced-motion settings remain effective. Do not judge success by how much ornament has been removed.
