# Logo · wordmark · brand mark

The full brand set (colours, type, usage rules) lives in `brand-kit`; icon sets with licences in `icon-design` `references/asset-sets.md`. This file is the logo route. Tested 2026-11-19 on a fictional Thai SME payroll SaaS (3 presentation sheets, 1600x900); the test images are kept in `scripts/evals/beauty/baseline/2026-11-19/`.

## The route: build the mark from real letterforms, not hand-drawn paths

The owner rejected agent-drawn SVG icons (2026-10-26) and called past logos "AI-looking" (2026-11-18). What worked on 2026-11-19:

1. Pick a licensed font (OFL from google/fonts) whose personality fits the brand.
2. Pull the glyph outlines with `fontTools` and build the mark from them plus simple geometry (circles, bars): a Thai ป whose right stem grows a P bowl, a P made of payslip lines, a `j` whose dot becomes a coin.
3. Keep the build script next to the mark so the mark can be rebuilt and edited exactly.
4. Show it on a presentation sheet with a real use (a notification, a payslip, a leave-balance card), not in an empty rounded frame.

Code-drawn marks come out tidy rather than beautiful: the Aurio icon drafts of 2026-12-15 were built in code from a typeface glyph plus beads, rims and rings, passed every critic, and the owner still found them ugly. Every part added in code is a place where a designer's hand polish is missing, so keep a code-drawn mark to few parts and let the typeface carry the beauty (for example one glyph plus one added part). When the session has an image tool (`image-generation` route 1), sketch candidates with it first and rebuild the pick from font glyphs. Say in the report which way the mark was drawn.

## Route 2: a symbol with no letters

Take this route when the owner asks for a shape instead of letters ("อยากได้ design เป็น รูปทรง แทนตัวอักษรได้ไหม", Aurio 2026-12-16), or when letter marks were turned down in two rounds. Read "รูปทรง" or "symbol" at its full meaning: no letter at all, not a letter bent into an object. On Aurio round 9 the "shape" direction kept an a resting on a gold curve cut from the u, and the owner's next message asked for shapes instead of letters.

1. **The name is the default; a symbol needs a reason.** Sagi Haviv: "there has to be a good reason for a symbol", and without one "the focus should be on the name". Mastercard used its circles from 1968 and dropped the name only in 2019, after "81 percent of consumers spontaneously recognized" the symbol (Pentagram). So pair the symbol with the wordmark on every lockup. An app icon is the exception, since the store and the home screen print the name under it.
2. **One idea, and meaning comes with use.** Paul Rand: "A logo is rarely a description of a business"; Michael Bierut: logos are "empty vessels into which meaning is poured". Draw from one object or action of the product's world (`meaning-first.md`, [`logo-craft.md`](logo-craft.md) section 6), but do not judge the symbol by whether a stranger guesses the trade (`first-look-score.md`, guess-the-job for symbols). Count meanings, not files: one mark carries at most about 3 roles, and a brief with 5 or more ideas becomes a main mark plus sub-marks (example values) (amos-neon-nidus/fusion-logo-design-skill `concept-capacity.md`).
3. **Black and white first.** Sketch every candidate in black and one grey on white, at 120 px and at 16 px, before any colour: "Working in black and white before adding colour can help to create a more distinctive mark" (David Airey). The Aurio round 10 work did this: 6 greyscale sheets of about 50 tiles (many of them variants), then colour for 3.
4. **Build from one geometric rule, then correct by eye.** One radius, one angle set or one repeated part: on the Twitter bird, "it's constructed by that single shape" (Grasser, one of its designers, quoted by Digiday). Then fix by eye: "use grids only as a guide, and not a rule. Correct by eye" (Ian Paget, Logo Geek). Details in [`logo-craft.md`](logo-craft.md) section 8.
5. **Overlap only when the relation is the idea.** Mastercard: "The overlapping forms effortlessly express the idea of connection." Use 2 parts with a reason to touch, not overlap for depth.
6. **Negative space is a bonus.** The main shape must read first and at 16 px; the hidden read is "a hidden bonus" (Lindon Leader on the FedEx arrow), and "the first reading must work before the hidden reading is discovered" (allexp1/logo-craft-AI-skill `perception.md`).
7. **Check what it already looks like.** Name the common screen icon each sketch resembles at 16 px and drop the ones a glance reads as that icon; then search look-alike marks before the owner sees it ([`logo-craft.md`](logo-craft.md) section 8).
8. **Show it in use, not alone.** Tom Geismar: "it's never love at first sight"; he asks clients to "imagine what it might be like in actual use". Put the symbol on the phone home screen and beside the wordmark on the board. The owner's words still decide.
9. **Plain is not the same as finished.** Once the usual AI tells are gone, the cure becomes the tell: a library glyph (Lucide, SF Symbols) blown up on a dark square, or a bare circle and line, reads as generated (RianStudio/app_logo_design_skill `tells.md`). Stripping tells without an idea is not enough; the shape needs the one idea of item 2. Craft for the shape: [`logo-craft.md`](logo-craft.md) section 8.

