---
name: paper-cut-geometric
description: Use for ภาพกระดาษตัด, paper cut, layered or geometric illustration (ภาพเรขาคณิต) drawn as SVG code; not icons, logos or AI images
---

# paper-cut-geometric — layered paper-cut and geometric illustrations drawn as SVG code

> **Gate before starting (every time):** read the owner's theme → search live references per the section "ด่านก่อนลงมือ" (Gate before starting) of `design-gate/design-references` (plugin `superuser`), type `illustration` → 3 genuinely different directions → check `design-gate/no-ai-look` before sending · close the work with a line `ด่านก่อนลงมือ:` (Gate before starting:)

> **One rule:** these 2 styles are made of flat sheets and clean shapes, so code can draw them well, as long as every layer follows 1 colour ramp, every edge is a smooth curve, and you render the PNG and look at it before sending. In the test run on 2026-12-15 the first ramp went peach to navy through magenta, and only the PNG showed it.

## Use when
- Someone asks for a paper-cut, layered paper, papercraft or "ภาพกระดาษตัดซ้อนชั้น" picture: hero image, cover, banner background, poster art, slide background.
- Someone asks for a geometric, Bauhaus or "ภาพเรขาคณิต" illustration or pattern made of circles, quarter circles, triangles and squares on a grid.
- An SVG must stay small and sharp at any size, and the look is one of the 2 styles above.

Not for (who takes what):

| Job | Skill |
|---|---|
| A page needs images and no style is chosen yet · photo, 3D, watercolour or full-scene SVG | `image-generation` (it sends paper-cut and geometric back here) |
| A logo, including a letter inside a geometric frame | `design-by-type` (`references/geometric-frame.md`) |
| Where the layers go in a poster, banner, cover, slide or logo, and how many | `design-by-type` (`references/layered-depth.md`); draw the sheets here |
| App icons, screen icons, favicon | `icon-design` |
| A whole brand set | `brand-kit` |

## 0 · Find 2–3 real references before drawing
Search live for the subject plus the style (for example `paper cut illustration mountain temple` or `bauhaus geometric poster`) per `design-gate/design-references`. Then write 1 line per reference: link · what you take from it (sheet count, palette, where the focus sits). Without this, the picture becomes the script's default hills; the with-skill run on 2026-12-15 skipped this step.

## 1 · Pick the style and the size

| | Layered paper-cut | Geometric |
|---|---|---|
| Built from | 4–7 stacked sheets, back to front | 1 grid of equal cells, 1 shape per cell |
| Depth from | Colour ramp + shadow between sheets | None; flat on purpose |
| Good for | Landscapes, scenes, calm hero images | Patterns, backgrounds, section dividers, posters |
| Script | `svg_art.py papercut` | `svg_art.py geometric` |

Set the `viewBox` from where it will sit (paper-cut 16:10 hero `1600 1000` · 1:1 post `1080 1080` · 16:9 slide `1920 1080`; geometric sizes come from the grid table in `references/geometric.md`). If the user names neither style, pick by the "Good for" row and say why under `ตัดสินใจเอง` (decided on my own).

## 2 · Layered paper-cut

1. **Count the sheets.** 5–7 for a hero, 4–5 for a card or thumbnail. The script allows 3 to 9; below 4 the picture looks flat, and above 7 the back sheets turn into thin stripes at 400 px wide (seen on 2026-12-15).
2. **Ramp the colour from front to back.** Front is the darkest, back is the lightest and closest to the sky colour, so the eye reads distance (atmospheric perspective). Take front and back from the same colour family, then blend the sheets between them in RGB. Ready pairs are in [`references/palettes.md`](references/palettes.md).
3. **Shape each sheet with smooth curves.** Each sheet is 1 closed `path` whose top edge is a curve through 4–6 points (Catmull-Rom turned into cubic Bezier `C`), then straight down and back along the bottom. Back sheets get taller, wider hills; front sheets get lower, gentler ones. Never use `polyline` or many `L` segments for an edge, because corners look like torn paper, not cut paper.
4. **Put a shadow under every sheet with `feDropShadow`.** One filter for all sheets, because the sheets sit the same distance apart:

   ```svg
   <filter id="sheet" x="-5%" y="-20%" width="110%" height="140%">
     <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#2A1530" flood-opacity="0.32"/>
   </filter>
   <g fill="#856268" filter="url(#sheet)"><path d="…"/></g>
   ```

   Starting values for a 1600 px wide picture: `dy` 4–8 · `stdDeviation` 6–10 · `flood-opacity` 0.25–0.35 · `flood-color` a darker shade of the front colour, never pure black (looked dirty in the test run). Light comes from above, so `dx` stays 0 and `dy` is positive. Make the filter region taller than the shape (`y="-20%" height="140%"`), or the shadow is cut off.
