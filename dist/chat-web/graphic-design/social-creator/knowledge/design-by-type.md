# skill: design-by-type

Use when a logo, poster, banner, thumbnail (ปก) or deck needs a design

# design-by-type — sort the job by type, read the project, blend 2–3 popular references, let the owner pick

> **Pre-work gate (every time):** read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) · close the work with a `ด่านก่อนลงมือ:` line

> **One rule:** every direction is a blend of 2–3 real, popular works that fit this project, with a written recipe of what came from each. The owner asked for this flow on 2026-11-19: "แยกก่อนว่าเป็นงานประเภทไหน … หาตัวอย่างที่ดูสวยงาม เช็คดูว่ามียอด view เยอะ มา 2-3 งาน แล้ว รวมให้เป็นงานใหม่ให้กลมกลืนกัน".

This skill adds 3 things on top of `design-gate/design-references`: the type's own rules, a popularity check on references, and the blend recipe. The search, board and owner pick stay in `design-gate/design-references`; do not repeat them here.

> The general method for any medium is `superuser` `design-gate/parts/design-method/guide.md` (12 steps); this skill adds the type rules, popularity check and blend. The whole road in 8 stages, from the first thought through critique and revision to finished files and after launch, with the gate of each stage: [`references/thinking-to-finished.md`](references/thinking-to-finished.md).

## Use when
- A logo · poster · banner or social ad · YouTube thumbnail · Word/PDF cover · slide deck · menu or price tag is about to be designed, from scratch or as a redesign.
- The owner says the work looks stiff, generic or AI-made, and the job is one of those types.

Not for: screens and web pages → `software-development:ui-craft` · icons → `icon-design` · a paper-cut or geometric illustration for a poster or banner background, drawn as SVG → `paper-cut-geometric` (logos with a geometric frame stay here) · a whole brand kit → `brand-kit` (it calls this skill for the logo) · a quick one-off logo or poster inside a software project, no reference blend → [`parts/logo-and-poster/guide.md`](parts/logo-and-poster/guide.md).

## Steps

1. **Name the type**, then open its file. One job with several types (logo + cover) → open each.

   | Type | File | Also open |
   |---|---|---|
   | Logo · wordmark · brand mark | [`references/logo.md`](references/logo.md) | `brand-kit` · `icon-design` (licensed sets) |
   | Poster · flyer · event key visual | [`references/poster.md`](references/poster.md) | `print-ready-files` |
   | Banner · social post · ad | [`references/banner.md`](references/banner.md) | [`references/banner-build.md`](references/banner-build.md) · `campaign-set` · `copy-claims-check` |
   | Word/PDF cover and inner pages | [`references/document-cover.md`](references/document-cover.md) | `software-development:document-design` |
   | Slide deck · company profile | [`references/slides.md`](references/slides.md) | `software-development:slide-deck` · `brand-kit` (style lock) |
   | YouTube thumbnail | [`references/thumbnail.md`](references/thumbnail.md) | `campaign-set` |
   | Menu (printed, board, table tent, QR) · price tag · shelf label | [`references/menu-and-price-tag.md`](references/menu-and-price-tag.md) | `print-ready-files` · `line-design` |
| Infographic · chart post (colour-blind and dyslexia checks) | `campaign-set` `references/infographic-accessibility.md` | `campaign-set` · `software-development:data-analysis` |
| Mascot · brand character | [`references/mascot.md`](references/mascot.md) | `brand-kit` (style lock, rights) |
| Certificate · invitation card · AR invite | [`references/certificate-invitation.md`](references/certificate-invitation.md) | `print-ready-files` · `campaign-set` |
| Product mockup · App Store / Play Store screenshots | [`references/app-store-and-mockups.md`](references/app-store-and-mockups.md) | `print-ready-files` (for physical box dielines) |
| Booklet · catalogue (multi-page) · box dieline | `print-ready-files` `references/multipage-imposition.md` · `references/label-packaging.md` · `references/packaging-dieline-ppwr.md` | `print-ready-files` |

2. **Read the project before searching.** For a logo, icon or key visual, first fill the feeling list and idea map in [`references/meaning-first.md`](references/meaning-first.md): 2–3 feelings the customer must get, one meaning per mark, objects from the work environment, one locked style per direction (owner 2026-11-27). The piece shows what the thing does through a reduced form, not a drawn object, nothing the profile's `ไม่เอา` field lists comes back, a family follows the ครอบครัว field of the project's design profile, and you keep the best of 3 thumbnail ideas before polishing (meaning-first section 0, owner 2026-12-05 and 2026-12-15). Answer the 6 understanding questions and pass the tell-it-back test in `design-gate/design-references` `content-to-theme.md` section 1b before any search, since a wrong reading of the project sends every direction the wrong way. Write 2 lines: what the project is (industry · audience · what the piece must make people do) and which 1–2 style families fit. Add a third line answering "What must remain untouched? What would make the result feel wrong even if it looked polished?" (impeccable shape); with no answer, infer it, mark it `(เดา)`, and check the render against it at step 6. Take them from the project's design profile (`## โปรไฟล์ออกแบบ` in `docs/DESIGN.md`) when it exists, and write the profile when it does not (`design-gate/design-references` `content-to-theme.md` section 2b). Look the industry up first, it gives looks and cautions:
   ```bash
   python <software-development>/skills/design-system/scripts/design_search.py "<คำของโปรเจกต์>" --domain industry -n 1
   ```
   The project beats the owner's general taste: a coffee shop gets a coffee look even though the owner likes tech-modern. Keep the owner's taste in what transfers (depth, light, one strong focal element).

3. **Search references in that style family** per `design-gate/design-references` steps 1–3, using the type file's site list. Add the type and style words to every query (`logistics company profile deck`, not `deck`). Send the searches for all 3 directions together in one turn, then open every candidate work page together in the next turn (one `WebFetch` call per page, all in the same turn, so they run in parallel). Opening one page per turn uses up a short session before each direction has its 2–3 works.

4. **Check popularity and fit** on each opened work page (`references/blend.md` section 1). Keep 5–8 works that fit the project and link directly to each work's own page (never search/tag pages) with its popularity number and date seen. Include ≥ 1 source readable by `WebFetch` per direction (GraphicRiver · Creative Market · Awwwards), and cite Dribbble/Behance with `ไม่แสดงยอด` or a labelled search snippet; skip Pinterest/Canva. **At least half of kept works must be real businesses in the client's own industry** (count before building; if < half, search more).

5. **Blend 2–3 works per direction** (`references/blend.md` section 2): structure from one, signature device from another, colour/light mood from a third. Shift reference hues to ours (keep any exact hex the owner praised untouched). Ensure 3 directions differ in structure, pass the anti-generic check before building, and make 1 direction layered (`references/layered-depth.md`) unless the design profile requests flat/minimal.

6. **Build at real size, polish, and inspect rendered PNGs.** Apply `design-principles` (`fundamentals_check.py`), `references/studio-logo-and-svg-craft.md` (parametric geometry/fontTools — never freehand SVG Beziers), `references/polish.md`, and `scripts/small_size_sheet.py`. For marks, build both depth and flat versions (`references/flat-design.md`). Visually inspect every rendered PNG, pass `design-gate/no-ai-look` (`references/stiffness.md`), then score with a fresh `design-critic` (`references/first-look-score.md`: ≥ 7/10, no 0, guess-the-job ≥ 4, ≤ 1 no on side-by-side; max 2 fix rounds + 1 fresh final check).

7. **Present like a studio** per [`references/presentation.md`](references/presentation.md): open with the 3-line brief, give each direction its 4-line rationale (idea · why it answers the brief · trade-off · where it works best) and concept pack, recommended direction first. **One direction is allowed** when the design profile fixes the look (`ชิ้นที่อนุมัติ` or `ต้องการ`) and all 3 reference voters picked the same structure, or when the owner hands the choice over (still sketch 3 ideas per `meaning-first.md`, show 2 runners-up as small thumbnails, log under **ตัดสินใจเอง**). Otherwise **send 3 directions in chat** with board PNGs via `SendUserFile` (display `render`), every reference link (direct work page, never search/tag), and all 5 lines of the `blend.md` recipe sheet (naming the hue shifted to under `ที่เปลี่ยนให้เป็นของเรา`). Record the owner's pick and turn feedback into the next round via `design-gate/design-references` `references/feedback-to-change.md`.

**No write or run tools in this session?** Do not stop; run steps 1–5 (project read, live search/fetch, popularity) and send the 3-direction plan with recipe lines and links, marking unknowns `(รอยืนยัน)`.

## Check before done
- The type file was opened and its check list passed on every PNG.
- Every direction lists 2–3 references with link, popularity number and date, and what came from each.
- At least half of all references are real businesses in the client's own industry, counted by the lead before building.
- The 2-line project read exists and the style fits the project, not only the owner's taste.
- Stiffness check passed; the `ด่านก่อนลงมือ:` line is complete.
- For a set of marks: the guess-the-job average is 4 or more **and no piece scores under 3**, and the board PNGs were sent into the chat. One weak piece hides inside a good average; redraw it before sending.
- The 6 understanding answers and the tell-it-back line exist; every direction has its 4-line rationale and concept pack; the professional side-by-side has at most 1 no.
- After the owner turns down a piece the critics passed: the miss is logged, and the next round opens with a taste board of real top pieces for the owner to point at (`first-look-score.md` "When the owner turns down what the critics passed").
- After any owner feedback: the version note (changed · kept · why) sits beside the files, ties each change to the owner's own words, and lists what the owner praised under `คงไว้` with its exact value (hex, font, shape), untouched.

## References
- [`references/meaning-first.md`](references/meaning-first.md) — open before searching for a logo, icon or key visual: feelings → idea map from the work environment → one style per direction → what to search
- [`references/flat-design.md`](references/flat-design.md) — open for every logo or icon, and any flat direction: the full-colour flat style built beside the depth one
- [`references/layered-depth.md`](references/layered-depth.md) — open when a direction stacks sheets or plates (one in every poster, banner, cover, thumbnail or slide set): layers per type, ramp, shadow, text layer, app icon layers
- [`references/geometric-frame.md`](references/geometric-frame.md) — open when a one-letter or short mark looks plain, or a direction puts the mark in a cube, octagon, circle, badge or offset lines: frame from meaning, construction, small-size test
- [`references/thinking-to-finished.md`](references/thinking-to-finished.md) — open at the start of a job, when asked how designers work, and before finishing: 8 stages with input, output and gate; think wide, directions in words, critique protocol, revision scope, export per medium, delivery, after launch
- [`references/polish.md`](references/polish.md) — open while building: the depth, overlap, light and shape pass that makes round 1 look finished
- [`references/first-look-score.md`](references/first-look-score.md) — open before sending: the first-look score, the guess-the-job test, the professional side-by-side and the send rule
- [`references/presentation.md`](references/presentation.md) — open at step 7: brief in 3 lines, rationale per direction, concept pack per type, when one direction is enough
- [`references/blend.md`](references/blend.md) — popularity numbers per site and the blend recipe sheet
- [`references/tools-and-c2pa.md`](references/tools-and-c2pa.md) — open when picking a tool (free first) or when a file must keep, add or prove Content Credentials (C2PA)
- [`references/logo.md`](references/logo.md) · [`references/poster.md`](references/poster.md) · [`references/banner.md`](references/banner.md) · [`references/document-cover.md`](references/document-cover.md) · [`references/slides.md`](references/slides.md) — rules, sites and checks per type
- [`references/studio-logo-and-svg-craft.md`](references/studio-logo-and-svg-craft.md) — open before coding any logo/SVG: parametric Shapely/fontTools construction, mandatory 16–256 px visual render loop, WCAG & Apple HIG checks
- [`references/app-store-and-mockups.md`](references/app-store-and-mockups.md) — open for realistic product mockups (lighting/contact shadows) and App Store / Google Play screenshot sets
- [`references/logo-craft.md`](references/logo-craft.md) — open before showing a logo, wordmark or app icon: the craft pass (letter test · junctions · peer test · reflex test), red flags, optical size, measured spacing, flat gold
- [`references/mascot.md`](references/mascot.md) — open for a character from scratch: brief, silhouette test, model sheet, expressions
- [`references/certificate-invitation.md`](references/certificate-invitation.md) — open for a certificate, invitation card or AR invite
- [`references/sources.md`](references/sources.md) — sources and check dates

## Parts

- **Logo and poster kit** ([`parts/logo-and-poster/guide.md`](parts/logo-and-poster/guide.md)): write the direction into a file before the first pixel · logo preview sheet · print sizes · Thai text in graphics.

Hard rules of the two absorbed jobs (full steps in each file; the type file above still gives the beauty rules):
- **Banner build** ([`references/banner-build.md`](references/banner-build.md)): deliver 3 banner directions as real-size PNGs laid side by side, each with a real reference opened this round · sizes come from the platform's official page, not the copied file · run `scripts/render_banner.py` on every direction (size matches, Thai font loaded) · no other brand's logo without permission · print work is 300 dpi, 3–5 mm bleed, CMYK for a print shop or sRGB for print-on-demand (`print-ready-files` step 3).
- **YouTube thumbnail** ([`references/thumbnail.md`](references/thumbnail.md)): it must be understood at 168 px wide · 16:9, text of 4 words or fewer, contrast 4.5:1 or more · bottom-right corner empty · size and file ceilings looked up live from YouTube Help · it must match the video and not trick people into clicking.

| When | Open |
|---|---|
| Making a banner, event cover or web hero at real size | [references/banner-build.md](references/banner-build.md) |
| Banner sizes, 22 art directions, example queries (MIT copy) | [references/uipro-banner-sizes-and-styles.md](references/uipro-banner-sizes-and-styles.md) · [references/sources-banner.md](references/sources-banner.md) |
| Rendering a banner HTML to PNG and comparing with a reference | `scripts/render_banner.py` |
| Spacing a wordmark by white area between letters (Latin only) | `scripts/optical_spacing.py <font> <word> [--tight 0.9]` |
| Seeing any piece at the sizes people really see it (16–64 px marks, 168 px thumbnail, feed width) | `scripts/small_size_sheet.py --type <type> <files> --out <png>` |
| Making a YouTube thumbnail | [references/thumbnail.md](references/thumbnail.md) |
| YouTube size, file and account rules, Test & compare | [references/youtube-requirements.md](references/youtube-requirements.md) · [references/sources-thumbnail.md](references/sources-thumbnail.md) |
| Pairwise input for choosing between thumbnails | [references/thumbnail-pairwise.example.json](references/thumbnail-pairwise.example.json) |


## reference: app-store-and-mockups.md

# Product mockups & App Store / Play Store screenshots · design-by-type

Open when compositing a product into a realistic mockup scene or designing App Store / Google Play screenshot sets. (For physical box/pouch dielines and Thai food/cosmetic label law, open `print-ready-files` `references/label-packaging.md` and `references/packaging-dieline-ppwr.md`.)

## 1 · Realistic product mockups
- Match **key light direction**, **shadow softness**, **ambient bounce tint**, and **perspective vanishing lines** to the background plate.
- Always draw a tight **contact shadow** directly where the product meets the surface (separate from the softer cast shadow); without a contact shadow, objects float and read as pasted-on AI art.
- Wrap labels cleanly onto cylindrical/curved surfaces (cylindrical warp + subtle edge highlight/falloff) rather than flat perspective skew.

## 2 · App Store & Google Play screenshots
- **Check exact pixel dimensions live** on Apple App Store Connect Help (`https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications`) and Google Play Console Help (`https://support.google.com/googleplay/android-developer/answer/9866151`) before setting canvas sizes — store specs change with new devices (checked 2026-12-21; never rely on memorized pixel tables).
- **1 benefit headline per frame** (≤ 6 words, legible at search-thumbnail width — verify at 180 px wide via `scripts/small_size_sheet.py`).
- **Visual rhythm across 5–6 frames:** Frame 1 = single clearest outcome + real hero UI · Frames 2–4 = top 3 workflows with focused callouts (no cluttered micro-text) · Frame 5 = social proof / trust / Thai-language support.
- **Export:** sRGB PNG (no alpha transparency where Apple/Google disallow it); real UI screenshots only (never invented fake screens).


## reference: banner-build.md


# design-by-type — 3 banner directions at real size, checked before delivery

> **Pre-work gate (every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts, while the search finds the structure of this piece) · close the work with a `ด่านก่อนลงมือ:` line

The owner is the agent `social-creator`.

> **One rule:** deliver 3 banner directions rendered as real-size PNGs and laid side by side. Each direction has a real reference opened in this round, not a direction you made up.

## Use when

- Seminar, webinar or event covers · page headers for Facebook, LinkedIn, YouTube · web hero images · web ad banners · large printed signs

Do not use when:

| Situation | Use |
|---|---|
| You only want platform sizes and safe areas | `campaign-set` |
| A campaign of many pieces across platforms from one direction | `campaign-set` (it calls this skill for the banner piece) |
| A YouTube video cover | `design-by-type` |
| Sending files to a print shop | `print-ready-files`, after step 5 |

## Steps

1. **Collect the brief from the conversation and files** (do not ask): where it is used and the size · headline, sub-text, button or action · brand logo, colours, fonts · date, time, place · if the real data is missing, put `(รอยืนยัน · ผู้ใช้: <what to give>)` and do not invent it
2. **Find real references** following `design-gate/design-references` (plugin `superuser`): first read the "สไตล์ออกแบบที่ชอบ" (favourite design styles) section in `~/.claude/superuser-style.md` · search at least 1 site in the `theme` category and 1 in the `social` category (Pinterest · Behance) with queries like `[purpose] banner design [style]` · `creative banner layout [industry]` (more example queries at the end of [`uipro-banner-sizes-and-styles.md`](uipro-banner-sizes-and-styles.md)) · open each page by hand, no fetch script · collect 3–5 images
3. **Pick 3 art directions** from the 22 in the reference file, and make them truly different (for example plain minimal · big type as the hero · 3D objects) · write 1 line per direction on why it fits this job, and cite the reference from step 2
4. **Build real-size HTML/CSS**, 1 file per direction · the outermost frame is `<div class="stage">` with width and height exactly the size · key items sit in the centre 70–80 %, at least 50 px from the edge · at most 2 font families, and both must fully support Thai (see `design-system` domain `font`) · headline at least 32 px, body at least 16 px · one button, at least 44 px tall · text against background contrast at least 4.5:1 · one icon set (`icon-design`) inserted as `<span class="ic" style="--i:url(icons/x.svg)">`
   - Illustrations in this order: what the user supplied → images under an open licence (categories `3d` · `illustration` in `design-gate/design-references`) → an image tool the session has (the prompt contains no text in the image) → build it with CSS and layered SVG (gradients, soft shadows, glowing edges) · never draw icons or logos yourself
   - All text lives in the HTML, not in the image, so it can be edited later
5. **Render and check the size**
   ```bash
   python scripts/render_banner.py <file>.html --size 1200x628 --out <file>.png --compare <reference-image>.png
   ```
   You get a PNG at 2x resolution · it reports which fonts really loaded (Thai font not showing = do not send) · a size mismatch exits with 1 · `--compare` puts the reference on top and our work below · the script writes `<ไฟล์>.built.html` beside the source file (icons are inlined) and it can be deleted
6. **Check it does not look AI-made** following `design-gate/no-ai-look`: run `slop_scan.py` on the HTML file · for things you deliberately copied from the reference (line pattern · light behind the object) write `slop-ok` with the reason · send the comparison image to a fresh `design-critic` to find 3 points where we lose to the reference, with scores of 1–10 for our work and the reference (answer in at most 10 lines) · fix, then render again
7. **Deliver the 3 directions together.** Each direction has a PNG · a comparison image · the cited reference · the reviewer's score · the points where it still loses to the reference · let the user pick 1 direction, then make the other sizes

## Rules

- **Sizes come from official sources.** The sizes in the reference file are from the source as of the copy date. Before real delivery, compare with `campaign-set` and the platform's official page. If they conflict, use the official page.
- The reference file says Meta reduces delivery of ads with more than 20 % text. Check this `(รอยืนยัน)` against Meta's official page before using it as a reason with a client. Less text is still easier to read anyway.
- Do not use logos or images of other brands without permission. A partner logo must be a real file from its owner.
- Print work: 300 dpi · 3–5 mm bleed · CMYK for a print shop, sRGB for print-on-demand → hand over to `print-ready-files` (step 3)

## Check before sending

- [ ] Each of the 3 directions has a real reference from this round (with a link)
- [ ] `render_banner.py` on every direction: size matches · Thai font really loaded
- [ ] Open every PNG by eye · key items are in the safe area · shrunk to half, the headline is still readable
- [ ] `slop_scan.py` P0 0 · P1 0 · remaining P2 have a `slop-ok` reason
- [ ] The fresh reviewer has scored it, and you told the user plainly where it still loses to the reference
- [ ] Unknown data is marked `(รอยืนยัน)` and not invented

## References

- [`uipro-banner-sizes-and-styles.md`](uipro-banner-sizes-and-styles.md) — the 22 art directions, sizes and example queries (steps 2 and 3)
- [`sources-banner.md`](sources-banner.md) — credit and licence of the reference file (MIT, `LICENSE-uipro`)


## reference: banner.md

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


## reference: blend.md

# Popularity and blending · design-by-type

## 1 · Popularity: which number each source shows

Popularity tells you the work already pleased many people; fit tells you it suits this project. Keep a work only if it has both. Write the number and the date you saw it, because counts change.

**Working through `WebFetch` (no browser), take the popularity proof from the sources that show a number to it, and the look from any source.** Measured 2026-12-04 with `WebFetch` in Claude Code 2.1.335: GraphicRiver and ThemeForest pages showed sales (category list and item page), Creative Market showed sales and stars, and Awwwards showed each site's award with its date. Dribbble shot and search pages came back empty, Behance, Freepik and Canva returned 403, Pinterest was empty, and Envato Elements showed no numbers. So each direction can still carry a number: one work from a store or an award list gives it, while a Dribbble or Behance work cited for its look carries `ไม่แสดงยอด` and the reason it fits.

| Source | Number to record | Read by `WebFetch` (2026-12-04) | Notes |
|---|---|---|---|
| GraphicRiver · ThemeForest (Envato Market) | sales | yes, on the category list and the item page | Print templates (flyer · poster · banner) are on GraphicRiver; sort by best sellers. |
| Creative Market | sales · stars | yes, on the product page | Find product pages with WebSearch, then open them. |
| Awwwards | award (Site of the Day · Honorable Mention) and its date | yes | Web and digital work; no vote counts are shown. |
| Dribbble | likes · views | no: shot and search pages empty | Open by hand when a browser is available; a like count sometimes appears in a WebSearch snippet, which you may record with the words "from the search result". |
| Behance | appreciations · views | no: 403 | Open by hand or move on. |
| Meta Ad Library | how long the ad has run | not tried | No likes. An ad still running after months is one that sells; record the start date. |
| Real brands and competitors | brand size (customers · reviews · countries) | their own pages usually open | No per-work numbers. A real brand in the same industry counts as proven by the market. |
| Envato Elements · Freepik · Pinterest · Canva | downloads · saves when shown | no: no numbers, 403 or empty | View by hand only, never crawl. |

When no number is visible, write `ไม่แสดงยอด` and say why the work is still worth using (real brand, the owner liked it, same industry). Do not invent a number.

## 2 · Blend recipe sheet (one per direction)

Each direction takes from 2–3 works, each giving a different job. Fill this before building:

