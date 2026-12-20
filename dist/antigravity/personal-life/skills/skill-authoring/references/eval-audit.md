# Auditing an inherited eval set, and measuring across CLIs

## Eval audit: make an inventory table, then diagnose cell by cell

Use when you take over an eval set you did not write · after a model change · or when scores are green but the skill still fails in real work. One question: **does this set catch real failures?**

1. **Make the inventory table.** Read from the real files, do not guess:

| Column | What it answers |
|---|---|
| Case | Name · type (trigger · behaviour · regression · guard · no-trigger) · number of rounds |
| Grader | Grader kind (`regex` · `tool_used` · `llm` …) · does it check something visible in the real answer? · does it fail an empty answer and a wrong one (step 2)? |
| Judge | Model · how the criteria are written · has it ever been calibrated against human labels ([`eval-loop-rules`](eval-loop-rules.md) section 5)? |
| Data | Where the prompts came from (real work · self-written) · who wrote them · did the writer see the description first? |
| Negatives | How many `-no-trigger` cases · is each prompt a near miss (step 3) or an unrelated topic? |
| Coverage | How many cases check each rule of the skill · which rules have none at all |

2. **Try every grader on an empty answer and a wrong answer before trusting any score from it.** A grader that must find something (`regex` `contains` · `llm` · `tool_used` with `min: 1`) and passes either one is broken: mark it in the inventory and count none of its scores until it is fixed. A grader that must not find something (`regex` `not_contains` · `tool_used` with `max: 0`) passes an empty answer by design, so it counts only next to a paired `contains` grader or `-trigger` case.
   - `regex`: `node scripts/evals/gate/grader-check.mjs <case.yaml> --empty --bad <grader>=<wrong.md>`. With `--empty`, every `match: contains` grader must fail; a pattern that matches empty text (a stray `|` at the end, a `*` on the whole pattern) is reported.
   - `llm`: give the judge model the grader's `criteria` with an empty answer, then with an answer wrong on exactly the point the criteria check (a fresh subagent on the judge model is enough). Both must come back fail. If the case already has a labels file for `node scripts/evals/judge/calibrate.mjs`, add both as `human: fail` rows, so later judge prompts are held to them too.
   - `tool_used` with `min: 1`: an answer with no tool call must fail. Nothing to run, read the pattern: an `input_match` that is empty or `.*` passes any call.
3. **Check that every negative case is a near miss.** A `-no-trigger` prompt on an unrelated topic never opens the skill anyway, so it passes without testing where the skill stops. Write a prompt that shares the skill's words but asks for a different job, best of all the job of a sibling skill. For `decision-desk`, `decision-scoring-no-trigger` ("list กับ tuple ใน Python ต่างกันยังไง") is unrelated, while `decision-desk-no-trigger` ("weighted scoring กับ AHP ต่างกันยังไง … ยังไม่มีเรื่องให้เลือก") is a near miss. A negative case still needs its paired `-trigger` case ([`eval-loop-rules`](eval-loop-rules.md) section 2).
4. **Diagnose row by row** with this set of questions. For each finding, write down 1 proposed fix per problem:

| Symptom | Diagnosis | Fix |
|---|---|---|
| Case passes in both arms (Δ ≈ 0) | The prompt is too easy, or the skill does not help | Make the prompt harder, or shorten the skill |
| A "must not happen" case has no paired case | A dead set would pass too | Add the paired case (section 2 of eval-loop-rules) |
| Case is all `llm` | It wobbles, and checking the same way as a person is not proven | Move facts to `regex` · calibrate the judge against labels |
| A rule of the skill has no case | Regress and nobody knows | Write a case from that rule |
| Trigger prompt written by someone who saw the description | Measures too high | Have an agent that never saw it rewrite it |
| No token or time report | A skill that got slower or costlier can pass | Read `costUsd` per arm |
| A grader that must find something passes an empty or wrong answer (step 2) | Every score from it is noise | Fix the pattern or criteria, then rerun the cases it graded |
| A negative case is an unrelated topic, or the skill has none | Where the skill stops is never tested, so it can take a sibling's job unseen | Add or rewrite a `-no-trigger` case as a near miss (step 3) |

5. Give the user the summary numbers and the proposed fixes to decide. Do not edit cases or criteria yourself during the audit.

Tools that count the mechanical parts: `node scripts/evals/scorecard.mjs` (counts cases per skill) · `node scripts/evals/skill-grades.mjs` (pass rate with confidence interval)

## Measure scenarios across CLIs (optional, use when the skill must work outside Claude Code)

When a skill is distributed through `dist/` to other agents (Codex · Gemini CLI), measuring in Claude Code alone cannot tell you it works there:

- **1 scenario = a prompt + a grading criterion** (write the criterion as something visible in the result, such as "uses the correct API, does not call raw HTTP")
- Run the same prompt under each CLI, having it read the `dist/` version of the skill · keep the answer and the log of tool calls
- **Have a different agent judge**, not the one that did the work · the judge does not know which CLI the result came from
- **Keep it on this machine only.** Results and answers do not leave the machine (they may contain code or project data)
- It finds what Claude Code does not show: a skill that was edited and now calls an API directly or picks the wrong mechanism
- For now only the Claude Code runner exists · this machine has `codex` but not `gemini` (checked 2026-11-10), so there is no cross-CLI script yet · when you write one, use the same structure as `scripts/evals/ab/ab-run.mjs` (cases.json + regex score) and run it in a separate worktree per `AGENTS.md`

## Sources

- outputai (Apache-2.0) · skills/output-eval-audit/SKILL.md · viewed 2026-11-10 → the inventory table and diagnosis
- netlify-skills (MIT) · axis-scenarios/README.md · viewed 2026-11-10 → measuring across CLIs
- Steps 2–3 added 2026-12-04: step 2 moves the "passes with an empty answer" check of [`eval-loop-rules`](eval-loop-rules.md) section 4 from after the run to before it · step 3 takes the near-miss idea of agentskills.io optimizing-descriptions and anthropics/skills skill-creator (cited in [`eval-format`](eval-format.md), seen through a 2026-11-04 summary) from the optional 20-query method into every audit
