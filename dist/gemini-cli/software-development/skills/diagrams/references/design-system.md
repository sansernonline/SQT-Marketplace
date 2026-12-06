# Figure design system — details

Contents: figure header → size system → colour system → hand-drawn line icons. The short rules are in `SKILL.md`.

## Figure header (from item 3)

The logo goes before the figure title. Every template already has an `<img class="logo">` slot pointing at the project's `assets/logo/`; change only the file name. If the project has no logo yet, the slot disappears by itself, but note in the report that the logo is missing, because a figure without a logo always gets asked "โลโก้อยู่ไหน".

The reason is not looks. Architecture figures get copied into emails, slides and contracts, and then live on for a year. **A figure with no date is one nobody dares edit and nobody dares trust.**

The sub-title says "what the real thing is", not an expansion of the title:

```
ผิด: ภาพรวมระบบ Dr Screening
ถูก: เครื่องเดียวในห้อง Server ของโรงพยาบาล รันทุกบริการด้วย Docker Compose
```

## Size system (from item 4)

| Item | Value |
|---|---|
| Text | Figure title 30 · box title 16 · description 13.5 · group label 12 uppercase |
| Icon | Frame 66px · corner 18px · icon 29px · stroke 1.6px |
| Box | Corner 20px · 1px light grey border · nested box corner 16px, very light grey fill |
| `.focus` box | 2px border in a dark shade of `--accent` · corner 22px |
| Connector | Vertical or horizontal only · right-angle bends with a rounded corner of radius 10px (SVG/Python engine uses 12–14) · no diagonal lines, no free curves, no sharp corners |
| Spacing | 12 · 20 · 26 · 34 · 48 · column gap 130 |

> **The icon frame must be big.** 66px is the point where a figure starts to look deliberate, not like a generated diagram.
> Below 56px the icon becomes a small dot inside a big box and the figure looks hollow.

## Colour system (from item 5)

In the HTML templates, change `--accent` in `:root` in one place; the light and dark shades are computed from it. (In the SVG/Python engine, change `ACCENT` in `theme.py`.)

**Figure background follows the project's design.** Append `#accent=<main colour>&bg=<background colour>` to the file name to match the deck or app. A dark or light background both work. Every grey is computed from the background (currently available in `figure-flow.html`). Without `bg` you get a white background.

Exceptions that do not change with the brand:

- **Provider logo colours.** AWS orange and Azure blue must be their real colours, not our brand colour.
- **Structural grey.** Borders and box fills must be faint enough not to compete with the content.

**Icon colour has 7 groups, and each group must mean something.**

| Class | Use for |
|---|---|
| `t-neutral` | People, devices, things outside the system, plain file storage |
| `t-edge` | Entry and exit points · gateway · API |
| `t-app` | Tools the user works with |
| `t-view` | Parts the user uses to view or read results |
| `t-data` | Database · backup |
| `t-alert` | Queues, work that can pile up, things that hurt when they break |
| `t-warn` | Things with conditions — licences, legal limits |

Every frame has a **light fill with a border in the same tone**, not a solid fill, because a solid colour pulls the eye away from the content.

**Colour strength: put it in the small parts and keep big areas white.** Owners reject both ends. Quanton 2026-12-06 figure E3 was "สีมันจืดไปหน่อย" (too pale), and the same day its flow figures with tinted lanes were "ดูฉูดฉาดไป เอากลับเป็นของเดิม" (too loud, rolled back). The redraw the owner was shown used the right column:

| Part | Pale (rejected) | Loud (rejected) | Works |
|---|---|---|---|
| Icon tile | about 5% tint, border barely visible | solid fill on every tile | 15–20% tint · 1.5px border in the tone · glyph in the tone's dark shade |
| Lines and arrowheads | `#9AA3B2` 1.6px (contrast 2.5:1) | coloured lines | `#5E6A7E` 2px (5.5:1) |
| Secondary text | `#7D8698` (3.7:1) | — | `#4A5466` (7.6:1) |
| Big areas (lanes · layers · cards) | — | 10% tint plus a coloured header bar | white or at most 4% grey · cards keep the hairline border and get a soft shadow · the one focal box gets a 1.5–2px border in its colour |
| Sheet background | white-grey with cards that do not lift (owner asked for a change) | — | plain white `#fff`: the cards lift by their hairline border and soft shadow, not by a tinted sheet (owner 2026-12-06 picked white over a cool tint) · no dot grid unless asked ([pitfalls.md](pitfalls.md)) |

Contrast ratios are against white, worked out with the WCAG 2.x formula on 2026-12-06. The tint percentages are the values of that one redraw, not a measured standard: start there and render.

If you want an 8th colour, you are using colour for looks, not for meaning.

**Colour by sub-project was tried and rejected.** Solid tiles in each sub-project's badge colour, text-only outside cards and no legend passed a fresh eye check on Quanton E3 (2026-12-06), but the owner preferred the 7 tinted groups above ("แบบเก่าสวยกว่า"). Use it only when an owner asks for it.

## Hand-drawn line icons (from item 6)

Hand-drawn line icons: `viewBox 0 0 24 24` · `stroke-width 1.6` · no fill · round line caps.
The shape must be readable at 24px, because detail beyond 3 strokes turns into a black blob.

## Fonts in figures embedded in a deck (from item 8)

  For a figure that will be embedded in a deck (`StageDeck` · `slide-deck`), move `"IBM Plex Sans Thai"` to the first position so the figure gets the same font as the deck body. A Word document uses the brand's Thai font and falls back to Tahoma if it is missing, per `document-design` → `references/branded-document-design.md` item 2; a figure inside it may use a different font.
  If the machine has none of them, the figure silently falls back to a font that places vowels in the wrong position, so **always render and look**.
