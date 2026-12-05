# First-look score · design-by-type

The eye gate in `design-gate/no-ai-look` (n/9) only says a piece does not look AI-made. On 2026-11-19 the owner accepted four of five types at 7–8/9 but asked for work that strikes at first look and needs no redesign. This score measures the step above passing: would the piece make someone stop and want it. Give it before sending, next to the eye gate. (The owner asked on 2026-12-05 that skills use this name, not the word they had used before.)

## Five criteria, 0–2 each (total 10)

| # | Criterion | 0 | 1 | 2 | Source |
|---|---|---|---|---|---|
| 1 | **Stops the eye** at thumbnail size (about 300 px wide, 1 second) | nothing stands out, or everything shouts | one element stands out but is ordinary | one striking element you remember after looking away | Awwwards "Design" 40 % |
| 2 | **An idea from this job** | could be any company's | the idea fits but competitors use it too | a twist only this business has (the payslip that is the mark, the route that ends at the key number) | D&AD: original idea, relevant to its context |
| 3 | **A flourish with meaning** (1–2 playful moves: an overlap, a cut-out, a shape that bends, a hidden second reading) | none, everything sits in its box | present but decorative | it carries the idea and makes you smile | Awwwards "Creativity" 20 %; owner wants `ลูกเล่น` |
| 4 | **Depth and light** | flat, no light direction | some shadow or gradient, mixed or timid | 3 layers, one light source, materials you can almost touch, inside `design-gate/design-references` `references/depth-and-light.md` limits | owner's theme `มีมิติ` · `แสงเงา` |
| 5 | **Craft** at 100–200 % zoom | broken Thai marks, soft images, clipped or colliding text | clean but some loose edges, spacing or kerning | every edge, kern, Thai mark and image crisp | D&AD: "brilliantly executed" |

A deliberately flat style (Swiss, flat brand) scores criterion 4 on how well the flatness is controlled, and says so. The 0/1/2 text for that case is in `flat-design.md`.

## Guess-the-job test (logos, icons, a set of marks)

Cover the name and ask the critic what each mark is for, in one guess. Score each mark 1–5: 5 = names the job, 3 = names the field but not the job, 1 = cannot tell. Send a set only at an average of 4 or more, with no mark under 3.

Why: on 2026-12-05 the Quanton sub-project logos went through 3 rounds. The abstract round (Bauhaus shapes, overlapping circles) scored 7/10 above, yet the owner asked for marks that "สื่อกว่านี้" (say more). The next round showed each job's own object (a plug into a data stack, candles in a flask, a shield with a check over a candle, a trade journal) and averaged 4.0 on this test; the owner called it perfect. A high score above with a low guess-the-job score means a pretty mark the owner will send back.

## Send rule

- Send to the owner only when the first-look score is **7 or more with no 0**, the eye gate is 8/9 or more, and, for a set of marks, the guess-the-job average is 4 or more. The 7 line follows Awwwards' Honorable Mention bar of 6.5 out of 10 (awwwards.com/about-evaluation, viewed 2026-11-19).
- Below that: fix the lowest criterion first, render, score again. After 2 fix rounds still below 7, send with the score and say which criterion is short.
- Score from the rendered PNG, never from code or the maker's description. The maker never scores their own work; a fresh `design-critic` does.

## Critics disagree, so compare in one call

On 2026-11-19 three fresh critics scored the same logo direction through two fix rounds: 6 → 7 → 5 on this score and 8 → 7 → 5 on the eye gate. Part of the drop was the critic, not the work: the last one called a top-left light with shadows falling bottom-right "light from several directions", which is one direction. It happened again on 2026-12-05 (7 → 5 for one fix that made only the overlap colour darker). So:
- After a fix, send the old and new PNG to one fresh critic in the same call and ask which is better on each criterion; a single new score alone does not show progress.
- Ask the critic to name the pixel area behind every 0 or 1. A claim you can disprove on the image (like the light direction above) is dropped, and noted in `scripts/evals/beauty/RESULTS.md`.

## Checking the checker with the owner

The owner may score the same 5 criteria. Record both in `scripts/evals/beauty/RESULTS.md`. If the critic and the owner differ by 2 on the same criterion in 2 or more pieces, rewrite that criterion's 0/1/2 text above with the owner's words and note the date.
