# Slide deck · company profile

Story, slide order and layouts live in `software-development:slide-deck`; the owner's liked deck is `brand-kit/references/corporate-profile-deck.md`. This file adds the beauty rules and where to find popular decks. Tested 2026-11-19 on a fictional Thai last-mile logistics company (cover + services slide, 1920x1080); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Behance search `<industry> company profile` | full decks from real agencies, often for real firms | appreciations · views on the project page (e.g. a Vietnamese last-mile profile: 115 appreciations · 4,011 views, 2026-11-19); blocks scripts after ~5 pages |
| Dribbble search `<industry> presentation` / `pitch deck` | single strong slides | views show on the search page; the shot page hides them when not logged in |
| Real competitors' sites and brand colours (Thai ones too) | what to stay away from, and the local look | none |
| Template stores (Slidesgo · Envato) | common layouts | usually none; use as "what not to look like" |

## Beauty rules

1. The slide title states the point, not the topic ("4 บริการ เรียงตามทางที่ของเดิน", not "บริการของเรา"). Source: `slide-deck`.
2. One key number per slide is the focal element, with its measuring period and `(รอยืนยัน)` underneath. Source: Behance GHTK deck; uipro `slide-layout-logic.csv` row proof.
3. Services that are not equal are not drawn equal: one lead card, or the services placed in their real order along a route or timeline, instead of a grid of 4 icon cards. Source: `depth-and-light.md` section 1, `design-gate/no-ai-look`.
4. Every slide has at least 2 overlaps (a card across the photo's diagonal cut, a photo bleeding off a card, a route end-dot over a card edge). Source: `depth-and-light.md`.
5. Light from the top left on every slide; 2-layer shadows tinted toward the background, never pure black. A colour the owner praised is the exception: it keeps its exact hex, and its depth comes from a white or black overlay (`feedback-to-change.md` step 2).
6. The back layer has one strong thing: a real photo cut on a diagonal, a dimmed photo on a dark base, or a full-bleed colour block. A slide without one looks flat (test 2026-11-19).
7. Cover: text left, photo right, with one element crossing the seam. Source: uipro `slide-layout-logic.csv` hook = split-hero.
8. Thai line height 1.4 or more; break lines where the idea ends, never mid-word (the test broke "ตรวจ/สภาพ" before fixing).
9. A small italic English word above the Thai heading is fine (the owner's liked deck does it); capsule badges and wide-tracked capitals on the cover are not (`design-gate/no-ai-look` `eyebrow-badge`).
10. Credit real photos in one footer line on the slide, not as a caption under the picture (`polish.md` Keep), and crop out any text or ads inside the photo.
11. Measure contrast on coloured panels; a mid green with white text measured 3.4:1 and had to go darker to reach about 5:1 (pixel measurement 2026-11-19).
12. Content slides carry a footer: section name left, page number right. Source: `slide-deck`.
13. Shift the deck colour away from every reference and every competitor (in Thai logistics: Flash yellow, Kerry orange, Grab and GHTK green, DHL red).
14. **A different picture on each slide.** "Never the same frame twice on a page (a smaller file, a crop or a mirror of a frame is the same frame) and never three near-identical ones." (taste-skill photos) and "A different picture each section ... Never one view twice: a smaller file, a recolour or a mirror of a view is the same view." (taste-skill sections, Product rule 2). Show the whole product in a few slides at most (for example 3) and let the rest show its use, parts, people or place.
15. **One object never carries the deck.** "One object never carries the page. The product or hero object whole leads the hero and two more sections at most; another kind of visual ... carries the rest" (taste-skill SKILL.md section 2). Vary the kind of visual across slides (object, use, parts, world, diagram, type), so the deck does not repeat one picture type.
16. **No dull slide in a set.** "A flat section is typically one that quietly opts out of the system's own strongest moves." (impeccable bolder). When one slide looks flat beside its siblings, find the strongest move the other slides use (the diagonal cut, the crossing element, the key-number treatment) and bring it into the weak slide in the same visual language, instead of inventing a new look.
17. **The accent colour has one job.** "The accent color has ONE assigned role in the deck." (blisse-code/presentation-design-skill · skill/SKILL.md, read 2026-12-16). Write the job as one sentence before drawing (for example: it marks data points only, or it marks the current section), and use it for nothing else. Why: "When the accent does everything, it does nothing."
18. **Split unevenly, and vary the layout.** "The split ratio is 60/40 or 70/30, never 50/50." and "never use the same layout 3 times in a row" (blisse-code · skill/SKILL.md, 2026-12-16). The ratios and the count of 3 are example values. Why: a centred split reads as undecided. This also covers the cover in rule 7.
19. **Tell the audience what to see in a chart.** "never show a chart without telling the audience what to see." and "No separate legend box." (blisse-code · skill/SKILL.md, 2026-12-16). Put the label on the data point, colour only the point that matters and leave the rest neutral, and let the title or one note say what the data means. Why: a reader who must match a legend to a line has not yet seen the point. This adds to rule 2, which covers the key number.
20. **Timelines and the last slide.** A timeline reads left to right or top to bottom, never in a circle: "circular timelines confuse the reading order." The closing slide ends on a next step someone can do: "'Questions?' is not a next step." (blisse-code · skill/SKILL.md, 2026-12-16). Why: a circle has no start, and a closing question hands the work back to the audience. For the story of the deck see `software-development:slide-deck`.

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- A card sitting beside the diagonal photo cut instead of across it → move it across the cut.
- A route line running through text → reroute and move the labels.
- Wide-tracked "COMPANY PROFILE" capsule on the cover → removed.
- Content slide on a plain dark base → added a dimmed real photo behind.
- Two CSS rules fighting so the key number shrank → render and look, every time.

## Check before sending
- [ ] Title states the point
- [ ] One key number, with period and `(รอยืนยัน)` if unconfirmed
- [ ] No grid of identical icon cards
- [ ] ≥ 2 overlaps per slide, one light direction
- [ ] Back layer has one strong thing
- [ ] Contrast measured on every coloured panel
- [ ] Footer and photo credit present; no repeated picture; no slide that skips the deck's strongest move
- [ ] Accent has one written job · no even split and no layout repeated many times in a row (rule 18, example values) · every chart says what to see · timeline not circular · last slide has a real next step
