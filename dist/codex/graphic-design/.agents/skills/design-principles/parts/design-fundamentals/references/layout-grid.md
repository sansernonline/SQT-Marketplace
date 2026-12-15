# Lesson 2 · Grid and spacing

A grid is columns, gutters and margins (NN/g, Material Design, Müller-Brockmann). It is planned from the content and the size, and then everything sits on it. Its job is consistency: the same decision made once instead of 30 times.

## 2.1 Parts

| Part | What it is | Rule |
|---|---|---|
| Margin | empty band at the edge | larger than any gap inside; for social posts also clear of the platform's safe zone (`campaign-set` `references/platform-sizes.md`) |
| Column | vertical zone content sits in | content spans whole columns, never ends inside a gutter |
| Gutter | gap between columns or rows | all gutters the same size |
| Module | column × row cell (modular grid) | images crop to whole modules |
| Baseline | horizontal rhythm from the body line height | text blocks start and end on it in long documents |

## 2.2 Pick a grid by the job

| Job | Grid |
|---|---|
| single message: poster, post, thumbnail, cover | 4–6 columns, or a simple thirds split; few elements, large margins |
| text pages: report, letter, e-book | manuscript (one wide column) with a baseline grid |
| catalogue, product sheet, menu | modular grid (columns × rows) |
| slides | the deck's master grid; the same margins on every slide (`software-development:slide-deck`) |
| mixed web-like layouts | 12 columns |

Write the grid down as one line before building: `size · margin · columns · gutter · unit`, e.g. `1080×1350 · margin 72 · 6 col · gutter 24 · unit 8`.

## 2.3 One spacing scale

- Pick one unit (for example 8 px on screen, or 4 px when the piece needs the half steps; 2 mm or a fraction of the leading in print) and make every gap a multiple of it. If any gap must be 4, make 4 the unit of the whole piece, not a second unit.
- Use few steps: e.g. 8 · 16 · 24 · 48 · 72. Small gaps inside a group, large gaps between groups (proximity, lesson 1).
- A 4-unit base may serve tight pairs, such as a label and its value, where 8 is too coarse: "a 4-unit base usually provides the useful middle steps that an 8-only scale misses" (impeccable layout). In that case 4 is the unit for the whole piece.
- Give a heading "more space above a heading than below it" (impeccable craft floor), so it sits with the content it leads and apart from the group before.
- "Use proximity before adding containers or decoration" (impeccable layout): try spacing first, and add a box or card only if grouping still fails.
- Margin ≥ the largest inner gap.

## 2.4 Alignment

- Every element shares an edge or a centre line with another element.
- One alignment per text block. Left-aligned is the default for Thai and Latin text; centred is a choice for short display lines, never by default (Robin Williams).
- Optical over metric at the edges: round shapes and letters like O, T, A overhang the edge slightly to look aligned. Thai text: align on the consonant body, not on the upper vowels or tone marks.
- Centre text in a badge, button or price tag by eye: "centered caps are not a centered word. Most of a mixed-case label sits in the x-height, whose center is below the cap center, so a trimmed label can still look low" (impeccable typeset).
- "Almost aligned" (off by 2–6 px) is the worst case: it reads as a mistake. Measure it from the source file, because a vision model misses small offsets (Agentic-DRS, 2026).

## 2.5 Balance

- Symmetric: calm, formal; the elements must be truly mirrored.
- Asymmetric: dynamic; a large light area balances a small dark one; anchor it to the grid so it looks chosen.
- Rule of thirds: put the focal point near a third line, not dead centre, unless the layout is symmetric on purpose.

## 2.6 Checks
- The grid line is written; every element sits on it.
- Gaps measured from the source are all multiples of the unit; gutters equal.
- Margin ≥ largest inner gap; text clear of safe zones.
- No near-miss alignments.
