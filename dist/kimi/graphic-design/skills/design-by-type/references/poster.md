# Poster · flyer · event key visual

Print specs (bleed, CMYK, resolution) live in `print-ready-files`. This file adds the beauty rules and where to find popular posters. Tested 2026-11-19 on a fictional Thai SME seminar poster (A3 portrait, 1240x1754); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Behance search `<topic> conference poster` / `event key visual` | full campaigns with posters | appreciations · views (e.g. "Connected Women in AI": 1,553 appreciations · 23,128 views; "50 Swiss Style Posters": 2,439 · 37,854, both 2026-11-19) |
| Dribbble search `event poster` / `conference program` | single posters, programme layouts | likes · views |
| Real Thai events in the same field (e.g. Techsauce) and Thai bank or agency seminar pages | local conventions: free entry, QR, afternoon time, venue line | attendance claimed on the event's own site |
| GraphicRiver (search `event poster` · `conference flyer`, sort by best sellers) · Creative Market | common layouts to step away from, and the popularity number when Dribbble and Behance will not open | sales (GraphicRiver) · sales and stars (Creative Market), both read by `WebFetch` 2026-12-04; Dribbble came back empty and Behance 403 the same day, see `blend.md` section 1 |

## Beauty rules

1. Three zones: top = event name, middle = people and content, bottom = date, time, venue and QR. Source: uipro `banner-sizes-and-styles.md` 3-zone rule.
2. One registration point (QR or button), bottom right, contrasting clearly. Source: uipro CTA rules; Dribbble "Conference Program Poster".
3. One hero element (a ribbon, the speaker panels, a city photo); everything else stays quiet.
4. Give the hero element a meaning from the event: a ribbon that is the afternoon's timeline with speakers as stops beats a decorative ribbon (first draft 2026-11-19 was decoration and read as AI).
5. Headline left-aligned and large; asymmetry looks designed, centring everything looks generated. Source: "50 Swiss Style Posters"; uipro `styles.csv` Swiss rows.
6. Text may cross a panel or photo edge where it stays readable; that overlap gives depth without heavy shadows.
7. One local pattern strip can make it Thai (e.g. a ขิด band), kept thin and with a known source; thick strips look pasted on.
8. In a schedule, times are large and topics small; people scan by time.
9. One base colour plus one accent; depth from light and dark of the same hue (`depth-and-light.md` section 4).
10. At most 2 font families with full Thai; keep each Thai phrase together (`white-space: nowrap` per phrase), because Chromium split "สต็อก" mid-word in the test.
11. Text on a photo: place it on a calm part, in a solid box or off the photo first; dim the photo or add a scrim only as the last resort, and measure contrast on real pixels.
12. The sub-headline tells the owner what they get that afternoon, not a slogan ("สามคน สามเรื่อง ในบ่ายเดียว" was flagged as a slogan).
13. Never draw fake people; use real speaker photos, or neutral placeholders marked `(รอยืนยัน)`. Never generate a working QR to a made-up link.
14. **Art-led posters only** (gallery, music, exhibition, a key visual that is mostly image): hide the subject as "a **subtle, niche reference embedded within the art itself** - not always literal, always sophisticated. Someone familiar with the subject should feel it intuitively, while others simply experience a masterful abstract composition." (anthropics/skills canvas-design). Pick one detail only insiders know (a rhythm, a tool, a pattern from the field) and build the composition from it, instead of a literal clip-art object. Information posters (seminar, sale, schedule) keep rule 4 and show the event itself; this rule is never used for a logo or mark (`meaning-first.md` section 0).
15. **Type is part of the picture.** "When type is used as a headline or visual element, use the type treatment itself as an active part of the design, not a neutral delivery vehicle for the content." (anthropics/skills frontend-design) and "if the art is abstract, bring the font onto the canvas, not typeset digitally." (anthropics/skills canvas-design). Let the headline be the hero shape: set its scale, crop, rotation or overlap with the art on purpose, and do not park it in a caption box.
16. **Type weight follows the subject.** "A punk venue poster might have larger, more aggressive type than a minimalist ceramics studio identity. Most of the time, font should be thin." (anthropics/skills canvas-design; one source, so judge by eye). Choose weight and size from the event's character; thin is the default only for quiet art-led pieces, and rule 5 (large, readable across a room) still wins for information posters.
17. **Show the promise.** "Every promise in a headline is shown in a picture." (taste-skill sections, Product rule 3), such as a lamp shown with the light it throws on the table. If the headline claims a thing, the hero or a supporting image proves it; a claim nobody can see feels empty.

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- Decorative ribbon with no meaning → it became the timeline.
- Dead empty band at the bottom, tiny faint text, QR covering the venue → rebuilt the info grid.
- Five equal schedule columns with 350 px of dead space → three speaker columns, other times as a line.
- Silhouettes with no shoulders → redrawn to fit the panel height.
- Captions over bright buildings → photo moved and dimmed.

