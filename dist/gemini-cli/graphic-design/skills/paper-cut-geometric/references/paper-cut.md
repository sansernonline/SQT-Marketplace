# Layered paper-cut by hand

Use when the script's hills are not enough and you draw or edit sheets yourself. Values marked "test run" were measured on 2026-12-15 with Playwright 1.63.0 and Chromium 153.0.8010.12.

## Order of the file

```svg
<svg viewBox="0 0 1600 1000">
  <defs> sky gradient · filter #sheet · filter #grain </defs>
  <rect fill="url(#sky)"/>              <!-- sky, no shadow -->
  <circle filter="url(#sheet)"/>        <!-- sun or moon, its own sheet -->
  <g id="layer-1" fill="…" filter="url(#sheet)"> back sheet + its details </g>
  …
  <g id="layer-6" fill="…" filter="url(#sheet)"> front sheet </g>
  <rect filter="url(#grain)" opacity="0.1" style="mix-blend-mode:multiply"/>   <!-- paper grain on top -->
</svg>
```

Name groups `layer-1` (back) to `layer-N` (front) so a later edit finds the right sheet.

## Sheet edge: smooth curve through points

1. Pick 4–6 points across the width, starting a little left of 0 and ending a little right of the width, so the edge never shows a corner at the frame.
2. Join them with Catmull-Rom: for points p0 p1 p2 p3, the curve from p1 to p2 is `C c1 c2 p2` with `c1 = p1 + (p2 - p0) / 6` and `c2 = p2 - (p3 - p1) / 6`. `smooth_path()` in `scripts/svg_art.py` does this.
3. Close the sheet: `L right,bottom L left,bottom Z`, with bottom a little below the frame.
4. Height: back sheet ridge near 40 % of the height, front near 85 %, others spread evenly between (test run). Hill height: back about 10 % of the height, front about 5 %.

A river or a road is a gap between 2 sheets: draw the front sheet's edge with a dip, and let the sheet behind show through.

## Colour ramp

- Blend front to back in RGB, in equal steps. Blending hue (HLS) between far-apart hues went peach → magenta → purple → navy in the test run.
- Keep front and back in 1 colour family; the sky is a step lighter than the back sheet.
- 1 accent only, usually the sun or moon, in a warmer or brighter colour than every sheet.

## Shadow

```svg
<filter id="sheet" x="-5%" y="-20%" width="110%" height="140%">
  <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#2A1530" flood-opacity="0.32"/>
</filter>
```

| Picture width | `dy` | `stdDeviation` | `flood-opacity` |
|---|---|---|---|
| 800 px | 3–4 | 4–5 | 0.25–0.35 |
| 1600 px | 4–8 | 6–10 | 0.25–0.35 |
| 3200 px | 8–14 | 12–18 | 0.25–0.35 |

The 1600 row is what looked right in the test run; the other rows are scaled from it (ยังไม่ได้ตรวจ with a render). `feDropShadow` is the short form of blur + offset + flood + merge in the Filter Effects spec (W3C Filter Effects Module Level 1, ยังไม่ได้ตรวจ against the page in this session). For an older renderer that lacks it, write the long form:

```svg
<filter id="sheet-long">
  <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
  <feOffset dy="6" result="b"/>
  <feFlood flood-color="#2A1530" flood-opacity="0.32"/>
  <feComposite in2="b" operator="in"/>
  <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
```

## Paper grain and cut edge

```svg
<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/>
  <feColorMatrix type="saturate" values="0"/>
</filter>
<rect width="1600" height="1000" filter="url(#grain)" opacity="0.1" style="mix-blend-mode:multiply"/>
```

- Opacity 0.05–0.15. At 0.1 the grain is barely visible at 1200 px wide, which is the goal (test run).
- Cut-edge highlight: copy the top edge of the front 2 sheets as an open `path` with `fill="none" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.5"`.
- Optional per-sheet texture: give each sheet `feTurbulence` with a different `seed`, so the grain does not line up across sheets. Costs render time; skip it for web images.

## Details on sheets

- Cut details from the sheet colour and put them inside that sheet's `<g>`, so they get the same shadow.
- Trees: a soft teardrop crown on a short trunk, all curves (`tree_path()` in the script). Houses, temple roofs, boats: draw with `C` curves at the corners, or `stroke-linejoin="round"`.
- Details on 1–2 middle sheets only. Details on every sheet make the depth hard to read.

## Size and file

- Test-run file: 6 sheets, 8 trees, texture on, 3,665 bytes of SVG. Paths with 1 decimal place are enough.
- Filters cost time to render on phones. For a page with many images, export the hero as WebP from the PNG render and keep the SVG as the source.
