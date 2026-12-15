# Lesson 3 · Typography

Most of what makes a piece look "designed" or "made by a template" is type. Get body text right first, then build the bigger sizes from it (Butterick).

## 3.1 Body text — the 4 choices (Butterick, Practical Typography)

| Choice | Latin rule | Thai house rule |
|---|---|---|
| Size | print 10–12 pt · screen 15–25 px | Thai fonts run small at the same size: set 1–2 steps larger than the Latin, match by x-height and consonant body |
| Line spacing | 120–145 % of the size | ≥ 150 % for body (upper vowels and tone marks need room) · display lines may be tighter if marks do not collide |
| Line length | 45–90 characters, 45–75 is the comfortable middle | about 35–55 Thai characters |
| Font | one good text family beats several average ones | pick from `brand-kit` `references/thai-fonts.md`; looped for long body and small sizes, loopless for short modern headlines |

When size goes down, line spacing and line length go down with it (Butterick).

Light text on a dark ground looks bolder and tighter, so "compensate light text on dark surfaces on all three perceptual axes: slightly more line height, a touch more tracking, and one step more weight when the face needs it" (impeccable typeset). Tracking applies to Latin only. For Thai, add line height and weight but never letter-spacing (see 3.4).

## 3.2 Type scale — sizes from one ratio

Pick a base size and one ratio, and take every size from it (Bringhurst's modular scale; musical ratios).

| Ratio | Name | Feel | Use for |
|---|---|---|---|
| 1.2 | minor third | quiet | documents, long text, small screens |
| 1.25 | major third | clear | most posts, slides, landing visuals (default) |
| 1.333 | perfect fourth | strong | display, hero, covers |
| 1.5 – 1.618 | perfect fifth – golden | dramatic | posters, thumbnails with one huge line |

Example, base 32 px, ratio 1.333 → 32 · 43 · 57 · 76 · 101.

- Use 3 sizes on one static piece, 4 at most. More sizes read as noise, not hierarchy.
- Levels differ by size **and** weight; never by colour alone (lesson 1.2).
- Check with the script: `--sizes 32,43,57` reports whether the steps share one ratio within 5 %.

## 3.3 Families and weights

- At most 2 families per piece: one Thai + Latin pair, or one family in 2 weights.
- Pair by contrast of role, not near-twins: a loopless display face with a looped body face works; two similar loopless faces fight.
- Use real weights from the font files; no faux bold or faux italic.
- Weight names differ between families (Kanit Medium is heavier than Sarabun Medium): pair by eye at the real size.

## 3.4 Details that separate careful work from a template

- Curly quotes and real dashes in Latin; one space after a full stop.
- No letter-spacing on Thai body text: it breaks vowel and tone-mark stacking. Track only short Latin caps, slightly open.
- All caps only for short Latin labels, never for Thai or a long line.
- Headline line breaks by meaning: no single word alone on a line by default; break Thai at word boundaries (`superuser` `human-writing/scripts/thai_linebreak.py`), never inside a word. One exception: "an uneven break can carry meaning: a headline that lands on one word for weight, a poster line, a pull quote. Make it deliberate with a hard break or a wrap set on that element, and keep it rare" (impeccable typeset). It must look chosen, not accidental.
- Paragraph rhythm: "use paragraph spacing or first-line indentation as the primary paragraph rhythm; combining both usually double-marks the boundary" (impeccable typeset). Pick one per document.
- Numbers in prices and tables: tabular figures where columns must line up.
- Kerning on display sizes: check pairs like AV, To, Ty and the gap between Thai and Latin words.

## 3.5 Checks
- Body size, line spacing and line length in range for the medium.
- Every size on the piece comes from one ratio; 3 sizes (4 at most).
- ≤ 2 families, real weights, licence checked (OFL or bought).
- Thai marks intact at the smallest real size; no tracking on Thai.
