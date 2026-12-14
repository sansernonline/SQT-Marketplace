# Lesson 6 · Form and rhythm

The principles lessons 1–4 do not cover: shape, proportion, rhythm, movement, texture and the rest below. Each is a rule, 1 line of why, and how to check. Numbers are labelled examples with a source, not fixed values (owner rule 2026-12-07). Hierarchy and CRAP stay in `hierarchy-and-gestalt.md`; grid, balance and thirds placement stay in `layout-grid.md`; type scale stays in `typography.md`.

## 6.1 Shape and form

- **Rule:** pick one dominant shape language per piece (rounded, angular or organic) and repeat it. A shape that differs from its repeated neighbours becomes the focal point.
- **Why:** a shape is an area set apart by line, colour, value or texture, and the eye reads a difference in form as emphasis ([S2], [S1]). "One language" is our reading, in line with the `design-method` rule of one language per piece.
- **Check:** list the corner styles in use. More than one without a reason is a hit.

## 6.2 Proportion

- **Rule of thirds:** a first sketch, not a law. It was first written down by John Thomas Smith in 1797 about 2:1 proportions, not a grid. A 2014 study found it plays "only a minor, if any, role" in large sets of photographs and paintings ([S6]).
- **Golden ratio (1:1.618):** one possible ratio for a modular scale, nothing more. A 1999 study of 565 paintings found canvases averaging 1.34, not 1.618. The Mona Lisa claim "is not supported by Leonardo's own writings" ([S5]). Never give "because the golden ratio" as the reason for a layout.
- **Modular scale:** sizes come from a base and one ratio, multiplied up and divided down ("a prearranged set of harmonious proportions", Bringhurst, quoted in [S15]). Take the base from the body text size. Use it for spacing and margins too, not only type.
- **Aspect ratio is a proportion choice.** Formats come fixed. Design the crop-safe core first. Example: Google responsive display ads use 1.91:1, 1:1 and 9:16 ([S13]; display campaigns are moving to Demand Gen per a search result, not opened, so recheck before production).
- **Check:** every size and gap traces to the base and ratio written in the work notes.

## 6.3 Rhythm and repetition

- **Rule:** repeat a small set of units at regular intervals in spacing, size and colour, so the eye predicts the next unit. Break the rhythm once on purpose to make a focal point. Across a series (carousel, deck, pack family) keep the same units.
- **Why:** Müller-Brockmann used scale, rhythm and repetition in his Tonhalle posters ([S27]). Sources disagree whether rhythm, repetition and pattern are separate principles ([S21]), so this plugin merges them.
- **Check:** squint. Do the repeated units line up at equal steps? Is there at most 1 deliberate break?

## 6.4 Emphasis

- **Rule:** 1 dominant element, then a clear 2nd and 3rd. Isolation also emphasises: more space around an element makes it its own group.
- **Why:** NN/g advises at most about 3 sizes, the most important item largest, and 2 large elements at most ([S1], [S3]). IxDF calls this dominance, "a single clear focal point" ([S2]).
- **Check:** blur the image. In one NN/g test the intended hierarchy held at blur radii 5 and 10 px, and an unintended focal point appeared at 20 px ([S3]). Our squint test is the same idea.

## 6.5 Unity and variety

- **Rule:** the parts feel like one whole (same shape language, colour roles, spacing, image style). Add variety only to mark categories or ranks, using colour or size. Do not lower text contrast to de-emphasise.
- **Why:** unity is IxDF's term for one whole ([S2]); the contrast-for-categories advice is from NN/g ([S1]). In a set, the same word, icon or action must mean the same thing, which is Nielsen heuristic 4, consistency and standards ([S17]).
- **Check:** put all pieces of a set side by side. Each difference must have a stated job.

## 6.6 Movement and direction

- **Rule:** plan the eye path: entry point, route, exit at the action. Put the most important items near the top and leading side. Aligned edges group items as related; indentation reads as subordinate.
- **Why:** Apple says content is often viewed top to bottom and leading to trailing side ([S22]). NN/g found 4 scanning patterns on text pages: F-pattern (worst), spotted, layer-cake (best, scans headings) and commitment. The F-pattern mirrors in right-to-left languages ([S4], [S28]).
- **Steering devices** (lines, gazes, arrows) (ยังไม่ได้ตรวจ): no opened page backs this as a general claim.
- **Check:** trace the path with a finger on the blur. It must start at the 1st item and end at the action.

## 6.7 Scale contrast

- **Rule:** use a clear step between ranks, not near-equal sizes. In poster and cover work, a large crop against a small caption builds depth (ยังไม่ได้ตรวจ: common practice, no opened source).
- **Why:** scale signals rank ([S1]). Screen-only example from NN/g: body 14-16 px, subheaders 18-22 px, headers up to 32 px ([S3]). Do not copy these to print.
- **Check:** each pair of neighbouring ranks differs visibly at thumbnail size. Sizes still come from one ratio (`typography.md` 3.x).

## 6.8 Figure-ground

- **Rule:** make the figure clear. The eye separates figure from ground by edges, size, convexity and colour; smaller, convex, enclosed regions tend to read as figure. Use negative space on purpose and check it does not flip into an unintended shape. Text over an image must be clearly the figure.
- **Why:** a design that allows both readings gives a reversal, as in Rubin's vase ([S20]). NN/g ties closure and negative space to logos such as the NBC peacock ([S1]). Low-contrast text on a busy photo fails both separation and the WCAG ratio ([S7]).
- **Check:** view the piece in 1 colour, then inverted. Then view it blurred. The figure must survive each.

