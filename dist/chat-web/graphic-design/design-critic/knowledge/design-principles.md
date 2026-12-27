# skill: design-principles

Use for a logo, banner or video, or to set type size, spacing, colours

# design-principles — what good looks like, per medium

> **One rule:** read the principle of the medium before you make anything, and judge the finished piece against it. A principle says what good looks like and why. It has no step order and no "who does it": steps live in the playbook, how-to lives in the skills.

> **Every design, every medium, no exceptions:** it passes superuser `design-gate/no-ai-look` before it is sent. That means the eye gate by a fresh `design-critic`, and a `no-ai-look:` line in the answer. A medium's principle file can add rules, but it never waives this one. For common AI tells in graphics (glow blobs, orbit rings, floating glossy tiles, placeholder screens, nothing crossing an edge) and their fixes, see [`poster.md`](../../skills/design-by-type/references/poster.md) section "Gradient poster with a device hero, without the AI look".

The same 3 layers apply to every plugin; the shared table and the principles for every job are in `superuser:work-principles`.

The 3 layers (principle · skill · playbook), which layer a sentence belongs to, and the rule that a playbook never repeats how-to: `superuser:work-principles` section "3 layers, one job each". The general design principle is superuser `design-gate/parts/design-method/guide.md` (12 steps); per medium, see the table below.

## Principles sorted by category

[`references/principles-map.md`](references/principles-map.md) sorts every principle into 3 layers (elements · organising principles · medium rules), shows how much each matters per medium, and points to its detail; open it when the question is "what are the principles of design" or covers several media. The order of work from the first thought to finished files is [`design-by-type/references/thinking-to-finished.md`](../../skills/design-by-type/references/thinking-to-finished.md).

## Medium → principle → skills → playbook

| Medium | Principle file | Main skills | Playbook |
|---|---|---|---|
| Logo · wordmark · brand mark · app-icon mark | [`references/logo.md`](references/logo.md) (8 researched principles, judge against these first) + [`design-by-type/references/logo.md`](../../skills/design-by-type/references/logo.md) (Beauty rules) + [`studio-logo-and-svg-craft.md`](../../skills/design-by-type/references/studio-logo-and-svg-craft.md) (parametric geometry + 16–256 px PNG visual loop) + [`meaning-first.md`](../../skills/design-by-type/references/meaning-first.md) + [`geometric-frame.md`](../../skills/design-by-type/references/geometric-frame.md) | `design-by-type` · `brand-kit` · `icon-design` | `design` · `brand-setup` |
| Web page · app screen | `software-development:ui-craft` (the web points in `principles-map.md` section 5.4) | `software-development:ui-craft` | — |
| Packaging · label | `print-ready-files` [`label-packaging.md`](../../skills/print-ready-files/references/label-packaging.md) + `principles-map.md` section 5.7 | `print-ready-files` | `print-job` |
| Signage | `principles-map.md` section 5.8 (no medium file yet) | `print-ready-files` | `print-job` |
| Poster · flyer · key visual | [`design-by-type/references/poster.md`](../../skills/design-by-type/references/poster.md) | `design-by-type` · `print-ready-files` | `design` |
| Banner · social post · ad | [`design-by-type/references/banner.md`](../../skills/design-by-type/references/banner.md) | `design-by-type` · `campaign-set` · `copy-claims-check` | `design` · `campaign` |
| Word/PDF cover · slide deck | [`document-cover.md`](../../skills/design-by-type/references/document-cover.md) · [`slides.md`](../../skills/design-by-type/references/slides.md) | `design-by-type` · `brand-kit` | `design` |
| Print files · ownership and licences of design work | [`references/print-and-rights.md`](references/print-and-rights.md) | `print-ready-files` · `brand-kit` | `design` · `brand-setup` |
| Icons · favicon · app icon | [`references/icon.md`](references/icon.md) (+ [`references/logo.md`](references/logo.md) for the mark on an app icon) | `icon-design` | `design` |
| Short video · Reels · TikTok · ads | [`references/video.md`](references/video.md) + [`studio-video-audio-craft.md`](../../skills/video-editing/references/studio-video-audio-craft.md) | `video-script` · `video-editing` · `video-editing` part `narration-th`| `video` |
| Long video (tutorial · review · interview · narrated presentation) | [`references/long-video.md`](references/long-video.md) + [`studio-video-audio-craft.md`](../../skills/video-editing/references/studio-video-audio-craft.md) | `video-script` · `video-editing` · `video-editing` part `narration-th` | `video` |
| Audio (sonic logo · jingle · voice-over · podcast) | [`references/audio.md`](references/audio.md) + [`studio-video-audio-craft.md`](../../skills/video-editing/references/studio-video-audio-craft.md) | `video-editing` part `narration-th` · `video-script` · `video-editing` · `brand-kit` | `video` · `brand-setup` |
| Motion graphics · animated logo | [`video-editing/references/motion-twelve-principles.md`](../../skills/video-editing/references/motion-twelve-principles.md) | `video-editing` | `video` |
| Character or animal animation (walk, breathe, react) | [`references/character-animation.md`](references/character-animation.md) + [`motion-twelve-principles.md`](../../skills/video-editing/references/motion-twelve-principles.md) | `creature-animation` · `image-generation` · `video-editing` | `animation` |
| YouTube thumbnail | [`references/thumbnail.md`](references/thumbnail.md) | `design-by-type` | `image-series` |
| Product images (Shopee · Lazada · TikTok Shop) | [`references/product-images.md`](references/product-images.md) | `marketplace-product-images` · `image-generation` | `image-series` |
| LINE stickers · rich menu | [`references/line.md`](references/line.md) | `line-design`| `image-series` |
| A set of AI images | general method steps 5, 7, 8 | `image-generation` · `brand-kit`| `image-series` |
| A brand kit · tidying brand files | general method + logo principle | `brand-kit` (`references/file-organize.md` for files) | `brand-setup` · `asset-cleanup` |

## Clean level per medium

Pick the level per superuser `design-gate` part `clean-by-job` and write it in the brief. The medium's own principle file still wins where it is stricter.

| Medium | Level | What it allows |
|---|---|---|
| Poster · flyer · key visual · banner · social post · ad · YouTube thumbnail · video cover | 3 · expressive | Decoration, bold colour and depth are welcome, but everything leads to 1 focal point (`A1 No focal point` in the flaw list is the failure) |
| Word/PDF cover · slide-deck cover · company profile · brand kit pages | 2 · clean + 1 highlight | One standout piece (a colour band, a real product image, a big number); the rest follows the 8 clean principles |
| Slides that inform · document diagrams · LINE rich menu | 1 · full clean | The 8 clean principles in full; depth stays as soft shadows and tints, decoration goes |

Logos, icons, product images on marketplaces and audio follow their own principle files; the clean level does not apply to them.

Every static visual also sits on the craft basics in the part [`design-fundamentals`](parts/design-fundamentals/guide.md): content ladder, grid, type scale, colour roles, form and rhythm (shape, proportion, repetition, figure-ground), and the named flaw list the critic uses.

Every medium also follows the general method (`design-method`): the 7-field `เนื้อหา:` brief first, live references, 3 directions that differ, one language per piece, real-use test, a fresh critic. Before any piece ships, the critic checks it with `design-review` against the medium's principle file.

## Adding a medium

Follow `superuser:work-principles` section "Adding a principle" (format and source rule), then add 1 row to the table above.

## Check before done

- The principle file of the medium was opened before making, and the critic judged against it
- A critique of a static visual names each flaw by its code and name from [`flaw-taxonomy.md`](parts/design-fundamentals/references/flaw-taxonomy.md) (for example `A1 No focal point`), so the next round can check the same items
- The `work-principles` checks also hold (see `superuser:work-principles` section "Check before done")


## reference: audio.md

# Principle · Audio (brand and content sound: sonic logo, jingle, voice-over, podcast)
> Listeners should recognise the brand by sound, hear speech clearly, get steady volume, and carry no copyright risk.

## What good work looks like
1. **Brand sound is recognisable and distinct.** A distinctive sound tells the brand even with no screen. In Ipsos research on 2,000 ads, brand sound drew attention better than the logo, slogan and mascot. · Check by ear: play the sound with no picture to someone outside the team. Can they guess the brand, and does the sound fit the set personality? (S1, S2, S3)
2. **Use the same sound at every touchpoint.** Consistency across channels decides whether a sonic brand works. Tempo or energy can change per channel, but the musical root must stay the same. · Check by ear: play the sounds from a clip, an ad, hold music and a podcast back to back. They must sound like one brand. (S1, S3, S2)
3. **Clear speech comes before music.** Music and background sound must be clearly quieter than speech (numbers in skill `video-editing` step 5, "Music and SFX under the voice"). Hard-to-hear audio also makes the speaker look less credible. · Check by ear: listen on a phone speaker in a noisy place. You should catch every word without raising the volume. (S4, S5, S6)
4. **Measure loudness as people hear it, in Loudness Units relative to Full Scale (LUFS), not by peak level, and match the target each platform publishes.** The target numbers are in `video-editing`. · Check by ear: read the whole-episode value from a meter and compare it with the published target of the channel you will publish on. (S7, S8, S9, S10)
5. **Leave headroom so sound does not distort, and keep every episode near the same loudness.** True peak should not exceed −1 decibel true peak (dBTP). All episodes, including inserted ads, should sound about equally loud so listeners never reach for the volume. · Check by ear: play two episodes back to back, then an inserted ad. No part should be clearly louder or quieter than another. (S7, S8, S9, S10)
6. **Use only music and sound you have the right to use.** Music without rights gets a clip claimed or muted, and Thai copyright law protects musical works (Thailand only). · Check by ear: every track in the clip has proof of rights (a licence or a free library) stored with the work file. (S11, S12, S13, S14)

## Common mistakes
- Using a famous song from the web "just a short bit" → Content ID claims it, and the clip is muted, blocked or cannot earn money. (S11, S12, S14)
- Background music as loud as the speech → it covers the content, and listeners with hearing loss cannot follow. (S4, S5)
- Making it as loud as possible to "beat" other channels → the platform turns it down itself, leaving flat, distorted sound. (S7, S9, S10)
- Using a television loudness target for a mobile podcast → the sound is too quiet and hard to hear where there is noise. (S10, S8)
- Each department picks its own sound with no shared direction → the brand sound scatters and is not remembered. (S3, S1)
- A sonic logo so long or complex that you must hear it to the end to know the brand → too slow for feeds and short ads. Keep it to about 2–3 seconds (a long version up to about 5 seconds, short cues 1–2 seconds); there is no formal standard, these are the lengths sound-branding studios use. (S3, S15, S16)

