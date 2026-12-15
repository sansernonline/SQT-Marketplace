# Principles map · categories, media and where each rule lives

Design principles sit in 3 layers. Layer 1 is what you make marks with. Layer 2 is how you arrange them. Layer 3 is what the medium forces. This file sorts the principles, says how much each matters per medium, and points to the file with the detail. It holds no detail itself. The order of work, from the first thought to finished files, is in `skills/design-by-type/references/thinking-to-finished.md`.

The split follows the Interaction Design Foundation (IxDF), which separates elements from principles ([S2]). Lists of art principles disagree with each other and one source says there is "little consensus" ([S21]), so this plugin fixes its own list and claims no authority for it. Numbers below are labelled examples with a source, not fixed values (owner rule 2026-12-07).

Short names for pointers: `fund/` = `principles/design-principles/parts/design-fundamentals/references/`; `dbt/` = `skills/design-by-type/references/`; `print/` = `skills/print-ready-files/references/`.

## Contents

1. [Layer 1 · Elements](#1-layer-1--elements)
2. [Layer 2 · Organising principles](#2-layer-2--organising-principles)
3. [Layer 3 · Medium rules](#3-layer-3--medium-rules)
4. [Matrix · how much each category matters per medium](#4-matrix--how-much-each-category-matters-per-medium)
5. [Distinctive principles per medium](#5-distinctive-principles-per-medium): 5.1 Logo · 5.2 Banner and ad · 5.3 Poster · 5.4 Web page · 5.5 Document cover and report · 5.6 Slides · 5.7 Packaging and label · 5.8 Signage · 5.9 Motion

## 1 Layer 1 · Elements

| Element | One line | Detail |
|---|---|---|
| Line | marks that divide, join or lead | `fund/form-and-rhythm.md` 6.6 |
| Shape and form | one dominant shape language per piece | `fund/form-and-rhythm.md` 6.1 |
| Space | empty area that groups and defines shapes | `fund/hierarchy-and-gestalt.md`, `fund/layout-grid.md` |
| Texture | surface quality, real or implied | `fund/form-and-rhythm.md` 6.9; print finish: `print/label-packaging.md` |
| Value and colour | value before hue, roles 60/30/10 | `fund/colour.md` |
| Type | body size, scale, pairing, Thai | `fund/typography.md` |
| Image | informative, one style across a set | `fund/form-and-rhythm.md` 6.10 |

## 2 Layer 2 · Organising principles

| Principle | One line | Detail |
|---|---|---|
| Hierarchy and focal point | one 1st item, then a clear 2nd and 3rd | `fund/hierarchy-and-gestalt.md`; `fund/form-and-rhythm.md` 6.4 |
| Contrast (CRAP) and grouping | difference signals rank, nearness signals relation | `fund/hierarchy-and-gestalt.md` |
| Scale contrast | a clear step between ranks | `fund/form-and-rhythm.md` 6.7 |
| Proportion | one base and one ratio; thirds and golden ratio are options, not laws | `fund/form-and-rhythm.md` 6.2; type scale `fund/typography.md` |
| Balance and alignment | symmetric or anchored asymmetric; shared edges | `fund/layout-grid.md` |
| Rhythm and repetition | regular units, one deliberate break | `fund/form-and-rhythm.md` 6.3 |
| Unity and variety | one whole, differences only with a job | `fund/form-and-rhythm.md` 6.5 |
| Movement and direction | plan the eye path from entry to action | `fund/form-and-rhythm.md` 6.6 |
| Figure-ground | the figure survives 1 colour, inverted, blurred | `fund/form-and-rhythm.md` 6.8 |
| Icon consistency | same icon, same meaning, one style | `fund/form-and-rhythm.md` 6.11 |
| Named flaws | 20 flaws in 5 dimensions, for review | `fund/flaw-taxonomy.md` |

## 3 Layer 3 · Medium rules

Viewing distance and glance time, format and safe zones, accessibility thresholds, behaviour over time, production limits. These live in the medium files, so one principle file can serve every medium.

| Medium | Where its rules live |
|---|---|
| Logo | [`logo.md`](logo.md) (principles) · `dbt/logo.md` (route) |
| Banner and ad | `dbt/banner.md` |
| Poster | `dbt/poster.md` |
| Web page and app screen | `software-development:ui-craft` |
| Document cover and report | `dbt/document-cover.md` |
| Slides | `dbt/slides.md` |
| Thumbnail | `dbt/thumbnail.md` |
| Logo device: geometric frame | `dbt/geometric-frame.md` |
| Packaging and label | `print/label-packaging.md` |
| Signage | no file yet; see 5.8 below |
| Motion | `skills/video-editing/references/motion-twelve-principles.md` |

## 4 Matrix · how much each category matters per medium

H = high, M = medium, L = low. These are judgements from the research (2026-12-14); a number in the reason is an example with a source. Columns: Logo · Banner · Poster · Web · Cover · Slides · Pack · Sign · Motion.

| Category | Logo | Banner | Poster | Web | Cover | Slides | Pack | Sign | Motion |
|---|---|---|---|---|---|---|---|---|---|
| Shape and form | H: the mark is a shape | M | M | L | L | L | H: pack form | M | M |
| Proportion | M: lockups | H: fixed ratios [S13] | H | M: breakpoints [S14] | H: grid, scale [S15][S27] | M | H: panels | M | M |
| Rhythm and repetition | L | M: series | H [S27] | M | H: modules | M | H: variant family | M | H: timing [S9] |
| Emphasis | M | H: glance [S13][S30] | H | H [S1][S3] | M | H | H: shelf | H | H: staging [S9] |
| Unity and variety | H | H: set | M | H [S17] | H | H | H: family | H [S18] | M |
| Movement and direction | L | M | H | H: scanning [S4][S28] | M | M | M | M: wayfinding | H |
| Scale contrast | M | H | H | H [S1] | H | H | H | H [S19] | M |
| Figure-ground | H [S20] | H | H | M | L | M | H | H | M |
| Texture | L | L | M | L | L | L | H: stock, finish | L | L |
| Image direction | L | H [S13][S29] | H | H [S29] | M | M | H | L | H |
| Icon consistency | M | L | L | H [S18] | M | M | M: symbols [S26] | H | L |
| Legibility thresholds | M | M | M | H [S7][S8][S10] | M | M | H: legal [S26] | H [S19] | H [S11][S12] |
| Type size by viewing distance | L | M | H | M | M | H | M | H [S19] | M |

Reading it: emphasis, unity and scale contrast are high nearly everywhere, so they stay in `design-fundamentals`. The medium-only highs (texture on packaging, thresholds on signage, timing in motion) belong in the medium files.

## 5 Distinctive principles per medium

Hierarchy, grid and colour roles apply everywhere and are not repeated here.

### 5.1 Logo
1. Figure-ground and negative space: it works in 1 colour, positive and negative ([S20], [S2]).
2. It survives shrinking. Example: Google asks for padding of 1/16 of the logo size, plus a 1:1 and a 4:1 landscape version ([S13]). So a logo needs a responsive family (`dbt/logo.md`).
3. Logos are exempt from WCAG non-text contrast, but the icon part of a mark used as a control is not ([S10]).
4. The same icons and style across all uses ([S17], [S18]).
5. Proportion of mark to wordmark: no source opened (ยังไม่ได้ตรวจ).

### 5.2 Banner and ad
1. Glance time: users skip what looks like an ad, so the message must be the first thing a skimmer takes ([S30]).
2. One focal subject, blank space under 80%, no collage, centred crop-safe subject ([S13]).
3. Format set, as an example: 1.91:1 (1200x628), 1:1 (1200x1200), 9:16 (900x1600), up to 5120 KB; keep logos and text away from borders ([S13]). Display campaigns are moving to Demand Gen per a search result, not opened; recheck before production.
4. Standard IAB sizes and file weight (ยังไม่ได้ตรวจ): the official table was not readable.
5. Motion must not carry the message alone. Auto-moving content over 5 seconds needs a pause control ([S11]); 3 flashes per second is the limit ([S12]).
6. One call to action (ยังไม่ได้ตรวจ): no opened source.

### 5.3 Poster
1. Viewing distance sets minimum type size. No poster source opened. The sign standard is a usable analogy only (see 5.8) ([S19]).
2. Scale contrast and rhythm are the main engine, as in the Tonhalle series ([S27]).
3. A single entry point, then a path (`fund/form-and-rhythm.md` 6.6) ([S22], [S4]).
4. Big shapes first, detail second; check with the blur test ([S3]).
5. Bleed, safe margin and resolution: `print/print-specs.md`.

### 5.4 Web page
Detail: `software-development:ui-craft`. Research points:
1. Scanning: F-pattern, layer-cake and spotted. Front-load key words and use visible headings ([S4], [S28]).
2. Hierarchy by scale, colour and grouping, at most about 3 sizes ([S1], [S3]).
3. Responsive: set breakpoints where the content breaks, not at device models; line length about 70-80 characters ([S14]). Apple: decide by available space, not device type ([S22]).
4. WCAG 2.2: text contrast 4.5:1, or 3:1 for large text ([S7]); non-text 3:1 ([S10]); pointer targets at least 24 x 24 CSS px ([S8]). Apple's 44 pt touch target (ยังไม่ได้ตรวจ).
5. Remove what competes with the essentials (Nielsen, aesthetic and minimalist design) ([S17]).
6. Progressive disclosure for dense screens ([S22]).

### 5.5 Document cover and report
1. Grid discipline: Müller-Brockmann, Grid Systems in Graphic Design (1981) ([S27]).
2. Type hierarchy from a modular scale tied to the body size ([S15]).
3. Baseline grid link between modular fields and body text (ยังไม่ได้ตรวจ).
4. Headings carry the reader in long text (layer-cake) ([S28]).
5. If read on screen, table and chart contrast must pass 4.5:1 and 3:1 ([S7], [S10]).
6. The cover keeps one focal element and one idea (`dbt/document-cover.md`).

### 5.6 Slides
1. The room sets the minimum text size (ยังไม่ได้ตรวจ): no slide source opened.
2. One idea per slide; reveal in steps (Apple progressive disclosure, adapted) ([S22]).
3. About 3 sizes ([S1]).
4. One system across the deck ([S17], [S27]).
5. Transitions are brief and purposeful, never the only carrier of information ([S16]).

### 5.7 Packaging and label
1. Brand block first, then cues that tell variants apart (vendor guide, summary text only; evidence mostly small lab studies per the summary) ([S25]).
2. Shelf position matters as much as the pack (ยังไม่ได้ตรวจ): source not read.
3. Regulation first: required content, net quantity, hazard symbols, barcodes ([S26]).
4. List the requirements before the graphics: structure, marketing, shelf life, logistics, legal ([S26]).
5. Branding states identity while the product stays the highlight ([S26]).
6. Packaging-specific minimum type: no source opened (ยังไม่ได้ตรวจ). Dielines and legal text: `print/label-packaging.md`.

### 5.8 Signage
No medium file yet. From the US Access Board guide to the ADA 2010 standard, 703.5, as an example only; Thai standards not checked (ยังไม่ได้ตรวจ) ([S19]):
1. Character height grows with viewing distance and mounting height. Example: mounted above 70 in up to 10 ft, 2 in at under 15 ft, plus 1/8 in per extra foot.
2. Stroke 10-30% of the height of "I"; width of "O" 55-110% of that height.
3. Light on dark or dark on light, non-glare finish. The standard gives no minimum contrast number, so aim higher.
4. Short words, with information revealed by distance (ยังไม่ได้ตรวจ).
5. One consistent icon system (`fund/form-and-rhythm.md` 6.11) ([S18]).

### 5.9 Motion
Detail: `skills/video-editing/references/motion-twelve-principles.md`.
1. The twelve principles of animation (Thomas and Johnston, 1981); staging links back to emphasis ([S9]).
2. Purposeful, brief and cancellable. Do not make people wait, and do not make motion the only channel ([S16]).
3. Safety: over 5 seconds of auto-moving content needs pause, stop or hide ([S11]); at most 3 flashes per second or below the area threshold ([S12]); avoid sustained oscillation near 0.2 Hz ([S16]).
4. Frame rate: 30-60 fps is typical for games on Apple platforms ([S16]).
5. Material 3 duration and easing values (ยังไม่ได้ตรวจ): the page did not load.

## Not confirmed
Lupton and Phillips chapter list · Material 3 layout and motion · IAB official sizes · poster and slide viewing distance · packaging shelf-impact numbers · Apple 44 pt target · Thai sign standards.

## Sources

All viewed 2026-12-14.

- [S1] Nielsen Norman Group, "Principles of Visual Design". https://www.nngroup.com/articles/principles-visual-design/ (viewed 2026-12-14)
- [S2] Interaction Design Foundation, "Design Principles". https://ixdf.org/literature/topics/design-principles (viewed 2026-12-14)
- [S3] Nielsen Norman Group, "Visual Hierarchy in UX". https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ (viewed 2026-12-14)
- [S4] Nielsen Norman Group, "F-Shaped Pattern of Reading". https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ (viewed 2026-12-14)
- [S7] W3C, WCAG 2.2 SC 1.4.3. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (viewed 2026-12-14)
- [S8] W3C, WCAG 2.2 SC 2.5.8. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (viewed 2026-12-14)
- [S9] Wikipedia, "Twelve basic principles of animation". https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation (viewed 2026-12-14)
- [S10] W3C, WCAG 2.2 SC 1.4.11. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (viewed 2026-12-14)
- [S11] W3C, WCAG 2.2 SC 2.2.2. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (viewed 2026-12-14)
- [S12] W3C, WCAG 2.2 SC 2.3.1. https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html (viewed 2026-12-14)
- [S13] Google Ads Help, responsive display ads. https://support.google.com/google-ads/answer/9823397?hl=en (viewed 2026-12-14)
- [S14] web.dev, "Responsive web design basics". https://web.dev/articles/responsive-web-design-basics (viewed 2026-12-14)
- [S15] A List Apart, "More Meaningful Typography". https://alistapart.com/article/more-meaningful-typography/ (viewed 2026-12-14)
- [S16] Apple HIG, "Motion". https://developer.apple.com/design/human-interface-guidelines/motion.md (viewed 2026-12-14)
- [S17] Nielsen Norman Group, "10 Usability Heuristics". https://www.nngroup.com/articles/ten-usability-heuristics/ (viewed 2026-12-14)
- [S18] Nielsen Norman Group, "Icon Usability". https://www.nngroup.com/articles/icon-usability/ (viewed 2026-12-14)
- [S19] U.S. Access Board, ADA guide to signs. https://www.access-board.gov/ada/guides/chapter-7-signs/ (viewed 2026-12-14)
- [S20] Wikipedia, "Figure-ground (perception)". https://en.wikipedia.org/wiki/Figure%E2%80%93ground_(perception) (viewed 2026-12-14)
- [S21] Wikipedia, "Principles of art" (low authority). https://en.wikipedia.org/wiki/Principles_of_art (viewed 2026-12-14)
- [S22] Apple HIG, "Layout". https://developer.apple.com/design/human-interface-guidelines/layout.md (viewed 2026-12-14)
- [S25] MetrixLab, packaging design guide (vendor; summary text only). https://issuu.com/metrixlab/docs/2023_06_pact-suite_e-guide (viewed 2026-12-14)
- [S26] Wikipedia, "Packaging and labeling". https://en.wikipedia.org/wiki/Packaging_and_labeling (viewed 2026-12-14)
- [S27] Wikipedia, "Josef Müller-Brockmann". https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann (viewed 2026-12-14)
- [S28] Nielsen Norman Group, "Text Scanning Patterns". https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ (viewed 2026-12-14)
- [S29] Nielsen Norman Group, "Photos as Web Content". https://www.nngroup.com/articles/photos-as-web-content/ (viewed 2026-12-14)
- [S30] Nielsen Norman Group, "Banner Blindness". https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ (viewed 2026-12-14)
