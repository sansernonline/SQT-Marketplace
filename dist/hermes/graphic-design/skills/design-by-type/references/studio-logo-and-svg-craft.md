# Studio logo, SVG construction & visual render gate · design-by-type

Open before drawing any logo, monogram, or brand graphic in code so the mark looks studio-built rather than raw AI-drawn SVG.

## 1 · Why code-drawn AI logos fail (and the fix)
1. **Freehand Bezier coordinates in raw `<path d="...">` produce lumpy curves and broken symmetry.**
   - **Fix:** construct shapes programmatically with exact geometric primitives and boolean operations (`union`, `difference`, `intersection`) using **Shapely** (`https://shapely.readthedocs.io/`, checked 2026-12-21), **Inkscape CLI** (`inkscape --actions=...`), or exact mathematical arcs on a single grid unit.
2. **Stock text left as `<text>` or typed at wrong optical size looks generic.**
   - **Fix:** instantiate variable fonts at the target optical size (`opsz`) and convert glyphs to real outlined paths using **fontTools** (`https://fonttools.readthedocs.io/`, checked 2026-12-21), then optically kern pairs with `scripts/optical_spacing.py`.
3. **Judging an SVG by reading XML instead of viewing rendered pixels hides clipping, colliding Thai tone marks, and tiny gaps that vanish at 16–32 px.**
   - **Fix (mandatory render loop):** render every candidate to PNG and run `scripts/small_size_sheet.py` at **16 px · 32 px · 64 px · 256 px** on **white, dark, and brand-colour backgrounds**, plus **grayscale** (verifies lightness separation per WCAG 2.2 SC 1.4.11 `3:1` for graphics / SC 1.4.3 `4.5:1` for text; `https://www.w3.org/TR/WCAG22/`, checked 2026-12-21) and a **10 px blur** (verifies silhouette clarity).
4. **Fake depth (glossy gradients, drop shadows, bevels, glows) inside a master logo looks like clip-art.**
   - **Fix:** deliver flat outlined vector fills with real cut-out holes (`fill-rule="evenodd"`) per Apple HIG App Icons (`https://developer.apple.com/design/human-interface-guidelines/app-icons`, checked 2026-12-21) and `references/logo-craft.md`; show foil/emboss/light only on realistic mockups (`references/app-store-and-mockups.md`).

## 2 · Iterative visual self-critique loop (minimum 2 passes)
1. **Pass 1 (Structure):** inspect grayscale 32 px and 16 px renders first. Fix unbalanced weights, disappearing gaps (< 6% of mark height at 16 px), or accidental UI-icon look-alikes (`logo-craft.md` section 8).
2. **Pass 2 (Craft):** zoom 800% on path joins, terminals, curve extrema, and optical kerning. Name 1 specific defect per round, fix in the generator script (never hand-hack exported SVG coordinates), re-render, and verify visually before delivery.
