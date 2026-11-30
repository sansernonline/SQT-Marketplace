---
name: design-by-type
description: Use when a logo, poster, banner, deck or ปกคลิป needs design or rules
---

# design-by-type — sort the job by type, read the project, blend 2–3 popular references, let the owner pick

> **Pre-work gate (every time):** read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) · close the work with a `ด่านก่อนลงมือ:` line

> **One rule:** every direction is a blend of 2–3 real, popular works that fit this project, with a written recipe of what came from each. The owner asked for this flow on 2026-11-19: "แยกก่อนว่าเป็นงานประเภทไหน … หาตัวอย่างที่ดูสวยงาม เช็คดูว่ามียอด view เยอะ มา 2-3 งาน แล้ว รวมให้เป็นงานใหม่ให้กลมกลืนกัน".

This skill adds 3 things on top of `design-gate/design-references`: the type's own rules, a popularity check on references, and the blend recipe. The search, board and owner pick stay in `design-gate/design-references`; do not repeat them here.

> The general method for any medium is `superuser` `design-gate/parts/design-method/guide.md` (12 steps); this skill adds the type rules, popularity check and blend.

## Use when
- A logo · poster · banner or social ad · YouTube thumbnail · Word/PDF cover · slide deck is about to be designed, from scratch or as a redesign.
- The owner says the work looks stiff, generic or AI-made, and the job is one of those types.
- A question about one of those types' rules (YouTube thumbnail size, Test & compare, banner sizes), even with nothing to design yet.

Not for: screens and web pages → `software-development:ui-craft` · icons → `icon-design` · a whole brand kit → `brand-kit` (it calls this skill for the logo) · a quick one-off logo or poster inside a software project, no reference blend → [`parts/logo-and-poster/guide.md`](parts/logo-and-poster/guide.md).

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

2. **Read the project before searching.** For a logo, icon or key visual, first fill the feeling list and idea map in [`references/meaning-first.md`](references/meaning-first.md): 2–3 feelings the customer must get, one meaning per mark, objects from the work environment, one locked style per direction (owner 2026-11-27). Write 2 lines: what the project is (industry · audience · what the piece must make people do) and which 1–2 style families fit. Look the industry up first, it gives looks and cautions:
   ```bash
   python <software-development>/skills/design-system/scripts/design_search.py "<คำของโปรเจกต์>" --domain industry -n 1
   ```
   The project beats the owner's general taste: a coffee shop gets a coffee look even though the owner likes tech-modern. Keep the owner's taste in what transfers (depth, light, one strong focal element).

3. **Search references in that style family** per `design-gate/design-references` steps 1–3, using the type file's site list. Add the type and style words to every query (`logistics company profile deck`, not `deck`).

4. **Check popularity and fit** on each work page you open, and write it down. See [`references/blend.md`](references/blend.md) section 1 for which number each site shows. Keep 5–8 works that are both popular for their site and close to the project; popularity alone does not qualify a work that misfits the project.

5. **Blend 2–3 works per direction** with the recipe sheet in [`references/blend.md`](references/blend.md) section 2: one work gives the structure, one gives the signature device or hero treatment, one gives the colour and light mood. Change what makes it ours (hue shift, our content, our type). 3 directions must differ in structure, not only colour.

6. **Build at real size, polish, and look at it.** Lay out with `design-principles` part `design-fundamentals` first (content ladder, grid line, type scale, greyscale before colour) and run its `fundamentals_check.py` on each PNG. Apply the polish pass in [`references/polish.md`](references/polish.md) (depth, overlap, light, shape) before the first critic. For a logo or icon, also build the **flat design** version of every direction per [`references/flat-design.md`](references/flat-design.md) and show both styles side by side (owner 2026-11-27). Render each direction to PNG, open it, then run the type file's check list and the stiffness check in `design-gate/no-ai-look` (plugin `superuser`) `references/stiffness.md`. Fix and render again until it passes. Then have a fresh `design-critic` give the wow score in [`references/wow-score.md`](references/wow-score.md); send only at 7/10 or more with no 0, else fix the lowest criterion and score again (at most 2 rounds).

