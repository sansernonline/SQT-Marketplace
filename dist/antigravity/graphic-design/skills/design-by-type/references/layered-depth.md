# Layered depth · design-by-type

A layered direction builds the piece from flat sheets stacked back to front, so the eye reads distance from the order of the sheets, their colour and the shadow between them. The owner asked for it across design work on 2026-12-15: "อยากให้ปรับ skill gaphic-design ให้มีการออกแบบหลาย layer สวยดีนะ". It goes further than the 3-layer depth in [`polish.md`](polish.md): here the layers are the idea itself, not a finish added at the end.

## When it fits

| Type | How many layers | Where the layers go |
|---|---|---|
| Poster · key visual · event cover | 4–7 | A whole scene: far sheets behind, the hero on a near or middle sheet, the title on its own top sheet |
| Banner · social post · thumbnail · slide title | 3–5 | Background scene in sheets, the product or face on a front sheet that breaks the frame |
| Word/PDF cover | 3–4 | Sheets along one edge or the bottom third, leaving a calm area for the title |
| Logo · app icon | 2–3 plates or folded bands | The mark cut from stacked plates, or one shape folded into bands (section below); every plate must still read at 16–32 px. App icon files for Apple and Android carry no baked shadow (see the app icon section) |
| Menu · price tag | 2–3 | Only the header band; the price list stays flat so it reads fast |
| LINE rich menu · sticker (`line-design`) | 2–3 inside each tile or sticker | Each tile stays one tap target with its label on top; a sticker keeps its outline readable on both chat backgrounds |
| Campaign set in many sizes (`campaign-set`) | Same plan in every size | Keep the same far, middle and near sheets; drop far sheets first in the smallest size |
| Video cover · motion (`video-editing`) | 3–5 | Sheets can move at different speeds (parallax); the near sheet moves most |
| Print: flyer · name card · booklet (`print-ready-files`) | As the type above | Flatten shadows and transparency before the CMYK export and check the proof, because a soft shadow can print muddy |
| Marketplace product photo (`marketplace-product-images`) | Skip on the main image | Follow the platform's image rules first; layers fit only extra images or banners the rules allow |

The layer counts are starting values from the paper-cut skill's test run and the platforms below, not limits: use fewer when the piece is small or the message is short. Skip the layered direction when the project's design profile asks for flat or minimal work, or when the piece is mostly data (a table, a chart), because stacked sheets fight the numbers for attention.

## How to build it

1. **Plan the planes before drawing.** Name what sits on the far, middle and near sheets, and which sheet holds the focal item. The focal item usually sits on the middle or front sheet with calmer sheets around it, because detail draws the eye and a busy back sheet steals it.
2. **One colour ramp, far to near.** Far sheets are paler, lower in contrast and less detailed; near sheets are deeper and sharper. This is how distance looks in real air (atmospheric perspective), so the eye reads depth without thinking. Take every sheet colour from one ramp; a colour that jumps out of the ramp reads as a hole, not a layer. Brand colours the owner chose keep their exact value: make the other sheets from white or black mixed into them, not new tints.
3. **Shadow says how far apart two sheets are.** A bigger, softer shadow means a bigger gap. Keep one light direction for every shadow on the piece. On a dark background a shadow barely shows, so separate sheets there with a lighter tone on the nearer sheet instead.
4. **Edges stay clean.** Smooth curves or crisp cuts, no feathered or blurred edges, because a soft edge looks like a mistake when the sheet is meant to be paper or a plate.
5. **Text gets its own top layer.** Put titles on a calm sheet or a solid panel, and check contrast against the busiest sheet under the text, not the average.
6. **Leave space between the stacks.** A layered piece crowds fast. Keep one open area for the eye to rest, usually behind or above the title.

Draw the sheets with the `paper-cut-geometric` skill (`scripts/svg_art.py papercut`) for a scene or background, then lay the title and logo over it in HTML or SVG. Its `references/paper-cut.md` holds the curve, ramp and shadow technique; this file decides where layers belong in each type.

## Folded layers inside one shape

One outline (a shield, a tile, a letter) is cut into 2–3 bands that look like one sheet folding over itself, so the mark gains depth without leaving its outline. The owner liked this on 2026-12-16 from a blue shield icon in the Microsoft style (`Desktop/issue/2026-12-14_13-38-24.png`). Microsoft's 2025 icons work the same way: "smooth folds and curves" replaced sharp edges, and fewer parts read better small (Word's icon went from four bars to "just three, improving legibility at small sizes").

Round 11 of the Aurio icon cut a gold leaf into thin ridges, flat facets and a curled corner, and the owner answered "ไม่เห็นสวยเลย fold ไม่เหมือนกับตัวอย่างนะ" (2026-12-16). Round 12 measured the example first and was accepted ("a พอได้"); the owner then asked that the middle band "ไม่ดูเป็นรอง อยากให้ smooth เหมือนตัวอย่าง", and once light rims were added along the edges, that the bands looked raised rather than stacked ("อยากให้มันดูซ้อนกัน อันนี้มันดูแล้วเป็น นูนๆ"). The steps below come from those rounds; every number in them is an example value measured on that icon (2026-12-16), not a rule to copy.

