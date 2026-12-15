# Geometric illustrations: grid, shapes and proportions

Use when drawing or editing a geometric picture. The general rules on proportion (one base, one ratio; thirds and golden ratio are options, not laws) live in `design-principles` `parts/design-fundamentals/references/form-and-rhythm.md`; this file only adds the grid recipe.

## Grid per format

| Format | `viewBox` | Grid | Cell | Margin sides (`--margin`) | Margin top and bottom (`--margin-y`) |
|---|---|---|---|---|---|
| Hero 3:2 | `0 0 1440 960` | 8 × 5 | 160 | 80 | 80 |
| Slide 16:9 | `0 0 1920 1080` | 10 × 5 | 176 | 80 | 100 |
| Post 1:1 | `0 0 1080 1080` | 6 × 6 | 160 | 60 | 60 |
| Story 9:16 | `0 0 1080 1920` | 5 × 9 | 192 | 60 | 96 |
| Strip divider | `0 0 1920 320` | 12 × 2 | 160 | 0 | 0 |

Every row was generated with `scripts/svg_art.py geometric` on 2026-12-15 and came out at exactly the `viewBox` size. The margin is about half a cell; it moves a little from half so the picture hits the exact size. Use whole-pixel cells: fractional cells leave hairline seams when the picture is scaled.

## Shape set

| Shape | Path inside cell (x, y, size s) | Feel |
|---|---|---|
| Quarter circle | `M x,y L x+s,y A s,s 0 0 1 x,y+s Z` | Soft, moving |
| Half circle | `M x,y+s A s/2,s/2 0 0 1 x+s,y+s Z` | Calm, arches |
| Circle | `circle` at centre, `r = 0.38 s` | Focus, dots |
| Right triangle | `M x,y L x+s,y+s L x,y+s Z` | Sharp, energy |
| Full square | the cell itself | Rest |

Turn a shape with `transform="rotate(90 cx cy)"` around the cell centre. In the script, 9 of 10 picks are curves for a softer rhythm.

## Composition

1. Draw every cell background first, then every shape, so no cell covers the edge of a shape (seen as hairlines in the test run).
2. No 2 neighbours share a cell colour; edge cells never take the paper colour.
3. A focus: merge 2×2 or 3×3 cells into 1 large quarter or half circle in the accent colour, placed on a third of the width.
4. Calm version: 2 shapes only (quarter + half), 3 colours. Busy version: all 5 shapes, 5 colours.
5. Reading order: a diagonal of quarter circles turned the same way leads the eye; use it toward the headline.

## Variations

- Line version: shapes as `stroke` only, `stroke-width` 1/16 of the cell, `fill="none"`.
- Paper-cut geometric: put the paper-cut `#sheet` shadow on the shapes so they look cut and laid on the cells (`paper-cut.md`).
- Pattern tile: make the grid 4 × 4 with the same colours on matching edges and use it as a `pattern` fill.
