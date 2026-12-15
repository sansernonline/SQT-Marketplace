# Sources and check dates

## Measured in this repo

- Test run 2026-12-15: `scripts/svg_art.py` drew 1 paper-cut picture (6 sheets, palette `dusk`, seed 3) and 1 geometric picture (8 × 5, palette `earth`, seed 2), rendered with Playwright 1.63.0 and Chromium 153.0.8010.12 on Windows 11, and looked at at 1200 px wide.
  - Round 1: the HLS blend between `#2B2D42` and `#F4C9A8` went through magenta and purple. Fixed by blending in RGB and taking front and back from 1 colour family.
  - Round 1: geometric edge cells in the paper colour broke the grid frame, and hairline seams showed between cells. Fixed by keeping the paper colour off edge cells and drawing every cell before any shape. A faint seam still shows on some straight shape edges when the PNG is scaled to a fractional size.
  - Shadow `dy 6 · stdDeviation 8 · opacity 0.32` and grain opacity 0.1 looked right at 1600 px. Other sizes in `paper-cut.md` are scaled, not rendered.

## From other files in this marketplace

- Lucide licence ISC: `icon-design` `references/icon-sets.md`, read from the official repo on 2026-10-26.
- Colour roles 60 · 30 · 10: `design-principles` `parts/design-fundamentals/references/colour.md` section 4.2.
- Proportion rules: `design-principles` `parts/design-fundamentals/references/form-and-rhythm.md` section 6.2.
- Guess test and full-scene SVG rules: `image-generation` `references/svg-illustration.md`.

## Not opened in this session (ยังไม่ได้ตรวจ)

- W3C Filter Effects Module Level 1, `feDropShadow` and `feTurbulence`: https://www.w3.org/TR/filter-effects-1/
- MDN `feDropShadow`: https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feDropShadow
- Atmospheric perspective (far things lighter and lower in contrast) is a common painting rule; no source opened.