## Use with
skills: `video-editing` (`references/studio-video-audio-craft.md` and `scripts/audio_mix_duck.py` for two-pass linear `loudnorm`, `highpass=f=80` + `sidechaincompress` music ducking, and verified ITU-R BS.1770 / EBU R128 platform targets) · `video-editing` part `narration-th` · `video-script` · `brand-kit` · playbook: `brand-setup` · `video` · `campaign`

## Sources (checked 2026-11-27)
- S1 · How sonic branding builds a deeper connection, Kantar · https://www.kantar.com/Inspiration/Brands/How-sonic-branding-builds-a-deeper-connection-with-your-audience · Supports: consistency across contexts; jingle and voice-over help recall
- S2 · Invest in sonic branding to boost consumer recall, YouGov · https://yougov.com/articles/40973-invest-sonic-branding-boost-consumer-recall-and-re · Supports: Ipsos found brand sound 8.53 times more powerful than visual symbols
- S3 · The incredible invisible power of sound, The Marketing Society · https://marketingsociety.com/think-piece/incredible-invisible-power-sound · Supports: Ipsos 2,000 ads; consistency across touchpoints; a sonic logo can convey the brand in under 3 seconds
- S4 · Understanding SC 1.4.7 Low or No Background Audio, W3C · https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio · Supports: background sound must be quieter than clear speech
- S5 · Good Sound, Good Research (Newman and Schwarz), USC · https://today.usc.edu/why-we-believe-something-audio-sound-quality · Supports: poor sound lowers credibility
- S6 · Auphonic, loudness targets for mobile audio, podcasts, radio, TV · https://us.auphonic.com/blog/2013/01/07/loudness-targets-mobile-audio-podcasts-radio-tv/ · Supports: loudness that is too low makes speech hard to hear in noise
- S7 · EBU R 128, Wikipedia (summary of the EBU standard) · https://en.wikipedia.org/wiki/EBU_R_128 · Supports: EBU loudness target and peak ceiling
- S8 · EBU R 128 s2 (streaming), European Broadcasting Union · https://knowledgehub.ebu.ch/files/live/sites/tech/files/shared/r/r128s2.pdf · Supports: stream to the loudness target and carry correct loudness metadata; mobile devices have more noise
- S9 · LUFS and LKFS FAQ for podcasters, Podnews · https://podnews.net/article/lufs-lkfs-for-podcasters · Supports: Apple/YouTube/Spotify loudness targets and true peak (article from 2018; check current targets before use)
- S10 · Mastering for streaming platforms, iZotope · https://www.izotope.com/en/learn/mastering-for-streaming-platforms.html · Supports: match each platform's target
- S11 · Learn about copyright claims, YouTube Help · https://support.google.com/youtube/answer/6013276 · Supports: Content ID; mute, trim or replace with the Audio Library
- S12 · Restrictions on claimed music, YouTube Help · https://support.google.com/youtube/answer/6364458 · Supports: monetise or block as the rights owner decides; ask permission before use
- S13 · Copyright brochure (กรมทรัพย์สินทางปัญญา, Department of Intellectual Property), Naresuan University · https://www.dtt.nu.ac.th/documents/patent/subtype3/Copyright_brochure.pdf · Supports: musical works are protected automatically and need permission; พ.ร.บ.ลิขสิทธิ์ พ.ศ. 2537 (Copyright Act B.E. 2537)
- S14 · Audio copyright claims, Adobe Stock · https://stock.adobe.com/uk/audio-copyright-claims · Supports: even stock music can get a Content ID claim; keep the licence code
- S15 · What is sonic branding, part 2, Listen (sound-branding studio, 2023) · https://wearelisten.com/what-is-sonic-branding-pt-2 · Supports: "An audio logo is generally very short in length, running 2-3 seconds"; textural logos 1–2 seconds · viewed 2026-12-03
- S16 · Sonic identity, Wubble brand-kit docs · https://wubble.ai/docs/studio-tools/brand-kit/sonic-identity · Supports: audio logo "typically 2-5 seconds"; full 3–5 s, short 1–2 s, minimal under 1 s · viewed 2026-12-03
- S17 · FFmpeg `loudnorm` and `sidechaincompress` filter docs · https://ffmpeg.org/ffmpeg-filters.html#loudnorm · Supports: two-pass linear EBU R128 loudness normalization and automatic voice-over ducking · checked 2026-12-21
- S18 · Spotify for Artists Loudness Normalization & Apple Podcasts Audio Requirements · https://support.spotify.com/us/artists/article/loudness-normalization/ · https://podcasters.apple.com/support/893-audio-requirements · Supports: platform targets (−14 LUFS Spotify/YouTube, −16/−19 LKFS Apple Podcasts, −1 dBTP) · checked 2026-12-21


## reference: character-animation.md

# Principle · Character and animal animation
> A character must look as if it has weight, stands on the ground and moves its own body, from the first frame to the last.

## What good work looks like
1. **A planted foot does not move.** While it carries weight the foot stays on one spot and the body passes over it. Viewers notice even very small slides and prefer clips where they are fixed. · Check by eye: put a finger on one planted paw and step through the frames. The floor and the paw move together. (S1, S2, S3)
2. **Weight goes to the standing leg.** Hips and shoulders rise, sink and lean as the load passes from leg to leg; a body that glides level looks weightless. · Check by eye: hide the legs. You can still tell when each step lands. (S4, S5, S6)
3. **Movement eases in and out.** Few things in nature start or stop at once, so the spacing between frames grows and shrinks. · Check by eye: step through one lift and one landing. The first and last frames of the move are close together. (S7, S8, S9)
4. **Loose parts follow late.** Ears, tail, belly and fur are led by the body, trail it and settle after it. · Check by eye: when the body changes direction, the tail tip changes last. (S7, S10, S11, S12)
5. **The feet fall in the real order of that animal.** A walking cat goes right hind, right fore, left hind, left fore, with 2 or 3 feet on the ground. · Check by eye: write down the landing order over one cycle and compare it with a real clip of that animal. (S5, S6, S13)
6. **Joints travel on curves.** Living things move in arcs; a paw on a straight line looks like a machine. · Check by eye: mark one paw in every frame of a step. The marks make a smooth curve with no corner. (S7, S8, S14)

## Common mistakes
- Moving cut-out pieces of a still picture to make it walk → the head floats and the feet look stuck on. Moving layers only suits a character that stays in place. (seen 2026-12-25, owner: "หน้าลอยมาก เท้าก็ดูปลอมๆ")
- Real eyes and fur on cartoon proportions → frightening instead of cute. (seen 2026-12-25, owner: "มันดูน่ากลัว")
- Hiding a jerky move with blur or more frames per second → the jolt is still there. Fix the path first. (seen 2026-12-25)
- Judging motion from one good still → it can only be judged from a sheet of frames that covers a full step, and from the clip.

## Use with
skills: `creature-animation` · `image-generation` (`soft-real` still) · `video-editing` for sound, text and export ([`motion-twelve-principles.md`](../../../skills/video-editing/references/motion-twelve-principles.md)) · principle: [`video.md`](video.md) for the clip around the character · playbook: `animation`

## Sources (checked 2026-12-25)
- S1 · Footskate Cleanup for Motion Capture Editing, Kovar, Schreiner, Gleicher, 2002 · https://research.cs.wisc.edu/graphics/Gallery/kovar.vol/Cleanup · Supports principle 1
- S2 · Perceptual evaluation of footskate cleanup, Pražák, Hoyet, O'Sullivan, 2011 · https://diglib.eg.org/items/74844741-a900-4f91-886f-b89bf331cf98/full · Supports principle 1 (viewers saw slides under 21 mm in most conditions; measured on human figures)
- S3 · Motion clean-up and physical realism, 2025 · https://www.arxiv.org/pdf/2601.19036 · Supports principle 1
- S4 · Quadruped walk tutorial, Autodesk 3ds Max 2011 help · https://download.autodesk.com/us/3dsmax/2011/help/files/WS1a9193826455f5ff-e569a012180ce589114c1.htm · Supports principle 2
- S5 · How to Animate a Quadruped Walk Cycle, Animation Mentor, 2025 · https://www.animationmentor.com/blog/tutorial-how-to-animate-a-quadruped-walk-cycle/page/43 · Supports principles 2, 5 (hind legs lead the front legs)
- S6 · Cat locomotion and the centre of mass, J. R. Soc. Interface, 2020 · https://pmc.ncbi.nlm.nih.gov/articles/PMC7536050 · Supports principles 2 (sideways sway like an inverted pendulum), 5
- S7 · Principles of Traditional Animation Applied to 3D Computer Animation, John Lasseter, 1987 · https://www.evl.uic.edu/aej/527/papers/lasseter.pdf · Supports principles 3, 4, 6
- S8 · Animation principles, University of Washington · https://courses.cs.washington.edu/courses/cse557/06wi/lectures/animation.pdf · Supports principles 3, 6
- S9 · Lessons from Traditional Animation, University of Illinois Chicago · https://www.evl.uic.edu/aej/527/lecture04.html · Supports principle 3
- S10 · How to Animate Secondary Motion, Animation Mentor, 2026 · https://www.animationmentor.com/?p=94905 · Supports principle 4
- S11 · Spring Operators for Tail, Ear, and Belly, Autodesk Softimage 2014 help · https://download.autodesk.com/global/docs/softimage2014/en_us/files/char_rig_SpringDrivenRigControls.htm · Supports principle 4
- S12 · Secondary Motion, SideFX Houdini help · https://www.sidefx.com/docs/houdini/character/kinefx/secondarymotion.html · Supports principle 4
- S13 · Footfall sequence in a primate and a cat, PLOS ONE, 2014, figure 1 · https://pmc.ncbi.nlm.nih.gov/articles/PMC4100729/figure/pone-0101758-g001 · Supports principle 5
- S14 · Principles of Traditional Animation, ACM SIGGRAPH Education · https://education.siggraph.hosting.acm.org/static/HyperGraph/animation/character_animation/principles/prin_trad_anim.htm · Supports principle 6


