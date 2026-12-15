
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
