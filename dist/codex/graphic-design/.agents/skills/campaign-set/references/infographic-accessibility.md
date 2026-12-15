# Infographic: colour-blind and dyslexia-friendly checks

Open when an infographic, chart post or number card is built, and before its ship gate. Layout of a number post is in `platform-formats.md` ("Number posts"); chart rules and Thai chart fonts are in `software-development` `data-analysis`. This file adds the two reader checks. Status labels follow `superuser` `references/evidence.md`.

## 1 · Build rules (what to do while drawing)

1. **One message first.** Title states the finding, one chart or one flow per image, source small at the bottom. A reader with dyslexia loses the thread in dense blocks, so split a long story into a swipe carousel, one idea per slide.
2. **Colour never carries meaning alone.** Pair every colour with a second cue: direct label, pattern, shape, line style or position. Source: WCAG 2.2 success criterion 1.4.1 "Use of Color", level A (opened 2026-12-10, https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
3. **Graphic parts contrast 3:1 or more** against what sits next to them (bars, lines, icons, chart edges). Source: WCAG 2.2 SC 1.4.11 Non-text Contrast, level AA (same date, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Text keeps 4.5:1 (3:1 for large text), per `design-principles`.
4. **Avoid pairing red with green, and green with brown or orange**, as the only difference. These are the pairs people with the common red-green type confuse (จากแหล่งรอง · confirm with a simulator, step 3).
5. **Label bars and lines directly** instead of a legend that needs colour matching; when a legend is needed, order it as the chart is ordered.
6. **Use lightness steps**, not hue steps, for ordered data (light to dark one hue). Lightness survives every colour-vision type.
7. **Ranges and thresholds** (good / warning / bad) get an icon or word as well: "ผ่าน" with a tick, "ไม่ผ่าน" with a cross.

## 2 · Dyslexia-friendly text rules

Source: British Dyslexia Association style guide 2023 (cdn.bdadyslexia.org.uk, returned 403 to the fetch tool on 2026-12-10, so figures here come from secondary guides that cite it; `(รอยืนยัน · ภายนอก: open the BDA PDF by hand and confirm each number)`).

| Rule | Value used here | Label |
|---|---|---|
| Type | Plain sans-serif; no decorative or script faces. Thai: a loop-less or clear-looped face with open counters (for example Noto Sans Thai, IBM Plex Sans Thai, Sarabun) | อนุมาน for Thai faces; the BDA text covers Latin |
| Size | 12 to 14 pt or larger in print; on a feed image keep body text readable at phone width (see `platform-formats.md`) | จากแหล่งรอง (Wigan council guide quoting BDA) |
| Line spacing | About 1.5 times the type size | จากแหล่งรอง (Dyslexia Scotland) |
| Alignment | Left-aligned, ragged right; no full justify (it opens uneven word gaps) | จากแหล่งรอง |
| Emphasis | Bold for emphasis; avoid italics, underline and long all-caps runs | จากแหล่งรอง |
| Line length | Short lines, about 60 to 70 characters at most; Thai has no word spaces, so break at phrase ends | อนุมาน |
| Background | Soft off-white or pale tint rather than stark white on black-and-white; keep text contrast 4.5:1 or more | จากแหล่งรอง |
| Paragraphs | Short blocks with headings and bullets; one idea per block | จากแหล่งรอง |

Evidence note: Dyslexia Scotland reports no consistent gain from one typeface over another and says spacing and layout matter more than letter shape. Treat the font list as a safe default, and spend effort on spacing, line length and short blocks first.

## 3 · Check before ship (tick every line)

1. Run a colour-vision simulation on the PNG for red-green (deuteranopia and protanopia) and blue-yellow (tritanopia). Free tools: Coblis in the browser, or Chrome DevTools Rendering tab "Emulate vision deficiencies" (names as of 2026-12-10, not opened this round, so check they still exist). Every category must still be told apart by label, shape or lightness.
2. Convert a copy to greyscale. Series and states must still differ.
3. Measure the ratios in rules 1.3 and 1.4 with a contrast checker; write the lowest one found.
4. Read the text rules in section 2 against the file: font, size, spacing, alignment, emphasis.
5. Squint test at feed size: the one message is still the first thing seen.
6. Alt text (1 Thai line: what is seen plus the numbers on the image) is written, since a chart image is invisible to a screen reader.

Record the result as one line in the asset matrix row: `เช็คคนตาบอดสี: ผ่าน (วิธี: จำลอง 3 แบบ) · dyslexia: ผ่าน`. A check not run is written `ยังไม่ได้ตรวจ`, never ticked.

## 4 · Palette starting point

A palette that holds up under all three simulations is one hue in lightness steps plus one contrasting accent; for 3 to 5 categories use a published colour-blind-safe set (Okabe-Ito, Paul Tol) and still add labels. `(รอยืนยัน · ภายนอก: open the Okabe-Ito and Tol pages and copy the hex values; not fetched this round, do not type them from memory)`.

## Diagram or screenshot: choose by the point of the card

"A diagram, when the point is how things connect ... A UI fragment, when the point is what the user sees or does ... Never a diagram of a screen. One diagram a section" (taste-skill diagrams).
