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
| Every card is an icon tile, a name and a description, so the figure reads as a template (no-ai-look eye check item 3, Quanton E3 2026-12-06) | Keep icons for the system's own parts. Cards for outside things (providers · broker · cloud backup) are text only: group label, bold name, 1–2 lines of description |
| A box has a border and a soft shadow at the same time (Quanton E3 eye check, 2026-12-06) | Pick one depth cue per box. Outside cards get the soft shadow and no border; the one focal box gets the border. Its glow belongs only to the approved dot-grid look in [focal-point-and-layout.md](focal-point-and-layout.md); on a plain white sheet it reads as an AI tell |
| The legend shows colours the figure does not use, or meanings that do not match (Quanton E3, 2026-12-06) | List only colours that appear. When colour says which sub-project a part belongs to (the same colour as its numbered badge), drop the legend and say it in one footnote line |
| A Thai label breaks mid-phrase, or a line ends with `·` (Quanton E3, 2026-12-06) | Put `<br>` at a phrase boundary yourself and never end a line with `·`: write `ราคาเข้า<br>คำสั่งเทรดออก`, not `ราคา ·<br>คำสั่งเทรด`. Wrap codes and paths in `white-space:nowrap`, so `(NFR-BAK-030)` never splits into `NFR-` and `BAK-030` |
| An arrow stops in empty space beside the box it means, or its head pokes into a borderless card (Quanton E3, 2026-12-06) | The line ends at the unit, not at the card around it. Give a target inside a group frame its own card inside the frame (white, soft shadow; the frame itself stays unshadowed). On a borderless side card, move the side padding from the card to its rows, so a row is as wide as its card and the arrowhead stops at the card edge |
| A line from a shared outside card ends at a group and the reader guesses the wrong user (news for INTEL read as going to LAB, then to DESK; Quanton E3, 2026-12-06) | Pointing at the group header or the gap between rows did not fix it. Split the outside cards by who uses them (`ภายนอก · ของ LAB`, `ภายนอก · ของ INTEL`), stack the users as wide cards with the icon on the left so each is reachable from the side, and line each outside card up with the card it feeds, so every line runs straight into its own card |
| A group label repeats the name of the only box inside it (`terminal MetaTrader 5` over `terminal MT5`; Quanton E3, 2026-12-06) | Name the group for its role (`ต่อกับโบรกเกอร์`), or drop the label |
| The footnote is one dense paragraph across the sheet (Quanton E3, 2026-12-06) | One note per line, in two columns, and cut what the figure already shows |
| A Thai box name wraps to a second line | The column is too narrow. Widen that column. Do not shrink the font |
| Icons used as image files, and the lines go wrong everywhere | The script calculates before the images finish loading. Call `draw()` in `window.onload`, not when the script is read (`figure-cloud.html` already does this) |
| Elbow lines in `figure-flow.html` cross each other | Several lines use the same gap. Set `mx` so a line whose end is higher gets a smaller value, then render again |
| Arrows disappear under the system box | The `.wires` layer has no `z-index`. The flow skeleton sets it already. If you copy to another skeleton, set it there too |
| The figure comes out in the example figure's colour | You forgot to edit `--accent`. Find the project's main colour by `diagram-figures.md` section 5 before rendering |
| A line cuts diagonally across the whole figure | The line starts from a box inside the boundary box. Start it from the edge of the boundary box instead |
