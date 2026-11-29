# Study drill · worked example — "plain but beautiful" (เรียบๆ แต่สวย)

The owner sent these on 2026-11-29 as the look he likes: "ชอบพวกนี้นะ เรียบๆ แต่สวยดี". Specs below were read from the live pages (computed CSS in Chrome, 1432 px wide viewport) on 2026-11-29. A third link (a Facebook video page of the same designer) could not be opened: the site blocks fetching.

## Reference 1 · UmarGraphics portfolio
Link: https://umargraphics.lovable.app/ · viewed 2026-11-29 · popularity: site shows none

```
Content ladder: 1st headline "Make your brand easier to recognize." · 2nd portrait card · 3rd intro line, 2 buttons
Grid: container 1152 px max · 2-column hero (text left, image card right) · outer pad 16 px on small screens
Type: Sora (display) + Open Sans (body) · h1 60.8 / 900 / line 1.05 / tracking -3 % · h2 36 / 800 · h3 24 / 800 · body 16 / 400 / line 1.5
      eyebrow labels 11–12 px / 700 / UPPERCASE / tracking +18 %
Ratio: 60.8 → 36 → 24 → 16 ≈ 1.69 · 1.5 · 1.5 (big jumps; display tier is dramatic)
Colour: dominant near-white oklch(0.996 0.001 240) · text near-black oklch(0.2 0.01 60) · grey text oklch(0.5 0.01 60)
        accent yellow #FEBA01 on: 1–2 highlight words in each headline, logo half, small arrows, one card background
Shape: pill buttons and tags (fully round) · cards radius 22 px · soft large shadow under cards
Grouping: numbered list rows 01–06 split by hairlines · 3 stat boxes in a row
Focal device: size + weight 900 + accent colour on the last words of the headline
Background: faint square grid lines, almost invisible
```

## Reference 2 · M.Umar portfolio (Framer)
Link: https://umarxdesigns.framer.ai/ · viewed 2026-11-29 · popularity: site shows none

```
Content ladder: 1st hero sentence "Hi! I'm … a Graphic Designer from Pakistan …" · 2nd purple CTA pill · 3rd avatar, nav
Grid: wide margins, hero text starts at ~20 % of the width; one dark full-bleed band for the stats ticker
Type: Manrope only (one family, two weights) · h1 92 / 400 / line 1.0 / tracking -4 % · section titles 78–90 / 400 · subtitles 34 / 600 · body 17 / 600 · small 12–14
Ratio: 92 → 34 → 17 ≈ 2.7 · 2.0 (very dramatic; the display line is light, small text is heavier)
Colour: light part #F8F8F8 bg + black text · dark part #121212 bg + white and white 50–60 % · accent violet #8C00FF on: the CTA, dots, stat numbers, asterisks
Shape: pills everywhere (radius 100 px) for name tags inside the headline, buttons, chips · cards 14 px
Focal device: huge light-weight headline with words boxed in pills (one filled dark, others outlined)
Background: soft white light streaks on grey; thin outline circles on the dark section
```

## What both do (the recipe to reuse)

1. **Two neutrals + one accent.** Near-white and near-black do ~90 % of the work; one saturated accent (yellow or violet) marks only highlight words, the main button and small dots. This is 60-30-10 pushed to roughly 70 / 25 / 5.
2. **Huge display type with tight tracking**, 4–6× the body size, line height ~1.0, tracking -3 to -4 %. The size jump, not decoration, makes the hierarchy.
3. **Weight contrast inside one or two families:** heavy display + light body (ref 1), or light display + semibold small text (ref 2). Never more than 2 families.
4. **Pill shapes** for buttons, tags and chips; large radius on cards; one soft shadow at most.
5. **Small tracked labels** above sections (eyebrow text, `{01}` numbers) give order without boxes.
6. **Lots of empty space** round the headline; one image or object per screen.
7. **Texture kept almost invisible:** faint grid or light streaks, never a busy pattern.

How to apply to Thai work: Thai cannot take negative tracking or tight line height (marks collide), so get the drama from size and weight instead: Thai display line height ≥ 1.2, tracking 0, and keep the Latin words on the -3 % tracking. Pick a loopless Thai display face with a heavy weight (Kanit, Prompt, Anuphan) and a looped or plain body face (`brand-kit` `references/thai-fonts.md`).

## Lessons for the learning log
- Accent on 1–2 words of the headline, not on whole blocks: the accent stays rare and becomes the focal point.
- Display-to-body ratio 4–6× with ≤ 3 display sizes reads "designed"; many middle sizes read "template".
- Pills and generous empty space carry the "plain but premium" feel; borders, gradients and icons are not needed.