```text
แนว <n> · <ชื่อสั้น>
โครง (structure / grid):          จาก <ref A> · <what exactly>
ของเด่น (signature device / hero): จาก <ref B> · <what exactly>
อารมณ์สีและแสง (colour & light):    จาก <ref C> · <what exactly>
ที่เปลี่ยนให้เป็นของเรา:            <hue shift from refs and competitors (never on a colour the owner chose or praised) · our content · our type · what we dropped>
ทำไมเข้ากับโปรเจกต์:                <1 line back to the 2-line project read>
```

Rules:
- One job per reference. If two references both give the structure, the result is a collage, not a blend.
- The 3 directions differ in structure (what sits where), not only in colour.
- Shift every colour until the eye can tell it from each reference and each competitor in the industry; then measure contrast again.
- Content stays ours. Unknown facts carry `(รอยืนยัน)`; never borrow a reference's numbers or claims.
- Never copy a mark, an illustration or a layout one to one; take the idea, rebuild it with our parts.

## 3 · Sending to the owner

Put the 3 PNGs side by side with, under each: the recipe line (which refs, what from each), the reference links with their numbers, and 1 line on why it fits the project. Ask the owner to pick or to say what to change; record the answer per `design-gate/design-references` "Remember the owner's taste".


## reference: certificate-invitation.md

# Certificate · invitation card · AR invite

Open for a certificate or award, a printed or digital invitation (wedding, event, launch), or an invite that opens an AR (augmented reality) view. Print sizes, bleed and PDF follow `print-ready-files`; the type sequence and blend follow `SKILL.md`. Poster-style key visuals are `poster.md`.

## 1 · Certificate

1. **Content, in reading order:** issuer (logo) → title ("ใบประกาศนียบัตร" or "Certificate of ...") → "this is to certify that" line → recipient name (the largest text after the title) → what for (course, hours, result) → date and place → signature lines with printed name and role → certificate number or verification code.
2. **Facts the owner must supply** (never invent): recipient names, hours, dates, signer names and roles, any accreditation wording. Unknown → `(รอยืนยัน · ผู้ใช้: ...)`.
3. **Layout:** A4 landscape is the usual size (297 x 210 mm; a US shop may use Letter, ask). Centre axis, generous margins, a border or frame that does not touch text. Recipient name sits where a long Thai name still fits on one line at its size; test the longest name in the list.
4. **Bulk names:** keep the name as one text layer and merge from a spreadsheet; export one PDF per person, file names `certificate-<id>-<name>.pdf`. Test 3 edge cases: the longest name, a name with tone marks stacked (e.g. "ณัฏฐ์"), and a single-word name.
5. **Trust cues:** signature images with owner's permission, a serial number, and a QR code linking to a verify page the issuer controls. Do not copy another body's seal or accreditation mark without its permission.
6. **Print:** 300 ppi, text as outlines or embedded fonts, matt or textured paper, leave the signature area free of pattern so ink shows.

## 2 · Invitation card

1. **Facts first:** who invites · what · date and day · time · place with map link or QR · dress code · RSVP method and deadline · contact. Any not supplied → `(รอยืนยัน · ผู้ใช้: ...)`; never place a guessed date or venue in a card.
2. **Hierarchy:** the occasion and the host names first, then date and time, then place. RSVP last but findable.
3. **Thai conventions:** wedding wording, titles and the order of names follow the family's wish; ask for the exact text and keep it unchanged. Buddhist-era years if the family uses them (พ.ศ.), state which calendar is shown.
4. **Sizes:** printed card often A6 (105 x 148 mm) or 5 x 7 in; a digital card 1080 x 1920 px for stories or 1080 x 1350 px for a feed. Check the platform page for current sizes (`campaign-set` `references/platform-sizes.md`).
5. **QR:** at least 2 cm square on print, quiet zone around it, tested by scanning a printed proof. Link to a short page that works on a phone.
6. **Print finish:** foil or emboss as its own layer per the printer (`print-ready-files`); ask for a proof, since cost per change is high.

## 3 · AR invitation card

An AR invite is a printed or digital card that, scanned, opens a 3D or animated view in the phone camera.

1. **Decide whether AR earns its place.** It suits younger audiences and launches; for formal or elder-heavy guests, keep a plain card with all facts, and treat AR as a bonus.
2. **Facts live on the card, never only inside the AR view.** Date, place and RSVP print on the card; AR adds a greeting, a model or an animation.
3. **Pick a route that needs no app download:** a web-based AR page opened by QR (WebXR or an AR-link service), or an Instagram or Snapchat effect. App-based routes lose guests. `(รอยืนยัน · ภายนอก: open the chosen platform's current AR docs and effect-publishing limits before promising a route; not checked this round)`.
4. **Image-target cards** (the camera recognises the card art) need a detailed, high-contrast, non-repeating picture; flat colour fields and symmetric patterns fail tracking. Keep one marked tracking area, test under dim light and at a slant.
5. **Fallback:** a visible short URL and a QR that opens a plain page for phones without AR support.
6. **Size and speed:** 3D model small enough to load on mobile data in a few seconds (set a budget with the developer; a number is `(รอยืนยัน)`), a one-line instruction on the card ("สแกนแล้วยกกล้องขึ้น").
7. **Privacy:** camera access prompts must come from the page; do not collect guest data beyond RSVP, and if names or phones are stored in Thailand, follow `e-commerce:pdpa-workflow` or `software-development:pdpa-compliance`.
8. **Check:** test on one iPhone and one Android phone, on mobile data, in a dim room; print a proof at real size and scan that, not the screen.

## 4 · Check before done

- Every fact either given by the owner or marked `(รอยืนยัน)`.
- Longest name, longest venue line and Thai tone marks tested at the final size.
- QR scanned from a printed proof; AR tested on 2 phones; fallback link works.
- Stiffness check from `design-gate/no-ai-look`; `ด่านก่อนลงมือ:` line complete.


## reference: document-cover.md

# Word/PDF cover and inner pages

Building the real .docx (tokens, `anchor_picture()`, tables, the cover vote) lives in `software-development:document-design`, with its own cover rules in `cover-design.md` and `anti-patterns.md`. This file adds only what the 2026-11-19 test found that those files do not say yet. Tested on a fictional Thai private-hospital appointment-system SRS (cover + 1 inner page, A4); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Dribbble search `annual report cover` · `healthcare report` | covers and spreads | likes · views (e.g. "2022 Reputation Healthcare Report": 56 likes · 16k views, 2026-11-19) |
| 100 Archive and similar curated award archives | covers that passed a jury | inclusion is the signal; no counts |
| Real reports from the client's industry (Thai hospitals publish annual, CG and TCFD reports as PDF) | the local standard to beat | the organisation itself |
| Thai government annual reports | the floating-earth, glowing-icon covers to avoid | none |
| Behance · Freepik · Venngage | more covers | blocked to scripts 2026-11-19 |

## Rules not yet in branded-document-design

