# Principle · Testing and quality evidence
> Testing must give repeatable confidence that the work does what users need, so that people who were not there can trust the result from the evidence.

## What good work looks like
1. **Test by risk, and never claim that testing shows there are no bugs.** Testing everything is impossible, and testing can only show that bugs exist, not that none exist. So spend effort where damage is heaviest and where bugs cluster. Check by eye: the test plan is ordered by risk to users, and no report says "ไม่มีบั๊ก" (no bugs) (S1, S2, S3)
2. **Test at the smallest level that can catch the bug, and keep a few whole-system tests that cover the main paths.** High-level tests are slow, fail on their own, and point poorly to the cause. Check by eye: most tests are unit and integration tests; the whole-system tests are few and do not repeat what lower levels already catch (S4, S5, S6)
3. **Test behavior the user sees, through the path the user calls, not internal details.** Tests tied to internals break on refactoring even when behavior is unchanged. Check by eye: test names state behavior, tests check results more than call order, mocks are used only where the real thing cannot be used, and refactoring needs no test edits (S4, S7, S8, S9)
4. **Tests must be stable, independent of each other, and fast.** Tests that sometimes pass and sometimes fail teach people to ignore the signal, until they miss real failures. Check by eye: rerunning the same code gives the same result, there are no fixed-time sleeps, no shared state, and flaky tests are quarantined with a deadline to fix, not left hanging (S10, S11, S6)
5. **Every bug becomes a test that failed and then passed.** A test that fails before the fix proves it catches that bug and keeps it from returning. Check by eye: every bug fix adds a test that fails on the old code and passes on the fixed code (S2, S12, S3)
6. **Use coverage as a tool to find untested gaps, not as a target.** A high number shows the code ran, not that it was checked, and a numeric target leads to worthless tests. When a team asks what percentage to aim for, do not hand back a range such as 70–85% as the goal: say what the number cannot prove, then use the report to list the untested lines that carry risk. Check by eye: added tests assert real results, and someone reviews the unexecuted lines to judge whether they matter (S3, S13, S14)
7. **Evidence says what was run, on what, with what result, and traces back to a requirement or risk.** "ผ่านแล้ว" (it passed) with no evidence cannot be rechecked. Check by eye: the report states the version tested, the environment and configuration, the actual result of each case, anything not tested or changed from the plan, the remaining risks, and where the raw results are kept (S2, S15, S16)
8. **Confirm against the real thing and the user's needs, not only lab tests passing.** All tests passing does not prove the system meets the need, and production differs from the test environment. Check by eye: configuration and limits are checked on an environment close to production, and a staged rollout has metrics that decide whether to go on or roll back (S2, S12, S17)
9. **Keep automated test loops free and self-runnable.** Tests should not block on paid API keys, cloud charges, or human testers when local containers, Ollama models, local mock servers, or Playwright browser automation can verify the behavior end to end. Paid accounts and production credentials stay at the release gate (`รออนุมัติ`), not inside the dev-test loop. Check by eye: running the project's test and verify commands on a clean local environment needs zero paid keys and zero manual prompts (S18, S19, S20)

## Common mistakes
- Tying tests to internals and mocking heavily → every refactor breaks tests even though there is no bug (S7, S8, S9)
- Leaving flaky tests unresolved → nobody trusts a failure signal and real bugs slip in (S10, S11)
- Setting a coverage target and writing tests that assert nothing → the number looks good but catches no bugs (S13, S14)
- Testing everything through the whole-system screen → slow, fails for reasons unrelated to the code, hard to find the cause (S4, S5)
- Reporting only "ทดสอบแล้วผ่าน" (tested and passed) → no one knows what ran on which version, so it cannot be rechecked and the remaining risk cannot be judged (S15, S16)
- Rerunning the same test suite and data forever → new bugs go unfound, so cases and data must be varied (S1, S2)

## Excuses that do not count
Each row is a shortcut an agent really took in this repo, written as the excuse behind it. If you catch yourself thinking one of them, run the check instead.