1. **The outline reads alone.** Fill the outline flat in one colour first and check it at 16 px; the folds come after and never change the outer edge.
2. **Measure the example before drawing.** When the owner gives an image to match, sample its colours on a grid and note where each band edge sits (a 15-line Pillow loop that prints hex values every 14 px is enough), then put your render beside it at the same size before anyone else sees it. In the shield example each shared edge runs straight down from the top, sweeps about 45 degrees down-left in one smooth S, then runs straight down again: one cubic curve with vertical tangents at both ends and handles about 45% of its drop, not a zigzag of short arcs.
3. **Wide bands of equal weight.** 2–3 bands, each about a third of the width. A narrow band squeezed between a light one and a dark one reads as a joint, not a layer (critic on the Aurio middle band: 5/10, then 7/10 after widening it by about 30%). Thin ridges and flat facets are a different look and do not count as folds.
4. **Stacked, not raised: shadow behind, nothing in front.** Where a band lies over the next, the band behind is darkest right at the edge and lightens away from it, and the band in front stays flat or turns slightly darker up to its own edge. Draw the shadow as 2 copies of the front band clipped inside the band behind: a contact shadow with a small offset and blur that keeps the edge sharp, and a wide soft one that fades over about a quarter of the band, as in the shield example (one even blur at every fold looks repeated). Never brighten the front band along the edge: a light rim beside a shadow is a bevel, and the bands read as raised ridges. Test the render, not your eye alone: sample brightness along 3–5 rows across the bands; at each edge the last part of the band in front must not be lighter than its middle, and the first part of the band behind must be darker than further in. The shield example passes this; the Aurio logo with rims failed at 6 of 8 edges (5 rows, measured 2026-12-16). No drop shadow outside the outline, no glossy line or spot.
5. **Round the band ends.** Where an edge meets the outline, turn it out under the outline (the front band ends round and the band behind tapers away); an edge that hits the outline at a right angle reads as a square step. At the top, run the edge along the top edge for a short way so the front band's corner is a rounded lobe.
6. **One light for the whole mark, clear steps between layers.** Light comes from one corner. Each band gets at most a gentle wash that darkens away from that corner, never one that lightens toward the band's own edge. A narrow bright line down the middle of a band reads as a plastic tube, and extra streaks read as smudges. The nearest band is lightest and the far band deepest; a brand colour the owner chose stays exact and the others mix white or black into it. Step the layers clearly, measuring each band's brightness in its middle, clear of edges and shadows: in the shield example each layer behind has about three quarters of the brightness of the one in front, and the deepest about half of the middle (shield about 170 · 128 · 57, Aurio 184 · 139 · 70, on a 0–255 scale, measured 2026-12-16, with the brand gold exact in Aurio's middle band). Closer steps merge at icon size and read as one surface.
7. **Check small and make the one-colour version.** At 16 and 32 px the outline still reads; if neighbouring bands merge, widen the lightness step or drop to 2 bands. The one-colour version (mono, reverse, stamps) is the outline with each fold cut as a gap, drawn without the top lobe, which leaves a sliver in one colour. Platform files follow the app icon rules below (layers handed over separately, no baked shadow); flat files such as a favicon keep the folds drawn in.

Build it in SVG from 4 parts: the S edge as one path, each band as a region closed along the outline, each shadow as 2 blurred copies of the band in front clipped to the band behind, and the one-colour version as the outline in a mask with each edge stroked out as a gap. (The Aurio scripts that did this, `fold12.py` and `export_final_fold.py`, live in that project, not in this plugin.)

## App icons are already built from layers

- **Apple (iOS · iPadOS · macOS · watchOS):** the icon is a background layer plus one or more foreground layers in Icon Composer, and the system draws the highlights, shadows and translucency between them. Hand over the layers separately, with clean edges and no shadows or bevels baked in; vary opacity on foreground layers for depth.
- **Android adaptive icons:** a foreground and a background layer, each 108×108 dp, main content inside the central 66×66 dp, no mask or shadow in the files.
- For web, favicon and any platform that takes one flat file, export a flattened version with the shadows drawn in, and check it at 16, 32 and 64 px with `scripts/small_size_sheet.py`.

## Check before sending

- Squint at the PNG: can you count the sheets and tell which is nearest? If two neighbouring sheets merge, widen the tone step or the shadow between them.
- At the real viewing size (feed width, 168 px thumbnail, 16–32 px icon) the focal item still reads; if not, drop sheets until it does.
- No colour leaves the ramp, and every shadow falls the same way.
- Folded bands: the render sits beside the owner's example at the same size, every fold has its shadow and no light rim, the brightness test in step 4 passes, band ends are round, and no band is much narrower than the others.
- The layered direction differs from the other 2 directions in structure, not only in having shadows.

## Sources (opened 2026-12-15)

- Apple HIG · App icons — https://developer.apple.com/design/human-interface-guidelines/app-icons (background and foreground layers; the system adds highlights and shadows, so no drop shadows between layers or bevels; clearly defined edges; vary foreground opacity for depth)
- Android Developers · Adaptive icons — https://developer.android.com/develop/ui/views/launch/icon_design_adaptive (2 layers, 108 and 66 dp, no mask or shadow in the file; also in `icon-design` `references/specs.md`)
- Material Design 1 · Elevation and shadows — https://m1.material.io/material-design/elevation-shadows.html (softer, larger shadows show a higher elevation; without a shadow the elevation is unclear)
- Microsoft Design · Fluid forms, vibrant colors (Jon Friedman, 2025-10-01, opened 2026-12-16) — https://microsoft.design/articles/fluid-forms-vibrant-colors/ ("smooth folds and curves"; Word's bars cut from four to "just three, improving legibility at small sizes"; richer gradients)
- Microsoft Design · Redesigning the Office app icons (Jon Friedman, 2018-11-29, opened 2026-12-16) — https://microsoft.design/articles/redesigning-the-office-app-icons-to-embrace-a-new-world-of-work/ ("Separating these into two panels also adds depth")
- Ctrl+Paint · Are you remembering FMB — https://www.ctrlpaint.com/blog/are-you-remembering-fmb (foreground, middle ground, background; distant objects are lower contrast and less saturated)
