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

**Tell the critic where real work lands.** Most real pieces score in the middle of any scale; the top is for studio-level work ("a 4 means genuinely excellent, and most real interfaces land between 20 and 32 out of 40", pbakaus/impeccable `critique.md`). Give every critic of one piece the same anchor: on Aurio round 10 (2026-12-16) the critic told this scored the same icons up to 3 points lower per criterion than the critic who was not (two different critics, so part of the gap is the critic; scores in the Aurio repo, `docs/design/logo/README.md`, round 10 section).

## Guess-the-job test (every type)

Cover the name and any text that gives the answer away, show the piece at the size people really see it (`scripts/small_size_sheet.py --type <type>`), and ask the critic one question per piece, in one guess:

| Type | Ask | 5 = | 3 = |
|---|---|---|---|
| Logo · icon · sub-brand mark | What does this product or action do? | names the job | names the field only |
| Poster · flyer · event visual | What is the event, and roughly when or where? | event and when | event type only |
| Banner · social post · ad | What is offered, and what should I do? | offer and action | product type only |
| YouTube thumbnail | What is the video about? | the topic | the channel's field only |
| Document cover · slide | What is this document or slide for, and who reads it? | purpose and reader | subject only |
| Menu · price tag | What kind of place, and what is the price level? | place and price level | place only |

Score each piece 1–5 (1 = cannot tell). Send only at an average of 4 or more, with no piece under 3. A single piece needs 4 or more.

Why: on 2026-12-05 the Quanton sub-project logos went through 3 rounds. The abstract round (Bauhaus shapes, overlapping circles) scored 7/10 above, yet the owner asked for marks that "สื่อกว่านี้" (say more). The next round showed each job's own object (a plug into a data stack, candles in a flask, a shield with a check over a candle, a trade journal) and averaged 4.0 on this test; the owner called it perfect. A high score above with a low guess-the-job score means a pretty mark the owner will send back. The opposite also happens: on 2026-12-15 a stack of gold bars scored 4/5 here for the Aurio icon and the owner turned it down as ugly, because a drawn object looks like clip-art. Reach the score through a reduced form (`meaning-first.md` section 0), never through an illustrated object.

**A symbol with no letters (`logo.md` route 2).** Report the guess score; under the send rule it does not hold the symbol back, since "A logo is rarely a description of a business" (Paul Rand, 1991) and its meaning comes with use. Ask the critic a second question instead: told the meaning in one line, does the shape click at once (yes or no)? A no means the shape carries no hook for the idea; redraw it. On Aurio round 10 (2026-12-16) all 3 symbols scored 1–3 here, as the owner's profile asked for abstract marks.

**Describe-it checks (every mark).** Ask the critic to describe the mark in five words ("describe the mark in five words. If you need ten, it has two ideas.", allexp1/logo-craft-AI-skill `critique.md`), to say what stayed after a two-second look, and which candidate will look dated in five years ("which of these will look like 2026 in 2031?", same repo `trends-2026.md`). Ten words means the idea lives in the explanation, not the shape.

## Hold it next to professional work (every type)

A score on its own drifts high, because the critic compares the piece with nothing. Put it beside the bar instead:

1. Take 2 pieces of the same type from this round's reference board that a professional studio made and that carry a popularity or award signal (Awwwards · D&AD · Behance featured · a top-liked Dribbble shot · a known brand). Use the screenshots already on the board; they stay in `_to_delete/` and never go into the work. Take them from the top of the type, not the client's industry average: industry pieces show fit, not beauty, and beating a dated competitor says little (Aurio 2026-12-15: 2 blind critics ranked our icon drafts 1st to 3rd above 4 real Thai gold-shop app icons, and the owner called every draft ugly). The half-from-the-industry rule in `SKILL.md` step 4 is for the reference board that the directions are built from; this bar and the taste board below come from the top of the type.
2. Run `scripts/small_size_sheet.py --type <type> <ours.png> <pro1.png> <pro2.png>` so all three sit at the same sizes on the same backgrounds.
3. The critic, without being told which one is ours until after, answers per first-look criterion: would ours sit in this set without standing out as weaker? Yes or no, and for each no, the pixel area and what the pro pieces do there.
4. Two or more no answers → fix those criteria before sending. Note the pro pieces with links on the board, so the owner sees the bar too.

Sources (viewed 2026-12-05): Awwwards scores against its jury bar (awwwards.com/about-evaluation) · D&AD judges against the best work of the year. Comparing a piece with the bar, not with itself, is the same reason this file keeps one critic and shows old and new side by side.

## Send rule

