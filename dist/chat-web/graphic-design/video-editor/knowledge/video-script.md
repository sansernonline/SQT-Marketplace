# skill: video-script

Use when scripting a short clip, Reel, TikTok ad or on-camera talk

# video-script — scripts for short video: picture-led clips and on-camera speaking

> **One rule:** one message and one action per clip. The hook comes in the first 3 seconds, and the script must work with the sound off (picture-led clip) or survive being read aloud by someone who did not write it (speaking script).

## Use when
- A short video, Reel, TikTok or Shorts ad from a message: hook, beat sheet, shot list, thumbnail storyboard, captions.
- A script for a person speaking to the camera: review, storytelling, teaching, opinion, vlog, spoken Reel, event host.
- A spoken script that reads like an article and needs fixing.

Not for: Thai subtitles as `.srt` or editing the finished file → `video-editing` · Thai voice-over made from text with no recording → `video-editing` part `narration-th` · a speech with slides → `slide-deck` · minute-by-minute live selling → `sales-copy`.

## Pick the job
| The clip is | Open |
|---|---|
| Led by the picture (product, demo, understandable with the sound off) | [`references/clip-script.md`](references/clip-script.md) |
| Led by a person talking to the camera | [`references/on-camera.md`](references/on-camera.md) |
| Both (a talking presenter plus product shots) | `on-camera.md` for the words, then `clip-script.md` for shot list and captions |

## Hard rules
**Picture-led clip** (`references/clip-script.md`)
- Run the pre-work gate (brief, owner theme, live references, 3 directions, `design-gate/no-ai-look`) and close with a `ด่านก่อนลงมือ:` line.
- 9:16 at 1080 × 1920 · 7–15 s for an offer, 15–30 s for a demo, up to 60 s for a story · one CTA (call to action), shown as text.
- Captions: at most 35 Thai characters per line and 2 lines · at most 17 characters per second · 5/6 s to 7 s on screen · no full stops · inside the safe zone.
- Do not generate or shoot before the thumbnail storyboard is approved.
- Shots that show a product or device being used must look like real use: show only what the viewer would see while really using it, add nothing that is not there, and show each name or label once per frame. Offer text, CTA and the end card are separate on-screen text and follow the caption rules. Details in `clip-script.md` section "Look like real use".

**On-camera speaking script** (`references/on-camera.md`)
- Write for the ear: the first spoken sentence is a hook, never "สวัสดีครับ วันนี้จะมา…".
- Time the script by reading it aloud with a stopwatch, not by word count · at most 1 open loop · the payoff must answer what the hook promised.
- Use spoken Thai (แล้ว · แต่ · ก็, not ดังนั้น · อย่างไรก็ตาม) and write big numbers as spoken words · keep ครับ/ค่ะ the same throughout.

## Parts
| File | Open when |
|---|---|
| [`references/clip-script.md`](references/clip-script.md) | Writing a picture-led short clip from hook to shot list (steps, caption table, checks) |
| [`references/on-camera.md`](references/on-camera.md) | Writing or fixing a script for a person speaking on camera |
| [`references/characters.md`](references/characters.md) | The clip has a person, mascot or named role (on screen, on a phone screen or voice only): one sheet per character before the storyboard |
| [`references/hooks-and-example.md`](references/hooks-and-example.md) | Picking a hook pattern (picture-led and spoken) or per-shot briefs; a finished 12 s example |
| [`references/shot-list-template.md`](references/shot-list-template.md) | Writing the shot list |
| [`references/production-tools.md`](references/production-tools.md) | Choosing an editor or code tool (CapCut, DaVinci Resolve, HyperFrames, Remotion), licences, export sizes |
| [`references/on-camera-worked-example.md`](references/on-camera-worked-example.md) | A full 45-second coffee shop review script as a model |
| [`references/sources-clip.md`](references/sources-clip.md) | Caption rule sources and check dates |
| [`references/sources-on-camera.md`](references/sources-on-camera.md) | Where each video-script rule comes from |


## reference: characters.md

# Characters in a clip — one sheet per character, written before the storyboard

> **One rule:** every character who appears or speaks has a sheet, and every shot is checked against it. A face, a name or a voice that drifts between shots makes viewers think they are watching someone else.

## Use when
- The clip has a person, a mascot, or a named role (the helper, the customer, mum on the phone), even if they appear only as a name on a screen or a voice
- AI images or video will draw the same character in more than one shot

Not for: the brand's visual style lock (colour, light, lens) → `brand-kit` `references/style-lock.md` · voice settings in detail → `video-editing` part `narration-th`

## The sheet (one per character)