7. **Send the 3 directions for the owner to pick** (board page or artifact with the PNGs, the recipe line under each, and the reference links). The owner adjusts from there; record the pick and their words per `design-gate/design-references` "Remember the owner's taste".

## When nobody answers or tools are missing

- **Nobody answers** (an unattended run, or the owner asked for the designs, not a chat): do not stop at a list of questions. Put `(รอยืนยัน · ผู้ใช้: <what to give>)` on facts you do not have (date, time, channel, names, prices) and deliver the 3 directions in this answer.
- **No web search this session:** still give 3 directions. Under each, name the 2–3 references to open (site from the type file + the exact query) and mark them `(รอยืนยัน · agent: เปิดดูต้นแบบจริง)`. Never write a popularity number you did not see.
- **No Write or Bash this session:** do not hunt for them with `Agent` or `ToolSearch`, because a helper gets the same tools. Put the file content (HTML or SVG) in the answer as a code block and say it was not rendered or checked.

## Check before done
- The type file was opened and its check list passed on every PNG.
- Every direction lists 2–3 references with link, popularity number and date, and what came from each.
- The 2-line project read exists and the style fits the project, not only the owner's taste.
- Stiffness check passed; the `ด่านก่อนลงมือ:` line is complete.

## References
- [`references/meaning-first.md`](references/meaning-first.md) — open before searching for a logo, icon or key visual: feelings → idea map from the work environment → one style per direction → what to search
- [`references/flat-design.md`](references/flat-design.md) — open for every logo or icon, and any flat direction: the full-colour flat style built beside the depth one
- [`references/polish.md`](references/polish.md) — open while building: the depth, overlap, light and shape pass that makes round 1 look finished
- [`references/wow-score.md`](references/wow-score.md) — open before sending: the 5-criterion wow score and the send rule
- [`references/blend.md`](references/blend.md) — popularity numbers per site and the blend recipe sheet
- [`references/logo.md`](references/logo.md) · [`references/poster.md`](references/poster.md) · [`references/banner.md`](references/banner.md) · [`references/document-cover.md`](references/document-cover.md) · [`references/slides.md`](references/slides.md) — rules, sites and checks per type
- [`references/sources.md`](references/sources.md) — sources and check dates

## Parts

- **Logo and poster kit** ([`parts/logo-and-poster/guide.md`](parts/logo-and-poster/guide.md)): write the direction into a file before the first pixel · logo preview sheet · print sizes · Thai text in graphics.

Hard rules of the two absorbed jobs (full steps in each file; the type file above still gives the beauty rules):
- **Banner build** ([`references/banner-build.md`](references/banner-build.md)): deliver 3 banner directions as real-size PNGs laid side by side, each with a real reference opened this round · sizes come from the platform's official page, not the copied file · run `scripts/render_banner.py` on every direction (size matches, Thai font loaded) · no other brand's logo without permission · print work is 300 dpi, 3–5 mm bleed, CMYK.
- **YouTube thumbnail** ([`references/thumbnail.md`](references/thumbnail.md)): it must be understood at 168 px wide · 16:9, text of 4 words or fewer, contrast 4.5:1 or more · bottom-right corner empty · size and file ceilings looked up live from YouTube Help · it must match the video and not trick people into clicking.

| When | Open |
|---|---|
| Making a banner, event cover or web hero at real size | [references/banner-build.md](references/banner-build.md) |
| Banner sizes, 22 art directions, example queries (MIT copy) | [references/uipro-banner-sizes-and-styles.md](references/uipro-banner-sizes-and-styles.md) · [references/sources-banner.md](references/sources-banner.md) |
| Rendering a banner HTML to PNG and comparing with a reference | `scripts/render_banner.py` |
| Making a YouTube thumbnail | [references/thumbnail.md](references/thumbnail.md) |
| YouTube size, file and account rules, Test & compare | [references/youtube-requirements.md](references/youtube-requirements.md) · [references/sources-thumbnail.md](references/sources-thumbnail.md) |
| Pairwise input for choosing between thumbnails | [references/thumbnail-pairwise.example.json](references/thumbnail-pairwise.example.json) |
