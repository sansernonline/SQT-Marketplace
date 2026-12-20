# Lesson 4 · Colour

Colour does three jobs: sets the mood, separates levels, and points at the one action. Value (light vs dark) does most of the work; hue comes second.

## 4.1 Value before hue

- Build or check the layout in greyscale first. If the focal point and reading order fail in grey, more colour will not save it (ZURB; common design-school practice).
- Two colours with different hues can have the same value and then merge in grey and for colour-blind viewers. The script's `gray.png` shows this.
- Keep a clear value step between text and its background and between levels.

## 4.2 Roles: 60 · 30 · 10

| Role | Share | Typical use |
|---|---|---|
| dominant | ~60 % | background, large fields; sets the mood |
| secondary | ~30 % | panels, large shapes, secondary text blocks |
| accent | ~10 % | the 1st item or the one action only |

The numbers are a guide, not a law (several sources say adjust them). Quiet register, for example for screens and calm work: the surface stays "90 to 95% neutral" with colour coming from photographs, the product and real logos, and one accent takes for example under 3% (taste-skill system). General graphic work keeps the 60 · 30 · 10 shares above. What matters: one dominant, one supporting, one accent that is rare. The accent loses its pull when it appears in many places. The script reports the colour shares of the render.

## 4.3 Choosing the palette

- Start from the brief's `สี` tone and the direction's reference (`superuser` `design-gate/design-references` `references/content-to-theme.md` sections 3–4); brand-locked work keeps the brand colours and only decides which one leads.
- Harmony types: monochrome (one hue, many values: safe, calm) · analogous (neighbours: warm or cool mood) · complementary (opposites: strong pop for the accent) · split-complementary (softer pop). Pick one type per direction and write it in the direction line.
- Neutrals are part of the palette: pick a tinted off-white and an off-black that lean to the dominant hue instead of pure #FFFFFF and #000000 on large areas.
- A background can be sampled from the client's real material: a place's walls, paper or shopfront, or a product photo's backdrop. A second ground of "the same hue (within 20 degrees)" and for example 0.06 to 0.15 darker gives panels without a new colour (taste-skill backgrounds).
- Emphasise by contrast, not by colour: "no marker highlights or coloured bars behind words" (taste-skill system). Use weight, size or contrast, and do not colour a single word of a headline either (an AI tell in `design-gate` no-ai-look `catalog.md`). A solid box behind text placed for contrast on a busy picture is not a highlight and stays allowed (`thumbnail.md` rule 4, `design-review` item 3).
- When deriving OKLCH ramps, "vary lightness and reduce chroma near white and black"; do not hold high chroma at the extremes (impeccable colorize).
- Dark mode needs its own design: "design surface elevation and contrast explicitly; do not invert the light theme mechanically" (impeccable colorize). Use "desaturated / lighter tonal variants, not inverted colors; test contrast separately" (uipro quick-reference).
- Photos bring their own colour: sample the palette from the hero photo so they do not fight. Tint only stock or mood photos toward the palette; never re-colour a photo of the client's product, people or place (`product-images.md`).

## 4.4 Contrast and access (WCAG 2.x AA)

- Body text ≥ 4.5:1 against its background; large text (≥ 24 px, or ≥ 19 px bold) ≥ 3:1; icons and key graphic marks ≥ 3:1.
- Text over a photo: check the worst spot under the text, not the average. When it fails, move the text to a calm part or off the photo, or set it in a solid box; a scrim is the last resort (`design-review` item 3).
- Meaning never rests on colour alone: a price change also has an arrow or a word; a "sale" tag also has a word.
- Check with the script: `--pair "#FFFFFF:#1D4ED8"` prints the ratio and pass or fail.

## 4.5 Checks
- Greyscale version keeps the hierarchy.
- One dominant, one secondary, one rare accent; accent sits on the 1st item or the action.
- Harmony type named in the direction line, with a 1-line reason for main and accent colour.
- Every text and key-mark pair passes WCAG AA; nothing is told by colour alone.
