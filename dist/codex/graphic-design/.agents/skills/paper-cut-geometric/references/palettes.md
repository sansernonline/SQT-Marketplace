# Palettes that work together

Brand colours or `image-style.md` come first. These sets are starting points chosen by eye and checked in a render on 2026-12-15; they are not from a published source. The same values are built into `scripts/svg_art.py` (`--palette`).

## Paper-cut: front to back

| Name | Front (darkest) | Back (lightest) | Sky | Sun or moon | Mood |
|---|---|---|---|---|---|
| `dusk` | `#3A1F3D` | `#F6C6A8` | `#FCE9DA` | `#F08A5D` | Evening, warm, calm (rendered 2026-12-15) |
| `forest` | `#1F3B2D` | `#CFE3C8` | `#EEF5E9` | `#F2C14E` | Nature, wellness (ยังไม่ได้ตรวจ with a render) |
| `ocean` | `#0B2545` | `#A9D6E5` | `#E6F4F8` | `#FFD166` | Sea, travel, trust (ยังไม่ได้ตรวจ with a render) |
| `sakura` | `#5A2A3C` | `#F7D6DF` | `#FFF1F4` | `#E86A92` | Soft, beauty, spring (ยังไม่ได้ตรวจ with a render) |

How to make your own pair:
1. Take the brand's darkest colour as front.
2. Back = the same hue, much lighter and less saturated (lightness above 80 %).
3. Render. If a middle sheet looks muddy grey, move the back colour's hue a little toward the front colour.

## Geometric: 4–5 colours by role

| Name | Colours | Roles (60 · 30 · 10) |
|---|---|---|
| `bauhaus` | `#1D3557` `#E63946` `#F1C453` `#F1FAEE` `#457B9D` | paper `#F1FAEE` · navy and blue large · red and yellow accent |
| `earth` | `#3D405B` `#E07A5F` `#F2CC8F` `#F4F1DE` `#81B29A` | paper `#F4F1DE` · terracotta and sand large · green and ink accent (rendered 2026-12-15) |
| `mono-blue` | `#0B2545` `#13315C` `#5D7FA3` `#EEF4ED` `#8DA9C4` | 1 hue, 5 values; calm for documents |

The 4th colour in each list is the paper (margin) colour in the script. Check contrast only where text sits on the picture; the picture itself needs none.
