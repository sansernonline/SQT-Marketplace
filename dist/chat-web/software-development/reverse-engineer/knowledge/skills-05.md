# skill: diagrams

Use when a doc, slide, README or PR needs a diagram or figure

# diagrams — pick the tool by where the picture ends up, then draw one question per figure

> **One rule:** a diagram answers one question. If it answers two, draw two pictures. Choose the tool by the destination first: a delivered document or slide gets a designed figure, and a README or PR gets a quick Mermaid diagram.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| A named diagram type ("DFD", "swimlane", "use case", "class", "C4 container", "story map", "site map", "journey map", "roadmap", "mind map", "Wardley", "network"), or unsure which picture answers the question | [`references/diagram-catalog.md`](references/diagram-catalog.md): every type in software work, the question it answers, and the template to copy |
| "Figure for the SRS, BRD, slide or print", "designed diagram", "architecture picture with AWS or Kubernetes icons" | [`references/diagram-figures.md`](references/diagram-figures.md) (engines: [`references/engine-svg-python.md`](references/engine-svg-python.md), [`references/engine-mermaid.md`](references/engine-mermaid.md); one `references/layout-<type>.md` per template, listed in the template table of `diagram-figures.md`) |
| "Quick diagram for the README", "sequence or ER in the PR", "a flow in a code note" | [`references/software-diagrams.md`](references/software-diagrams.md) · other Mermaid types (class · journey · gitGraph · mindmap · timeline · C4 …): [`references/mermaid-catalog.md`](references/mermaid-catalog.md) |
| "Image or SVG in a Markdown doc", "ASCII art for a comment" | [`references/markdown-visuals.md`](references/markdown-visuals.md) (ASCII patterns: [`references/ascii-patterns.md`](references/ascii-patterns.md); SVG snippets: [`references/svg-snippets.md`](references/svg-snippets.md)) |

Icons: [`references/icons.md`](references/icons.md). Colour by domain: [`references/colour-by-domain.md`](references/colour-by-domain.md). Mistakes to avoid: [`references/pitfalls.md`](references/pitfalls.md). Mixing formats in one doc: [`references/combining-formats.md`](references/combining-formats.md).

## Steps every part shares

1. Write the one question the diagram answers. Put that question in the figure title as a conclusion, with one sentence under it saying what to look at.
2. Use the same words in the figure as in the document.
3. Use the colour of the source document's theme. Pick colours by meaning, not decoration.
4. Render the figure and look at it. A diagram that was never rendered is only text.
5. Run the checker for the tool used (`scripts/check-figure-source.py`, `scripts/check-figure-geometry.py` or `scripts/check-mermaid-theme.mjs`).

## Check before done

- Mermaid is not in a delivered document, slide or print file. It is only for drafts discussed in chat, or for a README or PR.
- Every Mermaid block has its theme line, and `fontFamily` sits outside `themeVariables`. Otherwise Mermaid silently falls back to its default font.
- Thai body and description text in a figure has a line height of at least 1.5 (headings at least 1.4), and no text box has a fixed height. Upper vowels and tone marks get cut otherwise.
- Wire labels sit beside their line, clear of other lines, bends, arrowheads and box borders (`scripts/check-figure-geometry.py` checks this), and the colour is neither pale nor loud ([`references/design-system.md`](references/design-system.md), "Colour strength").
- The figure reads at a glance ([`references/design-system.md`](references/design-system.md), "Readable first"): every box heading stands out by a soft fill rather than a frame, connectors turn with a slightly rounded corner, and units in one box line up.
- Frames are visible in a half-size render: border, fill step and shadow all present; spacing is on the 8px scale; no label closer than 8px to any border; no text wrapped inside a phrase.
- Someone who has never seen the system can answer the question the figure was drawn for.


## reference: ascii-patterns.md

# ASCII patterns

Worked ASCII examples for markdown docs · used by [SKILL.md](markdown-visuals.md) §3 · always wrap ASCII in a fenced code block so spacing is preserved

## Box-drawing characters

```
┌─────┐  ┏━━━━━┓  ╭─────╮  ┌╌╌╌╌╌┐
│     │  ┃     ┃  │     │  ╎     ╎
└─────┘  ┗━━━━━┛  ╰─────╯  └╌╌╌╌╌┘
 light    heavy   rounded   dashed
```

Corners: `┌ ┐ └ ┘` ‧ `┏ ┓ ┗ ┛` ‧ `╭ ╮ ╰ ╯`
Lines:   `─ │` ‧ `━ ┃` ‧ `═ ║`
Joins:   `├ ┤ ┬ ┴ ┼`
Arrows:  `→ ← ↑ ↓ ▲ ▼ ▶ ◀ ↔ ↕ ⇒ ⇐`
Dots:    `• · ◦ ● ○ ▪ ▫`

## Common patterns

**Layout sketch:**
```
┌─────────────────────────────────────┐
│ Header        [Search]      [👤]    │
├──────────┬──────────────────────────┤
│ Sidebar  │ Main content             │
│  • Item  │                          │
│  • Item  │  ┌────────────────────┐  │
│          │  │  Primary CTA       │  │
│          │  └────────────────────┘  │
└──────────┴──────────────────────────┘
```

**State machine:**
```
┌─────────┐  hover  ┌──────────┐  click  ┌─────────┐
│  REST   │────────►│ MAGNIFIED│────────►│ LAUNCH  │
└─────────┘◄────────└──────────┘◄────────└─────────┘
            exit               done
```

**Curve / chart:**
```
scale
 ↑
1.7│         ╱╲
1.4│       ╱    ╲
1.2│     ╱        ╲
1.0│___╱            ╲___
   └──────────┬──────────→ cursor X
         tile.Center
```


## reference: colour-by-domain.md

# Work domain → colour tone

Use this when the document has no `doc-theme` and no brand colour. Use the house default `#2A78D6`, mark it `(รอยืนยัน)` (to be confirmed), and carry on without stopping to ask. Put a tone from this table in the report so the user can choose later (the full order is in `diagrams` → `references/diagram-figures.md` item 5). Read the work's content first and write the `เนื้อหา:` brief per `design-gate/design-references` `references/content-to-theme.md` (plugin `superuser`); its section 3 has the fuller mood-and-colour table for every kind of work, and section 4 says what each colour tends to carry. This table is shared by both engines of `diagrams` and by every skill that draws figures.

| Domain | Suggested tone | Reason |
|---|---|---|
| Medical · health | Teal · green | Cleanliness, safety |
| Finance · banking | Dark blue · silver grey | Stability |
| Industry · factory | Amber yellow · steel grey | Machinery, warning |
| Education | Purple · light orange | Enthusiasm |
| Retail · food | Orange · pinkish red | Warmth, appetite |
| Government · law | Navy · oxblood | Formality |
| General software | Blue | Neutral default when there is no other context |


## reference: combining-formats.md

# Combining formats in one doc

Used by [SKILL.md](markdown-visuals.md) · a full design spec usually mixes formats.

The 6-part pattern for a design spec:

```
1. Inline SVG mockup of each UI state              ← "what it looks like"
2. Feature reference table                          ← "what it does"
3. ASCII layout sketch with measurements           ← "how it's positioned"
4. Mermaid state diagram                            ← "how it transitions"
5. ASCII / inline-SVG zoom curve                    ← "the math"
6. Acceptance criteria table                        ← "how we verify"
```

Don't force everything into one format. Each format is best at something different.


## reference: design-system.md

# Figure design system — details