| Field | What to write | Why |
|---|---|---|
| Name and role | Who they are in this story, in one line ("ช่างสมชาย, the helper who narrates") | The script and the captions must use the same name |
| Where they appear | Picture · name on a screen · voice only | A voice-only character still needs a consistent voice |
| Look | One approved reference image; for AI, also front, three-quarter and side views plus one expression [1][2] | AI tools keep identity best from one fixed reference reused for every shot |
| Must never change | A short "never" list: hair, glasses, clothes colour, logo on the shirt, age [3] | Drift usually starts in small details |
| Voice | Engine · voice name · speed (for example `edge` · `th-TH-NiwatNeural` · `+5%`), or the real person who records it | Mixed voices for one character sound like two people |
| Sample data | The name, ID or phone contact the character uses on screens, in the product's real format | The same ID must appear in every shot (see `clip-script.md` "Look like real use") |
| Rights | Own drawing, licensed stock, or written consent of the real person | A real person's face or voice needs consent, a famous person is never used |

## Steps
1. List every character from the script, including voice-only roles and names shown on screens.
2. Fill one sheet per character before the thumbnail storyboard; get the reference image approved first.
3. In the storyboard, mark which character is in each shot.
4. After generating or rendering, check every shot against the sheet: face, the "never" list, name spelling, voice. Redo a shot that fails; do not fix drift in the edit.

## Check before done
- Every character in the script has a sheet, voice-only roles included
- One approved reference image per pictured character, reused for every shot
- Name, ID and voice are the same in every shot and in the captions
- Rights noted for every face and voice

