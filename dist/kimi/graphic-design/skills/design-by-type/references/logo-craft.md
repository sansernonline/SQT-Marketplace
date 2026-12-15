# Logo craft pass: what makes a studio mark look finished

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

## Sources

Studio and brand quotes were taken on 2026-12-15 by 3 research agents from the pages linked above, which they opened; they were not opened again when this file was written. Repository quotes: `kaankiziltug/logo-design-skill` and `fatihaydost/brand-identity-skill` at the commits in `THIRD-PARTY-NOTICES.md`, read 2026-12-15.