## reference: icon.md

# Principle · Icons
> An icon must let people grasp its meaning and recognise the app at a glance, at every size, in every theme, wherever it appears.

## What good work looks like
1. **One icon, one idea, with as few shapes as possible.** Too much detail confuses and becomes unreadable when small. · Check by eye: shrink it to half size. Can you still tell at once what it is? (S1, S2, S3, S8, S9)
2. **The whole set must look like one hand.** Equal stroke weight, corners, level of detail and viewpoint make a set look systematic. · Check by eye: line them all up in a row and squint. No icon may look heavier, lighter or rounder than the rest. (S1, S3, S8, S9)
3. **Use symbols people already know. Do not invent new ones.** Most icons have no standard meaning, and people read them from past experience. · Check by eye: hide the name and ask someone outside the team to guess. If they guess wrong or hesitate to tap, change the shape. (S1, S3, S4, S5, S8)
4. **Add a text label, except for icons known worldwide.** Most icons have no meaning everyone agrees on, and a text label clearly raises correct understanding in tests. · Check by eye: the label must always be visible, never hidden under a mouse hover. (S4, S5, S6, S8)
5. **Size and stroke weight must match the nearby text, and the icon must be centred by eye.** An icon that is heavy on one side looks tilted if you centre it by numbers. · Check by eye: put it beside text. The stroke is equally thick, it sits mid-line, and it does not look dropped or floating. (S1, S3, S7, S8)
6. **Stay clear when small, and make a separate small version when needed.** Thin strokes and fine detail vanish when scaled down, so small sizes should drop detail. · Check by eye: view it at the smallest real size (for example a 16 px tab) without zooming. The gaps between strokes must still show. (S2, S3, S8, S12)
7. **Usable by everyone: contrast, tap area and a description for screen readers.** A meaningful icon needs at least 3:1 contrast against its background (WCAG 2.2 criterion 1.4.11). Text inside an icon follows the text standard of 4.5:1. A tappable icon should have a tap area of about 44×44 pt (Apple) or 48×48 dp (Android), and never below 24×24 px (WCAG 2.2 criterion 2.5.8). · Check by eye: view it on both light and dark backgrounds, and check that an icon button has enough space around it for a finger. (S1, S3, S7, S8, S14, S15)
8. **App icons and favicons must survive cropping, theme changes and shrinking.** The system crops the image itself. On Android only the centre 66 of 108 dp is always visible, and dark or single-colour mode must still be recognisable as the same app. · Check by eye: try a circle crop and a rounded-square crop, and view light, dark and single-colour versions. The focal point must stay central and the icon must still read as the same one. (S2, S10, S11, S12, S13)

## Common mistakes
- Putting text, a command or the word "new" (ใหม่) into an app icon → hard to translate and read when small, looks cluttered and dates quickly. (S2)
- Using a photo, a screenshot or a mock UI (user interface) button as an app icon → detail is lost when small, and layers and themes cannot be separated. (S2)
- Hiding the label under a mouse hover, or relying only on an app-specific icon → people do not understand it, the function is overlooked, and it cannot be used on a touch screen. (S4, S5)
- Mixing icon sets from several sources with different stroke weight and corners → the screen looks unsystematic and visual weight scatters. (S1, S8, S9)
- Supplying an image already cropped to a shape, or adding shadows and effects inside the app icon → jagged edges, and it clashes with the system's own effects. (S2, S10)
- Using one single-colour favicon file for every theme and cramming in the full logo detail → it sinks on a dark-mode tab and turns muddy at 16 px. (S12, S13)

## Use with
skills: `icon-design` · `brand-kit` · principle: [`logo.md`](logo.md) for the beauty of the mark on an app icon · playbook: `design` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · Icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/icons · Supports principles 1, 2, 3, 5, 7
- S2 · App icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/app-icons · Supports principles 1, 6, 8 and the common mistakes
- S3 · Fluent 2 Iconography, Microsoft · https://fluent2.microsoft.design/iconography · Supports principles 1 (clarity), 2, 5, 6, 7
- S4 · Icon Usability, Nielsen Norman Group · https://www.nngroup.com/articles/icon-usability/ · Supports principles 3, 4
- S5 · Yes, Icons Need Text Labels, Nielsen Norman Group · https://www.nngroup.com/videos/icon-text-labels/ · Supports principles 3, 4
- S6 · How to Conduct Icon Usability Testing, CXL (cites UserTesting results) · https://cxl.com/blog/icon-usability-testing/ · Supports principle 4 (88/60/34%)
- S7 · Icons usage, IBM Carbon Design System · https://carbondesignsystem.com/elements/icons/usage/ · Supports principles 5, 7
- S8 · Iconography, Singapore Government Design System · https://designsystem.tech.gov.sg/foundations/iconography · Supports principles 1, 2, 3, 4, 5, 6, 7
- S9 · Iconography design, Morningstar Design System · https://design.morningstar.com/foundations/iconography?tab=Design · Supports principles 1, 2, 3
- S10 · Adaptive icons, Android Developers (Google) · https://developer.android.com/develop/ui/views/launch/icon_design_adaptive · Supports principle 8
- S11 · Icon design specifications, Google Play Console Help (Android Developers) · https://developer.android.com/distribute/google-play/resources/icon-design-specifications · Supports principle 8
- S12 · How to Favicon in 2023: six files, Evil Martians · https://evilmartians.com/chronicles/how-to-favicon-in-six-files-that-fit-most-needs · Supports principles 6, 8
- S13 · Building an adaptive favicon, web.dev (Google) · https://web.dev/articles/building/an-adaptive-favicon · Supports principle 8
- S14 · WCAG 2.2: 1.4.11 Non-text Contrast and 2.5.8 Target Size (Minimum), W3C · https://www.w3.org/TR/WCAG22/ · Supports principle 7
- S15 · Accessibility: touch targets, Material Design / Android Developers · https://developer.android.com/guide/topics/ui/accessibility/apps#large-controls · Supports principle 7


## reference: line.md

# Principle · LINE stickers and rich menu
> A sticker must show its emotion at a glance in a small chat window. A rich menu must let customers find and tap what they need at once.

## What good work looks like
### Stickers
1. **A clear emotion in a single image.** A sticker replaces a reply, and if people must think first, the chat stalls. [S1,S2,S4,S5] · Check by eye: shrink it to chat size. Can you still say at once whether it means "ดีใจ/เหนื่อย/ขอบคุณ" (happy / tired / thank you)?
2. **Short, large text with an outline.** Small text or text with no outline cannot be read when scaled down. [S1,S3,S4,S5] · Check by eye: shrink the image and read every word. The letters do not touch the image edge and do not blend into the character.
3. **Clean edges, readable on both light and dark backgrounds.** The chat background changes with the user's theme. [S3,S4,S6] · Check by eye: view the Light and Dark previews. There is no white fringe, no rough cut and no missing part.
4. **Each image fits a different situation.** Repetitive or uniform sets are rejected and nobody uses them. [S2,S3,S4] · Check by eye: lay the whole set out on one page. Each image answers a different emotion or chat beat, not just a colour change.

### Rich menu
1. **No more than 6 buttons.** More than that and people cannot find things. If there are many, group them and open a submenu. [R1,R2,R3,R4] · Check by eye: count the buttons. Close your eyes for 3 seconds, then look again. You must be able to say what is there.
2. **One key button stands out most.** If every button stands out, none does. [R1,R2,R3] · Check by eye: squint. The eye must go to the main button first (for example order or book).
3. **Short labels that say what the tap gets.** A broad word such as "แนะนำ" (recommended) says nothing. [R1,R2,R3,R5] · Check by eye: every label is a verb or a benefit of no more than a few words, in a language the customer can read, and the action name matches the label.
4. **Tap areas large enough and not touching.** Small targets cause missed taps and slow use. [A1,A2,A3] · Check by eye: on a real phone, each cell is at least about 1 cm wide (44–48 system units) and has a gap between cells.
5. **It looks tappable, plain, with strong contrast.** A busy background or many colours sink the text. [R1,R2,R4,A2] · Check by eye: no more than 2 fonts, 1–2 main colours, text clearly contrasting with the background, and the preview looks right on each device.
6. **Fresh and in context, not pure advertising.** An old menu, or one that only sells, makes people ignore or block it. [R2,R3,R5,R6,R7] · Check by eye: there is both a promotion button and a customer-help button (contact / opening hours), and the display period has not expired.

## Common mistakes
- Putting in 7+ buttons or emphasising every button equally → people cannot find things, tap wrongly and cannot tell what matters.
- A busy photo as the background with text on top → labels are unreadable and buttons do not look tappable.
- Vague labels or English-only labels → customers do not know what the tap gets, and do not tap.
- Long, small sticker text with no outline → unreadable when scaled down in chat.
- Images touching the edge, rough cuts, never tested on a dark background → edges are cut or lost in some themes and the set fails review.
- A whole set with one pose and only a colour or word change → boring from repetition and judged as lacking variety.