## Gradient poster with a device hero, without the AI look (tested 2026-12-09)

Test: a Thai 4-step "how to register" webinar poster, 1080x1350 for phones. The images are in `scripts/evals/beauty/baseline/2026-12-09/`: `poster-before-ai-look.png` is the draft the owner rejected, and `poster-after-approved.png` is the one he approved.

The owner kept a multi-hue gradient (blue → purple → pink) and a full layout. A solid single-colour version looked the most hand-made, but he found it too plain and empty. So keep the gradient, and remove the AI tells around it.

What made the draft read as AI, with the fix for each:

| AI tell | Fix |
|---|---|
| Blurred aurora blob, orbit rings, decorative circles behind the hero | One solid gradient panel. It bleeds off the top and right edges, and its bottom lines up with the last row of content. |
| A generic ring or orb used as the hero | One hero that tells the event's story, here a phone |
| Glossy floating 3D icon tiles around the hero | Remove them. The hero stands alone. |
| A hero screen of skeleton bars or a fake placeholder QR | Show the real thing the viewer will use, here the registration form: event name, date and time, the real field labels and the button. |
| Everything sits neatly inside its frame | The hero crosses an edge. The phone breaks out of the panel onto the white side, with at least 50 px clear of the headline and the list. |
| A white card shell around the steps, pale number circles | An open list on the page, with big gradient numerals, a bold title, a grey subtitle and thin rules between rows. Every row has the same weight. |
| An eyebrow pill with a gradient dot, a dark box with a gradient dash | A plain text label with a short rule. Put "ฟรี" as big white type on the panel, not in a separate box. |
| Large radii and soft shadows everywhere | Use radius 12–16 on inner parts. Put a shadow only on the hero. |

More rules from the same test:

- **Hero proportions:** a phone looks wrong when it is too tall. Use about 300x620 and a tilt of about 4°.
- **Thai fonts:** dated looped system fonts (Loma) read as old. Use IBM Plex Sans Thai, Anuphan or Prompt, fetched with `npm pack @fontsource/<font>`, converted from woff to ttf with fontTools and merged Thai + Latin. Never add letter-spacing to Thai.
- **Big Thai headlines:** check the upper vowels and tone marks against the label above. They collided twice in this test.
- **Delivery:** chat widgets may not show on a phone, so send PNG files rendered at real size.

## Check before sending
- [ ] Three zones; one QR bottom right
- [ ] One hero element, and it means something; its screen or content is real, not placeholder bars
- [ ] No glow blobs, orbit rings or floating glossy tiles; one object crosses an edge
- [ ] Headline asymmetric, readable across a room, and treated as part of the design
- [ ] Every claim in the headline is visible in a picture; an art-led poster carries one insider reference
- [ ] Thai phrases unbroken; contrast measured on photos
- [ ] Print specs per `print-ready-files` before it goes to a print shop