- For a logo, monogram or app icon the critic first marks principles 1, 2, 4, 5, 6 and 7 in design-principles `references/logo.md` pass or fail with what was seen in the PNG, and the maker reports principles 3 and 8 from the sketches and the board, since a still image cannot show them. A fail is fixed before any score counts, because the principles come from professional designers and platform guides while the score is one reviewer's liking (researched 2026-12-15, after critics' liking missed the owner's eye twice).
- Send to the owner only when the first-look score is **7 or more with no 0**, the eye gate is 8/9 or more, the guess-the-job score is 4 or more (for a set: average 4 or more and no piece under 3), and the professional side-by-side has at most 1 no. The guess-the-job score is reported and does not hold the piece back when the profile's `ต้องการ` asks for abstract marks, or the owner has already picked the piece (same wording in `meaning-first.md` section 0), since the owner's eye beats the critics' guess (Aurio 2026-12-15). A route 2 symbol takes the same exception and must pass the meaning-click question in the guess-the-job section instead. The 7 line follows Awwwards' Honorable Mention bar of 6.5 out of 10 (awwwards.com/about-evaluation, viewed 2026-11-19).
- Below that: fix the lowest criterion first, render, score again. After 2 fix rounds still below 7, send with the score and say which criterion is short.
- Score from the rendered PNG, never from code or the maker's description. The maker never scores their own work; a fresh `design-critic` does.

## Critics disagree, so compare in one call

On 2026-11-19 three fresh critics scored the same logo direction through two fix rounds: 6 → 7 → 5 on this score and 8 → 7 → 5 on the eye gate. Part of the drop was the critic, not the work: the last one called a top-left light with shadows falling bottom-right "light from several directions", which is one direction. It happened again on 2026-12-05 (7 → 5 for one fix that made only the overlap colour darker). So:
- **Keep one critic for the fix rounds of one piece.** Continue the critic that gave the first score (`SendMessage` to the same agent) instead of calling a new one each round, and send it the old and new PNG side by side: it scores both and says which is better on each criterion. A change in score then comes from the work, not from a different critic (design-references item 5 found the same: a new critic each round gave opposite advice). A single new score alone does not show progress.
- **One fresh critic before sending.** When the kept critic passes the piece, one critic that has not seen it scores the final PNG once, because the kept critic grows used to the piece. If the two differ by 2 or more on a criterion, show both scores to the owner rather than pick one.
- **A fresh critic sees the PNG only:** no earlier scores, no maker's notes, no other critic's report ("separate sub-agents that never see each other's output", pbakaus/impeccable `critique.md`). Give each defect an ID (D1, D2 …); the kept critic marks every ID fixed, partly fixed, still open or unchecked in the next round and never rewrites the first scores.
- For every criterion below the top, the critic names the one fix that would earn the next point ("For every heuristic below 4, name the findings whose fixes earn its next point", same file).
- Ask the critic to name the pixel area behind every 0 or 1. A claim you can disprove on the image (like the light direction above) is dropped, and noted in `scripts/evals/beauty/RESULTS.md`.

## Checking the checker with the owner

The owner may score the same 5 criteria. Record both in `scripts/evals/beauty/RESULTS.md`. If the critic and the owner differ by 2 on the same criterion in 2 or more pieces, rewrite that criterion's 0/1/2 text above with the owner's words and note the date.

## When the owner turns down what the critics passed

Every check in this file is an AI opinion, and the critics agree with each other more than with the owner. On 2026-12-15 two Aurio icon rounds scored 6–8 out of 10, 3 voters then picked one of them 3–0, and the owner turned both rounds down ("ไม่สวยซักอันเลย"). A pass here means the piece is tidy and fits the brief, not that this owner finds it beautiful. So when the owner turns down a piece the critics passed:

- Log it as a critic miss in `scripts/evals/beauty/RESULTS.md` (critics' scores, the owner's words, the date) and in the profile's `บันทึกการเลือก`.
- Start the next round from the owner's eye, not from another round of drafts. Send a numbered taste board of real pieces of the type from top brands, enough to span several styles (for example 6–9), beside a few quick drafts built on the pattern those pieces share (for example 3), and build on from the numbers the owner points at, because a pick among real work shows this owner's taste in one reply, while each rejected round of drafts costs a full build. The quick drafts are labelled drafts: they skip the 5-line recipe of step 7 and the send rule above, since they only test a pattern. Record the picks in the profile's `ต้องการ` so later rounds start from them.
- For app icons, Apple's public search API returns each brand's store icon: `https://itunes.apple.com/search?term=<brand>&entity=software&country=<cc>`, field `artworkUrl512` (ตรวจจริง 2026-12-15 with `curl`: it returned the icons of Tiffany & Co., Chanel, Louis Vuitton and Chow Tai Fook). The images are for viewing only: they stay in `_to_delete/` and never go into the work (`icon-design`, examples the user likes).
- Until the owner has picked from such a board, every report on that project says the critics passed rounds the owner turned down, so a score is no promise.
