# Asset rights for video and ads: music, images, fonts

Use when a video, ad or business-account post uses music, stock images, photos of people or fonts that you did not make. It says which source is safe for which use and what proof to keep. Platform rules change, so open the linked page again before a paid run.

Contents: 1 The widest safe rule · 2 Music by platform · 3 Creative Commons · 4 Images and people · 5 Fonts · 6 Evidence folder · Sources

## 1 · The widest safe rule

Use an asset only if you can name the licence, the licensor and the uses it allows (paid ad, organic post, other platforms, edits). If any of the three is unknown, replace the asset. "Royalty-free" alone is not a licence name: it only says you pay once, and the terms still decide what you may do.

For one job, ask 3 questions per asset:
1. Who is the rights holder, and who gave us permission?
2. Does the permission cover a business account or an ad, not only a personal post?
3. Does it cover this platform, this country and this length of time?

## 2 · Music by platform

| Platform | Safe source for a business | Rule to remember | Status |
|---|---|---|---|
| TikTok | Commercial Music Library (CML): pre-cleared, 1 million songs, free for businesses | Businesses cannot use the general music library for commercial use, and CML is meant for all commercial activity including organic posts. For sounds from other users or other licensed sounds, TikTok tells you to check with your own legal team | จากแหล่ง (TikTok Business Help Center, viewed 2026-11-29) |
| YouTube | Audio Library in YouTube Studio | Tracks are copyright-safe on YouTube and monetizable. A Creative Commons (CC BY) track needs credit to the artist in the video description. Only Audio Library tracks are known to YouTube as safe. "Royalty-free" tracks from other channels or libraries are not covered by YouTube | จากแหล่ง (YouTube Help, viewed 2026-11-29) |
| Meta (Facebook, Instagram) | Sound Collection | The Sound Collection page opened but showed no readable text. The rule for business accounts and ads is not confirmed (รอยืนยัน · agent: Meta Business Help Center text on music in ads and the Sound Collection terms) | รอยืนยัน |

Practical rules:
- A trending sound from the in-app picker on a personal account is not cleared for a shop account or an ad. Switch to the library for that platform or to a track you bought.
- A track cleared for YouTube is not automatically cleared for TikTok or Meta. The YouTube page speaks only about YouTube, and YouTube says it cannot give legal guidance for use off the platform. Ask the licensor before reusing it elsewhere.
- Music in a client ad: get the licence in the client's name or one that allows client work, and keep it with the files.

## 3 · Creative Commons (CC) licences

Creative Commons lets owners give set permissions. Read the element letters before using a track or photo.

| Licence | Credit needed | Commercial use | Edits allowed |
|---|---|---|---|
| CC BY | Yes | Yes | Yes |
| CC BY-SA | Yes | Yes | Yes, but share the new work under the same or a compatible licence |
| CC BY-ND | Yes | Yes | No, copy and share unchanged only |
| CC BY-NC | Yes | No | Yes |
| CC BY-NC-SA | Yes | No | Yes, same-licence sharing |
| CC BY-NC-ND | Yes | No | No, copy and share unchanged only |
| CC0 (public domain dedication) | No | Yes | Yes |

Source for the table: Creative Commons licence page (viewed 2026-11-29). For a shop or ad, "NC" (noncommercial) means do not use it. "ND" means no trimming, mixing under a voice-over, or cropping. When the credit is required, write it as the owner asks (title, author, link, licence) in the description or caption.

## 4 · Stock images and people

- Read the stock site's licence page for the exact asset type: ad use, print run limits, resale, use in a logo, and whether a person in the image may appear in a product ad. Rules differ by site and by tier (รอยืนยัน · agent: the licence page of the site the owner actually uses).
- A photo of a recognisable person needs written consent that names the use (ad, social, how long, where). Use the model release the stock site supplies, or the consent wording in `brand-kit` `references/style-lock-sheet.md` for AI variations.
- Never use a photo found by image search without a licence you can show. A credit line does not replace permission.
- For AI-made images, labels and platform limits are in `campaign-set` `references/ai-disclosure.md`.

## 5 · Fonts

Fonts are software with a licence. Use a Google Fonts family under the licence shown on its own page (most are SIL Open Font License; some are Apache 2.0 or the Ubuntu Font Licence), or a font you bought with a licence that covers the use (screen, video, print, ad). The font table and the question of embedding or printing are in `print-ready-files` `references/print-specs.md`. For video, remember that burned-in text counts as use of the font in a published file: keep the licence text with the project.

## 6 · Evidence folder

Keep one folder per job, named `rights/` next to the exports, with one row per asset in a list (CSV or table):

| Column | Example |
|---|---|
| Asset and where used | `cafe-reel-v03.mp4`, music, 0:00 to 0:30 |
| Source and link | TikTok CML, track page URL |
| Licence and allowed uses | CML, organic and paid on TikTok |
| Credit text if required | none |
| Date taken and by whom | 2026-11-29, designer |
| Proof file | screenshot, receipt, signed release |

Take a screenshot of the licence page on the day of use, since pages change. If a platform queries the post, this folder answers in minutes.

## Sources

- [TikTok for Business Help Center: About the Commercial Music Library](https://ads.tiktok.com/help/article/commercial-music-library?lang=en) · viewed 2026-11-29
- [YouTube Help: Use music and sound effects from the Audio Library](https://support.google.com/youtube/answer/3376882?hl=en) · viewed 2026-11-29
- [Creative Commons: About CC licences](https://creativecommons.org/share-your-work/cclicenses/) · viewed 2026-11-29
- [Facebook Sound Collection](https://www.facebook.com/sound/collection/) · opened 2026-11-29, no readable text (รอยืนยัน above)