## Use with
skills: `line-design` · `brand-kit` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · How LINE Stickers Are Loved Across Asia, LINE Corporation · https://www.linecorp.com/pr/news/global/20260715/ · Items 1, 2
- S2 · Sticker Review Guidelines, LINE Creators Market · https://creator.line.me/en/review_guideline/ · Item 1 (use in real chat), 4 (variety)
- S3 · How to Make Custom Stickers (Thai), LINE Creators Market · https://creator.line.me/th/guideline/customsticker/detail/ · Items 2, 3, 4 (mix landscape and portrait)
- S4 · LINE sticker drawing tips, Clip Studio Art Rocket · https://www.clipstudio.net/drawing-tips/archives/175184 · Items 1, 2, 3, 4
- S5 · LINE sticker tips, pixivision · https://www.pixivision.net/en/a/5256 · Items 1, 2, 4
- S6 · LINE Creators help (Thai), LINE Corporation · https://help2.line.me/creators/web/categoryId/20002311/3/pc?lang=th · Item 3 (Light/Normal/Dark preview)
- R1 · Rich menu design (2024), Lステップ · https://linestep.jp/2024/01/10/lstep-richmenu-design/ · Items 1, 2, 3, 5
- R2 · LINE OA rich menu (2022), Lステップ · https://linestep.jp/2022/05/17/line-official-account-richmenu/ · Items 1, 2, 3, 6
- R3 · LINE Rich Menu blog, Cipher (Thailand) · https://www.cipher.co.th/en/blogs/line-rich-menu/ · Items 1, 2, 3, 6
- R4 · LINE Rich Menu templates, Canva · https://www.canva.com/ja_jp/create/line-rich-menu/ · Items 1, 3, 5
- R5 · Rich menus manual, LINE Official Account Manager · https://linebiz.com/jp-en/manual/OfficialAccountManager/rich-menus · Items 3, 5, 6
- R6 · Rich menus overview, LINE Developers · https://developers.line.biz/en/docs/messaging-api/rich-menus-overview/ · Item 6 (per-user menus)
- R7 · Improve UX with rich menus (archived 2018), Microsoft · https://learn.microsoft.com/cs-cz/archive/blogs/kenakamu/improve-ux-with-rich-menus-for-your-line-bot · Item 6
- A1 · Touch Target Size, Nielsen Norman Group (NN/g) · https://www.nngroup.com/articles/touch-target-size/ · Item 4
- A2 · Accessibility, Human Interface Guidelines (HIG), Apple · https://developer.apple.com/design/human-interface-guidelines/accessibility · Items 4, 5 (44 pt, spacing, colour contrast)
- A3 · Touch target size, Android Accessibility Help, Google · https://support.google.com/accessibility/android/answer/7101858 · Item 4 (48 dp, 8 dp apart)


## reference: logo.md

# Principle · Logos, monograms and app-icon marks
> A mark is one simple, distinctive shape that people can recall and redraw, that works in one colour, at its smallest size and among its real neighbours, and that has been refined by eye rather than left at its geometry.

Researched on 2026-12-15 after the Aurio owner turned down icon rounds that every AI critic had passed ("ไม่สวยซักอันเลย"). The 8 principles below are what professional designers (Rand, Chermayeff & Geismar & Haviv, Bierut, Airey, Draplin), type designers and the Apple, Google and Microsoft icon guides agree on. Judge a mark against them, not against a reviewer's liking. Every principle here keeps 3 or more independent sources (Haviv and Geismar work in one studio and count as one).

## What good work looks like
1. **One idea and one thing to remember.** A mark that can be described in one sentence and redrawn after a few looks gets recognised; every extra part is somewhere else for the eye to go and detail that dies when small. · Check by eye: describe the mark in one sentence with no "and"; count its main shapes (for example 1–3); someone who saw it for 10 seconds can sketch it from memory. (S1, S6, S8, S10, S13, S16)
2. **Simple and distinctive at the same time.** Simple shapes alone collide with marks that already exist, and that pairing is the hard part of the job. Distinctiveness comes from a proportion, a cut, an unusual join or the brand's own letters, not from adding parts. · Check by eye: put the mark among competitors and marks built from the same basic shape, names hidden; it must be told apart at once. (S1, S2, S7, S8)
3. **The mark does not have to show what the business sells.** Meaning is poured in by years of use (the Mercedes star, the Lacoste crocodile); the literal object of the trade (a gear, a globe, a gold bar) is what competitors reach for too. With no strong reason for a symbol, start from the name or its letters, and add one distinctive point. A hidden second meaning is a bonus only when the mark still works without it. · Check by eye: remove the hidden meaning and the mark still stands; ask of each literal object whether it is there because it is clever or because it is obvious. (S1, S3, S4, S8, S9, S11)
4. **Shape first, in one colour; colour and depth come last.** Colour, gradients and shading hide a weak shape, and a mark that only works with them is not a mark yet. A metallic colour such as gold reads best as a solid accent, not as a gradient over the whole mark (a foil letter in one corner of a card, S20). · Check by eye: render it solid black on white and solid white on black; both read. Strip every effect; the mark is still there. (S1, S6, S10, S12, S21)
5. **Legible at its smallest real size.** Hairlines, thin gaps and small parts vanish at favicon and home-screen sizes, and high-contrast serifs (Didone, Bodoni) lose their thin strokes first. · Check by eye: view it at real pixels (for example 16, 32 and 64 px) on light and dark; counters stay open and nothing clots into a blob. Draw a heavier, simpler small version instead of shrinking the large one. (S1, S6, S11, S13, S16, S23)
6. **Refined by eye, not left at its geometry.** Eyes do not measure: a round shape looks smaller than a square one of the same height, a shape centred by its bounding box looks off-centre, a horizontal stroke looks heavier than a vertical one of the same width, and white on dark looks bolder than dark on white (one source, S27). A mark built from perfect circles and equal strokes looks tidy but unfinished. · Check by eye: round parts overshoot the guide lines slightly, the mark is centred by its visual mass (a touch above the geometric centre), curves meet without bumps, and the reversed version was checked on its own. A mark that mixes round and straight parts with no change from its construction grid has not been refined yet. (S24, S25, S26, S27, S28, S29, S30)
7. **Quiet beats loud.** Restraint reads as confidence and as premium: a mark with room around it, whose core shape needs no bevel, glow, sparkle, metallic sheen or frame inside the frame. In an app icon the platform adds its own light, shadow and corner mask, so the artwork bakes in none of them; a lit, shaded version for a hero sheet or a sign is added on top of a mark that already works flat (principle 4). · Check by eye: remove elements one at a time until removing one more breaks the mark; the app icon is one solid or softly graded field with one mark and space around it. (S2, S13, S18, S19, S20, S21)
8. **Judged where it will live, and only defensible options are shown.** A mark looks better alone on white than among neighbours. Professionals sketch widely, test the survivors in real use (home screen, browser tab, signage, dark backgrounds) and show only the few options (for example 1–3) they would defend, because a weak option on the table can still get picked. · Check by eye: put the mark in its real surroundings beside competitors; many rough ideas (for example 12 or more) were explored before one was polished; every option on the board is one the maker would choose. (S5, S6, S7, S10, S12)

## Common mistakes
- Several pictures in one mark with nothing single to remember → people cannot describe or redraw it. (S1, S11)
- Relying on shadow, gradient, metallic gold or 3D to look good → it falls apart in one colour, on a receipt printer and at small sizes. (S2, S12, S21)
- Looking good only on white → it fails on dark backgrounds and in dark mode. (S1, S6, S12)
- Didone hairlines kept at favicon size, counters that close up → the letter turns into a blob. (S13, S23)
- Drawing the trade's literal object (gold bars, gears, globes) because it is obvious → it looks like everyone else's and like clip-art. (S3, S11)
- Everything placed by numbers: circles stopping exactly on the guide, bounding-box centring, the same stroke width in every direction → tidy but lifeless. (S24, S27, S28)
- A box, rim or ring drawn inside an app-icon tile, or the full name set in the icon → a frame in a frame and text that cannot be read small. (S13, S14, S16)
- Polishing the first idea, or showing weak options next to strong ones. (S5, S6, S10)
- Picking by a reviewer's liking instead of these principles: Rand held that liking plays no part in what makes a mark identify. (S1)

## Use with
skills: `design-by-type` (`references/logo.md` for the route, `references/studio-logo-and-svg-craft.md` for parametric geometry via Shapely/fontTools/Inkscape and mandatory 16/32/64/256 px PNG visual loop — no freehand Bezier guesses, `references/polish.md` "Optical pass for marks" for principle 6, `references/first-look-score.md` for the check) · `icon-design` · `brand-kit` · principle: [`icon.md`](icon.md) for platform rules of app icons and favicons

## Sources (opened 2026-12-15 by the research agents; S1, S2, S10 and S27 rechecked by the lead the same day)
- S1 · Paul Rand, "Logos, Flags, and Escutcheons" (AIGA, 1991) · https://www.paulrand.design/writing/articles/1991-logos-flags-and-escutcheons.html · principles 1–5
- S2 · Sagi Haviv interview, Logo Design Love · https://www.logodesignlove.com/sagi-haviv-interview · principles 2, 7
- S3 · Sagi Haviv, "To Abstract or Not to Abstract", Print · https://www.printmag.com/featured/to-abstract-or-not-abstract/ · principle 3
- S4 · Sagi Haviv, "When to Wordmark?", Print · https://www.printmag.com/branding-identity-design/when-to-wordmark-2/ · principle 3
- S5 · Sagi Haviv, Logo Geek podcast · https://logogeek.uk/podcast/sagi-haviv/ · principle 8
- S6 · Tom Geismar, Logo Geek podcast · https://logogeek.uk/podcast/tom-geismar · principles 1, 4, 5, 8
- S7 · Tom Geismar, 99% Invisible "Making a Mark" · https://99percentinvisible.org/episode/making-mark-visual-identity-tom-geismar/ · principles 2, 8
- S8 · Michael Bierut, 99% Invisible transcript · https://99percentinvisible.org/episode/negative-space-logo-design-michael-bierut/transcript · principles 1, 2, 3
- S9 · Michael Bierut, It's Nice That · https://itsnicethat.com/features/michael-bierut-logo-design · principle 3
- S10 · David Airey, logo design tips · https://www.logodesignlove.com/logo-design-tips · principles 1, 4, 8
- S11 · David Airey, 10 tips from Logo Design Love (Peachpit) · https://www.peachpit.com/articles/article.aspx?p=2248905 · principles 3, 5
- S12 · Aaron Draplin design tips, Creative Market · https://creativemarket.com/blog/aaron-draplin-design-tips · principles 4, 8
- S13 · App icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/app-icons · principles 1, 5, 7
- S14 · Icon design specifications, Google Play · https://developer.android.com/distribute/google-play/resources/icon-design-specifications · common mistakes
- S15 · Adaptive icons, Android Developers · https://developer.android.com/develop/ui/views/launch/icon_design_adaptive · see `icon.md` principle 8
- S16 · Design guidelines for Windows app icons, Microsoft Learn · https://learn.microsoft.com/en-us/windows/apps/design/style/iconography/app-icon-design · principles 1, 5
- S17 · Chow Tai Fook identity, Lippincott · https://www.lippincott.com/work/chow-tai-fook/ · a monogram inside a frame taken from the trade's own object (the case `design-by-type` `geometric-frame.md` allows)
- S18 · Tiffany & Co. logo by Pentagram, Wallpaper · https://wallpaper.com/design-interiors/corporate-design-branding/tiffany-and-co-blue-box-logo-design · principle 7
- S19 · "Flashy isn't always fabulous", The Conversation (research on logo prominence) · https://theconversation.com/flashy-isnt-always-fabulous-why-luxury-brands-should-reconsider-displaying-their-logos-too-prominently-220815 · principle 7
- S20 · Revolut card by Blond, Dezeen · https://www.dezeen.com/2017/04/14/blond-design-minimal-back-bank-card-financial-services-startup-revolut/ · principle 7
- S21 · "Should I avoid gradient logos?", Cieden · https://cieden.com/book/atoms/logo/should-i-avoid-gradient-logos · principles 4, 7
- S23 · "Type in history: the Didones", Sessions College · https://www.sessions.edu/notes-on-design/type-in-history-the-didones/ · principle 5
- S24 · Overshoot (typography), Wikipedia · https://en.wikipedia.org/wiki/Overshoot_(typography) · principle 6
- S25 · Tobias Frere-Jones on type illusions, Print · https://www.printmag.com/featured/do-you-see-what-i-see-the-illusion-of-typeface-mechanics/ · principle 6
- S26 · Sketching, Glyphs app tutorial · https://glyphsapp.com/learn/sketching · principle 6 (curve handles, extremes)
- S27 · Optical adjustments in logo design, Logo Geek · https://logogeek.uk/?p=2617 · principle 6
- S28 · Balanced logos with optical alignment, Vectorseek · https://vectorseek.com/logo-design/how-to-create-balanced-logos-using-optical-alignment/ · principle 6
- S29 · Icon grid, Font Awesome blog · https://blog.fontawesome.com/icon-grid-ensures-consistent-design/ · principle 6 (key shapes of equal mass)
- S30 · "Is what I see what I get?", Typographica · https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design · principle 6
- S31 · W3C WCAG 2.2 Non-text Contrast (SC 1.4.11) · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html · principles 4, 5 (checked 2026-12-21)
- S32 · fontTools Documentation & Shapely Documentation · https://fonttools.readthedocs.io/ · https://shapely.readthedocs.io/ · parametric vector & glyph outline construction (checked 2026-12-21)


