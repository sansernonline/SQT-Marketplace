---
name: design-principles
description: Use for a logo, banner or video, or to set type size, spacing, colours
---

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
