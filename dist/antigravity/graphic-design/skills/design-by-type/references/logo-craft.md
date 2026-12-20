# Logo craft pass: what makes a studio mark look finished

## Contents
- [1. Four checks every mark passes](#1-four-checks-every-mark-passes)
- [2. Red flags: fix before anyone sees it](#2-red-flags-fix-before-anyone-sees-it)
- [3. Type craft a code-built mark can still do](#3-type-craft-a-code-built-mark-can-still-do)
- [4. Gold, luxury and shine](#4-gold-luxury-and-shine)
- [5. Small sizes get their own drawing](#5-small-sizes-get-their-own-drawing)
- [6. Find the idea before drawing](#6-find-the-idea-before-drawing)
- [7. Files that survive](#7-files-that-survive)
- [8. Shape craft for a symbol with no letters](#8-shape-craft-for-a-symbol-with-no-letters)
- [Sources](#sources)

Open this before showing any logo, wordmark or app icon, and again before the final critic. It exists because the Aurio marks of 2026-12-15 passed every principle and critic, and the owner still said "logo aurio ยังไม่สวยเลย". The research that followed (3 searchers, 2026-12-15) found the gap was craft, not ideas: type set straight from a font at the wrong optical size, equal-number spacing, a glossy 3D bead, and a letter broken to make room for an object.

**Check where an instruction comes from.** The design repositories borrowed on 2026-12-15 (anthropics/skills, ui-ux-pro-max-skill, taste-skill, impeccable) are strong on web pages and have no logo method: taste-skill, for one, uses the client's SVG or a supplied mark and never draws one (our reading notes, 2026-12-15). For logo craft, borrow from repositories built for logos, such as `kaankiziltug/logo-design-skill` (9,369 stars and MIT by `gh api repos/kaankiziltug/logo-design-skill`, 2026-12-15).

## 1. Four checks every mark passes

Quoted from `kaankiziltug/logo-design-skill` `skills/logo-design/SKILL.md` (MIT), the part it calls "where AI-drawn marks usually fall short":

1. **Letter test.** "Does every modified letter still read as the intended letter at first glance?" A letter whose bowl became an object (Aurio round 6: the a's bowl as a gold bead) fails it.
2. **Junctions.** "Inspect every place strokes meet: no accidental notches, slivers, lumps or ink traps." Zoom to 800 % on every join the code made.
3. **Peer test.** "Put your mark next to 3–4 exemplary library marks at the same size (…) it should look equally resolved." Use real marks from the client's category and from luxury or studio work, at the same size, on one sheet.
4. **Literalness.** "If a concept is simply the product drawn (a cup for coffee), push it further or drop it."

Add the reflex test from `fatihaydost/brand-identity-skill` `skills/brand-identity/SKILL.md` (MIT): for each font, colour and mark ask "would I propose this for another brand in this sector?" It also warns: "Plain type with a first-letter favicon reads as stock."

## 2. Red flags: fix before anyone sees it

From the same `logo-design-skill` file, shortened where marked with (…) or cut at the end:

- "Generic initials in an unmodified stock font; default-weight geometric sans with nothing ownable."
- "Gradients or shadows used to rescue a weak form."
- "Details smaller than ~1/48 of the mark, hairlines, tight gaps that close at small sizes."
- "Near-miss angles, lumpy curves from too many anchors, inconsistent stroke weights."
- "Live `<text>`, embedded rasters, filters or masks in a "final" file."

## 3. Type craft a code-built mark can still do

A studio redraws or adjusts the letters for one logo instead of typing them. Ohno Type: "type is a raw material just like paint or clay that can be endlessly tweaked, remixed, and improved" ([Ohno, type to logotype](https://ohnotype.co/blog/type-to-logotype)). Pentagram's Liberty mark was "carefully redrawn and refined from the original sign" ([Pentagram](https://www.pentagram.com/work/liberty/story)). An agent working from font outlines can still do four things:

1. **Pick the optical size for the real use.** A variable font with an `opsz` axis has a display cut whose hairlines vanish at header and lockup sizes. Cut an instance near the size the mark is seen at (`fontTools.varLib.instancer`), and a heavier, lower-`opsz` one for 16–48 px.
2. **Space pairs by white area, not by equal numbers.** Run `scripts/optical_spacing.py <font> <word>`; it measures the white between each pair inside the x-height band and returns the extra space per pair that evens it. Wordmarks sit a little tighter than text (`--tight 0.9` is a starting value), and Ohno: "it can often work to tighten the spacing". Then blur the image and look for a pair that still stands out.
3. **Size any accent from the letters.** A dot or bead that replaces a tittle is sized from the stem it sits on (about 1.5 times the stem width as an example value), so it reads as part of the word. At 2.4 times the stem the Aurio bead read as a separate ball.
4. **One signature, used again.** Koto took "the 40-degree angle of the N and incorporated it throughout the wordmark"; Pentagram kept Liberty's full stop "which appeared on the original sign" ([Koto for Norton Museum](https://www.itsnicethat.com/articles/koto-norton-museum-of-art-graphic-design-project-030626)). Give the icon the same signature as the wordmark, not a second idea.

## 4. Gold, luxury and shine

Luxury jewellery marks (Cartier, Tiffany & Co., Bulgari, Van Cleef & Arpels, Chopard, Graff) are mostly crafted serif wordmarks without a symbol, flat, in one colour (research table of 14 brands, 2026-12-15). Tiffany's logo was "redrawn by hand to resemble a hot-metal typeface" and is "foil-stamped rather than printed" on packaging ([Pentagram, Tiffany & Co.](https://www.pentagram.com/work/tiffany-co)). The shine comes from the foil on the box, not from the file.

- Keep the logo file flat: one gold as a solid colour. Show shine only on a mock-up of a real object (foil on a box, an engraved plate, a sign), never as a gradient, highlight or 3D sphere inside the mark. A glossy ball in a flat wordmark reads as clip-art.
- A rebrand in this category keeps what people know ([Lippincott, Chow Tai Fook](https://www.lippincott.com/work/chow-tai-fook/) kept "the distinctive divider line and proportion"). Refine the owner's chosen piece before replacing it.

## 5. Small sizes get their own drawing

Draw the 16–24 px version on its own: fewer parts, the heaviest cut, wider spacing. Koto "redrawn the seal for clarity" for small screens. Dropping a detail at 16 px is allowed when keeping it shrinks the letters to mush. The Aurio "au." icon drops the gold stop at 16 px and keeps it from 32 px up.

## 6. Find the idea before drawing

Borrowed 2026-12-16 from two MIT logo skills: `pranavred/claude-code-logodesign-skill` (`skills/logo-design/references/logo-techniques.md`), `atypica-ai/logo-design-skill` (`skills/logo-design/SKILL.md`). Numbers are example values, not fixed rules. Do the steps in this order, before any shape exists.

1. **Mine the product's world.** List 10 to 15 physical objects, tools, textures and actions from where the product lives (example values). Why: a mark drawn from a shape you made up is generic, and "if you can't list 10, you don't know the domain well enough yet" (pranavred · logo-techniques.md). Fewer than 10 means research first. For Thai products list Thai objects: a payslip, a stamp, the loop of ป. A noun word list is in `thinking-to-finished.md`.
2. **Climb the ladder for each object.** Write the literal form, then an abstract one (one line or one cut), then an unexpected one that carries a second meaning. Why: level 1 is where cliché comes from. This is how to follow test 4 (Literalness) in section 1.

   | Level | Coffee roaster, from the source | Result |
   |---|---|---|
   | Literal | A coffee bean | Recognisable, overused |
   | Abstract | The bean's centre crease as one curved line | Distinctive |
   | Unexpected | The crease becomes a sound wave | Carries a second meaning |

   "The best logos live at level 2-3. Level 1 is where cliches come from." (pranavred · logo-techniques.md)
3. **Check each idea against the sector's cliché list.** If it matches, push it up the ladder or drop it. Why: sector clichés are what every competitor already drew. The first 7 rows are from the source and are Western; the gold row is ours.

   | Sector | Overused, avoid |
   |---|---|
   | Tech and software | Hexagons, circuit boards, nodes and edges, a globe with lines |
   | Finance | Rising bar chart, shield, dollar sign, generic building |
   | Health | Hearts, crosses, leaves, a figure with raised arms |
   | Education | Open book, graduation cap, light bulb, apple |
   | Food | Fork and knife, chef hat, plate, steam swirl |
   | Creative | Pencil, colour wheel, paintbrush, eye |
   | Environment | Leaves, globe, trees, recycling arrows |
   | Gold and jewellery | Gold bars and lumps drawn literally, frames or rings around the mark (Aurio profile `docs/DESIGN.md`, the "ไม่เอา" line, owner 2026-12-14 and 12-15) · coins, crowns, diamonds, sparkles, metallic gradients (ours, from the Aurio rounds of 2026-12-14 to 12-16) |
   | Thai banks and gold traders | A circle holding a symbol (Krungsri in yellow, KBank in green), a rounded square holding a gold symbol (SCB), lotus, rice ear, bird or swan (Bangkok Bank, KBank, Krungthai; Perth Mint and Swarovski abroad), stacked bars or a square cut into 4 triangles (Kitco, Valcambi). The Thai and Hong Kong gold shops read in the round 9 research use red, maroon or orange (Hua Seng Heng, Aurora, Chow Tai Fook, Lukfook; Aurio `_to_delete/2026-12-16-logo-r9/C-gold-brands.md`). From a research agent on 2026-12-16 that read the brands' own or Wikipedia pages as text and could not view the images; Thai gold-shop marks (YLG, MTS Gold, Aurora) were not described there, so this row is incomplete |

   "If a concept matches this list, push it to level 2-3 abstraction or replace it entirely." (pranavred · logo-techniques.md). The Thai row came from text descriptions only; check it against the real marks when you can view them.
4. **Analyse the letters of the name before sketching.** Label each letter: symmetric, ascender, descender, round, angular, open counter. Then look at every adjacent pair for a ligature or a shape hidden in the white between them. Why: the best ownable detail is usually already in the name. "Systematically check: between each pair of adjacent letters, what shape does the counter-space form?" (atypica-ai · SKILL.md, letter combination analysis). Pick the 2 or 3 best finds and carry each into one of the 3 directions. Our rule is to decide, so do not stop to wait for a reply unless the owner asked to pick.
   - The source table is Latin only. For Thai, label looped heads (อ, ย, ด), tall consonants (ป, ฝ, ฟ), and vowel and tone marks above and below. Do not use the source's letter-to-metaphor table (A is a mountain, O is an eye): it makes clip-art.
   - Real examples from the Aurio trial, 2026-12-16: the white space inside the a of "aurio" (a closed counter that can hold one small detail), and the round head of the Thai อ. What the blind votes said (results in the Aurio repo, `docs/design/logo/README.md`, the section on round 8): gold filling the a's teardrop counter read as "a stain" to 2 of 3 voters, and a ball head cut from a display Thai font broke the letter (24 of 60). A round dot in the same counter looked like an eye to the maker (not voted). The plain mark with the wordmark's own dot won both votes. So a detail found this way must keep a shape people already know (a dot, a line), not take the counter's odd outline.
5. **Make a set of 5 or more differ in kind.** Cover at least 3 of these 5 categories: wordmark, symbolic icon, abstract geometric, letterform plus metaphor, negative-space dual read. Why: 5 metaphors drawn in one style is one idea five times. "If all your concepts are symbolic icons, the set lacks structural variety" (pranavred · logo-techniques.md). This sharpens the "3 directions, each a different idea" rule in `logo.md`: different in kind, not only in subject.

## 7. Files that survive

Borrowed 2026-12-16 from `pranavred/claude-code-logodesign-skill` (`skills/logo-design/SKILL.md`, `references/logo-techniques.md`, `references/accessibility-and-pitfalls.md`), `neonwatty/logo-designer-skill` (`skills/logo-designer/SKILL.md`) and `lcspaiva87/claude-svg-animation-skill` (`videoia-styles/references/format.md`). All MIT.

1. **Dark version of a coloured logo.** Lighten the structural colours (edges, rings, connector lines), keep the fills, soften pure white to off-white, and save it as its own file (`-dark.svg`). Why: "Dark navy edges (#1E3A5F) that look great on white disappear on dark backgrounds." (pranavred · SKILL.md). A CSS invert only works for a one-colour mark; on a coloured logo it flips the hues. Hex values in the source are examples. Then look at the file at 16 and 32 px on dark (our step, not from the source).
2. **Cut the favicon from the icon, not from the lockup.** Name the groups `icon`, `wordmark`, `tagline`, make a square file from the `icon` group, and never shrink the horizontal lockup into a square cell. Why: a wordmark at 32 px is mush, and ids let you extract each level. "Never squeeze the full horizontal wordmark into the square favicon cells." (neonwatty · SKILL.md). This is the Favicon row of the logo family in `logo.md`.
3. **Inset anything that touches the edge.** A stroke is centred on its path, so shapes that reach the viewBox edge lose half the stroke. Inset by half the stroke width. "Strokes are centered on the path." (pranavred · accessibility-and-pitfalls.md). Also never put `fill="none"` on a group: children without their own fill vanish.
4. **Allow only a closed list of SVG parts.** For any SVG an agent writes and other people will open or embed, run a check before looking at it. Keep only these elements: `svg` `g` `defs` `symbol` `use` `path` `rect` `circle` `ellipse` `line` `polyline` `polygon` `linearGradient` `radialGradient` `stop` `pattern` `clipPath` `mask` `marker`, `filter` with its `fe...` primitives except `feImage`, and `title`. Any other element fails, among them `script` `style` `foreignObject` `image` `img` `iframe` `object` `embed` `audio` `video` `a` and the animation elements. Also reject event attributes (`on...`), `javascript:`, an `href` that is not `#id`, a `url()` that is not `url(#id)`, comments, `<!DOCTYPE>`, `<![CDATA[` and `<?...?>`. Why: an SVG is code, and these are the doors for script and outside loads; a closed list also stops the ones nobody thought of. "Any other element (including HTML tags like `<p>` or `<div>`, `title`, `desc`, `feImage`) rejects the scene." (lcspaiva87 · format.md, read 2026-12-16). Our own rules differ in two places: a `<title>` stays although the source rejects it (screen readers, `icon-design`), and live `<text>` stays out of a final logo although the source allows it (section 2).
5. **The master file holds plain fills and real holes.** No opacity, blend mode, mask or filter in the master logo, since print, embroidery and one-colour use cannot reproduce them; explore with strokes, deliver outlined fills ("Explore with strokes, deliver fills", allexp1/logo-craft-AI-skill `svg-craft.md`). Item 4 says what an SVG may contain for safety, not what a master should use; the per-layer opacity of an Icon Composer file (`skills/icon-design/references/specs.md`, iOS row) is a platform layer, not the master. Every hole is a real cut-out (`fill-rule="evenodd"` or a subtracted path), never a ground-coloured shape laid on top, which shows on any other ground ("Holes are real", fatihaydost/brand-identity-skill `references/logo.md`); render it on a colour to prove it. Same-colour shapes that touch are merged into one path "so there is no hairline seam" (kaankiziltug/logo-design-skill `svg-construction.md`).

## 8. Shape craft for a symbol with no letters

For `logo.md` route 2. Built from the Aurio round 10 work of 2026-12-16 and the research on that day (sources in `sources.md`, section "Symbol marks"). Numbers are example values.

1. **Name the screen icon it looks like, at 16 px.** A symbol drawn from simple shapes often lands on an interface icon people already read another way, and then it says that instead of the brand. On Aurio round 10 the maker's greyscale sketches and the critic named these: two linked rings read as the link icon, a twisted two-strand chain as `$` or `S`, a disc with one quarter pulled out as a pie chart, four pointed petals as the AI sparkle, a sheet with a folded corner as a file or note, four rounded-square petals as a game d-pad, two offset sheets as copy or layers, a strike through upright strokes as crossing out. Write one line per sketch, "looks like: …", and drop or reshape any sketch where that reading comes first.
2. **One construction rule.** Pick one radius, one angle set or one repeated part and build every part from it. A second rule shows as parts that do not belong together.
3. **Correct by eye after the rule.** A circle drawn the same height as a square looks smaller; let curves and points overshoot the line a little ("This height increase is called 'Overshoot'", Ian Paget, Logo Geek). No source gives a number: judge at the real size.
4. **Draw the 16 px version on purpose.** Thin gaps close and small parts vanish. On Aurio round 10 the critic found the gold core of the 4-petal mark about 2 px wide at 16 px, which is lost; the 16 px drawing got a wider core, and the tally mark 3 strokes instead of 4 (see section 5).
5. **Search look-alike marks before the owner sees it.** The WIPO Global Brand Database searches by "image similarity", and its Vienna Classification Assistant suggests the codes for figurative elements ([WIPO](https://www.wipo.int/reference/en/branddb/)). Airbnb's 2014 mark was found to look like Automation Anywhere's after launch, and a joint statement said Automation Anywhere was "transitioning to a new logo design" (Dezeen, 2014). The search page needs a browser with JavaScript; a fetch returned an empty page on 2026-12-16. If you cannot run it, write "look-alike search: not done" in the report, never "no look-alikes".
6. **Two parts that overlap need a reason to touch.** The overlap is the idea (Mastercard: "The overlapping forms effortlessly express the idea of connection"), not a way to add depth. When two letters or shapes overlap: the front one must read first (a letter behind the front one reverses the reading: a Brand New reader comment said the Victoria's Secret monogram "scans as "SV" rather than "VS""), both share one weight and style (a Brand New reader on Duane Reade: "the big bold D and the thin serif R just look like they don't go together"), and the gap between them is widened at 16 px and in one colour, where a thin gap closes (Aurio round 9: the colour gap was 3 % of the letter height, the one-colour and 16 px gap 6 %).
7. **Plan the thickness budget from one unit before drawing.** For stacked or overlapping parts, pick one unit and write the plate size, the visible edge of each back plate and every gap as multiples of it in the build script, then compute each coordinate from those variables instead of typing near-equal numbers. Why: "Very thick next to very thin reads as imbalance" (kaankiziltug `visual-techniques.md`); "Compute, don't eyeball" (fatihaydost `references/logo.md`); "Sketch this budget on paper first." (pranavred `logo-techniques.md`); Studio Dumbar built its PTT mark on one grid unit ([Eye Magazine](https://www.eyemagazine.com/feature/article/flexible-geometry)). Where the gap itself carries a shape, "design the **negative shape first**" and build the solid parts round it (kaankiziltug `svg-construction.md`).
8. **Separate stacked parts by tone first, then decide on a gap.** A lighter fill on a darker fill reads as one plate resting on another ("Consider basing your icon design around filled, overlapping shapes", [Apple HIG, App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons)); a ground-coloured gap round the front plate can read as a frame. Parts that touch must differ in lightness, not hue alone ("Parts that sit side by side differ in lightness, not hue alone.", fatihaydost): check a greyscale render. One-colour and 16 px versions keep a gap, since tone cannot separate them there. Try the colour version with and without the gap and let critics compare: on Aurio round 10 (2026-12-16) the kept critic preferred no gap and the fresh critic the version with the gap, so the owner's pick stayed.
9. **Show enough of a back plate to read as a plate.** A back plate seen only as a thin band along two sides reads as an L bracket or the copy icon. Widen what shows, or give the back plate a shape of its own, and check that the new shape does not read as a letter (Aurio: rounding one more corner of the gold plate made it read as P or D).
10. **Finish the details a reviewer sees first.** All terminals one kind ("Mixed terminals are the most common tell of an unresolved mark.", allexp1 `geometry-and-optics.md`); near-symmetry or a near-45° angle made exact or clearly different ("Make it exactly symmetric or clearly asymmetric", same file); curve points at the extremes; a rounded corner that eases into the straight side where a plain arc shows a bump, the "bone effect" (kaankiziltug `svg-construction.md`); a small corner radius "often reads more premium than fully pill-shaped forms" (kaankiziltug `visual-techniques.md`). Few shapes and no painted light in the master file and the app-icon artwork: "a minimal number of shapes", and no "specular highlights, drop shadows between layers, beveled edges, blurs, glows" (Apple HIG, App icons); a layered direction with its own shadows follows `layered-depth.md` instead.
11. **Fix one named defect per round.** Each round names the defect it fixes and adds nothing else ("One named defect per mark per round, at most 2 rounds.", fatihaydost); if nudging leaves the score where it was, rebuild from the construction rule rather than edit the numbers again. A polish round keeps the approved idea: "Polish is refinement, never concealed redesign." (pbakaus/impeccable `polish.md`); if the concept is wrong, say so and go back to sketching.

## Sources

Studio and brand quotes were taken on 2026-12-15 by 3 research agents from the pages linked above, which they opened; they were not opened again when this file was written. Repository quotes: `kaankiziltug/logo-design-skill` and `fatihaydost/brand-identity-skill` at the commits in `THIRD-PARTY-NOTICES.md`, read 2026-12-15. Added 2026-12-16: `pranavred/claude-code-logodesign-skill`, `atypica-ai/logo-design-skill`, `neonwatty/logo-designer-skill` and `lcspaiva87/claude-svg-animation-skill` at the commits in `THIRD-PARTY-NOTICES.md` (sections 6 and 7); details in `sources.md`.
