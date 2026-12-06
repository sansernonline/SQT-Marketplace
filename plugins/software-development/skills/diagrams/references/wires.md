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