## reference: long-video.md

# Principle · Long-form video (tutorial, review, interview, narrated presentation)
> Viewers should know from the start what they will get, hear clearly, keep up with the story, and receive what the cover and title promised.

## What good work looks like
1. **Promise at the start, then deliver it.** Viewers drop off throughout a clip, so get to the core quickly, and the first 30 seconds must match what the title and cover say. · Check by eye: watch only the first 30 seconds. Can you say what the clip gives, and does it match the cover and title? (S1, S2, S3)
2. **Title and cover must be honest.** A title or cover that over-promises makes people feel tricked, and platforms treat it as a violation. · Check by eye: lay the title and cover beside the finished clip. Every promise must appear in the real clip. (S3, S4, S1)
3. **Split into short chapters that can be skipped and revisited.** Named chapters help people find the part they need, and learners take in content better when it is split into segments. · Check by eye: read the chapter list. Can you guess what each chapter covers, and does each one stand on its own? (S5, S6, S7)
4. **Cut what does not serve the story, and do not stretch the time.** Irrelevant pictures, sound and speech worsen learning, and research on tutorial videos found shorter clips hold viewers better (most viewers do not finish long clips). · Check by eye: go through it segment by segment and ask "if this part is cut, what does the viewer lose?" If nothing, cut it. (S6, S7, S2)
5. **Clear sound comes before pretty pictures.** Poor sound makes the speaker and the content look less credible, and background sound must be quieter than clear speech (numbers are in skill `video-editing`). · Check by eye: listen on headphones and a phone speaker. You should catch every word without raising the volume. (S8, S9, S6)
6. **On-screen text and captions help people follow, not repeat every word.** Captions help people with hearing loss, people who listen in another language and people who mute the sound. On-screen text should stress key words and not repeat the narration sentence by sentence. · Check by eye: watch with the sound off. Can you follow the story, and is the screen free of crowded text? (S10, S11, S6)

## Common mistakes
- Opening with a logo, a long greeting or the channel history before the content → viewers leave before they get the answer. (S1, S2)
- An exaggerated cover or title that is not in the clip → reach is cut or the clip is removed, and trust is lost. (S3, S4)
- Background music loud enough to cover speech → the speech is unintelligible, especially for people with hearing loss. (S9, S8)
- Posting a recorded lecture or old slides without re-editing → viewers drop off faster than with a clip planned for online. (S7)
- Placing text that repeats every spoken word and filling the screen with text → high cognitive load, and less is remembered. (S6)
- No captions at all, or unchecked automatic captions → viewers who mute and viewers with hearing loss cannot follow. (S10, S11)

## Use with
skills: `video-script` · `video-editing` · `video-editing` part `narration-th` · `design-by-type` · `brand-kit` · playbook: `video` (for sound, music and volume level see `audio.md` in the same folder)

## Sources (checked 2026-11-27)
- S1 · Measure key moments for audience retention, YouTube Help · https://support.google.com/youtube/answer/1715160 · Supports: look at the intro (viewers still watching after 30 seconds) and make the title and cover match the content
- S2 · About the ABCDs of effective video ads, Google Ads Help · https://support.google.com/google-ads/answer/14783551 · Supports: "Jump in", get to the core quickly
- S3 · Strengthening enforcement against egregious clickbait, Google (blog) · https://blog.google/intl/en-in/products/platforms/strengthening-enforcement-against-egregious-clickbait-on-youtube/ · Supports: a title or cover that does not match the clip makes viewers feel tricked
- S4 · Spam, deceptive practices and scams policies, YouTube Help · https://support.google.com/youtube/answer/2801973 · Supports: malicious clickbait in titles, covers and descriptions
- S5 · Use video chapters, YouTube Help · https://support.google.com/youtube/answer/9884579 · Supports: each chapter has a title and a preview, and can be revisited
- S6 · Research-based principles for designing multimedia instruction, Mayer (UNH) · https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf · Supports: coherence d 0.86, signaling 0.70, segmenting 0.67, redundancy 0.10, voice 0.74
- S7 · How video production affects student engagement, Guo, Kim, Rubin (ACM L@S 2014) · https://www.cs.rochester.edu/hci/pubs/pdfs/edX-MOOC-video-production-and-engagement_LAS-2014.pdf · Supports: 6.9 million sessions, shorter clips engage more (correlation, not cause and effect)
- S8 · Good Sound, Good Research (Newman and Schwarz), USC summary · https://today.usc.edu/why-we-believe-something-audio-sound-quality · Supports: poor sound makes the speaker and the research look less credible
- S9 · Understanding SC 1.4.7 Low or No Background Audio, W3C · https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio · Supports: background sound must be quieter than clear speech
- S10 · Add subtitles and captions, YouTube Help · https://support.google.com/youtube/answer/2734796 · Supports: wider audience, people with hearing loss, people who speak other languages
- S11 · Understanding SC 1.2.2 Captions (Prerecorded), W3C · https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html · Supports: captions include the speaker and important sounds


## reference: principles-map.md

# Principles map · categories, media and where each rule lives

Design principles sit in 3 layers. Layer 1 is what you make marks with. Layer 2 is how you arrange them. Layer 3 is what the medium forces. This file sorts the principles, says how much each matters per medium, and points to the file with the detail. It holds no detail itself. The order of work, from the first thought to finished files, is in `skills/design-by-type/references/thinking-to-finished.md`.

The split follows the Interaction Design Foundation (IxDF), which separates elements from principles ([S2]). Lists of art principles disagree with each other and one source says there is "little consensus" ([S21]), so this plugin fixes its own list and claims no authority for it. Numbers below are labelled examples with a source, not fixed values (owner rule 2026-12-07).

Short names for pointers: `fund/` = `principles/design-principles/parts/design-fundamentals/references/`; `dbt/` = `skills/design-by-type/references/`; `print/` = `skills/print-ready-files/references/`.

## Contents

