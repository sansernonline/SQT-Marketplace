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