Quotes in this section were gathered on 2026-12-16 by a research agent from the pages listed in `sources.md` (section "Symbol marks"), which it opened; they were not opened again for this file.

## Where to look

| Source | What it gives | Popularity shown |
|---|---|---|
| Dribbble search `<industry> logo` sorted by Popular | marks with construction grids | likes · views on the shot page (e.g. PayMe by Netguru: 906 likes · 138,280 views; Unipay by Outcrowd: 301 likes · 73,889 views, both 2026-11-19) |
| Agency case studies (Ragged Edge for Wise, Figma blog for Gusto) | why a real brand mark looks the way it does | none; the brand's size is the signal |
| Local competitors' sites (Thai SaaS: FlowAccount, PEAK) | the category average to step away from | reviews or customer counts on their own pages |
| Logopond · LogoLounge | marks built from local scripts | rarely shown |
| Behance | case studies | blocked to scripts 2026-11-19 |

## Beauty rules

Judge every mark first against the 8 researched principles in design-principles [`references/logo.md`](../../../principles/design-principles/references/logo.md) (one idea · simple and distinctive · no need to show the trade · one colour first · smallest size · refined by eye · quiet · real use and defensible options). The rules below are how this route meets them; where a rule from a past round disagrees with a principle, the principle wins and the rule gets fixed, unless the design profile's `ต้องการ` records the owner's own wish, which wins; note such a case under **ตัดสินใจเอง**.

