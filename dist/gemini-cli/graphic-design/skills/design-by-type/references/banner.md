# Banner · social post · ad

Sizes, safe zones and the render script live in `design-by-type` and `campaign-set`; this file adds the beauty rules and where to find popular work. Tested 2026-11-19 on a fictional Chiang Rai coffee-bean shop ad (1200x628); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Meta Ad Library (search the product in Thai, country TH) | what real competitors run now | no likes; an ad running for months is a working ad, so use the start date |
| Real brands in the industry (the shop's own competitors, a famous roaster) | photo mood, product shots, offer wording | none |
| Dribbble search sorted by Popular | layout ideas, hero devices | views · likes on the shot page |
| GraphicRiver (search `web banner` · `social media banner`, sort by best sellers) · Creative Market | more layouts, and the popularity number when Dribbble will not open | sales (GraphicRiver) · sales and stars (Creative Market), both read by `WebFetch` 2026-12-04 |
| Behance · Pinterest | more layouts | Behance 403 and Pinterest empty to `WebFetch` (2026-12-04); open by hand or skip |

## Beauty rules

1. One message is the hero, about 3–4 times larger than anything else ("ส่งฟรี" or a big number). Source: uipro `banner-sizes-and-styles.md` visual hierarchy; test 2026-11-19. Choose the hero from the subject, not from a template: "Open with the most characteristic thing in the subject's world, in the form that is most appropriate ... a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option." (anthropics/skills frontend-design). A big number is right when the number is the offer; otherwise the hero is the product, place or action the subject is known for.
2. One button, at least 44 px tall, contrasting clearly with what is behind it. Source: uipro CTA rules.
3. Offer terms sit next to the button, small but present (end date, area). Source: `copy-claims-check`.
4. Real product photos, not icons; nearly every Thai coffee ad in Meta Ad Library used a real bag or real beans (2026-11-19). Show the product big: "Never a mid-size product inside a grey rounded `.panel` on a grey ground" and "where the product is shown whole it fills the frame at large scale, and its use, parts and place carry the rest." (taste-skill sections, Product rule 1; their size is the long side at 80 to 100% of the frame, for example). Fill the frame or let the product run off an edge.
   - **Show the promise:** "Every promise in a headline is shown in a picture." (taste-skill sections, Product rule 3). "Takes four crates" shows four crates; a claim the picture does not prove is cut or proved.
5. At most 2 font families, both with full Thai; heading 32 px or more, body 16 px or more on 1200 wide. Source: uipro typography.
6. Text covers about a fifth of the image; the photo does the rest. Whether Meta still limits ads with more than 20 % text is unconfirmed (see [`banner-build.md`](banner-build.md)); less text reads faster either way.
7. Depth from overlap: a label, plate or number crosses the edge of the photo at 1–2 spots. Source: `design-gate/design-references` `depth-and-light.md`, Dribbble "Coffee Banner KV".
8. Photo fades into the background with a mask instead of sitting in a hard rectangle.
9. Colours come from the product (roasted bean, cherry red, leaf green), not from the owner's general tech palette; the project beats the owner's taste.
10. Keep key items at least 50 px from every edge per `design-by-type`; leave more room left and right (blog summaries of Meta specs say up to 120 px, `(ยังไม่ได้ตรวจ)`) when the ad also runs in placements that crop.
11. Credit licensed photos in one small corner line at about 10 px; no caption or description under any picture (`polish.md` Keep).
12. Never the same frame twice in a banner set: "Never the same frame twice on a page (a smaller file, a crop or a mirror of a frame is the same frame) and never three near-identical ones." (taste-skill photos). A crop or mirror of a photo counts as a repeat, so each size or banner in the set uses a different photo or a different part of the subject.

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- A badge repeating the headline, floating mid-photo → give it new information (origin) and seat it across the seam between shadow and photo.
- The same claim ("from Doi Chiang Rai") in badge, subhead and body → say it once.
- A photo cropped so tight it became a dotted circle → crop wider so the real object (plate rim) shows.
- An underline floating away from its word → a highlight bar touching the word.
- A small label above the heading (`eyebrow-badge`) → fold it into the body text (the only exception is the italic word in decks, `slides.md` rule 9).

## Check before sending
- [ ] One hero message, ≥ 3× the next size
- [ ] One button; terms beside it
- [ ] Real product photo with credit, product large, no repeated frame in the set, headline claim visible
- [ ] At least 1 overlap across the photo edge
- [ ] Text inside the side margins
- [ ] Colours trace to the product or a reference, not to a default
