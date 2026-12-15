# Polish pass · design-by-type

Apply this to every direction before the first render goes to a critic, so the owner is struck by it in round 1. On 2026-11-19 this pass raised four approved directions from a first-look score of 5–8 to 7–8 in one round (old vs new compared by one critic: slides better on 5 of 5 criteria, banner and document cover on 4, poster on 3; `scripts/evals/beauty/RESULTS.md`). The owner asked for work that strikes at first look, as finished as a Canva AI result (2026-11-19).

## Add what fits the idea, not everything
- **One decisive move:** "Make the one decisive move completely, then quiet everything around it so the move is legible. If every element got louder, the section got flatter." and "Busy is louder, not bolder." (impeccable bolder, visualize). Pick one of the items below as the lead, do it fully, and keep the other items quieter than it.
- **Depth:** 3 layers (back photo or texture · mid shapes · front content); soft long shadows from one light (top-left); a contact shadow where things touch. When the layers are the idea itself (stacked sheets, paper cut, plates), follow [`layered-depth.md`](layered-depth.md).
- **Overlap:** the hero crosses a panel edge or photo cut; a card or number sits half on the photo, half on the panel; a cut-out photo of a real object (coffee bowl, phone, building) breaks the frame.
- **Light:** a lit side and a dark side on photos and shapes; at most one soft glow, on the key item; light grain or paper texture so surfaces do not look plastic.
- **Shape:** the existing idea made physical (the ribbon is the schedule with lengths in real minutes, rings are appointment slots, the route ends at the key number, the "2" is filled with coffee beans).
- **Copy:** cut repeated lines; secondary text big enough for the medium (poster time labels 26 px or more on A3 at 150 dpi).

## Last pass subtracts
The passes above only add, so a second round gets busy. Finish every round with a take-away pass.
- **Refine, do not add:** "To refine the work, avoid adding more graphics; instead refine what has been created and make it extremely crisp ... If the instinct is to call a new function or draw a new shape, STOP and instead ask: "How can I make what's already here more of a piece of art?"" (anthropics/skills canvas-design). Before adding a shape in this pass, ask that question and fix spacing, size, alignment or contrast of what exists.
- **Remove one accessory:** "Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory." (anthropics/skills frontend-design). Remove the one element that earns least (a badge, a rule, a second glow), render again and compare; keep the removal if the piece reads the same or better.
- **Strip the copy:** "Strip the copy out of your planned section and study the bare structure. Does the skeleton still say what this section is and why it matters, through hierarchy and the system's devices alone?" (impeccable bolder). Hide the text layer and look at the shapes; if the focal point disappears, the hierarchy rested on type size alone, so fix the composition.
- **Quiet needs a point of view:** "Generic quiet looks like gray text on white, one sans at a uniform weight, and a grid of identical cards; restraint still needs a point of view." (impeccable quieter). When cutting for a calm or flat piece, keep one clear focal element and real weight contrast, rather than turning everything grey and even.

## Keep
- One light direction everywhere; shadows agree. No rainbow gradient, sparkles, random confetti, gradient text, AI faces.
- Thai renders, headings line-height 1.4 or more, no mid-phrase breaks, body contrast 4.5:1 or more.
- Licensed photos with credit, in one footer or corner line; no caption or description under an image, because "No caption or description under any image, render or visual. Licence credits go in one footer line." (taste-skill SKILL.md house rule 1). A picture that needs a caption to be understood is the weak part. Work on a copy; never overwrite the approved file.

## Watch after the pass (found 2026-11-19)
- Several identical glass cards in a row read as an AI template; make one lead card larger or put them in their real order.
- Faint first segments (a pale start of a ribbon on pale paper) disappear.
- Text set over a photo needs contrast measured on the real pixels.

## Optical pass for marks (principle 6 in design-principles `references/logo.md`)
A mark drawn or joined in code comes out mathematically right and optically wrong, which is the tidy-but-not-beautiful look the Aurio owner turned down on 2026-12-15. Font glyphs already carry their designer's corrections; every place where code scales, cuts, joins or adds a shape has lost them. Do this pass on those places, at large size, before the first critic:
- **Overshoot:** a round part that touches a guide line next to a flat part goes slightly past it (for example 1–3 % of the height; Wikipedia "Overshoot", Glyphs "Sketching"), or it looks smaller.
- **Mass, not box:** centre the mark by the centroid of its dark pixels, not its bounding box, then nudge it up a touch and compare with a mirrored copy; a circle beside a square needs to be a little larger to look the same size (Logo Geek, Vectorseek).
- **Strokes:** horizontal strokes look heavier than vertical ones of the same width, so a stroke added next to a glyph matches the glyph's own weight in that direction rather than one number for all (Typographica).
- **Curves:** put points at the curve's extremes with flat or upright handles, keep points few, and make joins flow without a visible bump; a circle set against a letter either joins it or keeps a clear gap, never a near-touch (Glyphs).
- **Reverse:** white on a dark field looks bolder; render the reverse on its own and thin it slightly if it looks heavier (Logo Geek; one source, so judge by eye).
- **Small version:** draw the 16–32 px version separately with heavier thin strokes and opened counters (for example the heavier optical size of the same font) rather than shrinking the large mark.
Write in the build script which corrections were made and by how much, so the next round keeps them.

## Catch before the first critic (found 2026-12-05, Quanton sub-project logos)
Each of these cost one critic round. Check them on the PNG before any critic sees it. The first two apply to every type; the rest mostly to marks and icons.
- **Small size, every type:** run `scripts/small_size_sheet.py --type <type>` and look at the sheet at 100 %. If the hero, the key number or the headline is gone at the smallest size, enlarge or simplify it before anything else.
- **Clipped shadow or stroke:** the SVG `viewBox` needs room for the shadow blur and the stroke half-width; leave about 7 % on every side. A cut-off shadow reads as a broken edge.
- **Marks at 16 px and 32 px:** the `logo` preset renders both on white, light grey and near-black (add the brand's dark with `--bg`). Fine parts (a thin cable, candles inside a book) turn into a blob; draw a simpler small version rather than shrink the large one.
- **Stock glyphs:** three radio arcs (reads as RSS), two linked rings (glasses, infinity), two stacked squares (the copy icon), two plain overlapping circles (Mastercard), a shield with a rising line (reads as profit, not risk control). Replace them with the job's own object.
- **Overlap colour:** where two tones cross, mix at most about 30 % of a dark neutral into the hue; 60 % went muddy brown on amber.
- **Flat planes:** split a shape into two tones along a straight line; a darker copy offset by a few pixels renders as stair steps at small sizes.
- **Loose parts:** a small element (a candle, a dot) must touch or sit inside the shape it belongs to; one floating beside a letter reads as stuck on later.
- **Light accents on white:** a light green or amber on white can fall under 2:1; keep the light tone for fills, not for the only edge of the mark.
