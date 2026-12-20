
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