## Sources (viewed 2026-12-08)
1. [Renderforest — How to maintain character consistency in AI videos](https://www.renderforest.com/blog/maintain-character-consistency-ai-videos)
2. [invideo — Character reference sheets for AI video](https://invideo.io/faq/how-do-you-create-a-character-reference-sheet-for-ai/)
3. [SSW Rules — Consistent AI-generated characters](https://www.ssw.com.au/rules/consistent-ai-generated-characters)

The three are tool-vendor and practitioner pages, not a standard; the method (one approved reference, reused, checked per shot) is what they agree on.


## reference: clip-script.md


# video-script — a short video from hook to shot list, readable with the sound off

> **Pre-work gate (every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 genuinely different directions → check `design-gate/no-ai-look` before sending · follow the "ด่านก่อนลงมือ" section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts, while the search is for the structure of this piece) · close the work with the line `ด่านก่อนลงมือ:`

## Use when

- Writing a short video, Reel, TikTok or Shorts ad from a message
- Needing a hook, beat sheet, shot list, thumbnail storyboard or captions

Not for: a person speaking on camera → [`on-camera.md`](on-camera.md) · Thai subtitles as .srt → `video-editing` · Thai voice-over without recording → `video-editing` part `narration-th`

## Steps

Viewers decide in the first 3 seconds, and most watch with the sound off: write for both.

1. **One message, one action**, from the `campaign-set` card. If it will not fit one sentence, it is two videos.
2. **Pick length and platform:** 9:16, 1080 × 1920; 7–15 s for an offer, 15–30 s for a demo, up to 60 s for a story (safe zones from `campaign-set`).
3. **Write the hook** (0–3 s) with a pattern: show the result · call out the viewer · problem first · surprising number · before → after · question (examples → [`references/hooks-and-example.md`](hooks-and-example.md)). The product or problem is visible in the first frame; no logo intro, no slow fade-in, no black frame at the start; movement or text in frame 1. If the hook cannot be said in one sentence, the video has none yet.
4. **Beat sheet,** one idea per 2–5 s: hook → problem or desire → proof/demo → offer → call to action (CTA). One video = one CTA. Show the offer and the CTA as text.
5. **Characters,** if anyone appears, speaks or is named on a screen: one sheet each with [`characters.md`](characters.md) (look, "never" list, voice, sample data), before the storyboard.
6. **Shot list** with [`references/shot-list-template.md`](shot-list-template.md): visual, camera, motion, on-screen text, voice-over, SFX and music cues, duration.
7. **Thumbnail storyboard,** one frame per shot in a grid, with the voice line and sound cue under each frame. If the story does not read as stills, motion will not save it. Generate or shoot only after the storyboard is approved.
8. **Per-shot generation brief** (style block from `brand-kit`) or shooting notes for a phone shoot; fields → `references/hooks-and-example.md`.
9. **Captions,** burned-in or SubRip Text (SRT), by the table below; review on a phone with sound off. Platform auto-captions mis-transcribe Thai names, prices and brand words: correct them by hand.
10. **Music:** use the platform's licensed library or tracks you own a licence for; commercial accounts often have a narrower library than personal ones (รอยืนยัน per platform).
11. Run the `design-gate/no-ai-look` check (section 3): its script on HTML/CSS, the eye check (3.2) on images and other files.

## Look like real use

The picture must be what the viewer would really see while using the product or device. Viewers believe what looks like their own screen; anything that real use would never show (a stand-in card, a label repeated for emphasis, a step out of order) reads as an advert and they stop trusting the clip.

Scope: shots that show a product, app or device being used. Offer text, the CTA and the end card are on-screen marketing text and follow the caption table below instead.

- **Show only what real use shows.** Each step is a screen or state that really exists; take it from the product itself, or from the project mockup put into that state.
- **Add nothing on top.** No banner, badge or card the product does not have. If a needed state is missing, add it to the mockup first, then capture it.
- **Each name or label once per frame,** the way the real screen shows it. Caption and voice-over carry the story; the picture does not repeat them.
- **Real actions, real order, believable speed.** Things happen in the order a person would do them, and the screen changes after the action, not before.
- **Believable sample data.** Names, IDs and times in the product's real format, the same in every shot, never real customer data.

**App or software demo clip.** Start from the result the viewer wants, not a tour of the menus ([Descript](https://www.descript.com/blog/article/software-demo-videos)) · one shot = one action (type, press, see the result) · move the camera in on the control being used so it is readable on a phone · capture screens at the clip's own aspect ratio or crop on purpose, never stretch ([Process Street](https://www.process.st/product-demo-video/)) · build the picture from the real app or its mockup and render it with `video-editing` `scripts/html_to_video.py` (a page with `window.seek(t)`), so every frame is exact and the clip can be rebuilt after a change.

Example from the Lite Viewer teaser, 2026-12-08 (owner said a call shown as a white card with "แม่" twice looked fake): the fix was a phone with a real incoming-call screen (status bar, contact picture, name once, answer and decline), vibrating in bursts of about half a second, a soft fading circle for the thumb tap, then a call timer · after the app's accept button, the app's own toast instead of a drawn green banner. Treat these as starting values to adjust by eye.

## Caption and on-screen text rules

| Rule | Value |
|---|---|
| Position | Inside the middle band, clear of the platform's UI zones; look up the safe-zone guide live (links in campaign-set/references/platform-sizes.md) |
| Lines | 1 line preferred, max 2; bottom-heavy pyramid when 2 lines |
| Thai line length | ≤ 35 characters per line, not counting tone marks and above/below vowels |
| Reading speed (Thai adult) | Captions and subtitles (they follow the voice-over): ≤ 17 characters per second. On-screen marketing text (headline, offer): characters ÷ 12, min 1.5 s, offers ≥ 2.5 s (see `video-editing`) |
| Duration per caption | 5/6 s minimum, 7 s maximum |
| Thai punctuation | Subtitles: no full stops; separate sentences with a space; no question marks or dashes in dialogue; "…" as one character. On-screen hook text may use "?" once |
| Size | Thai caption ≥ 48 px on a 1080 px canvas with dark outline or 60–70% box behind (house rule) |
| Line breaks | Break between words or phrases; never inside a word; check every break by reading aloud |
| Total on-screen marketing text | Under about 120 Thai characters across a 15 s clip (not counting tone marks and above/below vowels) |

## Check before done

- Hook in one sentence, product or problem visible in frame 1
- One message and one CTA; offer and CTA shown as text
- Shots of the product in use show only what real use shows, add nothing on top, and show each name or label once per frame (offer, CTA and end card excluded)
- Captions pass the table above and were read on a phone with sound off
- The line `ด่านก่อนลงมือ:` closes the work

## References

- [`references/hooks-and-example.md`](hooks-and-example.md) — open when writing the hook or per-shot briefs, or for a finished 12 s shot-list example
- [`references/shot-list-template.md`](shot-list-template.md) — open when writing the shot list
- [`references/production-tools.md`](production-tools.md) — open to pick an editor or code tool (CapCut, DaVinci Resolve, HyperFrames, Remotion), commercial-use terms, export settings, Thai subtitle fonts, music licences
- Sources and check dates (caption rules): [`references/sources-clip.md`](sources-clip.md)

Related: `video-editing` (text timing) · `campaign-set` (canvas, safe zones) · `brand-kit` · `campaign-set` (V rows in the matrix)

## Run as a command

`/graphic-design:video-script <the message> [target platform and length]`

Run `video-script` for: **the user's request** — `social-creator` writes the message, hook and script; `art-director` writes the shot list, motion timing and per-shot briefs.

Review the storyboard as thumbnails before generating anything.


## reference: hooks-and-example.md

# Hook examples, per-shot brief and worked 12 s clip · video-script

Open when writing the hook, writing per-shot generation briefs, or wanting a finished shot-list example.

## Hook patterns (first 3 seconds)

| Pattern | Example (café matcha) |
|---|---|
| Show the result | Close-up pour of matcha into milk, layers forming |
| Call out the viewer | "คนทำงานสีลม ร้อนแบบนี้…" |
| Problem first | Sweat on forehead, sun, "บ่ายสองโมงแล้วง่วงมาก?" |
| Surprising number | "ซื้อ 1 แถม 1 ทั้งเดือน" on screen at frame 1 |
| Before → after | Plain glass → finished layered drink in one cut |
| Question | "รู้ไหมทำไมมัทฉะต้องตีน้ำร้อน 80 องศา?" |

## Spoken hook patterns (first spoken sentence, for a person speaking on camera · used by `video-script`)

| Pattern | Example |
|---|---|
| Go against a popular idea | "ทุกคนบอกให้ลงคลิปทุกวัน ผมหยุดลงไป 2 สัปดาห์แล้วยอดดูขึ้น" |
| Confession | "ผมเคยเสียเงิน 30,000 กับคอร์สที่สอนสิ่งที่เดี๋ยวบอกฟรีในคลิปนี้" |
| A number that looks odd | "ร้านนี้ขายกาแฟแก้วละ 45 แต่คนต่อคิว 40 นาที" |
| A question the viewer is already asking | "เคยไหม ซื้อของออนไลน์แล้วได้ของไม่ตรงปก คืนก็ไม่ได้" |
| Promise a payoff | "ฟังจบคลิปนี้ เขียนสคริปต์พูดของตัวเองได้ใน 10 นาที" |
| Start in the middle of the event | "ตอนนั้นผมยืนอยู่หน้าร้าน มือถือกุมใบเสร็จ แล้วรู้ว่าโดนแล้ว" |

Rules: no greeting to open the clip · no introducing yourself before the hook · the hook must make the viewer ask "so what happens next?" — if the viewer has no open question after the first sentence, the hook has not passed

## Per-shot generation brief

Subject · action/motion (what moves, how fast) · camera (static, pan, push-in, orbit) · duration · aspect ratio · style block reference · first-frame and last-frame description (for continuity between shots) · negatives (text, logos, warped hands).

## Worked example — 12 s offer clip

| # | Time | Visual | Camera | On-screen text | Voice-over |
|---|---|---|---|---|---|
| 1 | 0–2.5 s | Matcha poured over milk and ice, layers forming | Macro, static | "ร้อนแบบนี้ ต้องมัทฉะเย็น" | (sound: ice) |
| 2 | 2.5–5 s | Office worker takes first sip, eyes close | Medium, slow push-in | — | "บ่ายนี้ เติมความสดชื่นหน่อย" |
| 3 | 5–9 s | Two glasses slide together on the counter | Top-down | "ซื้อ 1 แถม 1 · 1–12 เม.ย." | "ซื้อหนึ่งแถมหนึ่ง ถึงสิบสองเมษา" |
| 4 | 9–12 s | Logo + LINE ID on cream background, glass beside | Static | "แอด LINE @matcha26 รับโค้ด" | "แอดไลน์รับโค้ดเลย" |

Check shot 3 text (on-screen marketing text, read while watching, so ÷ 12 not ÷ 17): "ซื้อ 1 แถม 1 · 1–12 เม.ย." = 23 counted characters (base letters + digits + spaces + symbols) ÷ 12 ≈ 1.9 s; it is the offer, so hold ≥ 2.5 s → on screen 4 s, fine.


## reference: on-camera-worked-example.md

# Worked example · video-script

## Real example — a 45-second coffee shop review clip

**Summary before writing:** viewer = people who work in the office area · by the end, they should know this shop is worth the queue · action = drop by and try it

```
HOOK    "กาแฟแก้วละ 120 บาท แต่คนยอมต่อคิว 40 นาที ผมเลยไปลองดูว่ามันดียังไง"
SETUP   "ร้านนี้เปิดมา 8 เดือน ไม่มีที่นั่ง ไม่มีป้ายใหญ่ มีแค่เคาน์เตอร์เล็ก ๆ" [หยุด]
BEAT 1  "จุดแรกที่ต่างจากร้านอื่นคือ เขาคั่วเมล็ดเองทุกสัปดาห์ กลิ่นแรงตั้งแต่หัวซอย"
BEAT 2  "แก้วนี้คือซิกเนเจอร์ ผมสัมผัสได้ถึงรสผลไม้ก่อนความขม [เน้น]ก่อนความขม ซึ่งหายาก"
BEAT 3  "จุดที่ควรรู้คือ คิวยาวจริงช่วง 8 โมงเช้า แนะนำไปหลัง 10 โมง"
PAYOFF  "คำตอบคือ คุ้มครับ ถ้าคุณเป็นแฟนกาแฟจริง แต่ถ้าแค่อยากได้คาเฟอีน เซเว่นหน้าปากซอยพอ"
CTA     "ใครไปแล้ว เมนูไหนดี คอมเมนต์บอกหน่อยครับ เดี๋ยวผมไปลองตาม"
```

Read aloud and timed at 43 seconds — pass · (example written by the team, not a script that was actually published)


## reference: on-camera.md


# Speaking Script

> **One rule of this skill:** write for the ear, not the eye — every line must survive being read aloud. The script is done when someone who did not write it can read it aloud once and sound like a person, not a document.

A finished script goes on to filming or video generation per [`clip-script.md`](clip-script.md) (shot list · captions · safe zones are there).

## When to use

- Clips where a person speaking to the camera is the main thing — review · storytelling · teaching · opinion · vlog · YouTube · spoken TikTok/ Reel · event host · voiceover for a clip
- Fixing a spoken script that reads like an article

## When **not** to use

| Task | Use |
|---|---|
| Short ad clip led by the picture (product · demo · understandable with sound off) | `video-script` |
| Minute-by-minute live selling | `sales-copy` |
| Subtitles · on-screen text · safe zone | `video-script` section caption rules |
| Speech for a meeting/stage presentation with slides | `slide-deck` + speaker notes |
| Make audio from a script without recording it yourself (text-to-speech) | `video-editing` part `narration-th` · write the script here first, then pass it on |

---

## Workflow

0. **Watch what works first** — do this when the niche or format is new and no proven script of the series exists: find 3–5 clips in the same niche and format that perform (views/comments relative to the account size), write 1 line per clip on *why people keep watching* (the hook sentence · how fast the point starts · what keeps it open) · save links beside the script file · **these are a bar to clear, not a script to copy** — same lesson as `image-generation` step 0
1. **One takeaway, one audience, one action** — sentence 1: who is the viewer, and what do you want them to know, feel or do when the clip ends · if you cannot write it in 1 sentence, it is 2 clips
2. **Write the hook as the first spoken sentence** — patterns in the section Hook patterns below · no "สวัสดีครับ วันนี้จะมา…" (Hello, today I will…) — the hook must carry the reason to stay
3. **Beat sheet** — hook → setup (why listen · 1–2 sentences) → beats with 1 idea each → payoff (answers what the hook promised) → a single call to action · a 30–60 second clip needs only 3–5 beats
4. **Write spoken Thai** — rules below · short lines broken at breathing points, never paragraphs like an article (the eye reads faster than the mouth speaks) · read every line aloud as you write it
5. **Time it with a stopwatch, not a word count** — read the whole script aloud once at show pace and time it · over time → cut the last beat first · everyone speaks at a different speed, so do not use someone else's words-per-minute figure
6. **Add delivery cues sparingly** — `[หยุด]` (pause) only where silence has an effect · `[เน้น]` (stress) only on the word whose sentence changes meaning if it is not stressed · put pictures/B-roll as a note beside the line, not written as a scene (scenes are the job of `video-script`)
7. **Read-aloud pass by someone who did not write it** (or record yourself and listen) — a spot where you stumble is a spot to rewrite, not a spot where "it will be fine when I really say it"

## Hook patterns (first spoken sentence)

The spoken-hook table and its rules live in [`video-script` → `references/hooks-and-example.md`](hooks-and-example.md), section Spoken hook patterns.

## Retention — keep them to the end

- **Open 1 loop** — say at the start what is waiting at the end of the clip ("สาเหตุที่แท้ เดี๋ยวบอกตอนจบ") · do not open more than 1 loop in a short clip
- **Signposts** — "จุดแรก…" "สำคัญสุดคือจุดถัดไป" the listener must always know where they are
- **Break the rhythm** — change the angle every 2–3 beats (from story, to a question, to a number)
- **The answer the hook promised must really arrive at the payoff** — a hook that does not pay out is clickbait, and viewers remember it and do not come back

## Spoken Thai — rules that differ from written language

| Before (written language) | After (spoken language) |
|---|---|
| เนื่องจากราคาสูงเกินไป ลูกค้าจึงไม่ซื้อ | แพงเกินไปครับ คนเลยไม่ซื้อ |
| วันนี้ผมจะมาอธิบายเกี่ยวกับ… | (cut it — go straight to the point) |
| ผลิตภัณฑ์นี้มีคุณสมบัติที่โดดเด่นคือ | ของชิ้นนี้ดีตรงที่… |
| ดังนั้น อย่างไรก็ตาม ทั้งนี้ | แล้ว · แต่ · ก็ (speech uses short connectors) |
| A long sentence with 3 stacked connectors | Split into short sentences, 1 point each |

- End with ครับ/ค่ะ consistently, matching the person (pick one style for the whole script — tie it to the brand in `brand-kit`, item Voice)
- **Do not cut function words until the line is curt** (rule 3 of `human-writing` applies to spoken scripts too) — cut descriptive sentences, not the connectors that make it understandable by ear
- Big numbers must be easy to say: "1,250,000 บาท" → write it in the script as "ล้านสองแสนห้า" — so the speaker does not have to convert it in their head mid-air
- Read every line aloud while you write — the eye cannot fix what the ear catches

## Check before sending

- [ ] The first sentence is a hook from the table, not a greeting
- [ ] Every line reads aloud without stumbling (someone who did not write it read it, or you recorded and listened)
- [ ] Timed for real and fits the second budget (write the measured time at the head of the script)
- [ ] At most 1 open loop, and the payoff pays out the answer the hook promised
- [ ] No written-language words (เนื่องจาก · ดังนั้น · อย่างไรก็ตาม · ทั้งนี้ · คุณสมบัติ — "because · therefore · however · in this regard · property")
- [ ] Numbers are written as spoken words, not Arabic numerals
- [ ] ครับ/ค่ะ and pronouns are the same throughout and match `brand-kit` if it exists
- [ ] Picture/B-roll notes are kept apart from spoken lines, not mixed

## Link to other skills

| Need | Use |
|---|---|
| Turn the script into a clip (shot list · subtitles · safe zone · editing tools) | `video-script` + `production-tools.md` |
| Pictures/scenes generated in the clip | `image-generation` |
| Language level and brand voice | `brand-kit` item Voice |
| Find reference clips for step 0 | `research-with-sources` (plugin `superuser`) |

## References

- [`references/on-camera-worked-example.md`](on-camera-worked-example.md) — open for a full 45-second coffee shop review script as a model
- [`references/sources-on-camera.md`](sources-on-camera.md) — where each rule comes from


## reference: production-tools.md

# Tools for turning a script into a clip

Open this file after you have the shot list from step 6 of `clip-script.md`, when you must choose what to edit with, how to add Thai subtitles, and how far music and fonts can be used · every item was checked against the official pages on 2026-10-23 · prices and terms change often, so for client work or ads, open the official pages again before sending · the label (our approach) marks a default the team chose itself, not a fact from a source

## 1 · Choose a tool

| Tool | Good for | Automatic Thai subtitles | Commercial use | Know before using |
|---|---|---|---|---|
| CapCut (mobile · desktop · web) | Short clips that must be done today · posting to TikTok | CapCut's Thai-language tool page says it can transcribe spoken Thai to text and export subtitles as an .srt file · the English page has no language list | The program itself is usable, but music, templates, and fonts in the app have conditions (section 2) | The right to use materials in the app is revocable |
| DaVinci Resolve 21 free version (Windows · macOS · Linux) | Serious editing, color correction, audio fixing · long clips | A secondary source says generating subtitles from audio belongs to the Studio version and Thai is not in the language list (not yet checked against the official manual) · use importing a corrected .srt instead | The product page does not mention this · read the license at install time (not yet checked) | The free version works with 8-bit video, at most 60 fps at 3840 × 2160 · DaVinci AI Neural Engine and hardware acceleration of H.264/H.265 are in the Studio version, priced $236 (down from $295) |
| HyperFrames (HeyGen's open source) | Clips written in HTML and CSS · having an agent build a batch from a template | No verified Thai transcriber · add subtitles from a corrected file | Apache-2.0 license, commercial use allowed · the fonts, music, and images you put in must be licensed by you | Needs Node.js 22 or later and FFmpeg · `npx hyperframes render` gives an MP4 file |
| Remotion | Clips written in React · repeating hundreds of clips from data | No verified Thai transcriber | Free for individuals · for-profit companies with at most 3 employees · non-profits · a trial period before commercial use · other organizations must buy a Company License | `npx remotion render <entry> <composition-id> <output>` · without `--codec` you get H.264 |

Remotion Company License prices: Creators $25 per seat per month · Automators $0.01 per render with a $100 monthly minimum · Enterprise starts at $500 per month

**Quick choice** (our approach)

- Making a single clip yourself for TikTok: CapCut finishes fastest
- Client clips or ads that go to several platforms: cut in the DaVinci Resolve free version, then use licensed music and fonts (sections 4 and 5)
- A short app demo or motion-text clip built from screens, with no new install: an HTML page with `window.seek(t)` rendered by `video-editing` `scripts/html_to_video.py` (Playwright + ffmpeg)
- Dozens of clips with the same look where price or text changes with data: use HyperFrames or Remotion · if the company has more than 3 employees and picks Remotion, put the Company License fee in the budget too

## 2 · CapCut: how far music, templates, and fonts can be used commercially

The binding contract is the CapCut Materials License Agreement, which users outside the US make with ByteDance Pte. Ltd. (last updated 2026-01-22) · the Terms of Service (last updated 2026-04-15) item 10 passes you on to this contract, and says it does not grant rights in the music and sound recordings in the app

| Item in the app | How far it can be used |
|---|---|
| Templates, stickers, fonts, general sound effects | Personal use, not commercial |
| Items with a commercial-use label (the contract calls them Dual Use Materials) | Commercial use only in the channels, period, and territory the contract states |
| A clip that mixes the 2 kinds above | The whole clip is usable for personal use only |
| Regular library music (Sounds) | Usable when the clip is personal work for entertainment, not commercial |
| Commercial Sounds | The clip can be shared only in CapCut · TikTok · TikTok for Business · posting elsewhere needs separate permission from the rights holder |

(our approach) For client work or ads, use CapCut only as an editing program, and take music, fonts, and images from sources that have a license file (sections 4 and 5) · if another CapCut page says something different from the contract, follow the contract

## 3 · Export settings per platform

Starting sizes are in `campaign-set`, and for safe areas look up live from the platform's guide (links in `references/platform-sizes.md` · section 7 is the neutral export setting that works everywhere: sRGB · H.264 MP4 · 30 fps · AAC audio) · this table says only where to set things

| Sending to | Settings |
|---|---|
| TikTok · Reels · Shorts | 1080 × 1920 (9:16) · 30 fps · MP4 H.264 with AAC audio · subtitles burned into the picture |
| YouTube landscape | 16:9, for example 1920 × 1080 · subtitles can be a separate .srt file (YouTube accepts basic SubRip, does not read styles, and it must be UTF-8) |
| Handing off to another editor | Source files · the .srt file · a music folder with licenses, named per `brand-kit` |

| Tool | Where to set it |
|---|---|
| CapCut | The Export button: resolution, frame rate, and file format (menu names in the latest version, not yet checked) |
| DaVinci Resolve | The Deliver page: Format MP4 · Codec H.264 (preset names in version 21 not yet checked) |
| HyperFrames | `npx hyperframes render` gives an MP4 · for how to set the frame size see the project's docs (not yet checked) |
| Remotion | Set `width` `height` `fps` `durationInFrames` in `<Composition>` · without `--codec` you get H.264 |

## 4 · Thai subtitles: fonts and line length

- **Line length, reading speed, time per subtitle, and where to break lines** use the Caption and on-screen text rules table in `SKILL.md` in one place: at most 35 characters per line · at most 17 characters per second · do not break mid-word
- **HyperFrames and Remotion draw the picture with headless Chrome (no window),** so Thai CSS rules apply directly: set `lang="th"` and never `word-break: break-all`, per the HTML row in `human-writing` `references/thai-line-breaking.md`
- **Fonts with a clear license:** IBM Plex Sans Thai (the subtitle default, see `video-editing`) · Sarabun · Kanit · Noto Sans Thai are in the `ofl/` folder of google/fonts (SIL Open Font License: OFL) · OFL FAQ items 1.1 and 1.13 say it can be used in commercial work, and the pictures or videos made are not bound by OFL conditions · the ban is on selling the font file by itself
- **Fonts in the CapCut app count as CapCut materials** per item 10 of the Terms of Service, so commercial work can use only fonts with a commercial-use label, or OFL fonts you import yourself (how to import fonts in each app version, not yet checked)
- **Size and background:** at least 48 px on a canvas 1080 px wide, with a dark outline or a 60–70% solid box per `SKILL.md` · use Medium weight or heavier, because the heads of Thai letters in thin weights vanish when the video is compressed (our approach)
- **AI subtitles from every tool** must have names of people, brand names, prices, and numbers fixed by hand before export

## 5 · Music: simple rules

1. **The safest way:** use the music library of the platform you will post on, and use it only inside that platform · business accounts often get a smaller library than personal accounts (รอยืนยัน, per platform)
2. **Posting to several platforms or making ads:** use royalty-free music that you bought or downloaded with a license, and keep the license file in the project next to the music file, for example `music/licences/`, with a PDF or screenshot of the license, a link, the name of the account that bought it, and the date · royalty-free means you do not pay a fee every time you use it, not that it is free
3. Put the music name and license source in the `Music:` field of the script header in [shot-list-template.md](shot-list-template.md)
4. **Do not** pull popular music from YouTube or Spotify · crediting the music's owner does not replace a license · CapCut's Commercial Sounds cannot be used outside CapCut and TikTok

## Sources (checked 2026-10-23)

| Topic | Source |
|---|---|
| CapCut materials contract (ByteDance Pte. Ltd. · updated 2026-01-22) | capcut.com/clause/material-license-agreement |
| Terms of Service item 10 · no rights in music (updated 2026-04-15) | capcut.com/clause/terms-of-service |
| Thai transcription · .srt export | capcut.com/th-th/tools/video-to-text · capcut.com/th-th/tools/add-subtitles-to-video · the English page capcut.com/tools/auto-caption-generator does not state languages |
| DaVinci Resolve 21 free vs Studio · prices | blackmagicdesign.com/products/davinciresolve and the /studio page · commercial use of the free version: a search found a 2020 Blackmagic forum thread where staff answered that it is allowed, but the original could not be opened (403), so it is not yet checked |
| Generating subtitles from audio in Resolve | secondary sources (cined.com and a subtitle-tool maker's blog), not yet checked against the official manual |
| HyperFrames: Apache-2.0 (Copyright 2026 HeyGen, Inc.) · Node.js 22+ · FFmpeg · commands | github.com/heygen-com/hyperframes (LICENSE · README) |
| Remotion: free-use criteria · Company License · prices · render command · Composition props | github.com/remotion-dev/remotion/blob/main/LICENSE.md · remotion.pro/license · remotion.dev/docs/cli/render · remotion.dev/docs/composition |
| OFL fonts | github.com/google/fonts/tree/main/ofl (sarabun · kanit · notosansthai) · openfontlicense.org/ofl-faq |
| YouTube accepts .srt files | support.google.com/youtube/answer/2734698 |


## reference: shot-list-template.md

# Shot list and caption templates

## Script header

```markdown
# Clip — <campaign>-<id> (v<NN>)

Platform: <tt / ig reel / yt short / fb reel> · Canvas: 1080 × 1920 · Length: <s> · frames per second (fps): 30
Message (one sentence): <...>
Hook pattern: <show result / call out / problem / number / before-after / question>
One call to action (CTA): <...>
Style lock: <sheet + version> · Music: <track + licence source>
```

## Shot list

| # | Start–end (s) | Duration | Visual (what we see) | Camera / motion | On-screen text (TH) | Counted chars | Min s (÷17 captions · ÷12 marketing text) | Voice-over (line · start s) | SFX and music cues (what · at s) | Character (sheet) | Source (AI / shoot / stock / screen) | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0–3 | 3 | | | | | | | | | | |
| 2 | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | |
| 4 | | | | | | | | | | | | |

Sound columns: time each SFX to the action it belongs to (a click on the press, a whoosh on the cut), and put music changes on a cut. Sound design is part of the edit, so it is planned here, not added at the end.

Counted chars = Thai base characters (tone marks and above/below vowels not counted) plus spaces, digits and symbols. Captions that follow the voice-over: seconds = chars ÷ 17. On-screen marketing text: chars ÷ 12, min 1.5 s, offers ≥ 2.5 s.

## Per-shot brief (AI video tool)

```markdown
### Shot <n>
Subject:
Motion (what moves, speed):
Camera: static / pan left / push-in / orbit / handheld
Duration: <s> · Aspect ratio: 9:16
First frame:
Last frame (must match next shot's first frame):
Style block: <paste from style lock>
Negatives: text, logos, warped hands, extra objects, flicker
```

## Phone shoot notes

- Shoot vertical 1080 × 1920 or 4K vertical, 30 fps, lock exposure and focus on the product
- 3 takes per shot; 1 s of stillness before and after each take for clean cuts
- Natural window light from one side matches most style locks; turn off mixed-colour room lights
- Record room tone 10 s for audio clean-up

## SubRip Text (SRT) caption file example

```
1
00:00:00,000 --> 00:00:02,500
ร้อนแบบนี้ ต้องมัทฉะเย็น

2
00:00:05,000 --> 00:00:09,000
ซื้อ 1 แถม 1 · 1–12 เม.ย.

3
00:00:09,000 --> 00:00:12,000
แอด LINE @matcha26 รับโค้ด
```

Save as UTF-8 so Thai characters survive upload.

## Pre-publish checklist

- [ ] Frame 1 has movement or text — no logo intro
- [ ] Offer and CTA readable with sound off
- [ ] Every caption inside the safe zone and ≤ 17 chars/s
- [ ] Prices, dates, ID match the campaign card
- [ ] Music licence recorded
- [ ] Thumbnail / cover frame chosen and readable at small size


## reference: sources-clip.md

# Sources · video-script

Last checked 2026-10-06 · แหล่ง (caption and on-screen text rules): https://partnerhelp.netflixstudios.com/hc/en-us/articles/220448308 (Thai Timed Text Style Guide) · https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617 (durations) · Meta safe zone: https://www.facebook.com/business/ads-guide/update/image/instagram-story


## reference: sources-on-camera.md

# Sources · video-script

| Topic | Source |
|---|---|
| Spoken-sentence hook · open loop · signposts · payoff must pay out | General video-script writing practice the team uses — team experience, no official source (ยังไม่ได้ตรวจ) |
| Spoken language differs from written · do not cut function words · numbers written as spoken words | `human-writing` (plugin `superuser`) + the spoken-script rules in this file |
| Viewers decide in the first 3 seconds · watch with sound off | `video-script` (source checked 2026-10-06 there) |
