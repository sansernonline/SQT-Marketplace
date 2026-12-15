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
