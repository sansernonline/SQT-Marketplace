
# design-fundamentals (part of design-principles) — the craft basics every visual is built on and judged by

> **One rule:** build in the order hierarchy → grid → type → colour → finish, and judge with the named flaws in [`references/flaw-taxonomy.md`](references/flaw-taxonomy.md), not with "looks off". Anything a number can settle (sizes, gaps, contrast, colour shares) is measured, not eyeballed.

The process (brief → references → directions → critic → hand-off) lives in `superuser` `design-gate/parts/design-method/guide.md`; the per-medium rules live in `design-by-type` and in the medium files of `design-principles`. This part is the layer under both: the basics a junior designer learns in year one, written so an agent can apply and check them. The owner asked for a design tutorial to train the agents on 2026-11-29.

## Use when
- Building any static visual (post, banner, poster, cover, slide, card, thumbnail) and laying it out, after the direction is picked.
- Reviewing a visual and needing the flaw name, the measurement and the fix.
- Training on a medium or a style that is new to the team: run the study drill first.

Not for: picking a direction or references → `design-by-type` · screens and web pages → `software-development:ui-craft` · motion → `video-editing` `references/motion-twelve-principles.md`.

## The 6 lessons

| # | Lesson | Teaches | File |
|---|---|---|---|
| 1 | Hierarchy and grouping | one focal point, reading order, CRAP, Gestalt, squint test | [`references/hierarchy-and-gestalt.md`](references/hierarchy-and-gestalt.md) |
| 2 | Grid and spacing | margins, columns, gutters, one spacing scale, alignment | [`references/layout-grid.md`](references/layout-grid.md) |
| 3 | Typography | body size, leading, line length, type scale, pairing, Thai | [`references/typography.md`](references/typography.md) |
| 4 | Colour | value before hue, 60-30-10 roles, contrast, harmony | [`references/colour.md`](references/colour.md) |
| 5 | Seeing flaws | 5 dimensions, 20 named flaws, how each is checked | [`references/flaw-taxonomy.md`](references/flaw-taxonomy.md) |
| 6 | Form and rhythm | shape, proportion, rhythm, emphasis, unity, movement, scale contrast, figure-ground, texture, images, icons | [`references/form-and-rhythm.md`](references/form-and-rhythm.md) |

## Steps — making

1. Write the content ladder before any layout: rank every piece of text and image 1st, 2nd, 3rd (lesson 1). Only one item is 1st. Cut what does not earn a rank.
2. Set the grid for the real size: margins, columns, gutter, spacing unit (lesson 2). Write it as one line, e.g. `1080×1350 · margin 72 · 6 col · gutter 24 · unit 8`.
3. Set type from a scale: body or base size, ratio, at most 3 sizes in use, at most 2 families (lesson 3). Write `base 32 · ratio 1.333 · 32/43/57 · Prompt + Sarabun`.
4. Build in greyscale first. The focal point and reading order must work with no hue at all (lesson 4). Then assign colour roles 60 / 30 / 10, with the accent only on the 1st item or the one action. In the same greyscale pass, keep one shape family, one repeated element and one clear size jump to the focal point (lesson 6).
5. Render to PNG at real size and run the measure script:
   ```bash
   python <skill>/parts/design-fundamentals/scripts/fundamentals_check.py design.png --out check/ --sizes 32,43,57 --pair "#FFFFFF:#1D4ED8"
   ```
   It writes `gray.png` and `blur.png`, lists colour shares, checks the size ratios and the contrast pairs. Open `blur.png` and `gray.png` yourself and say what is seen first.
6. Go through the 5 dimensions of the flaw list on the PNG and fix every hit before any critic sees it. Then hand off to the process (`design-method` step 10: fresh critic).

## Steps — reviewing

1. Open the PNG at real size, then `blur.png` and `gray.png` from the script.
2. For each of the 5 dimensions, answer every flaw in it: `hit` or `clear`, with the element named in words (models place boxes badly, so name "the price badge", not coordinates).
3. Settle measurable flaws with the numbers, not the eye: alignment and gaps from the source file (HTML, SVG, Figma values) when there is one, contrast and colour share from the script.
4. Hand the hits to `design-review` for ranking: at most 3 fixes, each element + change + amount.

## Steps — study drill (learning a new medium or style)

Copy to learn, never to ship. Full drill in [`references/study-drill.md`](references/study-drill.md): pick 1 popular reference → write its spec (grid, type scale, colour shares, focal point, grouping) → rebuild it at the same size → put both side by side and list where yours differs → write 3 lessons to the learning log. Then design the real piece; the blend rules in `design-by-type` `references/blend.md` still decide what may be borrowed.

## Check before done
- Content ladder, grid line and type line are written down in the work notes
- Greyscale version keeps the focal point and reading order
- Script run on the final PNG; every contrast pair passes; sizes come from one ratio
- Each of the 5 dimensions answered with `hit` or `clear`; no `hit` left without a fix or a reason

## References
- [`references/hierarchy-and-gestalt.md`](references/hierarchy-and-gestalt.md) — open at step 1
- [`references/layout-grid.md`](references/layout-grid.md) — open at step 2
- [`references/typography.md`](references/typography.md) — open at step 3
- [`references/colour.md`](references/colour.md) — open at step 4
- [`references/flaw-taxonomy.md`](references/flaw-taxonomy.md) — open at making step 6 and for every review
- [`references/study-drill.md`](references/study-drill.md) — open before a medium or style the team has not made before
- [`references/study-worked-example.md`](references/study-worked-example.md) — open when the owner wants a clean, minimal look: 2 measured references he likes and the recipe they share
- [`references/sources.md`](references/sources.md) — sources, the research on how AI critics fail, check dates
- `scripts/fundamentals_check.py` — greyscale, blur, colour shares, size ratios, contrast; `--self-test` to check it runs
- Whole job → playbook `design`
