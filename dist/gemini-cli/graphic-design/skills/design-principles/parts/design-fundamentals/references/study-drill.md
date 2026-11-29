# Study drill — copy to learn, never to ship

Designers have trained by copying masters for centuries (copywork); rebuilding a piece forces you to see the choices the maker made: grid, sizes, gaps, colour shares. Run this drill once per medium or style the team has not made before, before the real job. The rebuild is practice: it is never sent, posted or put in a deliverable, and it stays in `_to_delete/study/`.

## Steps

1. **Pick 1 reference.** Same medium, same size, popular on its site (popularity rules in `design-by-type` `references/blend.md` section 1). Write the link, the date and the number.
2. **Write its spec before touching anything.** Use the sheet below. Measure, do not guess: open the image at 100 %, read pixel positions, sample hex values, run `fundamentals_check.py reference.png` for colour shares and greyscale.
3. **Rebuild it at the same size** (HTML/CSS, SVG or the tool the real job will use), with stand-in text of the same length. Use the spec, not tracing.
4. **Compare side by side** at the same size and in blur. List every place yours differs, as flaw codes from `flaw-taxonomy.md` (e.g. `B2: my 2nd level is too close to 1st; theirs jumps 1.5×`).
5. **Write 3 lessons** to the learning log (`superuser` `references/learning-loop.md` of this plugin): what the reference does that your default would not. One line each, with the number.
6. **Then design the real piece** from the brief. The blend rules still apply: take structure, signature device and mood from 2–3 works, change what makes it ours, and run the originality check in `design-method` step 9.

A filled example on 2 references the owner likes ("plain but beautiful") is in [`study-worked-example.md`](study-worked-example.md); read it before the first drill, and use its recipe as the default when the owner asks for a clean, minimal look.

## Spec sheet

```
Reference: <link> · <date viewed> · <popularity number or "site shows none">
Size: <w×h>
Content ladder: 1st <item> · 2nd <items> · 3rd <items>
Grid: margin <n> · columns <n> · gutter <n> · unit <n>
Type: families <a + b> · sizes <list> · ratio ≈ <r> · line spacing <%> · alignment <left/centre>
Colour: dominant <hex> <share %> · secondary <hex> <share %> · accent <hex> <share %> · harmony <type>
Grouping: <which Gestalt laws carry the groups>
Focal device: <size · isolation · direction · contrast>
What I would not have done: <1–3 lines>
```

## Done when
- The spec sheet is filled with measured numbers.
- The diff list uses flaw codes and has at least 3 entries, or says why there are fewer.
- 3 lessons are in the learning log; the rebuild is in `_to_delete/study/` and nowhere else.