1. Confetti and small shapes must mean something from the system (released booking slots, appointments per half hour). Random confetti reads as AI.
2. With no logo or real screenshot, build the art from the system's own unit of data (time slots, a clinic clock face, a queue) instead of drawing a fake screen.
3. The system name is the single largest line; the document type (SRS) is the second line. A long type name first wrapped and ran into the meta row in the test.
4. Thai headings at 84–92 px on A4 at 150 dpi: measure the width first, then `nowrap` or reduce; two drafts failed this.
5. A gradient ribbon uses 2–3 stops of one hue, a lighter edge on the lit side, and a shadow in the same direction as everything else (source: Rotunda Hospital Annual Report 2024 on 100 Archive).
6. Chapter openers use one solid chapter number in the main colour; outline or blurred numbers read as AI (eye check 2026-11-19).
7. Cover and inner page share one element (a ribbon piece, a dark band), but the cover art is never repeated small inside.
8. A light cover lets colour flow into the lower half (a soft tint or the ribbon's tail at the bottom edge), or it reads as the empty white cover the owner disliked (taste log 2026-11-18).
9. Priority labels in requirement tables use words (ต้องมี / ควรมี), not colours alone.
10. Cover art shows the product in real use, not the whole logo. Take the real objects a user sees while using it and keep the logo small in its usual place. DockXI, a dock that pins folders, went from rounded squares traced from its logo (rounds 1–2) to the real Windows 11 folder icon pulled from `imageres.dll` (round 3, 2026-12-06), with the folder yellow as the only colour on the cover, so the cover says what the app does at a glance. The owner asked for this: "ไม่ต้องเอา logo มาทั้งหมดก็ได้ … เอารูปจากใช้จริงมาใส่ก็ได้ เช่นปรับเป็นรูป folder แทน" (2026-12-06). A software product with no physical object uses what its screen really shows (a folder, a file, a slot), never a drawn fake screen (rule 2).

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- A 7×9 grid of identical slots looked generated → 5×6 with bigger slots and one lifted "booking now" slot.
- Concentric rings with dots looked like radar or space → a clinic clock face with a slot label.
- A blurred gradient number clipped by its filter box (a glow blob) → solid number, no shadow.
- Thai headings breaking mid-phrase ("เลขประจำ/ตัวผู้ป่วย") → shorter headings, breaks at phrase ends.

## Check before sending
- Run the check list in `document-design`, then:
- [ ] The cover art comes from the system's own data or from objects of real use, not the logo blown up or repeated
- [ ] System name is the largest line and fits on one line
- [ ] Lower half of a light cover carries colour
- [ ] Each direction says how it is built in real Word (background PNG anchored, text as Word text)


## reference: first-look-score.md

# First-look score · design-by-type

The eye gate in `design-gate/no-ai-look` (n/9) only says a piece does not look AI-made. On 2026-11-19 the owner accepted four of five types at 7–8/9 but asked for work that strikes at first look and needs no redesign. This score measures the step above passing: would the piece make someone stop and want it. Give it before sending, next to the eye gate. (The owner asked on 2026-12-05 that skills use this name, not the word they had used before.)

## Five criteria, 0–2 each (total 10)

| # | Criterion | 0 | 1 | 2 | Source |
|---|---|---|---|---|---|
| 1 | **Stops the eye** at thumbnail size (about 300 px wide, 1 second) | nothing stands out, or everything shouts | one element stands out but is ordinary | one striking element you remember after looking away | Awwwards "Design" 40 % |
| 2 | **An idea from this job** | could be any company's | the idea fits but competitors use it too | a twist only this business has (the payslip that is the mark, the route that ends at the key number) | D&AD: original idea, relevant to its context |
| 3 | **A flourish with meaning** (1–2 playful moves: an overlap, a cut-out, a shape that bends, a hidden second reading) | none, everything sits in its box | present but decorative | it carries the idea and makes you smile | Awwwards "Creativity" 20 %; owner wants `ลูกเล่น` |
| 4 | **Depth and light** | flat, no light direction | some shadow or gradient, mixed or timid | 3 layers, one light source, materials you can almost touch, inside `design-gate/design-references` `references/depth-and-light.md` limits | owner's theme `มีมิติ` · `แสงเงา` |
| 5 | **Craft** at 100–200 % zoom | broken Thai marks, soft images, clipped or colliding text | clean but some loose edges, spacing or kerning | every edge, kern, Thai mark and image crisp | D&AD: "brilliantly executed" |

A deliberately flat style (Swiss, flat brand) scores criterion 4 on how well the flatness is controlled, and says so. The 0/1/2 text for that case is in `flat-design.md`.

**Tell the critic where real work lands.** Most real pieces score in the middle of any scale; the top is for studio-level work ("a 4 means genuinely excellent, and most real interfaces land between 20 and 32 out of 40", pbakaus/impeccable `critique.md`). Give every critic of one piece the same anchor: on Aurio round 10 (2026-12-16) the critic told this scored the same icons up to 3 points lower per criterion than the critic who was not (two different critics, so part of the gap is the critic; scores in the Aurio repo, `docs/design/logo/README.md`, round 10 section).

## Guess-the-job test (every type)

Cover the name and any text that gives the answer away, show the piece at the size people really see it (`scripts/small_size_sheet.py --type <type>`), and ask the critic one question per piece, in one guess:

| Type | Ask | 5 = | 3 = |
|---|---|---|---|
| Logo · icon · sub-brand mark | What does this product or action do? | names the job | names the field only |
| Poster · flyer · event visual | What is the event, and roughly when or where? | event and when | event type only |
| Banner · social post · ad | What is offered, and what should I do? | offer and action | product type only |
| YouTube thumbnail | What is the video about? | the topic | the channel's field only |
| Document cover · slide | What is this document or slide for, and who reads it? | purpose and reader | subject only |
| Menu · price tag | What kind of place, and what is the price level? | place and price level | place only |

Score each piece 1–5 (1 = cannot tell). Send only at an average of 4 or more, with no piece under 3. A single piece needs 4 or more.

Why: on 2026-12-05 the Quanton sub-project logos went through 3 rounds. The abstract round (Bauhaus shapes, overlapping circles) scored 7/10 above, yet the owner asked for marks that "สื่อกว่านี้" (say more). The next round showed each job's own object (a plug into a data stack, candles in a flask, a shield with a check over a candle, a trade journal) and averaged 4.0 on this test; the owner called it perfect. A high score above with a low guess-the-job score means a pretty mark the owner will send back. The opposite also happens: on 2026-12-15 a stack of gold bars scored 4/5 here for the Aurio icon and the owner turned it down as ugly, because a drawn object looks like clip-art. Reach the score through a reduced form (`meaning-first.md` section 0), never through an illustrated object.

**A symbol with no letters (`logo.md` route 2).** Report the guess score; under the send rule it does not hold the symbol back, since "A logo is rarely a description of a business" (Paul Rand, 1991) and its meaning comes with use. Ask the critic a second question instead: told the meaning in one line, does the shape click at once (yes or no)? A no means the shape carries no hook for the idea; redraw it. On Aurio round 10 (2026-12-16) all 3 symbols scored 1–3 here, as the owner's profile asked for abstract marks.

**Describe-it checks (every mark).** Ask the critic to describe the mark in five words ("describe the mark in five words. If you need ten, it has two ideas.", allexp1/logo-craft-AI-skill `critique.md`), to say what stayed after a two-second look, and which candidate will look dated in five years ("which of these will look like 2026 in 2031?", same repo `trends-2026.md`). Ten words means the idea lives in the explanation, not the shape.

## Hold it next to professional work (every type)

A score on its own drifts high, because the critic compares the piece with nothing. Put it beside the bar instead:

1. Take 2 pieces of the same type from this round's reference board that a professional studio made and that carry a popularity or award signal (Awwwards · D&AD · Behance featured · a top-liked Dribbble shot · a known brand). Use the screenshots already on the board; they stay in `_to_delete/` and never go into the work. Take them from the top of the type, not the client's industry average: industry pieces show fit, not beauty, and beating a dated competitor says little (Aurio 2026-12-15: 2 blind critics ranked our icon drafts 1st to 3rd above 4 real Thai gold-shop app icons, and the owner called every draft ugly). The half-from-the-industry rule in `SKILL.md` step 4 is for the reference board that the directions are built from; this bar and the taste board below come from the top of the type.
2. Run `scripts/small_size_sheet.py --type <type> <ours.png> <pro1.png> <pro2.png>` so all three sit at the same sizes on the same backgrounds.
3. The critic, without being told which one is ours until after, answers per first-look criterion: would ours sit in this set without standing out as weaker? Yes or no, and for each no, the pixel area and what the pro pieces do there.
4. Two or more no answers → fix those criteria before sending. Note the pro pieces with links on the board, so the owner sees the bar too.

Sources (viewed 2026-12-05): Awwwards scores against its jury bar (awwwards.com/about-evaluation) · D&AD judges against the best work of the year. Comparing a piece with the bar, not with itself, is the same reason this file keeps one critic and shows old and new side by side.

## Send rule

- For a logo, monogram or app icon the critic first marks principles 1, 2, 4, 5, 6 and 7 in design-principles `references/logo.md` pass or fail with what was seen in the PNG, and the maker reports principles 3 and 8 from the sketches and the board, since a still image cannot show them. A fail is fixed before any score counts, because the principles come from professional designers and platform guides while the score is one reviewer's liking (researched 2026-12-15, after critics' liking missed the owner's eye twice).
- Send to the owner only when the first-look score is **7 or more with no 0**, the eye gate is 8/9 or more, the guess-the-job score is 4 or more (for a set: average 4 or more and no piece under 3), and the professional side-by-side has at most 1 no. The guess-the-job score is reported and does not hold the piece back when the profile's `ต้องการ` asks for abstract marks, or the owner has already picked the piece (same wording in `meaning-first.md` section 0), since the owner's eye beats the critics' guess (Aurio 2026-12-15). A route 2 symbol takes the same exception and must pass the meaning-click question in the guess-the-job section instead. The 7 line follows Awwwards' Honorable Mention bar of 6.5 out of 10 (awwwards.com/about-evaluation, viewed 2026-11-19).
- Below that: fix the lowest criterion first, render, score again. After 2 fix rounds still below 7, send with the score and say which criterion is short.
- Score from the rendered PNG, never from code or the maker's description. The maker never scores their own work; a fresh `design-critic` does.

## Critics disagree, so compare in one call

On 2026-11-19 three fresh critics scored the same logo direction through two fix rounds: 6 → 7 → 5 on this score and 8 → 7 → 5 on the eye gate. Part of the drop was the critic, not the work: the last one called a top-left light with shadows falling bottom-right "light from several directions", which is one direction. It happened again on 2026-12-05 (7 → 5 for one fix that made only the overlap colour darker). So:
- **Keep one critic for the fix rounds of one piece.** Continue the critic that gave the first score (`SendMessage` to the same agent) instead of calling a new one each round, and send it the old and new PNG side by side: it scores both and says which is better on each criterion. A change in score then comes from the work, not from a different critic (design-references item 5 found the same: a new critic each round gave opposite advice). A single new score alone does not show progress.
- **One fresh critic before sending.** When the kept critic passes the piece, one critic that has not seen it scores the final PNG once, because the kept critic grows used to the piece. If the two differ by 2 or more on a criterion, show both scores to the owner rather than pick one.
- **A fresh critic sees the PNG only:** no earlier scores, no maker's notes, no other critic's report ("separate sub-agents that never see each other's output", pbakaus/impeccable `critique.md`). Give each defect an ID (D1, D2 …); the kept critic marks every ID fixed, partly fixed, still open or unchecked in the next round and never rewrites the first scores.
- For every criterion below the top, the critic names the one fix that would earn the next point ("For every heuristic below 4, name the findings whose fixes earn its next point", same file).
- Ask the critic to name the pixel area behind every 0 or 1. A claim you can disprove on the image (like the light direction above) is dropped, and noted in `scripts/evals/beauty/RESULTS.md`.

## Checking the checker with the owner

The owner may score the same 5 criteria. Record both in `scripts/evals/beauty/RESULTS.md`. If the critic and the owner differ by 2 on the same criterion in 2 or more pieces, rewrite that criterion's 0/1/2 text above with the owner's words and note the date.

## When the owner turns down what the critics passed

Every check in this file is an AI opinion, and the critics agree with each other more than with the owner. On 2026-12-15 two Aurio icon rounds scored 6–8 out of 10, 3 voters then picked one of them 3–0, and the owner turned both rounds down ("ไม่สวยซักอันเลย"). A pass here means the piece is tidy and fits the brief, not that this owner finds it beautiful. So when the owner turns down a piece the critics passed:

- Log it as a critic miss in `scripts/evals/beauty/RESULTS.md` (critics' scores, the owner's words, the date) and in the profile's `บันทึกการเลือก`.
- Start the next round from the owner's eye, not from another round of drafts. Send a numbered taste board of real pieces of the type from top brands, enough to span several styles (for example 6–9), beside a few quick drafts built on the pattern those pieces share (for example 3), and build on from the numbers the owner points at, because a pick among real work shows this owner's taste in one reply, while each rejected round of drafts costs a full build. The quick drafts are labelled drafts: they skip the 5-line recipe of step 7 and the send rule above, since they only test a pattern. Record the picks in the profile's `ต้องการ` so later rounds start from them.
- For app icons, Apple's public search API returns each brand's store icon: `https://itunes.apple.com/search?term=<brand>&entity=software&country=<cc>`, field `artworkUrl512` (ตรวจจริง 2026-12-15 with `curl`: it returned the icons of Tiffany & Co., Chanel, Louis Vuitton and Chow Tai Fook). The images are for viewing only: they stay in `_to_delete/` and never go into the work (`icon-design`, examples the user likes).
- Until the owner has picked from such a board, every report on that project says the critics passed rounds the owner turned down, so a score is no promise.


## reference: flat-design.md

# Flat design · design-by-type

Open when making a logo or icon (every time), or when a poster, banner, cover or slide gets a flat direction. On 2026-11-27, after the CodeRuen depth round, the owner asked: "อยากให้มีการใช้ style flat design ด้วย". Every logo direction now ships in two styles side by side: **depth** (light, shadow, gradient, per `polish.md`) and **flat design**. The owner picks the style along with the direction.

Flat design is not the one-colour version. The one-colour version (logo rule 11) is for print and 16 px. Flat design is a full-colour style of its own, with control instead of light.

## What makes it flat design

- **3–4 solid tones from the brand**: main, dark, light, accent. No gradient, blur, glow, grain, gloss or drop shadow.
- **Depth only from crisp planes**:
  - a two-tone split, where the far half or side is the dark tone at about 20% over the main;
  - a hard offset copy in a darker or lighter tone (2–6 % of the mark, no blur);
  - a cut-out gutter where two parts cross, so the overlap reads as deliberate.
  These come from the depth version's own layers: drop the blur and gradient, keep the plane.
- **One accent per mark**, the idea's key part (CodeRuen: the mint door, slash or braces). Never two accents.
- **Geometry is the craft.** With no light to hide behind: one stroke weight, one corner radius, optically centred, curves that join without kinks. Check at 200 % zoom.

## How to build it

1. Start from the same flat master that the depth version uses (`design-gate/design-references` `references/ref-to-design.md`, rule 39), so both styles share one silhouette.
2. Write the flat version as its own function next to the depth one. Do not strip filters off the depth render. `superuser` `design-gate/parts/design-references/scripts/depth_mark.py` has both layer sets (`solid`/`stroke` and `flat_solid`/`flat_stroke`).
3. Put both styles on the board: one row per style for each direction, with the same sheet layout and mockups, labelled `มีมิติ` and `flat design`.
4. Below 20 px, both styles use one simplified silhouette with the accent kept. Inner detail like `</>` or a cursor turns to blobs at 16 px (CodeRuen critic, 2026-11-27).

## Scoring

Score with `first-look-score.md`. Criterion 4 measures how well the flatness is controlled: 2 = planes and offsets agree with one implied light and every edge is crisp, 1 = flat but planes are random, 0 = it looks unfinished. A flat version can beat the depth one. In the CodeRuen round the critic placed the Thai-roof flat version at 7–8, above its depth version.

## Do not

- Do not use long-shadow (a 45° shadow running off the mark). It reads as a 2013 template.
- Do not add a gradient "just a little". That makes it a weak depth version, not flat design.
- Do not use a different silhouette from the depth version. Then the board shows 6 marks, not 3 directions in 2 styles.


## reference: geometric-frame.md

# Geometric frame · geometry as the container and the construction of a mark

Open this when a logo is one letter or a short word and looks plain, or when a direction puts the mark inside a shape (cube, hexagon, circle, badge, octagon). The owner liked this route on 2026-12-14, showing a reference mark ("แบบนี้ก็สวยนะ เป็นการใช้ เรขาคณิตมาทำกรอบ ในการออกแบบ logo จะได้ดูไม่จืด"). Sources were viewed 2026-12-14; a claim seen only in a search summary or on a page that refused automated reading says so.

This does not undo `logo.md` rule 12. A letter dropped into a rounded square, circle or badge is still the generic mark. A frame earns its place only when the frame itself says something about this product, and when frame and letter are built as one object.

## 1. Why the owner's example works

Read the principles first; the numbers under them describe that one piece and are a starting point to adjust by eye, not a rule.

1. **The frame is a volume, not an outline.** A hexagon read as a cube seen from a corner gives three faces, so the mark gets a light side and dark sides with no gradient.
2. **The letter lives on one face of the frame.** Frame and letter are one object, not a letter placed in a shape.
3. **One face carries rhythm.** Parallel bands at equal gaps read as stacked layers or pages, and add richness with no new colour.
4. **One unit runs through everything.** Band width, gap, letter stem and corner radius share one measure, so the mark looks built, not assembled.
5. **Two colours, high contrast, heavy strokes,** so it can survive small sizes and one ink.

Example values from that reference (about 108 px wide, read by eye): 2 colours (a saturated yellow field and black) · 3 faces · 2–3 bands on one face · band, gap and letter stem close to equal · softly rounded outer corners.

## 2. Pick the frame from the meaning

Choose the frame from the idea map in `meaning-first.md`: the frame must be an object or structure from the product's world. If nothing in that world has the shape, use no frame.

| Frame | Fits when the product is or does | Cliché or risk | Checked example (viewed 2026-12-14) |
|---|---|---|---|
| Isometric cube (hexagon with 3 faces) | a box, block, module, package, stack, building part | the hexagon spread through crypto and then AI brands, so with no letter or story it reads as "blockchain" (Fast Company, page refused automated reading, search summary only `(ยังไม่ได้ตรวจ)`) | Medium: an "overlapping, geometric and adaptable M" of four planes ([It's Nice That](https://www.itsnicethat.com/news/medium-launch-new-identity)) |
| Emblem · badge · seal · crest | heritage, craft, an institution with a story only it has | heraldic or dated; generic when it only says "badge"; needs a simplified small version | The Hartford stag, modernised as a simplified silhouette; its 12 antler points became a motif of 12 circles paired with the H ([Pentagram](https://pentagram.com/work/the-hartford)) |
| Circle | unity, community, coins, motion | a letter in a circle is generic; circle diagrams of famous marks are mostly drawn after the fact | Mastercard: two interlocking circles, overlap reused as a pattern system ([Pentagram](https://www.pentagram.com/work/mastercard/story)) |
| Octagon or polygon with a cut centre | a solid container around one inner idea (vault, coin, window) | an abstract polygon with no reason reads as a stop sign | Chase octagon around a square, from a Chinese coin, with finer and more open versions for large and small use ([Logo Histories](https://www.logohistories.com/p/chase-manhattan-bank-logo-1960s-chermayeff)) |
| Offset parallel lines | layers, signal, speed, networks | the gaps close first at small size; LogoLounge's 2017 report is summarised as moving from thin monoline to heavier marks (search summary only `(ยังไม่ได้ตรวจ)`) | the owner's example (section 1) |
| Negative-space frame | the gap itself forms the letter or sign | if the gap is not read within a short look, the mark looks broken | Chase (above) |
| Broken frame | the break means something (an opening, a path in, progress) | looks unfinished or accidental | no shipped brand confirmed yet `(ยังไม่ได้ตรวจ)` |

Shield: most competitors in protection and security use one, so it needs an inner idea of its own; no checked example yet `(ยังไม่ได้ตรวจ)`.

Before keeping a frame, put it beside the references and competitors' marks from `design-method` step 6 at the same size (step 9). "Concept over cliché" is how Chermayeff & Geismar & Haviv put it ([Logo Design Love](https://www.logodesignlove.com/chermayeff-geismar-haviv-60-years)).

## 3. Build it

- **The grid is a working tool, not a proof.** Use a grid to fix proportion, joins and clear space, and keep it when it produces a family (Pentagram's MIT Media Lab grid made the monogram and 23 group glyphs). Then correct by eye, keep the mechanical and the corrected file side by side, and note the offset ([Inkbot](https://inkbotdesign.com/designing-logos-grid-system/)). Drop any grid or circle diagram that states no real ratio, optical exception or clear-space rule.
- **Golden ratio only when measured.** Build with circles because they set curvature and joins. Never claim a golden ratio unless a measured ratio between named parts shows it; its aesthetic standing is contested (Fast Company, "The golden ratio: design's biggest myth", page refused automated reading, `จากแหล่ง` via search summary only).
- **Isometric cube:** baseline horizontal, edges at 30 degrees left and right, verticals stay vertical, the same scale on all three axes (the standard isometric method; Creative Bloq and IBM pages seen only as search summaries `(ยังไม่ได้ตรวจ)`). The letter either sits upright on a vertical face or is sheared to the face's angle; pick one and keep it.
- **One unit:** set stroke and gap as the same unit, and let the letter be at least as heavy as the frame, so the frame never outweighs the letter.
- **Optical corrections:** round and pointed parts (circle tops, hexagon corners) must run slightly past the flat edges, or they look smaller; a circle beside a square needs to be sized by eye, not by its box. Of two strokes with the same width, the horizontal looks heavier, so horizontals are drawn slightly thinner (the author shows about 1% in one example and gives no fixed rule); diagonals look heavier than straight strokes, and curves look thinner ([Scannerlicker, stroke optics](https://scannerlicker.net/writings/2014/10/25/the-art-of-eyeballing-iv-the-stroke-optics/), written for monoline work). An isometric frame is mostly diagonals, so expect to thin them a little against a vertical letter stem `(อนุมาน)`, and judge it at real size. Where a letter stem meets a frame band, the joint fills darker: thin it by eye and check at real size.

## 4. Make it rich with one idea

Richness comes from structure, not effects, and one frame carries **one** of these ideas. The depth limits of `logo.md` rule 11 still apply.

| Way | How | Small-size note |
|---|---|---|
| Offset parallel lines | repeat the frame edge 2–3 times at equal gaps, or fill one face with bands | the first thing to merge; the small version uses fewer, thicker bands |
| Letter interlocked with the frame | the letter shares a stroke or a face with the frame, or the frame bends round it | relieve the shared joint |
| Break the frame edge | stop the frame short of closing, or let one letter limb cross the edge | the break must stay open at 16 px and must not point at a random part of the letter |
| 3D faces | a cube in 3 flat tones, the letter on one face | the one-colour version separates the faces by gaps, not tones |
| Inline cut | a thin gap runs inside a thick stroke | open it wider or drop it in the small version |
| One detail from the product's world | one repeated element carries the story, as the Hartford antlers do | keep it to one element |

## 5. What goes wrong

| Failure | Cause | Fix |
|---|---|---|
| Gaps close at 16 px | strokes or gaps too thin for the size | a small version with fewer, thicker lines |
| Frame outweighs the letter | frame stroke heavier or darker than the letter | one unit; test the letter alone at 32 px |
| Generic badge | shape + initial, nothing of the brand | add one product-specific element, or drop the frame |
| Decoration with no meaning | construction circles or spirals shown over a finished mark | remove diagrams that state no ratio or rule |
| Too many strokes | frame + inline + offset + texture together | one idea per frame |
| Hexagon read as crypto | a hexagon for a product with no box, cell or block in it (section 2) | another frame, or a literal tie to the product |
| Equal size, unequal look | circle and polygon sized by bounding box | correct by eye (section 3) |

## 6. Test before showing

1. Export 64, 32 and 16 px tall and enlarge without smoothing. A line that turns grey or a gap that fills is a fail. As a working number, keep the thinnest stroke and the narrowest gap of the small version at about a tenth of the mark's height or more: one author measured Netflix and FedEx above that and IBM's stripes, below it, blurring at 16 px ([brainy.ink](https://brainy.ink/paper/logo-stroke-thickness), not an industry standard).
2. One colour, black on white and white on black: faces still separate.
3. Remove the frame: does the letter still read? Remove the letter: does the frame still say something? A "no" on the second means the frame is decoration.
4. Squint at 16 px: the silhouette must differ from a plain hexagon, circle or shield.
5. Real use with guides hidden: web header, app tile, favicon, one-colour stamp (`logo.md` checklist).
6. Count the frame ideas: more than one means cut.


## reference: layered-depth.md

# Layered depth · design-by-type

A layered direction builds the piece from flat sheets stacked back to front, so the eye reads distance from the order of the sheets, their colour and the shadow between them. The owner asked for it across design work on 2026-12-15: "อยากให้ปรับ skill gaphic-design ให้มีการออกแบบหลาย layer สวยดีนะ". It goes further than the 3-layer depth in [`polish.md`](polish.md): here the layers are the idea itself, not a finish added at the end.

## When it fits

| Type | How many layers | Where the layers go |
|---|---|---|
| Poster · key visual · event cover | 4–7 | A whole scene: far sheets behind, the hero on a near or middle sheet, the title on its own top sheet |
| Banner · social post · thumbnail · slide title | 3–5 | Background scene in sheets, the product or face on a front sheet that breaks the frame |
| Word/PDF cover | 3–4 | Sheets along one edge or the bottom third, leaving a calm area for the title |
| Logo · app icon | 2–3 plates or folded bands | The mark cut from stacked plates, or one shape folded into bands (section below); every plate must still read at 16–32 px. App icon files for Apple and Android carry no baked shadow (see the app icon section) |
| Menu · price tag | 2–3 | Only the header band; the price list stays flat so it reads fast |
| LINE rich menu · sticker (`line-design`) | 2–3 inside each tile or sticker | Each tile stays one tap target with its label on top; a sticker keeps its outline readable on both chat backgrounds |
| Campaign set in many sizes (`campaign-set`) | Same plan in every size | Keep the same far, middle and near sheets; drop far sheets first in the smallest size |
| Video cover · motion (`video-editing`) | 3–5 | Sheets can move at different speeds (parallax); the near sheet moves most |
| Print: flyer · name card · booklet (`print-ready-files`) | As the type above | Flatten shadows and transparency before the CMYK export and check the proof, because a soft shadow can print muddy |
| Marketplace product photo (`marketplace-product-images`) | Skip on the main image | Follow the platform's image rules first; layers fit only extra images or banners the rules allow |

The layer counts are starting values from the paper-cut skill's test run and the platforms below, not limits: use fewer when the piece is small or the message is short. Skip the layered direction when the project's design profile asks for flat or minimal work, or when the piece is mostly data (a table, a chart), because stacked sheets fight the numbers for attention.

## How to build it

1. **Plan the planes before drawing.** Name what sits on the far, middle and near sheets, and which sheet holds the focal item. The focal item usually sits on the middle or front sheet with calmer sheets around it, because detail draws the eye and a busy back sheet steals it.
2. **One colour ramp, far to near.** Far sheets are paler, lower in contrast and less detailed; near sheets are deeper and sharper. This is how distance looks in real air (atmospheric perspective), so the eye reads depth without thinking. Take every sheet colour from one ramp; a colour that jumps out of the ramp reads as a hole, not a layer. Brand colours the owner chose keep their exact value: make the other sheets from white or black mixed into them, not new tints.
3. **Shadow says how far apart two sheets are.** A bigger, softer shadow means a bigger gap. Keep one light direction for every shadow on the piece. On a dark background a shadow barely shows, so separate sheets there with a lighter tone on the nearer sheet instead.
4. **Edges stay clean.** Smooth curves or crisp cuts, no feathered or blurred edges, because a soft edge looks like a mistake when the sheet is meant to be paper or a plate.
5. **Text gets its own top layer.** Put titles on a calm sheet or a solid panel, and check contrast against the busiest sheet under the text, not the average.
6. **Leave space between the stacks.** A layered piece crowds fast. Keep one open area for the eye to rest, usually behind or above the title.

Draw the sheets with the `paper-cut-geometric` skill (`scripts/svg_art.py papercut`) for a scene or background, then lay the title and logo over it in HTML or SVG. Its `references/paper-cut.md` holds the curve, ramp and shadow technique; this file decides where layers belong in each type.

## Folded layers inside one shape

One outline (a shield, a tile, a letter) is cut into 2–3 bands that look like one sheet folding over itself, so the mark gains depth without leaving its outline. The owner liked this on 2026-12-16 from a blue shield icon in the Microsoft style (`Desktop/issue/2026-12-14_13-38-24.png`). Microsoft's 2025 icons work the same way: "smooth folds and curves" replaced sharp edges, and fewer parts read better small (Word's icon went from four bars to "just three, improving legibility at small sizes").

Round 11 of the Aurio icon cut a gold leaf into thin ridges, flat facets and a curled corner, and the owner answered "ไม่เห็นสวยเลย fold ไม่เหมือนกับตัวอย่างนะ" (2026-12-16). Round 12 measured the example first and was accepted ("a พอได้"); the owner then asked that the middle band "ไม่ดูเป็นรอง อยากให้ smooth เหมือนตัวอย่าง", and once light rims were added along the edges, that the bands looked raised rather than stacked ("อยากให้มันดูซ้อนกัน อันนี้มันดูแล้วเป็น นูนๆ"). The steps below come from those rounds; every number in them is an example value measured on that icon (2026-12-16), not a rule to copy.

1. **The outline reads alone.** Fill the outline flat in one colour first and check it at 16 px; the folds come after and never change the outer edge.
2. **Measure the example before drawing.** When the owner gives an image to match, sample its colours on a grid and note where each band edge sits (a 15-line Pillow loop that prints hex values every 14 px is enough), then put your render beside it at the same size before anyone else sees it. In the shield example each shared edge runs straight down from the top, sweeps about 45 degrees down-left in one smooth S, then runs straight down again: one cubic curve with vertical tangents at both ends and handles about 45% of its drop, not a zigzag of short arcs.
3. **Wide bands of equal weight.** 2–3 bands, each about a third of the width. A narrow band squeezed between a light one and a dark one reads as a joint, not a layer (critic on the Aurio middle band: 5/10, then 7/10 after widening it by about 30%). Thin ridges and flat facets are a different look and do not count as folds.
4. **Stacked, not raised: shadow behind, nothing in front.** Where a band lies over the next, the band behind is darkest right at the edge and lightens away from it, and the band in front stays flat or turns slightly darker up to its own edge. Draw the shadow as 2 copies of the front band clipped inside the band behind: a contact shadow with a small offset and blur that keeps the edge sharp, and a wide soft one that fades over about a quarter of the band, as in the shield example (one even blur at every fold looks repeated). Never brighten the front band along the edge: a light rim beside a shadow is a bevel, and the bands read as raised ridges. Test the render, not your eye alone: sample brightness along 3–5 rows across the bands; at each edge the last part of the band in front must not be lighter than its middle, and the first part of the band behind must be darker than further in. The shield example passes this; the Aurio logo with rims failed at 6 of 8 edges (5 rows, measured 2026-12-16). No drop shadow outside the outline, no glossy line or spot.
5. **Round the band ends.** Where an edge meets the outline, turn it out under the outline (the front band ends round and the band behind tapers away); an edge that hits the outline at a right angle reads as a square step. At the top, run the edge along the top edge for a short way so the front band's corner is a rounded lobe.
6. **One light for the whole mark, clear steps between layers.** Light comes from one corner. Each band gets at most a gentle wash that darkens away from that corner, never one that lightens toward the band's own edge. A narrow bright line down the middle of a band reads as a plastic tube, and extra streaks read as smudges. The nearest band is lightest and the far band deepest; a brand colour the owner chose stays exact and the others mix white or black into it. Step the layers clearly, measuring each band's brightness in its middle, clear of edges and shadows: in the shield example each layer behind has about three quarters of the brightness of the one in front, and the deepest about half of the middle (shield about 170 · 128 · 57, Aurio 184 · 139 · 70, on a 0–255 scale, measured 2026-12-16, with the brand gold exact in Aurio's middle band). Closer steps merge at icon size and read as one surface.
7. **Check small and make the one-colour version.** At 16 and 32 px the outline still reads; if neighbouring bands merge, widen the lightness step or drop to 2 bands. The one-colour version (mono, reverse, stamps) is the outline with each fold cut as a gap, drawn without the top lobe, which leaves a sliver in one colour. Platform files follow the app icon rules below (layers handed over separately, no baked shadow); flat files such as a favicon keep the folds drawn in.

Build it in SVG from 4 parts: the S edge as one path, each band as a region closed along the outline, each shadow as 2 blurred copies of the band in front clipped to the band behind, and the one-colour version as the outline in a mask with each edge stroked out as a gap. (The Aurio scripts that did this, `fold12.py` and `export_final_fold.py`, live in that project, not in this plugin.)

## App icons are already built from layers

- **Apple (iOS · iPadOS · macOS · watchOS):** the icon is a background layer plus one or more foreground layers in Icon Composer, and the system draws the highlights, shadows and translucency between them. Hand over the layers separately, with clean edges and no shadows or bevels baked in; vary opacity on foreground layers for depth.
- **Android adaptive icons:** a foreground and a background layer, each 108×108 dp, main content inside the central 66×66 dp, no mask or shadow in the files.
- For web, favicon and any platform that takes one flat file, export a flattened version with the shadows drawn in, and check it at 16, 32 and 64 px with `scripts/small_size_sheet.py`.

## Check before sending

- Squint at the PNG: can you count the sheets and tell which is nearest? If two neighbouring sheets merge, widen the tone step or the shadow between them.
- At the real viewing size (feed width, 168 px thumbnail, 16–32 px icon) the focal item still reads; if not, drop sheets until it does.
- No colour leaves the ramp, and every shadow falls the same way.
- Folded bands: the render sits beside the owner's example at the same size, every fold has its shadow and no light rim, the brightness test in step 4 passes, band ends are round, and no band is much narrower than the others.
- The layered direction differs from the other 2 directions in structure, not only in having shadows.

## Sources (opened 2026-12-15)

- Apple HIG · App icons — https://developer.apple.com/design/human-interface-guidelines/app-icons (background and foreground layers; the system adds highlights and shadows, so no drop shadows between layers or bevels; clearly defined edges; vary foreground opacity for depth)
- Android Developers · Adaptive icons — https://developer.android.com/develop/ui/views/launch/icon_design_adaptive (2 layers, 108 and 66 dp, no mask or shadow in the file; also in `icon-design` `references/specs.md`)
- Material Design 1 · Elevation and shadows — https://m1.material.io/material-design/elevation-shadows.html (softer, larger shadows show a higher elevation; without a shadow the elevation is unclear)
- Microsoft Design · Fluid forms, vibrant colors (Jon Friedman, 2025-10-01, opened 2026-12-16) — https://microsoft.design/articles/fluid-forms-vibrant-colors/ ("smooth folds and curves"; Word's bars cut from four to "just three, improving legibility at small sizes"; richer gradients)
- Microsoft Design · Redesigning the Office app icons (Jon Friedman, 2018-11-29, opened 2026-12-16) — https://microsoft.design/articles/redesigning-the-office-app-icons-to-embrace-a-new-world-of-work/ ("Separating these into two panels also adds depth")
- Ctrl+Paint · Are you remembering FMB — https://www.ctrlpaint.com/blog/are-you-remembering-fmb (foreground, middle ground, background; distant objects are lower contrast and less saturated)


## reference: logo-craft.md

# Logo craft pass: what makes a studio mark look finished

## Contents
- [1. Four checks every mark passes](#1-four-checks-every-mark-passes)
- [2. Red flags: fix before anyone sees it](#2-red-flags-fix-before-anyone-sees-it)
- [3. Type craft a code-built mark can still do](#3-type-craft-a-code-built-mark-can-still-do)
- [4. Gold, luxury and shine](#4-gold-luxury-and-shine)
- [5. Small sizes get their own drawing](#5-small-sizes-get-their-own-drawing)
- [6. Find the idea before drawing](#6-find-the-idea-before-drawing)
- [7. Files that survive](#7-files-that-survive)
- [8. Shape craft for a symbol with no letters](#8-shape-craft-for-a-symbol-with-no-letters)
- [Sources](#sources)

Open this before showing any logo, wordmark or app icon, and again before the final critic. It exists because the Aurio marks of 2026-12-15 passed every principle and critic, and the owner still said "logo aurio ยังไม่สวยเลย". The research that followed (3 searchers, 2026-12-15) found the gap was craft, not ideas: type set straight from a font at the wrong optical size, equal-number spacing, a glossy 3D bead, and a letter broken to make room for an object.

**Check where an instruction comes from.** The design repositories borrowed on 2026-12-15 (anthropics/skills, ui-ux-pro-max-skill, taste-skill, impeccable) are strong on web pages and have no logo method: taste-skill, for one, uses the client's SVG or a supplied mark and never draws one (our reading notes, 2026-12-15). For logo craft, borrow from repositories built for logos, such as `kaankiziltug/logo-design-skill` (9,369 stars and MIT by `gh api repos/kaankiziltug/logo-design-skill`, 2026-12-15).

## 1. Four checks every mark passes

Quoted from `kaankiziltug/logo-design-skill` `skills/logo-design/SKILL.md` (MIT), the part it calls "where AI-drawn marks usually fall short":

1. **Letter test.** "Does every modified letter still read as the intended letter at first glance?" A letter whose bowl became an object (Aurio round 6: the a's bowl as a gold bead) fails it.
2. **Junctions.** "Inspect every place strokes meet: no accidental notches, slivers, lumps or ink traps." Zoom to 800 % on every join the code made.
3. **Peer test.** "Put your mark next to 3–4 exemplary library marks at the same size (…) it should look equally resolved." Use real marks from the client's category and from luxury or studio work, at the same size, on one sheet.
4. **Literalness.** "If a concept is simply the product drawn (a cup for coffee), push it further or drop it."

Add the reflex test from `fatihaydost/brand-identity-skill` `skills/brand-identity/SKILL.md` (MIT): for each font, colour and mark ask "would I propose this for another brand in this sector?" It also warns: "Plain type with a first-letter favicon reads as stock."

## 2. Red flags: fix before anyone sees it

From the same `logo-design-skill` file, shortened where marked with (…) or cut at the end:

- "Generic initials in an unmodified stock font; default-weight geometric sans with nothing ownable."
- "Gradients or shadows used to rescue a weak form."
- "Details smaller than ~1/48 of the mark, hairlines, tight gaps that close at small sizes."
- "Near-miss angles, lumpy curves from too many anchors, inconsistent stroke weights."
- "Live `<text>`, embedded rasters, filters or masks in a "final" file."

## 3. Type craft a code-built mark can still do

A studio redraws or adjusts the letters for one logo instead of typing them. Ohno Type: "type is a raw material just like paint or clay that can be endlessly tweaked, remixed, and improved" ([Ohno, type to logotype](https://ohnotype.co/blog/type-to-logotype)). Pentagram's Liberty mark was "carefully redrawn and refined from the original sign" ([Pentagram](https://www.pentagram.com/work/liberty/story)). An agent working from font outlines can still do four things:

1. **Pick the optical size for the real use.** A variable font with an `opsz` axis has a display cut whose hairlines vanish at header and lockup sizes. Cut an instance near the size the mark is seen at (`fontTools.varLib.instancer`), and a heavier, lower-`opsz` one for 16–48 px.
2. **Space pairs by white area, not by equal numbers.** Run `scripts/optical_spacing.py <font> <word>`; it measures the white between each pair inside the x-height band and returns the extra space per pair that evens it. Wordmarks sit a little tighter than text (`--tight 0.9` is a starting value), and Ohno: "it can often work to tighten the spacing". Then blur the image and look for a pair that still stands out.
3. **Size any accent from the letters.** A dot or bead that replaces a tittle is sized from the stem it sits on (about 1.5 times the stem width as an example value), so it reads as part of the word. At 2.4 times the stem the Aurio bead read as a separate ball.
4. **One signature, used again.** Koto took "the 40-degree angle of the N and incorporated it throughout the wordmark"; Pentagram kept Liberty's full stop "which appeared on the original sign" ([Koto for Norton Museum](https://www.itsnicethat.com/articles/koto-norton-museum-of-art-graphic-design-project-030626)). Give the icon the same signature as the wordmark, not a second idea.

## 4. Gold, luxury and shine

Luxury jewellery marks (Cartier, Tiffany & Co., Bulgari, Van Cleef & Arpels, Chopard, Graff) are mostly crafted serif wordmarks without a symbol, flat, in one colour (research table of 14 brands, 2026-12-15). Tiffany's logo was "redrawn by hand to resemble a hot-metal typeface" and is "foil-stamped rather than printed" on packaging ([Pentagram, Tiffany & Co.](https://www.pentagram.com/work/tiffany-co)). The shine comes from the foil on the box, not from the file.

- Keep the logo file flat: one gold as a solid colour. Show shine only on a mock-up of a real object (foil on a box, an engraved plate, a sign), never as a gradient, highlight or 3D sphere inside the mark. A glossy ball in a flat wordmark reads as clip-art.
- A rebrand in this category keeps what people know ([Lippincott, Chow Tai Fook](https://www.lippincott.com/work/chow-tai-fook/) kept "the distinctive divider line and proportion"). Refine the owner's chosen piece before replacing it.

## 5. Small sizes get their own drawing

Draw the 16–24 px version on its own: fewer parts, the heaviest cut, wider spacing. Koto "redrawn the seal for clarity" for small screens. Dropping a detail at 16 px is allowed when keeping it shrinks the letters to mush. The Aurio "au." icon drops the gold stop at 16 px and keeps it from 32 px up.

## 6. Find the idea before drawing

Borrowed 2026-12-16 from two MIT logo skills: `pranavred/claude-code-logodesign-skill` (`skills/logo-design/references/logo-techniques.md`), `atypica-ai/logo-design-skill` (`skills/logo-design/SKILL.md`). Numbers are example values, not fixed rules. Do the steps in this order, before any shape exists.

1. **Mine the product's world.** List 10 to 15 physical objects, tools, textures and actions from where the product lives (example values). Why: a mark drawn from a shape you made up is generic, and "if you can't list 10, you don't know the domain well enough yet" (pranavred · logo-techniques.md). Fewer than 10 means research first. For Thai products list Thai objects: a payslip, a stamp, the loop of ป. A noun word list is in `thinking-to-finished.md`.
2. **Climb the ladder for each object.** Write the literal form, then an abstract one (one line or one cut), then an unexpected one that carries a second meaning. Why: level 1 is where cliché comes from. This is how to follow test 4 (Literalness) in section 1.

   | Level | Coffee roaster, from the source | Result |
   |---|---|---|
   | Literal | A coffee bean | Recognisable, overused |
   | Abstract | The bean's centre crease as one curved line | Distinctive |
   | Unexpected | The crease becomes a sound wave | Carries a second meaning |

   "The best logos live at level 2-3. Level 1 is where cliches come from." (pranavred · logo-techniques.md)
3. **Check each idea against the sector's cliché list.** If it matches, push it up the ladder or drop it. Why: sector clichés are what every competitor already drew. The first 7 rows are from the source and are Western; the gold row is ours.

   | Sector | Overused, avoid |
   |---|---|
   | Tech and software | Hexagons, circuit boards, nodes and edges, a globe with lines |
   | Finance | Rising bar chart, shield, dollar sign, generic building |
   | Health | Hearts, crosses, leaves, a figure with raised arms |
   | Education | Open book, graduation cap, light bulb, apple |
   | Food | Fork and knife, chef hat, plate, steam swirl |
   | Creative | Pencil, colour wheel, paintbrush, eye |
   | Environment | Leaves, globe, trees, recycling arrows |
   | Gold and jewellery | Gold bars and lumps drawn literally, frames or rings around the mark (Aurio profile `docs/DESIGN.md`, the "ไม่เอา" line, owner 2026-12-14 and 12-15) · coins, crowns, diamonds, sparkles, metallic gradients (ours, from the Aurio rounds of 2026-12-14 to 12-16) |
   | Thai banks and gold traders | A circle holding a symbol (Krungsri in yellow, KBank in green), a rounded square holding a gold symbol (SCB), lotus, rice ear, bird or swan (Bangkok Bank, KBank, Krungthai; Perth Mint and Swarovski abroad), stacked bars or a square cut into 4 triangles (Kitco, Valcambi). The Thai and Hong Kong gold shops read in the round 9 research use red, maroon or orange (Hua Seng Heng, Aurora, Chow Tai Fook, Lukfook; Aurio `_to_delete/2026-12-16-logo-r9/C-gold-brands.md`). From a research agent on 2026-12-16 that read the brands' own or Wikipedia pages as text and could not view the images; Thai gold-shop marks (YLG, MTS Gold, Aurora) were not described there, so this row is incomplete |

   "If a concept matches this list, push it to level 2-3 abstraction or replace it entirely." (pranavred · logo-techniques.md). The Thai row came from text descriptions only; check it against the real marks when you can view them.
4. **Analyse the letters of the name before sketching.** Label each letter: symmetric, ascender, descender, round, angular, open counter. Then look at every adjacent pair for a ligature or a shape hidden in the white between them. Why: the best ownable detail is usually already in the name. "Systematically check: between each pair of adjacent letters, what shape does the counter-space form?" (atypica-ai · SKILL.md, letter combination analysis). Pick the 2 or 3 best finds and carry each into one of the 3 directions. Our rule is to decide, so do not stop to wait for a reply unless the owner asked to pick.
   - The source table is Latin only. For Thai, label looped heads (อ, ย, ด), tall consonants (ป, ฝ, ฟ), and vowel and tone marks above and below. Do not use the source's letter-to-metaphor table (A is a mountain, O is an eye): it makes clip-art.
   - Real examples from the Aurio trial, 2026-12-16: the white space inside the a of "aurio" (a closed counter that can hold one small detail), and the round head of the Thai อ. What the blind votes said (results in the Aurio repo, `docs/design/logo/README.md`, the section on round 8): gold filling the a's teardrop counter read as "a stain" to 2 of 3 voters, and a ball head cut from a display Thai font broke the letter (24 of 60). A round dot in the same counter looked like an eye to the maker (not voted). The plain mark with the wordmark's own dot won both votes. So a detail found this way must keep a shape people already know (a dot, a line), not take the counter's odd outline.
5. **Make a set of 5 or more differ in kind.** Cover at least 3 of these 5 categories: wordmark, symbolic icon, abstract geometric, letterform plus metaphor, negative-space dual read. Why: 5 metaphors drawn in one style is one idea five times. "If all your concepts are symbolic icons, the set lacks structural variety" (pranavred · logo-techniques.md). This sharpens the "3 directions, each a different idea" rule in `logo.md`: different in kind, not only in subject.

## 7. Files that survive

Borrowed 2026-12-16 from `pranavred/claude-code-logodesign-skill` (`skills/logo-design/SKILL.md`, `references/logo-techniques.md`, `references/accessibility-and-pitfalls.md`), `neonwatty/logo-designer-skill` (`skills/logo-designer/SKILL.md`) and `lcspaiva87/claude-svg-animation-skill` (`videoia-styles/references/format.md`). All MIT.

1. **Dark version of a coloured logo.** Lighten the structural colours (edges, rings, connector lines), keep the fills, soften pure white to off-white, and save it as its own file (`-dark.svg`). Why: "Dark navy edges (#1E3A5F) that look great on white disappear on dark backgrounds." (pranavred · SKILL.md). A CSS invert only works for a one-colour mark; on a coloured logo it flips the hues. Hex values in the source are examples. Then look at the file at 16 and 32 px on dark (our step, not from the source).
2. **Cut the favicon from the icon, not from the lockup.** Name the groups `icon`, `wordmark`, `tagline`, make a square file from the `icon` group, and never shrink the horizontal lockup into a square cell. Why: a wordmark at 32 px is mush, and ids let you extract each level. "Never squeeze the full horizontal wordmark into the square favicon cells." (neonwatty · SKILL.md). This is the Favicon row of the logo family in `logo.md`.
3. **Inset anything that touches the edge.** A stroke is centred on its path, so shapes that reach the viewBox edge lose half the stroke. Inset by half the stroke width. "Strokes are centered on the path." (pranavred · accessibility-and-pitfalls.md). Also never put `fill="none"` on a group: children without their own fill vanish.
4. **Allow only a closed list of SVG parts.** For any SVG an agent writes and other people will open or embed, run a check before looking at it. Keep only these elements: `svg` `g` `defs` `symbol` `use` `path` `rect` `circle` `ellipse` `line` `polyline` `polygon` `linearGradient` `radialGradient` `stop` `pattern` `clipPath` `mask` `marker`, `filter` with its `fe...` primitives except `feImage`, and `title`. Any other element fails, among them `script` `style` `foreignObject` `image` `img` `iframe` `object` `embed` `audio` `video` `a` and the animation elements. Also reject event attributes (`on...`), `javascript:`, an `href` that is not `#id`, a `url()` that is not `url(#id)`, comments, `<!DOCTYPE>`, `<![CDATA[` and `<?...?>`. Why: an SVG is code, and these are the doors for script and outside loads; a closed list also stops the ones nobody thought of. "Any other element (including HTML tags like `<p>` or `<div>`, `title`, `desc`, `feImage`) rejects the scene." (lcspaiva87 · format.md, read 2026-12-16). Our own rules differ in two places: a `<title>` stays although the source rejects it (screen readers, `icon-design`), and live `<text>` stays out of a final logo although the source allows it (section 2).
5. **The master file holds plain fills and real holes.** No opacity, blend mode, mask or filter in the master logo, since print, embroidery and one-colour use cannot reproduce them; explore with strokes, deliver outlined fills ("Explore with strokes, deliver fills", allexp1/logo-craft-AI-skill `svg-craft.md`). Item 4 says what an SVG may contain for safety, not what a master should use; the per-layer opacity of an Icon Composer file (`skills/icon-design/references/specs.md`, iOS row) is a platform layer, not the master. Every hole is a real cut-out (`fill-rule="evenodd"` or a subtracted path), never a ground-coloured shape laid on top, which shows on any other ground ("Holes are real", fatihaydost/brand-identity-skill `references/logo.md`); render it on a colour to prove it. Same-colour shapes that touch are merged into one path "so there is no hairline seam" (kaankiziltug/logo-design-skill `svg-construction.md`).

## 8. Shape craft for a symbol with no letters

For `logo.md` route 2. Built from the Aurio round 10 work of 2026-12-16 and the research on that day (sources in `sources.md`, section "Symbol marks"). Numbers are example values.

1. **Name the screen icon it looks like, at 16 px.** A symbol drawn from simple shapes often lands on an interface icon people already read another way, and then it says that instead of the brand. On Aurio round 10 the maker's greyscale sketches and the critic named these: two linked rings read as the link icon, a twisted two-strand chain as `$` or `S`, a disc with one quarter pulled out as a pie chart, four pointed petals as the AI sparkle, a sheet with a folded corner as a file or note, four rounded-square petals as a game d-pad, two offset sheets as copy or layers, a strike through upright strokes as crossing out. Write one line per sketch, "looks like: …", and drop or reshape any sketch where that reading comes first.
2. **One construction rule.** Pick one radius, one angle set or one repeated part and build every part from it. A second rule shows as parts that do not belong together.
3. **Correct by eye after the rule.** A circle drawn the same height as a square looks smaller; let curves and points overshoot the line a little ("This height increase is called 'Overshoot'", Ian Paget, Logo Geek). No source gives a number: judge at the real size.
4. **Draw the 16 px version on purpose.** Thin gaps close and small parts vanish. On Aurio round 10 the critic found the gold core of the 4-petal mark about 2 px wide at 16 px, which is lost; the 16 px drawing got a wider core, and the tally mark 3 strokes instead of 4 (see section 5).
5. **Search look-alike marks before the owner sees it.** The WIPO Global Brand Database searches by "image similarity", and its Vienna Classification Assistant suggests the codes for figurative elements ([WIPO](https://www.wipo.int/reference/en/branddb/)). Airbnb's 2014 mark was found to look like Automation Anywhere's after launch, and a joint statement said Automation Anywhere was "transitioning to a new logo design" (Dezeen, 2014). The search page needs a browser with JavaScript; a fetch returned an empty page on 2026-12-16. If you cannot run it, write "look-alike search: not done" in the report, never "no look-alikes".
6. **Two parts that overlap need a reason to touch.** The overlap is the idea (Mastercard: "The overlapping forms effortlessly express the idea of connection"), not a way to add depth. When two letters or shapes overlap: the front one must read first (a letter behind the front one reverses the reading: a Brand New reader comment said the Victoria's Secret monogram "scans as "SV" rather than "VS""), both share one weight and style (a Brand New reader on Duane Reade: "the big bold D and the thin serif R just look like they don't go together"), and the gap between them is widened at 16 px and in one colour, where a thin gap closes (Aurio round 9: the colour gap was 3 % of the letter height, the one-colour and 16 px gap 6 %).
7. **Plan the thickness budget from one unit before drawing.** For stacked or overlapping parts, pick one unit and write the plate size, the visible edge of each back plate and every gap as multiples of it in the build script, then compute each coordinate from those variables instead of typing near-equal numbers. Why: "Very thick next to very thin reads as imbalance" (kaankiziltug `visual-techniques.md`); "Compute, don't eyeball" (fatihaydost `references/logo.md`); "Sketch this budget on paper first." (pranavred `logo-techniques.md`); Studio Dumbar built its PTT mark on one grid unit ([Eye Magazine](https://www.eyemagazine.com/feature/article/flexible-geometry)). Where the gap itself carries a shape, "design the **negative shape first**" and build the solid parts round it (kaankiziltug `svg-construction.md`).
8. **Separate stacked parts by tone first, then decide on a gap.** A lighter fill on a darker fill reads as one plate resting on another ("Consider basing your icon design around filled, overlapping shapes", [Apple HIG, App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)); a ground-coloured gap round the front plate can read as a frame. Parts that touch must differ in lightness, not hue alone ("Parts that sit side by side differ in lightness, not hue alone.", fatihaydost): check a greyscale render. One-colour and 16 px versions keep a gap, since tone cannot separate them there. Try the colour version with and without the gap and let critics compare: on Aurio round 10 (2026-12-16) the kept critic preferred no gap and the fresh critic the version with the gap, so the owner's pick stayed.
9. **Show enough of a back plate to read as a plate.** A back plate seen only as a thin band along two sides reads as an L bracket or the copy icon. Widen what shows, or give the back plate a shape of its own, and check that the new shape does not read as a letter (Aurio: rounding one more corner of the gold plate made it read as P or D).
10. **Finish the details a reviewer sees first.** All terminals one kind ("Mixed terminals are the most common tell of an unresolved mark.", allexp1 `geometry-and-optics.md`); near-symmetry or a near-45° angle made exact or clearly different ("Make it exactly symmetric or clearly asymmetric", same file); curve points at the extremes; a rounded corner that eases into the straight side where a plain arc shows a bump, the "bone effect" (kaankiziltug `svg-construction.md`); a small corner radius "often reads more premium than fully pill-shaped forms" (kaankiziltug `visual-techniques.md`). Few shapes and no painted light in the master file and the app-icon artwork: "a minimal number of shapes", and no "specular highlights, drop shadows between layers, beveled edges, blurs, glows" (Apple HIG, App icons); a layered direction with its own shadows follows `layered-depth.md` instead.
11. **Fix one named defect per round.** Each round names the defect it fixes and adds nothing else ("One named defect per mark per round, at most 2 rounds.", fatihaydost); if nudging leaves the score where it was, rebuild from the construction rule rather than edit the numbers again. A polish round keeps the approved idea: "Polish is refinement, never concealed redesign." (pbakaus/impeccable `polish.md`); if the concept is wrong, say so and go back to sketching.

## Sources

Studio and brand quotes were taken on 2026-12-15 by 3 research agents from the pages linked above, which they opened; they were not opened again when this file was written. Repository quotes: `kaankiziltug/logo-design-skill` and `fatihaydost/brand-identity-skill` at the commits in `THIRD-PARTY-NOTICES.md`, read 2026-12-15. Added 2026-12-16: `pranavred/claude-code-logodesign-skill`, `atypica-ai/logo-design-skill`, `neonwatty/logo-designer-skill` and `lcspaiva87/claude-svg-animation-skill` at the commits in `THIRD-PARTY-NOTICES.md` (sections 6 and 7); details in `sources.md`.


## reference: logo.md

# Logo · wordmark · brand mark

The full brand set (colours, type, usage rules) lives in `brand-kit`; icon sets with licences in `icon-design` `references/asset-sets.md`. This file is the logo route. Tested 2026-11-19 on a fictional Thai SME payroll SaaS (3 presentation sheets, 1600x900); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## The route: build the mark from real letterforms, not hand-drawn paths

The owner rejected agent-drawn SVG icons (2026-10-26) and called past logos "AI-looking" (2026-11-18). What worked on 2026-11-19:

1. Pick a licensed font (OFL from google/fonts) whose personality fits the brand.
2. Pull the glyph outlines with `fontTools` and build the mark from them plus simple geometry (circles, bars): a Thai ป whose right stem grows a P bowl, a P made of payslip lines, a `j` whose dot becomes a coin.
3. Keep the build script next to the mark so the mark can be rebuilt and edited exactly.
4. Show it on a presentation sheet with a real use (a notification, a payslip, a leave-balance card), not in an empty rounded frame.

Code-drawn marks come out tidy rather than beautiful: the Aurio icon drafts of 2026-12-15 were built in code from a typeface glyph plus beads, rims and rings, passed every critic, and the owner still found them ugly. Every part added in code is a place where a designer's hand polish is missing, so keep a code-drawn mark to few parts and let the typeface carry the beauty (for example one glyph plus one added part). When the session has an image tool (`image-generation` route 1), sketch candidates with it first and rebuild the pick from font glyphs. Say in the report which way the mark was drawn.

## Route 2: a symbol with no letters

Take this route when the owner asks for a shape instead of letters ("อยากได้ design เป็น รูปทรง แทนตัวอักษรได้ไหม", Aurio 2026-12-16), or when letter marks were turned down in two rounds. Read "รูปทรง" or "symbol" at its full meaning: no letter at all, not a letter bent into an object. On Aurio round 9 the "shape" direction kept an a resting on a gold curve cut from the u, and the owner's next message asked for shapes instead of letters.

1. **The name is the default; a symbol needs a reason.** Sagi Haviv: "there has to be a good reason for a symbol", and without one "the focus should be on the name". Mastercard used its circles from 1968 and dropped the name only in 2019, after "81 percent of consumers spontaneously recognized" the symbol (Pentagram). So pair the symbol with the wordmark on every lockup. An app icon is the exception, since the store and the home screen print the name under it.
2. **One idea, and meaning comes with use.** Paul Rand: "A logo is rarely a description of a business"; Michael Bierut: logos are "empty vessels into which meaning is poured". Draw from one object or action of the product's world (`meaning-first.md`, [`logo-craft.md`](logo-craft.md) section 6), but do not judge the symbol by whether a stranger guesses the trade (`first-look-score.md`, guess-the-job for symbols). Count meanings, not files: one mark carries at most about 3 roles, and a brief with 5 or more ideas becomes a main mark plus sub-marks (example values) (amos-neon-nidus/fusion-logo-design-skill `concept-capacity.md`).
3. **Black and white first.** Sketch every candidate in black and one grey on white, at 120 px and at 16 px, before any colour: "Working in black and white before adding colour can help to create a more distinctive mark" (David Airey). The Aurio round 10 work did this: 6 greyscale sheets of about 50 tiles (many of them variants), then colour for 3.
4. **Build from one geometric rule, then correct by eye.** One radius, one angle set or one repeated part: on the Twitter bird, "it's constructed by that single shape" (Grasser, one of its designers, quoted by Digiday). Then fix by eye: "use grids only as a guide, and not a rule. Correct by eye" (Ian Paget, Logo Geek). Details in [`logo-craft.md`](logo-craft.md) section 8.
5. **Overlap only when the relation is the idea.** Mastercard: "The overlapping forms effortlessly express the idea of connection." Use 2 parts with a reason to touch, not overlap for depth.
6. **Negative space is a bonus.** The main shape must read first and at 16 px; the hidden read is "a hidden bonus" (Lindon Leader on the FedEx arrow), and "the first reading must work before the hidden reading is discovered" (allexp1/logo-craft-AI-skill `perception.md`).
7. **Check what it already looks like.** Name the common screen icon each sketch resembles at 16 px and drop the ones a glance reads as that icon; then search look-alike marks before the owner sees it ([`logo-craft.md`](logo-craft.md) section 8).
8. **Show it in use, not alone.** Tom Geismar: "it's never love at first sight"; he asks clients to "imagine what it might be like in actual use". Put the symbol on the phone home screen and beside the wordmark on the board. The owner's words still decide.
9. **Plain is not the same as finished.** Once the usual AI tells are gone, the cure becomes the tell: a library glyph (Lucide, SF Symbols) blown up on a dark square, or a bare circle and line, reads as generated (RianStudio/app_logo_design_skill `tells.md`). Stripping tells without an idea is not enough; the shape needs the one idea of item 2. Craft for the shape: [`logo-craft.md`](logo-craft.md) section 8.

Quotes in this section were gathered on 2026-12-16 by a research agent from the pages listed in `sources.md` (section "Symbol marks"), which it opened; they were not opened again for this file.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Dribbble search `<industry> logo` sorted by Popular | marks with construction grids | likes · views on the shot page (e.g. PayMe by Netguru: 906 likes · 138,280 views; Unipay by Outcrowd: 301 likes · 73,889 views, both 2026-11-19) |
| Agency case studies (Ragged Edge for Wise, Figma blog for Gusto) | why a real brand mark looks the way it does | none; the brand's size is the signal |
| Local competitors' sites (Thai SaaS: FlowAccount, PEAK) | the category average to step away from | reviews or customer counts on their own pages |
| Logopond · LogoLounge | marks built from local scripts | rarely shown |
| Behance | case studies | blocked to scripts 2026-11-19 |

## Beauty rules

Judge every mark first against the 8 researched principles in design-principles [`references/logo.md`](../../../principles/design-principles/references/logo.md) (one idea · simple and distinctive · no need to show the trade · one colour first · smallest size · refined by eye · quiet · real use and defensible options). The rules below are how this route meets them; where a rule from a past round disagrees with a principle, the principle wins and the rule gets fixed, unless the design profile's `ต้องการ` records the owner's own wish, which wins; note such a case under **ตัดสินใจเอง**.

1. Recognisable at 16 px and in one colour. Source: uipro `logo-style-guide.md` scalability checklist.
2. Start as a combination mark (mark + word); the mark alone comes later. Source: uipro `logo-style-guide.md`.
3. 1–2 colours; depth only from shades of the same hue. Source: uipro `data/logo/styles.csv` rows Minimalist and Negative Space.
4. Place and trim the font letterforms of rule 5 on a grid or circles, not freehand (PayMe shows its construction circles); the grid places and cuts, it does not draw new paths.
5. Build from a licensed font's letterforms instead of drawing paths (owner rule). A route 2 symbol has no letters: build it from one geometric rule instead (route 2 item 4), and keep its build script beside it.
6. The mark carries meaning from the product's world (Thai letter, payslip line, coin) that a competitor could not reuse. Source: `design-gate/no-ai-look` eye gate item 1.
7. Step away from the category average: Thai accounting SaaS uses a light-blue circle with thin caps, or a purple-blue gradient.
8. Shift the brand hue until the eye can tell it from every reference (`design-gate/design-references` step 6).
9. The Thai lockup uses a Thai face whose personality matches the mark (a looped-head mark pairs with a looped Thai face).
10. Large wordmarks can be tracked tighter than text, but check descenders and dots (y, j) for collisions.
11. Make two versions of the mark: a **rich** one with light, shadow and dimensional shape for the hero use (app icon, sheet, signage), and a **flat** one-colour version for 16–32 px and print. For gold, luxury or premium brands the richness comes from material on a mock-up (foil on a box, an engraved plate), and the mark and wordmark files stay flat: a glossy bead or metallic gradient inside the file read as clip-art on Aurio (owner 2026-12-15 "logo aurio ยังไม่สวยเลย"; [`logo-craft.md`](logo-craft.md) section 4). The owner rejected a flat mark as stiff on 2026-11-19 ("ขอปรับให้มีลูกเล่นมากกว่านี้หน่อย แสงเงา รูปร่าง"). Depth follows `design-gate/design-references` `references/depth-and-light.md`: one light source, at most 3 layers. Since 2026-11-27 every direction also gets a full-colour **flat design** version, shown beside the rich one, and the owner picks the style ("อยากให้มีการใช้ style flat design ด้วย"). Its rules are in [`flat-design.md`](flat-design.md). The rich version is added on top of a flat one-colour mark that already works (principle 4 in design-principles `references/logo.md`), and on an app icon it bakes in no shadow, bevel, glow or metallic sheen, since the platform adds its own light and shadow (principle 7; `icon-design` step 5). The rich version lives on hero sheets, signs and print.
12. Avoid the generic AI marks: letter in a rounded square, gradient blob, swoosh, circuit, infinity (`design-gate/no-ai-look` section 2, Logos).
13. A one-letter or short mark that looks plain may live inside a **geometric frame** (cube, octagon, circle, offset lines), but only when the frame is an object from the product's world and the letter is built into it with the same stroke unit; a shape that only holds the letter is rule 12 again. The owner liked this route on 2026-12-14. Frame kinds, construction and the small-size test: [`geometric-frame.md`](geometric-frame.md).
14. An app icon is one flat field with one mark on it. The tile is already a frame, so a box, rim or ring drawn inside it is a frame in a frame and reads as a template (a rule 13 frame stays allowed, because there the frame is the product's object and part of the mark, not a border). Premium brands keep it to a brand colour or white plus the monogram (store icons fetched 2026-12-15 through the API in `first-look-score.md`, for example Chanel CC on black, Louis Vuitton LV on white). The mark is a monogram, a letter mark or a route 2 symbol, not a word: `icon-design` step 5 keeps text out of app icons, so the wordmark stays on the lockups and the icon carries the monogram or the symbol. Depth from rule 11 lives inside the mark, as flat tone planes, a cut letter or the stacked plates of `layered-depth.md` that form the mark itself, with no baked sheen or shadow (principle 7), never in a frame or rim around it. Treat the frame as the cause of the Aurio rejections of 2026-12-15 as a hypothesis: every draft had an inner box or ring and the owner turned all of them down, but the blind critics still ranked a ringed draft first, and only the owner's pick from a taste board can confirm it.

## Logo family (responsive levels)

A logo is a small system, not one file. Build the levels below from the same parts, and simplify the drawing at each step down rather than only shrinking it: thin lines thicken, small details drop, inner counters open.

| Level | What it is | Typical place |
|---|---|---|
| Full | mark + name + tagline | cover, signage, first slide |
| Primary | mark + name, horizontal | web header, letterhead, email |
| Stacked | mark above name | square posts, packaging, profile cards |
| Mark | the symbol alone, simplified | app icon, avatar, stamp |
| Favicon | the mark redrawn for 16–32 px | browser tab, notification |

Build only the levels the profile's ที่ใช้งานหลัก needs, and say which were skipped. Each level gets its clear space (a small mark needs more room, since it lives on silhouette) and a minimum size. Show the family on one sheet in the presentation pack (`presentation.md` section 3).

Sources (viewed 2026-12-05): a responsive system usually has Full · Primary · Compact · Icon levels (Relevant Audience, "What Is a Responsive Logo?") · each smaller version reduces detail to stay legible (Viget, "Responsive Logos, Part 1") · a symbol-only mark may need more clear space than the full lockup (Cursa, "Logo Families and Responsive Identity Rules").

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- A loop on the P's foot read as a key or a music note → used the real Thai ป glyph instead.
- A thin join between bowl and stem → the bowl overlaps into the stem.
- A light streak across the sheet → removed.
- A blue gradient panel read as generic fintech → flat colour.
- App-icon tiles with one letter in a rounded frame → replaced by a real-use card crossing the panel edge.
- A half-empty panel, a cream ring (a colour the owner dislikes) → cropped, removed.

## Check before sending
- [ ] Each of the 8 principles in design-principles `references/logo.md` marked pass or fail with what was seen, and none fails
- [ ] Optical pass in `polish.md` done on every code-drawn or code-joined part
- [ ] Mark built from a licensed font or simple geometry, with its build script
- [ ] 16 px and 32 px tests on light, brand colour and dark
- [ ] One-colour flat version works first; the rich version (light, shadow, shape), when the profile asks for depth, sits on hero sheets and signs, not baked into the app icon
- [ ] Flat design version per `flat-design.md` (3–4 solid tones, crisp planes, same silhouette) on the board beside the rich one
- [ ] Thai and Latin lockups
- [ ] Logo family levels the profile needs (Primary · Stacked · Mark · Favicon), each simplified for its size, with clear space and minimum size
- [ ] Mark means something from the product's world
- [ ] A route 2 symbol also passes: black silhouette only, blurred to 8 px, and drawn from memory after one look (the outline must come back right, since people keep the outline, not the details: 1 of 85 UCLA students drew the Apple logo correctly, UCLA Health); the common screen icon it resembles is named, and the look-alike search in `logo-craft.md` section 8 is done or marked not done
- [ ] A framed mark passes the remove-the-frame and remove-the-letter test and the 64 · 32 · 16 px test in `geometric-frame.md` section 6
- [ ] Sheet shows a real use, not an empty frame
- [ ] The craft pass in [`logo-craft.md`](logo-craft.md) done: letter test, junctions, peer test, reflex test, no red flag, optical size picked, pairs spaced with `scripts/optical_spacing.py`


## reference: mascot.md

# Mascot from scratch

Open when a brand needs a character: a mascot for a shop, product, app, event or school. A logo that merely includes a drawn animal is `logo.md`. Keeping a finished character consistent across AI images is `brand-kit` `references/style-lock-sheet.md`; this file covers making the character before that lock. Rights: who owns the drawing and whether an AI-made character can be protected is in `brand-kit` `references/rights-and-trademark.md`; read it before you promise exclusivity.

## 1 · Brief (answer in writing before sketching)

| Question | Why |
|---|---|
| Who sees it and where (packaging, LINE stickers, app, costume, signs)? | Decides detail level and whether it must work as a 3D costume |
| 2 to 3 personality words (cheerful · wise · cheeky) | One personality per character; a list of 8 draws a blur |
| What does it do for the brand (guide, proof of quality, comic relief)? | Gives it a job and a pose set |
| What object, animal or idea comes from the business world? | Seed from the work, not from a random cute animal (see `meaning-first.md`) |
| Never-do list (culture, religion, a real person, another brand's mascot) | Avoids a likeness or offence problem |
| Name and one-line backstory | Helps copy and consistency; keep it short |

## 2 · Concept and silhouette test

1. Sketch 10 thumbnails in solid black shapes only, 3 cm wide. Keep the 3 whose silhouettes differ most.
2. **Silhouette test:** fill the shape solid black. A stranger should name the kind of creature or object in 3 seconds, and 2 different mascots must not look alike. Fail → change the outline (ears, tail, hat, proportion), not the colours.
3. Use few, simple base shapes (circle, rounded square, triangle). Round and soft reads friendly; angular reads fast or tough.
4. Head about 1/2 to 1/3 of body height for a friendly look; large eyes set low in the face read younger (อนุมาน, a common character-design habit).
5. Limit the palette to 3 to 5 colours taken from the brand kit, one dominant. Colour comes after the silhouette passes.
6. Run the first-look score in `first-look-score.md` on the 3 survivors, then follow the blend and owner pick of `SKILL.md`.

## 3 · Build the model sheet

The model sheet is the file every later drawing is checked against. Build one page with:

1. **Turnaround:** front, three-quarter, side and back, at the same height with guide lines at the eyes, shoulders, waist and feet so the proportions stay fixed.
2. **Expression set:** at least 6 (happy, sad, surprised, angry or cheeky, thinking, sleepy), same head shape each time; only eyes, brows and mouth change.
3. **Pose set:** 4 to 6 poses that match the brand job (wave, point, hold the product, celebrate, run, sit).
4. **Colour chart:** hex per part, plus the outline weight and the shadow rule.
5. **Size rules:** smallest size it must hold (a 64 px sticker thumbnail, a favicon crop of the head); a simplified head-only version for small use.
6. **Do and do not:** 3 wrong examples (stretched, wrong colour, wrong outline).
7. **Clear space and lockup** with the wordmark if it appears beside the logo.

## 4 · Check before sending

- Silhouette test passed by someone who did not draw it.
- Model sheet has all 7 parts; the head-only version still reads at 64 px (`scripts/small_size_sheet.py --type logo`).
- No resemblance to a known mascot: reverse image search the final front view, record the result and date.
- For AI help: keep the prompts, the tool and its terms of use, and the human edits; ownership limits are in the rights file above. Label rule for published AI images in `campaign-set` `references/ai-disclosure.md`.
- Hand the sheet to `brand-kit` (style lock) so later AI images repeat the same character.


## reference: meaning-first.md

# Meaning first · design-by-type

Open before searching references or textures for a logo, icon or key visual. It tells you **what** to look for, so the search and the texture pick fit the job instead of the brand name. The owner set this method on 2026-11-27 after the CodeRuen rounds. Their words:
- "ที่จริงไม่จำเป็นต้องมีคำว่าเรือนก็ได้นะ คือมีความหมายใดความหมายหนึ่ง ก็เพียงพอแล้ว"
- "เรารู้ว่างานของเราคือเขียนโปรแกรม เราอาจจะไปหาสิ่งแวดล้อมมา อาจจะไปหาเครื่องคอม เม้าส์ หรืออะไรมาตั้งต้นได้นะ"

## 0 · Show the job, and do not copy the parent mark

- **The piece shows what the thing does.** For a mark, start from an object a viewer would name for the job, then draw it reduced (next point); for a poster, banner, thumbnail or cover, the hero shows the event, offer or topic itself rather than a mood picture (a plug into a data stack, candles in a flask, a journal; an art-led poster may instead embed the subject as a subtle reference, per `poster.md` rule 14, and never a logo). Feelings alone, with no object behind them, give pretty shapes the owner sends back. On 2026-12-05 the abstract round of the Quanton sub-project logos drew "ให้ดูสื่อกว่านี้"; the round that showed each job's object drew "Perfect". Check it with the guess-the-job test in `first-look-score.md`. This is the Quanton owner's taste, not a law of marks: professional designers hold that a mark need not show what the business sells (principle 3 in design-principles `references/logo.md`), so the design profile's `ต้องการ` decides how literal to go, and the next point keeps the hint reduced either way. A symbol with no letters (`logo.md` route 2) is checked with the meaning-click question in `first-look-score.md`, not held back by the guess score.
- **Hint the job through a reduced form, not a drawn object.** Cut the object down to a few flat shapes (for example 1–2), or merge it into the letter or a device the brand already owns (a gold dot on the i, a rim), so the mark stays a mark. A shaded, illustrated object (a stack of gold bars, a cabinet with chains) reads as clip-art even when critics guess the job from it: the Aurio owner turned down gold bars twice, "พยายามได้ดีแต่ไม่สวยเลย" (2026-12-14) and "ก้อนทอง บางทีมันดูไม่สวยเลย" (2026-12-15), and asked for abstract marks. Quanton (above) and Aurio are the same owner: they want the job hinted, and they want it beautiful.
- **The owner's profile beats the guess-the-job score.** Read `ต้องการ` and `ไม่เอา` in the design profile before the first sketch, and write the profile first when the project has none. An object the owner turned down is not drawn again in a later round, however well critics guess the job from it. When the profile's `ต้องการ` asks for abstract marks, or the owner has already picked the mark, the guess-the-job score is reported and does not hold the piece back (`first-look-score.md` send rule); it is never raised by swapping in a literal object. Why: on 2026-12-15 the Aurio icon round 3 chased a 4/5 guess score with the gold bars the owner had rejected the day before, because the rejection sat in a logo README and the project had no profile.
- **Families follow the project's own rule.** How a sub-brand, product line or series relates to the parent differs per project, so read the ครอบครัว field of the project's design profile (`## โปรไฟล์ออกแบบ` in `docs/DESIGN.md`, `design-gate/design-references` `content-to-theme.md` section 2b) first. With no rule there, tie the family through a shared system (colour logic, stroke weight, type, corner radius) rather than redrawing the parent symbol in each child, since a copied symbol gives children that differ only in colour. Example of a project rule: the Quanton owner let every sub-brand pick its own shape and hue (2026-12-05).
- **World list before sketching.** Before the thumbnails, list 7 candidate sources from the audience's own culture, and before listing, write down "the page this category always ships and its predictable opposite"; both are the rut, so keep them out of the seven (impeccable new-work-world). Also ask "what this thing would look like as a physical object and what its world looked like before the web" (impeccable new-work-world), and "dig until the list spans at least three families" (for example, printed matter, objects, signage; 7 and 3 are example counts). A source may be a nameable abstract system as well as a single artefact: "A nameable abstract system (a school of poster, a documentation standard) is as concrete a candidate as any artifact." (impeccable new-work-world), such as Swiss posters, Thai temple-mural patterns or old train tickets. This extends the idea map of section 3 and feeds the sketches below.
- **Breadth before polish.** For each mark, write a word list of 20 or more words around the one thing to own (`content-to-theme.md` section 1b), then sketch 12 or more small flat thumbnails spread over at least 3 different objects or structures, at postage-stamp size, without judging them. Keep the 3 a viewer names fastest, and only then apply `polish.md`. Polishing the first idea that came up is what made the first two Quanton rounds miss. Designers commonly turn out 20–30 rough thumbnails and work from a word web or mind map before the computer (Creative Bloq, "9 exercises to do before you start designing a logo" · Milanote logo brainstorm guide · Logo Geek on idea generation; viewed 2026-12-05); this matches `design-gate/design-references` `ref-to-design.md` step (b).

## 1 · Write the 2–3 feelings the customer must get

Write short words, not a slogan: what the customer should feel when they see the mark. For CodeRuen these are `เร็ว · น่าเชื่อถือ`. If the brief does not say, read the business line (CodeRuen ships every 2 weeks → fast; builds back-office systems → trustworthy) and mark the words you inferred `(เดา)`, then confirm them in the end-of-job question. These words are the `อารมณ์` field of the 7-field `เนื้อหา:` brief (superuser `design-gate/parts/design-method/guide.md` steps 1–4); this file is that method applied to logos, icons and key visuals.

## 2 · One meaning per mark is enough

Each direction carries **one** feeling through **one** object. It does not have to show the brand name's literal object. CodeRuen does not need a house. A mark that says "fast" clearly beats one that says "house + code + fast" weakly. Two objects in one mark are allowed only when they become one shape (`design-gate/design-references` guide, item 4).

## 3 · Fill the idea map before any search

| Where ideas come from | Ask | CodeRuen example |
|---|---|---|
| **The work environment** | What tools and things sit on the desk while the work is done? | computer · mouse pointer · keyboard key (Enter) · terminal window · cursor block · cable · server |
| **The result for the customer** | What does the customer get at the end? | a passing tick · a delivered box · a system that runs |
| **The action** | What verb is the work? | click · press Enter · ship · test |
| **The name** | Is there an object in the name? (optional) | เรือน → house |
| **Local culture** | Is there a local shape people know? (optional) | เรือนไทย · กาแล |

Then pair each feeling with 2–3 objects that carry it:
- fast → mouse pointer with speed bars · the Enter key · a cursor running ahead;
- trustworthy → a passing tick in a terminal · a laptop showing a tick · a shield.

## 4 · Pick a different style for each direction

When the owner asks for N directions in different styles, lock the style of each one before drawing, all different:

| Style | Looks like | Fits | Texture or reference to search |
|---|---|---|---|
| Flat geometric | solid shapes, 2–3 tones, a two-tone split | apps, tech, small sizes | flat icon systems, brand marks on Behance |
| Soft 3D (clay, keycap) | rounded volume, soft light, gentle shadow | friendly tech, consumer | clay renders, keycaps, app icons |
| Monoline | one stroke weight, rounded ends, no fill | tools, dev tools, clean trust | line icon sets, dev tool logos |
| Logotype (wordmark) | custom lettering carries it, the symbol is small or absent | names that are short and sayable | type foundry specimens, wordmark case studies |
| Isometric faceted | 30° view, solid tone per face | technical, systems, products | isometric illustrations, the owner's Color Code logo |
| Depth (rich) | gradient, soft shadow, grain (`polish.md`) | hero use, app icon | glossy icon sets, the OnNing wallet the owner gave 10 |
| Flat design | full-colour flat, crisp planes (`flat-design.md`) | brand systems, print | flat brand identities |
| Emblem or badge | a closed shape with name and mark inside | trades, local, trust | seals, patches |
| Specimen / field diagram (posters and covers, not logos) | "sparse, clinical typography and systematic reference markers that suggest this could be a diagram from an imaginary discipline", with a "dense accumulation of marks, repeated elements, or layered patterns that build meaning through patient repetition" (anthropics/skills canvas-design) | science, research, Swiss or archive subjects | specimen plates, scientific diagrams, Swiss poster archives |
| Geometric frame | a letter built into a cube, octagon, circle or offset lines from the product's world, one stroke unit (`geometric-frame.md`) | a one-letter mark that looks plain; boxes, blocks, layers | isometric cube logos, monogram construction grids |

Soft 3D, isometric and depth give volume to the reduced form from section 0, not to an illustrated object, and they are skipped when the profile's `ต้องการ` asks for abstract marks or its `ไม่เอา` lists the object. Volume on a drawn object is what turned the Aurio gold bars into clip-art (2026-12-15).

## 5 · Then search references and textures for each object + style pair

Search terms combine the object, the style and the industry: `keycap logo soft 3D`, `terminal icon monoline`, `isometric laptop icon`. Pick textures only for styles that use them (soft 3D, depth, isometric materials). Flat, monoline and logotype need none. Record each reference with its link and date, as in `blend.md`.

## 6 · Show the map with the board

Under each direction write one line: **feeling · object · style** (CodeRuen round 9: `เร็ว · ลูกศรเมาส์ · flat geometric`). The owner then sees why each one exists, and can say "keep the feeling, change the style" in one sentence.


## reference: menu-and-price-tag.md

# Menu · price tag · shelf label

Covers restaurant and café menus (printed, wall board, table tent, QR or LINE menu) and shop price tags and shelf labels. Bleed, CMYK, ppi and fonts for print live in `print-ready-files`; LINE rich menu sizes live in `line-design`. This file adds reading order, price layout, size for reading distance, and the Thai price-display duty. Sources are in [`sources.md`](sources.md), section "Menu and price tag". Evidence labels follow `superuser` `references/evidence.md`.

## Thai price-display duty (checked 2026-12-02)

| Point | What it means for the layout | Label |
|---|---|---|
| Legal base: พ.ร.บ.ว่าด้วยราคาสินค้าและบริการ พ.ศ. 2542, มาตรา 28 (the committee may order prices shown) and มาตรา 40 (penalty) | Every item sold must carry a visible price; a menu with "ราคาตามวัน" or no price on some lines likely breaks it (the sources state the duty, not this case) | จากแหล่ง · the "ราคาตามวัน" case is อนุมาน |
| Current notice: ประกาศคณะกรรมการกลางว่าด้วยราคาสินค้าและบริการ ฉบับที่ 68 พ.ศ. 2568 เรื่อง การแสดงราคาสินค้าและค่าบริการ, dated 1 July 2568 | Named on Ministry of Commerce provincial pages (Phetchaburi https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926 opened 2026-12-07, Ranong, Nakhon Pathom) · covers shops and menus; online listings fall under notice No. 70/2563 | จากแหล่ง |
| Price per unit (plate, glass, piece, 100 g), written with Arabic numerals; other numerals may appear beside them | A Thai-numeral-only price (๑๒๐) is not enough; show 120 | จากแหล่ง · PostToday 19 Aug 2568 https://www.posttoday.com/smart-sme/728941 (opened 2026-12-07); Royal Gazette full text not yet opened |
| Item names in Thai; other languages may be added | An English-only menu or label is not enough; put Thai first or beside | จากแหล่ง · same PostToday article |
| Any extra charge (service charge, VAT on top, corkage, sharing fee) shown next to the prices, clearly and in full | Print it at the top of every price page or beside each price, not only on the last page or the bill | รอยืนยัน · agent: same |
| Charged price must equal the shown price; charging less is allowed | Reprint or sticker over old prices the day prices change; a QR menu must update the same day as the printed one | รอยืนยัน · agent: same |
| No price, an unreadable price, or a higher charge: fine up to 10,000 baht; customers may refuse an undisclosed service charge (OCPB) | Make price and charges readable at the distance the customer stands | จากแหล่ง |
| Service charge "not over 10%" | DIT guidance quoted by OCPB and news, not a clause found in the act; do not print it as law | อนุมาน |
| Whether a menu must state "VAT included" | Not found as a separate rule. Safe default: either all prices include VAT and say so once ("ราคารวมภาษีมูลค่าเพิ่มแล้ว"), or show "+ service charge 10% + VAT 7%" by the prices | ยังไม่ได้ตรวจ |

Official pages: [OCPB on service charge](https://www.ocpb.go.th/news_view.php?nid=6954) · [Phetchaburi Commerce Office on notice 68](https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926). The full text of notice 68 was not found on ratchakitcha.soc.go.th or dit.go.th on 2026-12-02; before a client prints, open the Royal Gazette copy or call the DIT hotline 1569 (ยังไม่ได้ตรวจ) and fix any line above that differs.

Sample lines that satisfy the duty:
```
ข้าวผัดกุ้ง  Shrimp fried rice        120
ชาเย็น (แก้ว)  Thai iced tea (glass)    45
ราคารวมภาษีมูลค่าเพิ่มแล้ว · ค่าบริการ 10% คิดจากราคาอาหาร
```

## Reading order and layout

1. **Sections in the order people eat:** starters → mains → rice and noodles → drinks → desserts. Café: coffee → non-coffee → tea → bakery. People read a menu like a page, top-left first, then scan section heads (อนุมาน).
2. **Section heads are the largest text after the shop name;** item names next; descriptions smallest and lighter.
3. **Price column:** right-aligned, tabular (fixed-width) digits so the units line up. Keep the price on the same line as the name, a short gap away. Long dotted leaders from name to price push the eye to compare prices; use them only on cheap street-food boards where the price is the point (อนุมาน).
4. **฿ placement:** notice 68 is reported to ask for Arabic numerals, not a currency sign (รอยืนยัน, see the table above). Either drop ฿ on each line and print "ราคาเป็นบาท" once in the header, or put ฿ before or after the number the same way on every line. Never mix "฿120", "120.-" and "120 บาท" on one menu.
5. **No .00 on whole baht.** Write 120, not 120.00; decimals only for priced-by-weight items.
6. **One highlight per section** (box, colour or photo) for the dish the shop wants sold; more than one per section and nothing stands out.
7. **Options and add-ons** (size, extra egg +10) sit right under the item, indented, with their own price.
8. **Allergens and spicy level** as a small fixed icon set with a key at the bottom; do not invent new icons per page.

## Photo or no photo

| Case | Choice |
|---|---|
| Tourist area, many foreign guests, or dishes people do not know by name | Photo for each signature item, one per section at most for the rest |
| Café or bistro sold on mood | 1 hero photo per page or none; type does the work |
| Street food, made-to-order, many items | No photos on the board; a photo strip of 3–5 best sellers above it |
| Price tag or shelf label | No photo; the product is in front of the customer |

Every photo must be the real dish from this shop, plated the way it is served. A photo that shows more than the guest gets invites complaints. Do not put generated food images on a menu: the guest orders what the picture shows (อนุมาน).

## Size for reading distance

Letter height = Thai consonant body (measure ก in your font) or Latin capital height, at real size. Rule used: about 1 cm of letter height per 1–1.2 m for easy reading; road-sign research allows 1 cm per 3.6 m as the far limit (อนุมาน from sign guides, see sources). Thai fonts run small: set Thai 1–2 steps above the Latin size (`design-principles` typography).

| Piece | Reading distance | Item name | Price | Notes |
|---|---|---|---|---|
| Hand-held menu | 30–45 cm | 14–16 pt Thai | same size, bold | Description 11–12 pt, never below 10 pt |
| Table tent | 0.6–1 m | 20–28 pt | 24–32 pt | Both faces the same, or front = promo, back = list |
| Counter board | 2–3 m | letter height 25–30 mm | 30–35 mm | 8–15 items per board |
| Wall board behind counter | 4–6 m | 40–60 mm | 50–70 mm | Order of the queue: what people choose first is on the left |
| Shelf label | 1–1.5 m | 4–5 mm minimum; 8–15 mm by the rule above | 10–15 mm, the largest thing | Unit and size (500 ml, ต่อ กก.) next to the price |
| Price tag on the item | 30–60 cm | 3–4 mm | 6–10 mm | Thai name may be short; price must be complete |

Check: print one line at real size, stand at the distance, read it. Bold weights beat thin weights at every distance.

## Common sizes

| Piece | Size | Note |
|---|---|---|
| Single menu | A4 210 × 297 mm · A3 folded to A4 (4 pages) | Laminate or use a wipe-clean cover; laminating adds a margin, ask the shop |
| Long café menu | DL 99 × 210 mm · 1/3 A4 | Fits beside a cup on a small table |
| Table tent | A5 or A6 face, folded to a triangle or in an acrylic stand | Acrylic stand sizes vary; measure the stand slot |
| Wall or counter board | A1 594 × 841 mm · A0 · vinyl per shop | Vinyl ppi per `print-ready-files` |
| Shelf label | Measure the shelf channel height first (often around 39 mm, ยังไม่ได้ตรวจ for Thai shelves) | Paper strip or sticker; test one before a full run |
| Price tag | Small sticker or hang tag, e.g. 30 × 20 mm to 50 × 30 mm | Price printer label sizes vary by model |

## QR or LINE menu

- Phone width first: one column, item name and price on one line, photo optional on the right.
- Same prices, names and charges as the printed menu on the same day.
- QR on the table: at least 2 × 2 cm (starting value, ยังไม่ได้ตรวจ), with a white margin of 4 modules around it; test-scan the printed copy from the seat. Never print a QR that points to a made-up or not-yet-live link.
- A LINE OA rich menu tile that opens the menu: sizes and limits in `line-design`.
- Print the service charge and VAT line on the first screen, not only at checkout.

## Check before sending
- [ ] Every item has a price in Arabic numerals per unit; item names in Thai
- [ ] Service charge and VAT line beside the prices on every price page and the first QR screen
- [ ] One ฿ style on the whole piece; prices right-aligned and tabular
- [ ] Read at real size from the real distance
- [ ] Photos are real dishes from this shop
- [ ] Print specs per `print-ready-files` before it goes to a print shop


## reference: polish.md

# Polish pass · design-by-type

Apply this to every direction before the first render goes to a critic, so the owner is struck by it in round 1. On 2026-11-19 this pass raised four approved directions from a first-look score of 5–8 to 7–8 in one round (old vs new compared by one critic: slides better on 5 of 5 criteria, banner and document cover on 4, poster on 3; `scripts/evals/beauty/RESULTS.md`). The owner asked for work that strikes at first look, as finished as a Canva AI result (2026-11-19).

## Add what fits the idea, not everything
- **One decisive move:** "Make the one decisive move completely, then quiet everything around it so the move is legible. If every element got louder, the section got flatter." and "Busy is louder, not bolder." (impeccable bolder, visualize). Pick one of the items below as the lead, do it fully, and keep the other items quieter than it.
- **Depth:** 3 layers (back photo or texture · mid shapes · front content); soft long shadows from one light (top-left); a contact shadow where things touch. When the layers are the idea itself (stacked sheets, paper cut, plates), follow [`layered-depth.md`](layered-depth.md).
- **Overlap:** the hero crosses a panel edge or photo cut; a card or number sits half on the photo, half on the panel; a cut-out photo of a real object (coffee bowl, phone, building) breaks the frame.
- **Light:** a lit side and a dark side on photos and shapes; at most one soft glow, on the key item; light grain or paper texture so surfaces do not look plastic.
- **Shape:** the existing idea made physical (the ribbon is the schedule with lengths in real minutes, rings are appointment slots, the route ends at the key number, the "2" is filled with coffee beans).
- **Copy:** cut repeated lines; secondary text big enough for the medium (poster time labels 26 px or more on A3 at 150 dpi).

## Last pass subtracts
The passes above only add, so a second round gets busy. Finish every round with a take-away pass.
- **Refine, do not add:** "To refine the work, avoid adding more graphics; instead refine what has been created and make it extremely crisp ... If the instinct is to call a new function or draw a new shape, STOP and instead ask: "How can I make what's already here more of a piece of art?"" (anthropics/skills canvas-design). Before adding a shape in this pass, ask that question and fix spacing, size, alignment or contrast of what exists.
- **Remove one accessory:** "Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory." (anthropics/skills frontend-design). Remove the one element that earns least (a badge, a rule, a second glow), render again and compare; keep the removal if the piece reads the same or better.
- **Strip the copy:** "Strip the copy out of your planned section and study the bare structure. Does the skeleton still say what this section is and why it matters, through hierarchy and the system's devices alone?" (impeccable bolder). Hide the text layer and look at the shapes; if the focal point disappears, the hierarchy rested on type size alone, so fix the composition.
- **Quiet needs a point of view:** "Generic quiet looks like gray text on white, one sans at a uniform weight, and a grid of identical cards; restraint still needs a point of view." (impeccable quieter). When cutting for a calm or flat piece, keep one clear focal element and real weight contrast, rather than turning everything grey and even.

## Keep
- One light direction everywhere; shadows agree. No rainbow gradient, sparkles, random confetti, gradient text, AI faces.
- Thai renders, headings line-height 1.4 or more, no mid-phrase breaks, body contrast 4.5:1 or more.
- Licensed photos with credit, in one footer or corner line; no caption or description under an image, because "No caption or description under any image, render or visual. Licence credits go in one footer line." (taste-skill SKILL.md house rule 1). A picture that needs a caption to be understood is the weak part. Work on a copy; never overwrite the approved file.

## Watch after the pass (found 2026-11-19)
- Several identical glass cards in a row read as an AI template; make one lead card larger or put them in their real order.
- Faint first segments (a pale start of a ribbon on pale paper) disappear.
- Text set over a photo needs contrast measured on the real pixels.

## Optical pass for marks (principle 6 in design-principles `references/logo.md`)
A mark drawn or joined in code comes out mathematically right and optically wrong, which is the tidy-but-not-beautiful look the Aurio owner turned down on 2026-12-15. Font glyphs already carry their designer's corrections; every place where code scales, cuts, joins or adds a shape has lost them. Do this pass on those places, at large size, before the first critic:
- **Overshoot:** a round part that touches a guide line next to a flat part goes slightly past it (for example 1–3 % of the height; Wikipedia "Overshoot", Glyphs "Sketching"), or it looks smaller.
- **Mass, not box:** centre the mark by the centroid of its dark pixels, not its bounding box, then nudge it up a touch and compare with a mirrored copy; a circle beside a square needs to be a little larger to look the same size (Logo Geek, Vectorseek).
- **Strokes:** horizontal strokes look heavier than vertical ones of the same width, so a stroke added next to a glyph matches the glyph's own weight in that direction rather than one number for all (Typographica).
- **Curves:** put points at the curve's extremes with flat or upright handles, keep points few, and make joins flow without a visible bump; a circle set against a letter either joins it or keeps a clear gap, never a near-touch (Glyphs).
- **Reverse:** white on a dark field looks bolder; render the reverse on its own and thin it slightly if it looks heavier (Logo Geek; one source, so judge by eye).
- **Small version:** draw the 16–32 px version separately with heavier thin strokes and opened counters (for example the heavier optical size of the same font) rather than shrinking the large mark.
Write in the build script which corrections were made and by how much, so the next round keeps them.

## Catch before the first critic (found 2026-12-05, Quanton sub-project logos)
Each of these cost one critic round. Check them on the PNG before any critic sees it. The first two apply to every type; the rest mostly to marks and icons.
- **Small size, every type:** run `scripts/small_size_sheet.py --type <type>` and look at the sheet at 100 %. If the hero, the key number or the headline is gone at the smallest size, enlarge or simplify it before anything else.
- **Clipped shadow or stroke:** the SVG `viewBox` needs room for the shadow blur and the stroke half-width; leave about 7 % on every side. A cut-off shadow reads as a broken edge.
- **Marks at 16 px and 32 px:** the `logo` preset renders both on white, light grey and near-black (add the brand's dark with `--bg`). Fine parts (a thin cable, candles inside a book) turn into a blob; draw a simpler small version rather than shrink the large one.
- **Stock glyphs:** three radio arcs (reads as RSS), two linked rings (glasses, infinity), two stacked squares (the copy icon), two plain overlapping circles (Mastercard), a shield with a rising line (reads as profit, not risk control). Replace them with the job's own object.
- **Overlap colour:** where two tones cross, mix at most about 30 % of a dark neutral into the hue; 60 % went muddy brown on amber.
- **Flat planes:** split a shape into two tones along a straight line; a darker copy offset by a few pixels renders as stair steps at small sizes.
- **Loose parts:** a small element (a candle, a dot) must touch or sit inside the shape it belongs to; one floating beside a letter reads as stuck on later.
- **Light accents on white:** a light green or amber on white can fall under 2:1; keep the light tone for fills, not for the only edge of the mark.


## reference: poster.md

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


## reference: presentation.md

# Present like a studio · design-by-type

Open at step 7, before the board goes to the owner. A board of pretty pictures leaves the owner to judge colours and shapes; a professional presentation shows why each direction answers the brief, so the owner judges the idea. The recipe lines of `blend.md` say where a direction came from; this file adds why it works and what it looks like in use.

Sources (viewed 2026-12-05): add a design-rationale slide at the start (Clay, "How to present a logo") · each concept carries the mark, size reductions, a one-colour version, an icon treatment, a type pairing, one application in context and a summary (Studio Function, Logo Design Guide 4 of 5) · present only the best few, one at a time, and explain the rationale behind each (DesignRush).

## 1 · Open with the brief, in 3 lines

Before any picture: what the project is and who it is for (from the profile's โปรเจกต์ and คนดู) · the one problem this piece solves · what the owner asked for in their own words (ต้องการ). The owner should nod before seeing a single direction; if a line is guessed, it carries `(เดา)`.

## 2 · Rationale per direction (4 lines, plain words, no design jargon)

```
แนว <n> · <name>
- ไอเดีย: <one sentence: what the piece shows and why that object or structure>
- ตอบโจทย์เพราะ: <links the idea to the brief's ความหมาย and the profile, 1 line>
- ข้อแลก: <what this direction gives up, e.g. less playful, harder at 16 px>
- ใช้ดีที่สุดกับ: <where it shines among the profile's ที่ใช้งานหลัก>
```

Keep the `blend.md` recipe lines under it (structure · signature · colour · what made it ours). A direction whose ตอบโจทย์เพราะ line only repeats the mood words is not ready: the idea has not been found yet.

## 3 · The concept pack per type

| Type | Every direction shows |
|---|---|
| Logo · icon · sub-brand | the mark large · the size sheet (`small_size_sheet.py --type logo`) · one-colour and reversed · the family levels of `logo.md` "Logo family" · Thai and Latin type pairing · 2 applications in the profile's real places |
| Poster · flyer | full piece at real size · in place (wall, phone feed) · the size sheet · the headline read at viewing distance |
| Banner · social post · ad | every size of the campaign set · in the feed next to 2 real competitor posts · the size sheet |
| YouTube thumbnail | at 168 px in a real results page next to 4 other videos · the title it pairs with |
| Document cover · slides | the cover in a file list and printed · 2 inside pages so the system shows |
| Menu · price tag | on the counter or table at real distance · one price line at the smallest size |

Applications use real photos or real screens (`design-gate/design-method` step 10), never an empty rounded frame.

## 3b · Vary the structure, not the style, when one direction is committed

After the owner picks or approves a direction, further variants differ only on the axes a picture can settle: "When one direction is committed, vary the structural uncertainty an image can resolve: what leads the screen, topology, sequence, density, hierarchy, focal composition, or interaction framing." (impeccable visualize). Keep palette, fonts and materials fixed, and change what leads, how dense it is and where the focal point sits (2–3 variants, for example), so the owner compares like with like. This sits next to the 2–3 variants step of `feedback-to-change.md`; it does not replace the 3 different directions of step 7 before a pick.

## 4 · Order and pick

- Lead with the recommended direction, fully shown with its pack; the others follow at the same level of finish. The recommendation and its `D<n>` go under **ตัดสินใจเอง**.
- Show only directions that passed the eye gate and the first-look score; a weaker one is cut, not shown as filler.
- When one direction is allowed (step 7 of `SKILL.md`), show it with its pack and put the 2 runners-up from the sketch round as small thumbnails, one line each on why they lost.

## 5 · Close

End with the version note of `design-gate/design-references` `references/feedback-to-change.md` step 5 for any round after the first, and the files delivered. No closing question; the owner switches by `D<n>`.


## reference: slides.md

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


## reference: sources-banner.md

# Sources · design-by-type

- The idea of the steps (brief → reference → 3 directions → HTML → export → compare) and the file [`references/uipro-banner-sizes-and-styles.md`](uipro-banner-sizes-and-styles.md) (copied, unedited) come from [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) commit `28b3b8d` · MIT · Copyright (c) 2024 Next Level Builder · the full licence text is in [`references/LICENSE-uipro`](LICENSE-uipro) · viewed 2026-10-29
- Added by us: references from theme shops and Pinterest on the owner's order of 2026-10-29 · Thai language and Thai fonts · the script `render_banner.py` · the `design-gate/no-ai-look` check and the fresh reviewer (from the trial banner of 2026-10-28, where the reviewer gave ours 6/10 and the reference 8.5/10)


## reference: sources-thumbnail.md

# Sources · design-by-type

- YouTube Help: [Add video thumbnails](https://support.google.com/youtube/answer/72431) (size · file · account verification · 4:5 thumbnail for vertical video · look up live) · [Test & compare thumbnails and titles](https://support.google.com/youtube/answer/13861714) (official)
- Test & compare matches thumbnailtest.com · digit.in · streamlabs.com (thumbnailtest.com still says it is only for beta testers, which is out of date)
- Contrast: [WCAG 2.2 Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) (cited through `brand-kit`, checked 2026-10-06)
- Values marked "our own value" (168 px wide · letters 1/6 of the height · line spacing 1.3 · bottom-right corner) are internal guidelines, not yet measured on real apps


## reference: sources.md

# Sources · design-by-type

All viewed 2026-11-19 unless noted. Popularity numbers are what the page showed that day.

## Rules borrowed (MIT, nextlevelbuilder/ui-ux-pro-max-skill, branch main, viewed 2026-11-19)
- `.claude/skills/design/references/logo-design.md` · `logo-style-guide.md` · `logo-color-psychology.md` · `data/logo/styles.csv` · `data/logo/industries.csv`
- `.claude/skills/design/references/banner-sizes-and-styles.md` · `social-photos-design.md`
- `.claude/skills/design/references/slides-layout-patterns.md` · `slides-strategies.md`; repo copy `software-development/skills/design-system/data/upstream/uipro/slide-layout-logic.csv` (commit 28b3b8d)
- `.claude/skills/design/references/cip-design.md` · `.claude/skills/ui-ux-pro-max/data/styles.csv` · `typography.csv`

Ideas were rewritten and checked against real renders; no file copied.

## Instructions borrowed 2026-12-15 (repo · path · commit · license · read · changes)
Short quotes with a source tag, each followed by our own step. Numbers from the sources are examples, not fixed rules. Not yet checked by an eval (read only).
- anthropics/skills · `skills/frontend-design/SKILL.md`, `skills/canvas-design/SKILL.md` · commit `c82f95bc9d46711013adb11f692bcd915f559ce0` · Apache License 2.0 (`LICENSE.txt` in each skill folder) · read 2026-12-15 · modified: short quotes, rewritten as steps in `SKILL.md` steps 5–6, `polish.md`, `meaning-first.md`, `poster.md`, `banner.md`, `thumbnail.md`.
- Leonxlnx/taste-skill · `skills/taste-skill/SKILL.md`, `references/photos.md`, `references/sections.md` · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · MIT (copyright 2026 Leonxlnx) · read 2026-12-15 · modified: short quotes, rewritten for posters, banners, slides and `polish.md`; the web layout rules were left out.
- pbakaus/impeccable · `skill/reference/{bolder,quieter,visualize,critique,shape,new-work-world}.md` · commit `a5e851836e762f73cd00282c20e4311ac059303f` · Apache License 2.0 (`LICENSE`) · read 2026-12-15 · modified: short quotes, rewritten as steps in `SKILL.md`, `polish.md`, `meaning-first.md`, `presentation.md`, `slides.md`.

## Logo craft borrowed 2026-12-15 (after the owner said "logo aurio ยังไม่สวยเลย")
Used in `logo-craft.md`. Short quotes with a source tag; not yet checked by an eval (read only).
- kaankiziltug/logo-design-skill · `skills/logo-design/SKILL.md` (Phase 5 craft pass, red flags) · commit `9e92d677c1c4b971c13f492d62d81a3de7d27442` · MIT (copyright 2026 kaankiziltug) · 9,369 stars by `gh api repos/kaankiziltug/logo-design-skill` on 2026-12-15 (17:00 UTC) · read 2026-12-15 · modified: short quotes, merged with our own steps
- fatihaydost/brand-identity-skill · `skills/brand-identity/SKILL.md` (reflex test, first-letter favicon) · commit `4639362602153ddeed49b593dd7f286bfa9627c2` · MIT (copyright 2026 Fatih Aydost) · 582 stars by `gh api` on 2026-12-15 · read 2026-12-15 · modified: two short quotes
- Our reading notes on the four repositories of 0.56.0 (taste-skill uses the client's SVG or a supplied mark and has no logo method) were written 2026-12-15 during that change and are not shipped.
- Studio and brand pages opened 2026-12-15 by the research agents (quotes not re-opened by the writer): [Ohno, type to logotype](https://ohnotype.co/blog/type-to-logotype) · [Pentagram, Liberty](https://www.pentagram.com/work/liberty/story) · [Pentagram, Tiffany & Co.](https://www.pentagram.com/work/tiffany-co) · [Koto for Norton Museum, It's Nice That](https://www.itsnicethat.com/articles/koto-norton-museum-of-art-graphic-design-project-030626) · [Lippincott, Chow Tai Fook](https://www.lippincott.com/work/chow-tai-fook/)
- Measured on Aurio 2026-12-15: `scripts/optical_spacing.py` on Bodoni Moda opsz 28 wght 500 gave au -1.68 · ur -1.05 · rı -1.99 · ıo -0.62 px at 100 px, tight 0.92

## Logo and graphic rules borrowed 2026-12-16 (repo · path · commit · license · stars · read · changes)
Used in `logo-craft.md` sections 6 and 7, `slides.md` rules 17 to 20, `design-review/SKILL.md` and `icon-design/SKILL.md`. Short quotes with a source tag, then our own step. Numbers from the sources are example values, not fixed rules. Stars by `gh api repos/<owner>/<repo>` on 2026-12-16. Not yet checked by an eval (read only). Copyright lines and the MIT text are in `THIRD-PARTY-NOTICES.md`.
- pranavred/claude-code-logodesign-skill · `skills/logo-design/SKILL.md`, `references/logo-techniques.md`, `references/accessibility-and-pitfalls.md` · commit `d478c319393d05416b532e7022d61e538e21750e` · MIT (copyright 2026 pranavred) · 5 stars · modified: shortened, cliché table gets a gold and jewellery row, hex values left out.
- atypica-ai/logo-design-skill · `skills/logo-design/SKILL.md` (letter analysis, section 3) · commit `d0a24ba82431e1ad4e29fc3480c83fb8f0aa6ada` · MIT (license file says "Copyright (c) 2026" with no name) · 3 stars · modified: Latin-only table redone for Thai; the letter-to-metaphor table was left out.
- neonwatty/logo-designer-skill · `skills/logo-designer/SKILL.md` · commit `589b4120815b15e3a0cb80a44024d8baae1831e0` · MIT (copyright 2026 Jeremy Watt) · 231 stars · modified: favicon and group-id rule only.
- kangarooking/design-skills · `halloween-poster-design/references/quality-checklist.md` (and `SKILL.md`) · commit `d253d08061fc31b7b7412efd6da0434c62dae9ca` · MIT (copyright 2026 kangarooking) · 36 stars · modified: Chinese lines quoted as written, rules reworded for `design-review`.
- blisse-code/presentation-design-skill · `skill/SKILL.md` · commit `4e598ecfd221ff41e62027556e5fe34de8f8e1ff` · MIT (copyright 2026 Blisse Code) · 10 stars · modified: 4 rules only.
- lcspaiva87/claude-svg-animation-skill · `videoia-styles/references/format.md` · commit `66ac7ec9059c34f08ca44a4b41da3580a8fa44d7` · MIT (copyright 2026 Lucas Paiva) · 6 stars · modified: forbidden list kept, `<title>` allowed by our own rule.
- Read in the same pass and not copied: `Superfuture/design-review` (no license), `qianyushen/fonter-skill` and `JensHeitmann/jstack` (MIT, nothing from them used here).
- Gold and jewellery row of the cliché table: from the Aurio profile `docs/DESIGN.md` (the "ไม่เอา" line) and the Aurio rounds of 2026-12-14 to 12-16. Letter analysis examples (a of "aurio", Thai อ): Aurio trial 2026-12-16.

## Symbol marks (opened 2026-12-16 by a research agent for Aurio round 10)

Used by `logo.md` route 2, `logo-craft.md` section 8 and `first-look-score.md`. Short quotes only; the pages were opened by the agent and not opened again when the files were written.
- [Logo Design Love: Sagi Haviv interview](https://www.logodesignlove.com/sagi-haviv-interview) · [Tom Geismar interview](https://www.logodesignlove.com/tom-geismar-interview) · [CGH 60 years](https://www.logodesignlove.com/chermayeff-geismar-haviv-60-years) · [WWF](https://www.logodesignlove.com/world-wildlife-fund)
- [Pentagram: Mastercard story](https://www.pentagram.com/work/mastercard/story) · [Dezeen: Mastercard 2019](https://www.dezeen.com/2019/01/10/mastercard-rebrand-pentagram-design/) · [Dezeen: Airbnb look-alikes 2014](https://www.dezeen.com/2014/07/17/new-airbnb-logo-comparisons-automotive-anywhere-habitat-genitalia/)
- [Paul Rand: Logos, Flags, and Escutcheons (1991)](https://www.paulrand.design/writing/articles/1991-logos-flags-and-escutcheons.html) · [Michael Bierut: The Mysterious Power of Context](https://designobserver.com/the-mysterious-power-of-context/) · [99% Invisible: Chase](https://99percentinvisible.org/?p=23649)
- [David Airey: good logo](https://www.davidairey.com/good-logo) · [Logo Geek: optical corrections](https://logogeek.uk/?p=2617) · [Digiday: Twitter bird](https://digiday.com/media/twitters-original-logo-designer-explains-why-the-bluebird-worked-so-well-and-how-x-changes-everything) · [The Sneeze: FedEx arrow](https://thesneeze.com/the-man-behind-the-fedex-logo/) · [UCLA Health: drawing the Apple logo](https://www.uclahealth.org/news/release/85-college-students-tried-to-draw-the-apple-logo-from-memory-84-failed)
- [WIPO Global Brand Database](https://www.wipo.int/reference/en/branddb/) (the search page itself needs JavaScript and was not run)
- Thai row of the sector table in `logo-craft.md` section 6: brands' own sites and Wikipedia pages read as text on 2026-12-16; images not viewed. Overlap rules in section 8 item 6 come from the Aurio round 9 research of the same day (Brand New on Victoria's Secret and Duane Reade).

## Second pass over the repositories, 2026-12-16 (owner: "deep research แนวทางการออกแบบมาอีก ... repo ที่เคยหามาว่าตกหล่นอะไร")

Used in `logo-craft.md` section 7 item 5 and section 8 items 7 to 11, `logo.md` route 2 items 2, 6 and 9, `first-look-score.md` (anchor, describe-it checks, critic rules), `geometric-frame.md` (stroke weight sentence made consistent with `polish.md`) and `skills/icon-design` (checklist, `specs.md`). Short quotes with a source tag; numbers are example values. Stars by `gh api repos/<owner>/<repo>` on 2026-12-16. Not yet checked by an eval (read only).
- Repositories read before, read again in full: kaankiziltug/logo-design-skill `references/visual-techniques.md`, `references/svg-construction.md` (commit `9e92d677c1c4b971c13f492d62d81a3de7d27442`, MIT, 9,394 stars) · fatihaydost/brand-identity-skill `skills/brand-identity/references/logo.md` (`4639362602153ddeed49b593dd7f286bfa9627c2`, MIT, 584 stars) · pranavred/claude-code-logodesign-skill `references/logo-techniques.md` (`d478c319393d05416b532e7022d61e538e21750e`, MIT, 5 stars) · pbakaus/impeccable `skill/reference/critique.md`, `polish.md`, `craft-floor.md` (`637e3adaa1adc72a38bbb80c82e1f200f239ceec`, Apache-2.0, 126,972 stars).
- New repositories: allexp1/logo-craft-AI-skill `logo-craft/references/{geometry-and-optics,critique,perception,svg-craft,trends-2026}.md` (`719c449ccefaa3c0d58b014e00fe239d1593c149`, MIT, 1 star) · RianStudio/app_logo_design_skill `references/tells.md` (`557db88d8c7c5c1dd530159e217239d05a9364ab`, MIT, 2 stars) · amos-neon-nidus/fusion-logo-design-skill `references/concept-capacity.md` (`1a209f99c8510a20915e8fce9f3842efba423ff6`, MIT, 2 stars). Low star counts: used for craft rules a reviewer can check on the image, not for taste.
- Read and not used: atypica-ai and neonwatty (nothing new beyond the 2026-12-16 first pass) · Superfuture/design-review and nous-branding (no license, ideas only) · jpoindexter/brand-identity-skills (license unclear) · shadowtor/BrandDesign · bergside/awesome-design-skills (screen styles, not marks).
- Pages opened by the research agent on 2026-12-16: [Apple HIG, App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons) · [WWDC25 session 361](https://developer.apple.com/videos/play/wwdc2025/361) · [WWDC25 session 220](https://developer.apple.com/videos/play/wwdc2025/220) · [Google Play icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) · [Eye Magazine, Flexible geometry (Studio Dumbar)](https://www.eyemagazine.com/feature/article/flexible-geometry). Not found: written refinement steps from Pentagram, Collins, Wolff Olins or Koto, and thickness or gap ratios from Wheeler or Airey.
- Aurio round 10 refinement (2026-12-16) behind the examples: a kept critic and a fresh critic ranked the tone-only and the gap versions in opposite order; the owner's 7/10 version stayed.

## References opened in the test, by type
- Logo: dribbble.com/shots/9190631 (PayMe, 906 likes · 138,280 views) · dribbble.com/shots/21652445 (Unipay, 301 · 73,889) · raggededge.com/work/wise · figma.com/blog/gusto · flowaccount.com · peakaccount.com · logopond.com
- Poster: behance.net/gallery/218481539 (1,553 appreciations · 23,128 views) · behance.net/gallery/221881411 (475 · 13,641) · behance.net/gallery/255930189 (601 · 5,528) · behance.net/gallery/221014645 (2,439 · 37,854) · behance.net/gallery/251556319 (725 · 5,875) · dribbble.com/shots/19477765 (48 likes · 26k views) · summit.techsauce.co
- Banner: Meta Ad Library search "เมล็ดกาแฟคั่ว" TH · nanacoffeeroasters.com · doichaangcoffee.co.th · onyxcoffeelab.com · dribbble.com/search/coffee-banner (top shots 1.5k–2.7k views)
- Document cover: 100archive.com/projects/rotunda-hospital-annual-report-2024 · dribbble.com/shots/18708152 (56 likes · 16k views) · dribbble.com/shots/19923846 (26 · 6.9k) · dribbble.com/shots/18538084 · Bumrungrad CG 2025 PDF · BDMS TCFD 2024 PDF · HA Thailand annual report 2567 (as the look to avoid)
- Slides: behance.net/gallery/243641201 (115 appreciations · 4,011 views) · behance.net/gallery/241060513 (236 · 4,240) · dribbble.com/shots/27061196 · dribbble.com/shots/24043910 (4.1k views) · dribbble.com/shots/26142164 · flashexpress.co.th · slidesgo.com/theme/logistic-transport-company-profile

## Site access on 2026-11-19
- Blocked to scripts: Behance (after ~5 pages, 403), Pinterest, GraphicRiver, Canva, Freepik (security filter), Venngage
- Dribbble hides counts on shot pages when not logged in for some shots; counts on the search page still show

## Menu and price tag (viewed 2026-12-02)
- Official: [OCPB, รู้หรือไม่ เกี่ยวกับ service charge](https://www.ocpb.go.th/news_view.php?nid=6954) (page dated 2559; duty to show service charge, fine up to 10,000 baht) · [Phetchaburi Commerce Office](https://phetchaburi.moc.go.th/th/content/category/detail/id/161/iid/122926) (notice 68/2568 dated 1 July 2568, มาตรา 28 and 40) · [Ranong Commerce Office](https://ranong.moc.go.th/th/content/category/detail/id/3536/iid/129065) · [Nakhon Pathom Commerce Office](https://nakhonpathom.moc.go.th/th/content/category/detail/id/161/iid/152645)
- News on notice 68 clauses (Arabic numerals, Thai item names, extra charges beside the price, fine up to 10,000 baht): [Posttoday 2568-08-19](https://www.posttoday.com/smart-sme/728941) · [Nation Thailand 2025-08-19](https://www.nationthailand.com/business/economy/40054202)
- Full text of notice 68 not found on ratchakitcha.soc.go.th or dit.go.th on 2026-12-02
- Sign letter height vs distance: [USSC on-premise sign standards 2018](https://usscfoundation.org/wp-content/uploads/2018/03/USSC-Guideline-Standards-for-On-Premise-Signs-2018.pdf) · [FHWA legibility study](https://www.fhwa.dot.gov/publications/research/safety/15027/004.cfm) (30 ft per inch as the road-sign index)


## reference: studio-logo-and-svg-craft.md

# Studio logo, SVG construction & visual render gate · design-by-type

Open before drawing any logo, monogram, or brand graphic in code so the mark looks studio-built rather than raw AI-drawn SVG.

## 1 · Why code-drawn AI logos fail (and the fix)
1. **Freehand Bezier coordinates in raw `<path d="...">` produce lumpy curves and broken symmetry.**
   - **Fix:** construct shapes programmatically with exact geometric primitives and boolean operations (`union`, `difference`, `intersection`) using **Shapely** (`https://shapely.readthedocs.io/`, checked 2026-12-21), **Inkscape CLI** (`inkscape --actions=...`), or exact mathematical arcs on a single grid unit.
2. **Stock text left as `<text>` or typed at wrong optical size looks generic.**
   - **Fix:** instantiate variable fonts at the target optical size (`opsz`) and convert glyphs to real outlined paths using **fontTools** (`https://fonttools.readthedocs.io/`, checked 2026-12-21), then optically kern pairs with `scripts/optical_spacing.py`.
3. **Judging an SVG by reading XML instead of viewing rendered pixels hides clipping, colliding Thai tone marks, and tiny gaps that vanish at 16–32 px.**
   - **Fix (mandatory render loop):** render every candidate to PNG and run `scripts/small_size_sheet.py` at **16 px · 32 px · 64 px · 256 px** on **white, dark, and brand-colour backgrounds**, plus **grayscale** (verifies lightness separation per WCAG 2.2 SC 1.4.11 `3:1` for graphics / SC 1.4.3 `4.5:1` for text; `https://www.w3.org/TR/WCAG22/`, checked 2026-12-21) and a **10 px blur** (verifies silhouette clarity).
4. **Fake depth (glossy gradients, drop shadows, bevels, glows) inside a master logo looks like clip-art.**
   - **Fix:** deliver flat outlined vector fills with real cut-out holes (`fill-rule="evenodd"`) per Apple HIG App Icons (`https://developer.apple.com/design/human-interface-guidelines/app-icons`, checked 2026-12-21) and `references/logo-craft.md`; show foil/emboss/light only on realistic mockups (`references/app-store-and-mockups.md`).

## 2 · Iterative visual self-critique loop (minimum 2 passes)
1. **Pass 1 (Structure):** inspect grayscale 32 px and 16 px renders first. Fix unbalanced weights, disappearing gaps (< 6% of mark height at 16 px), or accidental UI-icon look-alikes (`logo-craft.md` section 8).
2. **Pass 2 (Craft):** zoom 800% on path joins, terminals, curve extrema, and optical kerning. Name 1 specific defect per round, fix in the generator script (never hand-hack exported SVG coordinates), re-render, and verify visually before delivery.


## reference: thinking-to-finished.md

# From thinking to finished goods · the stage map

One page for the whole road of a graphic piece (logo, banner, poster, cover, deck, web visual): what each stage takes in, how to think there, what it hands on, and the gate that says it is done. The owner asked for this on 2026-12-14 ("บอกขั้นตอนการคิดงาน จนไปขั้นออกแบบ ปรับแก้ไข จนได้ finished good").

The detail of most stages already lives in superuser `design-gate/parts/design-method/guide.md` (12 steps) and in this skill's steps; this file names the order and adds what those did not have: thinking wide before choosing, directions in words, a critique protocol, a scope trigger for revisions, digital export, the delivery folder and the after-launch check. Research behind it: Double Diamond, NN/g, IDEO, David Airey's process and studio pages, listed under Sources (viewed 2026-12-14).

What the models share: research the client's business, audience and competitors before drawing · turn findings into one clear question · generate wide, then narrow · rough before polished · test in real use · looping back is normal · finishing and rollout are part of the job, and the part most often neglected (NN/g, Design Thinking 101).

- **Contents:** [1. The 8 stages](#1-the-8-stages) · [2. Think wide](#2-think-wide-before-choosing) · [3. Directions in words](#3-directions-in-words-before-polish) · [4. Critique and revision](#4-critique-and-revision) · [5. Finish](#5-finish-what-finished-means-per-medium) · [6. Deliver](#6-deliver) · [7. After launch](#7-after-launch) · [Sources](#sources-viewed-2026-12-14--process-check-2026-12-15)

## 1. The 8 stages

Checked against 9 process sources on 2026-12-15 (Design Council Double Diamond and Framework for Innovation · IDEO U · Stanford d.school · NN/g design thinking, critiques and usability testing · David Airey and Alina Wheeler's identity process via Airey · Chermayeff & Geismar & Haviv via Logo Design Love). most of them start with research on the business, the audience and the competitors (7 of 9 pages, counting David Airey's two pages apart and the IDEO page by its stage names), and most test with real people before the final round; the rows below now do both (owner 2026-12-15: "ลองไปหาขั้นตอนในการคิด วางแผน สร้าง และปรับปรุง การทำ graphci design เป็นpattern กลาง").

| # | Stage | Takes in | Hands on | Gate: done when | Detail |
|---|---|---|---|---|---|
| 1 | Research and understand | the request, brand files, who sees it and where, and a live search of the client's own industry | a research summary (what the business does and for whom · 3–5 real competitors in the same industry, each with the link opened and the date · what the category's marks share, so the work can step away from it · objects of the trade no competitor uses), then the 7-field brief, feelings with their meaning written out, one reframing question, a list of directions that would be wrong | the summary names 3 or more real competitors opened this round, the tell-it-back test passes and no vague word ("modern", "premium") is left undefined · the summary and a one-line strategy open the first board, before any direction is drawn: in an owner or agent job as a notice the work does not wait on; in a client job the work also goes on, with `(รอยืนยัน · ผู้ใช้: ลูกค้าตกลงกลยุทธ์)` in the report until the client agrees in words (the first of 2 agreement rounds, Wheeler's process via David Airey; the second is on the directions in stage 3) | `design-method` steps 1–5 · `meaning-first.md` · `content-to-theme.md` 1b |
| 2 | Think wide | the brief | many rough ideas from at least 2 techniques, then a short list | the short list was picked by a stated method, and each idea ties to one brief word | section 2 |
| 3 | Concept | the short list, live references | 3 directions, each in words plus one rough sketch, spread from safe to bold | at least half of the references are real businesses in the client's industry, counted by the lead (`ref-criteria.md` rule 4); each direction answers the brief in one sentence and none is on the "would be wrong" list; a client job has the client's agreement in words (agreement round 2) | section 3 · `design-method` steps 6–7 · `blend.md` |
| 4 | Develop | the agreed directions | plain master → polish → real-use mock-ups | the type file's checklist and the edges-of-use test pass; it works in real use, not only on a blank canvas | `design-method` steps 8 and 10 · `polish.md` · step 6 of this skill |
| 5 | Critique, test and revise | the render, the goals, the reviewers, people from the audience when they can be reached | a change list tied to goals, test notes, a version note | no open comment that a goal supports; the send rule in `first-look-score.md` is met, or the round limit is reached and the score is reported honestly; the report says whether real people saw it | section 4 · `feedback-to-change.md` |
| 6 | Finish | the approved design | files per medium that pass preflight | the printer or platform spec was asked for and met; a print piece has a proof | section 5 · `print-ready-files` |
| 7 | Deliver | the finished files | one tidy folder, usage guide, licences, source files | the receiver can find and use every file without asking | section 6 · `brand-kit` `file-organize.md` · `client-job-terms.md` section 3 |
| 8 | After launch | the live piece | an issues list with dates, a line in the choice log | the piece was seen live at real size, and what it achieved is recorded when the owner can tell | section 7 |

Loop back when a gate fails: a weak concept goes back to stage 2, not to more polish in stage 4.

## 2. Think wide before choosing

- **Reframe first.** Write one question the piece must answer: "How might we make <audience> feel <feeling> and do <action> through <piece>?" (IDEO, Design Council Define). Every idea is judged against it.
- **Use at least 2 idea sources**, because one source gives one kind of answer:
  - the idea map in `meaning-first.md` (objects, the result, the action, the name, local culture);
  - a word list of nouns from the work and of the feelings, then mind-mapped (IxDF lists mind maps, brainwriting, SCAMPER, analogies);
  - forced pairs: each object × each style from `meaning-first.md` section 4;
  - an analogy: "if the brand were a vehicle, a typeface, a piece of furniture, what would it be?" (`design-method` brainstorm topic 6).
- **Quantity before quality, rough before polished.** Greyscale silhouettes or quick SVG thumbnails, no colour, no effects: rough form keeps attention on shape and idea. How many is a judgement; as example values, a university logo course asks for 20 sketches per word combination (BYU-Idaho ART 235), and a practitioner guide refines at most 3 (Vistaprint, "Logo sketching").
- **Narrow by a stated method,** not by the first idea you like: pick 1–2 from each of the four categories (the rational choice · the one most likely to delight · the darling · the long shot), or give each voter 3–4 dots (IxDF, Ideate stage). In agent work the 3-agent vote does this.

## 3. Directions in words before polish

- Write each direction as a short concept statement (idea · why it answers the brief), its `ความหมาย · ตัวสื่อ · สไตล์ · สี · ฟอนต์` line, and one rough sketch. David Airey explains 3–4 directions in words, often with a sketch or two, before showing 1–2 refined ones (davidairey.com/process).
- **Spread the risk across the 3:** one safe, one adventurous, one bolder than feels comfortable (Michael Johnson, relayed on David Airey's archive). This sits on top of the rule that directions differ in structure, not colour.
- Check each against the "would be wrong" list from stage 1. The first concept should not feel like a guess or a surprise reveal (Smashing Magazine, "From Kickoff To First Concept", 2026-07).
- **Client job:** get the client's agreement on the directions in words before polishing (round 2, after the strategy in stage 1); it saves redraw rounds. **Owner or agent job:** the lead checks the statements, then builds per this skill's step 6 and presents the board per step 7, as the owner picks by eye.

## 4. Critique and revision

- **Set the frame before anyone comments:** what the piece must do, for whom, and which parts are open for comment (NN/g, "Design Critiques"). Without agreed goals, feedback turns into taste.
- **Tie comments to a goal.** The facilitator relates opinionated or directive comments to the goals of the design (NN/g). Turn "I don't like it" into a goal question ("does this help a shopper find the price in one glance?"), and keep taste apart from objective issues (A List Apart, "Design Criticism and the Creative Process").
- **Read vague words for the reason behind them.** "Make the logo bigger" may mean worry about recognition; ask why, show 2–3 visual references so both sides picture the same thing (IxDF, "How to get meaningful design feedback"), then use the words-to-fixes table in `design-method` step 12 and `feedback-to-change.md`.
- **One round = one consolidated list of changes from one person,** with the count set in the quote (`brand-kit` `client-job-terms.md` section 1). A change that is really new work goes back to a new quote; as an example value, the AIGA sample agreement treats a change worth 15% or more of the production time as new scope (quoted in A List Apart, "Designing Contracts for the XXI Century"; the AIGA page itself refused automated reading).
- **Stop when** every remaining comment is met or answered against a goal and the send rule in `first-look-score.md` holds. The house limit of 2–3 fix rounds (`design-method` step 10) is a house rule, not an industry norm: at the limit, send with the honest score and what is still short.
- **Name who critiques and what is open, every round**, in the version note: the reviewers (fresh agents, the owner, people from the audience) and the parts open for comment, so later rounds do not reopen what was settled (NN/g, "Design Critiques").
- **Test with people from the audience when they can be reached.** Show the piece in its real use and ask what it is for and what they remember, not which one they like; a few people find most problems (NN/g, "Usability Testing 101", uses 5 as its example value). Agents cannot reach real people, so the blind guess-the-job critics in `first-look-score.md` stand in, and the report says `ยังไม่ได้ทดสอบกับคนจริง` until the owner shows it to real shop staff or customers. Sagi Haviv argues the other side: identity work should not be decided by focus groups, so a test informs the choice and does not vote on taste (Logo Design Love interview, 2010).
- Keep a version note per round, freeze what the owner praised (`feedback-to-change.md`).

## 5. Finish: what "finished" means per medium

| Medium | Finished means | Detail |
|---|---|---|
| Print (poster, flyer, cover, label, packaging) | the shop's spec asked first; bleed and safe zone per its template (3 mm is common); CMYK unless the shop says otherwise; small text and thin lines in 100% black only; images 300 ppi at final size; fonts embedded or outlined; PDF/X-1a by default, PDF/X-4 when the shop accepts it and transparency must stay live; the printing condition (output intent) named; a proof seen | `print-ready-files` · `design-principles` `print-and-rights.md` |
| Logo and identity | SVG with a `viewBox` and outlined text (an SVG shown through `<img>` may not load its fonts, MDN); PNG at the sizes the family needs; colour, one-colour and reversed; favicon and app-icon set from the platform's current page | `logo.md` family · `icon-design` |
| Web visuals and banners | sRGB (W3C: untagged web images are read as sRGB); format by content: SVG for vector, WebP or AVIF with a JPEG or PNG fallback for photos, PNG for fine lossless detail, video instead of GIF for motion (web.dev); 2x assets for dense screens; real text stays live text, not baked into the image | `banner-build.md` · `software-development:ui-craft` |
| Slides and documents | editable source plus PDF; fonts embedded; checked on a projector or printed page and on a phone | `slides.md` · `document-cover.md` |
| Video and motion | master plus platform cuts, subtitles, loudness per `video-editing` | `video-editing` |

Example values for a favicon set, one expert's 2021 recommendation (Evil Martians, "How to favicon in 2021"): `favicon.ico` 32×32, `icon.svg`, `apple-touch-icon.png` 180×180, manifest icons 192 and 512, and a 512 maskable icon whose content stays inside a central safe circle. Confirm sizes on the platform's own page before shipping.

## 6. Deliver

- **One folder with a deliberate tree,** final names that do not say `final` or `new`, earlier versions moved to an archive folder, links to prototypes and notes on anything unfinished (Atomic Object, "How to Bundle and Deliver Design Assets"). The house naming and version pattern is `brand-kit` `file-organize.md`; where sources differ on version numbers in names, the house pattern wins.
- **Usage guide and licences:** clear space, minimum size, colours, backgrounds, don'ts, and the licence of every font, photo and sound (`design-method` step 11).
- **Walk the receiver through the folder** (a short call or a 1-page map of the tree) so they can find each file without asking.
- **Client job:** the handover pack and payment order in `client-job-terms.md` section 3.

## 7. After launch

- See the piece live: the real sign, the real feed, the printed copy, at the real size and distance.
- Keep a short issues list with dates and who fixes each item; for a brand rollout, also a list of where every asset lives and who owns it (Branded Agency, "Rebrand Rollout Plan", a vendor plan whose day counts are example values only).
- When the owner can tell what the piece achieved (enquiries, clicks, customers' words), compare with the number before launch if there was one, and add one line to the choice log (`design-method` step 11), so the next brief starts from what worked.

## Sources (viewed 2026-12-14 · process check 2026-12-15)

- Design Council, The Double Diamond: https://www.designcouncil.org.uk/our-resources/the-double-diamond/
- Stanford d.school, Design Thinking Bootleg: https://dschool.stanford.edu/resources/design-thinking-bootleg
- Nielsen Norman Group, Usability Testing 101: https://www.nngroup.com/articles/usability-testing-101/
- Logo Design Love, Brand identity process (Alina Wheeler's stages): https://www.logodesignlove.com/brand-identity-process
- Logo Design Love, Sagi Haviv interview (Chermayeff & Geismar & Haviv): https://www.logodesignlove.com/sagi-haviv-interview
- Design Council, Framework for Innovation (Double Diamond): https://www.designcouncil.org.uk/our-resources/framework-for-innovation/
- Nielsen Norman Group, Design Thinking 101: https://www.nngroup.com/articles/design-thinking/
- Nielsen Norman Group, Design Critiques: https://www.nngroup.com/articles/design-critiques/
- IDEO U, What is design thinking: https://www.ideou.com/blogs/inspiration/what-is-design-thinking
- Interaction Design Foundation, Ideate stage: https://ixdf.org/literature/article/stage-3-in-the-design-thinking-process-ideate
- Interaction Design Foundation, How to get meaningful design feedback from your clients: https://ixdf.org/literature/article/how-to-get-meaningful-design-feedback-from-your-clients
- David Airey, Process: https://www.davidairey.com/process
- David Airey archive, The ideal design process? (Michael Johnson): https://archive.davidairey.com/branding/the-ideal-design-process/
- Smashing Magazine, From Kickoff To First Concept (2026-07): https://smashingmagazine.com/2026/07/how-turn-brand-strategy-into-visual-direction/
- A List Apart, Design Criticism and the Creative Process: https://alistapart.com/article/design-criticism-creative-process/
- A List Apart, Designing Contracts for the XXI Century: https://alistapart.com/article/designing-contracts-for-the-xxi-century/
- Vistaprint, Logo sketching: https://www.vistaprint.com/hub/logo-sketching
- BYU-Idaho ART 235, lesson 4 (course assignment): https://courses.byui.edu/ART235/art235-L04.html
- Carleton University Print Shop, Best Practices for Print Files: https://carleton.ca/theprintshop/best-practices-for-print-files/
- Vistaprint, Prepress checklist: https://www.vistaprint.com/hub/prepress-checklist/
- Wikipedia, PDF/X: https://en.wikipedia.org/wiki/PDF/X
- MDN, SVG: https://developer.mozilla.org/en-US/docs/Web/SVG
- web.dev, Choose the right image format: https://web.dev/articles/choose-the-right-image-format
- W3C, A Standard Default Color Space for the Internet (sRGB): https://www.w3.org/Graphics/Color/sRGB.html
- Evil Martians, How to favicon in 2021: https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs
- Atomic Object, How to Bundle and Deliver Design Assets Properly: https://spin.atomicobject.com/deliver-design-assets/
- Branded Agency, Rebrand Rollout Plan (vendor blog): https://www.brandedagency.com/blog/rebrand-rollout-plan


## reference: thumbnail.md


# design-by-type — YouTube video thumbnails that stay readable on a phone screen

> **Pre-work gate (`ด่านก่อนลงมือ`, every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 truly different directions → check `design-gate/no-ai-look` before sending. Follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colours and fonts; the search is for this piece's layout). Close the work with the line `ด่านก่อนลงมือ:`.

> **One rule:** a thumbnail must be understood at stamp size. Shrink the image to 168 px wide (about the size in the recommended list on mobile; our own value, not yet measured on every app version). If you can still read the words and tell what the video is about, it can be sent.

## Use when
- Making a new YouTube thumbnail, or fixing one people do not click
- Thai text on the thumbnail is too small, sinks into the background, or has colliding tone marks
- Testing several thumbnails to see which is better

Not for: TikTok · Reels · post covers · channel banners → `campaign-set` (sizes for every platform: its `platform-sizes.md`, YouTube section) · video script or first-5-second hook → `video-script` · AI-made people or scenes → `image-generation` · a series that must look like a set → `brand-kit` · look check before sending → `design-review`. The owner is agent `social-creator`.

## Steps
> **When the owner only asks a question** (no build yet), still state the base spec in the answer, as the first line of the part on the design: `ปกเป็นภาพแนวนอน 16:9 · ตัวหนังสือไม่เกิน 4 คำ · ต้องอ่านออกเมื่อย่อเหลือกว้าง 168 px`. Write the ratio as `16:9`; "แนวนอน" alone does not tell the shape.

1. **Pick the one thing the thumbnail must say.** Thumbnail and title tell the story together without repeating words: the title gives detail, the thumbnail gives the feeling or the result. If there is no direction yet, search references live first per `design-gate/design-references` (type `social`), then pull colours from the chosen work; the stored palette library is for when live search is not possible.
2. **Set up a 16:9 page** at the working size from YouTube Help (look up live; see the reference), export JPG or PNG. The source may be larger, up to the maximum that page gives.
3. **Text of at most 3–4 words**, bold, at least about 1/6 of the image height (our own value). For Thai, leave space above and below the line for tone marks and vowels (line spacing at least 1.3 times the font size; our own value). Use a Thai font that really has Bold or Black, not fake-bold. Make the words part of the picture: "use the type treatment itself as an active part of the design, not a neutral delivery vehicle for the content." (anthropics/skills frontend-design). For example, scale the key word to the biggest shape, let it overlap the subject, or tilt it a few degrees, while the 168 px test in step 7 still passes. This works for the lettering of a thumbnail only; the weight stays bold (the thin-type default of `poster.md` rule 16 does not apply here).
4. **Contrast:** text and background differ by at least 4.5:1 (WCAG 2.2 normal text, same as `brand-kit`). Busy background: add a text outline, shadow, or a solid box behind the text.
5. **Leave the bottom-right corner empty** (the video length badge covers it). Keep text and faces left or middle.
6. **Vertical video:** YouTube makes a 4:5 thumbnail from the 16:9 one on home and subscriptions pages, so put the important part in the middle.
7. **Shrink to 168 px wide** and ask: can you read the text, can you tell what it is about. If not, cut words, enlarge letters, or remove elements.
8. **Filter before upload (compare in pairs, do not score).** Shrink the 2–3 thumbnails to 168 px wide and have 3–5 people choose pair by pair which they would rather click, swapping left and right in every pair. Put the result in the format of [`thumbnail-pairwise.example.json`](thumbnail-pairwise.example.json) and run `node <decision-scoring>/scripts/decide.mjs pairwise file.json` (`<decision-scoring>` is the folder of skill `superuser:decision-desk`). If the result is close (the script says below 60%), send both into Test & compare and let YouTube decide. Drop a thumbnail that loses clearly.
9. **Test & compare** when the channel has it enabled: make 2–3 truly different versions of 1 topic (a face vs a product image · with text vs no text), not just different colours. YouTube decides by **watch time share**, not click rate, so a thumbnail that lures clicks but makes people leave loses. Never promise the user "clicks will go up". Look up live the limits (versions, test length, who can use it): open the YouTube Help page itself with `WebFetch` (link in `sources-thumbnail.md`); blog posts found by search do not count. If the page will not open, mark every such value (รอยืนยัน) and say you did not open it.

## Check before done
- 16:9 · size and file within the ceilings looked up live from YouTube Help (mobile and computer upload)
- Text ≤ 4 words, contrast ≥ 4.5:1 · Thai tone marks do not hit the edge or another line
- Bottom-right corner empty · vertical video has the important part in the middle
- Shrunk to 168 px wide and still readable
- Matches the real content of the video and does not trick people into clicking · image, fonts and faces are licensed
- Passes `design-gate/no-ai-look` item 3

## References
- [`youtube-requirements.md`](youtube-requirements.md) — open for YouTube's size, file and account rules, Test & compare details, or the worked example
- [`thumbnail-pairwise.example.json`](thumbnail-pairwise.example.json) — input format for step 8
- [`sources-thumbnail.md`](sources-thumbnail.md) — open when re-checking sources


## reference: tools-and-c2pa.md

# Tool choice (free first) and Content Credentials (C2PA)

Use when picking a tool for a design job, or when a finished image or video must carry, keep or prove its Content Credentials (C2PA, Coalition for Content Provenance and Authenticity). Tool prices and plans change: open the tool's page again before telling the owner a price. Checked 2026-12-10.

## 1. Pick the tool: free first, paid only for a named gap
Rule: start in the free column. Move to paid only when the job needs a feature the free tool lacks (write which one), or the client's files arrive in that format.

| Job | Free first | When paid is worth it |
|---|---|---|
| Vector: logo, icon, illustration | Affinity (free for individuals; vector, pixel and layout in one app) · Inkscape (open source, page not opened this round) | Client sends `.ai` files with live effects → Illustrator |
| Raster: photo edit, retouch, mockup | Affinity · GIMP (free software, GNU GPL) · Krita (painting; GNU GPL) | Generative fill inside the editor or client `.psd` with smart objects → Photoshop |
| Layout: brochure, menu, multi-page PDF | Affinity | Print shop asks for InDesign packages → InDesign |
| Social posts, quick templates | Canva free plan (plan limits change; check the plan page) | Brand kit, resize, team seats → Canva paid |
| UI, slides, collaborative boards | Figma free plan (check current limits) | More editors or projects than the free plan allows |
| Video edit, colour, subtitles | DaVinci Resolve free (8-bit, up to Ultra HD 3840 x 2160 at 60 fps) · ffmpeg (see `video-editing`) | 10-bit, above 4K, or its AI noise reduction → DaVinci Resolve Studio |
| Batch convert, resize, metadata | ImageMagick · ExifTool · Pillow scripts | Rarely needed |
| Add or read Content Credentials | `c2patool` (open source, section 2) | A signing certificate from a trusted issuer for production (section 2.3) |

Affinity's AI tools need a Canva premium plan; the app itself does not. For AI image tools, use `image-generation`; for platform AI labels, `campaign-set` `references/ai-disclosure.md`.

## 2. Content Credentials: add and verify
### 2.1 Why and when
- Platforms (TikTok, YouTube, Meta) read C2PA to add AI labels, and if the work is shown in the EU it is one practical way to keep AI marking intact (`brand-kit` `references/rights-and-trademark.md` section 2b).
- Some AI tools already write a manifest (check with 2.2). Your job is first **not to lose it**, then to add your own where the owner wants proof of origin.

### 2.2 Verify (do this after every export)
- Web, no install: C2PA Verify https://verify.contentauthenticity.org/ (uses the frozen interim trust list) · Adobe Content Authenticity Inspect https://inspect.cr/ (uses the official C2PA trust list).
- Command line:
```bash
c2patool final.jpg            # manifest summary as JSON · no manifest = no Content Credentials
c2patool final.jpg --info     # short info
c2patool final.jpg --tree     # ingredient tree (source files)
```
- Re-encoding, screenshots, some resize and "save for web" paths can drop the manifest. If the check after export shows none, export again by a path that keeps metadata, or add the manifest last (2.3).

### 2.3 Add a manifest with c2patool
1. Install: macOS `brew install c2patool`; Windows or Linux, the archive from https://github.com/contentauth/c2patool/releases on your `PATH`. Check with `c2patool -V`.
2. Write a manifest definition `manifest.json` with a `c2pa.actions.v2` assertion. Set `digitalSourceType` from the IPTC list to match the truth:
   | The image is... | IPTC code |
   |---|---|
   | Fully generated by AI | `trainedAlgorithmicMedia` (Created using Generative AI) |
   | A real image edited with generative AI | `compositeWithTrainedAlgorithmicMedia` (Edited using Generative AI) |
   | A composite that includes AI elements | `compositeSynthetic` |
   | Made by a person with digital tools, no AI | `digitalArt` |
   Full URI form: `http://cv.iptc.org/newscodes/digitalsourcetype/<code>`.
3. Sign into a new file (the output type must match the input; same name as input overwrites it):
```bash
c2patool export.jpg -m manifest.json -o export-signed.jpg
c2patool export.jpg -m manifest.json -p ./ingredient -o export-signed.jpg   # with a source file (ingredient) made by --ingredient
```
4. Signing: without a key and certificate, c2patool uses a built-in **test** certificate and warns; validators will not trust it. For real delivery, use a certificate and key from a trusted issuer through a subprocess or remote signer; keys in a manifest or settings file are for testing only. Never commit keys to git.
5. Verify the signed file (2.2) and keep the manifest JSON with the export checklist.

### 2.4 Rules
- Never mark human work as AI, or AI work as human: pick the IPTC code that is true.
- Do not strip an AI tool's manifest to avoid a platform label.
- A test-certificate signature is not proof for a client; say so in the handover if no real certificate is used.

## Sources (checked 2026-12-10)
- c2patool README, `docs/usage.md`, `docs/manifest.md`, `docs/signing.md`: https://github.com/contentauth/c2patool (read through the GitHub API; the repo was pushed 2026-12-09)
- IPTC Digital Source Type vocabulary: https://cv.iptc.org/newscodes/digitalsourcetype/ (JSON form)
- Affinity: https://www.affinity.studio/ · Krita: https://krita.org/en/ · GIMP: https://www.gimp.org/about/ · DaVinci Resolve: https://www.blackmagicdesign.com/products/davinciresolve (Studio USD 295 on that page)
- Inkscape, Canva and Figma plan pages not opened this round (รอยืนยัน · ภายนอก: current free-plan limits)
- Whether Adobe apps (Photoshop, Firefly) attach Content Credentials on export: helpx.adobe.com returned 403 (รอยืนยัน · ภายนอก: Adobe Help "Content Credentials")


## reference: uipro-banner-sizes-and-styles.md

# Banner Sizes & Art Direction Styles Reference

## Contents
- [Complete Banner Sizes](#complete-banner-sizes) (Social Media · Web / Display Ads · Website · Print)
- [22 Art Direction Styles](#22-art-direction-styles)
- [Design Principles](#design-principles) (hierarchy · safe zones · CTA · typography · text-to-image · print)
- [Pinterest Research Queries](#pinterest-research-queries)

## Complete Banner Sizes

### Social Media
| Platform | Type | Size (px) | Aspect Ratio |
|----------|------|-----------|--------------|
| Facebook | Cover (desktop) | 820 × 312 | ~2.6:1 |
| Facebook | Cover (mobile) | 640 × 360 | ~16:9 |
| Facebook | Event cover | 1920 × 1080 | 16:9 |
| Twitter/X | Header | 1500 × 500 | 3:1 |
| Twitter/X | Ad banner | 800 × 418 | ~2:1 |
| LinkedIn | Company cover | 1128 × 191 | ~6:1 |
| LinkedIn | Personal banner | 1584 × 396 | 4:1 |
| YouTube | Channel art | 2560 × 1440 | 16:9 |
| YouTube | Safe area | 1546 × 423 | ~3.7:1 |
| Instagram | Stories | 1080 × 1920 | 9:16 |
| Instagram | Post | 1080 × 1080 | 1:1 |
| Pinterest | Pin | 1000 × 1500 | 2:3 |

### Web / Display Ads (Google Display Network)
| Name | Size (px) | Notes |
|------|-----------|-------|
| Medium Rectangle | 300 × 250 | Highest CTR |
| Leaderboard | 728 × 90 | Top of page |
| Wide Skyscraper | 160 × 600 | Sidebar |
| Half Page | 300 × 600 | Premium |
| Large Rectangle | 336 × 280 | High performer |
| Mobile Banner | 320 × 50 | Mobile default |
| Large Mobile | 320 × 100 | Mobile hero |
| Billboard | 970 × 250 | Desktop hero |

### Website
| Type | Size (px) |
|------|-----------|
| Full-width hero | 1920 × 600–1080 |
| Section banner | 1200 × 400 |
| Blog header | 1200 × 628 |
| Email header | 600 × 200 |

### Print
| Type | Size |
|------|------|
| Roll-up | 850mm × 2000mm |
| Step-and-repeat | 8ft × 8ft |
| Vinyl outdoor | 6ft × 3ft |
| Trade show | 33in × 78in |

## 22 Art Direction Styles

1. **Minimalist** — White space dominant, single focal element, 1-2 colors, clean sans-serif
2. **Bold Typography** — Type IS the design; oversized, expressive letterforms fill canvas
3. **Gradient / Color Wash** — Smooth transitions, mesh gradients, chromatic blends
4. **Photo-Based** — Full-bleed photography with text overlay; hero lifestyle imagery
5. **Illustrated / Hand-Drawn** — Custom illustrations, bespoke icons, artisan feel
6. **Geometric / Abstract** — Shapes, lines, grids as primary visual elements
7. **Retro / Vintage** — Distressed textures, muted palettes, serif type, halftone dots
8. **Glassmorphism** — Frosted glass panels, blur backdrop, subtle border glow
9. **3D / Sculptural** — Rendered objects, depth, shadows; product-centric
10. **Neon / Cyberpunk** — Dark backgrounds, glowing neon accents, high contrast
11. **Duotone** — Two-color photo treatment; bold brand color overlay on image
12. **Editorial / Magazine** — Grid-heavy layouts, pull quotes, journalistic composition
13. **Collage / Mixed Media** — Cut-paper textures, photo cutouts, layered elements
14. **Retro Futurism** — Space-age nostalgia, chrome, gradients, optimism
15. **Expressive / Anti-Design** — Chaotic layouts, mixed fonts, deliberate "wrong" composition
16. **Digi-Cute / Kawaii** — Rounded shapes, pastel gradients, pixel art, playful characters
17. **Tactile / Sensory** — Puffy/squishy textures, hyper-real materials, embossed feel
18. **Data / Infographic** — Stats front-and-center, charts, numbers as heroes
19. **Dark Mode / Moody** — Near-black backgrounds, rich jewel tones, high contrast
20. **Flat / Solid Color** — Single background color, clean icons, no gradients
21. **Nature / Organic** — Earthy tones, botanical motifs, sustainable brand feel
22. **Motion-Ready / Kinetic** — Designed for animation; layered elements, loopable

## Design Principles

### Visual Hierarchy (3-Zone Rule)
- **Top**: Logo or main value prop
- **Middle**: Supporting message + visuals
- **Bottom**: CTA (button/QR/URL)

### Safe Zones
- Critical content in central 70-80% of canvas
- Avoid text/CTA within 50-100px of edges
- YouTube: 1546 × 423px safe area inside 2560 × 1440
- Meta/Instagram: central 80% to avoid UI chrome

### CTA Rules
- One CTA per banner
- High contrast vs background
- Bottom-right placement (terminal area)
- Min 44px height for mobile tap targets
- Action verbs: "Get", "Start", "Download", "Claim"

### Typography
- Max 2 typefaces per banner
- Min 16px body, ≥32px headline (digital)
- Min 4.5:1 contrast ratio
- Max 7 words/line, 3 lines for ads

### Text-to-Image Ratio
- Ads: under 20% text (Meta penalizes)
- Social covers: 60/40 image-to-text
- Print: 70pt+ headlines for 3-5m viewing distance

### Print Specs
- 300 DPI minimum (150 DPI for large format)
- 3-5mm bleed all sides
- CMYK color mode
- 1pt per foot viewing distance rule

## Pinterest Research Queries

Use these search queries on Pinterest for art direction references:
- `[purpose] banner design [style]` (e.g., "social media banner minimalist")
- `[platform] cover design inspiration` (e.g., "youtube channel art design")
- `creative banner layout [industry]` (e.g., "creative banner layout tech startup")
- `[style] graphic design 2026` (e.g., "gradient graphic design 2026")
- `banner ad design [product type]` (e.g., "banner ad design saas")


## reference: youtube-requirements.md

# YouTube requirements, Test & compare, worked example

Open this when checking YouTube's size, file and account rules, setting up Test & compare, or following the worked example.

## YouTube requirements

| Topic | Value | Status |
|---|---|---|
| Size | Ratio 16:9 · Shorts thumbnail 9:16 · maximum size, minimum size and recommended working size: look them up live on the YouTube Help page | Look up live |
| File | Accepted file types, and the file size ceiling for uploading from mobile and from a computer: look them up live on the YouTube Help page | Look up live |
| Right to upload custom thumbnails | Account must be verified first · there is a daily upload limit | Official page |
| Test & compare: how many versions can be tested | Can test thumbnails, titles, or both · look up the maximum number of versions live on the Test & compare page | Look up live |
| Test & compare: who can use it | Channels with advanced features turned on · done in YouTube Studio on a computer · not usable with Shorts · videos made for kids · adult or 18+ videos · private videos · scheduled live streams · Premieres that have not ended | Official page + 1 source |
| Test & compare: how it decides | Uses **watch time share**, not click rate · no clear winner → shows the first version uploaded · the result shows as Winner or Preferred | Confirmed by 3 sources |
| Test & compare: how long it takes | Look up the test length live on the Test & compare page | Look up live |

The test result is decided by watch time, so a thumbnail that lures clicks but makes people leave quickly loses. Never promise the user "clicks will go up".

Open these two YouTube Help pages with `WebFetch` for the thumbnail size, file limit and Test & compare limits (number of variants, test length, who can use it), and name the page you read in the answer: [Add video thumbnails](https://support.google.com/youtube/answer/72431) · [Test & compare thumbnails and titles](https://support.google.com/youtube/answer/13861714) (dated notes in `sources-thumbnail.md`). A WebSearch snippet is not the page. If a page will not open, mark its values (รอยืนยัน).

**When the owner only asks a question** (how many versions, how it is judged, what to change), still give the base spec in the answer, as the first line of the part on the design: `ปกเป็นภาพแนวนอน 16:9 · ตัวหนังสือไม่เกิน 4 คำ · ต้องอ่านออกเมื่อย่อเหลือกว้าง 168 px` (from [`thumbnail.md`](thumbnail.md)).

## Worked example

Brief: a cooking channel, video "ต้มยำกุ้งน้ำข้น 15 นาที" (creamy tom yum goong in 15 minutes)

| Step | Do | Result |
|---|---|---|
| One thing | The thumbnail says "fast", the title says the dish | Text on the thumbnail "15 นาที", 2 words |
| Layout | Bowl of tom yum on the left, the cook's face top right, bottom-right corner empty | The length badge covers nothing |
| Shrink to 168 px | "15 นาที" is readable · the orange bowl is visible | ผ่าน (pass) |
| Test | Version A has a face · version B the bowl only | Set up Test & compare, then wait for the result for the length of time the YouTube Help page gives |

The pairwise example file `thumbnail-pairwise.example.json` in this folder is made-up data; it ran and passed on 2026-10-28.