| The excuse | Why it does not hold | Seen |
|---|---|---|
| "The change is right; the failing test must be flaky or unrelated." | Rerun it. If it still fails, it is a failure until a test that isolates the cause says otherwise (principle 4), and the report shows the output (principle 7). | runs without superuser reported done with failing tests 3 times (2026-11-18 · `scripts/evals/speed/RESULTS.md`) |
| "A broad 'must not contain' check is safer." | It also fails correct answers that quote the word. Run every assertion against a known-good answer before trusting it (`scripts/evals/gate/grader-check.mjs`). | `principle-prove-it-works-behaviour-hedge` failed on a quoted "น่าจะใช้ได้" (2026-11-09 · cause inferred from the saved answer · superuser `evals/RESULTS.md`) |
| "More proof is always better, so I will keep a mutation script too." | A test that failed before the fix and passes after is the evidence (principle 5). Extra harnesses cost more without changing the verdict. | a kept mutation script made one task 2.5 times dearer with the same score (bench 2026-11-29 · `superuser` rule 3) |

## Use with
skills: `test-automation` · `qa-docs` · `code-craft` part `coding-evals` · `spec-to-code-loop` · `autonomous-product-build` · `performance-profiling` · `git-and-review` · playbook: `bug-fix` · `feature` · `ship` · `performance` · `autonomous-product`

## Sources (checked 2026-11-27)
- S1 · International Software Testing Qualifications Board (ISTQB) Foundation Level Seven Testing Principles, ASTQB · https://astqb.org/istqb-foundation-level-seven-testing-principles/ · principle 1; common mistakes
- S2 · Certified Tester Foundation Level Syllabus v4.0.1, ISTQB · https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf · principles 1, 5, 7, 8 (sections 1.3, 1.4.3, 1.4.4)
- S3 · Software Engineering Body of Knowledge (SWEBOK) Guide, chapter Software Testing, IEEE Computer Society (copy at UHCL) · https://sceweb.sce.uhcl.edu/helm/SWEBOK_IEEE/data/swebok_chapter_05.pdf · principles 1, 5, 6
- S4 · The Practical Test Pyramid, Ham Vocke (martinfowler.com) · https://martinfowler.com/articles/practical-test-pyramid.html · principles 2, 3
- S5 · Just Say No to More End-to-End Tests, Google Testing Blog · https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html · principle 2
- S6 · Test automation, DevOps Research and Assessment (DORA) · https://dora.dev/capabilities/test-automation/ · principles 2, 4
- S7 · Unit Testing, Software Engineering at Google (chapter 12) · https://abseil.io/resources/swe-book/html/ch12.html · principle 3
- S8 · Mocks Aren't Stubs, Martin Fowler · https://martinfowler.com/articles/mocksArentStubs.html · principle 3
- S9 · Test Doubles, Software Engineering at Google (chapter 13) · https://abseil.io/resources/swe-book/html/ch13.html · principle 3
- S10 · Flaky Tests at Google and How We Mitigate Them, Google Testing Blog · https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html · principle 4
- S11 · Eradicating Non-Determinism in Tests, Martin Fowler · https://martinfowler.com/articles/nonDeterminism.html · principle 4
- S12 · Testing for Reliability, Google Site Reliability Engineering (SRE) Book · https://sre.google/sre-book/testing-reliability/ · principles 5, 8
- S13 · Test Coverage, Martin Fowler · https://martinfowler.com/bliki/TestCoverage.html · principle 6
- S14 · Code Coverage Best Practices, Google Testing Blog · https://testing.googleblog.com/2020/08/code-coverage-best-practices.html · principle 6
- S15 · ISO/IEC/IEEE 29119-3:2021 Test documentation, ISO · https://standards.iteh.ai/catalog/standards/iso/b4f42a41-dd8f-446c-9674-238ba5dc90f1/iso-iec-ieee-29119-3-2021 · principle 7 (test status report, test completion report, actual results)
- S16 · SWE-118 Software Test Report, NASA Software Engineering Handbook · https://swehb.nasa.gov/x/mwD7 · principle 7
- S17 · Canarying Releases, Google SRE Workbook · https://sre.google/workbook/canarying-releases/ · principle 8
- S18 · Docker Compose Documentation (isolated local test dependencies) · https://docs.docker.com/compose/ · principle 9 (checked 2026-12-21)
- S19 · Playwright End-to-End Testing Documentation · https://playwright.dev/docs/intro · principle 9 (checked 2026-12-21)
- S20 · `superuser` `references/autonomy.md` ("Tests are free and need no people" — Ollama/Docker/local mocks, owner rule 2026-12-21) · principle 9
