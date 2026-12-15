# skill: campaign-set

Use when a campaign needs sizes and safe zones for each platform

# Campaign Set

> **ด่านก่อนลงมือ** (pre-work gate, every time): read the owner theme → search live references → 3 directions that really differ → check `design-gate/no-ai-look` before sending. Follow the "ด่านก่อนลงมือ" section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts; the search is for the layout of this piece). Close the work with the line `ด่านก่อนลงมือ:`

1 concept, every format it needs, in the right order. 5 one-off designs are not a campaign. 1 idea shown 5 ways is.

## Workflow

1. **Campaign card** — fill the card below. If you cannot write the 1-sentence summary, stop and get it from the owner
2. **Asset matrix** (the table of every asset needed) — 1 row per placement, using [asset-matrix-template.md](references/asset-matrix-template.md). Sizes come from [platform-formats.md](references/platform-formats.md)
3. **Cut** — remove any row that does not serve the sentence or the audience's channels
4. **Style lock** — **ค้นต้นแบบก่อน:** run the project's keywords through a live search per `design-gate/design-references` (plugin `superuser`), type `social`, then pull the colours from the chosen work · use the stored palette bank only when live search is unavailable · then write or reuse a style lock sheet (`brand-kit`) before any generation or shoot
5. **Master first** — design the hero at the main placement's ratio (the one that carries most of the campaign), at its largest canvas. Get it approved before deriving anything. Then derive tallest to widest
6. **Derive in order** — stills by ratio (9:16 → 4:5 → 1:1 → wide) → covers and banners → motion and video last, built from the still's look
7. **Name** every file with the `brand-kit` pattern, putting the matrix ID in its optional `<id>` token
8. **Ship gate** (final check before posting) — each asset passes `design-review`, has its alt text (1 Thai line: what is seen plus the text on the image), its promo claims pass `copy-claims-check`, and its matrix row is ticked, and every realistic AI-made or AI-changed asset is labeled per [ai-disclosure.md](references/ai-disclosure.md), and every music track, stock image, person photo and font in it has a licence that covers this use, kept per [asset-rights.md](../video-editing/references/asset-rights.md). No tick, no post

## Campaign card

| Field | Example |
|---|---|
| One sentence | "Our new matcha drink is the calm way to cool down this hot season." |
| Audience | Office workers 22–35 near Silom, follow us on Instagram (IG) and LINE |
| One action | Order at the counter or LINE OA with code `MATCHA26` |
| Offer and dates | Buy 1 get 1, 1–12 April |
| Mandatory items | Logo, price, LINE OA ID, promo terms line |
| Tone | Calm, fresh, not shouting |
| Approver | Owner (ชื่อ), 24 h turnaround |

## Derivation order — why

| Order | Asset | Reason |
|---|---|---|
| 1 | Master hero at the main placement's ratio (here 4:5; 9:16 if the story is the main placement) | Design where the text area is tightest. If it works here, it works on the others |
| 2 | Other still ratios | Rearrange the same elements. Never stretch |
| 3 | Covers, banners, rich menu | Wide or special shapes reuse the hero's parts |
| 4 | Carousel and secondary posts | Same style, new content |
| 5 | Motion and video | Animate approved stills. Changing the look in video breaks the set |

## Rules

- Derive, do not redesign. Keep the same type, colours, subject and layout logic across rows
- Mandatory items (price, terms, ID) appear identically on every asset — copy them from the card, never retype them
- Thai promo text: check numbers and dates against the card on every row. A wrong date on 1 platform is the most common campaign error
- Deliver the matrix as a checklist file the team ticks through, saved in the campaign's `02-exports/` folder

## Platform sizes and safe zones (hard rules)

Full body: [platform-formats.md](references/platform-formats.md) (step 3 and its Rules section).

- Right size first, design second. Design at 4 canvases: 9:16 (1080×1920 organic · 1440×2560 Meta ads), 4:5 (1080×1350 · 1440×1800), 1:1 (1080×1080), wide (1200×630 link · 1600×900 or 1920×1080)
- Quote sizes, safe zones and file limits only from the platform's own page, live, with link and date; mark `(รอยืนยัน)` if the page will not open
- Derive by re-composing, never stretching or upscaling; text on 9:16 stays in the middle band; Thai needs extra top and bottom room
- Facebook and LinkedIn link previews crop to 1.91:1; a 1:1 image there loses top and bottom
- Number posts: 1 image = 1 conclusion, source small at the bottom
- LINE rich menu sizes and limits live in `line-design`