5. **Add a light paper feel, not a heavy one.** One full-size `rect` with `feTurbulence` `fractalNoise` (`baseFrequency` about 0.85) at opacity 0.05–0.15 and `mix-blend-mode:multiply` reads as paper fibre. Stronger grain looks like a dirty screen. Optional: a 1 px lighter stroke on the top edge of the front 2 sheets for a cut-edge highlight. Detail and code in [`references/paper-cut.md`](references/paper-cut.md).
6. **Add 1 focus and a few details.** A sun or moon on the sky layer, and trees or birds cut from the same sheet colour inside that sheet's `<g>`, so they share its shadow. Keep details on 1–2 middle sheets.
7. **Make the focus stand out from the sheet behind it.** The subject people should see first (a temple, a house, a name) gets a colour clearly lighter or darker than the sheet it sits in front of, or the 1 accent colour; never the next step of the ramp. In the with-skill run on 2026-12-15 a temple in a ramp colour melted into the sheet behind and almost vanished. Check it in the 400 px render.

## 3 · Geometric

1. **Lay a grid first.** Square cells of 1 size; count them from the format (3:2 → 8×5 · 16:9 → 10×5 · 1:1 → 6×6 · strip → 12×2). Outer margin is about half a cell; set top and bottom apart with `--margin-y` when that is what hits the exact size (16:9 slide: 80 sides, 100 top and bottom). Use whole-pixel cell sizes so edges stay sharp.
2. **1 shape per cell, from a small set.** Quarter circle · half circle · circle (radius 0.38 of the cell) · right triangle, turned 0, 90, 180 or 270 degrees. Curves 9 of 10 cells for a soft rhythm; more triangles feel sharper.
3. **Colour by roles.** 4–5 colours: about 60 % for the paper and big cells, 30 % second, 10 % accent (roles from `design-principles`, `parts/design-fundamentals/references/colour.md` 4.2). No 2 neighbours share a cell colour, and edge cells never use the paper colour, or the grid edge melts into the margin.
4. **Proportions.** Shapes snap to the cell edges and centre, never to free positions. If you want a focus, merge 2×2 cells into 1 big shape. Grid, ratios and variations: [`references/geometric.md`](references/geometric.md).

## 4 · Icons, text and what never goes in

- An icon inside the picture (a pin on a map, a phone on a desk) comes from Lucide (ISC licence, per `icon-design` `references/icon-sets.md`, read 2026-10-26): copy its `path` into the SVG, scale it, and fill it with a sheet colour. Keep the Lucide notice in the project's NOTICE or README.
- No emoji and no hand-drawn icons in the SVG, because they break the cut-paper look and do not scale cleanly.
- No Thai text drawn as paths in the illustration. Put text in the page or slide with the brand font.

## 5 · Use the script, then look

```bash
python <skill>/scripts/svg_art.py papercut --out <dir>/hero.svg --layers 6 --palette dusk --trees 4 --seed 3
python <skill>/scripts/svg_art.py geometric --out <dir>/pattern.svg --cols 8 --rows 5 --palette earth --seed 2
python <skill>/scripts/svg_art.py render <dir>/hero.svg --out _to_delete/<date>-<job>/hero.png --width 1200
python <skill>/scripts/svg_art.py render <dir>/hero.svg --out _to_delete/<date>-<job>/hero-400.png --width 400
```

Open both PNGs with Read every round. The 400 px one is how a phone or a card shows it: the focus must still be seen there, and thin back sheets must not turn into stripes.

- Each run prints 3–4 lines (file, size, colours, shadow, seed) and ends with `OK` or `ERROR`. Exit 0 written · 1 bad input (the message says the fix) · 2 Playwright or Chromium missing: inside a throwaway container, install them from the official source (`pip install playwright` then `python -m playwright install chromium`) without asking; on the user's machine, put those 2 commands under ต้องให้คุณทำ as a notice and keep the SVG, because a question would only stall the job (owner 2026-12-17).
- Change `--seed` for other hills or another grid; keep the seed you liked so the image can be made again.
- The script draws the base. Edit the SVG by hand for the subject (a temple roof on sheet 3, a river between sheets 4 and 5), then render again.
- PNGs for looking go in `_to_delete/`; never commit them.

## Check before sending

- [ ] 2–3 real references listed with links and what each gave (step 0)
- [ ] Rendered to PNG and opened it yourself at 1200 px and at 400 px wide
- [ ] The focus (temple, house, name) is clearly lighter, darker or in the accent colour against the sheet behind it, and still visible at 400 px
- [ ] Paper-cut: front darkest, back lightest, no hue jump in the middle · every sheet edge is a smooth curve · shadow visible under each sheet but soft, not black · grain barely visible
- [ ] Geometric: shapes sit on the grid · no 2 neighbour cells share a colour · grid edge is complete
- [ ] Colours from 1 palette, matching the brand or `image-style.md` if there is one
- [ ] No emoji or hand-drawn icons · any icon is Lucide with the notice kept
- [ ] A fresh reader guesses what the paper-cut scene shows (the guess test in `image-generation` `references/svg-illustration.md`)

## References
- [`references/paper-cut.md`](references/paper-cut.md) — open when drawing sheets by hand: path recipe, shadow and texture code, edge highlight, details on sheets.
- [`references/geometric.md`](references/geometric.md) — open for grid sizes per format, shape set, focus cells and variations.
- [`references/palettes.md`](references/palettes.md) — open when choosing colours: front-to-back pairs and geometric sets.
- [`references/sources.md`](references/sources.md) — sources, check dates and the 2026-12-15 test run.
