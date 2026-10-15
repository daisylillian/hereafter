# Hereafter — code architecture, data integrity and quality

**Aim:** make a large, effective single-file application maintainable **without losing its single-file distributable**. Current supplied HTML is ~1.85 MB, ~11k lines, with substantial inline JS/CSS and cross-cutting delegated event handlers; measure these again after migration.

## P0: refactor strategy (incremental, behaviour-preserving)

1. **Baseline first:** keep a golden distributable; inventory/check the **original artwork and existing animations in all 29 play scenes**, plus transitions, other decorative effects, routes, saved states, dialogues, games and print. Add smoke/visual tests before moving large sections. **Do not swap out artwork or disable animations as a refactoring shortcut.**
2. **Split by responsibility**, not line count. Proposed layout:

```text
hereafter/
  index.html                 # development shell
  content/                   # acts, scenes, text, glosses, quotes, themes, AO, models
  features/                  # reader, timeline, people, quotes, games, extract, workshop…
  components/                # nav, cards, modal, controls, annotation, visuals
  core/                      # router, state, persistence, events, shared helpers
  styles/                    # tokens, base, components, views, responsive, print
  tests/                     # content integrity, unit, accessibility, browser flows
  dist/hereafter.html        # BUILT, self-contained school-distribution artefact
```

3. **Build:** use lightweight esbuild or Vite + single-file packaging; preserve **original SVG artwork/assets, animations, CSS keyframes/timing, transitions, decorative effects**, scripts and resilient font fallbacks without visual redesign. Verify `file://` opening/offline operation, not just localhost. A full framework rewrite is unnecessary.
4. **Migrate one feature at a time** behind unchanged selectors and public routes. No simultaneous redesign. Keep content editing straightforward for a teacher/editor.
5. **Single source of truth:** stable IDs for acts/scenes/lines/quotes/people/motifs/activities. Other features reference canonical records rather than copying quotation text and explanations. Preserve editorial variants deliberately, not accidentally.
6. **State ownership:** isolate feature state; clarify URL state vs persistent preferences vs transient UI state. Current global change-generation (`VGEN`) bumps on broad events: reduce unnecessary invalidations/re-renders and protect text inputs, current focus and scroll position.
7. **Storage compatibility:** version any persisted schema, support migration from existing `localStorage` keys, safe failures when storage is unavailable, and user-triggered JSON/Markdown export/import for annotations, confidence, quotes and drafts. Never silently overwrite student writing.

## P0: automated editorial/data tests

- Scene IDs, ordering and cross-links resolve; distinguish 24 teaching timeline entries and 29 play-text scenes.
- Quotation wording/source/actor/act/scene/line agree across bank, reader, quizzes, writing models, saved notes and print.
- Glosses attach to valid spans; motifs, tags, prophecy links, critical extracts and exact search anchors resolve.
- Accessibility semantics/focus can survive rerender, dialogue close and view switch.
- No false results on quotation word insertion/deletion; use an alignment-based checker (e.g. edit-distance token sequence) rather than naïve positional matching.
- Editorial content review: author labels fact/interpretation/staging/context, cites or qualifies debatable claims, checks accessible Year 9 wording and avoids invented AO marking rules.

## P1: performance, portability and tests

- Lazy-render or load complex views only when opened; avoid rendering hidden charts/text unnecessarily. Cache/search-index sensibly, and re-render only affected areas.
- Test slow school devices, weak connections, narrow displays, portrait phones and print; avoid demanding optional external services for basic reading.
- Automated browser journeys: start → reader → gloss → quote → trace → back; quiz feedback; return after reload; save and restore paragraph; lesson deep link; spoiler mode; keyboard/dialog flow; responsive nav. **Artwork/motion regression:** compare original scene illustrations and confirm existing animations/effects still display and play in **every scene by default**, including after navigation/return; honour explicit Calm/reduced-motion settings. Use visual snapshots and scene coverage checks.
- Accessibility testing: automated axe-style checks **plus** manual keyboard and screen-reader tests. Confirm text scaling, contrast, focus, click/touch targets, reduced-motion output, meaningful chart table equivalents.
- Minify distributable but keep **readable authored source**, straightforward build instructions and a version number. Profile before implementing code-splitting or complex caching beyond demonstrable need.
- TTS: don't independently speak every verse display row. Group syntactic/speaker units, allow pace/pause, show currently read passage; optional expertly recorded short extracts for high-value moments.

## Definition of done for each migration

- Feature works identically or documented change approved; **no original illustrations changed and no scene animations, transitions or decorative effects removed, paused or frozen in normal mode**, plus no broken URLs, keyboard interactions or persistence.
- Tests cover one normal path, one failure/edge path and one mobile/keyboard path.
- Content reference appears once unless a variant is intentional; errors have a clear place to fix.
- `dist/hereafter.html` builds reproducibly and functions from disk/offline as intended.

## Avoid

A full React rewrite, premature server/database dependency, untested bulk regex surgery of literary text, fragile migration of student storage, unnecessary analytics or a sprawling progress/scoring backend. Technical complexity must buy a measurable improvement in reliability or teaching.
