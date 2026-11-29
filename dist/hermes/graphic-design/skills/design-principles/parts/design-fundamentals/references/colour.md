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

The numbers are a guide, not a law (several sources say adjust them). What matters: one dominant, one supporting, one accent that is rare. The accent loses its pull when it appears in many places. The script reports the colour shares of the render.

## 4.3 Choosing the palette

- Start from the brief's `สี` tone and the direction's reference (`superuser` `design-gate/design-references` `references/content-to-theme.md` sections 3–4); brand-locked work keeps the brand colours and only decides which one leads.
- Harmony types: monochrome (one hue, many values: safe, calm) · analogous (neighbours: warm or cool mood) · complementary (opposites: strong pop for the accent) · split-complementary (softer pop). Pick one type per direction and write it in the direction line.
- Neutrals are part of the palette: pick a tinted off-white and an off-black that lean to the dominant hue instead of pure #FFFFFF and #000000 on large areas.
- Photos bring their own colour: sample the palette from the hero photo, or tint the photo toward the palette, so they do not fight.

## 4.4 Contrast and access (WCAG 2.x AA)

- Body text ≥ 4.5:1 against its background; large text (≥ 24 px, or ≥ 19 px bold) ≥ 3:1; icons and key graphic marks ≥ 3:1.
- Text over a photo: check the worst spot under the text, not the average; add a scrim or move the text when it fails.
- Meaning never rests on colour alone: a price change also has an arrow or a word; a "sale" tag also has a word.
- Check with the script: `--pair "#FFFFFF:#1D4ED8"` prints the ratio and pass or fail.

## 4.5 Checks
- Greyscale version keeps the hierarchy.
- One dominant, one secondary, one rare accent; accent sits on the 1st item or the action.
- Harmony type named in the direction line, with a 1-line reason for main and accent colour.
- Every text and key-mark pair passes WCAG AA; nothing is told by colour alone.
