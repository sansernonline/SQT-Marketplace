# Principle · writing code
> Code must be easy to read, change and trust, so that someone who comes later understands it without asking the author.

Principles already owned by a skill are not repeated here: data shape first `code-craft` · replace before delete `code-craft` · safe to re-run `code-craft` · secure by default `security-gate` · write only what is needed `code-craft` · easy to read `code-craft` · light on RAM and CPU `code-craft`. This file adds only what those skills do not cover.

## What good work looks like
1. **One change, one goal, and keep restructuring separate from adding behavior** — Small batches are reviewed faster and more carefully, have fewer bugs and are easier to roll back · Check by eye: the change can be summarized in one sentence, and the diff does not mix moves or renames with logic fixes (S1, S2, S3)
2. **Every change is read by someone else before it reaches the main line, and is judged on whether it improves the code, not on perfection** — Review both catches defects and spreads knowledge, and one person writing and pushing to production alone is a risk · Check by eye: every merge in the history has a reviewer who is not the author (S4, S5, S6)
3. **Let tools enforce style; do not argue it in review** — A stated style guide gives a conclusion, and anything it does not state is personal preference; an automatic formatter removes the argument · Check by eye: no review comments about whitespace, indentation or import order, because the machine handles them (S4, S7, S8, S9)
4. **Catch an error where it happens, handle only what you can fix, and let the rest fail clearly** — A system that fails clearly is easier to diagnose than one that keeps running in an unknown state · Check by eye: no empty catch or broad catch that swallows errors; the error message says what went wrong without exposing internals to the user (S10, S11, S12)
5. **Money, time and text use standard types and formats** — Binary floating point cannot represent some decimal fractions, so totals drift, and time without a time zone cannot be compared or sorted · Check by eye: amounts use a base-10 decimal type or integer minor units; time is stored in Coordinated Universal Time (UTC) in Request for Comments (RFC) 3339 format; future events also store the time zone ID · **Thailand only:** RFC 3339 requires the Common Era (CE) year, so store it that way and convert to the Buddhist Era (พ.ศ.) at display time; the Unicode standard sets the Buddhist calendar as Thailand's default display (S13, S14, S15, S16)
6. **Add a dependency only when it beats writing it yourself, and always vet it first** — Every library is a risk taken on as a whole set, including what it pulls in · Check by eye: every new dependency has a reason in that change, is maintained, has a clear license, has no long-open vulnerabilities, and only the needed part is used (S6, S17, S18)
7. **Write for testability by separating the uncertain from the logic** — Clocks, networks and randomness give different results each run; once they are separated into swappable seams, tests become stable · Check by eye: business logic takes time and dependencies from outside and does not call the system clock or external services directly (S19, S20, S21)

### Percent and decimal thresholds
- **Compare as integers.** Convert a threshold such as 0.80 to 80 and compare whole numbers. Reason: binary floats cannot hold most decimals, so a value on the edge can land on the wrong side.
- **Name the rounding rule.** Write "round half up to 1 decimal place" in the spec. Reason: round-half-even or `toFixed` give different results on the same input.
- **Zero divisor shows `NA`.** Never show 0 or `NaN`. Reason: 0 looks like a real result and hides that nothing was counted.
- **Test both sides of the edge.** A value 0.1 below the threshold must fail the rule. A value equal to the threshold must pass. Reason: this is where `<` and `<=` mistakes show.

```js
// rate in tenths of a percent (integer): 799 = 79.9, 800 = 80.0
const rateTenths = (ok, total) =>
  total === 0 ? null : Math.floor((ok * 1000 + total / 2) / total);   // half up
const show = (t) => (t === null ? "NA" : (t / 10).toFixed(1));   // t is already rounded: toFixed only formats
const isRed = (t, thresholdPct) => t !== null && t < thresholdPct * 10; // 80 -> 800
```

Example (CWN2026 course `05_Final_Homework/README.md` rules G9 and G10, viewed 2026-12-14): rate = OK ÷ (OK + WARN + ALERT) × 100, rounded half up to 1 decimal; red when below the threshold, not red when equal.

## Common mistakes
- Mix a refactor with a feature in one change → reviewed carelessly, hard to roll back (S1)
- Catch and stay silent, or log and carry on → the system breaks unnoticed and the cause cannot be found (S10, S11)
- Use float for money, or store local time as text with no zone → totals do not balance, times shift across seasons or countries (S13, S15)
- Let review become a style debate → slow work, important issues missed (S4, S8)
- Add a whole library for a small function → attack surface and upgrade burden outgrow the benefit (S6, S17)
- Call the current time or the network directly in logic → tests pass sometimes and fail sometimes until nobody trusts them (S19, S20)