## Contents
- [Readable first](#readable-first)
- [Figure header](#figure-header-from-item-3)
- [Size system](#size-system-example-values-from-item-4)
- [Frames and depth](#frames-and-depth)
- [Colour system](#colour-system-from-item-5)
- [Hand-drawn line icons](#hand-drawn-line-icons-from-item-6)
- [Fonts in figures embedded in a deck](#fonts-in-figures-embedded-in-a-deck-from-item-8)

The short rules are in `SKILL.md`.

## Readable first

These principles say what the reader must get, not exact values. Every number further down is a value of one figure the owner liked (Quanton E3, band version, 2026-12-07: "ผมชอบแบบนี้นะดูอ่านง่ายดี … ไม่ใช่เอา fixed นะ ขอให้เขียนกลางๆว่าควรมีหัวชัดเจน อ่านง่าย เส้นควรโค้งนิดหน่อยดูไม่แข็ง"). Start from those values, then adjust by eye for each figure while keeping these 7 principles.

1. **Headings are seen first.** The figure title states the conclusion, with one sentence under it saying what to look at. Each box heading stands out from its content by a soft fill of the box's own colour across the full width of the row, with no line drawn around it, and by text that is bolder and darker than the body. A frame around a heading is one more line for the eye to cross; a fill marks the heading without one. A pill behind the label alone scored lower than the full-width fill (fresh critic 2026-12-07: band 7/10, pill 6/10).
2. **One place to start.** One focal box is the strongest thing on the sheet, and every other box steps down in weight, so the eye knows where to begin. Two equally loud boxes leave the reader without a starting point.
3. **Lines that do not look stiff.** Connectors run vertically and horizontally and turn with a slightly rounded corner: round enough not to look rigid, small enough that the bend still reads as a corner. Lines stay quieter than text, and their labels sit beside the line, clear of other lines. No diagonals, free curves or sharp corners.
4. **Things in a box line up.** Units in one box share one icon size, their centres sit on one line per row, and their names sit on one baseline. Many units become a grid of equal columns, not a row of different widths.
5. **Colour goes in the small parts.** Big areas stay white or near-white; colour goes on icons, numbers and headings. Every colour means something, and the legend under the figure says what (colour system below).
6. **Clean line breaks.** Text in a box is short and breaks between words or phrases. No line starts or ends with a separator such as "·": let the line break do the separating. For HTML figures, `hideLineEdgeSeps` in `assets/figure-flow.html` does this when each separator is written as `<span class="sep">·</span>`; any other way to the same result is fine.
7. **Long text goes under the figure.** Notes, abbreviations and icon sources sit together below the figure, separated by a rule. Inside the figure keep only short names and labels.

Check at half size: a newcomer can read every heading, find the starting box and follow each line without hunting.

## Figure header (from item 3)

The logo goes before the figure title. Every template already has an `<img class="logo">` slot pointing at the project's `assets/logo/`; change only the file name. If the project has no logo yet, the slot disappears by itself, but note in the report that the logo is missing, because a figure without a logo always gets asked "โลโก้อยู่ไหน".

The reason is not looks. Architecture figures get copied into emails, slides and contracts, and then live on for a year. **A figure with no date is one nobody dares edit and nobody dares trust.**

The sub-title says "what the real thing is", not an expansion of the title:

```
ผิด: ภาพรวมระบบ Dr Screening
ถูก: เครื่องเดียวในห้อง Server ของโรงพยาบาล รันทุกบริการด้วย Docker Compose
```

## Size system: example values (from item 4)

The values of the E3 figure above. They are a starting point, not a rule: adjust by eye for each figure and keep the "Readable first" principles.

| Item | Value |
|---|---|
| Text | Figure title 30 · box title 16 · description 13.5 · group label 12 uppercase |
| Icon | Frame 66px · corner 18px · icon 29px · stroke 1.6px |
| Box | Corner 20px · 1px `#CBD2DC` border · nested corner 16px · fill steps `#FFF` → `#F7F8FB` → `#EEF1F6` (one step per nesting level, max 3 levels) · card shadow `0 1px 2px rgba(16,24,40,.06), 0 4px 12px rgba(16,24,40,.06)` · focus/host shadow `0 1px 2px rgba(16,24,40,.08), 0 8px 24px -4px rgba(16,24,40,.12)` (see "Frames and depth") |
| `.focus` box | 2px border in a dark shade of `--accent` · corner 22px |
| Connector | Vertical or horizontal only · right-angle bends with a slightly rounded corner (E3: about 11px in HTML; the SVG/Python engine draws 12–14) · no diagonal lines, no free curves, no sharp corners |
| Spacing | 8-grid: 16 inside cards and between cards · 24 min between frames · 32 between sections · 48 sheet edge · 64 hero gap · column gap = widest label + 48 (min 130) |

> **The icon frame must be big enough to be the unit's main mark.** In E3 that was 66px, where the figure started to look deliberate, not like a generated diagram.
> Much smaller (below about 56px there) and the icon becomes a small dot inside a big box, and the figure looks hollow.

## Frames and depth

Numbers here are inferred from design-system practice and the E3 figure (research 2026-12-06); no vendor gives official diagram-frame numbers. Render and look; not yet checked against the owner's render (ยังไม่ได้ตรวจ).

- **Three cues at once.** Separate every frame by border, fill step and shadow; never rely on one. Nest at most 3 levels (sheet, frame, card), one tone step each, so a card on a tinted group reads as raised. A 3:1 border (about `#949DAD`) would be too heavy for a hairline card (WCAG 1.4.11 asks 3:1 for graphic parts, w3.org, opened 2026-12-06), so fill step and shadow carry part of the separation.
- **Shadow.** Two layers, one light from the top left, tinted with the figure's navy `rgba(16,24,40,a)`, not pure black (Comeau, Designing Beautiful Shadows, opened 2026-12-06: black desaturates the background; keep one offset ratio, raise offset and blur as height rises). Fluent 2 elevation (opened 2026-12-06) pairs a sharp key shadow with a soft ambient one, which is what the two layers are. Level 1 (cards) and level 2 (host and focus frames) use the values in the Size table. Inner groups and tiles have no shadow, because stacked shadows on nested boxes turn grey. Layer alpha stays 0.06–0.12.
- **One focal frame, three weights.** Focus frame: 2px border in the accent, level-2 shadow, the only strongly coloured header (other box headings keep the soft fill of principle 1). Cards: 1px grey border, level-1 shadow. Groups: fill and 1px border, no shadow.
- **Group frames are solid, not dashed.** A dashed hairline frame is the flat look the owner rejected. Keep dashed for `planned` lines, and for cloud and deployment boundaries where the notation itself means "managed by the provider" or "logical" (region · zone · VPC · namespace · outside, per `layout-cloud.md` and `engine-svg-python.md`). The group name sits on the border in a white pill with 8px side padding.
- **Heading band in E3** (principle 1): a pale tint of the section colour with text in its dark shade, every pair at 4.5:1 or more (teal `#DCF1F4` with `#0B6472` · host `#E5EBF2` · neutral `#ECEEF2` with `#4A5466`). Owner 2026-12-07: "หัวมีไฮไลท์ แต่ไม่เป็นกรอบนะ แค่เป็นพื้นหลังให้รู้ว่าเป็นหัวข้อความ".

## Colour system (from item 5)

In the HTML templates, change `--accent` in `:root` in one place; the light and dark shades are computed from it. (In the SVG/Python engine, change `ACCENT` in `theme.py`.)

**Figure background follows the project's design.** Append `#accent=<main colour>&bg=<background colour>` to the file name to match the deck or app. A dark or light background both work. Every grey is computed from the background (currently available in `figure-flow.html`). Without `bg` you get a white background.

Exceptions that do not change with the brand:

- **Provider logo colours.** AWS orange and Azure blue must be their real colours, not our brand colour.
- **Structural grey.** Faint, but not below a floor: border ≥ `#CBD2DC`, nested fill one visible step (about 5% tint) from its parent. A frame you cannot see in a half-size render is too faint.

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
| Big areas (lanes · layers · cards) | — | 10% tint plus a coloured header bar | white, or a 5–6% navy tint with a 1px border `#CBD2DC` · cards get the level-1 shadow, never a coloured header bar · the one focal box gets a 2px border in its colour |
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


## reference: diagram-catalog.md

# Diagram catalog — every diagram type in software work, the question it answers, and the template to start from

Open this when someone names a diagram type, or when you are unsure which picture answers the question. Each row says which template to copy. "Figure" = designed HTML template for delivered documents, slides and print ([`diagram-figures.md`](diagram-figures.md)). "Mermaid" = quick block for README, PR or chat ([`mermaid-catalog.md`](mermaid-catalog.md), [`software-diagrams.md`](software-diagrams.md)); never put Mermaid in a delivered document. "Engine" = Mermaid source rendered in house style by `assets/mermaid-engine/` ([`engine-mermaid.md`](engine-mermaid.md)).

Owner 2026-12-10: "ควรรู้จัก diagram ทั้งหมด หาแม่แบบไว้". Types used rarely in the owner's projects have no template of their own; their row names the closest template and the standard to follow.

**Contents:** [UML structure](#uml-structure) · [UML behaviour](#uml-behaviour) · [Architecture](#architecture) · [Data](#data) · [Process](#process) · [Product and UX](#product-and-ux) · [Project](#project) · [Other](#other) · [Standards](#standards)

## UML structure

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Class / domain model | Which things exist, what they hold, how they relate? | FSD · design note | Figure [`figure-class.html`](../assets/figure-class.html) ([layout](layout-class.md)) · Mermaid `classDiagram` |
| Object | What do real instances look like at one moment? | FSD example section | `figure-class.html`: underline `name : Class`, show values instead of types |
| Component | Which parts make up one container, and their interfaces? | Architecture doc | `figure-container.html` zoomed to C4 level 3 ([layout](layout-container.md)) |
| Composite structure | What parts sit inside one class at run time? | Rare | `figure-container.html`: parts as boxes inside one focus box |
| Package | How is the code grouped, and which group depends on which? | Developer guide | Mermaid `block-beta` or `flowchart` with subgraphs |
| Deployment | Where does the real thing run, and what is inside? | Architecture · ops handbook | Figure [`figure-template.html`](../assets/figure-template.html) ([layout](layout-deployment.md)) |
| Profile | Which stereotypes extend UML for this domain? | Rare | `figure-class.html` with `«stereotype»` labels |

## UML behaviour

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Use case | Who uses the system for what, and where is the boundary? | SRS · BRD | Figure [`figure-usecase.html`](../assets/figure-usecase.html) ([layout](layout-usecase.md)) |
| Activity | What steps happen, with decisions and parallel work? | FSD · SRS | Figure [`figure-swimlane.html`](../assets/figure-swimlane.html) (lanes = partitions) or [`figure-flow.html`](../assets/figure-flow.html) |
| State machine | Which states can one item be in, and what moves it? | FSD | Engine `stateDiagram-v2` |
| Sequence | Who calls whom, in what order, for one scenario? | FSD · API doc | Engine `sequenceDiagram` |
| Communication | Same as sequence, drawn as numbered links between objects | Rare | `figure-flow.html` (numbered ①–⑥ steps) |
| Timing | How do states change against a time axis? | Embedded or real-time work | `figure-roadmap.html` lanes as lifelines; or PlantUML timing outside house style |
| Interaction overview | Which sequences run in which order? | Rare | `figure-swimlane.html`, each step names its sequence figure |

## Architecture

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| C4 level 1 system context | Who outside does the system talk to? | BRD · SRS · ARCH | Figure [`figure-context.html`](../assets/figure-context.html) ([layout](layout-context.md)) |
| C4 level 2 container | Which apps and data stores make up the system? | ARCH | Figure [`figure-container.html`](../assets/figure-container.html) ([layout](layout-container.md)) · Mermaid `C4Container` |
| C4 level 3 component | What is inside one container? | ARCH (only for complex containers) | `figure-container.html` zoomed in (see its layout) |
| C4 level 4 code | Classes inside one component | Generated from code when needed | `figure-class.html` |
| Cloud architecture | Which cloud services are used? | ARCH · quote | Figure [`figure-cloud.html`](../assets/figure-cloud.html) ([layout](layout-cloud.md)) · Mermaid `architecture-beta` |
| Network topology | Which zones, firewalls and links connect the machines? | ARCH · security review · ops | Figure [`figure-network.html`](../assets/figure-network.html) ([layout](layout-network.md)) |
| Message or event flow | What does one order or message pass through? | FSD · ARCH | Figure [`figure-flow.html`](../assets/figure-flow.html) ([layout](layout-flow.md)) |
| ArchiMate (enterprise layers) | How do business, application and technology layers link? | Enterprise architecture only | `figure-container.html` with three layer bands; notation per ArchiMate ([Standards](#standards)) |

## Data

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| ER / database schema | Which tables exist and how do keys link them? | ARCH · data dictionary | Engine `erDiagram` (physical schema: add column types) |
| Data flow diagram (DFD) | Where does data come from, where is it stored, which process changes it? | SRS · threat model (`security-audit`) · PDPA records | Figure [`figure-dfd.html`](../assets/figure-dfd.html) ([layout](layout-dfd.md)) |
| Data lineage | Which sources and jobs produce this report field? | Data platform docs | `figure-dfd.html` read left to right, or `figure-flow.html` |
| Threat model | Where does data cross a trust boundary, and what can go wrong there? | Security review | `figure-dfd.html` with trust boundaries; threats listed by `security-audit` |

## Process

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Flowchart | What are the steps and decisions of one task? | Any | Figure [`figure-flow.html`](../assets/figure-flow.html) · Mermaid `flowchart` |
| Swimlane / BPMN | Who does which step across departments? | BRD as-is and to-be · SOP | Figure [`figure-swimlane.html`](../assets/figure-swimlane.html) ([layout](layout-swimlane.md)) |
| As-is / to-be | What changes between today's process and the new one? | BRD | Two `figure-swimlane.html` figures with the same lanes, changed steps marked |
| Value stream map | Where does time go between request and delivery? | Process improvement | `figure-swimlane.html` with a time row under the steps |
| Decision tree | Which answer follows from which conditions? | Rules · support guides | Mermaid `flowchart` or `figure-mindmap.html` read left to right |

## Product and UX

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| User journey map | What does the user do, feel and get stuck on at each stage? | Product brief · UX spec | Figure [`figure-journey.html`](../assets/figure-journey.html) ([layout](layout-journey.md)) · Mermaid `journey` |
| User story map | Which stories belong to which activity, and which release? | Product backlog · plan | Figure [`figure-storymap.html`](../assets/figure-storymap.html) ([layout](layout-storymap.md)) |
| Site map / screen map | Which screens exist and how are they grouped? | UX spec · FSD | Figure [`figure-sitemap.html`](../assets/figure-sitemap.html) ([layout](layout-sitemap.md)) |
| Wireframe · mockup · screen flow | What does each screen look like and where does it lead? | UX spec | Skill `ui-craft` (`mockup/<Project>-mockup.html`) |

## Project

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Gantt | Which task runs when, and what depends on what? | Project plan | Engine `gantt` |
| Timeline / roadmap | What ships in which period, per stream? | Plan · proposal | Figure [`figure-roadmap.html`](../assets/figure-roadmap.html) ([layout](layout-roadmap.md)) · Mermaid `timeline` |
| Dependency graph | Which piece must finish before which? | Plan · build order | Mermaid `flowchart LR` |
| Kanban board | What is in progress right now? | Status page | Mermaid `kanban` |
| RACI | Who is responsible, accountable, consulted, informed? | Plan | A table in the document, not a diagram |
| Burndown · velocity | Is the work on pace? | Status report | Skill `dataviz` or Mermaid `xychart-beta` |

## Other

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Mind map | What topics hang off one subject? | Workshop notes · scope talk | Figure [`figure-mindmap.html`](../assets/figure-mindmap.html) ([layout](layout-mindmap.md)) · Mermaid `mindmap` |
| Fishbone (cause and effect) | Which causes lead to one problem? | Postmortem (`incidents-and-monitoring`) | `figure-mindmap.html` with cause groups as branches |
| Wardley map | Which parts are commodity and which are our edge? | Strategy · build-or-buy | Figure [`figure-wardley.html`](../assets/figure-wardley.html) ([layout](layout-wardley.md)) |
| Git branching | How do branches split and merge? | Developer guide | Mermaid `gitGraph` |
| Sankey | How does a quantity split along paths? | Report | Skill `dataviz` (Mermaid `sankey-beta` 12.4.1 rejects Thai labels, tested 2026-12-10) |
| Quadrant | Where do items sit on two axes (effort and value)? | Prioritising | Mermaid `quadrantChart` |
| Block | Which blocks make up a system, at a glance? | README | Mermaid `block-beta` |
| Packet | Which bits and bytes make up a message? | Protocol spec | Mermaid `packet-beta` |
| Requirement | Which requirement is met or verified by what? | Traceability | Mermaid `requirementDiagram`; a delivered document uses a table |

## Standards

Follow the official notation when a reader may know it. Links checked 2026-12-10:
- C4 model: <https://c4model.com/diagrams> (opened)
- ArchiMate 3.2: <https://pubs.opengroup.org/architecture/archimate32-doc/> (opened)
- Wardley mapping: <https://learnwardleymapping.com/> (opened)
- Mermaid diagram types: <https://mermaid.js.org/intro/> (opened)
- PlantUML timing and ArchiMate syntax: <https://plantuml.com/timing-diagram> · <https://plantuml.com/archimate-diagram> (opened; PlantUML output is not house style)
- UML 2.5.1 and BPMN 2.0.2 (OMG): <https://www.omg.org/spec/UML/2.5.1> · <https://www.omg.org/spec/BPMN/2.0.2> (the site refused automated fetches on 2026-12-10, so not opened)

Each `layout-*.md` names the notation source its template follows.


## reference: diagram-figures.md

<!-- merged from skill `diagram-figures` on 2026-11-27 · description was: Use when a document or slide needs a designed diagram -->
# Diagram Figures — designed figures (HTML template → PNG) for documents, slides and print

> **One rule:** the figure's main colour = the project's main colour. Look for it in the order in step 5. Only if nothing is found, use the house palette `#2A78D6` from `design-gate/parts/polished-document-style/references/theme-colors.md` ("ค่าตั้งต้นประจำบ้าน", the house default).

> **Pre-work gate (every time):** read the owner's theme → search live for a reference → 3 genuinely different directions → check `design-gate/no-ai-look` before sending. Follow the section "ด่านก่อนลงมือ" (pre-work gate) of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts; the search finds this piece's structure). Close the work with a line `ด่านก่อนลงมือ:`.

## Use when
- A figure in a work document (business plan · process chart · research summary · BRD · SRS · ER diagram) or any figure that must look designed: client proposals · slides · print · sign-off documents, including cloud diagrams with real logos.
- The same style generated from data or code (re-issued when data changes, coordinates on a grid) → SVG/Python engine, [`engine-svg-python.md`](engine-svg-python.md).
- Dozens of Mermaid blocks (sequence · state · ER · gantt) going into Word or PDF as hand-drawn-looking figures → Mermaid engine, [`engine-mermaid.md`](engine-mermaid.md).

Not for: a quick diagram in a README · Pull Request · code note → `software-diagrams.md` (plugin `software-development`; for logos in a repo use its `diagrams` library) · how to embed a figure in markdown → `markdown-visuals.md`. Anything read by people outside the team → this skill. This skill costs time (several rounds of fixes per figure), so skip it for in-team figures.

## Steps
1. **Answer 3 questions first.** Where does the figure go (slide 16:9 · A4 page · screen)? Set `.sheet{width:...}` to match: slide 1600px · A4 portrait 1240px · A4 landscape 1750px. Who reads it (non-technical client → box names in Thai; technical team → real service names)? What single question does it answer (1 figure, 1 question)?
2. **Copy one template from `assets/` and edit it; never write your own.** All share colours, sizes, fonts and the line-drawing script.

   | Question the figure answers | Template | Details |
   |---|---|---|
   | Who outside does this system, shop or organisation talk to? (top-level overview, C4 level 1) | [`figure-context.html`](../assets/figure-context.html) | [layout-context.md](layout-context.md) |
   | Where is the real thing, and what is inside? (departments · places · machines; deployment) | [`figure-template.html`](../assets/figure-template.html) | [layout-deployment.md](layout-deployment.md) |
   | Which cloud services are used? (real AWS · Azure · Google Cloud logos) | [`figure-cloud.html`](../assets/figure-cloud.html) | [layout-cloud.md](layout-cloud.md) |
   | What does 1 item (message · order · money) pass through, in what order? (numbered ①–⑥, user → channel → internal → external) | [`figure-flow.html`](../assets/figure-flow.html) · [example](../assets/figure-flow-example.png) | [layout-flow.md](layout-flow.md) |
| Which apps and data stores make up the system? (C4 level 2; zoom to level 3 component) | [`figure-container.html`](../assets/figure-container.html) | [layout-container.md](layout-container.md) |
| Where does data come from, where is it stored, and where does it cross a trust boundary? (DFD · threat model) | [`figure-dfd.html`](../assets/figure-dfd.html) | [layout-dfd.md](layout-dfd.md) |
| Which zones, firewalls and links connect the machines? (network topology) | [`figure-network.html`](../assets/figure-network.html) | [layout-network.md](layout-network.md) |
| Who does which step across departments? (swimlane · BPMN-lite · activity · as-is/to-be) | [`figure-swimlane.html`](../assets/figure-swimlane.html) | [layout-swimlane.md](layout-swimlane.md) |
| Who uses the system for what, and where is the boundary? (use case) | [`figure-usecase.html`](../assets/figure-usecase.html) | [layout-usecase.md](layout-usecase.md) |
| Which things exist, what they hold, how they relate? (class · domain model) | [`figure-class.html`](../assets/figure-class.html) | [layout-class.md](layout-class.md) |
| What does the user do, feel and get stuck on at each stage? (user journey map) | [`figure-journey.html`](../assets/figure-journey.html) | [layout-journey.md](layout-journey.md) |
| Which stories belong to which activity and release? (user story map) | [`figure-storymap.html`](../assets/figure-storymap.html) | [layout-storymap.md](layout-storymap.md) |
| Which screens exist and how are they grouped? (site map · screen map) | [`figure-sitemap.html`](../assets/figure-sitemap.html) | [layout-sitemap.md](layout-sitemap.md) |
| What ships in which period, per stream? (timeline · roadmap) | [`figure-roadmap.html`](../assets/figure-roadmap.html) | [layout-roadmap.md](layout-roadmap.md) |
| What topics hang off one subject? (mind map · fishbone) | [`figure-mindmap.html`](../assets/figure-mindmap.html) | [layout-mindmap.md](layout-mindmap.md) |
| Which parts are commodity and which are our edge? (Wardley map) | [`figure-wardley.html`](../assets/figure-wardley.html) | [layout-wardley.md](layout-wardley.md) |

   Any other type (sequence · state · ER · Gantt · UML types without a template): [`diagram-catalog.md`](diagram-catalog.md) says what to start from.

3. **Header needs all 6 parts:** project logo (`<img class="logo">` → the project's `assets/logo/`; if there is none, say so in the report) · title · 1-line sub-title (what the real thing is, not an expansion of the title) · figure number · version and date · owner. Wrong/right sub-title example: [`design-system.md`](design-system.md), "Figure header".
4. **Sizes.** Sizes, spacing and corners are already in `:root` of `assets/figure-template.html`; do not set new values in your figure; change tokens in the shared template or theme file so the whole set follows. Icon frame ≥ 66px (below 56px looks hollow). Connectors vertical or horizontal only, bent with rounded corners; no diagonals. Full table: [`design-system.md`](design-system.md), "Size system" (open when adjusting or writing a template). Text size follows the placed size: for a figure placed in an A4 document, smallest text after placing must be ≥ 7 pt → `minimum px = 0.247 × canvas width(px) ÷ placed width(cm)` (2000px canvas: 29px on a 17 cm page, 20px on 25.7 cm). Make boxes wide enough that Thai names are not cut mid-word. In-document version uses `?embed=1` (hides header); aspect ratio width ÷ height ≥ 1.46 for a landscape page; one `figure-theme.css` for the whole set.
5. **Colour.** Stop at the first hit:
   1. `doc-theme` in the project's documents (`design-gate/polished-document-style`, section "ธีมของเอกสาร").
   2. The project's brand colour: `--primary` · `--brand` · `--accent` in CSS · `primary` in Tailwind / UI theme · `colorPrimary` in a mobile app · brand kit · logo. Read the background colour from the same places (`--background` · `--bg` · dark or light mode), because figures follow the project's design.
   3. Nothing yet → search live per `design-gate/design-references` (plugin `superuser`), type `document`, then extract colours from the chosen work. Use the stored colour library only if live search is not possible.
   4. Live search not possible → use `#2A78D6`, write `(รอยืนยัน)` in the report, carry on without asking, and list a tone from [references/colour-by-domain.md](colour-by-domain.md) for later.

   Never use a colour from an example or reference image. In HTML templates change `--accent` in `:root` (SVG/Python: `ACCENT` in `theme.py`); background that follows the project → append `#accent=<main colour>&bg=<background colour>` to the file name. The 7 icon colour groups (`t-neutral` · `t-edge` · `t-app` · `t-view` · `t-data` · `t-alert` · `t-warn`) and provider/structural exceptions: [`design-system.md`](design-system.md), "Colour system". An 8th colour means colour is used for looks. The main colour must show across the whole figure, with 1 `.focus` card (brand border), a 6px main path and thin grey secondary lines; the glow on them belongs only to a figure set whose owner approved the dot-grid look. Full rules: [`focal-point-and-layout.md`](focal-point-and-layout.md).
6. **Icons.** If an official icon exists (AWS · Azure · Google Cloud · Kubernetes · most open-source tools), use it from `assets/icons/` (205 selected) or `python assets/find-icon.py <name>`; groups, commands, licences in [references/icons.md](icons.md). If not, or it is our own system, draw a line icon (`viewBox 0 0 24 24` · `stroke-width 1.6` · no fill · round caps · readable at 24px, max 3 strokes of detail) and footnote that it is not an official logo (the template has this line). Never mix official and hand-drawn icons in one figure. Never use a logo so that it looks like the provider endorses it.
7. **Wires.** Same column → down arrow `.down`. Across columns → the `WIRES` list at the end of the file (`{from, fs, to, ts, tp, label}`); the script draws after layout; never write fixed coordinates. Vertical or horizontal only, rounded bends via `elbow()` (use `mx` when lines share a channel). A label sits beside its line in the gap (`side`), never on a bend, a second line or a box border, and at least 8px clear of each; the gap is wider than the label plus 48px (longer → raise `gap` of `.stage`). Two labels in one gap: set `lp` 0.3 and 0.7 so each has its own stretch. Request and response are two lines, not a double arrow (Azure Well-Architected, opened 2026-12-06). At most 5 cross-column lines per figure, to the smallest correct box. A label says what flows (`HTTPS 443`), not `เชื่อมต่อ`; no label if nothing to say; a not-yet-real connection uses `planned:true` with a footnote. Code example: [`wires.md`](wires.md) (open when writing `WIRES`).
8. **Layout of process and team charts.** Read top to bottom, 1 level per tier (left to right only with a time axis). Middle element (`.focus`) in the centre, whole figure centred. Same-level things in one frame and one row, with a group name on the border; frame has a solid 1px border and a one-step tinted fill; equal card height; see [`design-system.md`](design-system.md) "Frames and depth". One line into a frame if all boxes receive the same thing. Line channels outside frames. Bends are curves (~12px radius), cards 16px corners, frames 20px. Every box has a name and a 1-line description. Details: [`focal-point-and-layout.md`](focal-point-and-layout.md).
9. **Thai.** Headings `line-height` ≥ 1.4, body and descriptions ≥ 1.5, and never a fixed height on a text box (upper vowels and tone marks get cut). Description text ≥ 12px. Thai has no word spaces, so put `<br>` yourself in long text, and never break inside words like ทีละ · สต็อก · ร้านค้า · เช็ก (`white-space:nowrap`). Wrap every phrase between `·` in nowrap; the only break points are ` · ` and spaces. Column width = longest nowrap phrase + 32 padding + 66 tile + 16 gap. After render, assert `scrollWidth <= clientWidth` for every text node and no heading above 1 line unless planned. Font order `"Noto Sans Thai","IBM Plex Sans Thai",Tahoma,Loma` is set in the templates; if the machine has no Thai font vowels land wrong, so always render and look.
10. **Render and look. Never skip.**
    ```bash
    pip install playwright && playwright install chromium
    cp <skill>/assets/render-figure.py docs/figures/render.py     # first time in the project
    python docs/figures/render.py                  # every figure in docs/figures/src/ → docs/figures/*.png + docs/figures/doc/*.png
    python docs/figures/render.py arch-01 --min-px 20             # chosen figures · smallest text by placed size (step 4)
    python assets/render-figure.py figure.html figure.png 2       # single file (slide · trying a direction)
    python scripts/check-figure-geometry.py docs/figures/src     # exit 0 = pass: diagonals, square corners, overlapping labels, lines over text
    python scripts/check-figure-source.py docs/figures/src       # every figure starts from this skill's skeleton
    ```
    Always use multiplier 2 (1 is blurry when enlarged). Folder mode makes 2 versions per figure (full + `?embed=1`) and checks text smaller than `--min-px`, wrapped names or labels, overflow, overlapping labels: `problems: 0` and exit 0 = pass. Keep `render.py` at `docs/figures/render.py` next to `src/`, never in `.workspace/` or a scratchpad; never delete `docs/figures/src/` (.png files are only output). Send the client a PNG; keep the HTML source in the repo.
11. If a figure comes out wrong (missing arrowhead, line to the wrong box, missing Thai vowels, label over a box), open the symptom → cause → fix table [references/pitfalls.md](pitfalls.md) before fixing it yourself.
12. **When the owner points at a version they like, start from that version.** Change only what the owner named, keep what they liked, and send 2–3 options that differ in how the frame is drawn (border, fill step, shadow), not a full redraw. A full redraw loses what they liked (owner 2026-12-06: "รูปที่สร้างใหม่มันดูไม่สวย ผมว่า 2026-12-06_08-55-18.png ดีแล้วนะ ลองปรับอีกนิด"). Turn short feedback words into concrete changes with `design-gate/design-references` `references/feedback-to-change.md`.
13. Run `design-gate/no-ai-look` item 3 (for HTML, run its script; also eye gate 3.2; 0 findings from the script is not yet a pass). Hand-off by medium: slide → `slide-deck` · Word / PDF → `document-design` · SRS → `requirements-writing` · app screens → `ui-craft`.

## Check before done
- [ ] Every cross-column wire has an arrowhead; no line crosses a box or text; labels sit beside their line, clear of other lines, bends and box borders.
- [ ] Frames are visible in a half-size render: border, fill step and shadow all present; spacing is on the 8px scale; no label closer than 8px to any border; no text wrapped inside a phrase.
- [ ] Colour is neither pale nor loud ([design-system.md](design-system.md), "Colour strength").
- [ ] Thai text complete (no missing vowels or tone marks, no word cut mid-word).
- [ ] Exactly one `.focus` box; header has all 6 parts; logo shows; figure has a date and owner.
- [ ] Shrunk to 25% width, you can still tell what is where.
- [ ] Smallest text converted to pt at the placed size is ≥ 7 pt.
- [ ] Someone who has never seen the system can answer the original question.
- [ ] Icons are all official or all hand-drawn; no diagonal lines or sharp corners.
- [ ] The line `ด่านก่อนลงมือ:` closes the work.

## References
- [`focal-point-and-layout.md`](focal-point-and-layout.md) — open when styling a figure, laying out a process chart, or sizing for a placed page
- [`design-system.md`](design-system.md) — open for header example, size table, colour groups
- [`colour-by-domain.md`](colour-by-domain.md) — open when the colour step falls to the house palette
- [`icons.md`](icons.md) · [`wires.md`](wires.md) · [`pitfalls.md`](pitfalls.md) — open for icons, `WIRES` code, a wrong-looking figure


## reference: engine-mermaid.md

# Mermaid → right-angle figures with rounded corners

Route 3 of `diagrams`. Use it when a document has dozens of Mermaid blocks (sequence · state · ER · gantt) and must be delivered as a Word or PDF file that looks designed.
An image drawn by Mermaid itself has free-curved, diagonal lines and colours that do not match hand-drawn figures. This engine reads the original blocks and redraws them with the same rules as the HTML templates.

## What you get

- Vertical or horizontal lines only, bent with rounded corners (radii are in `theme.py`: `WIRE_R` 12 · box `BOX_R` 10)
- Line labels are white with a light border, and a checker makes sure no label overlaps a box or a line
- The one main box is a dark card with a gradient border, matching the `.focus` box
- Layout is done by ELK (`elkjs`, layered + orthogonal), so you do not place coordinates yourself

## Use

1. Copy the folder `assets/mermaid-engine/` to `docs/figures/src/gen/`
2. Edit `figures.json`:
   - `prefix` is the project name exactly as the line `ชื่อโปรเจกต์` under "กติกา" in `.claude/superuser/CONTEXT.md` (`workspace-rules/document-naming` section 2), such as `Capit` → `Capit-arch-er.png`
   - `drafts` is the folder of `.md` files that hold Mermaid blocks
   - `skip` is the blocks that already have a hand-drawn figure
   - `captions` replaces captions generated from headings
3. Edit `theme.py`: make `ACCENT` and `SECOND` match the project's `doc-theme`, and `MEASURE_FONTS` must point at real font files on the machine
4. Run `python build.py`. You get `docs/figures/<prefix>-<file>-m<N>.png` and `map.md`, which says which block became which file
   - If `elkjs` is not installed yet, `elk.py` installs version 0.9.3 into the configured `node_modules` folder by itself
5. Always check the output:
   - A `PROBLEM` line means a diagonal line, an overlapping label, or an unreadable block. Do not deliver while any such line remains
   - Open and look at at least 1 figure of each type

## Limits

- Works for 4 types: `sequenceDiagram` · `stateDiagram-v2` · `erDiagram` · `gantt`. Draw a flowchart as an HTML template (item 2 of SKILL.md), because flowcharts are the figures people read most
- The figure is 1240px wide to fit a portrait A4 page. If a figure has more than 7 participants, the text gets small; split the figure or put it on a landscape page


## reference: engine-svg-python.md

# SVG/Python engine — figures generated from data or code

Route 2 of `diagrams`. Use it instead of the HTML skeleton when a figure must be generated from data or code. Examples: several figures that must be re-exported every time the data changes, or a figure where you control every position on a grid with right-angle lines and rounded corners.
Python writes the SVG onto the grid, then renders it to PNG. Icons and logos come from the same library as the HTML skeleton ([icons.md](icons.md)).

The cost is time, because 1 figure takes several rounds of fixes. So use it only for figures that people outside the team will see, and see repeatedly.

> **Main colour = the project's main colour.** Find it in the order given in `diagrams` → `references/diagram-figures.md` section 5 (colour system), then put it in `ACCENT` in `theme.py`. Use the house colour `#2A78D6` only when that order finds nothing at all.

---

**Contents**
- [0 · Colour comes from the work — do not stop to ask](#0--colour-comes-from-the-work--do-not-stop-to-ask)
- [1 · Order of work](#1--order-of-work)
- [2 · File layout](#2--file-layout)
- [3 · Rule 1 — grid first, lines after](#3--rule-1--grid-first-lines-after)
- [4 · Connector lines](#4--connector-lines)
- [5 · Labels on lines — only two roles](#5--labels-on-lines--only-two-roles)
- [6 · Zones](#6--zones)
- [7 · Icons and logos](#7--icons-and-logos)
- [8 · Rendering](#8--rendering)
- [9 · Check loop — do not skip](#9--check-loop--do-not-skip)
- [10 · Constants that work](#10--constants-that-work)
- [11 · Legend bar](#11--legend-bar)
- [Abbreviations](#abbreviations)

## 0 · Colour comes from the work — do not stop to ask

**If the source document already declares a `doc-theme`, use that value and do not ask again.**
(See `design-gate/polished-document-style`, section "Document theme".) If there is none yet, follow the steps below, then write the result back into `doc-theme`.

**No brand colour → follow the order in `diagrams` → `references/diagram-figures.md` section 5:** use the house value `#2A78D6`, write `(รอยืนยัน)` (awaiting confirmation) in the report, and carry on without stopping to ask.
Put a tone suggested from the content, using the table in [colour-by-domain.md](colour-by-domain.md), in the report so the user can choose later.

Put **one main colour** in `ACCENT` in `assets/svg-engine/theme.py`. All light and dark shades
are computed from it with `tint()`, so the drawing code has no other colour hard-coded.

The only colour not tied to `ACCENT` is `EXCEPT_HUE`, for the "exception" label. It must always differ from the main colour.
If the main colour is already orange, change `EXCEPT_HUE` to another contrasting colour.

---

## 1 · Order of work

1. Read all existing diagrams first, then ask **what question this figure answers**. 1 figure answers 1 question.
2. Pick the colour by section 0 (no colour → house value + `(รอยืนยัน)`).
3. **Place every box on the grid before drawing any line.** This is the most important step. See section 3.
4. Finish `theme.py` and `ref.py` first, then write the figure file.
5. **Render, then open the image file and look at it.** Checking that the script ran without errors is not enough.
6. Once the figure is clean, write it to the target folder. Move the old figure to `.workspace/`.

---

## 2 · File layout

```
architecture/
  01-system-context.png      ← output; the number prefix follows reading order
  _src/
    theme.py                 ← all colours — edit here only
    ref.py                   ← visual language: zones, units, lines, labels, legend bar
    render.py                ← SVG → PNG with Playwright at 2x
    d01.py … dNN.py          ← one file per figure; layout only
    logos/                   ← product logos + colors.json
```

Copy the whole folder [`assets/svg-engine/`](../assets/svg-engine/) to `_src/` and start from there. [`d01.py`](../assets/svg-engine/d01.py) is a sample figure that really renders.

---

## 3 · Rule 1 — grid first, lines after

Diagonal lines are hard to read, and bending the lines afterwards does not help. **Fix the positions.**

```python
CA,CB,CC,CD,CE,CF = 178,452,678,896,1080,1312   # columns
R1,R2,R3          = 288,458,624                  # rows, spaced ~170 apart
```

Every box sits on an intersection of a column and a row, and none strays off the grid.
When all points sit on the same lines, the connectors are right-angled by themselves with no bending.

### Midpoint rule

A node that receives from several paths must sit **midway between those paths**, not stick to one row.
If it also sends on to several paths, it must sit midway between the outgoing paths too.

Use **one merge point and one split point** so the lines are symmetric.

```python
RM = (R1+R2)//2      # Nginx sits midway between the two incoming rows
J1, J2 = CB-74, CB+86

flow([(CA+34,R1),(J1,R1),(J1,RM),(CB-30,RM)])   # enters from above
flow([(CA+34,R2),(J1,R2),(J1,RM),(CB-30,RM)])   # enters from below
flow([(CB+30,RM),(J2,RM),(J2,R1),(CC-30,R1)])   # leaves going up
flow([(CB+30,RM),(J2,RM),(J2,R2),(CC-30,R2)])   # leaves going down
```

### Wiring channels

A line that must cross the grid **must not run over a row that holds boxes.** Reserve separate channels for it.

```python
TB = 238        # top channel — at least 36 from the zone edge
MB = R3-48      # middle channel — between rows
```

---

## 4 · Connector lines

All lines are right-angled, with corners rounded at radius 14. This makes the figure look much more refined without losing clarity.
`ref.flow(pts, dashed=False, arrow=True)` computes the rounded corners itself.

**The arrowhead must end at the icon edge, not at the name label.** For example `CD-30` when the icon is 46 wide.

---

## 5 · Labels on lines — only two roles

| Role | Colour | Use for |
|---|---|---|
| Normal | light shade of `ACCENT` | what normally flows along the line |
| Exception | `EXCEPT_HUE` | a path that does not pass the front gate · special cases |

**A figure may have only one exception label.** If there are 2 or more, no label really stands out.

A label says **what flows through**, such as `SQL` `/api/` `DICOM 11112`, not `เชื่อมต่อ` (connect).

---

## 6 · Zones

A zone is a frame with a very light fill. Its name label is a white capsule that straddles the border and has a coloured dot in front.

```python
zone(x, y, w, h, "ห้อง Server ของโรงพยาบาล", "physical")
```

| Type | Line | Meaning |
|---|---|---|
| `physical` | solid | A real physical boundary: room, building, machine |
| `logical` | dashed | A logical boundary: Docker Compose · namespace · VPC |
| `outside` | dashed | Outside the system we look after |

The reader sees at once which one physically exists. Nest zones no more than 3 levels deep.

---

## 7 · Icons and logos

Icons **float on the background with no frame and no tile.** The name and description sit below the image.

```python
unit(cx, cy, "Nginx", "ประตูเดียวที่เข้าระบบได้", slug="nginx")
#  logos/<slug>.svg exists → use the real logo, filled with the colour from colors.json
#  does not exist         → use a line symbol of our own design
```

Values that work: icon 46 · name 11.5 bold, placed `size/2+20` from the centre · description 10, placed `size/2+35` from the centre.

Take logos from this skill's icon library ([icons.md](icons.md)). Run `python assets/find-icon.py --group brands <name>` from the `diagrams/` folder, then `--copy` the result into `_src/logos/`.
Simple Icons gives single-colour SVG with `viewBox 0 0 24 24` and comes with `colors.json`, which holds each brand's official colour code.

### Trademarks — do not skip

- A logo belongs to its owner. You may use it to refer to the product itself in the diagram,
  but **do not alter its shape, do not stretch or squash it, and do not make it look as if the owner endorses the figure.**
- If a product has no logo file, use a symbol instead, and **name that product in the note under the figure.**
- Do not download new logos on your own. Use the set that exists, or have the user get them from that project's brand page.

---

## 8 · Rendering

```bash
pip install playwright && playwright install chromium
python render.py d01.svg ../01-architecture.png 1400 860
```

Always render at 2x, because 1x gives a blurry image when enlarged on a slide.

Thai text needs a Thai font on the machine that renders, declared in the `font-family` of `<svg>`.
**Do not use Python Imaging Library (PIL) to draw mixed Thai and English text**, because it produces square boxes in place of letters.

---

## 9 · Check loop — do not skip

Render → open the image and look → fix → render again, until it is clean.
**These 6 problems come up every time. Check them in every round:**

1. **A label on a line covers an icon or a name.** Move it to the midpoint of the longest segment, or onto the stub.
2. **A line leaving an icon cuts through its own description.** Start the line at `cy+58`, not `cy+32`.
3. **A zone edge cuts the description of the bottom row.** The zone's bottom edge must be ≥ `R_bottom + 58 + 24`.
4. **Zone caption text sits on the border.** Merge it with the name into one capsule.
5. **An arrowhead ends at the name label, not the icon.** Make it end at the icon edge.
6. **Text overflows its frame.** Thai 11.5px ≈ 6.0 px/char · heading 15px ≈ 7.5 px/char.
   If space is short, cut words. **Do not shrink the font.**

---

## 10 · Constants that work

```
width 1400 · margin 56
centred title 22 · subtitle under title 12.5
unit name 11.5 bold · description 10 · label on line 10.5
connector 1.6 · zone border 1.4 · corner radius 14 · label height 21
```

---

## 11 · Legend bar

Every figure ends with a single bar that says what each kind of frame means and where the 2 label colours differ.
After it come 2–4 lines of notes. These include the trademark line and references to other related figures.

---

## Abbreviations

- **SVG** — Scalable Vector Graphics
- **PNG** — Portable Network Graphics
- **PIL** — Python Imaging Library


## reference: focal-point-and-layout.md

# Focal point, layout of process charts, placed size · diagram-figures

Open when you build or restyle a figure and need the full rules behind the short lines in `diagram-figures.md`.

## Placed size, two versions, one theme file

- **Text size depends on where the figure will be placed, not on the canvas.** A figure placed in an A4 document must be worked back from the placed size: the smallest text after placing must be ≥ 7 pt → `minimum px = 0.247 × canvas width(px) ÷ placed width(cm)`. A 2000px canvas on a 17 cm portrait page = 29px; on a 25.7 cm landscape page = 20px. After enlarging the font, boxes must be wide enough that Thai names are not cut mid-word.
- **2 versions from one source file:** the full version (all 6 header parts, for standalone or slide use) and the in-document version (`?embed=1` hides the header because the document's caption already says it; a repeated header makes the figure smaller and cluttered). Make the aspect ratio wide enough to fill a landscape page (width ÷ height ≥ 1.46).
- **The whole set of figures uses one CSS file** (`figure-theme.css` next to the source files) that pulls colour, font and logo from the project's identity (`assets/logo/` · mockup tokens). Change it in one place and every figure follows.
- **The beauty gate for figures** runs together with the beauty gate for documents (`document-design` → `references/branded-document-design.md` step 2): main path is a solid line in the strong colour · secondary lines grey · a legend · flow order numbered when there are more than 3 steps.

## Colour weight

Limit the number of colours, not the weight of colour. The main colour must be visible across the whole figure, not only in the header bar. Labels that must be found fast (step number · owner · status) use a solid fill · card headers are plain text with the icon tile beside them; only the `.focus` frame gets a coloured tab (a full-width band is rejected as loud, [design-system.md](design-system.md) "Colour strength"; a thick colour stripe beside a rounded card is an AI signal in `design-gate/no-ai-look`) · summary boxes use a dark fill · pastel colours only as a fill that has text or a dark border with it · check with the "colour power" axis in the beauty gate of `ui-craft` (`ui-craft/references/states-and-checks.md`, plugin `software-development`).

If you found a colour in step 5 item 2 but there is no `doc-theme` yet, declare a `doc-theme` with that value so the project's figures, documents and slides share it.

## A figure needs a focal point, not flatness

A readable but flat figure (white cards that all look alike, all lines the same thickness) draws the user's "better, but still not striking". Ways that pass the beauty gate:

| Part | What to do |
|---|---|
| Canvas | Use the same background as the app's identity. A dark app gets a figure that is dark all over (not a white frame around a dark image) · faint dot-grid pattern, at most 8% opaque, for depth, only in a figure set whose owner approved the dot-grid look (below); otherwise plain white ([pitfalls.md](pitfalls.md)) |
| Main path | 6px thick in the brand colour + glow in an approved dot-grid set (`filter: drop-shadow(0 0 8px <brand colour 75%>)`) · secondary lines thin, grey, no glow. The difference is clear enough that the legend need not be read |
| Focal point | 1 `.focus` card per figure: 3px brand-colour border, plus surrounding glow and an icon with brand-colour fill in an approved dot-grid set · other cards' fill blends into the canvas |
| Sequence badge | Brand-colour fill, text in the canvas colour + a light glow in an approved dot-grid set |
| Contrast | Secondary text on a dark fill ≥ 7:1 (light grey, not mid grey) |
| Theme | Every colour is a variable in a single css file · arrowheads read colour from the variable (`getComputedStyle`), no values hard-coded in JavaScript · meaning colours (`t-app` `t-alert` `t-warn`) have a dark-background pair · no colour in `style=""` of figure files |

**Dot grid + glowing lines = an approved house style** (the exception "an approved look always wins" in `design-gate/no-ai-look`). When scanning with `slop_scan.py`, add `slop-ok` at `grid-bg` and `neon-glow` of these figures, with a short reason. The approval holds per figure set, not for every figure: a set whose approved look has no dot grid keeps none, and a critic counts an unrequested one as an AI tell (Quanton E3, 2026-12-06). The glow on lines, the focal card and badges, and the brand-colour fill of the focal icon, belong to this look only; elsewhere the focal box keeps its border and the tinted tiles in [design-system.md](design-system.md).

**How to choose a direction:** write 3 directions as override css, inject them into 2 real figures at render time (`add_init_script` before the line-drawing script runs) → place them next to the original → have a reviewer who did not do the work score them → edit the one theme css file and render the whole set. A dark figure in a white-page document must be a recorded decision (for example, chapter-opening pages and the cover are dark too), not an accident.

## Layout: process charts and team charts

Rule set by the user after seeing a real figure (2026-10-28): a figure with wandering curved lines and boxes scattered out of rows is confusing to read.

- **Read top to bottom**, 1 level per tier: entry → middle → receiver → result · use left to right only when there is a time axis (Gantt)
- **The middle element sits in the centre of the figure** (team lead · main system · `.focus` box), and the whole figure is centred, not pushed left leaving the other side empty
- **Things at the same level go in the same frame, in the same row**, with a group name on the border line, such as "ทางเข้า" (entry) or "agent 8 ตัว" (8 agents)
  - The frame has a solid 1px border `#CBD2DC`, a fill one tone off its parent (sheet `#FFF` → host `#F7F8FB` → group `#EEF1F6`) and, for host and focus frames only, the level-2 shadow; inner groups have no shadow. At least 24px between frames. Values are inferred from design-system practice (research 2026-12-06), not an official diagram standard; render and look
  - Cards in the same frame have equal height
  - If there are too many for one row, split into several rows in the same frame and centre the last row
- **If every box in a group receives the same thing, draw one line into the frame**, do not branch a line to every box · if each box is a different choice, draw a separate line per box and move the group name to the bottom border so the line does not cross the name
- **Line channels are outside the frame.** Lines leaving or entering a group bend in the gap between frames and do not cross a group name or a card
- **Keep it soft.** Straight runs of a line are still vertical or horizontal, but every bend is slightly rounded, soft enough not to look stiff yet still read as a corner (E3 example: radius about 12 px, smaller on short runs) · cards and group frames have rounded corners (E3: 16 px and 20 px), per "Readable first" in [design-system.md](design-system.md) · labels are capsules · group names sit on the frame border in a white pill with 8px side padding · wire labels sit in the gap, clear of every border, bend and arrowhead by at least 8px ([wires.md](wires.md)) · no sharp corners on boxes or lines
- **Thai words must not break mid-word.** The browser's word breaker splits some words wrongly (for example `เช็|กมิจฉา|ชีพ`). Keep a list of these words (ทีละ · สต็อก · ร้านค้า · เช็ก) and never break a line inside a word in the list (wrap with `white-space:nowrap`) · wrap every phrase between ` · ` in `white-space:nowrap`, so the only break points are ` · ` and spaces · column width = longest nowrap phrase + 32 padding + 66 tile + 16 gap · for a long text not in the list, put `<br>` yourself · open the figure and look at every card
- **Line height.** Thai headings ≥ 1.4, body and descriptions ≥ 1.5, never a fixed height on a text box (same numbers as `design-gate/no-ai-look`)
- **Every box has a name and a 1-line description**, not only an icon · steps connected in a sequence (1 → 2 → 3) need no frame, because they are not the same level

## Thai fonts

Font order is `"Noto Sans Thai","IBM Plex Sans Thai",Tahoma,Loma`, already set in the templates. For a figure embedded in a deck (`StageDeck` · `slide-deck`), move `"IBM Plex Sans Thai"` to the first position. A Word document uses the brand's Thai font and falls back to Tahoma if it is missing (`document-design` → `references/branded-document-design.md` item 2); a figure inside it may use a different font. If the machine has no Thai font at all, vowels silently end up in the wrong position, so always render and look.


## reference: icons.md

# Icon library — shared by the HTML skeleton and the SVG/Python engine

**205 icons are already provided in `assets/icons/`.** Nothing more to install.
They are PNG files with a transparent background at 160×160, official icons of providers and tools, split into 9 groups.

| Folder | Contents |
|---|---|
| `icons/aws/` | 39 — EC2 · RDS · S3 · Lambda · ELB · Route 53 · CloudFront · SQS · SNS · IAM · CloudWatch … |
| `icons/azure/` | 24 — VM · App Service · AKS · Cosmos DB · Blob Storage · Key Vault … |
| `icons/gcp/` | 21 — Compute Engine · GKE · Cloud Run · BigQuery · Pub/Sub · Firestore … |
| `icons/k8s/` | 16 — Pod · Deployment · Service · Ingress · ConfigMap · Secret · Node … |
| `icons/data/` | 17 — PostgreSQL · MySQL · MongoDB · Redis · Elasticsearch · ClickHouse … |
| `icons/queue/` | 6 — RabbitMQ · Kafka · Celery · NATS · ActiveMQ · EMQX |
| `icons/infra/` | 26 — Nginx · Docker · HAProxy · Traefik · Istio · firewall · router · Windows · Linux … |
| `icons/ops/` | 19 — Prometheus · Grafana · Jenkins · GitLab CI · GitHub Actions · Terraform · Vault … |
| `icons/app/` | 37 — Angular · React · .NET · Spring · Python · LINE · Slack · Stripe · user … |

The full list is in [`assets/icons/INDEX.md`](../assets/icons/INDEX.md). Open [`assets/icons/contact-sheet.html`](../assets/icons/contact-sheet.html) to see every icon on one page.

**If you need an icon that is not among these 205**, search the full library `assets/tech-icons.zip` (8,602 icons · 5 groups) with [`find-icon.py`](../assets/find-icon.py). It needs no installation and does not need the archive unpacked.

| Group | Contents |
|---|---|
| `cloud/` | 1,986 PNG · AWS · Azure · Google Cloud · IBM · Oracle · Alibaba · DigitalOcean · Firebase … |
| `platform/` | 471 PNG · databases · queues · CI/CD · monitoring · Kubernetes · programming languages · GIS |
| `brands/` | 3,461 single-colour SVG · brand logos + official colour codes in `colors.json` |
| `devtools/` | 572 coloured SVG · developer tool logos |
| `ui/` | 2,112 SVG general line icons (Lucide), not logos |

```bash
python assets/find-icon.py kafka redis                       # search by name
python assets/find-icon.py --group ui user                    # search one group only
python assets/find-icon.py --copy cloud/aws/compute/ec2.png brands/docker.svg --to docs/figures/icons
python assets/find-icon.py --colors docker                    # official logo colours
```

Pull out only the icons you use and put them next to the figure file. Do not unpack the whole library into the project. The library's licences are MIT · CC0 · ISC (see `--groups`), but logos remain trademarks of their owners.

> **About licences** — The architecture icon sets of AWS · Azure · Google Cloud
> are published specifically for drawing architecture diagrams, so they may be used in proposal documents.
> What you cannot do is use a logo in a way that suggests the provider endorses or partners with you,
> or use it as part of your own brand. If a tool has no official icon, draw a line icon yourself following [SKILL.md](diagram-figures.md) section 6.


## reference: layout-class.md

# Skeleton `figure-class.html` — classes, attributes, methods and how they relate

Answers "what does the system keep, and how do the kinds of data relate?" (domain / class model). File: [`assets/figure-class.html`](../assets/figure-class.html). Example content: "ร้านค้าออนไลน์ (ตัวอย่าง)".

Notation source: https://www.uml-diagrams.org/class-reference.html (opened 2026-12-10)

```
 Customer --1..0..*-- Order(.focus) <>--1..1..*-- OrderLine --0..*..1-- «abstract» Product
    <>                    |                                              ^
 Address               Payment                        PhysicalProduct, DigitalProduct
 legend · footnote
```

- **Each class is 3 compartments**: name (mono font, Thai meaning under it), attributes (`+ name: Type`), methods (`+ name(): Type`). `+` public · `-` private. An abstract class shows `«abstract»` and an italic name.
- **Three line kinds, set by `kind` in `WIRES`**: `assoc` plain line · `comp` filled diamond at the `from` end (the whole; the part dies with it) · `inh` hollow triangle at the `to` end (the parent class).
- **Multiplicity at each end** with `m1` (at `from`) and `m2` (at `to`): `1` · `0..1` · `0..*` · `1..*`. It sits 10px off the box and above or beside the line, never on it. The relationship name is the pill label (`side`).
- **Grid layout**: 4 equal columns, wide gaps for labels and multiplicities, tall row gap for vertical lines. Equal column widths keep vertical lines straight (`fp`/`tp` 0.5). Same-row neighbours stretch to equal height so horizontal lines are straight.
- **Two child classes under one parent** use the same `to` and `tp`; their last stretch merges into one line with one triangle.
- **One `.focus` class**: the aggregate root the question is about. Show 6 to 10 classes and only the attributes that answer the question; list the rest in the document text.
- Zoom: for a larger model draw one figure per aggregate and say in the footnote which figure holds the rest.

Edit points: header · class cards · grid positions (`#k-...`) · legend · `WIRES`. Wire rules: [wires.md](wires.md).


## reference: layout-cloud.md

# Skeleton `figure-cloud.html` — cloud diagram with provider logos

This skeleton answers "which cloud services do we use?" The skeleton file is at [`assets/figure-cloud.html`](../assets/figure-cloud.html).

Use it when the reader expects to see real Amazon Web Services (AWS) · Azure · Google Cloud ·
Kubernetes icons, like the reference diagrams the providers publish. Find the icons in the library, per [icons.md](icons.md).

```html
<div class="unit"><img src="icons/aws/ec2.png" alt="">
  <div class="name">Web Server</div><div class="desc">AZ-1</div></div>
```

**Rules specific to this skeleton:**

- **A line that crosses a boundary leaves from the edge of the boundary box** (`n-region`), not from a box inside it,
  because a line that starts from an inner box cuts diagonally across everything in the way.
- **Dashed line = a boundary the provider manages for you.** A solid orange line = a machine we look after ourselves.
  Always put these meanings in the legend.
- Show icons bare, with no frame, because a logo already has its own colour and shape.
- Use the official service name (`Amazon RDS`). The description under the name may be in Thai.


## reference: layout-container.md

# Skeleton `figure-container.html` — what runs inside the system (C4 level 2)

Answers "which programs and data stores make up this system, and how do they talk?" File: [`assets/figure-container.html`](../assets/figure-container.html). Example content: "ร้านค้าออนไลน์ (ตัวอย่าง)".

Notation source: https://c4model.com/diagrams/container (opened 2026-12-10)

```
 person ........ person                  (top row)
   |               |
 [ system boundary: web app   web app ]      [ external system ]
 [ API container (.focus)  ------------>  ]  [ external system ]
 [         database                       ]
 legend · footnote
```

- **One box = one container**: a separately running program or data store, not a Docker container. Each card has a kicker `[container: type · technology]`, a name and a 1 to 2 line job.
- **People on top, outside systems on the right**; the system boundary frame holds only containers. Show 4 to 8 containers; more means split the figure.
- **Exactly one `.focus` container**: the one the question is about. Data stores use the green `.data` tile, outside systems the grey `.ext` card.
- **Every line has a label** with what flows and the protocol (`JSON · HTTPS`, `SQL · TCP`); the arrow points to the one being called.
- **Grid does the layout**: all cards sit in one `.stage` grid, tracks A·B·C inside the frame, D for wire labels, E for outside systems. To stay straight, a wire into a wider card needs `tp` = source centre ÷ card width (here 200 ÷ 970).
- **Leave out** clusters, load balancers and replicas; those belong in the deployment figure ([layout-deployment.md](layout-deployment.md)).

## Zoom to level 3 (component)

Use the same file for the inside of one container:
1. Title it "Component — <container name>" and set the header tag to "C4 ระดับ 3".
2. The boundary frame now stands for that one container (name it in `.btag`); the cards inside become components (kicker `[component: Spring service]`); keep the one `.focus`.
3. Neighbouring containers from level 2 become the outside cards and the people, drawn as `.ext` and `.actor`.
4. Keep the same 5 edit points and the same `WIRES` list; the footnote links back to the level-2 figure.

Edit points: header · people · cards in the frame · outside cards · `WIRES`. Wire rules: [wires.md](wires.md).


## reference: layout-context.md

# Skeleton `figure-context.html` — the system and the outside world

This skeleton answers "who and what outside does this system talk to?" (C4 level 1). The skeleton file is at [`assets/figure-context.html`](../assets/figure-context.html).

```
┌─ figure header ─────────────────────────────────────────────────┐
│  users (horizontal strip) → described system (large card) ← external systems │
│  ─ staff                    ─ name + subtitle              ─ external system │
│  ─ doctor                   ─ 3-6 functions                ─ name + status   │
│  ─ admin                    ─ limitation tag                                 │
├─ legend ────────────────────────────────────────────────────────┤
│  footnote — meaning of dashed line · all abbreviations · next figure │
└────────────────────────────────────────────────────────────────┘
```

- **Users go on the left and external systems on the right**, never mixed, because people and machines are different kinds of thing.
- **The central card lists 3 to 6 functions.** More than that means you are writing an SRS (Software Requirements Specification), not drawing a figure.
- **An external system not yet connected** gets a dashed line (`planned:true`), and the card says which version plans it,
  because a figure that shows only what exists gets the question "so is HIS connected yet?" every round.
- **Always include a legend** when a shape or line carries meaning.
- **Spell out abbreviations in the footnote**, because readers on the customer side do not know what SEG is.


## reference: layout-deployment.md

# Skeleton `figure-template.html` — deployment · inside the machine

This skeleton answers "what machine does the real thing run on, and what is inside?" The skeleton file is at [`assets/figure-template.html`](../assets/figure-template.html).

It has 3 columns, left to right in the direction the data flows:

```
┌─ figure header ────────────────────────────────────────┐
│  name + subtitle              figure number · version · owner │
├────────────┬──────────────────────────┬────────────────┤
│ outside    │  ⬅ .focus box             │ destination    │
│ people,    │  what this document       │ regulations    │
│ devices,   │  explains                 │ outgoing items │
│ other      │  can nest 1 more level    │                │
│ systems    │                           │                │
├────────────┴──────────────────────────┴────────────────┤
│ footnote — related figures · icon sources              │
└────────────────────────────────────────────────────────┘
```

**Nest boxes no more than 3 levels:** column → large box → small box.
A 4th level means the figure answers 2 questions, so split it into 2 figures.

**A figure may have only one `.focus` box.** With 2 boxes, you have not yet decided what the figure is about.


## reference: layout-dfd.md

# Skeleton `figure-dfd.html` — data flow diagram with trust boundaries

This skeleton answers "what data moves between whom, and which flows cross a trust boundary?" (DFD level 0 to 1, feeds a threat model). The skeleton file is at [`assets/figure-dfd.html`](../assets/figure-dfd.html).

Notation source: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-getting-started (opened 2026-12-10)

```
┌─ figure header ───────────────────────────────────────────────┐
│ external ──F1──▶ ┌ B1 system boundary (red dashed) ──────┐ ──F3──▶ external │
│                  │  (P1) ──F2──▶ (P2)                    │          │
│                  │   │F4          │F5                    │          │
│                  │  ┌ B2 data zone ───────────────────┐  │          │
│                  │  │  ═ D1 store ═     ═ D2 store ═  │  │          │
├─ legend ─────────┴──┴─────────────────────────────────┴──┴──────────┤
│ footnote — notation, level 0 meaning, STRIDE hint, abbreviations     │
└──────────────────────────────────────────────────────────────┘
```

- **Shapes follow the Microsoft Threat Modeling Tool:** a square is an external entity, a circle is a process, two parallel lines are a data store, a red dotted line is a trust boundary. Do not mix in Gane-Sarson rounded boxes in the same figure.
- **Level 0** is the whole boundary frame as one process. **Level 1** opens it into processes `P1..Pn` and stores `D1..Dn`. Keep to 2 to 5 processes; more means split the figure.
- **Number every flow `F1..Fn`** and every boundary `B1..Bn`, so the threat model can cite them. The label says what moves and over what protocol (`HTTPS`, `TLS`), never "send".
- **A trust boundary is a closed red dashed frame** with a white pill name on its border. It is the only place red is used, so red always means "trust changes here". Nest a second boundary when a store has a different trust level (database zone).
- **Flows run straight.** Put the two ends of a flow on one row or one column so the line has no bend. A flow that crosses a boundary leaves from the process, not from the frame.
- **The footnote lists which flows cross a boundary** (these are the rows to walk with STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege).
- **Exactly one `.focus` process:** the one that handles the most sensitive data.
- A store never talks to a store, and an external never talks to a store: every flow has a process at one end.
- Process names are short verbs (two or three words); detail goes in the one-line description inside the circle or in the footnote.


## reference: layout-flow.md

# Skeleton `figure-flow.html` — what the data flows through, in what order

This skeleton answers "what does 1 message (request · job · document) pass through, and in what order?" The skeleton file is at [`assets/figure-flow.html`](../assets/figure-flow.html) · a rendered example is at [`assets/figure-flow-example.png`](../assets/figure-flow-example.png)

```
┌─ figure header ─────────────────────── ①–⑥ meaning of sequence numbers ┐
│ ┌users┐   ┌channels┐    ┌ host machine (grey) ──────────┐   ┌ external services ┐ │
│ │ person │①→│ web    │②→ │ ┌ system .focus (main colour) ┐ │③→ │ AI · API     │ │
│ │ person │①→│ LINE   │②→ │ │ layer · function      │ │   └─────────────┘ │
│ │ person │ →│ back office│ → │ │ layer · function      │ │④→ ┌ data ────────┐ │
│ └────┘   └──────┘    │ └──────────────────────┘ │   │ files · DB   │ │
│                       └─────────────────────────┘   └─────────────┘ │
├─ footnote: meaning of light fill · dashed line · all abbreviations ────┤
```

## Colour — from the project's single main colour

- Change `--accent` in `:root` in one place. The dark shade, light fill and the text colour on the main-colour fill are computed for you. (For a light colour such as yellow, the script switches the text to a dark colour so it stays readable.)
- Find the main colour in the order in `diagram-figures.md` section 5 · to try another colour without editing the file, open `figure-flow.html#accent=0F8B8D`
- **The main colour is used for only 4 things:** the border of the `.focus` box · the system name label · the data path and its sequence numbers · the project name in the figure header
- The rest of the skeleton is neutral grey: dashed groups, host machine boxes, cards. Icons use the 7 existing meaning colours (section 5).

## Rules

- **One direction, left → right**: users → channels → system → things the system calls. If a line must go back, say so in the layer's description (for example "push the reply back to LINE") instead of drawing a return line.
- **Sequence number = the path of 1 message**, not a line number. Lines that happen together share the same number (two incoming channels are both ②) · a branch that does not happen every time (such as reading an image) needs no number.
- **5–9 layers in the system box**, in the order the message passes through them · short layer names, 1–2 lines for each function. If there are more than 9 layers, split into a separate figure of the inside of the system.
- **At most 2 emphasised `.guard` layers**, and explain what they mean in the footnote.
- **Connect a line to the layer that really does the work**, not the edge of the big box. The lines are drawn above the boxes, so the arrowhead reaches the inner layer.
- **Lines that share the same gap must not cross.** Shift the bend with `mx` (a line whose end sits higher gets a smaller `mx`), and render to check every time.
- A label on a line is 1–3 short words saying what flows through (`HTTPS` · `webhook` · `ถาม LLM`) · if the start of the line carries a sequence number, use `lp:"start"` when the final segment is too short · the label never touches a group border or a second line ([wires.md](wires.md))


## reference: layout-journey.md

# Skeleton `figure-journey.html` — one user, step by step: actions, feelings, pain points, opportunities

Answers "which steps does one kind of user go through, how do they feel, where do they get stuck, and what can we improve?" File: [`assets/figure-journey.html`](../assets/figure-journey.html)

Notation source: https://www.nngroup.com/articles/journey-mapping-101/ (opened 2026-12-10)

```
┌─ figure header ─ title = the conclusion (where it hurts most) ────────┐
│ Phase     │ ① step │ ② step │ ③ step (.focus) │ ④ step │ ⑤ step │
│ Actions   │  ...   │  ...   │      ...        │  ...   │  ...   │
│ Feelings  │ dot    │ dot    │ dot (lowest)    │ dot    │ dot    │
│ Pain pts  │ red    │ red    │ red             │ red    │ red    │
│ Opps      │ green  │ green  │ green           │ green  │ green  │
├─ legend · footnote: who the user is, that the content is an example ──┤
```

- **One user, one scenario.** The footnote names the persona and the goal (NN/g: actor, scenario and expectations). Two personas = two figures.
- **5 to 7 phases, same count in every row.** Rows are a CSS grid; each phase is one cell per row, so columns stay aligned whatever the Thai text length.
- **Feelings are dots at three heights, not a line.** A line between dots is a diagonal and breaks the no-diagonal rule. Put one short word under or above each dot (`.pos` · `.neg` · `.neu`).
- **Exactly one `.focus` column**: the phase with the lowest feeling. Its border (2px, main colour) runs through all rows; set `top` on its first cell and `bot` on its last.
- **Pain points are red-tinted, opportunities green-tinted** (the `t-alert` and `t-edge` tones). Each opportunity answers the pain point above it.
- **No cross-box wires**, so no `WIRES` list; keep `id="stage"` for `check-figure-geometry.py`.
- Row labels use a soft fill (`.rl`), no frame; change `--accent` in `:root` only.
- Row label cell is a column flex (name above the English term); never put them inline.


## reference: layout-mindmap.md

# Skeleton `figure-mindmap.html` — one topic and what it branches into

This skeleton answers "what are the main parts of this topic, and what is under each?" Skeleton file: [`assets/figure-mindmap.html`](../assets/figure-mindmap.html).

Notation source: https://en.wikipedia.org/wiki/Mind_map (opened 2026-12-10) — one central topic, main branches from it, sub-topics from each branch, short keyword labels.

```
┌─ figure header ──────────────────────────────────────────────┐
│ [leaf]─[sub]─┐                              ┌─[sub]─[leaf]  │
│ [leaf]─[sub]─┼─[branch]─┐    ┌─[branch]─┼─[sub]─[leaf]  │
│ [sub]────────┘          ├[ROOT .focus ]┤                │
│ [leaf]─[sub]─┬─[branch]─┘    └─[branch]─┴─[sub]          │
├─ legend: level swatches · footnote ──────────────────────────┤
```

- **The root sits in the middle (`.root.focus`), branches go left and right**, 3 levels below it at most: branch → sub-topic → leaf. A 4th level means a second figure.
- **One grid, 7 columns** (leaf · sub · branch · root · branch · sub · leaf) and one row per sub-topic. A branch spans the rows of its sub-topics and centres on them, so most wires are straight.
- **Short keywords, not sentences.** Branch and sub-topic names are 1 to 3 words, `nowrap`. A leaf is at most 2 lines with an explicit `<br>`, in `.desc`.
- **Connectors are the `WIRES` list**: side to side, with the shared elbow (horizontal, vertical, horizontal; rounded corner). No arrowheads, because a tree line says "belongs to", not "flows to". Lines from one parent share a trunk in the gap; never draw a line across a box.
- **Colour marks the branch**: one tint per main branch (`t-*` classes), each used once, sub-topics white, leaves grey. Six branches is the limit before colour turns decorative.
- **Wire count.** `wires.md` caps cross-column lines at 5 for flow-type figures. A mind map is a tree, so it needs one wire per box; keep it readable by limiting to 6 branches and 3 sub-topics each.
- Keep the root text to the topic name plus one line; the title states the conclusion.


## reference: layout-network.md

# Skeleton `figure-network.html` — network topology with zones, firewall and VLANs

This skeleton answers "what sits in which zone, and which firewall does each path cross?" The skeleton file is at [`assets/figure-network.html`](../assets/figure-network.html).

Notation source: https://csrc.nist.gov/glossary/term/demilitarized_zone (opened 2026-12-10)

```
┌─ figure header ─────────────────────────────────────────────┐
│ ┌ internet ┐          ┌ DMZ · VLAN 50 ──────────┐          │
│ │ users    │──HTTPS──▶[firewall]──443──▶ servers │          │
│ │ partners │          │  ├── VLANs ──▶ ┌ internal LAN ┐     │
│ └──────────┘          │  └── SSH ────▶ ┌ management ──┐     │
├─ legend (one swatch per zone type + firewall) ──────────────┤
│ footnote — arrow direction rule · example IPs · abbreviations │
└─────────────────────────────────────────────────────────────┘
```

- **Left to right is trust, low to high.** Internet on the left, firewall in the middle, zones on the right. The reader follows each path across the firewall and never around it.
- **One colour per trust level:** internet grey dashed, DMZ amber, internal accent blue, management neutral solid. The dashed internet frame means "outside our control"; the DMZ is the NIST sense, a segment between internal and external networks.
- **The firewall is the one `.focus` box**, drawn as the single checkpoint with its legs named (internet, DMZ, LAN).
- **Wires go to the zone frame, not to a box inside it.** A label says port and protocol (`TCP 443`, `SSH 22`), or the VLAN ids carried, never "connect". At most 5 wires; arrows show who may start a connection.
- **A VLAN tile has the same parts every time:** VLAN id (monospace), name, one-line purpose, subnet. Tiles in one zone share one row and one icon size. Use example addresses and say so in the footnote.
- Put the middle zone level with the firewall so its wire is straight; the others use `mx` with different values so the vertical runs do not share a channel (about 24px apart).
- Keep labels on the last horizontal stretch (`lp` near 0.8, `side:"above"`), clear of bends.
- Do not draw cables, ports or every switch. Name the core switch in the zone title. Per-device detail belongs in a deployment figure.


## reference: layout-roadmap.md

# Skeleton `figure-roadmap.html` — what each stream does, in which period

This skeleton answers "which stream works on what, in which period, and which dates are fixed?" Skeleton file: [`assets/figure-roadmap.html`](../assets/figure-roadmap.html). It is a themed roadmap, not a task-level Gantt chart.

Notation source: https://www.productplan.com/learn/what-is-a-product-roadmap/ (opened 2026-12-10) — theme-based rows, a milestone line, one time horizon, one legend.

```
┌─ figure header ───────────────────────────────────────────┐
│           │ period 1 │ period 2 │ period 3 │ period 4 │  ← column heads (soft fill)
│ MILESTONE ├──────────┴───────◆───┴──◆───────┴──────◆───┤  ← one rail, diamonds with labels
│ stream A  │ [ bar ]  [ bar ===== .focus ===== ] [ bar ] │
│ stream B  │ [ bar ============ ] [ bar ============= ] │
├─ legend: bar colour = status · ◆ meaning · footnote ─────┤
```

- **Periods are columns, streams are rows.** A bar's `grid-column: start / span n` is its time span; its width never means effort. Use 3 to 6 columns and 3 to 5 streams.
- **One bar row per stream.** Bars of one stream must not overlap; if two things run at once, make two streams.
- **Exactly one `.focus` bar**: the item the rest of the plan waits for. Other bars take a status tint (`t-view` in progress · `t-neutral` planned · `t-warn` has an open condition).
- **Milestones are dates that must be met**, on one rail above the streams. A milestone near the right edge of a column uses `.end` so its label opens leftwards.
- **Bar text is a name plus one line** saying what is delivered; both `nowrap`. Make the column wide enough rather than wrapping inside a phrase.
- **No wires.** Dependencies are said in the bar text ("starts after X"); a figure with arrows between bars is a different question. The page keeps `id="stage"` so the geometry checker runs.
- Column heads, stream labels and the legend use the shared tokens (soft fill heads, hairline lane frames, level-1 shadow on bars).


## reference: layout-sitemap.md

# Skeleton `figure-sitemap.html` — screens as a tree, each linked to its part of the mockup

Answers "which screens exist, where do they sit in the hierarchy, and where is each one in the mockup?" File: [`assets/figure-sitemap.html`](../assets/figure-sitemap.html)

Notation source: https://www.nngroup.com/articles/information-architecture-sitemaps/ (opened 2026-12-10)

```
┌─ figure header ─ title = how many screens, how deep ─────────────────┐
│                     [ S1 home (.root .focus) ]                       │
│        ┌──────────┬────────┴─────┬──────────┐                       │
│   [S2 mid]    [S3 mid]       [S4 mid]   [S5 mid] ...                │
│    ├ S2.1      ├ S3.1         ├ S4.1                                 │
│    └ S2.2      └ S3.2         └ S4.2                                 │
├─ footnote: what the #anchor chips mean, ID scheme, example note ─────┤
```

- **One root, then one column per section** (`.col2`, grid `repeat(N,1fr)`: set N to the section count). Depth of 3 levels at most; deeper means a second figure.
- **Every node is an `<a class="node">`** whose `href` is the mockup file plus `#anchor` (the `M` path in the generator, here `../../../mockup/index.html#cart`). The blue chip `.lk` shows the anchor so print readers can still find it.
- **IDs**: `S2` for a section, `S2.1` for its child. Use the same IDs in the mockup so people can search for them.
- **Tree lines are CSS only**: vertical and horizontal, rounded corners, 1.6px `--line-strong`. The bus line above the sections is drawn per column (`::before` / `::after`); no diagonals.
- **Exactly one `.focus`-weight node**: the root (2px accent border). Sections are tinted `.mid`, children are plain `.leaf`.
- No `WIRES` list; keep `id="stage"` for `check-figure-geometry.py`.


## reference: layout-storymap.md

# Skeleton `figure-storymap.html` — user activities left to right, release slices top to bottom

Answers "what does the user do, in order, and which tasks ship in which release?" File: [`assets/figure-storymap.html`](../assets/figure-storymap.html)

Notation source: https://www.jpattonassociates.com/story-mapping/ (opened 2026-12-10)

```
┌─ figure header ─ title = what the first release delivers ─────────────┐
│ Backbone │ ① activity (span 2) │ ② activity (span 2) │ ...            │
│ Tasks    │ task │ task │ task │ task │ task │ task │ ...              │
│ Release 1│ story│ story│ story│ ...            (.band.focus)        │
│ Release 2│ story│ ...                                                │
│ Release 3│ story│ ...                                                │
├─ footnote: how to read, abbreviations (MVP), example-content note ─────┤
```

- **Horizontal = time order of what the user does; vertical = priority.** Higher rows ship earlier (Patton's story mapping: activity flow across, priority down).
- **Backbone** = the top row of activities (solid main colour); **tasks** sit under each activity, two columns per activity here (`grid-column:span 2` on `.act`). Change the column count in `.band` `repeat(8,1fr)` together with the task count.
- **Each release is one `.band` row** with a label cell and one `.col` per task column. A column may hold 0 to 2 `.story` cards; keep 3 releases or fewer.
- **One `.band.focus`**: the first release, a thin slice across every activity (Patton's "walking skeleton"). Do not leave an activity empty in that row.
- **All rows are `.band`** with the same 2px border and 12px padding (transparent when not focus), so columns line up with the focus frame.
- Class `.hi` marks the backbone label cell; never reuse the class name `.act` for anything but the activity cards, it carries `span 2`.
- No cross-box wires, so no `WIRES` list; keep `id="stage"` for `check-figure-geometry.py`.


## reference: layout-swimlane.md

# Skeleton `figure-swimlane.html` — who does what, across departments

This skeleton answers "how does 1 piece of work (an order, a request) move between departments, and who does each step?" Use it for as-is and to-be flows in a BRD, and instead of a UML activity diagram with partitions. File: [`assets/figure-swimlane.html`](../assets/figure-swimlane.html).

Notation source: https://en.wikipedia.org/wiki/Business_Process_Model_and_Notation (opened 2026-12-10; the OMG BPMN 2.0.2 pages returned HTTP 403 on that date, so the symbols below come from this secondary page; the "+" mark inside a parallel gateway is not confirmed there, which is why the template draws a UML fork/join bar).

```
┌ pool (one rounded frame) ─────────────────────────────────────┐
│ lane head │ ○start → [task] ─→ ◇decision ─ yes ─→ ▌fork ─→ [task] ┐   │
│ lane head │                         └ no ─→ [task] → ◉end   [task] ▐join → │
│ lane head │ …one row per department, time runs left → right        │
└───────────────────────────────────────────────────────────────┘
legend row (symbols) · footnote (abbreviations, example data)
```

- **One row per department or role**, 3 to 5 rows. The lane head is a soft-filled band with the name and a 1-line role; no coloured bar.
- **Columns are time.** Place every node with `grid-column` in the shared `--cols` track list; same column = same moment. A node never sits in a lane that does not do the work.
- **Symbols:** thin circle = start; thick circle = end (red ring = ended by an exception); diamond = decision, one exit taken; vertical bar = fork or join for parallel work; rounded box = task with a name and a 1-line description.
- **Exactly one `.focus`**: the decision diamond or the one step the figure is about. Others step down in weight.
- **Wires:** main path solid in the main colour; exception path solid grey. Every wire leaves a right side and enters a left side (`elbow()` bends once, rounded), except a branch that leaves the top or bottom of a diamond and runs straight. A hand-off to another lane is one elbow.
- **Label only branches** (`ครบ` / `ไม่ครบ`), 1 to 2 words, beside the line. Tasks need no label on their arrows.
- **Limits:** at most 6 tasks per lane, at most 1 decision per 6 tasks, nested forks only in a second figure. More means split the figure by phase.
- A join must wait for every branch of its fork; a decision branch never goes into a join.
- The cross-column wire cap of `wires.md` (5) cannot hold here: a swimlane has one wire per step. Keep each wire straight or a single elbow instead.


## reference: layout-usecase.md

# Skeleton `figure-usecase.html` — who uses the system, and for what

This skeleton answers "which actors use which functions of the system, and what lies outside it?" (UML use case diagram). File: [`assets/figure-usecase.html`](../assets/figure-usecase.html).

Notation source: https://www.uml-diagrams.org/use-case-include.html and https://www.uml-diagrams.org/use-case-extend.html (opened 2026-12-10; the OMG UML 2.5.1 pages returned HTTP 403 on that date, so these secondary pages are the source for the include and extend arrows).

```
┌ figure header ───────────────────────────────────────────────┐
│ primary   │ ┌ system boundary ──────────────────────┐ │ supporting │
│ actors    │ │ (use case) ‑ ‑ include ‑ ‑> (use case)  │ │ external   │
│ (left)    │ │ (use case) <‑ ‑ extend ‑ ‑ (use case)   │ │ systems    │
├ legend · footnote ───────────────────────────────────────────┤
```

- **Actors sit outside the boundary.** People who start a use case go left; systems that the system calls go right. Never mix the two sides.
- **A use case is an oval inside the boundary**, named with a verb phrase ("สั่งซื้อสินค้า") plus a 1-line description. The boundary label sits on its border in the main colour.
- **Association** (actor to use case) is a plain solid line with no arrowhead. Do not add arrowheads to it.
- **include:** dashed line, open arrowhead, label «include», from the base use case to the one it always uses. **extend:** dashed line, open arrowhead, label «extend», from the optional use case to the base it adds to.
- **Place related ovals in one row** (include) or one column (extend) so these lines are straight and the label sits beside them. Place grid cells with `grid-row` and `grid-column`.
- **Exactly one `.focus` oval**: the use case the reader should start from.
- **Limits:** 5 to 9 use cases, at most 4 actors per side. More use cases means a second figure per actor group.
- **Dashed means include or extend here**, not "planned" as in the other skeletons; say so in the legend.


## reference: layout-wardley.md

# Skeleton `figure-wardley.html` — where each part of the value chain stands

This skeleton answers "which parts of what the user needs are new, built by us, bought as a product, or a commodity, and which to build or buy?" Skeleton file: [`assets/figure-wardley.html`](../assets/figure-wardley.html).

Notation source: https://learnwardleymapping.com/landscape/ (opened 2026-12-10) — vertical axis is visibility to the user (user on top); horizontal axis is evolution through four stages: Genesis, Custom, Product (+rental), Commodity (+utility).

```
 near user │                 ( user )
           │            (need)     (need)
           │        (capability) (capability) (capability)
 far       │ (.focus)  (component) (component) (component)
           │ (component)                      (component)
           └──────────┬──────────┬──────────┬──────────→
              I Genesis  II Custom  III Product  IV Commodity   evolution →
```

- **Vertical = closeness to the user, horizontal = evolution.** Each node's `left` is its evolution position in percent of the plot; its `top` is the pixel row (one row per dependency level). Place by the stage description, then render and look.
- **Value chain from the top**: user, then needs, then capabilities, then components. A line means "the upper part depends on the lower part" and has no arrowhead. Draw it from the bottom of the parent to the top of the child (`fs:"b"`, `ts:"t"`): vertical, horizontal, vertical, with rounded corners.
- **Keep a link on one level step.** A line that skips a row passes through other nodes; add the missing level instead.
- **Straight when possible.** Give a parent and its main child the same `left`, so the line is one vertical stroke; keep nodes off the dashed stage dividers so no line rides on one.
- **Exactly one `.focus` node**: the part we choose to build ourselves. Other node tints show the kind (user · need · capability · bought or rented), explained in the legend.
- **Stage names have two parts**: the Thai word and the standard English name in brackets, with one short descriptor under each, so a reader needs no Wardley background.
- Positions are judgement, not measurement; the footnote says so.


## reference: markdown-visuals.md

<!-- merged from skill `markdown-visuals` on 2026-11-27 · description was: Use when a Markdown doc needs an image, SVG or ASCII art -->
# Markdown Visuals

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When NOT to use](#when-not-to-use)
- [Decision tree: which format?](#decision-tree-which-format)
- [1 · Inline SVG (for viewers that render it — not GitHub)](#1--inline-svg-for-viewers-that-render-it--not-github)
- [2 · External image files](#2--external-image-files)
- [3 · ASCII art](#3--ascii-art)
- [4 · Mermaid](#4--mermaid)
- [Combining formats in one doc](#combining-formats-in-one-doc)
- [Accessibility checklist](#accessibility-checklist)
- [Anti-patterns](#anti-patterns)
- [Quick-start recipe](#quick-start-recipe)
- [Avoid the AI look](#avoid-the-ai-look)


> **Pre-work gate (every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts, while the search finds the structure of this piece) · close the work with a `ด่านก่อนลงมือ:` line

> **Scope:** this skill decides *how a picture goes into a markdown file* (inline SVG · image file · ASCII · Mermaid) and how to embed it. What a diagram should show lives in `diagrams` (plugin `software-development`) (Mermaid in the house theme) and `diagrams` (designed figures). Document formatting around the picture lives in `design-gate/polished-document-style`.

> **Rule:** Every plan, process, design, spec, or architecture doc must show — not just tell. If you wrote "the button sits top-right," you owe the reader a picture.

## When to use this skill

- A picture *inside a markdown file* — sketch, flow or state in a business plan, report, process guide, spec or README
- Writing a plan, Functional Specification Document (FSD), Business Requirements Document (BRD), Architecture Decision Record (ADR) or architecture doc that describes layout, flow, or relationships (the diagrams themselves follow the routing rule below)
- Explaining state transitions, user journeys, or system interactions
- Comparing 2+ visual options for the user
- The user asked "show me how it looks" inside a markdown doc or chat reply

**If the doc has zero visuals and is about anything visual or structural — stop and add one.**

## When NOT to use

| Task | Use instead |
|---|---|
| "Make a mockup" — clickable HTML screens in `mockup/<Project>-mockup.html` | `ui-craft` + platform skill (`ui-craft` parts `web-app-design` · `windows-app-design` · `mobile-app-design`) (plugin `software-development`) |
| Chart colours and chart design in an app or dashboard | `ui-craft` part `web-app-design` (plugin `software-development`) → `tokens.md` "สีข้อมูล (กราฟ)" |
| Designed figure for a proposal, slide or print | `diagrams` |

## Decision tree: which format?

```
What are you showing?
│
├─ UI sketch in a doc / component state / icon → Inline SVG (doc read on GitHub → same SVG as a `.svg` file, §2)
├─ Layout sketch / box diagram / state map  →  ASCII art (boxes & arrows)
├─ Flow / process / money flow / decision   →  repo note (README · Pull Request (PR) · code note) → Mermaid (`diagrams`, plugin `software-development`)
│                                              project document (BRD · Software Requirements Specification (SRS) · FSD · ADR) or read outside the team → `diagrams`
├─ Architecture / Entity-Relationship (ER) / class → same rule as the line above
├─ Designed figure (proposal, slide, print) →  diagram-figures → embed the PNG as an image file (§2)
├─ Data viz (chart, pie, quadrant)          →  Mermaid pie/quadrant OR inline SVG, colours from ui-craft part web-app-design (plugin `software-development`) tokens.md "สีข้อมูล (กราฟ)"
├─ Photo, screenshot, complex illustration  →  External file → ![alt](figures/x.png) (file in `docs/figures/`)
└─ Quick concept in chat reply              →  Inline SVG or ASCII (no external file)
```

**Routing rule (same in `diagrams`):** markdown in a repo read by the team (README · PR · code note) → Mermaid via `diagrams` · a project document (BRD · SRS · FSD · ADR · ER · flows) or anything people outside the team read → `diagrams`.

**Follow the tree above.** Where the doc will be read decides inline SVG vs image file:

- **Inline `<svg>` renders** in VS Code preview, Obsidian, many static-site generators and chat replies.
- **Inline `<svg>` does not render on GitHub** — GitHub's sanitizer drops the `<svg>` element, so the reader sees nothing. Other hosts (GitLab, Bitbucket): preview before relying on it.
- **Doc will be read on GitHub** → save the SVG as `docs/figures/x.svg` and reference it with `![alt](figures/x.svg)` or `<img>` (§2). It still versions cleanly in git and stays editable.

## 1 · Inline SVG (for viewers that render it — not GitHub)

### Boilerplate

```markdown
<p align="center">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="<what this shows>">
  <!-- background = bg-canvas of the project palette (see สี below) -->
  <rect width="640" height="280" rx="14" fill="<bg-canvas>"/>

  <!-- content goes here -->
</svg>
</p>
```

**Required attributes:**
- `xmlns="http://www.w3.org/2000/svg"` — required when the same markup is saved as a `.svg` file (GitHub shows `.svg` files only through `![]()` / `<img>`, and only with `xmlns`)
- `viewBox` — sets the coordinate space; lets the SVG scale responsively
- `role="img"` + `aria-label` — accessibility, screen readers
- `<p align="center">` wrapper — centers in the rendered page

**Sizing:** Use `viewBox` (not width/height) so it scales. Common sizes:
- Sketch of a UI bar: `viewBox="0 0 640 200"` (wide, short)
- Component state: `viewBox="0 0 400 300"` (squarer)
- Icon / chip: `viewBox="0 0 64 64"`
- Full screen layout: `viewBox="0 0 800 500"`

### สี

If the document or project already has a colour palette, use it. If not, search for references per `design-gate/design-references` (plugin `superuser`), type `document`, and take the colours from the chosen work · if live search is not possible, use the house value `#2A78D6`, mark it `(รอยืนยัน)` (awaiting confirmation), and carry on without stopping to ask (order in `diagrams` → `references/diagram-figures.md` item 5 · colour-by-domain table [`colour-by-domain.md`](../../diagrams/references/colour-by-domain.md)) · for role-based tokens (`bg-canvas` · `accent-primary` · `state-*` …) see [references/svg-snippets.md](svg-snippets.md) · and **1 document uses 1 palette**

### Reusable snippets

Window chrome, phone frame, button, card, status badge, running dot and tooltip snippets, plus the UI-state worked example, are in [references/svg-snippets.md](svg-snippets.md). Copy the structure and swap in the agreed colour tokens.

## 2 · External image files

Use when:
- The doc will be read on GitHub (inline `<svg>` is dropped there) — save the SVG as a file
- Photo or screenshot
- Illustration too complex to author as SVG by hand (50+ shapes)
- Reusing the same image across many docs
- Generated by a design tool (Figma export, etc.)

### Folder convention

```
docs/
  figures/
    01-hover-state.svg
    02-empty-state.png
    architecture-overview.svg
    src/                      editable sources (.mmd · .drawio · .html)
```

- Put figures in `docs/figures/` (editable sources in `docs/figures/src/`) — relative to the doc · brand files (logo, icons) live in the project-root `assets/`, not here
- Name files `<doc-section-number>-<short-slug>.<ext>` so they sort with the doc
- Prefer `.svg` over `.png` when possible (scales, smaller, diff-friendly)

### Reference syntax

```markdown
![Hover state showing magnified Projects tile](figures/01-hover-state.svg)
```

- **Alt text** describes what the image shows, for accessibility — not "screenshot.png"
- Path is **relative to the markdown file**, not absolute
- For centered + sized images, wrap in HTML:

```markdown
<p align="center">
  <img src="figures/01-hover-state.svg" alt="Hover state" width="640"/>
</p>
```

### Creating SVG files

When the visual is too big to inline (>50 lines of SVG markup), save it as a file instead. Use the `Write` tool to create the SVG file in `docs/figures/`.

## 3 · ASCII art

For quick layouts, state diagrams, and structural sketches that don't need pixel-perfect visuals. Renders identically in every viewer and in terminal/diff output.

Box-drawing characters plus worked layout sketch, state machine and curve examples are in [references/ascii-patterns.md](ascii-patterns.md).

Always wrap ASCII in a fenced code block (` ``` `) so spacing is preserved.

## 4 · Mermaid

**Choosing a diagram type, theme, readability rules and Thai labels is covered in `diagrams` (plugin `software-development`) items 1–5 and `assets/mermaid-theme.md`** · for Mermaid in project documents that must be converted to a picture for Word, use the converter in `diagrams` → `engine-mermaid.md`
This file only says *when to choose Mermaid over other formats*

| Choose Mermaid when | Choose something else when |
|---|---|
| It is boxes and arrows that the engine can lay out | If you must control placement yourself, use inline SVG; for a figure that must look designed, use `diagrams` (HTML layout or engine-svg-python) and embed it as an image file |
| It lives in a file that must be diffed in git | It is a real screenshot: use an image file |
| Readers open it in GitHub or Notion | Readers open it in a Word document or slides: use an image file |

## Combining formats in one doc

A full design spec usually mixes formats (SVG mockup, reference table, ASCII sketch, Mermaid state diagram, acceptance table). The 6-part pattern is in [references/combining-formats.md](combining-formats.md). Don't force everything into one format.

## Accessibility checklist

For every visual:

- [ ] **Inline SVG** has `role="img"` and `aria-label="<description>"`
- [ ] **Image file** has descriptive alt text (not "image.png")
- [ ] **Mermaid** diagrams have a 1-sentence caption above or below
- [ ] **ASCII art** has a prose summary nearby — screen readers will read the characters literally
- [ ] **Colour** is not the only signal — pair red badges with `!`, green dots with a label
- [ ] **Contrast** for text in SVG ≥ 4.5:1 against its background

## Anti-patterns

- **Linking to Figma / external design tools as the only source** — visuals must render in the repo
- **PNG screenshots of text** — use the text, in a code block
- **Mermaid syntax newer than the viewer** — GitHub's Mermaid version changes; check it with a ```` ```mermaid ```` block containing `info` before using new diagram types
- **Generated images checked in without source** — commit the `.svg` source, not just the `.png` export

## Quick-start recipe

When a markdown doc needs a design picture (clickable app screens go to the platform design skill, `mockup/<Project>-mockup.html`):

1. **Identify what kinds of visuals are needed** (UI state? flow? architecture?)
2. **Pick the format(s)** using the decision tree above
3. **For each visual:**
   - State a one-line caption
   - Emit the SVG/Mermaid/ASCII
   - Add `role="img"` + `aria-label` (SVG) or alt text (file)
4. **Add a feature reference table** below the visuals — what each element means
5. **Cross-check accessibility checklist** before delivery

## Avoid the AI look

Before sending, go through item 3 of `design-gate/no-ai-look` — for HTML work, run its script · every piece must also pass eye check 3.2 (a web page adds items 10–14), because a script result of 0 items is not yet a pass · the bans in this file are specific to this work, and the full list for all media is there


## reference: mermaid-catalog.md

# Mermaid catalog — 13 more diagram types for a README or PR

Quick Mermaid templates in the house theme for diagrams that `software-diagrams.md` does not cover. Every block here was rendered and looked at with Mermaid 12.4.1 (latest on jsDelivr, 2026-12-10).
Sample content is one shop, "ร้านค้าออนไลน์ (ตัวอย่าง)". Replace the labels, keep the first line.

Not included: `sankey-beta`. In Mermaid 12.4.1 its parser rejects Thai node names, so a Thai-labelled sankey does not render.

- **Contents:** [1 classDiagram](#1--classdiagram) · [2 journey](#2--journey) · [3 gitGraph](#3--gitgraph) · [4 mindmap](#4--mindmap) · [5 timeline](#5--timeline) · [6 block-beta](#6--block-beta) · [7 C4](#7--c4context-and-c4container) · [8 quadrantChart](#8--quadrantchart) · [9 requirementDiagram](#9--requirementdiagram) · [10 packet-beta](#10--packet-beta) · [11 architecture-beta](#11--architecture-beta) · [12 kanban](#12--kanban) · [13 xychart-beta](#13--xychart-beta) · [After you draw](#after-you-draw)

> **Where these go:** README, PR and chat drafts only. A delivered document, slide or print file uses `diagram-figures.md`. Types marked **beta** change syntax between Mermaid versions and may fail on GitHub or GitLab, which pin an older Mermaid. Render with the version your host uses before you trust one.

**Every block starts with the theme line.** Copy it from [`assets/mermaid-theme.md`](../assets/mermaid-theme.md) (shown here once; the blocks below carry it in full):

```
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
```

Two limits apply to all 13. The theme line fully styles only flowchart, sequence and the shared base colours; each type below reads only part of it, so colours may differ a little from the flowchart look. Keep Thai text inside `"..."` and avoid `()` `[]` `{}` in labels.

Official pages (each opened 2026-12-10): [classDiagram](https://mermaid.js.org/syntax/classDiagram.html) · [journey](https://mermaid.js.org/syntax/userJourney.html) · [gitGraph](https://mermaid.js.org/syntax/gitgraph.html) · [mindmap](https://mermaid.js.org/syntax/mindmap.html) · [timeline](https://mermaid.js.org/syntax/timeline.html) · [block](https://mermaid.js.org/syntax/block.html) · [C4](https://mermaid.js.org/syntax/c4.html) · [quadrantChart](https://mermaid.js.org/syntax/quadrantChart.html) · [requirementDiagram](https://mermaid.js.org/syntax/requirementDiagram.html) · [packet](https://mermaid.js.org/syntax/packet.html) · [architecture](https://mermaid.js.org/syntax/architecture.html) · [kanban](https://mermaid.js.org/syntax/kanban.html) · [xyChart](https://mermaid.js.org/syntax/xyChart.html)

| # | Type | Answers | Use when | Limit |
|---|---|---|---|---|
| 1 | `classDiagram` | What classes exist and how do they relate? | Explaining a code model in a PR | More than about 7 classes becomes unreadable |
| 2 | `journey` | How does a user feel at each step? | Pain points in a flow | Scores 1 to 5 only; not a process map; actor dots keep Mermaid's bright green |
| 3 | `gitGraph` | How do branches and merges run? | Branch strategy in a README | Hand-written history, not read from the repo |
| 4 | `mindmap` | What topics belong under one idea? | Early brainstorm | No flow or order; keep to 3 levels |
| 5 | `timeline` | What happened in which period? | Roadmap or history | Text only; no real date scale (use gantt) |
| 6 | `block-beta` | How are parts laid out in a grid? | Layered architecture sketch | **Beta**; you place blocks by hand; arrows between blocks rendered with a wrong-looking head in 12.4.1, so the sample has none |
| 7 | `C4Context` / `C4Container` | Who uses the system, and what is inside? | C4 levels 1 and 2 as Mermaid's own C4 | Experimental; layout is crude, labels may need `UpdateRelStyle` offsets as in the sample; flowchart in `assets/mermaid-theme.md` is better looking |
| 8 | `quadrantChart` | Which items are high or low on two axes? | Prioritising by two scores | Points are 0 to 1; long labels overlap |
| 9 | `requirementDiagram` | Which requirement is met by which element? | Trace requirement to design or test | Verbose syntax; fixed field names in English |
| 10 | `packet-beta` | What bits and bytes make up a message? | Protocol or file header | **Beta**; bit ranges only |
| 11 | `architecture-beta` | Which services connect to which? | Quick cloud sketch with built-in icons | **Beta**; only 5 built-in icons; manual port sides |
| 12 | `kanban` | What work is in which column? | Board snapshot in a README | Snapshot only; not live |
| 13 | `xychart-beta` | How does a number change over categories? | A small bar or line chart | **Beta**; one chart, few series; the sample sets the bar colour itself because the house theme makes bars pale; real data charts go to `dataviz` |

## 1 · classDiagram

Question: *"What classes exist and how do they relate?"* Limit: keep to about 7 classes.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
classDiagram
  class Order["คำสั่งซื้อ"] {
    +String orderId
    +Decimal total
    +pay()
  }
  class Customer["ลูกค้า"] {
    +String name
    +String email
  }
  class OrderItem["รายการสินค้า"] {
    +int qty
    +Decimal price
  }
  class Product["สินค้า"] {
    +String sku
    +int stock
  }
  Customer "1" --> "*" Order : สั่ง
  Order "1" *-- "*" OrderItem : ประกอบด้วย
  OrderItem "*" --> "1" Product : อ้างถึง
```

## 2 · journey

Question: *"How does the user feel at each step?"* Limit: scores run 1 (bad) to 5 (good).

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
journey
  title ลูกค้าซื้อของจากร้านค้าออนไลน์ (ตัวอย่าง)
  section ค้นหา
    เปิดหน้าร้าน: 4: ลูกค้า
    ค้นหาสินค้า: 3: ลูกค้า
  section ชำระเงิน
    ใส่ตะกร้า: 4: ลูกค้า
    กรอกที่อยู่: 2: ลูกค้า
    จ่ายเงิน: 3: ลูกค้า, ระบบ
  section รับของ
    ติดตามพัสดุ: 5: ลูกค้า
```

## 3 · gitGraph

Question: *"How do branches and merges run?"* Limit: you write the history by hand.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'gitGraph':{'rotateCommitLabel':false}}}%%
gitGraph
  commit id: "เริ่มโปรเจกต์"
  branch feature-cart
  checkout feature-cart
  commit id: "เพิ่มตะกร้า"
  commit id: "คิดค่าส่ง"
  checkout main
  merge feature-cart tag: "v1.1"
  commit id: "แก้บั๊กราคา"
```

## 4 · mindmap

Question: *"What topics sit under one idea?"* Limit: no order and no flow; keep to 3 levels.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
mindmap
  root((ร้านค้าออนไลน์))
    สินค้า
      แคตตาล็อก
      สต็อก
    คำสั่งซื้อ
      ตะกร้า
      ชำระเงิน
    หลังการขาย
      คืนสินค้า
      รีวิว
```

## 5 · timeline

Question: *"What happened in which period?"* Limit: text only, no true date scale.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
timeline
  title แผนงานร้านค้าออนไลน์ (ตัวอย่าง)
  ไตรมาส 1 : เปิดหน้าร้าน : ระบบตะกร้า
  ไตรมาส 2 : ชำระผ่านพร้อมเพย์ : ติดตามพัสดุ
  ไตรมาส 3 : แอปมือถือ
```

## 6 · block-beta

Question: *"How are parts laid out in a grid?"* Limit: beta; you place every block yourself.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
block-beta
  columns 3
  web["หน้าเว็บ"]:3
  api["บริการสั่งซื้อ"] pay["บริการชำระเงิน"] stock["บริการสต็อก"]
  db["ฐานข้อมูล"]:3
```

## 7 · C4Context and C4Container

Question: *"Who uses the system, and what is inside?"* Limit: experimental in Mermaid and the layout is crude. For a good-looking C4, use the flowchart version in `assets/mermaid-theme.md`.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Context
  title ระบบร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า", "สั่งซื้อสินค้า")
  System(shop, "ร้านค้าออนไลน์", "รับคำสั่งซื้อและสต็อก")
  System_Ext(pay, "ผู้ให้บริการชำระเงิน", "รับเงิน")
  Rel(cust, shop, "สั่งซื้อ")
  UpdateRelStyle(cust, shop, $offsetY="-15")
  Rel(shop, pay, "ขอชำระเงิน")
  UpdateRelStyle(shop, pay, $offsetY="-22", $offsetX="-20")
```

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Container
  title ภายในร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า")
  System_Boundary(shop, "ร้านค้าออนไลน์") {
    Container(web, "หน้าเว็บ", "React", "แสดงสินค้า")
    Container(api, "บริการสั่งซื้อ", "Node.js", "รับคำสั่งซื้อ")
    ContainerDb(db, "ฐานข้อมูล", "PostgreSQL", "เก็บคำสั่งซื้อ")
  }
  Rel(cust, web, "เปิดดู")
  Rel(web, api, "เรียก API")
  Rel(api, db, "อ่านและเขียน")
  UpdateRelStyle(cust, web, $offsetX="40", $offsetY="-25")
  UpdateRelStyle(web, api, $offsetY="-22", $offsetX="-15")
  UpdateRelStyle(api, db, $offsetX="50")
```

## 8 · quadrantChart

Question: *"Which items are high or low on two axes?"* Limit: points run 0 to 1; long labels overlap.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
quadrantChart
  title จัดลำดับงานร้านค้าออนไลน์ (ตัวอย่าง)
  x-axis แรงน้อย --> แรงมาก
  y-axis คุณค่าต่ำ --> คุณค่าสูง
  quadrant-1 ทำก่อน
  quadrant-2 วางแผน
  quadrant-3 ข้าม
  quadrant-4 ทำเมื่อว่าง
  ชำระพร้อมเพย์: [0.3, 0.9]
  แอปมือถือ: [0.9, 0.8]
  ธีมสี: [0.2, 0.2]
```

## 9 · requirementDiagram

Question: *"Which requirement is met by which element?"* Limit: field names stay in English.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
requirementDiagram
  requirement pay_req {
    id: R1
    text: "ลูกค้าชำระเงินได้ภายใน 3 ขั้น"
    risk: medium
    verifymethod: test
  }
  element pay_svc {
    type: "บริการชำระเงิน"
  }
  pay_svc - satisfies -> pay_req
```

## 10 · packet-beta

Question: *"What bits and bytes make up a message?"* Limit: beta; bit ranges only.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
packet-beta
  0-7: "ประเภท"
  8-23: "รหัสคำสั่งซื้อ"
  24-31: "จำนวนรายการ"
  32-63: "ยอดรวม"
```

## 11 · architecture-beta

Question: *"Which services connect to which?"* Limit: beta; the built-in icons are `cloud` `database` `disk` `internet` `server`; you pick the side of each port.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
architecture-beta
  group shop(cloud)[ร้านค้าออนไลน์]
  service web(internet)[หน้าเว็บ] in shop
  service api(server)[บริการสั่งซื้อ] in shop
  service db(database)[ฐานข้อมูล] in shop
  web:R --> L:api
  api:R --> L:db
```

## 12 · kanban

Question: *"What work is in which column?"* Limit: a snapshot, not a live board.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
kanban
  todo[รอทำ]
    t1[เพิ่มช่องทางชำระเงิน]
  doing[กำลังทำ]
    t2[หน้าติดตามพัสดุ]
  done[เสร็จ]
    t3[ตะกร้าสินค้า]
```

## 13 · xychart-beta

Question: *"How does a number change over categories?"* Limit: beta; one chart, few series. A real data chart goes to the `dataviz` skill.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'themeVariables':{'xyChart':{'plotColorPalette':'#2A78D6,#1B4F8F'}}}}%%
xychart-beta
  title "ยอดขายรายเดือน (ตัวอย่าง)"
  x-axis ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย."]
  y-axis "ยอดขาย (พันบาท)" 0 --> 100
  bar [40, 55, 70, 90]
  line [40, 55, 70, 90]
```

## After you draw

Run `node scripts/check-mermaid-theme.mjs <file>` for the theme line, then render with the Mermaid version your host uses and open the image. See `software-diagrams.md` section 6.


## reference: pitfalls.md

# Pitfalls found in practice — HTML skeletons

Symptoms that come up again and again when making figures with the skeletons in `assets/`, with their causes and fixes. Pitfalls of the SVG/Python engine are in [engine-svg-python.md](engine-svg-python.md) section 9.

| Symptom | Cause · fix |
|---|---|
| Arrowheads vanish from the whole figure | The script deletes every `path` before redrawing, including the arrowhead triangle inside `<defs>`. Delete only `path.wire` (the skeletons already do this) |
| A line goes to the wrong box | The `id` is attached to another box that looks the same. Open the console, look for `wire: ไม่พบ id`, and check that the `id` is unique |
| A line aims at the middle of a tall box and cuts across what is inside | Set `tp` / `fp` so the line enters near the top edge |
| Thai vowels disappear | The machine has no Thai font in the list. Install Noto Sans Thai or add an installed font to the list |
| Image is blurry on a slide | Rendered at a 1x multiplier |
| Image has a lot of white margin | You captured the whole page instead of only `.sheet` |
| A line comes loose after editing text | You wrote fixed line coordinates instead of using `WIRES` |
| A label on a line covers a box, a second line or a bend, or hides the line so it cannot be seen | The label sits centred on the line in a gap narrower than the label. Line the tiles up so the line is straight, put the label beside it with `side`, and widen `gap` or break the label with `<br>` ([wires.md](wires.md)) |
| The figure looks pale, or the owner says it looks loud | Colour went into the wrong parts. Strength belongs in tiles, lines and small text; big areas stay white ([design-system.md](design-system.md), "Colour strength") |
| A fresh critic flags the approved house look (icon on every card · pill labels · legend) as AI tells, and the redraw drifts away from what the owner liked (Quanton E3, 2026-12-06) | The owner's approved look wins over the critic's tell list. Five critic rounds took E3 to text-only outside cards, solid sub-project colour, no legend and restacked users, and the owner answered "แบบเก่าสวยกว่า": keep the old look, add shadows, fix the overlaps, change the background. Freeze what the owner liked, change only what was asked, and tell the critic in its brief which parts are the approved look so it does not count them |
| White cards look flat on the sheet (Quanton E3, 2026-12-06) | Keep the house border and add a soft shadow lit from the top left: `0 1px 2px rgba(16,24,40,.06)` plus `0 4px 12px rgba(16,24,40,.06)`; focus box `0 8px 24px -4px rgba(16,24,40,.12)`. The old `0 12px 26px -12px` at 24% black was bottom-heavy and too strong for the owner's "เงาเล็กน้อย" (research 2026-12-06). The owner asked for shadows on the old look ("อาจจะใส่เงา"); dropping the border instead was the critic's idea and went with the rejected round |
| The legend shows colours the figure does not use, or meanings that do not match (Quanton E3, 2026-12-06) | List only colours a reader can see. A tile that shows an app logo hides its tone, so that tone does not count |
| A Thai label breaks mid-phrase, or a line ends with `·` (Quanton E3, 2026-12-06) | Put `<br>` at a phrase boundary yourself and never end a line with `·`: write `ราคาเข้า<br>คำสั่งเทรดออก`, not `ราคา ·<br>คำสั่งเทรด`. Wrap codes and paths in `white-space:nowrap`, so `(NFR-BAK-030)` never splits into `NFR-` and `BAK-030` |
| An arrow stops in empty space beside the box it means, or its head pokes into a borderless card (Quanton E3, 2026-12-06) | The line ends at the unit's box, which is wider than what you see. When the unit has no card of its own, end the line at the edge of its icon tile. On a borderless side card, move the side padding from the card to its rows, so a row is as wide as its card and the arrowhead stops at the card edge |
| A line from a shared outside card ends at a group and the reader cannot tell which member uses it (Quanton E3, 2026-12-06) | Say who uses it in the outside card's description (`Scribe ของ LAB · Pulse ของ INTEL`) and in one footnote line. Splitting the outside cards by user and restacking the members satisfied the critic, but the owner preferred the original layout, so restructure only when the owner asks |
| A footnote line breaks in the middle of a phrase (Quanton E3, 2026-12-06) | One topic per line: put `<br>` between topics and never inside one, keep codes in `nowrap`, and use the secondary-text grey `#4A5466`, not a faint grey, on a tinted background |
| The background is plain white-grey and the white cards do not lift off it (Quanton E3, 2026-12-06: "ปรับสี background ใหม่หน่อย") | Make the sheet plain white `#fff` and let the cards' hairline border and soft shadow lift them. A cool tint lit from the top left (`#FBFCFE` → `#E8EEF6`) was tried next, and the owner then asked for white: "อยากได้พื้นหลังขาวดีกว่า". Add no dot grid unless asked; the critic counted an unrequested dot grid as an AI tell |
| A Thai box name wraps to a second line | The column is too narrow. Widen that column. Do not shrink the font. Compute the width from the longest nowrap phrase: phrase + 32 padding + 66 tile + 16 gap, and wrap every phrase between `·` in `white-space:nowrap` |
| Inner group frame sinks into the sheet | Raise the fill one step and the border to `#CBD2DC` ([design-system.md](design-system.md), "Frames and depth") |
| A label touches a frame border | Widen the gap and keep 8px clear distance from every border ([wires.md](wires.md)) |
| A column title wraps to 2 lines, or the sub-line shows one word | Width is not computed from the longest nowrap phrase. Give the heading row `flex:1; min-width:max-content` |
| Icons used as image files, and the lines go wrong everywhere | The script calculates before the images finish loading. Call `draw()` in `window.onload`, not when the script is read (`figure-cloud.html` already does this) |
| Elbow lines in `figure-flow.html` cross each other | Several lines use the same gap. Set `mx` so a line whose end is higher gets a smaller value, then render again |
| Arrows disappear under the system box | The `.wires` layer has no `z-index`. The flow skeleton sets it already. If you copy to another skeleton, set it there too |
| The figure comes out in the example figure's colour | You forgot to edit `--accent`. Find the project's main colour by `diagram-figures.md` section 5 before rendering |
| A line cuts diagonally across the whole figure | The line starts from a box inside the boundary box. Start it from the edge of the boundary box instead |


## reference: software-diagrams.md

<!-- merged from skill `software-diagrams` on 2026-11-27 · description was: Use when a README or PR needs a quick Mermaid diagram -->
# Software Diagrams

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [1 · Which question, which diagram](#1--which-question-which-diagram)
- [2 · Theme — one set for the whole project](#2--theme--one-set-for-the-whole-project)
- [3 · Diagrams that need real logos (infrastructure)](#3--diagrams-that-need-real-logos-infrastructure)
- [4 · Rules that make it readable](#4--rules-that-make-it-readable)
- [5 · Thai in diagrams](#5--thai-in-diagrams)
- [6 · Render and look — never skip](#6--render-and-look--never-skip)
- [Do not look AI-made](#do-not-look-ai-made)

> **The one rule of this skill:** a diagram answers **one question**.
> If it answers 2 questions, draw 2 pictures.

> **The destination decides the tool:** this skill draws quick diagrams with Mermaid in the house theme, only for a README · Pull Request · note in code.
> For figures in project documents (BRD · SRS · FSD · ADR · ER · process maps), client proposals, slides and print work, go to `diagram-figures.md`. The full table for choosing is at the top of that skill.
>
> **Colour in a figure must carry meaning, not decorate.** If the source document already declares a `doc-theme`, use that value and do not pick new colours per figure (the default is the house set in `design-gate/polished-document-style` · for the meaning of colours see `document-design/references/tokens-and-type.md`):
> A quick diagram uses **one main colour** = "the thing we are talking about" · grey = external/closed systems · white with a grey line (`store`) = data stores · other boxes use the defaults (3 classes `focus` · `ext` · `store` in `assets/mermaid-theme.md`). If you need several colours to separate failure points, exceptions and successes, the figure answers several questions. Split it into new figures or use `diagram-figures.md`.

## When to use this skill

In a README · Pull Request · note in code:

- Explain the system architecture
- Explain the order of work across several parts
- Explain the states of data
- Design a database
- Say what runs on which machine
- Review a diagram someone else drew


Not for: choosing SVG / ASCII / Mermaid → `markdown-visuals.md` · screenshots and wireframes → `ui-craft` + the platform skill · data charts → `ui-craft` part `web-app-design` `tokens.md` heading "สีข้อมูล (กราฟ)" · choosing an architecture → `architecture`

## 1 · Which question, which diagram

**Start from the question, not from the diagram type.**

| The question in the reader's head | Diagram |
|---|---|
| "Who outside does this system talk to?" | C4 level 1 — System Context |
| "What is inside the system? Do the parts run separately?" | C4 level 2 — Container |
| "How is this service divided inside?" | C4 level 3 — Component |
| "When I press this button, what happens, in order?" | Sequence |
| "How can this document change state?" | State |
| "Which table links to which table?" | Entity Relationship (ER) |
| "What machines does the real thing run on, and how many?" | Deployment |
| "Who approves after whom?" | Flowchart (work steps) |
| "A cloud diagram in the repo with real AWS / Azure logos" | Infrastructure — section 3 |
| "I want a nice picture for the client proposal" | Not the job of this skill — `diagram-figures.md` |

**Always draw C4 levels 1 and 2 in full first.** Draw level 3 only for the parts that are truly complex.

## 2 · Theme — one set for the whole project

Put the `%%{init: ...}%%` line on the **very first line** of every diagram, and use the one main colour with the 3 classes `focus` · `ext` · `store`. The main colour is reserved for "the thing we are talking about" only.
The theme line, colour stand-ins, classes and rendered examples are in [`assets/mermaid-theme.md`](../assets/mermaid-theme.md). The table that matches kinds of work to colour tones is in `diagrams/references/colour-by-domain.md`.

> Warning: **`fontFamily` must sit outside `themeVariables`.** If you put it inside, it is silently ignored and Mermaid falls back to its default font.

**Check with a tool before every send.** This rule is forgotten most often:

The scripts are in the `scripts/` folder of this skill. Run them with the script's full path and the `docs` folder of the project being checked (`<path ของ skill>` = the folder where this skill is installed):

```bash
node <path ของ skill>/scripts/check-mermaid-theme.mjs docs          # exit 1 with file:line of each block that lacks %%{init
node <path ของ skill>/scripts/check-mermaid-theme.mjs --self-test   # proves the checker still catches it
```

An agent with no shell cannot run it → the main agent runs it after taking the work back.

## 3 · Diagrams that need real logos (infrastructure)

If an infrastructure diagram that lives in the repo needs real Amazon Web Services (AWS) · Azure · Kubernetes icons, which Mermaid cannot draw, use the **`diagrams`** library (Python + Graphviz), starting from [`assets/infra-diagram.py`](../assets/infra-diagram.py).
Install steps, the commonly used node rules and the traps are in [`assets/diagrams-python.md`](../assets/diagrams-python.md). For cloud diagrams that a client or a slide will show, use `diagram-figures.md`.

## 4 · Rules that make it readable

**No more than 7 boxes.** Past that, readers stop reading (count real boxes, not subgraphs).

**Count boxes before drawing, not after.** If there are more than 7, **split the figure by the order of the story before drawing**. Note the split in `decision-desk/decision-log` and say so in the reply.
Never draw everything and then say so afterwards.

The sample reply to the Thai user (kept in Thai because it is the text the agent says):

```
เนื้อหาที่ให้มามี 20 กล่อง เกินเพดานสามเท่า ขอแยกเป็น 3 รูป:
  รูปที่ 1 — ตอนทดลอง: อะไรเข้า อะไรออก
  รูปที่ 2 — ตอนรันชุดการทดลอง
  รูปที่ 3 — ตอนออกรายงาน
อยากแบ่งแบบอื่น บอกได้ — แยกใหม่ได้
```

> **"Separate files are fine" means you must split.** If the request leaves room to split and the content passes the cap,
> treat it as an order to split, not an option.

**These 3 things do not belong in a diagram.** They are manual content, not a picture, and they swell the boxes until the diagram warps.

| Do not put in | Where it goes |
|---|---|
| Command-line options `--all` `--resume` `--limit N` | `README` or `docs/cli.md` |
| Lists of inputs/outputs for several parts | **A table beside the figure** — columns: component · takes what · gives what · stored where |
| Every file name or path | The same table. Put in the figure only the ones that carry the point |

**A request like "show the input/output too" does not mean draw everything as boxes.**
A box is something that *does work*. What *flows through* is a label on the line. *Detail* goes in the table.

**One level of detail across the whole figure.** If `PostgreSQL` and `OrderRepository.cs` sit in the same figure,
that signals a mix of 2 levels.

**Every line needs a label,** and the label must say **what flows through**, not that they are connected.

```
Wrong: api --> db
Wrong: api -->|ใช้| db
Right: api -->|SQL · อ่าน-เขียนคำสั่งซื้อ| db
```

**One direction.** Top to bottom (`TB`) or left to right (`LR`). Choose one and let no line run backwards.
A backward line means the boxes are in the wrong order. It does not mean you need a double-headed arrow.

**Box name = what it does, not the technology.** Put the technology on a second line in small type.

```
Wrong: [Redis]
Right: ["ที่พักข้อมูลชั่วคราว<br><small>Redis</small>"]
```

**Add a legend when colour or shape carries meaning.**
If you cannot explain why this box has a different colour, that colour should not be there.

## 5 · Thai in diagrams

- **A Thai line label longer than 3 words overlaps the line.** Shorten it, or add `<br>` yourself.
- **Do not use `()` `[]` `{}` in text.** They clash with Mermaid syntax. Always wrap the text in `"..."`.
- **Tone marks float above the box** when `fontSize` is below 12px. Do not go lower.
- Table and field names in an ER diagram use English (matching the real database).
  Descriptions can use Thai.

## 6 · Render and look — never skip

A diagram that was never rendered is still only text, not a picture. Some syntax mistakes give no error in Mermaid,
and the result often does not match what you thought.

```bash
# not installed on the machine · pin the version the theme was tested on (11.17.0 · the latest 12.0.0 as of 2026-10-14 has not been tested with the theme)
npx -y @mermaid-js/mermaid-cli@11.17.0 -i diagram.mmd -o diagram.png -b white -s 2
```

Then **open the image file and look at it with your eyes**. Go through this list:

- [ ] Are there at most 7 boxes?
- [ ] Does every line have a label, and does the label say what flows through?
- [ ] Does any line run in the opposite direction?
- [ ] Does a label overlap a line or a box?
- [ ] Is the Thai text complete, with no missing vowels?
- [ ] Is the level of detail the same across the figure?
- [ ] Does the diagram carry a date and an owner? (without them nobody dares to edit it after a year)
- [ ] Can someone who has never seen this system read it and answer the original question?

**Mermaid limits to know before you waste time:**

| Symptom | Cause |
|---|---|
| `direction LR` inside a subgraph does not work | It is ignored when the subgraph has a line linking out — order the boxes yourself |
| A box is abnormally wide | One long line of text — add `<br>` yourself, Mermaid does not wrap lines |
| Lines overlap in a mess | Too many boxes — Mermaid has no smart line routing, so cut boxes |
| The font does not change | `fontFamily` is in the wrong place (see section 2) |

If you truly cannot get the layout you want and the figure stays in a markdown document, draw an inline SVG per `markdown-visuals.md`. If the figure must look designed, go to `diagram-figures.md`.

To record why a design was chosen, use `architecture`. A figure that must look designed or needs sign-off → `diagram-figures.md`.

## Do not look AI-made

Before sending, walk through item 3 of `design-gate/no-ai-look`. For HTML work, run its script. Every job must also pass eye check 3.2 (web pages also answer items 10–14), because a script result of 0 items is not yet a pass.


## reference: svg-snippets.md

# Inline SVG snippets

Reusable building blocks for inline SVG pictures of a screen inside .md docs (the real mockup is HTML) · used by [SKILL.md](markdown-visuals.md) §1

## Colour: it comes from the subject, not from a ready-made table

If the document or project already has a colour set, use that set.
If not, use the house value `#2A78D6`, write `(รอยืนยัน)` (awaiting confirmation), and carry on without stopping to ask. Propose a tone drawn from the subject in the report: medical green · finance dark blue ·
industrial amber · government navy · general software blue (the full table is in [`diagrams/references/colour-by-domain.md`](../../diagrams/references/colour-by-domain.md))

Define **tokens by role** at the top of the document, then use the same values in every figure in that document:

| Token | Role | Comes from |
|---|---|---|
| `bg-canvas` | Background of the figure | The darkest shade (dark mode) or the lightest (light mode) |
| `bg-surface` | Sheets, panels, cards | Different enough from canvas to show the edge without drawing a line |
| `bg-elevated` | A tile raised one more layer | |
| `accent-primary` | Emphasis, the active state | **The brand colour** (none → `#2A78D6` + `(รอยืนยัน)`) |
| `text-primary` | Main text | Contrast ≥ 4.5:1 against the surface it sits on |
| `text-muted` | Secondary text, placeholder | `rgba(...,0.55)` of `text-primary` |
| `state-success` · `state-warning` · `state-danger` | Status | **Does not change with the brand.** Green always means pass and red always means fail |

**One document, one colour set.** 10 figures in one document with mismatched colours are harder to read than plain figures with matching colours.

## Snippets

> The examples below use one dark-mode colour set as a stand-in only.
> **Change the colour values to match the agreed set before use.** The structure is what you copy, not the colour values.

**Window chrome (desktop app mockup):**
```xml
<rect x="20" y="20" width="600" height="360" rx="10" fill="#2a3245"/>
<circle cx="42" cy="42" r="6" fill="#ff5f57"/>
<circle cx="62" cy="42" r="6" fill="#febc2e"/>
<circle cx="82" cy="42" r="6" fill="#28c940"/>
<text x="320" y="46" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12">Window title</text>
<line x1="20" y1="64" x2="620" y2="64" stroke="rgba(255,255,255,0.08)"/>
```

**Phone frame (mobile mockup):**
```xml
<rect x="100" y="20" width="200" height="400" rx="28" fill="#0a0d14" stroke="#2a3245" stroke-width="2"/>
<rect x="120" y="50" width="160" height="340" rx="6" fill="#1c2230"/>
<rect x="170" y="28" width="60" height="14" rx="7" fill="#0a0d14"/>
```

**Button:**
```xml
<rect x="40" y="100" width="120" height="40" rx="8" fill="#0078d4"/>
<text x="100" y="125" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="14" font-weight="500">Click me</text>
```

**Card with title and body:**
```xml
<rect x="40" y="40" width="240" height="120" rx="12" fill="#2a3245"/>
<text x="60" y="72" fill="#fff" font-family="system-ui" font-size="14" font-weight="600">Card title</text>
<text x="60" y="96" fill="rgba(255,255,255,0.7)" font-family="system-ui" font-size="12">Supporting body text goes here.</text>
<rect x="60" y="116" width="80" height="28" rx="6" fill="#0078d4"/>
<text x="100" y="134" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12">Action</text>
```

**Status badge (top-right of tile):**
```xml
<circle cx="<tile-right-x>" cy="<tile-top-y>" r="9" fill="#e24b4a"/>
<text x="<tile-right-x>" y="<tile-top-y + 4>" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="13" font-weight="500">!</text>
```

**Running dot (indicator below tile):**
```xml
<circle cx="<tile-center-x>" cy="<tile-bottom-y + 12>" r="4" fill="#4cc2ff"/>
```

**Tooltip text (no balloon — plain floating text):**
```xml
<text x="<tile-center-x>" y="<tile-top-y - 12>" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12" font-weight="500">Tooltip label</text>
```

## Worked example — UI state mockup

Use this pattern by default for showing UI feature states. On GitHub, save the SVG as a file in `docs/figures/` and reference it (inline `<svg>` is dropped there).


## reference: wires.md

# Connector wires — details

Open this when writing `WIRES` or fixing a line that goes the wrong way.

**Within the same column**, use the downward arrow `.down` between boxes. Nothing more to write.

**Across columns**, use the `WIRES` list at the end of the file. The script draws the lines after the layout is done:

```js
{from:"n-browser", fs:"r", to:"n-server", ts:"l", tp:0.10, label:"HTTPS 443"}
//    ^source id   ^exit side ^target id  ^entry side ^position on the edge 0=top 1=bottom
```

The calculation happens after layout because box positions depend on the length of the Thai text.
If you write fixed coordinates, one text edit knocks the lines off across the whole figure.

**Rules:**

- **Lines run only vertically or horizontally, and turn with rounded corners.** The `elbow()` function in the skeleton does this itself (horizontal → vertical → horizontal). Use `mx` to shift the bend when several lines share one gap. Do not write a `path` as a straight line from point to point, because when the boxes at the two ends have different heights, the line goes slanted.
- **Make the line straight first.** A line between two tiles at different heights needs an elbow, and an elbow leaves little straight room for a label. Move the side box down with a top margin until the two tile centres are level, then draw one straight line.
- **A label sits beside its line, or on one straight stretch of its own line.** Never on a bend, an arrowhead, a second line or a box border (owner 2026-12-06: "ข้อความมันดูทับกันตรงเส้นเชื่อม"; the older checker passed exactly these). Put it in the gap between columns, on the longest straight stretch. `side:"above"` (horizontal stretch) or `side:"left"` / `side:"right"` (vertical stretch) moves it 6px off the line, so the line stays whole (`figure-flow.html` already puts every label above its line, so it has no `side`); a label centred on its own stretch is fine only when the stretch is longer than the label plus 16px.
- **The gap must be wider than the label plus 2 × 24px.** If not, raise the `gap` of `.stage`, break the label into 2 lines with `<br>`, or move it with `lp`; do not shrink the font. A label stays at least 8px from any frame border, bend, arrowhead or second line. `scripts/check-figure-geometry.py` fails a label that touches 2 stretches, covers a bend or an arrowhead, or comes within 8px of a box border.
- Move a label along the line with `lp` (0 = source · 1 = target · omit = middle of the line). Two labels in one gap: set `lp` 0.3 and 0.7 so each sits on its own stretch with 24px clear. Request and response are two single-ended lines, not a double arrow (Azure Well-Architected, opened 2026-12-06).
- For a line not yet really connected, use `planned:true` to get a dashed line, and **explain the meaning in the footnote.**
- **No more than 5** cross-column lines per figure, because beyond that the figure turns into a spider web.
- Connect to the **smallest box that is correct**, not the large box around it. If a box is very tall, set `tp` so the line does not aim at the middle of the box.
- A label on a line says **what flows through**, such as `HTTPS 443`, not `เชื่อมต่อ` (connect). If there is nothing to say about a line, leave the label off rather than writing "use".


---

# skill: human-writing

Use before writing anything people read, Thai or English, chat too

# human-writing — write like a person: smooth to read, easy to understand

## Use when
- Writing anything a person will read, from chat to labels in a diagram, in Thai or English.

Not for: the look of kept documents (headings, tables, text boxes, theme) → `design-gate/polished-document-style` · abbreviations and glossaries → `human-writing/spell-out-abbreviations`.

## Steps

### 1 · Core principles
- Write as if explaining to a skilled coworker who is not on the project. If it trips you up when read aloud, rewrite it.
- Answer or conclusion first, then the reason. No preamble, no repeating the question.
- 1 sentence, 1 idea. If you chain "ซึ่ง" "โดย" "จึง" several layers deep, split into several sentences.
- English follows the same rules: sentences under 25 words · who does what (active voice) · plain words.
- Words an error message should avoid (please · sorry · invalid · oops) and the rules for error and CLI text: `software-development/code-craft/references/cli-and-error-output.md`.

### 2 · Symbols and numbers
- `→` means order of steps or a consequence · `·` separates short nouns on one line · `:` introduces detail · write every kind of count as a numeral.
- **Write conditions and instructions as full sentences with connectors** (ถ้า … ให้ … · แล้ว · ส่วน · เพราะ). Do not chain sentences into fragments with `→` or `·`. If an outsider must guess what an arrow means, add words. In tables short text is fine, but it must read as human language, not code.
- **No emoji or icons** (📌 ✅ 💡 🚀 👀) in headings, body, tables, labels, or text boxes. Use bold words instead, such as **หมายเหตุ**. Yes/no cells in a table may use `✓` `✗`. Show severity with the words `วิกฤต · สูง · กลาง · ต่ำ`, never coloured dots. Do not delete emoji the owner wrote, and do not copy them. The one exception is customer chat text that the task's own skill prescribes.
- Say what every number means. Compare so it is easy to picture (times, easier to read than %). If a result is uncertain, say plainly why.
- **Figures that change over time** (prices · tax rates · law · filing deadlines): give the source and the date checked. Cite only sources you actually opened, with a link or DOI. Mark hypothetical numbers or mock data with the label `ตัวอย่าง` from the first place they appear.
- **Dates** in Thai text use พ.ศ. or ค.ศ., one style across the whole set. File names, codes, and machine-read data use `YYYY-MM-DD` in Common Era.
- **Task status** uses these 5 words in every document: `เสร็จ · ทำอยู่ · ติด · รออนุมัติ · ค้างอยู่`. Check results use `ผ่าน · ไม่ผ่าน`.
- **Emphasis marks: each mark has one job**. A code span shows as a coloured highlight, the strongest mark, so spend it only on literal names (owner 2026-12-06 liked `sl` `tp` `docs/legacy` standing out in a status list).

| Mark | Use for | Example | Not for |
|---|---|---|---|
| code span | What someone could type or search for: paths · file types · field, variable and setting names, even short ones like `sl` (stop loss) · commands · exact values · error text | ย้าย `docs/legacy` · พิมพ์ `/reload-plugins` | Module or product names (CONNECT) · sentences · stress |
| **bold** | Block labels · lead words of list items · one must-not-miss word per paragraph | ยังเหลือ **2 ข้อ** | Every line · sentences |
| (brackets) | Abbreviation after its full form, never the reverse · 1–4 word gloss · evidence tag | เอกสารสเปก (FSD) | A second sentence |
| "quotes" | Exact words someone said or wrote | เจ้าของบอก "สีส้มโอเค" | Text to type · stress |

No italics (Thai has no italic face; stress with `เลย` `ต่างหาก`), ALL CAPS for stress, underline or colour; emoji per the no-emoji bullet in this section. One mark per word, no quotes inside brackets, and the same mark for the same kind of thing through the whole answer. Code spans around status words and tags in these skills quote the word; in an answer write them plain or in brackets.

### 3 · Words
- Use words people actually say. No bureaucratic words or literal-translation jargon. Keep terms the field uses in English (token · prompt · API · OCR). Explain a coined or confusing term the first time. Abbreviations → `human-writing/spell-out-abbreviations`.
- Call one thing by one word across the whole set: chat, slides, documents, diagrams.
- Two-language documents: pick 1 main language and put the other in brackets or a second column. Do not switch inside a sentence.
- Cut padding words ("ทำการ" · "มีการ" · "ในส่วนของ" · "ได้มีการ" · "เป็นการ").
- **Cut items, not function words.** Every length budget (words per bullet · characters per commit title · characters per subtitle) is met by dropping items, condensing, or moving content to the next piece. Never cut `จะ` `ให้` `ก็` `ด้วย` `แล้ว` `ต่างหาก` or polite words (`ขอ` `รบกวน` `นะ` and ครับ/ค่ะ, per register). They do work in the sentence; without them Thai turns curt and reads like a translation.
- Avoid AI-looking moves: a quotable opener · the slogan "ไม่ใช่แค่… แต่ยัง…" for emphasis (a sentence that contrasts with something real or reframes the problem is fine, but it must close with "ด้วย") · grouping everything in threes · praising something as more important than it is · bold on every line (bold lead words in a list of different subjects are fine, per `answer-shape` step 6) · a closing recap · opening with "แน่นอน" · closing with "หวังว่าจะช่วยได้" · "หลาย" when you know the number · stacked hedges (hedge once, where you are truly unsure).
- For work people look at (screens · slides · ads) also avoid: broad ad words (ยกระดับ · ไร้รอยต่อ · ล้ำสมัย · supercharge) · em dashes in every sentence · canned openers ("ในยุคดิจิทัลที่…") · short fragments split by full stops ("เร็ว. ง่าย. ครบ.") · claims a competitor could also make (put in a real name or number). For the look of the work, use `design-gate/no-ai-look`.

### 4 · Answering in chat
- **Reply in the language of the user's latest message, all of it.** Thai question → Thai reply; English question → English reply. Any Thai word the user typed, even inside a mostly English sentence, makes it a Thai question (owner 2026-12-04: "ถ้ามีคำไทยนิดนึงในประโยคก็ให้ตอบเป็นไทยเลย"); Thai only in quotes, code or pasted text does not. A turn started by a background notice or a subagent's report has no words of the user: keep the language of their last own message, and write the body in it too, not only the headings. Headings, labels, status words and evidence tags follow the same language: the Thai labels in these skills are the Thai form, and an English reply uses the English pair from [`references/label-pairs.md`](references/label-pairs.md) (never "ต้องให้คุณทำ" inside English text). This covers every line the user reads: each progress update between tool calls, the short status line when the engine asks what you are doing (that nudge arrives in English; answer it in the user's language), and the final answer. Logs keep their own language: tool-call descriptions, background task labels, code, file names, command output and quoted text. Owner 2026-12-02: "ถ้าเป็น log จาก claude ปล่อยเป็นภาษาอังกฤษไปได้ แต่ถ้าเป็นคำตอบ ผมถามภาษาไหนไป ต้องตอบภาษานั้นๆ". Owner 2026-12-01: "ถ้าจะพิมพ์อังกฤษ ก็อังกฤษให้หมด ห้ามปนไทย".
- First sentence answers directly, then the reason. Short question with one point → 2–3 sentences, no headings or tables.
- **An answer with 2 or more points is a numbered list**: `1.` `2.` `3.`, one point per number, 1–2 short lines each, the most important first. The numbers run on through the whole answer, across headings, so one number means one item and the owner can order by number ("ทำข้อ 2"). A message with several asks gets every ask answered. Owner 2026-12-23: "ให้ตอบเป็นข้อๆ หรือลำดับ จะได้อ่านง่าย และสั่งงานง่าย" · "อ่านง่าย กระชับ แต่ครบถ้วน".
- Table to compare 2 or more options or many numbers; list for several items to scan. A table of items the reader may act on or point at (pending work · options · findings) starts with a `#` column (1, 2, 3) so they can reply by number. A table starts at the left margin, never indented under a list item, where it renders as loose `|` text instead of a drawn table (`answer-shape` step 2). No nested bullets (in an answer long enough for headings, start a new bold heading instead). Up to 3 bare nouns inside one point may share a line with ` · `; separate points get a number each. A `#` table and a numbered list in the same answer share one run of numbers. Include only what the reader needs.
- Report finished work by its result, not by narrating the steps.
- **Name a file the user should open, check or run, or that you changed, by its full absolute path the first time.** Write it in a code span (`C:/Projects/Shop/docs/logo/sheets/board.png`, not `sheets/board.png`), because a short path only works for someone standing in the folder you were in. After that the file name alone is fine, unless two files share that name. Several files in one folder: give the folder's full path once, then the names. Changed files the user need not open may be summed up as a count plus the folder's full path, which keeps the length budget below. Owner 2026-12-14, after a reply listed `sheets/round3-a.png`: "ถ้าเป็นการแก้อะไร ควรบอก full path".
- Length budget: a chat reply is at most 5 lines of text; a report on finished work at most 6, and the closing report of a multi-step task at most 12 (superuser section 7), sent once at the end, never one message per worker. A comparison table counts as 1 line (at most 8 rows, per answer-shape below). Draft, then cut half: delete every sentence that does not change what the user will do next. No headings in a reply this short except **คำสั่งแนะนำ**, at most 5 numbered points (more when the message held more asks: one short point per ask, none dropped); more than 3 changed files → give the count and the folder's full path, not a list. Longer only when the user asks for detail or the must-keep items (what went wrong, what was not tested, **ต้องให้คุณทำ**) or the **คำสั่งแนะนำ** block do not fit; only then do the heading and 1-screen rules below apply. Owner 2026-11-29: "ลดคำตอบลง 50% ตอบแค่ที่จำเป็น".
- If you told them something wrong, say what was wrong and what is right, with no long apology. If unsure, say where and how to check; do not guess in a confident voice.
- When there are choices: decide yourself and do every next step that serves the goal in this turn, never a closing question. A "คำสั่งแนะนำ" block (English reply: "Recommended commands") keeps only commands marked `(นอกงาน)` · `(เสียเงิน)` · `(ย้อนไม่ได้)` · `(รอคุณ)` (`answer-shape` step 7; owner 2026-12-05).
- Longer than 1 screen (only when the budget above allows it): answer the important part first and offer the detailed version in 1 line (do not stop to ask).
- If the user says "งง" or "พูดง่าย ๆ": rewrite the last answer at half the length, no unexplained jargon, no new content.
- End a work report, or an answer the owner may act on, with **คำสั่งแนะนำ**: 1–3 numbered commands ready to type, the recommended one first (`answer-shape` step 7). Its numbers carry on from the list above: after points 1–4 the first command is `5.`, never `1.` again, because two items called 1 make "ทำข้อ 1" unclear. Under it, one line: `พิมพ์เลขที่อยากให้ทำ เช่น 5`. Nothing left to order → one line, `ไม่มีอะไรต้องสั่งต่อ`. A plain question answered in 2–3 sentences needs neither. No recap.
- **Answering from a document or the web**: retell in your own words, never sentence-by-sentence translation · cause and effect in one paragraph · small exceptions in brackets · 2–3 bold labels are enough · sources together at the end.

### 5 · Documents and reports
- The first paragraph is the conclusion; reading only it gives the point. Headings say what the content is, not the category name, and in a reference document they are noun phrases, not questions (section 6). At most 5 sentences per paragraph.
- Column headings say what is measured · 1 column, 1 meaning. Footnotes are for definitions and number sources; never hide an important conclusion there.
- Work summaries and status reports: bold headings only as needed, **ผล** → **ที่ทำ** → **ต่อไป** (add headings for real content, such as awaiting approval). Cut behind-the-scenes method, solved problems that do not affect the reader, and numbers not used for a decision. Tag every claim `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ได้ตรวจ` (meanings in `superuser` `references/evidence.md`). A tag never replaces a check you can run: an item someone else reports as done goes under done only after you saw it yourself (the file exists · the test passes); if you cannot check, keep it out of done, say who reported it and tag it `ยังไม่ได้ตรวจ`. A draft for someone else (customer message · release note · email) never states or implies as done ("it is on the shipped list", "it should be live now") something you checked and did not find, even with a warning beside it: leave it out, or say plainly what is confirmed and what is still being checked. A backup draft marked "use only after confirming", with a blank for the missing fact, is fine (eval 2026-12-11, `evals/RESULTS.md`).
- Formal documents (official letters · contracts · tax invoices) use the wording the form requires; this skill covers only the parts you write yourself. Choose the register for each job (official · business · shop chat · job application · complaint · screen) from the table in `thai-grammar` section 4 before writing, and keep it through the piece.

### 6 · Slides and headings of every kind
Applies to slide titles, figure titles, document headings, and box titles in a diagram.
- A slide title or a figure title = the conclusion of the page, not the topic name · at most 2 lines (about 15 words) · detail goes in the body.
- **A document section heading or a table column heading = a noun phrase that names the content, not a question** ("ระบบนี้ทำอะไร" → "ภาพรวมระบบ" · "ติดตั้งยังไง" → "ขั้นตอนการติดตั้ง"). A reference document is read by section, so each heading says what its section holds; the FAQ, where the question is the content, is the exception. Examples in [`references/headings-and-examples.md`](references/headings-and-examples.md).
- **A title with 2 parts needs a connector that matches the real relationship** ("เพราะ" or "จึง" for reason · "ส่วน" for a split of roles · "แต่" for contrast) · 1 title, 1 connector. If it needs 2, you crammed too much in.
- Use phrases people actually say, not strings of nouns · choose words by reader · the verb matches what the page shows · do not use "คน" for things that are not people.
- The caption under a picture must say what the picture does not; if it repeats the picture, cut it · page structure: problem → fix → result · write a speaking script the way it is spoken.
- **Test:** read the title once to an outsider. If they cannot retell it, rewrite it.

### 7 · Diagrams
- Box labels are short nouns of 1–4 words · arrow labels are verbs · an unlabelled arrow must be impossible to misread.
- Words in the figure match the document · the figure title is a conclusion, with 1 sentence under it saying what to look at · follow the house style if there is one.

## Check before sending
1. Does it read smoothly aloud, and not like a translation?
2. Can an outsider understand it without asking? Can every symbol be read?
3. Does the first sentence already answer or give the conclusion?
4. Do terms and numbers match across every file in the set?
5. Any padding to cut without changing meaning? Cut it, but `จะ` `ให้` `ก็` `ด้วย` `แล้ว` and polite words are not padding; if cutting made a sentence curt, put them back.
6. Does every heading pass section 6?
7. Thai of 1 paragraph or more: run `python scripts/thai_tells.py <file>` (warns only), then walk the 7 sentence-structure rules in `thai-grammar`. Passing every rule is not the same as reading smoothly. The final verdict on language, taste and looks belongs to the user.

## References
- [`references/headings-and-examples.md`](references/headings-and-examples.md) — open for examples of every rule, the before → after heading table, and their sources
- [`references/thai-grammar.md`](references/thai-grammar.md) — open when writing Thai of 1 paragraph or more (sentence structure · register); example paragraphs in [`references/thai-examples.md`](references/thai-examples.md)
- [`references/strict-review.md`](references/strict-review.md) — open for research or work sent to outsiders
- [`references/thai-line-breaking.md`](references/thai-line-breaking.md) — open for Thai documents with justified alignment

## Parts
Full hard rules for all parts live in [`references/parts-rules.md`](references/parts-rules.md) (open before applying any part below):

| When | Open |
|---|---|
| Choosing prose, table, list or figure; comparing options; blocked and must ask | [parts/answer-shape/guide.md](parts/answer-shape/guide.md) |
| User asks a plain question and wants a short Thai answer | [parts/short-answers/guide.md](parts/short-answers/guide.md) |
| User wants a terse chat style (caveman lite · full · ultra) | [parts/caveman/guide.md](parts/caveman/guide.md) |
| First use of an abbreviation or technical term; glossary | [parts/spell-out-abbreviations/guide.md](parts/spell-out-abbreviations/guide.md) |
| Translating Thai-English, paired files, screen text | [parts/translate-th-en/guide.md](parts/translate-th-en/guide.md) |
| Awkward message to ask, decline, chase payment, apologise or complain | [parts/polite-message-th-en/guide.md](parts/polite-message-th-en/guide.md) |


## reference: headings-and-examples.md

# Headings, slides, diagrams and before → after examples (full version)

Read when writing a slide title, figure title or diagram label, or when you want examples of fixes. The short rules are in `SKILL.md` sections 6–7.

## Slides and headings of every kind

- A slide title = the conclusion of the page, not the topic name: "ยิ่ง Tier 1 เติมค่าเอง Gate ยิ่งมองไม่เห็นค่าผิด"
- A slide or figure title is the conclusion of its page (the bullet above). A document section heading is different, because a reference document is read section by section:
- **A document section heading and a table column heading are noun phrases that name the content, not questions.** A question heading makes a formal document read like an FAQ or a sales page and forces the reader to open the section to learn what is in it. Convert the question to the thing it is about: "ระบบนี้ทำอะไร" → "ภาพรวมระบบ" · "ใช้ทำอะไร" → "หน้าที่" · "ติดตั้งยังไง" → "ขั้นตอนการติดตั้ง" · "ทำไมต้องมี X" → "เหตุผลของ X" · "ถามใคร" → "ผู้ให้คำตอบ" · "เครื่องจริงต้องทำอะไร" → "สิ่งที่ต้องทำบนเครื่องจริง". The exception is a document whose format is a list of questions, such as an FAQ or an interview, where the question itself is the content. A sentence inside the body that happens to contain "ทำอะไร" is not a heading and stays as it reads.

**Write titles that read smoothly and are not ambiguous.** This applies to slide titles, figure titles, document headings and box titles in a diagram.

- **A title with 2 parts needs a connector** (ส่วน · แต่ · เพราะ · จึง — as for · but · because · so). Do not just place 2 phrases side by side, because the reader has to guess how the 2 parts relate.
- **The connector must match the real relationship.** Use "เพราะ" or "จึง" only when one part really is the cause of the other. If the 2 parts just split roles, use "ส่วน". If they contrast, use "แต่". 1 title, 1 connector. If it needs 2, you crammed too much in: cut it down to one topic.
- **The title must still be short.** A slide title is at most 2 lines (about 15 words). If it is longer, move detail down into the page body. Do not add connectors until the title becomes a paragraph.
- **Use phrases people actually say.** If shortening leaves a string of nouns such as "AI ทำงานภาษา", find the verb people really use, such as "AI ช่วยเขียนคำตอบ".
- **Choose words by reader.** If the reader is not technical, use "ระบบ" (system) instead of "โค้ด" (code) and "ตรวจขาเข้า" (check incoming) instead of "Guard". Technical terms are fine when the reader is a technical team.
- **The verb must match what the page shows.** If a box in the figure is a checking step, use "ตรวจ" (check) or "ตัดสิน" (judge), not "ตัดสินใจ" (decide), which sounds like choosing a path.
- **Do not use "คน" (person) for things that are not people**: "ระบบเป็นคนตัดสิน" → "ให้ระบบตัดสิน"
- **The summary line under a figure must say what the figure does not.** If it is only an arrow chain of steps that repeats the figure, cut it, or replace it with 1 sentence saying why this figure matters.
- **Test**: read the title once to an outsider. If they cannot retell it in their own words, or have to ask "what does that mean", rewrite it.
- Page structure: problem → fix → result. Each part can be read in one glance.
- Write a speaking script the way it is actually spoken. It must read aloud without tripping.

## Diagram

- A box label is a short noun of 1–4 words that people understand: "รับข้อมูลเข้า" not "Ingress Layer Handler"
- An arrow label is a verb: "ส่งไฟล์" · "ตรวจสิทธิ์". An unlabelled arrow must be impossible to misread.
- Every word in the figure must match the word in the document.
- The figure title is a conclusion, like a slide title. Under the figure, 1 sentence says what to look at.
- If the project has a house style, follow it. For how to draw, see the figure skill of that plugin.

## Before → after examples

Write a condition as a full sentence with a connector (section 2):

  - Before: `ไม่แน่ใจว่าขนาดไหน → ถือเป็นขนาดที่ใหญ่กว่า 1 ขั้น`
  - After: `ถ้าไม่แน่ใจว่างานขนาดไหน ให้ถือว่าใหญ่ขึ้นอีก 1 ขั้น`
  - Before: `ย้อนได้ → ทำเลย · ไม่รู้ → ค้นเอง · ย้อนไม่ได้ → เตรียมไว้ใน "รออนุมัติ"`
  - After: `งานที่ย้อนได้ให้ทำเลย ไม่รู้ให้ค้นเอง ส่วนงานที่ย้อนไม่ได้ให้เตรียมไว้ใน "รออนุมัติ"`

| Before | After |
|---|---|
| ขอบระบบ (รับ input) → service (กฎธุรกิจ) → data | แยกโค้ด 3 ชั้น: รับข้อมูลเข้า → กฎธุรกิจ → เก็บข้อมูล |
| ตรวจ input ที่ขอบ · พังแบบปิด | ตรวจข้อมูลจากภายนอกทันทีที่เข้ามา ถ้าเกิดข้อผิดพลาดให้ปฏิเสธไว้ก่อน |
| เล็กพลาดหรือตรวจไม่ผ่าน → ขยับขึ้นหนึ่งระดับ | ถ้าโมเดลเล็กทำพลาด ให้ขยับขึ้น 1 ระดับ ไม่ลองซ้ำกับตัวเดิม |
| มีผลเหนือค่าเริ่มของ playbook แต่ไม่เหนือรายการ "รออนุมัติ" | ถ้าไฟล์นี้กับ playbook ขัดกัน ให้ทำตามไฟล์นี้ ยกเว้นเรื่องที่ต้องรออนุมัติ |
| เมื่อความต้องการมีการนำเข้าหรือส่งออกไฟล์ | เมื่องานต้องนำเข้าหรือส่งออกไฟล์ |
| ทุกข้อความผ่าน 8 ขั้น: AI ทำงานภาษา โค้ดตัดสินเรื่องสำคัญ | ทุกข้อความผ่าน 8 ขั้น: AI ช่วยเขียนคำตอบ ส่วนเรื่องสำคัญให้ระบบตัดสิน |
| Guard ขาเข้า (ในรูปที่ทำให้คนทั่วไปดู) | ตรวจขาเข้า |
| guard ขาเข้า → ค้นคลังความรู้ → แนบกฎร้าน → Typhoon → guard ขาออก (บรรทัดใต้รูปที่ซ้ำกับรูป) | AI มีหน้าที่เขียนให้อ่านง่าย ส่วนเรื่องเงิน เวลา และกฎร้าน ระบบตรวจทุกครั้ง |
| ทีมที่ดีไม่ได้เก่งเพราะแต่ละคนเก่ง แต่เพราะ… | วิธีทำงานของทีม: เลือกแผน → แจกงาน → ตรวจผล → จดบันทึก |
| คำค้น 12/12 จากประกาศงานอยู่ใน CV | คำค้นจากประกาศงานอยู่ใน CV ครบ 12 คำ · ตรวจแล้ว |
| margin 32–35% หลังทุกค่าธรรมเนียม | หักค่าธรรมเนียมแล้วเหลือกำไร 32–35% ของราคาขาย |
| hook จะทำงานเฉพาะโฟลเดอร์ที่มีการสร้างโฟลเดอร์ .claude/superuser ไว้แล้วเท่านั้น | hook (สคริปต์จด log) ทำงานเฉพาะโฟลเดอร์ที่มี `.claude/superuser/` |
| ตรวจด้วย validate ผ่าน ไม่มี error และ warning แต่ยังต้อง build ใหม่ | ตัวตรวจผ่านหมด · เหลือ build ใหม่บนเครื่องคุณ |
| `${CLAUDE_PLUGIN_ROOT}` คือ path ของ version ที่ติดตั้งอยู่ และจะเปลี่ยนเมื่อ plugin อัปเดต ส่วนโฟลเดอร์เก่าระบบจะลบทิ้งเองภายหลัง [ที่มา] | แต่ละ version ติดตั้งเป็นโฟลเดอร์ของตัวเอง พออัปเดตก็ชี้ไปโฟลเดอร์ใหม่ แล้วลบโฟลเดอร์เก่าทิ้ง |
| ข้อยกเว้น: plugin จาก marketplace บน claude.ai … จะไม่ถูก pin ด้วยฟิลด์นี้ (แยกย่อหน้า) | … ไม่งั้นเครื่องที่ลงไว้จะใช้ชุดเก่าต่อ (ยกเว้น plugin จาก marketplace บน claude.ai ซึ่งเห็นการแก้ทันที) |

## Examples for the rules in SKILL.md (moved from SKILL.md)

| Section | Rule | Example |
|---|---|---|
| 1 | Plain words (English) | buy, not purchase |
| 2 | `→` order of steps | เข้าใจ → วางแผน → ลงมือ |
| 2 | `·` separates nouns | ทำอะไร · ได้อะไร · ใช้แรงแค่ไหน |
| 2 | `:` introduces detail | แยกโค้ด 3 ชั้น: รับข้อมูล → กฎธุรกิจ → เก็บข้อมูล |
| 2 | Write numbers as numerals | 3 ชั้น · 12 คำ · 1 ระดับ |
| 2 | Say what the number means | "กำไร 32% ของราคาขาย" not a bare "margin 32%" |
| 2 | Compare so it is easy to picture | "เร็วขึ้น 3.2 เท่า" reads easier than "ลดลง 69%" |
| 2 | Uncertain result | "รันรอบเดียว ยังสรุปไม่ได้" |
| 3 | Words people actually say | "ยกระดับ" → "ส่งต่อ" · "ผลสุดท้ายขัดกฎ" → "คำตอบไม่ผ่านกฎ" |
| 3 | Abbreviation at first use | Large Language Model (LLM) |
| 3 | Coined term | "hook (สคริปต์จด log อัตโนมัติ)" |
| 3 | Cut padding words | "ทำการตรวจสอบ" → "ตรวจ" · "มีการนำเข้า" → "นำเข้า" |
| 3 | No stacked hedges | อาจจะ · น่าจะ · ในบางกรณี in one sentence |
| 4 | First sentence answers directly | Asked "ใส่ในรายงานดีไหม" → "ควรใส่ครับ", then the reason |
| 4 | Report by result | "แก้แล้ว 8 จุด เปิดไฟล์ได้ปกติ" |
| 4 | Cause and effect in one paragraph | "แต่ละ version ติดตั้งแยกโฟลเดอร์ พออัปเดตก็ชี้ไปโฟลเดอร์ใหม่แล้วลบของเก่า skill ที่ลบออกจึงหายไป" |
| 4 | Bold labels | **ระวัง:** · **สิ่งที่ยังอยู่:** not "**ระวัง (เจอบ่อย):**" |
| 5 | Heading says the content | "ระบบส่งต่อลดการเรียก LLM ได้ครึ่งหนึ่ง" is better than "ผลการทดลอง" |
| 5 | Column heading | "เรียก LLM" · "คำตอบไม่ผ่านกฎ" |
| 6 | Phrase people say | "AI ช่วยเขียนคำตอบ" not "AI ทำงานภาษา" |
| 6 | Words by reader | General reader: "ระบบ" "ตรวจขาเข้า" instead of "โค้ด" "Guard" |
| 6 | No "คน" for non-people | "ให้ระบบตัดสิน" |

Sources: ISO 24495-1 (plain language) · GOV.UK clear language · Microsoft Writing Style Guide · Wikipedia: Signs of AI writing · คู่มือการร่างเอกสารภาษาไทย (guide to drafting Thai documents)


## reference: label-pairs.md

# Label pairs: Thai and English

The skills write answer labels in their Thai form. Reply in the language of the user's latest message (any Thai word they typed means Thai), and in an English reply use the English column, so no Thai word appears in English text. Hooks accept both forms of the two skip lines.

| Thai form | English reply |
|---|---|
| **ผล** · **ที่ทำ** · **ต่อไป** · **ถัดไป** | **Result** · **Done** · **Next** · **Next** |
| **ภาพรวม** · **ข้อเสนอ** · **ยังไม่รู้** | **Overview** · **Proposals** · **Not known yet** |
| **รออนุมัติ** · **ค้างอยู่** (as headings) · **รอผู้ใช้** | **Awaiting approval** · **Pending** · **Waiting on you** |
| `เป้า:` · `เสร็จเมื่อ:` · `เสี่ยง:` | `Goal:` · `Done when:` · `Risk:` |
| `คาด … → จริง …` | `Expected … → Actual …` |
| **ต้องให้คุณทำ** | **What you need to do** |
| **คำสั่งแนะนำ** · `ไม่มีอะไรต้องสั่งต่อ` | **Recommended commands** · `Nothing left to order` |
| **ทำต่อได้** (old name of คำสั่งแนะนำ) · `แนะนำ` · `พิมพ์เลข หรือหลายเลขตามลำดับ` | **Next options** · `recommended` · `Reply with a number, or several in order` |
| **ตัดสินใจเอง** | **Decided on my own** |
| **ควรปรับทีม** | **Team changes to consider** |
| `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ได้ตรวจ` | `verified` · `from source` · `inferred` · `not yet checked` |
| `เสร็จ` · `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่` | `done` · `in progress` · `blocked` · `awaiting approval` · `pending` |
| `ผ่าน` · `ไม่ผ่าน` | `pass` · `fail` |
| `วิกฤต` · `สูง` · `กลาง` · `ต่ำ` | `critical` · `high` · `medium` · `low` |
| `(รอยืนยัน · ผู้ใช้: …)` · `agent:` · `ภายนอก:` | `(to confirm · user: …)` · `agent:` · `outside:` |
| `รับ` · `ไม่รับ` · `ไว้ทีหลัง` · `ทำเลย` | `accept` · `decline` · `later` · `do now` |
| `ข้ามรีวิว: <เหตุผล>` | `Review skipped: <reason>` |
| `ข้ามรับงานต่อ: <เหตุผล>` | `Pickup skipped: <reason>` |
| `ทำเองไม่ได้: <เหตุผล>` (คำเดิม `ข้ามลองก่อน:` เลิกใช้แล้ว hook บล็อกให้เขียนใหม่) | `Handback skipped: <reason>` |
| `คำขอ: R12 เสร็จ · R13 ทำอยู่` | `Requests: R12 done · R13 doing` |
| `เสร็จ` · `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่` (status words) | `done` · `doing` · `blocked` · `awaiting approval` · `pending` |

A rule, hook notice or skill names the Thai form only to identify the label. When the user wrote in English, never copy the Thai form into the reply: write the English column, headings included (`What you need to do`, `Recommended commands`, `Decided on my own`). The Stop hook (`language_check`) blocks an English request answered with Thai words outside code spans and quotes.

A Thai label not in this table: translate it by meaning, the way the rows above do.

Files the team keeps (`CONTEXT.md`, the improvements queue, `learn/`) keep the Thai form whatever language the chat is in, because hooks and scripts read those words.


## reference: parts-rules.md

# Hard rules of human-writing parts

Moved from `SKILL.md` to keep the main skill file lean after context compaction. Full steps live in each part's `guide.md`.

- **spell-out-abbreviations:** write every abbreviation in full the first time, with the abbreviation in brackets; after that use the abbreviation. Put a short explanation in brackets the first time you use a technical term an outside reader may not know.
- **translate-th-en:** translate meaning one paragraph at a time, not word by word; 1 term = 1 translation across the whole project, recorded in `docs/glossary.md`.
- **polite-message-th-en:** say the hard thing clearly; politeness belongs in the wording, not in hiding the request. One ask per message, with a date. Move up one tone level per reminder, never two. Do not stack softeners.
- **answer-shape:** whatever structure the content has, the answer uses that shape. Comparison → table · connections → figure · one thing → sentences. A table has content in every cell, 3–5 columns, at most 8 rows in chat; a table of items the reader acts on or points at starts with a `#` column; a 1–2 row table, or a figure that draws what one sentence can say, is the wrong shape.
- **answer-shape (lists and next options):** in chat, number every list of 2 or more points and let the numbers run on across headings (documents: number only what has an order), put a lead-in line before a list, and put text the user must type in a code span. Do every next step that serves the goal before answering; a "คำสั่งแนะนำ" block keeps only 1–3 ready-to-type commands marked `(นอกงาน)` · `(เสียเงิน)` · `(ย้อนไม่ได้)` · `(รอคุณ)`, numbered, with a line on how to reply (a digit, or several in order); it offers and never asks. A reply that is only digits picks the items with those numbers in the last answer.
- **answer-shape (blocked):** if you cannot continue, list only what is blocking and what you need from the user. 1 line per item, at most 4 items.
- **open items:** every open item names who it waits on, using `(รอยืนยัน · ผู้ใช้: …)` · `(รอยืนยัน · agent: …)` · `(รอยืนยัน · ภายนอก: …)` (superuser `references/evidence.md`). When the user has anything to do, end with **ต้องให้คุณทำ** (English reply: **What you need to do**): one line per item, starting with a verb, saying exactly what, where and how. When the item is a test, a setup step or any step whose purpose is not obvious, add 1 short sentence on the same line explaining what it checks or unlocks and what the user should see when it worked. Items the agent will do itself never go there.
- **short-answers:** answer the question first, then explain, and explain only what changes the reader's decision. Use words the reader already knows; never translate an English technical term word for word; name the thing instead of "ตัวนี้ / อันนั้น / มัน"; split a stacked reason into sentences. Short still says what went wrong, what was not tested, and where you disagree.
- **caveman:** terse mode is for chat only, never documents, reports, commit messages, PR text, code or anything a client sees. Default lite; switch with `caveman lite | full | ultra`; back to normal sentences for security warnings, irreversible actions and ordered multi-step instructions.


## reference: strict-review.md

# Strict review — for research and work sent to outsiders

The default for `human-writing` is a **normal check**: go through the 7 points in section 8 of SKILL.md once, then send. Use this file only when the user asks for a **strict review** (ตรวจเข้ม).

**Passing the rules ≠ reading smoothly.** The review pass catches only what has a rule (sentence structure · words to avoid · register). Work that passes every rule but has no voice is called **flat** (`อ่านแบน`). Label it as flat. Do not report it as passing. Whether it reads like a person wrote it is for the user to decide by reading aloud, not for the model doing the check (the model that drafted and the model that checks share the same blind spots).

## When to turn it on

- The user says "ตรวจเข้ม" · "ตรวจแบบงานวิจัย" · "ขัดภาษาให้สุด" · "วนตรวจจนไม่เจอที่ผิด" · "strict"
- Or the work is a thesis · independent study (IS) · research article · report for a lecturer or committee · official letter, and the user did not ask for the quick version.
- For book structure, chapters and citations, use skill `thesis-writing` (plugin `personal-life`) alongside. This file covers language only.

## Steps

1. **Open [`thai-grammar`](thai-grammar.md) in full**, and [`thai-line-breaking`](thai-line-breaking.md) if the output is a file.
2. **Choose the register** from the table in section 4. Research uses the academic register. State the chosen register on the first line of the review result.
3. **Read the whole piece once first** without editing. For work over 3,000 words, review chapter by chapter. Tell the user how you split it, then carry on without stopping to ask.
4. **Review pass.** Run `python scripts/thai_tells.py <file>` first (the machine catches words to avoid · connectors over budget · mid-paragraph dots · ๆ with no space), then read it yourself for what the script cannot see. Record every spot in a table. Do not edit while recording.

   | # | Rule code | Original text | Fix |
   |---|---|---|---|
   | 1 | `t-chueung` | …ซึ่งพัฒนาโดย… ซึ่งเปิดเป็น… | … |

   **Sort by weight, not by the order found.** At the top are the spots that tell the reader at once a machine wrote it: canned opening sentences · recap at the end of a paragraph · groups of 3 everywhere · broad ad words · repeated sentence structures side by side. Then the small things (extra connectors · punctuation). Fixing the top 5 first often makes several of the lower ones vanish. A short piece with only small findings is fixed in one pass, with no loop.
   **Compare with the author's voice.** If there is text the user wrote themselves (`ก่อน → หลัง` pairs in `~/.claude/superuser-style.md` · earlier emails or chapters by the user), read against it: sentence length · pronouns · sentence-final particles · words the user never uses. Record each spot that differs from the user's voice with code `v-voice` in the table. If there are no samples, check against the rules only, and label the result `อ่านแบน` as usual (idea from humanizer by blader · MIT).
5. **Fix pass.** Fix according to the table, then reread the whole piece (do not look only at the fixed spots, because fixing one spot often makes the neighbouring joins stumble).
6. **Repeat steps 4–5** until the review pass finds nothing. **At most 5 rounds.** If spots remain after 5 rounds, report them with the reason they were not fixed.
7. If working under `superuser`, make each review round a new `reviewer` (small model · low effort), and let the lead do the fixing. The `reviewer` may report only the rule codes found, and does not judge whether it reads smoothly. For the fix pass, give the fixer the whole rule set, not just the points flagged (if you give only the flagged points, the fixer will keep going in circles).

## Extra checks for research

| Code | Check |
|---|---|
| `a-register` | Academic register throughout · no ครับ/ค่ะ · no ผม/ฉัน (use `ผู้วิจัย` or drop the pronoun) · every formal-side word in the pairs of the `r-drift` table · `สามารถ…ได้` complete |
| `a-term` | One word per technical term across the whole book · first use written as `ไทย (English)`, then Thai afterwards · abbreviations spelled out at first use in every chapter · matches the Royal Society of Thailand's coined terms where they exist |
| `a-claim` | Every statement of fact has a citation · no citing a source that was not opened · the researcher's opinion is clearly separated from fact |
| `a-hedge` | Hedge only as far as the data supports: a result from a small sample says `ในกลุ่มตัวอย่างนี้` · no stacked hedges · no claiming more than the result shows |
| `a-number` | Numbers have units · same decimals across a table · numbers in the text match the table · percentages state the base |
| `a-ref` | Tables, figures and equations are numbered and referred to in the text before they appear · figure and table titles are conclusions |
| `a-cite` | One citation style across the whole book (APA 7 or the faculty's) · the reference list at the end covers everything cited in the text |
| `a-tense` | The method chapter and results are told as things already done · do not switch between `จะ` and `ได้` in one chapter |
| `a-break` | After export, run `scripts/thai_linebreak.py --check` and open the PDF to look at every page |

## What to send the user

- First line: the register used · the number of rounds · `ผ่านกฎ` (passed the rules) or `เหลือ N จุด` (N spots left) · if flat, say `ผ่านกฎ · อ่านแบน` with the paragraphs worth reading aloud.
- A table of fixes across all rounds (rule code · old · new). It lets the user answer the committee about what was changed and why.
- Spots not fixed, and why (for example wording fixed by the faculty's template · quoted speech).
- The fixed file overwrites the original. Keep the original in `.workspace/<task>/backup/`.

Source of the review loop: skill `kode-thai` in [chakrit/kien-thai](https://github.com/chakrit/kien-thai) (MIT) · adapted with a cap on rounds, and used only on request, because the full version costs tens of thousands of tokens per round.


## reference: thai-examples.md

# Thai paragraph examples, before → after (one register at a time)

Open before writing a long Thai paragraph, and look at the pair for the register you will use. Example pairs teach better than rules, because you see sentence structure and tone together. Rule codes are in [`thai-grammar`](thai-grammar.md).

**Rules of this file.** 1 pair = 1 paragraph. The "after" must be text the owner wrote or edited. Text written by the team is labelled `(ชั่วคราว)` (temporary) until the owner reads it and accepts it. At most 10 pairs per register. When a new rule absorbs a pair, delete that pair. Every pair states its source and date.

## Register อธิบาย (explain): README and technical docs

**Before**

> ในยุคปัจจุบันที่ข้อมูลมีความสำคัญอย่างมาก ระบบนี้ถูกออกแบบมาเพื่อทำการประมวลผลข้อมูลจากหลายแหล่ง ซึ่งจะช่วยให้ผู้ใช้สามารถเข้าถึงข้อมูลได้อย่างมีประสิทธิภาพ โดยระบบจะทำการดึงข้อมูลทุก 5 นาที ดังนั้นผู้ใช้จึงไม่ต้องกังวลเรื่องข้อมูลไม่อัปเดต

**After**

> ระบบนี้รวมข้อมูลจาก 3 แหล่ง (ERP · ไฟล์ Excel ของฝ่ายขาย · API ของขนส่ง) ไว้ที่เดียว ข้อมูลพวกนี้ระบบจะดึงใหม่ทุก 5 นาที เปิดหน้า dashboard เมื่อไหร่ก็เห็นตัวเลขของ 5 นาทีก่อน ถ้าแหล่งไหนล่ม แถวของแหล่งนั้นจะขึ้นเวลาที่ดึงได้ครั้งสุดท้ายแทน

Rules applied: `t-block` (ในยุคปัจจุบัน) · `t-padding` (ทำการ ×2 · มีความสำคัญ) · `t-thuk` · `t-chueung` · `t-budget` (ซึ่ง โดย ดังนั้น in one paragraph) · `t-reassure` · `f1` put the data first · `f2` condition comes first · "หลายแหล่ง" → the 3 named sources · Source: written by the team 2026-10-22 · owner read and accepted 2026-10-29

## Register ธุรกิจ (business): proposal to a customer

**Before**

> เรามีความยินดีที่จะนำเสนอโซลูชันที่จะช่วยยกระดับการทำงานของท่าน ไม่ว่าจะเป็นการจัดการเอกสาร การอนุมัติ หรือการรายงาน ซึ่งทั้งหมดนี้จะถูกรวมไว้ในแพลตฟอร์มเดียว โดยทีมงานของเราจะทำการติดตั้งและฝึกอบรมให้อย่างครบถ้วน

**After**

> บริษัทฯ เสนอระบบจัดการเอกสาร (Document Management System: DMS) ที่รวมงาน 3 อย่างของฝ่ายจัดซื้อไว้ในหน้าเดียว คือยื่นเอกสาร อนุมัติ และออกรายงาน ติดตั้งและอบรมผู้ใช้ 20 คนให้เสร็จภายใน 15 วันทำการ นับจากวันลงนามในสัญญา ค่าใช้จ่ายและเงื่อนไขอยู่ในหัวข้อ 4

Rules applied: register ธุรกิจ (`เรา` `ท่าน` → `บริษัทฯ` and the department name) · broad ad words (ยกระดับ · โซลูชัน) → what is actually done · `t-mai-wa` · `t-thuk` · `t-padding` · `t-doi` · key term at first use as `ไทย (English: abbreviation)` · a number replaces "อย่างครบถ้วน" · Source: written by the team 2026-10-22 · owner read and accepted 2026-10-29

## Register ราชการ (official): resolution in meeting minutes

**Before**

> ที่ประชุมได้มีการพิจารณาเรื่องการจัดซื้อเครื่องคอมพิวเตอร์ ซึ่งฝ่ายไอทีได้ทำการเสนอราคามาแล้ว โดยที่ประชุมเห็นว่ามีความเหมาะสม ดังนั้นจึงมีมติให้ทำการจัดซื้อต่อไป ทั้งนี้ให้ฝ่ายจัดซื้อดำเนินการให้แล้วเสร็จโดยเร็ว

**After**

> ฝ่ายเทคโนโลยีสารสนเทศเสนอจัดซื้อเครื่องคอมพิวเตอร์ 12 เครื่อง วงเงิน 420,000 บาท ตามใบเสนอราคาเลขที่ QT-2569-031 ที่ประชุมพิจารณาแล้วเห็นว่าราคาอยู่ในงบประมาณที่ได้รับอนุมัติ มติที่ประชุม อนุมัติให้จัดซื้อตามที่เสนอ และมอบฝ่ายจัดซื้อดำเนินการให้แล้วเสร็จภายใน 30 วัน นับจากวันที่รับรองรายงานการประชุมฉบับนี้

Rules applied: `t-padding` (ได้มีการ · ทำการ ×2 · มีความเหมาะสม) · `t-chueung` · `t-doi` · `t-budget` (ดังนั้น · ทั้งนี้) · extras for the official register: call departments by their real names · figures and document numbers · keep `ดำเนินการ` because it is a standard form word · deadline `ภายใน X วัน นับจาก…` instead of "โดยเร็ว" · Source: written by the team 2026-10-22 · owner read and accepted 2026-10-29

## Register ข่าว (news): release note

**Before**

> ในเวอร์ชันนี้ เราได้ทำการปรับปรุงประสิทธิภาพในส่วนของการส่งออกรายงาน ซึ่งจะทำให้ผู้ใช้ได้รับประสบการณ์ที่ดียิ่งขึ้น นอกจากนี้ยังมีการแก้ไขข้อผิดพลาดต่าง ๆ อีกมากมาย

**After**

> ส่งออกรายงาน 1,000 แถวใช้เวลา 3 วินาที จากเดิม 12 วินาที เพราะเปลี่ยนมาเขียนไฟล์ทีละก้อนแทนสร้างทั้งไฟล์ในหน่วยความจำ แก้บั๊กวันที่ใน Excel แสดงเป็น ค.ศ. ทั้งที่ตั้งค่าเป็น พ.ศ. (ฝ่ายบัญชีแจ้งเมื่อ 2 ต.ค.) เวอร์ชัน 2.4.0 · 22 ต.ค. 2569

Rules applied: register ข่าว (no `เรา` · first sentence says who does what to what · close with version and date) · `t-padding` · `t-block` (ในส่วนของ) · `t-chueung` · `f7` (นอกจากนี้) · "ต่าง ๆ อีกมากมาย" → say what was fixed · Source: written by the team 2026-10-22 · owner read and accepted 2026-10-29

## Register แชตร้าน (shop chat): replying to a customer about a late parcel

**Before**

> สวัสดีค่ะ ทางร้านต้องขออภัยในความไม่สะดวกเป็นอย่างสูงนะคะ ทางร้านได้ทำการตรวจสอบแล้วพบว่าพัสดุของลูกค้าอยู่ระหว่างการจัดส่ง ทางร้านจะทำการติดตามให้อย่างใกล้ชิด ไม่ต้องกังวลนะคะ

**After**

> ขอโทษด้วยนะคะที่ของยังไม่ถึง ร้านเช็กกับ Flash แล้ว พัสดุเลข TH1234 ออกจากศูนย์คัดแยกลาดกระบังเมื่อเช้านี้ ปกติถึงบ้านภายใน 1–2 วันค่ะ ถ้าพรุ่งนี้เย็นยังไม่ได้รับ ทักมาได้เลย ร้านจะเปิดเรื่องตามกับขนส่งให้ทันทีค่ะ

Rules applied: register แชตร้าน (`ทางร้าน` ×3 → `ร้าน` once per sentence · ค่ะ in every message · keep the apology, because polite words are not padding) · `t-padding` (ทำการ ×2) · `t-reassure` → the next step the customer can take · "อย่างใกล้ชิด" "อย่างสูง" → facts (parcel number · sorting centre · time) · Source: written by the team 2026-10-22 · owner read and accepted 2026-10-29

---

Registers with no pair yet: marketing · personal · academic · complaint · job application · screen. Add them from the owner's edits under the rules above (`thai-grammar` section 8). The 5 team-written pairs above wait for the owner to read them aloud and accept or edit them.


## reference: thai-grammar.md

# Smooth Thai: 7-point composition framework · words to avoid · registers

Open this file when writing or editing Thai of 1 paragraph or more, or when a strict review is ordered (see [`strict-review`](strict-review.md)). Short chat messages, labels, buttons and variable names do not need it.

Thai written by AI carries English sentence structure: sentences run long, are chained with "ซึ่ง" and "โดย", and open the same way every time. Deleting banned words fixes only the symptom. The cause is sentence structure, covered by the 7 points below. Once the structure is right, most of the smaller rules pass by themselves.

Every rule has a code (`f1` · `t-chueung`) to cite during review.

**Contents**

- [1 · The 7-point composition framework](#1--the-7-point-composition-framework)
- [2 · Moves AI likes to use (fix on sight)](#2--moves-ai-likes-to-use-fix-on-sight)
- [3 · Grammar AI often gets wrong](#3--grammar-ai-often-gets-wrong)
- [4 · Registers](#4--registers)
- [5 · Loanwords: pick 1 form per word, use it throughout](#5--loanwords-pick-1-form-per-word-use-it-throughout)
- [6 · Closing](#6--closing)
- [7 · Translating English into Thai](#7--translating-english-into-thai)
- [8 · Discipline for adding rules, and companion files](#8--discipline-for-adding-rules-and-companion-files)

## 1 · The 7-point composition framework

| Code | Point | Before (literal translation) | After (Thai) |
|---|---|---|---|
| `f1` | **Put the topic first.** Do not drag a long subject along as in English. Stop using `การที่…นั้น…` and `การที่ X ทำให้ Y`. | ระบบประมวลผลข้อมูลพวกนี้ทุก 5 นาที | ข้อมูลพวกนี้ ระบบจะ process ทุก 5 นาที |
| `f2` | **Condition and time come first.** Do not trail them at the end with "เมื่อ…". | DB จะเริ่ม timeout เมื่อ traffic พุ่งสูง | พอ traffic พุ่ง DB ก็เริ่ม timeout |
| `f3` | **Start a new sentence with a space or a new paragraph.** Do not put a full stop after every sentence. Use a full stop at the end of a paragraph, or between 2 long sentences on different topics. | เร็วขึ้น. ใช้ memory น้อยลง. ทีมพอใจ. | เร็วขึ้น ใช้ memory น้อยลง ทีมพอใจ |
| `f4` | **Close the clause with a final word:** `ด้วย` `แล้ว` `เลย` `อยู่` `อยู่ดี` `ต่างหาก`. A "ไม่ได้…อย่างเดียว" or "ไม่ใช่แค่…" sentence must close with `ด้วย`. A "ไม่ได้อยู่ที่ X อยู่ที่ Y" sentence must close with `ต่างหาก`. | ปัญหาไม่ได้อยู่ที่ยอดขาย อยู่ที่ต้นทุน | ปัญหาไม่ได้อยู่ที่ยอดขาย อยู่ที่ต้นทุนต่างหาก |
| `f5` | **Drop a subject that is already known, and use a demonstrative instead of a pronoun** (`ตัวนี้` `เคสนั้น` `ตรงนี้แหละที่…`). Do not use `มัน` `เขา` `พวกเขา` for it/they. Take care not to drop so much that it is unclear who acts. | มันลด memory และมันยังปรับปรุงการทดสอบ | ทั้งลด memory และยังปรับปรุงการทดสอบอีกด้วย |
| `f6` | **Use "ก็" to control rhythm:** `พอ X ก็ Y` · `ถ้า X ก็ Y` · `X แล้วก็ Y`. Link a sequence of actions with `แล้ว`. | ถ่ายรูปบิล ระบบอ่านรายการให้เอง | ถ่ายรูปบิลแล้วระบบจะอ่านรายการให้เอง |
| `f7` | **Change topic with a question, a demonstrative or "แต่"** instead of `อย่างไรก็ตาม` `นอกจากนี้` (this cuts about half of them). After listing 2–3 problems, put a turning point before the fix. | อย่างไรก็ตาม การใช้งานจริงมีข้อจำกัด | แต่พอขึ้น production จริง ก็มีเรื่องให้ปวดหัวอีก |

**"ก็" does not go everywhere (`f6-scope`).** A `…ทีไร` sentence does not need ก็ (`ลองทีไร พังทุกที`). A `ไม่ว่าจะ…เมื่อไหร่` sentence needs `ก็จะ`. A result that is the definition of its cause (cost = price of raw materials) takes no ก็ (`วัตถุดิบขึ้นเมื่อไหร่ ต้นทุนต่อจานขึ้นตามทันที`).

## 2 · Moves AI likes to use (fix on sight)

| Code | Move | Fix |
|---|---|---|
| `t-chueung` | "ซึ่ง" chained several levels deep | At most 1 ซึ่ง per sentence. Use "ที่" when the noun is clear. Or split the sentence. |
| `t-budget` | Frequent formal connectors | Per paragraph: ซึ่ง ≤ 1 · โดย ≤ 1 · ดังนั้น ≤ 1. `ทั้งนี้` does not open a paragraph (allowed near a disclaimer or a call to action). This budget does **not** count the final words `ด้วย` `แล้ว` `เลย` `อยู่`, nor `เพื่อ…เพื่อ` in official letters. If a final word reads oddly, restructure the sentence, do not delete the word. In an explanatory article, order connectors ดังนั้น → นอกจากนี้ (rarely) → แต่. |
| `t-doi` | `โดยที่… โดยการ… โดยมี…` | Use ผ่าน · จาก · ด้วย, or no connector at all. |
| `t-khanathi` | `ในขณะที่` used to mean "while (contrast)" / "but" | `A เชื่อ X แต่ B เชื่อ Y` · `ส่วน B กลับเชื่อ Y` (ในขณะที่ = the same period of time) |
| `t-thuk` | ถูก- in every sentence (literal passive) | ถูก/โดน is for bad things or an unknown doer. Otherwise say who did it. |
| `t-padding` | ทำการ · มีการ · ได้มีการ · มีความ + adjective · ที่มีความ | Use the verb directly: `ซับซ้อน` not `มีความซับซ้อน`. Exception: `เป็นความ + verb` (`เป็นความตั้งใจ`) must be kept. |
| `t-khong` | ของ…ของ…ของ | Join the nouns directly: `การพัฒนาเศรษฐกิจไทย` |
| `t-nueng-nai` | หนึ่งใน…ที่สุด (one of the most) | `…ที่สุดคนหนึ่ง` |
| `t-mai-wa` | ไม่ว่าจะเป็น A, B หรือ C (merely listing items) | `A B หรือ C` · `ทั้ง A B และ C` |
| `t-hedge` | Stacked hedges `อาจจะมีความเป็นไปได้ที่จะ` | A single `อาจ`, exactly where you are truly unsure. |
| `t-pronoun` | เรา…เรา…เรา / ท่าน | Drop after the first sentence. Address the reader as `คุณ`, not `ท่าน` (except in official letters). |
| `t-mun` | `มันเป็นที่ชัดเจนว่า` (it is clear that) | `ชัดเจนว่า` |
| `t-comma` | Commas around a modifier `แฮรารี, นักประวัติศาสตร์, แย้งว่า` | Use spaces. |
| `t-dash` | Long dash — and ; | Use a space, a new paragraph, or ที่/ซึ่ง. |
| `t-particle` | ครับ/ค่ะ in document body text | Allowed only in chat, quoted speech and personal blogs (opening, closing, and when speaking to the reader directly, such as `มาดูกันครับ`). |
| `t-overcut` | Cutting words until it turns curt: `อยากช่วย` `ใช้ template` `ส่งมา` | Thai does not "pay rent" on every word the way English does. `จะ` `ให้` `ก็` `ด้วย` `แล้ว` `ต่างหาก` and the polite words `ขอ` `รบกวน` `นะ` do real work: `อยากจะช่วย` · `ให้ใช้ template` · `รบกวนส่งมาด้วยนะครับ`. The "cut words" rule of other skills applies only to padding words (`t-padding`). |
| `t-reassure` | Vague soothing `ไม่ต้องกังวล` `สบายใจได้` | End on a fact and the next step: `แอดมินจะแจ้งผลภายในพรุ่งนี้ค่ะ` |
| `t-force` | `ระบบบังคับให้…` `ระบบไม่อนุญาตให้…` (the system forces… / does not allow…) | Tell it as a capability or a sequence: `ต้องยืนยันอีเมลก่อน ถึงจะเข้าใช้ได้` (`ถึงจะ` for sequence · `ก็ต่อเมื่อ` for a single condition) |
| `t-samrap` | `สำหรับผมแล้ว ผมคิดว่า` · `สำหรับ…นั้น` opening a sentence | `ผมว่า…` · put the topic first as in `f1` |
| `t-topology` | Telling structure instead of the case `มีเส้นทางเชื่อมระหว่าง A กับ B` | Tell who does what and what happens: `ลูกค้ากดสั่ง ร้านเห็นรายการทันที` |
| `t-considered` | `ถูกพิจารณาว่าเป็น` `ถูกมองว่า` (is considered) | `ถือว่าเป็น` · `คนมองว่า` · or say who is looking. |

**Words and phrases to avoid (`t-block`).** Fix on sight, unless inside `` ` `` or quotation marks (quoted for discussion):

`ในยุคปัจจุบัน` · `ในโลกปัจจุบัน` · `ในโลกที่…` · `เป็นที่ทราบกันดีว่า` · `เป็นที่รู้กันว่า` · `ปฏิเสธไม่ได้ว่า` · `เป็นสิ่งสำคัญที่ต้องตระหนัก` · `มีความสำคัญ` (use `สำคัญ`) · `การที่…นั้น` · `ในเรื่องของ` · `ในส่วนของ` · `อย่างมหาศาล` · `อย่างน่าทึ่ง` · `อย่างไม่น่าเชื่อ` · `ทุกสิ่งที่คุณต้องรู้เกี่ยวกับ` · `โดยสรุปแล้ว` · `กล่าวโดยสรุป` · `นั่นเอง!` · `รีบ…เลย!`

Ad words that are acceptable when paired with a number: `อย่างมาก` · `อย่างมีประสิทธิภาพ` (business documents only) · a single `!` at a hook or call to action on a sales page, not elsewhere.

## 3 · Grammar AI often gets wrong

| Code | Topic | Example |
|---|---|---|
| `g-classifier` | Wrong or missing classifier | server 1 `เครื่อง` · function/parameter 1 `ตัว` · token/record 1 `อัน` · บรรทัด · หน้า · รายการ. If unsure, avoid counting. The official register needs exact classifiers (ถัง · ฉบับ · ราย); informal registers may use `อัน` `ตัว`. |
| `g-cha` | Missing `จะ` in a future or hypothetical sentence | `จะเลือกตัวไหนขึ้นอยู่กับ…` · `วิธีนี้จะคุม rate ได้` |
| `g-function` | Short connector used with the wrong function | `จะ` ≠ `จน` · informal language uses `เวลา` `ตอนที่` instead of `เมื่อ` · `เหมาะกับ` needs กับ |
| `g-verb` | Literally translated verb | burst ≠ `ระเบิด` (use `ยิง`) · drop ≠ `ทิ้ง` (use `ปฏิเสธ`) · match ≠ `ซ้ำ` (use `ตรง`) · cap ≠ `ครอบ` (use `จำกัดไว้ที่`) · throttle ≠ `บีบคอ` (use `ชะลอ` `หน่วง`). A verb that is a physical image in English often needs a different Thai verb. |
| `g-capability` | สามารถ…ได้ (can) | Academic, official and news writing use the full `สามารถ + verb + ได้`. General writing uses `verb + ได้`. |
| `g-time` | Period of time takes ของ | `ในศตวรรษที่ 20` not `ของศตวรรษที่ 20` |
| `g-tirai` | `ทีไร` must close with `ทุกที` or `ไม่เคย…สักที` | `ฝนตกทีไร น้ำท่วมทุกที` · `ทุกครั้ง` is weaker and breaks the idiom · `ทีไร…เสมอ` is borderline, avoid. |
| `g-quant` | A number paired with a feeling verb | `ตัวเลขไม่ตรงกับที่คาด` not `ที่รู้สึก` |
| `g-yamok` | Mai yamok attached to the word `ต่างๆ` `บ่อยๆ` | Put a space before and after: `ต่าง ๆ` `บ่อย ๆ` throughout. Source: spacing rules item ๑.๒.๑๕.๑ "เว้นวรรคเล็กหน้าและหลังเครื่องหมายไปยาลใหญ่ ไม้ยมก …" with example `วันหนึ่ง ๆ เขาทำอะไรบ้าง` · Royal Society of Thailand office https://www.orst.go.th/iwfm_table.asp?a=36 (checked 2026-10-26 · royin.go.th could not be opened from this machine; the same site moved to orst.go.th) |

## 4 · Registers

Choose the register before writing, then keep it for the whole piece (`r-drift`). Change only at a new heading.

| Work | Register | Final particle ครับ/ค่ะ | Speaker/reader |
|---|---|---|---|
| Technical docs · README · manuals · explanatory articles | อธิบาย (explain) | None | `เรา` / `คุณ` |
| Sales pages · landing pages | การตลาด (marketing) | None | `คุณ` only in the body (do not use `เจ้าของร้าน` `ผู้ใช้` in place of คุณ) |
| Personal blog · telling experience · team announcements | ส่วนตัว (personal) | Opening, closing, and when speaking to the reader directly | `ผม` / `ดิฉัน` according to the author (if unknown, use the owner's default in `~/.claude/superuser-style.md` and note it as `ตัดสินใจเอง`) |
| News · release notes · announcements · CHANGELOG | ข่าว (news) | None | No first person · first sentence says who does what to what · the source goes in sentence 2 · close with the version, date or source · `ดังนั้น` only when there is a real cause |
| Thesis · IS · research article · long analysis | วิชาการ (academic) | None | `ผู้วิจัย` or drop the pronoun · `เรา` only for shared experience |
| Official letters · meeting minutes · policy | ราชการ (official) | None | No first person · use standard-form wording (word table below) |
| Company letter to a customer · proposal · BRD FSD SRS · company profile | ธุรกิจ (business) | None | `บริษัทฯ` or the team name, not `เรา` · `คุณ` only in steps telling the reader to do something · key term at first use `ไทย (English: abbreviation)` |
| Customer chat · live selling · review replies · broadcast | แชตร้าน (shop chat) | In every message (ค่ะ or ครับ, one style for the whole shop) | The shop calls itself `ร้าน` or `แอดมิน` once per message · customer is `คุณลูกค้า` or dropped · end on a fact and the next step, no vague soothing (`t-reassure`) |
| Complaint letter · refund request · contract cancellation | ร้องเรียน (complaint) | None | `ข้าพเจ้า` · recipient `ท่าน` or the company name · facts, dates, amounts before the demand · deadline `ภายใน X วัน นับจากวันที่ได้รับหนังสือฉบับนี้` · no threats, no apology |
| CV · job application letter · salary negotiation · LinkedIn | สมัครงาน (job application) | None in a CV · yes in letters and messages to HR | `ผม` / `ดิฉัน` · a CV bullet starts with a verb and ends with a number (`ลดเวลาปิดงบจาก 8 วันเหลือ 5 วัน`) · no `ซึ่งทำให้` |
| On-screen text · buttons · errors · notifications · placeholders | หน้าจอ (screen) | None | `คุณ` or dropped · a button starts with a verb (`บันทึก` `ส่งคำขอ`) · an error = what happened + what to do next, in 1–2 sentences · no stacked `กรุณา` `ท่าน` `ครับ/ค่ะ` · 1 word per action across the whole app, kept in a glossary |

**Person and reader do not switch within a paragraph (`r-deixis`).** Teaching uses `เรา`, advising uses `คุณ`, never mixed in a paragraph. In text that speaks to the reader, `ใคร` `คน` `ผู้ใช้` do not appear in place of the reader: `ขาดทุน แต่ไม่มีใครรู้` → `ขาดทุนโดยไม่รู้ตัว`

**Extra for the official register** (temporary · from one set of examples, waiting for real letters to confirm). A procedure sentence = doer + method + what is done + destination. Call documents by their real names, do not abbreviate like notes (`15/30/45`). Word swaps: เซ็น → `ลงนาม` · ทำ → `ดำเนินการ` · เช็ค → `ตรวจสอบ` · ส่งให้ → `ส่งมาเพื่อ…` · open questions → `ประเด็นที่ยังต้องการคำชี้แจง`. The official correspondence regulation in force is edition 4 of B.E. 2564 (checked 2026-10-22, edition 5 not found).

**Extra for the marketing register.** A single `!` at a hook or call to action · `…` as a coach-style pause is allowed in financial work · a soft close (`ลองได้เลย`) is better than a curt command · do not open a sales page with a definition `X คือ…` · financial work closes with 1 sentence of advice on moderation (`กู้เท่าที่จำเป็นและชำระคืนไหว`) and folds the disclaimer into a sentence in the same voice.

**Word pairs where you pick one side for the whole piece (`r-drift`)**

| Informal | Formal (academic · official) |
|---|---|
| ยังไง | อย่างไร |
| คนไหน · แบบไหน | คนใด · รูปแบบใด |
| เยอะ | มาก · จำนวนมาก |
| ทำไม | เพราะเหตุใด |
| ตอนนี้ | ขณะนี้ · ปัจจุบัน |
| อยากรู้ | ต้องการทราบ |

**Extra for the academic register.** Sentences may be long but must alternate with short ones · `ทว่า` `อย่างไรก็ตาม` `นอกจากนี้` only at real turning points · assert directly, do not hedge if the source did not hedge · open with a question or the frame of the topic, not something broad · close by posing a new question, not by recapping.

## 5 · Loanwords: pick 1 form per word, use it throughout

| Form | Use when | Example |
|---|---|---|
| Translate to Thai | A Thai word people know exists, or the Royal Society of Thailand coined one | เสรีภาพ · ผลิตภาพ · ทุนนิยม |
| Write the sound in Thai | Proper names, new words with no direct Thai word | อัลกอริทึม · บล็อกเชน · ซอฟต์แวร์ |
| Keep English letters | Brand names, abbreviations, terms developers use in English | Google · API · deploy · query |
| Coin a Thai term + brackets at first use | A core concept used repeatedly · abbreviations | ระเบียบในจินตนาการ (imagined order), then Thai only afterwards · ปัญญาประดิษฐ์ (Artificial Intelligence: AI), then Thai or AI, one style for the whole piece. This is the one form for every plugin (`human-writing/spell-out-abbreviations` · `requirements-writing` · `thesis-writing` refer here). |

Mix English only at a single noun or verb (`deploy โค้ด` `query ตาราง`), not `ทำการ deployment ของ code`. Write sounds in Thai following the Royal Society of Thailand's transliteration rules: no tone marks, unless the word's sound collides with a Thai word and causes confusion, such as `โค้ก` (item ๕) (`ซอฟต์แวร์` not `ซ้อฟต์แว่ร์`). Add the silencer mark (karan) on letters that are not pronounced (item ๓.๑). Choose 1 spelling per word and note it. (Source: Office of the Prime Minister announcement, "Rules for transliterating English", announced 26 August B.E. 2532, Royal Gazette volume 106 part 153, 14 September 1989 · read the PDF published by the Royal Society of Thailand https://www.orst.go.th/FILEROOM/CABROYINWEB/DRAWER004/GENERAL/DATA0000/00000753.PDF pages 1-5, checked 2026-10-26 · the consonant table (table 2) has not been compared letter by letter.) Write a foreign person's name in Thai, then English in brackets at first use: `ไมเคิล แซนเดล (Michael Sandel)`. Do not use commas around a modifier.

## 6 · Closing

No recap (`c-recap`). End with what to do next, a newly posed question, or simply stop.

## 7 · Translating English into Thai

Use when the source is English (docs · error messages · papers · articles) and the result is Thai for people to read. Retell the whole paragraph, do not translate sentence by sentence.

1. Reorder by `f1` `f2`: topic first, condition and time first. Turn English passives back into who-did-it (`t-thuk`), except for bad things or an unknown doer.
2. Add nothing the source lacks: no ครับ/ค่ะ, no `อาจจะ` or other hedges the source did not make. Do not drop numbers or conditions.
3. Translate idioms by meaning, not word by word. For an author's metaphor used throughout the piece, coin 1 Thai word and use it every time (section 5, row 4).
4. `it is … that …` `there is` `one of the most` have no Thai form: `ชัดเจนว่า` · `มี…` · `…ที่สุดคนหนึ่ง` (`t-mun` `t-nueng-nai`) · `is considered` is not `ถูกพิจารณาว่า` (`t-considered`).
5. English italics used for emphasis become a final word or word order in Thai (`ต่างหาก` `เลย` `แหละ`), not italics. Foreign person's name `ไมเคิล แซนเดล (Michael Sandel)` at first use.
6. Technical terms stay English per section 5. Verbs that are physical images (burst · cap · throttle · drop) take a different Thai verb each (`g-verb`). Choose classifiers yourself, do not translate `a` `an`.
7. Read the whole paragraph aloud. If you can tell the source was English, restructure it.

## 8 · Discipline for adding rules, and companion files

- **A new rule needs a source:** the owner's edit (before → after) · a source actually opened, with its date · or a real run result. If none, tag it `(ชั่วคราว)` (temporary), like the extra official-register rule above.
- **The user edits an agent's Thai.** Before adding a rule, search this file for whether the rule already exists. If it exists but was not applied, fix the wording or move the rule, and do not add a duplicate. If not, store the before/after pair in [`thai-examples`](thai-examples.md) first (the "after" text must be the user's, not one the agent wrote). Only when it repeats 2 or more times, summarise it into a rule. The examples file keeps at most 10 pairs per register, and a rule that absorbs a pair deletes that pair.
- **Before/after pairs teach better than rules.** Before writing a long Thai paragraph, open [`thai-examples`](thai-examples.md) and look at the pair for the register in use.
- **Automatic checker** `scripts/thai_tells.py` catches `t-block` `t-budget` `t-padding` `f3` (mid-paragraph full stops) `g-yamok` `t-dash` and `ทั้งนี้` opening a paragraph. It only warns, and does not judge whether the text reads smoothly. What the script cannot see (`f1` `f2` `f4`–`f7`, register) you still have to read yourself.
- **Thai letters in exported files** (line breaking · spacing · line-height per medium) live only in [`thai-line-breaking`](thai-line-breaking.md). Other skills link to it.

---

Source: distilled from [chakrit/kien-thai](https://github.com/chakrit/kien-thai) (MIT License · Copyright (c) 2026 Chakrit Wichian · full licence text in [`THIRD-PARTY-NOTICES`](../THIRD-PARTY-NOTICES.md)): the 7-point framework · files `ai-tells` · `grammar` · `register` · `style-rules` · `forbidden-phrases` · `decisions/` (polite words are not an AI tell · Thai does not cut words the English way · do not let the model judge language quality · example pairs before rules), checked 2026-10-22. Academic sources as cited by that repo: Iwasaki & Ingkaphirom · Takahashi 2023 (ก็) · Olsson 2013 (แล้ว) · spacing rules of the Royal Society of Thailand. The 5 extra register rows (business · shop chat · complaint · job application · screen) come from sweeping the templates in the SQT-Marketplace plugins on 2026-10-22.


## reference: thai-line-breaking.md

# Breaking Thai words so lines wrap cleanly

Use whenever you export a Thai document as Word · PDF · HTML · slides with justified paragraphs, or when you see a line with stretched letter spacing (`เ ท ค โ น โ ล ยี`).

## Why it happens

Thai has no spaces between words, so the program must guess where to break. If it cannot guess (a run tagged as English · a font that does not support Thai · a file generated by a script), the whole block of Thai text becomes one long word. The previous line is left with empty space, and justification then stretches the spacing letter by letter to fill the line.

## Fix by file type

| File | Fix |
|---|---|
| **.docx** (made by you or received) | Run `python scripts/thai_linebreak.py <file>.docx` after the file is built. It inserts invisible break points (U+200B) between words · tags runs as Thai · binds numbers to neighbouring words ("4 ประเด็น" does not split across lines) · the script keeps the original in `.workspace/` beside the file; a received file → move that copy to `.workspace/<task>/backup/` · test the script itself with `python -B scripts/thai_linebreak.py --self-test` (pythainlp not needed). |
| **.md before converting with pandoc** | Run the same script on the .md · code inside `` ` `` is not touched. |
| **python-docx / docx-js** | Set the Thai language on the run (`w:lang w:bidi="th-TH"`) and the complex-script font (`w:rFonts w:cs="TH Sarabun New"`) at creation time, then run the script at the end. |
| **HTML** | Chrome · Edge · Firefox break Thai words on their own, no ZWSP needed · set `<html lang="th">` · CSS `word-break: normal; overflow-wrap: anywhere; line-break: auto;` · use `text-align: left` for Thai content · never `word-break: break-all` (breaks mid-word). |
| **PDF** | Fix at the source (.docx or HTML), then convert again. |
| **Slides .pptx** | Thai text boxes left-aligned · long text cannot go through the script, so break lines by hand at phrase boundaries. |

## Paragraph alignment

- General Thai content: **left-aligned** is the safest.
- Academic or official work that needs justification: use "ชิดสองข้าง" (justify, `both`) only **after** running the script.
- Do not use "กระจายแบบไทย" (Thai distribute, `thaiDistribute`) or "กระจาย" (distribute, `distribute`) for body text, because they stretch letters on every line. The script reports paragraphs that use them, and can change them with `--align both` or `--align left`.

## Never break here

- A number and its unit or prefix: `4 ประเด็น` · `ตารางที่ 1` · `พ.ศ. 2569` · `50 %`
- Before `ๆ` `ฯ`, and before vowels or tone marks that cannot start a line.
- Short proper names: `IEEE Transactions`. If it is hard to read after wrapping onto a new line, hold it together with a non-breaking space.

## Line spacing per medium (the central values other skills refer to)

Thai has upper vowels, lower vowels and tone marks that can stack 2 levels, so it needs more line spacing than Latin. Pure Latin can use 1.2–1.4, but for Thai below about 1.4 the upper vowels and tone marks collide or get clipped. The values in the table are the central values the skills in this set use. Change them here, and the skills that refer to them follow.

| Medium | Body text | Headings | Used by |
|---|---|---|---|
| Web page (CSS `line-height` times font size) | 1.6 · long articles 1.75–1.85 | Thai not below 1.4 · large pure-Latin headings can go down to 1.0–1.1 | `ui-craft` part `web-app-design` |
| Mobile app | 1.5–1.75 · the smaller the screen, the more spacing | Not below 1.4 | `ui-craft` part `mobile-app-design` |
| Windows app | 20px at 14px text for on-screen text · long paragraphs 22px | Follow the Fluent scale | `ui-craft` part `windows-app-design` |
| Slides | Not below 1.5 | Not below 1.4 | `slide-deck` |
| Graphics · posts · posters | 1.5–1.7 | Not below 1.4 | `brand-kit` · `graphic-design` |
| Diagram | Not below 1.5 | — | `diagrams` |
| Word .docx (Tahoma font) | 1.3–1.35 as "Multiple" (หลายเท่า) | Follow the template | `document-design` |

**Word does not count the same way as CSS.** "Multiple" in Word multiplies the line height that the font itself defines, and Thai fonts already reserve room for vowels and tone marks. So the number in Word can be lower than on the web without lines colliding. Whenever you change the font, reopen the PDF and look at every page again.

**Web pages must tolerate user adjustment.** WCAG 2.2 criterion 1.4.12 (level AA) requires that when the user sets line spacing to 1.5 times the font size, content must not be cut off or overlap. How to check is in `web-audit`.

## Check

1. Run `--check` to see the number of break points and the paragraphs that are distributed.
2. Convert to PDF and open every page, looking for lines with abnormally wide letter spacing.
3. The word segmenter (pythainlp `newmm`) can break wrongly now and then, for example `ท่า|ทางการ` where it should be `ท่าทาง|การ`. A wrong break point does not change the text, it only may start a new line mid-word. If you find it on a real line, fix that spot by hand.

**Good to know:** the invisible break points are in the actual file. Searching for a word in Word mostly still finds it, but if you copy text into another system and search fails, run the script on the print copy only.