1. [Layer 1 · Elements](#1-layer-1--elements)
2. [Layer 2 · Organising principles](#2-layer-2--organising-principles)
3. [Layer 3 · Medium rules](#3-layer-3--medium-rules)
4. [Matrix · how much each category matters per medium](#4-matrix--how-much-each-category-matters-per-medium)
5. [Distinctive principles per medium](#5-distinctive-principles-per-medium): 5.1 Logo · 5.2 Banner and ad · 5.3 Poster · 5.4 Web page · 5.5 Document cover and report · 5.6 Slides · 5.7 Packaging and label · 5.8 Signage · 5.9 Motion

## 1 Layer 1 · Elements

| Element | One line | Detail |
|---|---|---|
| Line | marks that divide, join or lead | `fund/form-and-rhythm.md` 6.6 |
| Shape and form | one dominant shape language per piece | `fund/form-and-rhythm.md` 6.1 |
| Space | empty area that groups and defines shapes | `fund/hierarchy-and-gestalt.md`, `fund/layout-grid.md` |
| Texture | surface quality, real or implied | `fund/form-and-rhythm.md` 6.9; print finish: `print/label-packaging.md` |
| Value and colour | value before hue, roles 60/30/10 | `fund/colour.md` |
| Type | body size, scale, pairing, Thai | `fund/typography.md` |
| Image | informative, one style across a set | `fund/form-and-rhythm.md` 6.10 |

## 2 Layer 2 · Organising principles

| Principle | One line | Detail |
|---|---|---|
| Hierarchy and focal point | one 1st item, then a clear 2nd and 3rd | `fund/hierarchy-and-gestalt.md`; `fund/form-and-rhythm.md` 6.4 |
| Contrast (CRAP) and grouping | difference signals rank, nearness signals relation | `fund/hierarchy-and-gestalt.md` |
| Scale contrast | a clear step between ranks | `fund/form-and-rhythm.md` 6.7 |
| Proportion | one base and one ratio; thirds and golden ratio are options, not laws | `fund/form-and-rhythm.md` 6.2; type scale `fund/typography.md` |
| Balance and alignment | symmetric or anchored asymmetric; shared edges | `fund/layout-grid.md` |
| Rhythm and repetition | regular units, one deliberate break | `fund/form-and-rhythm.md` 6.3 |
| Unity and variety | one whole, differences only with a job | `fund/form-and-rhythm.md` 6.5 |
| Movement and direction | plan the eye path from entry to action | `fund/form-and-rhythm.md` 6.6 |
| Figure-ground | the figure survives 1 colour, inverted, blurred | `fund/form-and-rhythm.md` 6.8 |
| Icon consistency | same icon, same meaning, one style | `fund/form-and-rhythm.md` 6.11 |
| Named flaws | 20 flaws in 5 dimensions, for review | `fund/flaw-taxonomy.md` |

## 3 Layer 3 · Medium rules

Viewing distance and glance time, format and safe zones, accessibility thresholds, behaviour over time, production limits. These live in the medium files, so one principle file can serve every medium.

| Medium | Where its rules live |
|---|---|
| Logo | [`logo.md`](logo.md) (principles) · `dbt/logo.md` (route) |
| Banner and ad | `dbt/banner.md` |
| Poster | `dbt/poster.md` |
| Web page and app screen | `software-development:ui-craft` |
| Document cover and report | `dbt/document-cover.md` |
| Slides | `dbt/slides.md` |
| Thumbnail | `dbt/thumbnail.md` |
| Logo device: geometric frame | `dbt/geometric-frame.md` |
| Packaging and label | `print/label-packaging.md` |
| Signage | no file yet; see 5.8 below |
| Motion | `skills/video-editing/references/motion-twelve-principles.md` |

## 4 Matrix · how much each category matters per medium

H = high, M = medium, L = low. These are judgements from the research (2026-12-14); a number in the reason is an example with a source. Columns: Logo · Banner · Poster · Web · Cover · Slides · Pack · Sign · Motion.

| Category | Logo | Banner | Poster | Web | Cover | Slides | Pack | Sign | Motion |
|---|---|---|---|---|---|---|---|---|---|
| Shape and form | H: the mark is a shape | M | M | L | L | L | H: pack form | M | M |
| Proportion | M: lockups | H: fixed ratios [S13] | H | M: breakpoints [S14] | H: grid, scale [S15][S27] | M | H: panels | M | M |
| Rhythm and repetition | L | M: series | H [S27] | M | H: modules | M | H: variant family | M | H: timing [S9] |
| Emphasis | M | H: glance [S13][S30] | H | H [S1][S3] | M | H | H: shelf | H | H: staging [S9] |
| Unity and variety | H | H: set | M | H [S17] | H | H | H: family | H [S18] | M |
| Movement and direction | L | M | H | H: scanning [S4][S28] | M | M | M | M: wayfinding | H |
| Scale contrast | M | H | H | H [S1] | H | H | H | H [S19] | M |
| Figure-ground | H [S20] | H | H | M | L | M | H | H | M |
| Texture | L | L | M | L | L | L | H: stock, finish | L | L |
| Image direction | L | H [S13][S29] | H | H [S29] | M | M | H | L | H |
| Icon consistency | M | L | L | H [S18] | M | M | M: symbols [S26] | H | L |
| Legibility thresholds | M | M | M | H [S7][S8][S10] | M | M | H: legal [S26] | H [S19] | H [S11][S12] |
| Type size by viewing distance | L | M | H | M | M | H | M | H [S19] | M |

Reading it: emphasis, unity and scale contrast are high nearly everywhere, so they stay in `design-fundamentals`. The medium-only highs (texture on packaging, thresholds on signage, timing in motion) belong in the medium files.

## 5 Distinctive principles per medium

Hierarchy, grid and colour roles apply everywhere and are not repeated here.

### 5.1 Logo
1. Figure-ground and negative space: it works in 1 colour, positive and negative ([S20], [S2]).
2. It survives shrinking. Example: Google asks for padding of 1/16 of the logo size, plus a 1:1 and a 4:1 landscape version ([S13]). So a logo needs a responsive family (`dbt/logo.md`).
3. Logos are exempt from WCAG non-text contrast, but the icon part of a mark used as a control is not ([S10]).
4. The same icons and style across all uses ([S17], [S18]).
5. Proportion of mark to wordmark: no source opened (ยังไม่ได้ตรวจ).

### 5.2 Banner and ad
1. Glance time: users skip what looks like an ad, so the message must be the first thing a skimmer takes ([S30]).
2. One focal subject, blank space under 80%, no collage, centred crop-safe subject ([S13]).
3. Format set, as an example: 1.91:1 (1200x628), 1:1 (1200x1200), 9:16 (900x1600), up to 5120 KB; keep logos and text away from borders ([S13]). Display campaigns are moving to Demand Gen per a search result, not opened; recheck before production.
4. Standard IAB sizes and file weight (ยังไม่ได้ตรวจ): the official table was not readable.
5. Motion must not carry the message alone. Auto-moving content over 5 seconds needs a pause control ([S11]); 3 flashes per second is the limit ([S12]).
6. One call to action (ยังไม่ได้ตรวจ): no opened source.

### 5.3 Poster
1. Viewing distance sets minimum type size. No poster source opened. The sign standard is a usable analogy only (see 5.8) ([S19]).
2. Scale contrast and rhythm are the main engine, as in the Tonhalle series ([S27]).
3. A single entry point, then a path (`fund/form-and-rhythm.md` 6.6) ([S22], [S4]).
4. Big shapes first, detail second; check with the blur test ([S3]).
5. Bleed, safe margin and resolution: `print/print-specs.md`.

### 5.4 Web page
Detail: `software-development:ui-craft`. Research points:
1. Scanning: F-pattern, layer-cake and spotted. Front-load key words and use visible headings ([S4], [S28]).
2. Hierarchy by scale, colour and grouping, at most about 3 sizes ([S1], [S3]).
3. Responsive: set breakpoints where the content breaks, not at device models; line length about 70-80 characters ([S14]). Apple: decide by available space, not device type ([S22]).
4. WCAG 2.2: text contrast 4.5:1, or 3:1 for large text ([S7]); non-text 3:1 ([S10]); pointer targets at least 24 x 24 CSS px ([S8]). Apple's 44 pt touch target (ยังไม่ได้ตรวจ).
5. Remove what competes with the essentials (Nielsen, aesthetic and minimalist design) ([S17]).
6. Progressive disclosure for dense screens ([S22]).

### 5.5 Document cover and report
1. Grid discipline: Müller-Brockmann, Grid Systems in Graphic Design (1981) ([S27]).
2. Type hierarchy from a modular scale tied to the body size ([S15]).
3. Baseline grid link between modular fields and body text (ยังไม่ได้ตรวจ).
4. Headings carry the reader in long text (layer-cake) ([S28]).
5. If read on screen, table and chart contrast must pass 4.5:1 and 3:1 ([S7], [S10]).
6. The cover keeps one focal element and one idea (`dbt/document-cover.md`).

### 5.6 Slides
1. The room sets the minimum text size (ยังไม่ได้ตรวจ): no slide source opened.
2. One idea per slide; reveal in steps (Apple progressive disclosure, adapted) ([S22]).
3. About 3 sizes ([S1]).
4. One system across the deck ([S17], [S27]).
5. Transitions are brief and purposeful, never the only carrier of information ([S16]).

### 5.7 Packaging and label
1. Brand block first, then cues that tell variants apart (vendor guide, summary text only; evidence mostly small lab studies per the summary) ([S25]).
2. Shelf position matters as much as the pack (ยังไม่ได้ตรวจ): source not read.
3. Regulation first: required content, net quantity, hazard symbols, barcodes ([S26]).
4. List the requirements before the graphics: structure, marketing, shelf life, logistics, legal ([S26]).
5. Branding states identity while the product stays the highlight ([S26]).
6. Packaging-specific minimum type: no source opened (ยังไม่ได้ตรวจ). Dielines and legal text: `print/label-packaging.md`.

### 5.8 Signage
No medium file yet. From the US Access Board guide to the ADA 2010 standard, 703.5, as an example only; Thai standards not checked (ยังไม่ได้ตรวจ) ([S19]):
1. Character height grows with viewing distance and mounting height. Example: mounted above 70 in up to 10 ft, 2 in at under 15 ft, plus 1/8 in per extra foot.
2. Stroke 10-30% of the height of "I"; width of "O" 55-110% of that height.
3. Light on dark or dark on light, non-glare finish. The standard gives no minimum contrast number, so aim higher.
4. Short words, with information revealed by distance (ยังไม่ได้ตรวจ).
5. One consistent icon system (`fund/form-and-rhythm.md` 6.11) ([S18]).

### 5.9 Motion
Detail: `skills/video-editing/references/motion-twelve-principles.md`.
1. The twelve principles of animation (Thomas and Johnston, 1981); staging links back to emphasis ([S9]).
2. Purposeful, brief and cancellable. Do not make people wait, and do not make motion the only channel ([S16]).
3. Safety: over 5 seconds of auto-moving content needs pause, stop or hide ([S11]); at most 3 flashes per second or below the area threshold ([S12]); avoid sustained oscillation near 0.2 Hz ([S16]).
4. Frame rate: 30-60 fps is typical for games on Apple platforms ([S16]).
5. Material 3 duration and easing values (ยังไม่ได้ตรวจ): the page did not load.

## Not confirmed
Lupton and Phillips chapter list · Material 3 layout and motion · IAB official sizes · poster and slide viewing distance · packaging shelf-impact numbers · Apple 44 pt target · Thai sign standards.

## Sources

All viewed 2026-12-14.

- [S1] Nielsen Norman Group, "Principles of Visual Design". https://www.nngroup.com/articles/principles-visual-design/ (viewed 2026-12-14)
- [S2] Interaction Design Foundation, "Design Principles". https://ixdf.org/literature/topics/design-principles (viewed 2026-12-14)
- [S3] Nielsen Norman Group, "Visual Hierarchy in UX". https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ (viewed 2026-12-14)
- [S4] Nielsen Norman Group, "F-Shaped Pattern of Reading". https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ (viewed 2026-12-14)
- [S7] W3C, WCAG 2.2 SC 1.4.3. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (viewed 2026-12-14)
- [S8] W3C, WCAG 2.2 SC 2.5.8. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (viewed 2026-12-14)
- [S9] Wikipedia, "Twelve basic principles of animation". https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation (viewed 2026-12-14)
- [S10] W3C, WCAG 2.2 SC 1.4.11. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (viewed 2026-12-14)
- [S11] W3C, WCAG 2.2 SC 2.2.2. https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (viewed 2026-12-14)
- [S12] W3C, WCAG 2.2 SC 2.3.1. https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html (viewed 2026-12-14)
- [S13] Google Ads Help, responsive display ads. https://support.google.com/google-ads/answer/9823397?hl=en (viewed 2026-12-14)
- [S14] web.dev, "Responsive web design basics". https://web.dev/articles/responsive-web-design-basics (viewed 2026-12-14)
- [S15] A List Apart, "More Meaningful Typography". https://alistapart.com/article/more-meaningful-typography/ (viewed 2026-12-14)
- [S16] Apple HIG, "Motion". https://developer.apple.com/design/human-interface-guidelines/motion.md (viewed 2026-12-14)
- [S17] Nielsen Norman Group, "10 Usability Heuristics". https://www.nngroup.com/articles/ten-usability-heuristics/ (viewed 2026-12-14)
- [S18] Nielsen Norman Group, "Icon Usability". https://www.nngroup.com/articles/icon-usability/ (viewed 2026-12-14)
- [S19] U.S. Access Board, ADA guide to signs. https://www.access-board.gov/ada/guides/chapter-7-signs/ (viewed 2026-12-14)
- [S20] Wikipedia, "Figure-ground (perception)". https://en.wikipedia.org/wiki/Figure%E2%80%93ground_(perception) (viewed 2026-12-14)
- [S21] Wikipedia, "Principles of art" (low authority). https://en.wikipedia.org/wiki/Principles_of_art (viewed 2026-12-14)
- [S22] Apple HIG, "Layout". https://developer.apple.com/design/human-interface-guidelines/layout.md (viewed 2026-12-14)
- [S25] MetrixLab, packaging design guide (vendor; summary text only). https://issuu.com/metrixlab/docs/2023_06_pact-suite_e-guide (viewed 2026-12-14)
- [S26] Wikipedia, "Packaging and labeling". https://en.wikipedia.org/wiki/Packaging_and_labeling (viewed 2026-12-14)
- [S27] Wikipedia, "Josef Müller-Brockmann". https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann (viewed 2026-12-14)
- [S28] Nielsen Norman Group, "Text Scanning Patterns". https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ (viewed 2026-12-14)
- [S29] Nielsen Norman Group, "Photos as Web Content". https://www.nngroup.com/articles/photos-as-web-content/ (viewed 2026-12-14)
- [S30] Nielsen Norman Group, "Banner Blindness". https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ (viewed 2026-12-14)


## reference: print-and-rights.md

# Principle · print files that survive the press, and rights settled before work starts
> Ask the printer before you design. Settle who owns the work in the quote. List every font, photo and AI part with its licence.

## What good work looks like
1. **Ask the printer first.** Size, bleed, file type, colour profile and finishing come from the shop that prints, because shops differ and few publish a profile. Check by eye: the brief has the shop's five answers before the page is set up (P1 step 1).
2. **Design to the real size plus bleed, with a safe margin.** Backgrounds run to the bleed edge; text and logos stay inside the cut line. Check by eye: the file is the trim size plus bleed on every side, and nothing important sits within the margin (P1 step 2).
3. **Match the colour space to the process.** Offset and digital press work want CMYK with ink limits; a print-on-demand service may ask for something else, so follow the service's own file spec. Check by eye: the file's colour space matches what the printer or service states, and the user was told when screen colours will print duller (P1 step 3).
4. **Proof before the run.** A PDF checked with tools and a physical or digital proof from the shop catch what the screen hides. Check by eye: a proof was requested before the real quantity (P1 steps 7–8).
5. **Settle ownership in the quote.** In Thailand a commissioned work belongs to the client unless agreed otherwise, and a staff designer owns work unless a written contract says so; a foreign client may expect the reverse. Check by eye: the quote says who owns the result, what source files are handed over, and whether the designer may show it (R1 section 1).
6. **List third-party parts with their licences.** Fonts, stock, icons and AI output carry their own licences, not the client's. Check by eye: the handoff lists each item, its licence and whether the client's use is covered (R1 section 1).
7. **Keep a human-contribution log for AI-assisted work, and check marks before the owner commits.** Only human-made parts are protected; a mark search comes before printing a logo on stock. Check by eye: the brand folder has the log, and the trademark check is done before mass printing (R1 sections 2–3).

## Common mistakes
- Designing in RGB for a press job and discovering dull colours at the proof.
- Starting work with "we'll sort out rights later".
- Handing over a design with a font the client has no licence to use.

## Use together with
skills: `print-ready-files` · `brand-kit` ([`rights-and-trademark`](../../../skills/brand-kit/references/rights-and-trademark.md)) · `design-by-type` · `copy-claims-check` · playbooks `design` · `brand-setup`

## Sources (checked 2026-12-10)
These principles restate the plugin's own skills; the outside sources sit in the files named.
- P1 · `print-ready-files` SKILL.md steps 1–8 (Thai print shops surveyed, PDF/X)
- R1 · `brand-kit/references/rights-and-trademark.md` sections 1–3 (Copyright Act ม.9 and ม.10 via WIPO Lex, checked 2026-12-09)


## reference: product-images.md

# Principle · Product images
> Product images must answer the buyer's questions before they ask: what is this, how big is it, what does it really look like, and will I really get this.

## What good work looks like
1. **The cover image shows only the product, clearly, on a plain background (white is best), with the product filling the frame.** People look at the image before they read the title, and an image with nothing cluttering it gives the clearest signal. The product must take up most of the frame (each platform's ratio is in skill `marketplace-product-images`). · Check by eye: shrink the image to listing-page size. Can you still tell at once what is for sale?
2. **The cover image has no text, logo, watermark, border or promotion sticker.** Platform rules forbid them, and the image may be rejected or the quality score lowered. · Check by eye: look at the cover. Nothing covers the product, and nothing but the product is inside the frame (text and graphics go in image 2 onward).
3. **Sharp, and large enough to zoom into the detail.** Buyers zoom as a matter of course. A broken image costs the whole shop its credibility, and the enlarged image is what buyers want. · Check by eye: zoom to full screen on a phone. Edges, seams and lettering on the product are still readable, not grainy.
4. **Several angles and distances, not one angle repeated.** One image does not answer the buyer's questions, and buyers judge quality from close-ups before they read the text. · Check by eye: lay out all images and ask "what new information does this image give?" If you cannot answer, replace it.
5. **Show the size and real use (hands, people, familiar objects, a use scene).** A cut-out image makes things look bigger or smaller than they are, so buyers misjudge the size and abandon the product. · Check by eye: hide the size caption. Can you still guess the size closely from the image?
6. **The images match what the buyer will actually receive.** Platforms require the real product with nothing misleading. Over-claiming means bad reviews and returns. · Check by eye: put the image beside the real item. Colour, shape, parts and free gifts must match, and no item that is not shipped appears in the cover image.
7. **Every option (colour, pattern, size) has its own image.** When a buyer picks a colour, they must see that colour, not guess it from text. · Check by eye: tap through every option. The image changes to match each option name every time.

## Common mistakes
- Putting promotion text or a logo on the cover image → the image is rejected or the listing drops in quality level.
- A small product floating in the middle with wide white margins → looks smaller than other shops on the listing page and gets skipped.
- Using low-resolution images or enlarging a small image → it breaks when zoomed, and buyers doubt both the product and the shop.
- The same image repeated from several angles, or several images packed into one slot (collage) → buyers get no extra information, and some platforms do not accept it.
- Photographs of the client's product, people or place are never filtered, printed, dithered or graded (taste-skill effects); drawings and backgrounds may keep texture. Editing colour, adding filters or effects until it does not look like the real item → the item does not match the picture, and gets returned and low reviews.
- Stock cut-outs of people or buildings pasted in, or a cut-out with a sticker-like drop shadow → it sits on the page like a sticker (taste-skill photos). Cut out only the client's own subject, on the page ground or one backdrop; a thin contact shadow is fine when the scene has a ground.
- A mid-size product floating in a grey rounded panel on a grey ground → the product is shown whole at large scale, filling the frame, and its use, parts and place carry the rest (taste-skill sections; their number, long side 80 to 100% of the frame, is an example value). Hero and lifestyle images follow this too, not only the marketplace cover.
- Every promise in a headline should be shown in a picture (a lamp shows the light it throws) (taste-skill sections).
- Nothing to compare the size against → buyers guess the size wrongly and ask the same chat questions again and again.

## Use with
skills: `marketplace-product-images` · `image-generation` · `copy-claims-check` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
Image size numbers and per-platform rules are in skill `marketplace-product-images`. This file keeps only principles that at least 3 sources agree on.
- Product detail page: Image guidelines & requirements, Walmart Marketplace Learn — https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content%2C%20imagery%2C%20and%20media/Product-detail-page:-Image-guidelines-&-requirements — Principles 1, 2, 3, 6, 7
- Product Titles, Descriptions, Images & Videos, TikTok Shop Seller University (TH) — https://seller-th.tiktok.com/university/essay?knowledge_id=7066060516738833&lang=en — Principles 1, 3, 4, 6
- Product Detail Pages & Listing Quality Guidelines, TikTok Shop Seller University (US) — https://seller-us.tiktok.com/university/essay?knowledge_id=481891871868714&lang=en — Principles 1, 2, 3, 4, 6
- Tips foto produk berkelas, Shopee Indonesia — https://shopee.co.id/inspirasi-shopee/shopee-sellers-tips-foto-produk-berkelas/ — Principles 1, 2, 3, 4, 5, 7
- Inappropriate and Misleading Content Policy, Lazada Philippines Community — https://community.lazada.com.ph/article/inappropriate-and-misleading-content-policy-970200-hc — Principles 2, 6
- Amazon Image Requirements 2026 (summary of Amazon rules by SellerLabs, not citing the Amazon page directly) — https://www.sellerlabs.com/blog/amazon-product-image-requirements-2026/ — Principles 1, 2, 3
- Ensure Sufficient Image Resolution and Zoom, Baymard Institute — https://baymard.com/blog/ensure-sufficient-image-resolution-and-zoom — Principle 3
- In Scale Product Images, Baymard Institute — https://baymard.com/blog/in-scale-product-images — Principle 5
- Product Image Categories, Baymard Institute — https://baymard.com/blog/ux-product-image-categories — Principles 1, 4, 5
- Human Model images, Baymard Institute — https://baymard.com/blog/human-model — Principle 5
- UX Guidelines for Ecommerce Product Pages, Nielsen Norman Group — https://www.nngroup.com/articles/ecommerce-product-pages/ — Principles 3, 4, 5, 6
- Product Photos on Listing Pages: 6 Tips, Nielsen Norman Group — https://www.nngroup.com/articles/product-photos-listing-pages/ — Principles 3, 5, 7
- Leonxlnx/taste-skill, `skills/taste-skill/references/photos.md`, `references/sections.md`, `references/effects-usage.md` — commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0`, MIT, read 2026-12-15 — added to Common mistakes (short quotes, adapted)


## reference: thumbnail.md

# Principle · YouTube thumbnail
> A thumbnail must make someone scrolling a mobile feed understand and want to watch within a fraction of a second, without promising more than the video gives.

## What good work looks like
1. **One focal point.** An image with many things competing becomes noise, while an image with one subject is remembered at once. · Check by eye: squint. Can you say what the single thing is that you see first?
2. **Readable at the smallest size.** A thumbnail shows small on mobile, and mobile is where most people watch. If it cannot be read small, it is as if there were no image. · Check by eye: shrink it to feed size. The main subject and the text are still clear, and nothing sits at an edge that gets cropped.
3. **High contrast, with the subject separated from the background.** Vivid colour and a difference in light stop the eye and make text easier to read. · Check by eye: convert to black and white. Does the subject still separate from the background? (Avoid red, white and black as main colours, because they blend into the YouTube page.)
4. **Short text that adds to the video title and does not repeat it.** The title sits next to the image already, so text on the image should add a hook the title does not give. The longer it is, the less readable when small. · Check by eye: read the title and the image text together. If they repeat each other, that is a flaw. If the image tells the story itself, cut the text.
5. **A real face with a real emotion.** Faces draw the eye faster than objects, but data shows a sincere, well-lit face matters more than an exaggerated one. · Check by eye: can you see the eyes and expression clearly when small, and does the emotion match the clip's content? (If there is no person in the clip, skip this item.)
6. **The image promises only what the video gives.** A thumbnail that over-lures makes people leave midway, lowers watch time and the channel's credibility, and can break policy. · Check by eye: can you point to the scene or result in the image inside the actual clip?
7. **A family look across a series, but tested first.** Repeating colours, lettering and layout helps people recognise the channel in the feed, but sameness must not cost click rate. · Check by eye: place three or four images in a row. You can tell it is the same channel, and you can still tell the episodes apart.
8. **Judge by what real viewers do, not only by who clicks.** High clicks with fast drop-off means the image over-promises. YouTube's measure is share of watch time. · Check by eye: compare after-click results (watch time, mid-video drop-off), and do not look at the click count alone.

## Common mistakes
- Long text or several blocks of text → unreadable when small, and the whole image turns into a grey lump.
- A busy image with many competing elements → the eye does not know where to look, so it scrolls past.
- An exaggerated shocked face or a scene not in the clip → people click, get disappointed, leave quickly and the channel loses credibility.
- Subject and background in close colours, or red, white and black as the main colours → it blends into the web page and into itself.
- Text or a face at the edge or the bottom-right corner → it gets cropped or covered by the video length badge.
- Changing style every clip, or reusing one template with no testing → the channel is hard to recognise, or the repetition makes people scroll past.

## Use with
skills: `design-by-type` · `image-generation` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

Note: no reliable source speaks specifically about Thai viewers, so no Thai-specific item is included.

## Sources (checked 2026-11-27)
- Thumbnail & title tips — YouTube Help — https://support.google.com/youtube/answer/12340300 — Items 1, 3, 4, 7, 8
- Thumbnails: Your video's billboard on YouTube — YouTube Official Blog — https://blog.youtube/news-and-events/thumbnails-your-videos-billboard-on/ — Items 2, 3, 5, 6
- Thumbnails policy — YouTube Help — https://support.google.com/youtube/answer/9229980 — Item 6
- YouTube Thumbnail Design Tips: Best Practices for 2026 — vidIQ (data from 500 thumbnails) — https://vidiq.com/blog/post/youtube-thumbnail-design-tips/ — Items 1, 2, 3, 4, 5, 7, 8
- YouTube Thumbnail Tester: How to A/B Test Thumbnails — vidIQ — https://vidiq.com/blog/post/youtube-launches-new-thumbnail-testing-tool — Item 8
- YouTube Thumbnail Ideas: Find the Right Style — vidIQ — https://vidiq.com/blog/post/choose-thumbnail-style-youtube/ — Item 7
- Thumbnail guide — Toptal Creator — https://www.toptal.com/creator/post/thumbnail-for-youtube-guide — Items 1, 2, 3, 4, 5, 6
- YouTube Thumbnail guide — Backlinko (Semrush) — https://backlinko.com/hub/youtube/thumbnail — Items 2, 3, 4, 5, 6, 7
- Scroll-stopping YouTube Thumbnails — Buffer — https://buffer.com/resources/youtube-thumbnails/ — Items 3, 4, 5, 7
- 5 tips for a click-worthy thumbnail — Descript — https://www.descript.com/blog/article/5-tips-for-creating-a-click-worthy-youtube-thumbnail — Items 4, 6, 8
- Mobile list thumbnails — Nielsen Norman Group — https://www.nngroup.com/articles/mobile-list-thumbnail/ — Items 1, 2


## reference: video.md

# Principle · Short-form video
> Win the first two seconds, make sense with or without sound, and leave the viewer one clear thing to do or feel.

## What good work looks like
1. **Open with the hook, not the intro** — viewers swipe fast, and most of an ad's effect lands in the first seconds, so the core message must start in the first 2–3 seconds · Check by eye: watch only the first 3 seconds with no context; can you say what this is about and why to keep watching?
2. **Sound carries the message, text backs it up** — most viewers on TikTok and Reels watch with sound, and ads without it get skipped more, but some viewers are muted and captions add view time · Check by eye: watch once with sound off; the point must still land through picture and on-screen text, and once with sound on, voice or music must add something.
3. **Fill the vertical frame and keep key items clear of the app buttons** — Reels, TikTok and Shorts are full-screen 9:16, and the platform interface covers the edges and the lower part · Check by eye: put a safe-zone overlay on the preview; faces, captions and the call to action (CTA) must sit inside it.
4. **Look native and human, not like a TV ad** — platforms report that casual, creator-style, real-people content blends into the feed and holds watch time better than polished commercials · Check by eye: scroll past it between normal posts; if it looks like an ad at a glance, it is too slick.
5. **One simple message, short and lively** — tight framing, quick scene changes and a single idea keep attention, and longer ads shrink the audience that stays · Check by eye: write the message in one sentence; cut every shot that does not serve it, and flag any shot that holds still with nothing new.
6. **End on a clear next step or a strong feeling** — viewers who know what to do or feel next act more, and a clear CTA plus an emotional ending lifts results · Check by eye: look at the last 3 seconds; is there one CTA or one emotional peak, readable and not hidden by the interface?

## Common mistakes
- Logo, slow intro or "hello, today I will..." first → the viewer swipes before the hook arrives.
- Message only in the voice-over → muted viewers get nothing.
- Text or CTA in the bottom strip or the right edge → hidden by caption, buttons and username.
- Horizontal footage dropped into a vertical frame → small picture, blurred bars, looks like a repost.
- Polished TV spot reused as is → feels like an interruption, gets skipped.
- Three ideas in one clip, no ending action → viewer remembers nothing and does nothing.

## Use with
skills: `video-script` · `video-editing` (`references/studio-video-audio-craft.md` for J/L-cut pacing, Remotion audio pre-mix, two-pass linear loudnorm and sidechain ducking via `scripts/audio_mix_duck.py`) · `video-editing` part `narration-th` · playbook: `video` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- Creative best practices for performance ads, TikTok for Business — https://ads.tiktok.com/help/article/creative-best-practices?lang=en — 1, 2, 3, 4, 5, 6
- Creative best practices for top performing ads, TikTok for Business — https://ads.tiktok.com/business/en-US/blog/creative-best-practices-top-performing-ads — 1, 2, 3, 5
- 5 creative tips, TikTok Creative Center (Thai page) — https://ads.tiktok.com/business/creativecenter/quicktok/online/5_creative_tips/pc/th — 2, 4
- Reels ads (creative guidance), Meta for Developers — https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads — 2, 3
- Unlock the power of Reels ads, Meta for Developers — https://developers.facebook.com/blog/post/2024/11/07/unlock-the-power-of-reel-ads/ — 2, 3, 6
- Meta Reels tips for marketers, Social Media Today — https://www.socialmediatoday.com/news/meta-shares-reels-tips-for-marketers/806808/ — 1, 2
- Decoding Digital Video Environments, Meta and Realeyes via IAB — https://www.iab.com/wp-content/uploads/2023/08/Meta-Realeyes-Decoding-Digital-Video-Environments.pdf — 1
- Facebook captions study (12% more view time), 3Play Media — https://www.3playmedia.com/blog/captions-increase-viewership-for-facebook-video-ads/ — 2
- Your guide to YouTube Shorts ads, Google Ads Help — https://support.google.com/google-ads/answer/16041697?hl=en — 2, 3, 4, 5, 6
- Short-form video advertising tips, Think with Google — https://business.google.com/th/think/search-and-video/short-form-video-advertising-tips/ — 1, 4, 6
- About the ABCDs of effective video ads, Google Ads Help — https://support.google.com/google-ads/answer/14783551 — 1, 5, 6
- TikTok key insights for ad effectiveness, TechEdt — https://www.techedt.com/tiktok-reveals-key-insights-for-maximising-ad-effectiveness — 1, 4, 5
- Nielsen TikTok case study (Indonesia and Thailand), Nielsen — https://www.nielsen.com/th/insights/2024/tiktok-case-study — 4
- Front-loaded branding and emotional endings (Billion Dollar Boy), eMarketer — https://www.emarketer.com/content/front-loaded-branding-drives-viewers-scroll-away-on-social-feeds — 1, 6
