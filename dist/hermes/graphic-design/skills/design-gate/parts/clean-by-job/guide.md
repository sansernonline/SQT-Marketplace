# clean-by-job — how clean a piece should be, picked from the job

> **One rule:** before the first sketch, pick the clean level from what the job is for and write it in the `เนื้อหา:` brief. The level decides how much decoration the 3 directions may carry; the 8 principles below decide what "clean" means.

Source: owner 2026-12-08 approved this after pointing at videoloads.net ("แบบเว็บนี้ clean ดีจัง … ให้ขึ้นอยู่กับงานที่ควรใช้"); the agent opened the home page at desktop and phone width the same day. That site's colours (gray-blue slate plus green) are Tailwind defaults, so take its restraint, never its palette (`no-ai-look` section 1 item 2).

## Use when
- Any design job, at gate item 0 of `design-references`, before the search terms are written.
- The owner or a reviewer says a piece is busy, cluttered, "ไม่ clean", or asks for it "ให้ clean".

Not for: the words on the piece → `human-writing` · spacing scales and tokens → the job's own skill (`ui-craft` · `slide-deck` · `graphic-design`).

## 1 · Pick the level

| Level | Jobs | Why |
|---|---|---|
| 1 · full clean | App screens · tools · dashboards · forms · LINE rich menus · documents and reports · diagrams inside documents · slides that inform (lectures, research, medical, status, training) | People use or read it for a long time; decoration tires the eye and slows the reading |
| 2 · clean + 1 highlight | Sales and landing pages · company profiles · brand kit pages · slide and document covers · section openers of a persuasive deck | People must remember it, yet still read it; one standout piece carries the memory |
| 3 · expressive, 1 focal point | Posters · social ads · event banners · video thumbnails and covers · campaign key visuals | It must stop a scrolling eye; decoration is allowed, but everything still leads to one focal point |

A piece that fits two rows takes the lower number for its content pages and may use the higher one only for its cover. A look the project already approved wins over this table (`no-ai-look` "A look the project already approved wins"); note the mismatch instead of redesigning.

## 2 · The 8 clean principles (level 1 in full · level 2 everywhere except its 1 highlight)

| # | Principle | Why it reads as clean |
|---|---|---|
| 1 | Space separates sections: generous empty space, and a faint background shade between sections instead of lines or boxed frames | The eye finds the main thing first |
| 2 | One accent colour, used for the primary button and at most one key word per heading; everything else neutral; status colours (red, amber) only where they carry meaning | Colour then means "important" or "press here" |
| 3 | One type family in 2–3 weights; hierarchy by size and weight | The page reads as one set |
| 4 | One primary action per screen or slide, repeated at the end; secondary actions outlined or as text | People know what to do next |
| 5 | Images show the real thing in use (a real screen, product, place or result), not decorative illustration | It is understood before it is read |
| 6 | White cards with a thin border and a soft, small shadow (or none), one corner radius across the whole piece | Nothing competes for attention, yet the layers stay visible |
| 7 | Short copy in the order what → why → how → action | It reads top to bottom without stopping |
| 8 | No decoration without a job: no glow, corner stripes, gradient text, background patterns or emoji in headings | Every element on the page has a reason to be there |

**Clean is not flat.** Depth stays, decoration goes: keep the soft card shadow and the background shades that make layers, and keep icons that name an item (an icon beside a step or a field is content, not decoration). Owner 2026-12-06 rejected document diagrams drawn as thin lines with no icons and no shadow, even though a `no-ai-look` reviewer scored them 9/9; and quiet must not turn pale, so the accent must still be clearly visible at the primary button and the key data.

**Fonts:** principle 3 relaxes `no-ai-look` section 1 item 3 (heading font + body font) for level 1 only: one family is enough there, because the personality comes from the content and the accent colour. Levels 2 and 3 keep the 2-font rule.

## 3 · Bring a rich theme down to level 1

When the owner's or the brand's theme has decorative layers (gradient bands, corner stripes, glow, 3D glass objects):
- keep the theme's accent as the one accent colour, and its background and ink colours as they are;
- use the gradient in at most one place (for example the primary button, or the cover band of a deck);
- drop the corner stripes, glow, light streaks and decorative 3D objects;
- keep the soft shadows and faint tints, per "Clean is not flat".

Levels 2 and 3 may use the theme in full. The owner's own theme and how it scales by level live in `~/.claude/superuser-style.md`, section "สไตล์ออกแบบที่ชอบ".

## 4 · How it changes the rest of the gate

- **Brief:** write the level at the end of the `ธีม` field of the `เนื้อหา:` brief (for example `ธีม: กระดาษรายงาน · กราฟผล · ห้องประชุม · ระดับ 1`) and in the evidence line (`เนื้อหา <brief 7 ช่อง · เดา n ช่อง · ระดับ n>`).
- **Depth:** when the owner's style asks for depth, a level 1 piece takes only the shadows and layers of `design-references/references/depth-and-light.md`, not its flourishes.
- **3 directions:** at level 1 the directions differ in structure (layout, what the hero shows, density), not in how much decoration they carry.
- **Eye check:** the fresh reviewer also checks the 8 principles for level 1 pieces and names each one that fails by its number.

## Check before done
- The level is in the brief and in the evidence line, and it matches the job's row in section 1.
- A level 1 piece passes all 8 principles; a level 2 piece passes them everywhere except its one highlight.
- The piece still has visible depth (soft shadow or tint) and a clearly visible accent.