## Not an AI look

Before handing over, run the check in `design-gate/no-ai-look` (section 3): its script on HTML/CSS, the eye check (3.2) on images and other files.

## Related

- [platform-formats.md](references/platform-formats.md) — sizes and safe zones per row (absorbed from the old formats skill)
- `brand-kit` — the look shared by all rows
- `video-script` — V rows
- `design-review` — the ship gate
- `copy-claims-check` — wording of offers and claims before posting
- `line-design` — when the campaign includes a LINE rich menu or sticker set
- `brand-kit` — names and folders

## Run as a command

`/graphic-design:campaign-set <campaign idea in one sentence>`

Run `campaign-set` with the `social-creator` and `brand-keeper` agents for: **$ARGUMENTS**

Delivers the asset matrix as a checklist. An asset counts as done only after it passes design-review.

## References

- [`references/worked-example.md`](references/worked-example.md) — open to see a 6-row matrix and a file name
- [`references/ai-disclosure.md`](references/ai-disclosure.md) — open before posting anything made or changed with AI: when to label, and where on TikTok, YouTube, Meta, LINE
- [`references/content-calendar.md`](references/content-calendar.md) — open when planning a month of posts: pillars, rhythm, Thai dates, calendar table feeding the asset matrix
- [references/infographic-accessibility.md](references/infographic-accessibility.md) — open when building an infographic or chart post: colour-blind and dyslexia-friendly checks
- [`references/sources.md`](references/sources.md) — where the rules came from: repo, commit, license, date read

## Parts

| When | Open |
|---|---|
| Platform sizes, ratios, safe zones, number posts (full former formats skill body) | [references/platform-formats.md](references/platform-formats.md) |
| Links to each platform's own size and safe-zone pages | [references/platform-sizes.md](references/platform-sizes.md) |
| A café campaign across 4 placements with export names | [references/platform-sizes-worked-example.md](references/platform-sizes-worked-example.md) |


## reference: ai-disclosure.md

# AI content disclosure by platform

Use when a campaign asset (image, video, voice-over, music) was made or changed with AI and is about to be posted or run as an ad. It says when a label is needed, where to set it, and what to skip. Platform rules change, so open the linked page again before a paid run.

Contents: 1 When to label · 2 TikTok · 3 YouTube · 4 Meta · 5 LINE · 6 Practical rules · Sources

## 1 · When to label (the widest safe rule)

Label when the asset looks realistic and AI made it or changed it in a meaningful way. Do not label plain cleanup or clearly unreal art. Each platform words the line a little differently, so use the table, then check the platform section.

| Case | Label? |
|---|---|
| Fully AI image or video of a realistic person, place or event | Yes |
| Real person's face, voice or words changed by AI (face swap, AI speech) | Yes |
| Real footage or photo with a scene or event altered by AI | Yes |
| AI music as the main sound | Yes (YouTube names it; TikTok counts AI audio) |
| Clearly unreal or animated scene (unicorn, fantasy world) | YouTube: no. TikTok: its definition of AI content includes cartoon and painting styles, so label when unsure |
| Beauty filter, colour or lighting fix, background blur, vintage effect | No |
| Upscaling, sharpening, noise or audio repair, captions | No |
| AI used only for script, outline, title, thumbnail, idea | No |
| Cloning your own voice for your own voice-over | YouTube: no. TikTok: no page wording found for it (รอยืนยัน · agent: TikTok wording on own-voice clones), so label when the voice reads as realistic |
| Made only with the platform's own AI effect | TikTok labels it automatically; YouTube may too |

A label never replaces the consumer-law check in `copy-claims-check`. A fake before/after or a made-up customer is still misleading with a label.

## 2 · TikTok

