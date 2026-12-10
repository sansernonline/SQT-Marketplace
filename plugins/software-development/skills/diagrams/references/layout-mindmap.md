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