1. Recognisable at 16 px and in one colour. Source: uipro `logo-style-guide.md` scalability checklist.
2. Start as a combination mark (mark + word); the mark alone comes later. Source: uipro `logo-style-guide.md`.
3. 1–2 colours; depth only from shades of the same hue. Source: uipro `data/logo/styles.csv` rows Minimalist and Negative Space.
4. Place and trim the font letterforms of rule 5 on a grid or circles, not freehand (PayMe shows its construction circles); the grid places and cuts, it does not draw new paths.
5. Build from a licensed font's letterforms instead of drawing paths (owner rule). A route 2 symbol has no letters: build it from one geometric rule instead (route 2 item 4), and keep its build script beside it.
6. The mark carries meaning from the product's world (Thai letter, payslip line, coin) that a competitor could not reuse. Source: `design-gate/no-ai-look` eye gate item 1.
7. Step away from the category average: Thai accounting SaaS uses a light-blue circle with thin caps, or a purple-blue gradient.
8. Shift the brand hue until the eye can tell it from every reference (`design-gate/design-references` step 6).
9. The Thai lockup uses a Thai face whose personality matches the mark (a looped-head mark pairs with a looped Thai face).
10. Large wordmarks can be tracked tighter than text, but check descenders and dots (y, j) for collisions.
11. Make two versions of the mark: a **rich** one with light, shadow and dimensional shape for the hero use (app icon, sheet, signage), and a **flat** one-colour version for 16–32 px and print. For gold, luxury or premium brands the richness comes from material on a mock-up (foil on a box, an engraved plate), and the mark and wordmark files stay flat: a glossy bead or metallic gradient inside the file read as clip-art on Aurio (owner 2026-12-15 "logo aurio ยังไม่สวยเลย"; [`logo-craft.md`](logo-craft.md) section 4). The owner rejected a flat mark as stiff on 2026-11-19 ("ขอปรับให้มีลูกเล่นมากกว่านี้หน่อย แสงเงา รูปร่าง"). Depth follows `design-gate/design-references` `references/depth-and-light.md`: one light source, at most 3 layers. Since 2026-11-27 every direction also gets a full-colour **flat design** version, shown beside the rich one, and the owner picks the style ("อยากให้มีการใช้ style flat design ด้วย"). Its rules are in [`flat-design.md`](flat-design.md). The rich version is added on top of a flat one-colour mark that already works (principle 4 in design-principles `references/logo.md`), and on an app icon it bakes in no shadow, bevel, glow or metallic sheen, since the platform adds its own light and shadow (principle 7; `icon-design` step 5). The rich version lives on hero sheets, signs and print.
12. Avoid the generic AI marks: letter in a rounded square, gradient blob, swoosh, circuit, infinity (`design-gate/no-ai-look` section 2, Logos).
13. A one-letter or short mark that looks plain may live inside a **geometric frame** (cube, octagon, circle, offset lines), but only when the frame is an object from the product's world and the letter is built into it with the same stroke unit; a shape that only holds the letter is rule 12 again. The owner liked this route on 2026-12-14. Frame kinds, construction and the small-size test: [`geometric-frame.md`](geometric-frame.md).
14. An app icon is one flat field with one mark on it. The tile is already a frame, so a box, rim or ring drawn inside it is a frame in a frame and reads as a template (a rule 13 frame stays allowed, because there the frame is the product's object and part of the mark, not a border). Premium brands keep it to a brand colour or white plus the monogram (store icons fetched 2026-12-15 through the API in `first-look-score.md`, for example Chanel CC on black, Louis Vuitton LV on white). The mark is a monogram, a letter mark or a route 2 symbol, not a word: `icon-design` step 5 keeps text out of app icons, so the wordmark stays on the lockups and the icon carries the monogram or the symbol. Depth from rule 11 lives inside the mark, as flat tone planes, a cut letter or the stacked plates of `layered-depth.md` that form the mark itself, with no baked sheen or shadow (principle 7), never in a frame or rim around it. Treat the frame as the cause of the Aurio rejections of 2026-12-15 as a hypothesis: every draft had an inner box or ring and the owner turned all of them down, but the blind critics still ranked a ringed draft first, and only the owner's pick from a taste board can confirm it.

## Logo family (responsive levels)

A logo is a small system, not one file. Build the levels below from the same parts, and simplify the drawing at each step down rather than only shrinking it: thin lines thicken, small details drop, inner counters open.

| Level | What it is | Typical place |
|---|---|---|
| Full | mark + name + tagline | cover, signage, first slide |
| Primary | mark + name, horizontal | web header, letterhead, email |
| Stacked | mark above name | square posts, packaging, profile cards |
| Mark | the symbol alone, simplified | app icon, avatar, stamp |
| Favicon | the mark redrawn for 16–32 px | browser tab, notification |

Build only the levels the profile's ที่ใช้งานหลัก needs, and say which were skipped. Each level gets its clear space (a small mark needs more room, since it lives on silhouette) and a minimum size. Show the family on one sheet in the presentation pack (`presentation.md` section 3).

Sources (viewed 2026-12-05): a responsive system usually has Full · Primary · Compact · Icon levels (Relevant Audience, "What Is a Responsive Logo?") · each smaller version reduces detail to stay legible (Viget, "Responsive Logos, Part 1") · a symbol-only mark may need more clear space than the full lockup (Cursa, "Logo Families and Responsive Identity Rules").

## Stiff or AI-looking in the first drafts (2026-11-19) and the fix

- A loop on the P's foot read as a key or a music note → used the real Thai ป glyph instead.
- A thin join between bowl and stem → the bowl overlaps into the stem.
- A light streak across the sheet → removed.
- A blue gradient panel read as generic fintech → flat colour.
- App-icon tiles with one letter in a rounded frame → replaced by a real-use card crossing the panel edge.
- A half-empty panel, a cream ring (a colour the owner dislikes) → cropped, removed.

## Check before sending
- [ ] Each of the 8 principles in design-principles `references/logo.md` marked pass or fail with what was seen, and none fails
- [ ] Optical pass in `polish.md` done on every code-drawn or code-joined part
- [ ] Mark built from a licensed font or simple geometry, with its build script
- [ ] 16 px and 32 px tests on light, brand colour and dark
- [ ] One-colour flat version works first; the rich version (light, shadow, shape), when the profile asks for depth, sits on hero sheets and signs, not baked into the app icon
- [ ] Flat design version per `flat-design.md` (3–4 solid tones, crisp planes, same silhouette) on the board beside the rich one
- [ ] Thai and Latin lockups
- [ ] Logo family levels the profile needs (Primary · Stacked · Mark · Favicon), each simplified for its size, with clear space and minimum size
- [ ] Mark means something from the product's world
- [ ] A route 2 symbol also passes: black silhouette only, blurred to 8 px, and drawn from memory after one look (the outline must come back right, since people keep the outline, not the details: 1 of 85 UCLA students drew the Apple logo correctly, UCLA Health); the common screen icon it resembles is named, and the look-alike search in `logo-craft.md` section 8 is done or marked not done
- [ ] A framed mark passes the remove-the-frame and remove-the-letter test and the 64 · 32 · 16 px test in `geometric-frame.md` section 6
- [ ] Sheet shows a real use, not an empty frame
- [ ] The craft pass in [`logo-craft.md`](logo-craft.md) done: letter test, junctions, peer test, reflex test, no red flag, optical size picked, pairs spaced with `scripts/optical_spacing.py`
