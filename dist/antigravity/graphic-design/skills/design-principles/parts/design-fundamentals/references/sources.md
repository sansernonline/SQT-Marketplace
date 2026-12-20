# Sources · design-fundamentals

All viewed 2026-11-29. A rule stays only when at least 3 sources agree; house rules for Thai text come from this plugin's earlier owner decisions (`design-review` point 6) and are marked as house rules in the lesson files.

## Lesson 1 · Hierarchy and grouping
- Nielsen Norman Group, Visual Hierarchy in UX (definition, squint test): https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- Nielsen Norman Group, Squint Test (video): https://www.nngroup.com/videos/squint-test/
- Polypane, Debug your visual hierarchy with the squint test: https://polypane.app/blog/debug-your-visual-hierarchy-with-the-squint-test/
- Interaction Design Foundation, The Gestalt Principles: https://www.ixdf.org/literature/topics/gestalt-principles
- Smashing Magazine, Design Principles: Visual Perception and the Principles of Gestalt: https://www.smashingmagazine.com/2014/03/28/design-principles-visual-perception-and-the-principles-of-gestalt/
- KPU Pressbooks, Gestalt Theory (6 basic principles): https://kpu.pressbooks.pub/businesswriting/chapter/gestalt-theory/
- UW–Madison DesignLab, CRAP principles: https://designlab.wisc.edu/resources/design-tips-and-tricks/crap-principles/
- Texas A&M Open Press, Four Principles of Document Design (Robin Williams): https://odp.library.tamu.edu/howdyorhello/chapter/four-principles-of-document-design/
- Mount Holyoke LITS, Design principles: CRAP (Williams, 4th ed. 2015): https://offices.mtholyoke.edu/sites/default/files/design-principles-20180613.pdf

## Lesson 2 · Grid and spacing
- Nielsen Norman Group, Using Grids in Interface Designs: https://nngroup.com/articles/using-grids-in-interface-designs
- Interaction Design Foundation, How To Use Grid Systems: https://ixdf.org/literature/article/how-to-use-grid-systems
- UX Planet, Grids in graphic design (Müller-Brockmann): https://uxplanet.org/grids-in-graphic-design-a-quick-history-and-5-top-tips-29c8c0650d18
- Adobe, Layout grids for wireframes (equal gutters): https://xd.adobe.com/ideas/process/wireframing/layout-grids-for-wireframes
- data.europa.eu Data Visualisation Guide, The grid: https://data.europa.eu/apps/data-visualisation-guide/the-grid

## Lesson 3 · Typography
- Butterick's Practical Typography, Summary of key rules: https://practicaltypography.com/summary-of-key-rules.html
- Butterick, Line spacing: https://practicaltypography.com/line-spacing.html · Point size: https://practicaltypography.com/point-size.html · Line length: https://practicaltypography.com/line-length.html
- spec.fm, Typographic scales (Bringhurst modular scale): https://spec.fm/specifics/type-scale
- Cloud Four, A Responsive Guide to Type Sizing: https://cloudfour.com/thinks/responsive-guide-to-type-sizing/
- Creative Market, Typographic scale ratios: https://creativemarket.com/blog/typographic-scale

## Lesson 4 · Colour
- freeCodeCamp, The 60-30-10 rule in design: https://www.freecodecamp.org/news/the-60-30-10-rule-in-design/
- Vision Australia, Accessible digital colour palettes with 60-30-10: https://visionaustralia.org/business-consulting/digital-access/Creating-accessible-digital-colour-palettes-60-30-10-design-rule
- Prezi, Common colour mistakes and the 60-30-10 rule: https://prezi.com/blog/designer-tips-volume-2-common-color-mistakes-and-the-60-30-10-rule/
- ZURB, Zap color to up your design's value (same value, different hue): https://zurb.com/university/lessons/53
- W3C, WCAG 2.2 contrast minimum 1.4.3: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (also cited in `design-review`)

## Lesson 5 · How AI critics fail and what helps
- Zhang et al., SlideAudit (UIST 2025): full flaw taxonomy gave the largest gain; computational hints did not: https://arxiv.org/html/2508.03630v1
- Nag et al. (Adobe Research), Agentic Design Review System (2026): one reviewer per facet plus a meta-agent beats one model; misses subtle misalignment: https://arxiv.org/html/2508.10745v2
- An et al. (Microsoft Research Asia), Can VLMs assess graphic design aesthetics? (2026): best model 0.73 on judgment, < 0.20 IoU on localisation; indicator-grounded reasoning helps, generic reasoning does not: https://arxiv.org/html/2603.01083
- Duan et al., Visual prompting with iterative refinement for design critique (2025): https://arxiv.org/abs/2412.16829

## Study drill worked example (owner's picks, read in Chrome 2026-11-29)
- UmarGraphics: https://umargraphics.lovable.app/
- M.Umar (Framer): https://umarxdesigns.framer.ai/

## Study drill
- Smashing Magazine, Copy if you can: improving your UI design skills with copywork: https://www.smashingmagazine.com/2017/02/improving-ui-design-skills-copywork/
- Designlab / UX Planet, The value of copywork in learning UI design: https://uxplanet.org/the-value-of-copywork-in-learning-ui-design-b0b40695c1be
- Dan Mall, Stealing your way to original designs: https://danmall.com/learn/process-craft/stealing-your-way-to-original-designs/
- CreativePro, How to be a better designer: study the past: https://creativepro.com/?p=14412232

## Instruction borrowed from repos (read 2026-12-15)
Short quotes with a source tag; numbers are examples, not fixed rules.
- anthropics/skills · `skills/frontend-design/SKILL.md` ("Design principles") · commit `c82f95bc9d46711013adb11f692bcd915f559ce0` · Apache-2.0 · read 2026-12-15 · adapted: one quote, used in `hierarchy-and-gestalt.md` 1.4a
- Leonxlnx/taste-skill · `skills/taste-skill/references/system.md`, `references/backgrounds.md` · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · MIT · read 2026-12-15 · adapted: short quotes, 90-95 % neutral and under 3 % accent shown as screen and quiet-work examples in `colour.md`
- pbakaus/impeccable · `skill/reference/{typeset,layout,craft-floor,colorize}.md` · commit `a5e851836e762f73cd00282c20e4311ac059303f` · Apache-2.0 · read 2026-12-15 · adapted: short quotes in `typography.md`, `layout-grid.md`, `colour.md`; light-on-dark tracking limited to Latin
- nextlevelbuilder/ui-ux-pro-max-skill · `.claude/skills/ui-ux-pro-max/references/quick-reference.md` · commit `2fb3173ce9dced5df78755fd71c1bbee421c6701` · MIT · read 2026-12-15 · adapted: one dark-mode quote in `colour.md`
