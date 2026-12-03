# Principle · documents, slides and diagrams that engineers make
> A reader can open each page or picture and understand its point alone, with no one explaining, and the whole set looks like one piece of work.

The team's in-depth design method is in superuser `design-gate/parts/design-method/guide.md` and the project's central style. This file gives only the principles a reviewer can check by eye.

## What good work looks like
1. **One page or slide, one main message: write it as a summary sentence in the title, then use a picture or numbers as evidence** — A title that is only a topic with bullets leaves the reader to find the point · Check by eye: reading only the titles of all pages in a row gives the full story, and no two pages share a title (S1, S2, S3)
2. **One diagram answers one question for one group of readers at one level of detail; if it is complex, split it into several views** — A picture with everything in it is unreadable and hard to change · Check by eye: you can say in one sentence what question the picture answers, and it does not mix what runs at runtime with what is structure in the same picture (S4, S5, S6)
3. **Every box has a name and a type, every line has a direction and a label for the relationship, and the diagram has a title and a legend** — An arrow with no label can be read several ways · Check by eye: no box or line makes the reader guess, and the picture can be read without the body text (S4, S5, S6)
4. **The whole set uses one style: the same colors, fonts, spacing and symbols, built from a central template, with no per-page decoration** — Things that look the same should mean the same, and consistency lowers the reader's effort · Check by eye: lay the pages side by side and colors, title sizes and shapes that mean the same thing match on every page, with no decoration that says nothing (S6, S7, S8, S3)
5. **Readable by size and enough color contrast** — Low text contrast makes reading impossible for people with weak eyesight, and harder when projected or printed · Check by eye: normal text has a contrast ratio of at least 4.5:1 against its background and large text at least 3:1, per the Web Content Accessibility Guidelines (WCAG) 2.2 standard, and it stays clear when projected or printed in black and white (S9, S8, S3)
6. **Never let color alone carry meaning; use a palette that color-blind people can tell apart, and add shapes or labels** — Some color-blind people cannot tell certain pairs apart, so a picture that separates data series by color alone disappears for them · Check by eye: convert the picture to black and white and you can still tell the data series or statuses apart (S9, S10, S11)
7. **Pictures and charts have text alternatives, and the document has a heading structure a screen reader can walk through** — People who cannot see the picture must get the same substance · Check by eye: every picture that carries meaning has a short description, a complex picture has a long description or a data table alongside in the content, and heading levels are not skipped (S12, S3, S9)
8. **Break Thai text at word boundaries, embed a font that has all vowels and tone marks, and check the actually exported file** — Thai has no spaces between words, and a line breaker that does not know words will cut mid-word · Check by eye: no Thai word is split across lines, stacked vowels and tone marks do not collide, and the exported file still looks right when opened on another machine · **Thailand only** (S13, S14, S15)

## Common mistakes
- Put everything on one slide to be "complete" → nobody knows what to remember (S1, S2)
- Auto-generated diagrams where every picture looks different → the set looks made by several people and cannot be compared (S6, S7)
- Arrows with no label, or two-way arrows with no stated reason → readers guess the data direction wrong (S4, S6)
- Use color alone for status (green pass, red fail) → color-blind readers or black-and-white prints cannot tell them apart (S9, S10)
- Adjust colors or fonts by hand page by page → changing the theme later means going through every page (S3, S8)
- Check only in the editor and never open the exported file → fonts go missing and Thai word breaks go wrong when the reader opens it (S14, S15)

## Use with
skills: `document-design` · `diagrams` · `slide-deck` · `graphic-design:design-by-type` · playbook: `project-docs` · `review` · superuser: `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · Assertion-Evidence Approach, Michael Alley, Penn State · https://www.assertion-evidence.com/ · principle 1 (title is a summary sentence, with visual evidence)
- S2 · How the design of presentation slides affects audience comprehension (Garner and Alley, 2013), International Journal of Engineering Education · https://pure.psu.edu/en/publications/how-the-design-of-presentation-slides-affects-audience-comprehens/ · principle 1 (110 students understood better and had lower mental load)
- S3 · Make your PowerPoint presentations accessible, Microsoft Support · https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25 · principle 1, 4, 5, 7 (unique slide titles, built-in layouts, color contrast, alt text)
- S4 · Architecture design diagrams, Microsoft Azure Well-Architected Framework · https://learn.microsoft.com/en-ca/azure/well-architected/architect-role/design-diagrams · principle 2, 3 (one picture, one question; legend; arrows have direction)
- S5 · Crafting Architectural Diagrams, InfoQ · https://www.infoq.com/articles/crafting-architectural-diagrams · principle 2, 3 (one abstraction level; legend explains every symbol)
- S6 · Diagrams notation, C4 model (Simon Brown) · https://c4model.com/diagrams/notation · principle 2, 3, 4 (diagram title, element types, labelled lines, consistent colors and symbols)
- S7 · 10 Usability Heuristics, Nielsen Norman Group · https://www.nngroup.com/articles/ten-usability-heuristics/ · principle 4 (consistency, simplicity)
- S8 · Typography, GOV.UK Design System · https://design-system.service.gov.uk/styles/typography/ · principle 4, 5 (fixed heading hierarchy, standard body text size)
- S9 · Web Content Accessibility Guidelines (WCAG) 2.2, W3C · https://www.w3.org/TR/WCAG22/ · principle 5, 6, 7 (SC 1.4.3 ratio 4.5:1, and 3:1 for large text; SC 1.4.1 forbids color alone)
- S10 · Color Universal Design: How to make figures and presentations that are friendly to colorblind people, Okabe and Ito · https://jfly.uni-koeln.de/color/ · principle 6 (distinguishable palette, add shapes or labels)
- S11 · Accessibility principles, Android Developers · https://developer.android.com/guide/topics/ui/accessibility/principles · principle 6 (pair color with shape, text or icon)
- S12 · Complex Images, W3C Web Accessibility Initiative Tutorials · https://www.w3.org/WAI/tutorials/images/complex · principle 7 (short and long descriptions)
- S13 · Requirements for Thai Text Layout, W3C · https://www.w3.org/TR/thai-lreq/ · principle 8 (no spaces between words, vowels and tone marks stack in layers)
- S14 · Boundary Analysis, ICU User Guide · https://unicode-org.github.io/icu/userguide/boundaryanalysis/ · principle 8 (Thai needs a dictionary for word breaking)
- S15 · CSS Text Module Level 3, W3C · https://www.w3.org/TR/css-text-3/ · principle 8 (Thai, Lao and Khmer need a word-list resource to find line-break points)
