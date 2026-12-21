---
name: design-by-type
description: Use when a logo, poster, banner, thumbnail (ปก) or deck needs a design
---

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