**Organic posts.** TikTok asks creators to label content that is fully AI-generated or significantly edited by AI, and requires a label on all realistic AI images, audio and video. Significant edits include a main subject shown doing or saying what they did not, or a face changed until unrecognisable.
- How: turn on the **AI-generated content** setting. Photo: Post settings. Video: Next, then More options. You can also add text, a hashtag sticker, or a line in the description.
- The label reads "creator labeled as AI-generated". Turning it on does not cut reach if the post follows the Community Guidelines.
- TikTok may add an auto label when it sees its own AI effects or C2PA (Coalition for Content Provenance and Authenticity) Content Credentials. An auto label cannot be removed.
- Labeling an unaltered post as AI breaks the Terms of Service.
- Banned even with a label: fake authoritative sources or crisis events, public figures shown endorsing or being endorsed, likeness of under-18s, private adults without permission.

**Ads.** A claim that TikTok Ads has required an AI label since 21 July 2026 came from a secondary blog. The TikTok Business Help Center pages opened this round loaded without article text, so the date and the ad-side steps are not confirmed. (รอยืนยัน · agent: open the TikTok Ads policy or Business Help Center AI-generated content article, then copy the effective date and the setting name.) Until then, treat every realistic AI ad creative as needing the label, set the post-level setting above where Ads Manager allows it, and ask the owner to check Ads Manager.

## 3 · YouTube

YouTube requires disclosure of realistic AI-generated or meaningfully AI-altered content: a real person saying or doing what they did not, altered footage of a real event or place, a realistic scene that did not happen, or music as the main focus.
- How: YouTube Studio, upload flow, **Attributes**, **AI use**, choose Yes or No.
- The label shows in the player for music or photorealistic content, or in the expanded description for non-photorealistic content. Disclosing does not limit audience or monetization.
- YouTube may label by itself for its own AI tools, C2PA metadata, or its detection. Those labels cannot be changed.
- Creators who keep skipping disclosure risk a manual label, removal, or suspension from the YouTube Partner Program.
- Does not need disclosure: unrealistic content, minor aesthetic edits, production help (scripts, thumbnails, captions), upscaling, an own-voice clone for voice-over.

## 4 · Meta (Facebook, Instagram, ads)

- **Ads:** Meta applies an "AI info" label to ads made or significantly edited with its own generative AI creative tools. If the tool adds an AI-generated photorealistic human, the label sits next to "Sponsored". The June 2026 update says Meta will also detect third-party AI tools by industry-standard signals and show "AI info" under **About this ad** in the three-dot menu. That page describes no advertiser-side switch. (รอยืนยัน · agent: Meta Business Help Center, to see whether Ads Manager has a manual AI disclosure field.)
- **Organic posts:** Meta adds "AI info" when it detects industry-standard AI indicators (for example C2PA or IPTC metadata) or when people disclose an AI-generated upload. Content only edited by AI tools gets the label in the post menu; fully generated content gets it more visibly. (รอยืนยัน · agent: the in-app "disclose AI" step for Facebook and Instagram posts.)
- Keep C2PA metadata when exporting. Do not strip it, and expect a label from tools that write it. How to check it survived export, or add your own: `design-by-type` [`tools-and-c2pa.md`](../../design-by-type/references/tools-and-c2pa.md).

## 5 · LINE

No official LINE page on AI-content labels for Official Account posts or LINE Ads was opened this round. (รอยืนยัน · agent: LINE Official Account guidelines and LINE Ads policy pages.) Until then, add a plain Thai line on the asset (see 6).

## 6 · Practical rules for a campaign set

1. Mark each matrix row `AI: none | minor | realistic` when the asset is built.
2. For `realistic` rows, set the platform label at upload (TikTok, YouTube) and keep C2PA metadata. For Meta ads and LINE, add the Thai line `ภาพนี้สร้างด้วย AI` in the caption when no field exists.
3. Never use a realistic AI face, testimonial or before/after to show a real result. That breaks both the platform rule and consumer law.
4. Do not label unaltered footage as AI.
5. Keep the tool name and prompt per asset in the `02-exports/` checklist, so a platform query can be answered in minutes.

## Sources