## Excuses that do not count
Each row is a shortcut an agent really took in this repo, written as the excuse behind it. If you catch yourself thinking one of them, follow the reason column instead.

| The excuse | Why it does not hold | Seen |
|---|---|---|
| "An extra error check, or a different return shape, is safer." | Code that does more than the spec breaks callers and hidden tests. Check input only at the system edge (principle 4); anything else the spec did not ask for stays out. | briefs without that rule failed 2 of 3 rounds (t5 2026-10-20 · 2026-11-11 · `superuser` section 5) |
| "A heredoc is fine for this JSON or YAML with a regex in it." | The shell turns `\\b` into a backspace. Write such files with the editor or a script file. | happened 5 times up to 2026-10-26 (`skill-authoring` step 7) |
| "The generator only picks up my files." | Build scripts copy whatever sits in the folder, including another session's uncommitted files. Check `git status` first and build in your own worktree. | `dist/` shipped another agent's unfinished files (2026-10-25 · repo `AGENTS.md`) |

## Use with
skills: `code-craft` · `security-gate` · `git-and-review` · `errors-and-logs` · `web-service-essentials` · `test-automation` · `stack-typescript` · `stack-python` · `stack-dotnet` · `stack-sql` · `stack-mql` · `project-bootstrap` · playbook: `feature` · `bug-fix` · `refactor` · `review` · `housekeeping`

## Sources (checked 2026-11-27)
- S1 · Small CLs, Google Engineering Practices · https://google.github.io/eng-practices/review/developer/small-cls.html · principle 1 (small batches, separate refactors)
- S2 · Working in small batches, DevOps Research and Assessment (DORA) · https://dora.dev/capabilities/working-in-small-batches/ · principle 1
- S3 · Continuous Integration, Martin Fowler · https://martinfowler.com/articles/continuousIntegration.html · principle 1
- S4 · The Standard of Code Review, Google Engineering Practices · https://google.github.io/eng-practices/review/reviewer/standard.html · principle 2, 3
- S5 · Expectations, Outcomes, and Challenges of Modern Code Review, Microsoft Research · https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/ · principle 2
- S6 · A03:2025 Software Supply Chain Failures, Open Worldwide Application Security Project (OWASP) Top 10:2025 · https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/ · principle 2, 6
- S7 · What to look for in a code review, Google Engineering Practices · https://google.github.io/eng-practices/review/reviewer/looking-for.html · principle 3
- S8 · Why Prettier, Prettier docs · https://prettier.io/docs/why-prettier · principle 3
- S9 · The Black code style, Black docs · https://black.readthedocs.io/en/stable/the_black_code_style/index.html · principle 3 (fixed format)
- S10 · Best practices for exceptions, Microsoft Learn · https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions · principle 4
- S11 · A10:2025 Mishandling of Exceptional Conditions, OWASP Top 10:2025 · https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/ · principle 4
- S12 · Error Handling Cheat Sheet, OWASP · https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html · principle 4
- S13 · decimal, Python documentation · https://docs.python.org/3/library/decimal.html · principle 5 (money)
- S14 · RFC 3339 Date and Time on the Internet, IETF · https://www.rfc-editor.org/rfc/rfc3339.html · principle 5 (time)
- S15 · Working with Time Zones, W3C Internationalization · https://www.w3.org/International/wiki/WorkingWithTimeZones · principle 5
- S16 · Unicode LDML Dates (TR35), Unicode Consortium · https://unicode.org/reports/tr35/tr35-dates.html · principle 5 (Thailand uses the Buddhist calendar as the default display)
- S17 · Our Software Dependency Problem, Russ Cox · https://research.swtch.com/deps · principle 6
- S18 · Concise Guide for Evaluating Open Source Software, OpenSSF · https://best.openssf.org/Concise-Guide-for-Evaluating-Open-Source-Software · principle 6
- S19 · Eradicating Non-Determinism in Tests, Martin Fowler · https://martinfowler.com/articles/nonDeterminism.html · principle 7
- S20 · Test Doubles, Software Engineering at Google (chapter 13) · https://abseil.io/resources/swe-book/html/ch13.html · principle 7
- S21 · The Practical Test Pyramid, Martin Fowler · https://martinfowler.com/articles/practical-test-pyramid.html · principle 7 (isolate external services with stubs)
