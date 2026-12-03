# Lesson 5 · Seeing flaws — 5 dimensions, 20 named flaws

Why a list: in a 2025 study of AI slide critics, giving the model a full taxonomy with a definition for every flaw was the change that helped most (F1 0.48–0.53 → 0.59–0.66, false positives 34.6 % → 9.6 %). Extra saliency maps and colour metrics fed as hints did not help and sometimes caused false alarms. Vision models also miss small offsets and place boxes badly (Agentic-DRS 2026; AesEval 2026). So:

- answer **every** flaw below as `hit` or `clear`, one dimension at a time (a reviewer per dimension works better than one pass over everything);
- name the element in words, not coordinates;
- settle the rows marked **measure** with numbers (source file values or `fundamentals_check.py`), and judge the rows marked **eye** on the real render, `blur.png` and `gray.png`;
- a metric is evidence for a named flaw, not a flaw by itself: do not report "saliency is spread" without the flaw it causes.

## A · Composition and layout

| # | Flaw | Definition | Check |
|---|---|---|---|
| A1 | No focal point | nothing clearly wins; 2+ items fight for first look | eye: blur test, 2-second test |
| A2 | Wrong focal point | what wins is not the 1st item of the content ladder (background, a face, a decoration) | eye: blur test vs ladder |
| A3 | Cluttered | more items than the size can hold; no empty space round the focal point | eye + count items per rank |
| A4 | Misaligned | an element sits off the shared edges, or almost on one (2–6 px off) | **measure** from source; eye only when no source |
| A5 | Uneven spacing | gaps of one role differ, or gaps are not on the spacing unit | **measure** |
| A6 | Weak grouping | related items are not closer to each other than to others; labels float | eye: proximity check |
| A7 | Edge or safe-zone breach | text touches the edge, is cropped, or sits in a platform UI zone | **measure** against the safe-zone guide |
| A8 | Occluded content | text over a face, the product, or other text | eye |

## B · Typography

| # | Flaw | Definition | Check |
|---|---|---|---|
| B1 | Too many sizes or families | > 3 sizes (4 at most) or > 2 families on one piece | **measure**: list sizes from source; `--sizes` ratio check |
| B2 | Weak level contrast | two levels differ by one small step or by colour only | **measure** ratio + eye |
| B3 | Illegible | body under the medium's minimum, text on busy ground, or broken Thai marks | **measure** size; eye at smallest real size |
| B4 | Bad line set | line spacing out of range, lines too long or short, one word alone on a line, a Thai word split | **measure** + eye |
| B5 | Inconsistent styling | the same role styled two ways (weights, caps, colour) | eye across the piece and its siblings |

## C · Colour

| # | Flaw | Definition | Check |
|---|---|---|---|
| C1 | Insufficient contrast | a text or key-mark pair below WCAG AA (4.5:1 body, 3:1 large text and icons) | **measure** `--pair`; worst spot on photos |
| C2 | Accent everywhere | the accent colour covers much more than ~10 %, or marks many items | **measure** colour shares + eye |
| C3 | Hue-only hierarchy | levels or meanings separate in colour but merge in greyscale | eye on `gray.png` |
| C4 | Off-palette | a colour not in the direction's palette or the brand kit | **measure** hex against the kit |

## D · Imagery

| # | Flaw | Definition | Check |
|---|---|---|---|
| D1 | Low quality or artefacts | blur, jagged cut-outs, stretched images, AI artefacts (hands, warped text, melted objects) | eye at 100 % |
| D2 | Style clash | photos, illustrations or icons in different light, stroke or style | eye vs style lock (`brand-kit` `references/style-lock.md`) |

## E · Content and finish

| # | Flaw | Definition | Check |
|---|---|---|---|
| E1 | Wrong or left-over text | typos in prices or dates, placeholder text, wrong language | **measure**: grep source or OCR (see `design-review`) |

## Writing a hit

`A4 hit · price badge sits 4 px right of the headline's left edge · align to the headline edge (x = 72)`

Then pass the hits to `design-review`, which ranks them and keeps 3 fixes. Severity: A2, A7, B3, C1 and E1 block shipping; the rest can ship on a hard deadline and go on the next-round list.