## 6.9 Texture

- **Rule:** texture is surface quality, real or implied. Use it as a second layer behind a clear hierarchy, and keep grain or paper texture the same across a set.
- **Why:** texture is an element in IxDF's list ([S2]). The caution that it competes with type when it carries value contrast is our reading; no opened page measures it.
- **Print:** stock, finish and emboss are fixed in the print spec, not on screen (ยังไม่ได้ตรวจ; see `print-ready-files`).
- **Check:** text over texture still passes the contrast pair in `colour.md`.

## 6.10 Image direction

- **Rule:** use images that carry information (the product, real staff). Skip decorative stock. Keep the subject centred and uncluttered, because images get resized. Direct one style across a set (subject, crop, light, angle, background).
- **Why:** NN/g found users look at informative images and ignore generic ones; poor cropping adds to dismissal; an enlargement should be at least twice the thumbnail ([S29]). Content that looks like an ad is skipped ([S30]).
- **Ad-platform example:** product as the focus, blank space under 80% of the image, real settings in natural light, no collage, no mirror image, no logo or text overlaid ([S13], Google responsive display ads).
- **Check:** crop to the smallest format in the set. Is the subject still whole and the point still clear?

## 6.11 Icon consistency

- **Rule:** the same icon means the same thing everywhere. Label every icon, and keep labels visible. One stroke weight, corner radius and grid across the set (values: see `icon-design`; no source opened here).
- **Why:** few icons are universal (home, print, search); hover-only labels fail on touch ([S18]). NN/g's "5-second rule": if you cannot think of an icon in about 5 seconds, users will not understand it either ([S18]). Icons that carry meaning need at least 3:1 non-text contrast; decorative icons and logos are exempt ([S10]).
- **Check:** list each icon with its meaning. Any icon with 2 meanings, or 2 icons with 1 meaning, is a hit.

## 6.12 Checks
- One dominant shape language; any odd shape is the focal point on purpose
- Sizes and gaps trace to one base and ratio; no reason given as "golden ratio"
- Rhythm is regular with at most 1 deliberate break
- Blur shows 1 focal point and the intended path; unity holds across the set
- Figure survives 1 colour, inverted and blurred
- Texture and images are the same style across the set and do not hurt text contrast
- Icons are labelled, consistent and pass 3:1 where they carry meaning

## Sources

All viewed 2026-12-14.

- [S1] Nielsen Norman Group, "Principles of Visual Design". https://www.nngroup.com/articles/principles-visual-design/ (viewed 2026-12-14)
- [S2] Interaction Design Foundation, "Design Principles". https://ixdf.org/literature/topics/design-principles (viewed 2026-12-14)
- [S3] Nielsen Norman Group, "Visual Hierarchy in UX: Definition". https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ (viewed 2026-12-14)
- [S4] Nielsen Norman Group, "F-Shaped Pattern of Reading on the Web". https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ (viewed 2026-12-14)
- [S5] Wikipedia, "Golden ratio" (first 100,000 characters read). https://en.wikipedia.org/wiki/Golden_ratio (viewed 2026-12-14)
- [S6] Wikipedia, "Rule of thirds". https://en.wikipedia.org/wiki/Rule_of_thirds (viewed 2026-12-14)
- [S7] W3C, WCAG 2.2 Understanding SC 1.4.3. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (viewed 2026-12-14)
- [S10] W3C, WCAG 2.2 Understanding SC 1.4.11. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (viewed 2026-12-14)
- [S13] Google Ads Help, responsive display ads best practices. https://support.google.com/google-ads/answer/9823397?hl=en (viewed 2026-12-14)
- [S15] A List Apart, "More Meaningful Typography". https://alistapart.com/article/more-meaningful-typography/ (viewed 2026-12-14)
- [S17] Nielsen Norman Group, "10 Usability Heuristics". https://www.nngroup.com/articles/ten-usability-heuristics/ (viewed 2026-12-14)
- [S18] Nielsen Norman Group, "Icon Usability". https://www.nngroup.com/articles/icon-usability/ (viewed 2026-12-14)
- [S20] Wikipedia, "Figure-ground (perception)". https://en.wikipedia.org/wiki/Figure%E2%80%93ground_(perception) (viewed 2026-12-14)
- [S21] Wikipedia, "Principles of art" (low authority). https://en.wikipedia.org/wiki/Principles_of_art (viewed 2026-12-14)
- [S22] Apple HIG, "Layout". https://developer.apple.com/design/human-interface-guidelines/layout.md (viewed 2026-12-14)
- [S27] Wikipedia, "Josef Müller-Brockmann". https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann (viewed 2026-12-14)
- [S28] Nielsen Norman Group, "Text Scanning Patterns". https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ (viewed 2026-12-14)
- [S29] Nielsen Norman Group, "Photos as Web Content". https://www.nngroup.com/articles/photos-as-web-content/ (viewed 2026-12-14)
- [S30] Nielsen Norman Group, "Banner Blindness: Old and New Findings". https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ (viewed 2026-12-14)
