# Phone follow-up set: paused after the design step (19 Oct 2026)

Roadmap item: Phase 5, "Follow-up (phones)" (overflow at 360px with a 22px root font; Your trail buttons; Context dots).

Paused at Daisy's request to save usage. Nothing in `src/` has changed yet.

## What the design step found
- `phone-overflow-trial.css` is the trial CSS (meant to go at the end of `src/styles/21-legible.css`). With it, the last measurement showed no sideways overflow on any view at 360px and 320px, at normal, XL, Present and Clear text sizes, with web fonts and fallback fonts.
- It fixes: the masthead motto and title-page headings (font capped with `min()`), People names (`.pp-name`, sized by container width), reader tools and selects (wrap), Context grid minimum, quotation-page headings, the word table in Word hunt, the Organiser top bar (`.s9-kob` wraps at large sizes), the colophon and `.s7two` grids (`minmax(0,1fr)`), and the phone spine label.
- Tap targets: Your trail buttons now 44px (`.tr11-b`, `.tr11-x`); Context dots get a 44x44 hit area with the visible 16px dot drawn by `::before`, so they still look the same.
- Left as they are: `.node > span` (inside a 30x40 `.node`), `.rd-sc` (34px) and `.pres-act .cell` (30px) grids, which would need a layout change; the art and the ribbon.
- The last line (`html{overflow-x:hidden}`, `body{overflow-x:clip}`) is a safety net; decide in the build step whether to keep it, as it could hide future overflow from the checks.

## To pick up
1. Build: move the trial CSS into `src/styles/21-legible.css` (Sonnet 5.5, high), and decide on the safety-net line.
2. `npm run check`, then one browser check of the changed views only at 360px and 1280px (Sonnet 5.5, medium); `phone-overflow-measure.mjs` is the measuring script.
3. Review (Opus 5.5, medium), docs (Haiku 5.5, medium), test link, then delete `docs/wip/`.