- [TikTok Support: AI-generated content](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) · viewed 2026-11-29
- [YouTube Help: Disclosing use of GenAI content](https://support.google.com/youtube/answer/14328491) · viewed 2026-11-29
- [Meta: Expanding GenAI Transparency for Meta's Ads Products](https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/) (updated 2026-06-01) · viewed 2026-11-29
- [Meta: Our approach to labeling AI-generated content](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/) · viewed 2026-11-29
- TikTok Ads policy and LINE: no official page text opened (รอยืนยัน above)

## Keep the prompt with the asset

Save the prompt actually sent, the tool and its version beside each AI-made file: "Generation context is part of the asset" (impeccable visualize). It supports the disclosure record and lets a later round continue from the same intent.


## reference: asset-matrix-template.md

# Asset matrix template

Save as `02-exports/<campaign>/asset-matrix.md`. One row per file that will be published.

```markdown
# Asset matrix — <campaign code>

Campaign sentence: <one sentence>
Audience: <who> · Action: <one action> · Dates: <from–to>
Style lock: <sheet name + version> · Brand kit: <version>
Mandatory on every asset: <logo · price · ID · terms line>
Approver: <name> · Turnaround: <hours>

| ID | Placement | Platform | Canvas (px) | Ratio | Still / video | Length | Copy on image (TH / EN) | Max text | If longer | Alt text (TH, 1 line) | Derived from | Owner | Due | Review | Status | File name |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M1 | Feed (master) | ig | 1080 × 1350 | 4:5 | Still | — | | headline 25 Thai chars · 2 lines | cut a line, or shrink ≤ 15%, or move to the caption | | — | | | ☐ | To do | |
| D1 | Story | ig/fb | 1080 × 1920 | 9:16 | Still | — | | | | | M1 | | | ☐ | To do | |
| D2 | | | | | | | | | | | M1 | | | ☐ | | |
| V1 | Reel / TikTok | tt/ig | 1080 × 1920 | 9:16 | Video | 15 s | | | | | M1 | | | ☐ | | |

**Max text** is counted without Thai tone marks and upper/lower vowels (the Netflix Thai count in `video-editing`); 25 above is an example, set the real number from the master layout. Thai has no spaces, so break a longer line where `human-writing` `references/thai-line-breaking.md` allows. Sample row for a long product name: `M1 · "มัทฉะเย็นโอ๊ตมิลค์สูตรพิเศษ ขนาด 16 ออนซ์" · max 25 chars → 2 lines at 64 px · longer → drop the size to the caption`. Reference the brand kit's tokens by name (colour role, type style), not by hex or px, so a Canva template edit by the team follows a kit update. Idea from anthropics/knowledge-work-plugins `design/skills/design-handoff` (Apache-2.0 · rewritten · ตรวจ 2026-11-10).

Status values: To do · In progress · In review · Fix · Approved · Posted

## Sign-off
| Date | Rows approved | By |
|---|---|---|
```

## ID scheme

- `M` = master (one per ratio family at most)
- `D` = derived still
- `V` = video or motion
- `P` = print

IDs go into file names (`<campaign>-<id>-<asset>-<platform>-<format>-vNN`, the `brand-kit` pattern with its optional `<id>`; ID in lowercase) so a comment like "fix D3" finds one file.

## Before a row counts as done

1. Canvas and ratio match the row
2. Text inside the platform safe zone (`campaign-set`, `references/platform-formats.md`)
3. Mandatory items present and identical to the card
4. Passes `design-review` (eight points)
5. Exported with the right name, standard RGB (sRGB), under the file-size limit


## reference: content-calendar.md

# Monthly content calendar for a small shop

Use when the owner wants posts planned for a month, not one campaign: what to post, how often, and on which dates. The calendar feeds the asset matrix in `asset-matrix-template.md`, one row per post. A campaign (one idea, one action) can sit inside the calendar as one week.

Contents: 1 Ratios and rhythm · 2 Thai dates · 3 Build steps · 4 Calendar table · 5 Caption rules · Sources

**Evidence note.** Two independent sources for posting ratios and frequency were not opened this round. The ratios below are a starting proposal from practice (อนุมาน), not a platform rule. Replace them with the shop's own numbers after 4 weeks of results. (รอยืนยัน · agent: a second source, for example a Meta Business Suite guide or O*NET social media specialist tasks, for posting rhythm.)

## 1 · Ratios and rhythm (starting proposal)

Pick 3 or 4 content pillars (themes) that all point to what the shop sells. Example for a café: product and menu · behind the scenes · customer and community · offer.

| Pillar | Share of posts | Job |
|---|---|---|
| Product and use | 40% | Show the item and how it is used |
| Trust and people | 25% | Behind the scenes, reviews, the owner |
| Useful or fun | 20% | Tips, answers to common questions, seasonal moments |
| Offer | 15% | A promo with a date and one action |

- Rhythm: choose a number the owner can keep for 4 weeks, for example 3 posts a week, plus stories if time allows. A smaller plan done every week beats a bigger plan dropped in week 2.
- Put offer posts only on days the shop can serve extra orders. Put the 40% product posts before the offer so the offer has context.
- Use each hero image 3 ways (photo, short video, quote card) to save work.

## 2 · Thai dates to check each month

Plan from the shop's real selling days first, then add these. Dates below are the usual calendar dates and are all (รอยืนยัน · agent: the official public-holiday announcement for the year and the date of each platform sale event). Do not post a sale tied to a date until it is confirmed.

| Moment | Usual date | Note |
|---|---|---|
| Valentine's Day | 14 February | Gift and dining demand |
| Songkran | 13 to 15 April | Many shops close: plan stock and delivery cut-offs |
| Mother's Day | 12 August | Gift demand |
| Father's Day | 5 December | Gift demand |
| Loy Krathong | Full moon of the 12th lunar month | Changes every year, check the calendar |
| Platform double-date sales (for example 11.11, 12.12) | Set by each platform | Check the seller centre for dates and rules |
| Salary days and month end | Around the 25th to 1st | Shop-specific: check your own sales history |

Mourning or royal-ceremony periods can change what is suitable to post. Check the news and use a quiet tone when in doubt.

## 3 · Build steps

1. Write the month goal in one sentence (for example "more LINE orders") and the one action each post asks for.
2. List the shop's real dates: stock arrivals, new menu, closed days, events.
3. Add the Thai dates above after they are confirmed.
4. Fill the calendar: one pillar per post, mixing pillars across the week. Mark offer posts first, then fill the rest.
5. For each post, add a row to the asset matrix: format, ratio, text, alt text. Sizes come from `platform-formats.md`.
6. Check the claims in every caption with `copy-claims-check` and the labels in `ai-disclosure.md` and `asset-rights.md` (video-editing) before the post date.
7. After 4 weeks, read what worked and change the ratios.

## 4 · Calendar table (copy this)

| Date | Platform | Pillar | Format and ratio | Hook line | Caption (Thai) | CTA | Asset ID | Status |
|---|---|---|---|---|---|---|---|---|
| ตัวอย่าง 2026-12-05 | Instagram, Facebook | Useful or fun | Reel 9:16 | 3 gift ideas for dad | ... | Order by LINE | CAL-05 | draft |

Status uses these words: `ทำอยู่ · เสร็จ · รออนุมัติ · ค้างอยู่`.

## 5 · Caption, hashtag and CTA rules

- Caption: put the point in the first line, because many feeds cut the text after one or two lines (อนุมาน). Keep one idea per post.
- CTA (call to action): one verb and one place, for example "สั่งผ่าน LINE OA @shop". Do not stack two CTAs.
- Hashtags: use a few that match the post, plus 1 shop hashtag. Do not copy a fixed count from a blog; test in the shop's own account.
- Prices and promo dates in the caption must match the image and the shop's real terms.
- Reuse is fine, but change the first line and the image crop for each platform.

## Sources

- Internal: `campaign-set/SKILL.md`, `asset-matrix-template.md`, `platform-formats.md` · read 2026-11-29
- No external page was opened for this file; ratios are marked as a proposal and dates as (รอยืนยัน). Check dates: [Bank of Thailand holiday page](https://www.bot.or.th/th/financial-institutions-holiday.html) lists financial-institution holidays only, not all public holidays · opened 2026-11-29


## reference: infographic-accessibility.md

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


## reference: platform-formats.md


# Social Formats

> **Pre-work gate (every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts, while the search finds the structure of this piece) · close the work with a `ด่านก่อนลงมือ:` line

Right size first, design second. A beautiful post in the wrong ratio gets cropped by the platform, and the crop always takes the headline.

Platforms change sizes, safe zones and file limits without notice, so this skill keeps only the canvas sizes we design at. Look up safe zones and limits live on the platform's own page each time (WebSearch/WebFetch, links in [platform-sizes.md](platform-sizes.md)); if the page will not open, mark the value (รอยืนยัน). `line-design` keeps its own numbers because its script checks them.

## Workflow

0. **Find reference work first:** search live for the project's terms per `design-gate/design-references` (plugin `superuser`), type `social`, and take the colours from the chosen work · the stored palette library is used when live search is not possible
1. **List placements** the campaign really needs (from the `campaign-set` matrix) — only the platforms the audience uses, not every platform
2. **Group by ratio** — most needs fit 4 canvases: **9:16** (stories, reels, TikTok, Shorts), **4:5** (feed), **1.91:1 / 16:9** (link, X, YouTube), **special** (LINE rich menu, covers)
3. **Design the master** at the largest canvas of the main ratio (e.g. 1440 × 2560 for 9:16 if ads, 1080 × 1920 for organic)
4. **Overlay the safe zone** before placing text — template from the platform where available (Meta Ads Manager safe-zone guardrail, TikTok safe-zone template)
5. **Derive** other ratios by re-composing, not stretching: move the subject, re-flow the text
6. **Name** each export with the platform and format code (`brand-kit`)
7. **Preview on a phone** — upload privately or use the platform's preview; check what the UI covers

## The four canvases

| Canvas | Size to design | Used by |
|---|---|---|
| 9:16 vertical | 1080 × 1920 (organic) · 1440 × 2560 (Meta ads recommendation) | Instagram (IG)/Facebook (FB) Stories and Reels, TikTok, YouTube Shorts |
| 4:5 portrait feed | 1080 × 1350 (organic) · 1440 × 1800 (Meta ads recommendation) | IG and FB feed |
| 1:1 square | 1080 × 1080 | FB/IG feed fallback, LINE rich message (1040 × 1040) |
| Wide | 1200 × 630 (link, 1.91:1) · 1600 × 900 or 1920 × 1080 (16:9) | FB link preview (1200 × 630), LinkedIn link preview (1200 × 627, same 1.91:1), X, YouTube |

These are our design defaults. Before a paid campaign, confirm the recommended size on the platform's ads guide (links in [platform-sizes.md](platform-sizes.md)).

## Safe zones

Keep text and logos out of the areas the platform UI covers. The areas differ per placement (Meta Stories and Reels · TikTok · YouTube Shorts · channel banner · page cover · profile photo), and are changed often, so open the platform's safe-zone guide or template live before placing text, and write the numbers you used with the link and today's date in the answer. On 9:16 the bottom band (caption and buttons) is the one most often broken.

## Rules

- Quote numbers only from the platform's own page — third-party "size guides" fall behind
- Design at the recommended size; never upscale a small export
- Text on 9:16 sits in the middle band
- Thai text needs more vertical room than Latin (tone marks above, vowels below) — leave extra top margin in tight headline boxes
- Keep file sizes under the platform's current limit (look it up; the LINE rich menu limit is in `line-design`)
- Facebook link previews and LinkedIn link posts crop to 1.91:1 — a 1:1 image there loses top and bottom

## Number posts (infographic in a post)

1 image = 1 conclusion: the title states the finding ("ยอดขายเดือนนี้เพิ่ม 20%"), the line under it gives the period, the source goes small at the bottom. Sort bars by value, label the bars directly when there are about 12 or fewer, mark only what the reader must see. Full chart rules (Thai font, colours): `software-development` `data-analysis` (if installed). Colour-blind and dyslexia-friendly checks for these posts: [`infographic-accessibility.md`](infographic-accessibility.md).

## Not an AI look

Before handing over, run the check in `design-gate/no-ai-look` (section 3): its script on HTML/CSS, the eye check (3.2) on images and other files.

## Related

`campaign-set` (which placements, in what order) · `brand-kit` (format codes in file names) · `video-script` (captions and safe zones in video) · `design-by-type` (banners, cover headers) · `marketplace-product-images` · `line-design` (image sizes, tap areas, JSON) · `print-ready-files` (CMYK, bleed)

## References

- [`platform-sizes.md`](platform-sizes.md) — links to each platform's own size and safe-zone pages
- [`platform-sizes-worked-example.md`](platform-sizes-worked-example.md) — a café campaign across 4 placements with export names

## Picture sets inside one post or page

Few ratios and equal sizes make a set look planned (taste-skill photos): for example 4:5, 4:3 and 1:1 for a place, plus 3:2 for other kinds; one ratio per row, equal sizes in a row, one dominant picture per screen or a row of three or four. Ratios and sizes here are example values; the platform's own page still decides the real ones.


## reference: platform-sizes-worked-example.md

# Worked example · platform sizes

## Worked example

Brief: a café promotes a new drink on IG feed, IG story, TikTok and LINE OA.

| Placement | Canvas | Export name |
|---|---|---|
| IG feed | 1080 × 1350 (4:5) | `matcha26-hero-ig-feed45-v01-th.jpg` |
| IG story | 1080 × 1920, text inside the middle band from Meta's current safe-zone guide | `matcha26-hero-ig-story-v01-th.jpg` |
| TikTok video | 1080 × 1920, captions above the bottom caption area | `matcha26-clip-tt-video-v01-th.mp4` |
| LINE OA rich message | 1040 × 1040 | `matcha26-hero-line-richmsg-v01-th.jpg` |

Story middle band: turn Meta's current top and bottom percentages into pixels on the 1920 px height, for example 14% → 269 px (illustrative, look up the current figure).


## reference: platform-sizes.md

# Platform sizes and safe zones

> Platform numbers change at any time, so this file stores no pixel sizes, file limits or safe-zone figures. For each platform it says what to look up and where. Open the official page with WebSearch/WebFetch before using a number. If the page will not open, mark the value (รอยืนยัน) and tell the user to confirm on the platform before a paid campaign.

Contents: 1 Meta (Facebook + Instagram) · 2 TikTok · 3 YouTube · 4 LINE Official Account · 5 X · 6 LinkedIn · 7 Export settings

## 1 · Meta (Facebook and Instagram)

Placements to look up: feed image ad (4:5) · Stories / Reels image ad (9:16) · organic Instagram (IG) feed · organic IG story / reel · Facebook (FB) page cover · FB link preview · ad primary text and headline length.

Look up the recommended size, minimum width, file limit and the Stories/Reels safe zone (top, bottom, sides) for each placement. The desktop and mobile crops of the FB page cover differ, so centre the text. The IG profile grid previews feed posts in a different ratio from the feed itself. Look up that ratio too.

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Sources: https://www.facebook.com/business/ads-guide/update/image · https://www.facebook.com/business/ads-guide/update/image/instagram-story · https://www.facebook.com/help/125379114252045

## 2 · TikTok

Placements to look up: organic and in-feed ad video (9:16 recommended; 1:1 and 16:9 also exist for ads) · ad file limits (size, format, bitrate, duration) · ad caption rules · in-feed safe zone.

For the safe zone, use the official in-feed template, which gives the top, bottom, side and right-strip margins on a 720 × 1280 frame. Scale the margins to the real canvas, and leave extra room for longer captions or add-ons. Third-party guides (emplifi.io · adnabu.com) leave out the right strip, so do not use them for it.

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Source: https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads

## 3 · YouTube

Placements to look up: video thumbnail (16:9) · Shorts thumbnail (9:16) · Shorts video (9:16) and its keep-clear margins · channel banner (16:9) and its text-safe area.

For the video thumbnail, look up the maximum and minimum size, file formats, the file limit on mobile versus desktop upload, and the account-verification requirement. Design rules for the thumbnail itself are in `design-by-type`. For Shorts, Google publishes the keep-clear margins only for ads in Shorts. Say so if you quote them for organic Shorts.

Vertical videos with a 16:9 custom thumbnail get an auto-generated 4:5 thumbnail on home, explore and subscription pages. Design a vertical-safe thumbnail for vertical videos.

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Sources: https://support.google.com/youtube/answer/72431 (thumbnail) · https://support.google.com/youtube/answer/10456525 (banner) · https://support.google.com/google-ads/answer/9128498 (Shorts margins)

## 4 · LINE Official Account (LINE OA)

Rich menu: sizes, tap-area limits, file limit and the Messaging API rules are in `line-design`, which also holds the checker script. Use that skill, not this file.

Other items to look up: rich message size · profile image size and file limit · cover image size, file limit and the part covered by the account name. No official page was found for profile and cover at the last check, so mark them (รอยืนยัน) unless the LINE OA Manager upload screen states them. Old LINE news posts give outdated sizes, so ignore them.

Rich menu text: each tap area is about 1/3 of the phone width on screen. Make the Thai label at least ~80 px tall on the 2500 px canvas so it reads after scaling (house rule — test on a phone).

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Sources: https://developers.line.biz/en/reference/messaging-api/ (rich menu) · the upload screen of LINE OA Manager (profile, cover)

## 5 · X

Items to look up: in-stream image (16:9) · ad image sizes and file limit · header (3:1) and how much is cropped at top and bottom · profile image, crop shape and file limit.

Guides disagree on the in-stream image size, and X publishes no official figure for ordinary posts. Mark that value (รอยืนยัน) unless you find one. The ad spec is official but applies to ads only.

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Sources: https://help.x.com/en/managing-your-account/common-issues-when-uploading-profile-photo (header, profile) · https://help.x.com/en/business-and-advertising/creative-ad-specifications (ad images). help.x.com may return 403 to tools, so read the official text through search results.

## 6 · LinkedIn

Items to look up: company page logo and cover · link post image (1.91:1) · Life tab main image · personal profile background (4:1) and what the profile photo covers.

Look up live (WebSearch/WebFetch) before using it; if the page will not open, mark the value (รอยืนยัน). Source: https://www.linkedin.com/help/linkedin/answer/a563309

## 7 · Export settings that work everywhere

- Colour: sRGB; never Cyan Magenta Yellow Key (CMYK) for screens
- Photos: JPG quality 80–90; graphics with flat colour and text: PNG
- Video: H.264 MP4, 30 frames per second (fps) (or 25), AAC audio, captions burned in for sound-off viewing
- Name with platform and format codes (`brand-kit`)


## reference: sources.md

# Sources · campaign-set

## Borrowed 2026-12-15 (adapted, short quotes only)

- Leonxlnx/taste-skill · `skills/taste-skill/references/diagrams.md`, `references/photos.md` · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` · MIT · read 2026-12-15 · adapted: diagram vs screenshot (`infographic-accessibility.md`), picture-set ratios (`platform-formats.md`)
- pbakaus/impeccable · `skill/reference/visualize.md` · commit `a5e851836e762f73cd00282c20e4311ac059303f` · Apache-2.0 · read 2026-12-15 · adapted: keep the prompt with the asset (`ai-disclosure.md`)


## reference: worked-example.md

# Worked example · campaign-set

| ID | Placement | Canvas | Type | Copy on image | Due | Status |
|---|---|---|---|---|---|---|
| M1 | IG feed (master) | 1080 × 1350 | Still | "มัทฉะเย็น ซื้อ 1 แถม 1" + dates | 25 Mar | Approved |
| D1 | IG/Facebook (FB) story | 1080 × 1920 | Still | Same + LINE ID | 26 Mar | In review |
| D2 | LINE OA rich message | 1040 × 1040 | Still | Same + "แตะเพื่อรับโค้ด" | 26 Mar | To do |
| D3 | LINE rich menu large | 2500 × 1686 | Still | Menu labels | 27 Mar | To do |
| D4 | FB cover | 851 × 315 | Still | Headline only | 27 Mar | To do |
| V1 | TikTok / Reels 12 s | 1080 × 1920 | Video | Hook + offer, captions | 29 Mar | To do |

File for D1: `matcha26-d1-hero-ig-story-v01-th.jpg` (campaign · matrix ID · asset · platform · format · version · language).
