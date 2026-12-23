# skill: spec-to-code-loop

Use when building test-first from a spec and mockups

# The loop from requirements to code — one requirement per round, test first

> **In SuperUser:** this loop is the core of the playbooks [`feature`](../../playbooks/playbook-feature.md) and [`new-project`](../../playbooks/playbook-new-project.md). If superuser is open, follow the playbook and use this file as the detail of the loop.

> **One rule:** the loop needs a stop condition that gives a result the moment you run it. "Finish implementing the requirements" cannot be checked by a machine; "all 47 tests are green" can.

## Use when
- Building code test-first from a spec (SRS or FSD) and mockups
- The user says TDD · test-driven · "write the test first": this is that loop. Red = steps 1–2 (test named with the requirement ID, seen red). Green = step 3 (least code, per `code-craft`). Refactor = during step 4 with the whole set green and no new behaviour. One round = 1 requirement. Test skeleton, run command and unit/integration ratio: `test-automation`.
- A loop that chases a metric (match an existing system or mockup, a measurable score): open `references/metric-loop.md` before starting.

## Steps
1. **Check prerequisites.** Requirements must each be testable with an ID such as `FR-AUTH-010`; if not, stop and use `requirements-writing`. A 1-line test command must really run; if not, stop and set up the test skeleton with `test-automation`. If there are screens, a command to run the app is needed; if missing, skip image comparison and tell the user. Mockup images must be named to match the screens; if not, map by screen title, mark `(รอยืนยัน)` and list under "ค้างอยู่".
2. **Round zero, no code.** Read requirements and mockups in full. Split into sub-tasks, 1 requirement per task, in `docs/BUILD-PLAN.md` (row format in [`references/plan-and-files.md`](references/plan-and-files.md)): รหัส · milestone · สิ่งที่ต้องได้ · ไฟล์ที่จะแตะ · test ที่จะเขียน · สถานะ · commit.
3. **Set document order before splitting.** Write one line at the top of `BUILD-PLAN.md`, such as `ลำดับเอกสาร: TEST-DATA.md > REQUIREMENTS.md > DESIGN.md > mockup`. If the user set an order, use it. Otherwise use that default (test data with expected values > SRS > design document > mockup) and log it in `decision-desk/decision-log` with its `D<n>`. On a real conflict, follow the higher-ranked document, record the conflicting pair (file · section · both values) under "ค้างอยู่", and never edit the source documents.
4. **Ambiguous item** (you cannot write a test): do not guess and do not wait for the owner. Settle the reading by research (spec, mockup, sibling requirements, the web) + a 3-agent vote, write the chosen reading into the row with its `D<n>` in `decision-desk/decision-log`, and test that reading. Only a fact the owner alone holds (their key, account or measurement) becomes `(รอยืนยัน · ผู้ใช้: ...)` under **"ค้างอยู่"**; carry on with the others.
5. **Check the plan yourself** (no agent needed) on 5 items; fix in place, no re-check: complete (every requirement has a row) · size (1 sensible thing per row; wide → split, detailed → leave signature and test name) · names match across rows · biting cases (each input and failure path has a test) · proportion (a plan many times longer than the requirements is pre-written code; cut to signatures and assertions). Table in the reference.
6. **Review the plan, then flow on.** At the end of round zero a fresh `reviewer` checks the plan against the requirements (the 5 items above, plus missing or doubled rows); fix what it finds, then go on into code without waiting for the owner, who can read `BUILD-PLAN.md` at any time (owner 2026-12-21: "ไม่ต้องให้คนไปแทรก"). Stop here only when the user asked for a plan only.
7. **Per requirement.** Read `BUILD-PLAN.md` first, take the first item not done, then:
   1. Write the test first, with the requirement ID in its name.
   2. Run it and see it **red**. Never skip this: a test never seen red may pass whether the code is right or wrong.
   3. Write code until green.
   4. Run the whole suite, so old things do not break.
   5. If there is a screen, verify it with the **3-layer mockup check** by running this skill's `scripts/mockup_diff.py` (full path, identical seed/fixture data on both sides, `--out _to_delete/check/<screen>.png`):
      - **Layer 1 (DOM style & bounding-box diff):** inspect `<screen>.report.md` for exact mismatches in `font-size`, `font-weight`, `color`, `background-color`, `border-radius`, `padding`, bounding-box position/size, missing controls, and clipped text (`scrollWidth > clientWidth`); fix every unintentional drift (`--dom-limit 0`).
      - **Layer 2 (Deterministic per-zone & full pixel diff):** `mockup_diff.py` waits for `document.fonts.ready`, freezes CSS animations/transitions, and checks per-zone diff (`--zone-limit`) alongside overall diff (`--limit`) so a broken header or toolbar cannot hide behind empty whitespace.
      - **Layer 3 (Fresh visual reviewer):** send `<screen>.png` (3-panel image `mockup | app | red diff`) and `<screen>.report.md` to a fresh `qa-tester` or `graphic-designer` (`graphic-design:design-critic` when installed) who did not write the screen to check the 5 visual items in the reference. Never let the builder sign off on their own screenshot alone, and never claim done in silence.
   6. Update status in `BUILD-PLAN.md`, then commit 1 requirement per commit on the work branch without being told and take the next item (owner 2026-12-21: "อยากให้ทำไป commit ไปเองเลย"). Only when the user or `docs/AGENT-LOOP.md` says not to commit, put the recommended commit message with `(รอ commit)` in the commit column.
8. **Close** with a traceability table, generated by `superuser` `ground-rules/parts/principle-prove-it-works/scripts/spec-matrix.mjs` `--spec "docs/*.md"` (exit 1 while any requirement ID has no test whose file names it; put it in the card's `done_when`): every requirement → the test that covers it → latest result. For a requirement with no test, say plainly there is none; never write a shallow test to fill the table.

## Iron rules
1. Never edit or delete a test to make it pass. A red test means the code is wrong. Edit a test only when you can prove it was written wrongly against the requirement, and tell the user every time.
2. 1 requirement per round; never bundle because "they are similar".
3. At most 3 rounds per requirement. If 2 rounds fail, split into sub-steps instead of retrying the same way. At 3, mark it `ติด` and follow "After stuck".
4. Never mock the thing under test; only external things.
5. Never skip to an easier requirement before trying 3 rounds. Only items already `ติด` may be skipped; the plan order is the real order.

### After stuck
1. Record why under "ค้างอยู่": what was tried in all 3 rounds · where you think the problem is · what you need (answer · data · permission).
2. Return to the last point where tests were green. Keep the pending work in branch `stuck/<ID>`; if not permitted to commit, keep a patch at `_to_delete/<task>/keep/stuck-<ID>.patch`. The stuck item's test stays there too, never deleted.
3. Items waiting on it are marked `ติด` with reason `รอ <ID>`, untried. Go on to the next item that does not wait on it.
4. After everything else is done, have a new agent on a larger model try 1 more round from `stuck/<ID>` (or the patch) and record it in step 1. If an answer is already in `.claude/superuser/inbox/`, start from it.
5. Still stuck: if the cause is a reading of the requirement, settle it by research + a 3-agent vote and run the item again with that reading (`D<n>`); if it waits on an owner-only action (key · account · payment · legal signature), keep `ติด` with that action under **ต้องให้คุณทำ** and finish every other item first. If the user answers later, continue per playbook `pickup-and-pause`.

## The status file
State lives in `docs/BUILD-PLAN.md`, not in the head. Read it before every round; starting without reading it is the number 1 cause of rework.
- Status has 5 values: `เสร็จ` · `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่` (not yet started = `ค้างอยู่`). `ติด` needs a 1-line reason.
- Every `เสร็จ` item has a commit number. If the project says not to commit, put the recommended commit message + `(รอ commit)` and the test evidence (test name + run result) in its place; it may then count as `เสร็จ`.
- At the end of each round update `## สถานะล่าสุด` and `## ประวัติสถานะ` at the top of the file per `superuser/status-report`.
- Converted `.docx`/`.pdf` text, screenshots and logs are temporary: put them in `_to_delete/extracted/` · `_to_delete/check/` · `_to_delete/logs/`, never in `docs/` (see `workspace-rules/temp-file-discipline`).

## Parallel agents
Split only when the files to touch do not overlap at all. Each writing agent gets its own worktree. A split-off agent never edits `BUILD-PLAN.md`; it reports back and the main agent writes it. Recipe and handover list in the reference.

## Check before done
- Every test name has a requirement ID, and one command can list requirements with no test.
- Every item in `BUILD-PLAN.md` has a status; every `เสร็จ` has a commit number or `(รอ commit)` plus test evidence.
- No test was edited to pass without telling the user.
- Screens were verified through the 3-layer mockup check (`mockup_diff.py` DOM style/box report + per-zone pixel diff + fresh visual reviewer on the 3-panel image), or the user was told it was skipped.
- The traceability table is in the closing report.
- Loop going wrong (all green with never red · tests growing faster than requirements closed · one commit touching 15 files · same item past 3 rounds · `BUILD-PLAN.md` stale for 2 rounds · fake data or hidden content to lift numbers): stop and see the signs table in the reference.

## References
- [`references/plan-and-files.md`](references/plan-and-files.md) — open when writing `BUILD-PLAN.md` the first time, running the plan check table, comparing a mockup, splitting agents, or when the loop looks wrong
- [`references/metric-loop.md`](references/metric-loop.md) — open before any loop that adjusts by a number


## reference: metric-loop.md

# A loop that tunes to a number

Moved from SKILL.md section 10 (2026-11-10) · open it when the loop chases a metric rather than closing requirements one by one.


Use this when the loop does not close requirements one by one but chases a metric, such as matching the old system, matching a mockup, or a measurable score. Source: the lessons from cloning a website in 6 chapters (Week 03 of Teaching_CWN2026), measured on a real app with chained versions. The numbers below are results from that job. Use them as examples, not as criteria.

**The loop contract is written before you start, and a machine can check it. It is not just a request.**

| Part | Write |
|---|---|
| Start state | An empty folder, or the tag from the previous round |
| Scope | Which files may change · checked by a script that reads `git diff` |
| Metric | One command that gives pass/fail and a number · exit 2 = could not measure, kept separate from "fail" and not counted against the budget |
| Keep rule | Keep the change when it passes the overall bar, or when more sub-units pass without the main metric dropping · if not, `git revert` |
| Stop rule | The set number of rounds is used up, or a ceiling is reached (see below) |
| Budget | Number of rounds, and time per round |

**Rules found to be necessary**

- **No going backwards.** You may add one item, and the others that passed before must still pass.
- **Count in sub-units.** Going from 27 of 31 items passing to 30 is measurable and keeps the work, even if the overall bar is not yet met.
- **A data ceiling is not a failure.** If an item can be fixed only by adding fake data, editing the test, or hiding content, stop chasing it and report it as a ceiling (real round: 74 of 82 items).
- **Separate where the score came from.** A score that jumps may come from adding data before the loop, not from looping (real round: 51 → 73 from data, the loop itself added 1 item).
- **The builder does not read the source of the test or the answer key.** It may only see the result report, and it does not bind to identifiers that the test itself defines. (There is no evidence that using a different model reduces shared error, so it is not a rule.)
- **A judge's test must pass against the original before it counts in the gate.** A test that fails because it was written wrongly can be fixed once. A test that fails because the original changed, or because it cannot be checked through the screen, gets an invalid label with a reason and is not counted. (Example from that job: a judge from another vendor wrote 47 items, 25 invalid (53%), leaving 22 valid.) What helps is "the answer comes from the original", not the model's vendor: data that was wrong on both sides (matching the live screen in only 278 of 300 items) was caught because the tests were rerun against the live original. There was no control group, so we do not yet know how much the model's vendor matters. For how to make a test trustworthy see `qa-docs` → `references/test-evidence.md` item 5 (not repeated here).
- **The lead re-measures every number itself after the round ends.** Do not trust the report of the agent that made the fix.

**Lock the structure first, then tune the look** (colours, spacing, sizes)

1. Step 1 builds the full structure and content, with all look values referencing variables in a single values file. No numbers or colours are written directly in other files.
2. Lock: a hash of the settled structure tree · a script checks `git diff` that step 2 touches only the values file · no variable name may be added or removed.
3. Step 2 tunes only the values in that file · the quick metric must match the full metric pixel for pixel before starting and after every build (a real round once drifted, 51,960 versus 53,255, because of font weight).

Reason: structure moves the number by about 18 points, and the look by about 2–3 points. Limit: you can tune only continuous values. If the layout is wrong (the first row is at y=602 where the original is near 399), step 2 cannot reach it, so check the layout before locking.

**Guards that stop the machine from cheating the number (Goodhart)**: in a trial round the optimizer lowered the visual diff by pushing content off-screen, changing text colour to blend into the image, and squeezing input fields until city names were cut off.

| Guard | What it prevents |
|---|---|
| Text ≥ 12 px · contrast ≥ 4.5:1 · no cutting mid-word | Shrinking, fading, or hiding text |
| The first row is on the first screen, within 150 px of its position when locked | Pushing content off-screen |
| Text colour is a neutral colour (saturation ≤ 20%) | Recolouring text to blend in |
| Text in input fields does not overflow (`scrollWidth ≤ clientWidth`) | Squeezing input fields |
| Do not change the font family to monospace or a display font to lower the diff · a person looks at the real image before accepting | The earlier guards all passed, but the optimizer chose a monospace font because it gave the lowest diff, and the builder said it looked like a typewriter |
| The order of font sizes must stay the same | Flattening the type hierarchy (real round: md/lg/xl all became 17, which the earlier guards did not see) |

- The guards' baseline comes from the values at lock time, not from fixed numbers. An element missing from the baseline must **fail**, not be skipped.
- The final set of values must pass on screens or data that were never used for tuning (the real round tuned on a 1366×900 screen only).
- For a guard where a change in look needs judging (moving text, hiding a price range), do not decide alone and do not wait for the owner: 3 fresh agents vote from the before and after images (reader · brand · risk), the majority wins, log its `D<n>`, and keep the change easy to revert (owner 2026-12-21).

**Commands in the loop always use `cd X && cmd` or full paths.** Once, a `cd` failed and `sed` edited about 20 files outside the scope (including 4 files in the toolkit). Keep a hash of the toolkit folder (`kit/`) as a manifest and compare it after every round.

The tests and metrics of a loop like this must be trustworthy first → `qa-docs` → `references/test-evidence.md` item 5


## reference: plan-and-files.md

# BUILD-PLAN template, mockup check, parallel split, loop-failure signs

Open this when writing `docs/BUILD-PLAN.md` for the first time, comparing a screen to a mockup, splitting work across agents, or when a loop looks like it is going wrong.

Contents:
- [BUILD-PLAN.md row format](#build-planmd-row-format)
- [Where the loop's files go](#where-the-loops-files-go)
- [Compare to the mockup with a real image](#compare-to-the-mockup-with-a-real-image)
- [Splitting into multiple agents](#splitting-into-multiple-agents)
- [Signs the loop is breaking](#signs-the-loop-is-breaking)
- [Other skills to use together](#other-skills-to-use-together)

## BUILD-PLAN.md row format

```markdown
| # | รหัส | milestone | สิ่งที่ต้องได้ | ไฟล์ที่จะแตะ | test ที่จะเขียน | สถานะ | commit |
|---|---|---|---|---|---|---|---|
| 1 | FR-AUTH-010 | M2 | ล็อกอินด้วยอีเมลและรหัสผ่าน | auth/login.ts · auth/session.ts | login_FR-AUTH-010 | ค้างอยู่ | |
| 2 | FR-AUTH-020 | M2 | ล็อกผู้ใช้หลังผิด 5 ครั้ง | auth/lockout.ts | lockout_FR-AUTH-020 | ค้างอยู่ | |
```

The `milestone` column takes an `M…` ID from the project plan or the timeline in `BUILD-PLAN.md` (playbook `new-project` step 1). No timeline: it may be empty.

Questions to settle by research + a 3-agent vote instead of guessing (never parked for the owner): what is the boundary value · what must happen on failure · who may see this data · if the item already exists, overwrite or warn.

Plan check, 5 items (adapted from superpowers `writing-plans`, MIT):

| Item | Ask | If found, do |
|---|---|---|
| Complete | Going through every requirement in the SRS or FSD, can you point to a row in the table | Cannot point: add a row |
| Size | Each row gives a writer 1 sensible thing, not so wide they must guess, not so detailed it becomes code | Wide: split · detailed: leave the signature and the test name |
| Names match | The types · functions · columns that later rows reference are spelled as the first row set them | Different: fix to one name |
| Biting cases | Each kind of input and failure path the requirement implies: which row has a test for it | None: add a test name to the owning row |
| Proportion | A plan many times longer than the requirements is pre-written code, not a plan | Cut the code body to signatures and assertions |

Building from a single build prompt: read the prompt through before pasting, fix anything that does not match the requirements first, then paste in a fresh session with empty memory to prove the prompt is complete (reported from a training exercise, not measured against a baseline).

## Where the loop's files go

Requirements documents are often `.docx` or `.pdf` and must be converted to text before they can be re-read. A converted file is a temporary working item, not a document.

```
_to_delete/
  extracted/       ← .docx .pdf ที่แปลงเป็น .md แล้ว
  check/           ← ภาพหน้าจอที่ถ่ายไว้เทียบ mockup
  logs/            ← ผลรัน test ที่เก็บไว้ดูย้อนหลัง
```

| File | Goes where |
|---|---|
| Documents converted to a readable format | `_to_delete/extracted/` |
| Screenshots taken for checking | `_to_delete/check/` |
| Test run results · logs | `_to_delete/logs/` |
| The plan and status `BUILD-PLAN.md` | `docs/` (a real document) |
| Code and tests | The project folder |

Never write converted files into `docs/` mixed with the originals; in 3 months nobody will know which file the customer signed. Full detail: `workspace-rules/temp-file-discipline`.

## Compare to the mockup with a real image

Reading the code and saying "it matches" does not work, and a single full-page pixel percentage lets small broken controls pass (`< 12%`) while flagging a `6px` header shift across the whole page. Verify every screen in **3 layers**:

**1. Run the 3-layer diff script (`mockup_diff.py`).** Run `<this skill's folder>/scripts/mockup_diff.py` once per screen (full path; `--mockup` accepts an `.html` mockup URL/path or an exported `.png`/`.jpg`/`.webp` image). First time: `pip install playwright pillow` and `playwright install chromium` (or add `--channel chrome`). Before shooting, the script automatically waits for `document.fonts.ready` and freezes CSS animations, transitions, and blinking carets so captures are deterministic. It outputs **two files** — `<out>.png` (three panels: `mockup | app | red diff`) and `<out>.report.md` (Layer 1 DOM computed-style & bounding-box mismatches + Layer 2 per-zone pixel diff table):

```bash
python <this skill's folder>/scripts/mockup_diff.py --mockup mockup/App-mockup.html#screen=home --mockup-selector .car-display \
  --app http://localhost:3000/#view=home --app-init "localStorage.setItem('consent','1')" \
  --width 1360 --height 826 --mask ".clock;video" --out _to_delete/check/home.png \
  --limit 12 --zone-limit 20 --dom-limit 0
```

- **Layer 1 — Fix concrete DOM CSS & bounding-box drift first (`<out>.report.md`).** When the mockup is HTML, the script pairs landmarks and controls (`header`, `nav`, `aside`, `main`, `h1`–`h3`, `button`, inputs, `[data-ui-id]`, `[data-testid]`) and reports exact CSS deltas (`font-size`, `font-weight`, `color`, `background-color`, `border-radius`, `padding`), bounding-box shifts, missing controls, and clipped text (`scrollWidth > clientWidth`). When the mockup is a flat `.png`, it audits the live app's DOM against the `ui-craft` spacing/type scales and text clipping. Fix unintentional DOM mismatches down to `0` (`--dom-limit 0`), or log deliberate deviations in `decision-desk/decision-log`.
- **Layer 2 — Inspect per-zone and full-page pixel diffs.** `--zones auto` (default) slices `header`, `nav`, `aside`, `main`, `footer`, or `[data-zone]` (falling back to top/middle/bottom bands) so a `35%` error in the header is caught by `--zone-limit` even when overall diff is `3%`. Paint dynamic areas grey with `--mask` and seed identical fixture data with `--app-init`. Store per-screen `--limit` and `--zone-limit` in JSON beside your E2E test to lock against regressions (exit 0 = OK, 1 = WORSE, 2 = could not run).
- Measured by the author on the BlipPlay project, 2026-12-14 (Playwright 1.63, Chrome): 9 screens at 1360×826 gave 2.4–12% overall with live areas masked; the YouTube grid gave 40% because its thumbnails differed from the mockup's, which the three-panel image showed at once.

**2. Layer 3 — Fresh visual reviewer check (5 items).** Send `<out>.png` and `<out>.report.md` to a fresh `qa-tester` or `graphic-designer` (`graphic-design:design-critic` if installed) who did not build the screen:

- [ ] Do the order, visual hierarchy, and grouping of elements match
- [ ] Are every DOM style/box delta in `<out>.report.md` and every high-diff zone resolved or justified
- [ ] Are all the states the mockup shows present: empty · loading · error
- [ ] Does the text match the mockup's labels and fixture data, rather than invented copy
- [ ] Does Thai render cleanly without clipped buttons, bad line wraps, or lost vowels

Wherever they differ, list the screen's overall %, max-zone %, DOM issue count, and report paths. Never let the builder approve their own screenshot alone, and never claim done in silence.

## Splitting into multiple agents

One criterion: the files to be touched must not overlap at all (see the "files to touch" column).

| Can split | Cannot split |
|---|---|
| Different modules, different screens, files that do not overlap | Touching the same file, even just one |
| A **read-only** checking agent running alongside an agent that writes code | Work that already has to wait for the result of another task |
| Turning requirements into tests for several modules at once | When there is no plan yet |

- Each agent that writes files gets its own worktree, per `superuser/references/code-extensions.md` section "handoff" (including how to handle uncommitted work).
- Every split-off agent receives: the IDs of the requirements it owns · the list of files it may touch · the test command · all of the iron rules (especially rule 3).
- Never let a split-off agent edit `BUILD-PLAN.md`. It reports back, and the main agent writes the one file.

## Signs the loop is breaking

| Symptom | What it really means |
|---|---|
| All tests green from the first round without ever being red | The tests test nothing |
| The number of tests grows faster than the number of requirements closed | Writing tests to make itself pass |
| One commit touches 15 files | Several requirements bundled, cannot be reverted when it breaks |
| The same item loops past 3 rounds | The requirement is ambiguous, not the code hard: settle the reading by research + a 3-agent vote, log its `D<n>`, run again |
| Nobody has updated `BUILD-PLAN.md` for 2 rounds | State is in the head, the next round will redo work |
| Numbers improve but people cannot use it (text off-screen, pale colours, input fields cutting words) | The loop is chasing the metric: see `metric-loop.md` guards |
| The remaining items can be fixed only by adding fake data or hiding content | The ceiling of the data has been reached: see `metric-loop.md` stop rules |

Anti-patterns: throwing the whole requirements document in one round · writing code first and tests after · guessing on an ambiguous requirement · editing a test to make it pass · parallel agents on the same file · claiming the UI matches without opening it · closing with no traceability table · faking data, hiding content or relaxing criteria to make numbers look good.

## Other skills to use together

`requirements-writing` (testable requirements) · `qa-docs` · `test-automation` (skeleton, framework, names, coverage) · `test-automation` (real browser) · `code-craft` · `fix-at-source/targeted-fix` (red test) · `git-and-review` · `workspace-rules/temp-file-discipline` · `qa-docs` → `references/test-evidence.md` item 5 and `test-automation` (oracle-and-mutation) for number-chasing loops · `handoff` · `superuser/status-report`.


---

# skill: diagrams

Use when a doc, slide, README or PR needs a diagram or figure

# diagrams — pick the tool by where the picture ends up, then draw one question per figure

> **One rule:** a diagram answers one question. If it answers two, draw two pictures. Choose the tool by the destination first: a delivered document or slide gets a designed figure, and a README or PR gets a quick Mermaid diagram.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| A named diagram type ("DFD", "swimlane", "use case", "class", "C4 container", "story map", "site map", "journey map", "roadmap", "mind map", "Wardley", "network"), or unsure which picture answers the question | [`references/diagram-catalog.md`](references/diagram-catalog.md): every type in software work, the question it answers, and the template to copy |
| "Figure for the SRS, BRD, slide or print", "designed diagram", "architecture picture with AWS or Kubernetes icons" | [`references/diagram-figures.md`](references/diagram-figures.md) (engines: [`references/engine-svg-python.md`](references/engine-svg-python.md), [`references/engine-mermaid.md`](references/engine-mermaid.md); one `references/layout-<type>.md` per template, listed in the template table of `diagram-figures.md`) |
| "Quick diagram for the README", "sequence or ER in the PR", "a flow in a code note" | [`references/software-diagrams.md`](references/software-diagrams.md) · other Mermaid types (class · journey · gitGraph · mindmap · timeline · C4 …): [`references/mermaid-catalog.md`](references/mermaid-catalog.md) |
| "Image or SVG in a Markdown doc", "ASCII art for a comment" | [`references/markdown-visuals.md`](references/markdown-visuals.md) (ASCII patterns: [`references/ascii-patterns.md`](references/ascii-patterns.md); SVG snippets: [`references/svg-snippets.md`](references/svg-snippets.md)) |

Icons: [`references/icons.md`](references/icons.md). Colour by domain: [`references/colour-by-domain.md`](references/colour-by-domain.md). Mistakes to avoid: [`references/pitfalls.md`](references/pitfalls.md). Mixing formats in one doc: [`references/combining-formats.md`](references/combining-formats.md).

## Steps every part shares

1. Write the one question the diagram answers. Put that question in the figure title as a conclusion, with one sentence under it saying what to look at.
2. Use the same words in the figure as in the document.
3. Use the colour of the source document's theme. Pick colours by meaning, not decoration.
4. Render the figure and look at it. A diagram that was never rendered is only text.
5. Run the checker for the tool used (`scripts/check-figure-source.py`, `scripts/check-figure-geometry.py` or `scripts/check-mermaid-theme.mjs`).

## Check before done

- Mermaid is not in a delivered document, slide or print file. It is only for drafts discussed in chat, or for a README or PR.
- Every Mermaid block has its theme line, and `fontFamily` sits outside `themeVariables`. Otherwise Mermaid silently falls back to its default font.
- Thai body and description text in a figure has a line height of at least 1.5 (headings at least 1.4), and no text box has a fixed height. Upper vowels and tone marks get cut otherwise.
- Wire labels sit beside their line, clear of other lines, bends, arrowheads and box borders (`scripts/check-figure-geometry.py` checks this), and the colour is neither pale nor loud ([`references/design-system.md`](references/design-system.md), "Colour strength").
- The figure reads at a glance ([`references/design-system.md`](references/design-system.md), "Readable first"): every box heading stands out by a soft fill rather than a frame, connectors turn with a slightly rounded corner, and units in one box line up.
- Frames are visible in a half-size render: border, fill step and shadow all present; spacing is on the 8px scale; no label closer than 8px to any border; no text wrapped inside a phrase.
- Someone who has never seen the system can answer the question the figure was drawn for.


## reference: ascii-patterns.md

# ASCII patterns

Worked ASCII examples for markdown docs · used by [SKILL.md](markdown-visuals.md) §3 · always wrap ASCII in a fenced code block so spacing is preserved

## Box-drawing characters

```
┌─────┐  ┏━━━━━┓  ╭─────╮  ┌╌╌╌╌╌┐
│     │  ┃     ┃  │     │  ╎     ╎
└─────┘  ┗━━━━━┛  ╰─────╯  └╌╌╌╌╌┘
 light    heavy   rounded   dashed
```

Corners: `┌ ┐ └ ┘` ‧ `┏ ┓ ┗ ┛` ‧ `╭ ╮ ╰ ╯`
Lines:   `─ │` ‧ `━ ┃` ‧ `═ ║`
Joins:   `├ ┤ ┬ ┴ ┼`
Arrows:  `→ ← ↑ ↓ ▲ ▼ ▶ ◀ ↔ ↕ ⇒ ⇐`
Dots:    `• · ◦ ● ○ ▪ ▫`

## Common patterns

**Layout sketch:**
```
┌─────────────────────────────────────┐
│ Header        [Search]      [👤]    │
├──────────┬──────────────────────────┤
│ Sidebar  │ Main content             │
│  • Item  │                          │
│  • Item  │  ┌────────────────────┐  │
│          │  │  Primary CTA       │  │
│          │  └────────────────────┘  │
└──────────┴──────────────────────────┘
```

**State machine:**
```
┌─────────┐  hover  ┌──────────┐  click  ┌─────────┐
│  REST   │────────►│ MAGNIFIED│────────►│ LAUNCH  │
└─────────┘◄────────└──────────┘◄────────└─────────┘
            exit               done
```

**Curve / chart:**
```
scale
 ↑
1.7│         ╱╲
1.4│       ╱    ╲
1.2│     ╱        ╲
1.0│___╱            ╲___
   └──────────┬──────────→ cursor X
         tile.Center
```


## reference: colour-by-domain.md

# Work domain → colour tone

Use this when the document has no `doc-theme` and no brand colour. Use the house default `#2A78D6`, mark it `(รอยืนยัน)` (to be confirmed), and carry on without stopping to ask. Put a tone from this table in the report so the user can choose later (the full order is in `diagrams` → `references/diagram-figures.md` item 5). Read the work's content first and write the `เนื้อหา:` brief per `design-gate/design-references` `references/content-to-theme.md` (plugin `superuser`); its section 3 has the fuller mood-and-colour table for every kind of work, and section 4 says what each colour tends to carry. This table is shared by both engines of `diagrams` and by every skill that draws figures.

| Domain | Suggested tone | Reason |
|---|---|---|
| Medical · health | Teal · green | Cleanliness, safety |
| Finance · banking | Dark blue · silver grey | Stability |
| Industry · factory | Amber yellow · steel grey | Machinery, warning |
| Education | Purple · light orange | Enthusiasm |
| Retail · food | Orange · pinkish red | Warmth, appetite |
| Government · law | Navy · oxblood | Formality |
| General software | Blue | Neutral default when there is no other context |


## reference: combining-formats.md

# Combining formats in one doc

Used by [SKILL.md](markdown-visuals.md) · a full design spec usually mixes formats.

The 6-part pattern for a design spec:

```
1. Inline SVG mockup of each UI state              ← "what it looks like"
2. Feature reference table                          ← "what it does"
3. ASCII layout sketch with measurements           ← "how it's positioned"
4. Mermaid state diagram                            ← "how it transitions"
5. ASCII / inline-SVG zoom curve                    ← "the math"
6. Acceptance criteria table                        ← "how we verify"
```

Don't force everything into one format. Each format is best at something different.


## reference: design-system.md

# Figure design system — details

## Contents
- [Readable first](#readable-first)
- [Figure header](#figure-header-from-item-3)
- [Size system](#size-system-example-values-from-item-4)
- [Frames and depth](#frames-and-depth)
- [Colour system](#colour-system-from-item-5)
- [Hand-drawn line icons](#hand-drawn-line-icons-from-item-6)
- [Fonts in figures embedded in a deck](#fonts-in-figures-embedded-in-a-deck-from-item-8)

The short rules are in `SKILL.md`.

## Readable first

These principles say what the reader must get, not exact values. Every number further down is a value of one figure the owner liked (Quanton E3, band version, 2026-12-07: "ผมชอบแบบนี้นะดูอ่านง่ายดี … ไม่ใช่เอา fixed นะ ขอให้เขียนกลางๆว่าควรมีหัวชัดเจน อ่านง่าย เส้นควรโค้งนิดหน่อยดูไม่แข็ง"). Start from those values, then adjust by eye for each figure while keeping these 7 principles.

1. **Headings are seen first.** The figure title states the conclusion, with one sentence under it saying what to look at. Each box heading stands out from its content by a soft fill of the box's own colour across the full width of the row, with no line drawn around it, and by text that is bolder and darker than the body. A frame around a heading is one more line for the eye to cross; a fill marks the heading without one. A pill behind the label alone scored lower than the full-width fill (fresh critic 2026-12-07: band 7/10, pill 6/10).
2. **One place to start.** One focal box is the strongest thing on the sheet, and every other box steps down in weight, so the eye knows where to begin. Two equally loud boxes leave the reader without a starting point.
3. **Lines that do not look stiff.** Connectors run vertically and horizontally and turn with a slightly rounded corner: round enough not to look rigid, small enough that the bend still reads as a corner. Lines stay quieter than text, and their labels sit beside the line, clear of other lines. No diagonals, free curves or sharp corners.
4. **Things in a box line up.** Units in one box share one icon size, their centres sit on one line per row, and their names sit on one baseline. Many units become a grid of equal columns, not a row of different widths.
5. **Colour goes in the small parts.** Big areas stay white or near-white; colour goes on icons, numbers and headings. Every colour means something, and the legend under the figure says what (colour system below).
6. **Clean line breaks.** Text in a box is short and breaks between words or phrases. No line starts or ends with a separator such as "·": let the line break do the separating. For HTML figures, `hideLineEdgeSeps` in `assets/figure-flow.html` does this when each separator is written as `<span class="sep">·</span>`; any other way to the same result is fine.
7. **Long text goes under the figure.** Notes, abbreviations and icon sources sit together below the figure, separated by a rule. Inside the figure keep only short names and labels.

Check at half size: a newcomer can read every heading, find the starting box and follow each line without hunting.

## Figure header (from item 3)

The logo goes before the figure title. Every template already has an `<img class="logo">` slot pointing at the project's `assets/logo/`; change only the file name. If the project has no logo yet, the slot disappears by itself, but note in the report that the logo is missing, because a figure without a logo always gets asked "โลโก้อยู่ไหน".

The reason is not looks. Architecture figures get copied into emails, slides and contracts, and then live on for a year. **A figure with no date is one nobody dares edit and nobody dares trust.**

The sub-title says "what the real thing is", not an expansion of the title:

```
ผิด: ภาพรวมระบบ Dr Screening
ถูก: เครื่องเดียวในห้อง Server ของโรงพยาบาล รันทุกบริการด้วย Docker Compose
```

## Size system: example values (from item 4)

The values of the E3 figure above. They are a starting point, not a rule: adjust by eye for each figure and keep the "Readable first" principles.

| Item | Value |
|---|---|
| Text | Figure title 30 · box title 16 · description 13.5 · group label 12 uppercase |
| Icon | Frame 66px · corner 18px · icon 29px · stroke 1.6px |
| Box | Corner 20px · 1px `#CBD2DC` border · nested corner 16px · fill steps `#FFF` → `#F7F8FB` → `#EEF1F6` (one step per nesting level, max 3 levels) · card shadow `0 1px 2px rgba(16,24,40,.06), 0 4px 12px rgba(16,24,40,.06)` · focus/host shadow `0 1px 2px rgba(16,24,40,.08), 0 8px 24px -4px rgba(16,24,40,.12)` (see "Frames and depth") |
| `.focus` box | 2px border in a dark shade of `--accent` · corner 22px |
| Connector | Vertical or horizontal only · right-angle bends with a slightly rounded corner (E3: about 11px in HTML; the SVG/Python engine draws 12–14) · no diagonal lines, no free curves, no sharp corners |
| Spacing | 8-grid: 16 inside cards and between cards · 24 min between frames · 32 between sections · 48 sheet edge · 64 hero gap · column gap = widest label + 48 (min 130) |

> **The icon frame must be big enough to be the unit's main mark.** In E3 that was 66px, where the figure started to look deliberate, not like a generated diagram.
> Much smaller (below about 56px there) and the icon becomes a small dot inside a big box, and the figure looks hollow.

## Frames and depth

Numbers here are inferred from design-system practice and the E3 figure (research 2026-12-06); no vendor gives official diagram-frame numbers. Render and look; not yet checked against the owner's render (ยังไม่ได้ตรวจ).

- **Three cues at once.** Separate every frame by border, fill step and shadow; never rely on one. Nest at most 3 levels (sheet, frame, card), one tone step each, so a card on a tinted group reads as raised. A 3:1 border (about `#949DAD`) would be too heavy for a hairline card (WCAG 1.4.11 asks 3:1 for graphic parts, w3.org, opened 2026-12-06), so fill step and shadow carry part of the separation.
- **Shadow.** Two layers, one light from the top left, tinted with the figure's navy `rgba(16,24,40,a)`, not pure black (Comeau, Designing Beautiful Shadows, opened 2026-12-06: black desaturates the background; keep one offset ratio, raise offset and blur as height rises). Fluent 2 elevation (opened 2026-12-06) pairs a sharp key shadow with a soft ambient one, which is what the two layers are. Level 1 (cards) and level 2 (host and focus frames) use the values in the Size table. Inner groups and tiles have no shadow, because stacked shadows on nested boxes turn grey. Layer alpha stays 0.06–0.12.
- **One focal frame, three weights.** Focus frame: 2px border in the accent, level-2 shadow, the only strongly coloured header (other box headings keep the soft fill of principle 1). Cards: 1px grey border, level-1 shadow. Groups: fill and 1px border, no shadow.
- **Group frames are solid, not dashed.** A dashed hairline frame is the flat look the owner rejected. Keep dashed for `planned` lines, and for cloud and deployment boundaries where the notation itself means "managed by the provider" or "logical" (region · zone · VPC · namespace · outside, per `layout-cloud.md` and `engine-svg-python.md`). The group name sits on the border in a white pill with 8px side padding.
- **Heading band in E3** (principle 1): a pale tint of the section colour with text in its dark shade, every pair at 4.5:1 or more (teal `#DCF1F4` with `#0B6472` · host `#E5EBF2` · neutral `#ECEEF2` with `#4A5466`). Owner 2026-12-07: "หัวมีไฮไลท์ แต่ไม่เป็นกรอบนะ แค่เป็นพื้นหลังให้รู้ว่าเป็นหัวข้อความ".

## Colour system (from item 5)

In the HTML templates, change `--accent` in `:root` in one place; the light and dark shades are computed from it. (In the SVG/Python engine, change `ACCENT` in `theme.py`.)

**Figure background follows the project's design.** Append `#accent=<main colour>&bg=<background colour>` to the file name to match the deck or app. A dark or light background both work. Every grey is computed from the background (currently available in `figure-flow.html`). Without `bg` you get a white background.

Exceptions that do not change with the brand:

- **Provider logo colours.** AWS orange and Azure blue must be their real colours, not our brand colour.
- **Structural grey.** Faint, but not below a floor: border ≥ `#CBD2DC`, nested fill one visible step (about 5% tint) from its parent. A frame you cannot see in a half-size render is too faint.

**Icon colour has 7 groups, and each group must mean something.**

| Class | Use for |
|---|---|
| `t-neutral` | People, devices, things outside the system, plain file storage |
| `t-edge` | Entry and exit points · gateway · API |
| `t-app` | Tools the user works with |
| `t-view` | Parts the user uses to view or read results |
| `t-data` | Database · backup |
| `t-alert` | Queues, work that can pile up, things that hurt when they break |
| `t-warn` | Things with conditions — licences, legal limits |

Every frame has a **light fill with a border in the same tone**, not a solid fill, because a solid colour pulls the eye away from the content.

**Colour strength: put it in the small parts and keep big areas white.** Owners reject both ends. Quanton 2026-12-06 figure E3 was "สีมันจืดไปหน่อย" (too pale), and the same day its flow figures with tinted lanes were "ดูฉูดฉาดไป เอากลับเป็นของเดิม" (too loud, rolled back). The redraw the owner was shown used the right column:

| Part | Pale (rejected) | Loud (rejected) | Works |
|---|---|---|---|
| Icon tile | about 5% tint, border barely visible | solid fill on every tile | 15–20% tint · 1.5px border in the tone · glyph in the tone's dark shade |
| Lines and arrowheads | `#9AA3B2` 1.6px (contrast 2.5:1) | coloured lines | `#5E6A7E` 2px (5.5:1) |
| Secondary text | `#7D8698` (3.7:1) | — | `#4A5466` (7.6:1) |
| Big areas (lanes · layers · cards) | — | 10% tint plus a coloured header bar | white, or a 5–6% navy tint with a 1px border `#CBD2DC` · cards get the level-1 shadow, never a coloured header bar · the one focal box gets a 2px border in its colour |
| Sheet background | white-grey with cards that do not lift (owner asked for a change) | — | plain white `#fff`: the cards lift by their hairline border and soft shadow, not by a tinted sheet (owner 2026-12-06 picked white over a cool tint) · no dot grid unless asked ([pitfalls.md](pitfalls.md)) |

Contrast ratios are against white, worked out with the WCAG 2.x formula on 2026-12-06. The tint percentages are the values of that one redraw, not a measured standard: start there and render.

If you want an 8th colour, you are using colour for looks, not for meaning.

**Colour by sub-project was tried and rejected.** Solid tiles in each sub-project's badge colour, text-only outside cards and no legend passed a fresh eye check on Quanton E3 (2026-12-06), but the owner preferred the 7 tinted groups above ("แบบเก่าสวยกว่า"). Use it only when an owner asks for it.

## Hand-drawn line icons (from item 6)

Hand-drawn line icons: `viewBox 0 0 24 24` · `stroke-width 1.6` · no fill · round line caps.
The shape must be readable at 24px, because detail beyond 3 strokes turns into a black blob.

## Fonts in figures embedded in a deck (from item 8)

  For a figure that will be embedded in a deck (`StageDeck` · `slide-deck`), move `"IBM Plex Sans Thai"` to the first position so the figure gets the same font as the deck body. A Word document uses the brand's Thai font and falls back to Tahoma if it is missing, per `document-design` → `references/branded-document-design.md` item 2; a figure inside it may use a different font.
  If the machine has none of them, the figure silently falls back to a font that places vowels in the wrong position, so **always render and look**.


## reference: diagram-catalog.md

# Diagram catalog — every diagram type in software work, the question it answers, and the template to start from

Open this when someone names a diagram type, or when you are unsure which picture answers the question. Each row says which template to copy. "Figure" = designed HTML template for delivered documents, slides and print ([`diagram-figures.md`](diagram-figures.md)). "Mermaid" = quick block for README, PR or chat ([`mermaid-catalog.md`](mermaid-catalog.md), [`software-diagrams.md`](software-diagrams.md)); never put Mermaid in a delivered document. "Engine" = Mermaid source rendered in house style by `assets/mermaid-engine/` ([`engine-mermaid.md`](engine-mermaid.md)).

Owner 2026-12-10: "ควรรู้จัก diagram ทั้งหมด หาแม่แบบไว้". Types used rarely in the owner's projects have no template of their own; their row names the closest template and the standard to follow.

**Contents:** [UML structure](#uml-structure) · [UML behaviour](#uml-behaviour) · [Architecture](#architecture) · [Data](#data) · [Process](#process) · [Product and UX](#product-and-ux) · [Project](#project) · [Other](#other) · [Standards](#standards)

## UML structure

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Class / domain model | Which things exist, what they hold, how they relate? | FSD · design note | Figure [`figure-class.html`](../assets/figure-class.html) ([layout](layout-class.md)) · Mermaid `classDiagram` |
| Object | What do real instances look like at one moment? | FSD example section | `figure-class.html`: underline `name : Class`, show values instead of types |
| Component | Which parts make up one container, and their interfaces? | Architecture doc | `figure-container.html` zoomed to C4 level 3 ([layout](layout-container.md)) |
| Composite structure | What parts sit inside one class at run time? | Rare | `figure-container.html`: parts as boxes inside one focus box |
| Package | How is the code grouped, and which group depends on which? | Developer guide | Mermaid `block-beta` or `flowchart` with subgraphs |
| Deployment | Where does the real thing run, and what is inside? | Architecture · ops handbook | Figure [`figure-template.html`](../assets/figure-template.html) ([layout](layout-deployment.md)) |
| Profile | Which stereotypes extend UML for this domain? | Rare | `figure-class.html` with `«stereotype»` labels |

## UML behaviour

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Use case | Who uses the system for what, and where is the boundary? | SRS · BRD | Figure [`figure-usecase.html`](../assets/figure-usecase.html) ([layout](layout-usecase.md)) |
| Activity | What steps happen, with decisions and parallel work? | FSD · SRS | Figure [`figure-swimlane.html`](../assets/figure-swimlane.html) (lanes = partitions) or [`figure-flow.html`](../assets/figure-flow.html) |
| State machine | Which states can one item be in, and what moves it? | FSD | Engine `stateDiagram-v2` |
| Sequence | Who calls whom, in what order, for one scenario? | FSD · API doc | Engine `sequenceDiagram` |
| Communication | Same as sequence, drawn as numbered links between objects | Rare | `figure-flow.html` (numbered ①–⑥ steps) |
| Timing | How do states change against a time axis? | Embedded or real-time work | `figure-roadmap.html` lanes as lifelines; or PlantUML timing outside house style |
| Interaction overview | Which sequences run in which order? | Rare | `figure-swimlane.html`, each step names its sequence figure |

## Architecture

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| C4 level 1 system context | Who outside does the system talk to? | BRD · SRS · ARCH | Figure [`figure-context.html`](../assets/figure-context.html) ([layout](layout-context.md)) |
| C4 level 2 container | Which apps and data stores make up the system? | ARCH | Figure [`figure-container.html`](../assets/figure-container.html) ([layout](layout-container.md)) · Mermaid `C4Container` |
| C4 level 3 component | What is inside one container? | ARCH (only for complex containers) | `figure-container.html` zoomed in (see its layout) |
| C4 level 4 code | Classes inside one component | Generated from code when needed | `figure-class.html` |
| Cloud architecture | Which cloud services are used? | ARCH · quote | Figure [`figure-cloud.html`](../assets/figure-cloud.html) ([layout](layout-cloud.md)) · Mermaid `architecture-beta` |
| Network topology | Which zones, firewalls and links connect the machines? | ARCH · security review · ops | Figure [`figure-network.html`](../assets/figure-network.html) ([layout](layout-network.md)) |
| Message or event flow | What does one order or message pass through? | FSD · ARCH | Figure [`figure-flow.html`](../assets/figure-flow.html) ([layout](layout-flow.md)) |
| ArchiMate (enterprise layers) | How do business, application and technology layers link? | Enterprise architecture only | `figure-container.html` with three layer bands; notation per ArchiMate ([Standards](#standards)) |

## Data

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| ER / database schema | Which tables exist and how do keys link them? | ARCH · data dictionary | Engine `erDiagram` (physical schema: add column types) |
| Data flow diagram (DFD) | Where does data come from, where is it stored, which process changes it? | SRS · threat model (`security-audit`) · PDPA records | Figure [`figure-dfd.html`](../assets/figure-dfd.html) ([layout](layout-dfd.md)) |
| Data lineage | Which sources and jobs produce this report field? | Data platform docs | `figure-dfd.html` read left to right, or `figure-flow.html` |
| Threat model | Where does data cross a trust boundary, and what can go wrong there? | Security review | `figure-dfd.html` with trust boundaries; threats listed by `security-audit` |

## Process

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Flowchart | What are the steps and decisions of one task? | Any | Figure [`figure-flow.html`](../assets/figure-flow.html) · Mermaid `flowchart` |
| Swimlane / BPMN | Who does which step across departments? | BRD as-is and to-be · SOP | Figure [`figure-swimlane.html`](../assets/figure-swimlane.html) ([layout](layout-swimlane.md)) |
| As-is / to-be | What changes between today's process and the new one? | BRD | Two `figure-swimlane.html` figures with the same lanes, changed steps marked |
| Value stream map | Where does time go between request and delivery? | Process improvement | `figure-swimlane.html` with a time row under the steps |
| Decision tree | Which answer follows from which conditions? | Rules · support guides | Mermaid `flowchart` or `figure-mindmap.html` read left to right |

## Product and UX

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| User journey map | What does the user do, feel and get stuck on at each stage? | Product brief · UX spec | Figure [`figure-journey.html`](../assets/figure-journey.html) ([layout](layout-journey.md)) · Mermaid `journey` |
| User story map | Which stories belong to which activity, and which release? | Product backlog · plan | Figure [`figure-storymap.html`](../assets/figure-storymap.html) ([layout](layout-storymap.md)) |
| Site map / screen map | Which screens exist and how are they grouped? | UX spec · FSD | Figure [`figure-sitemap.html`](../assets/figure-sitemap.html) ([layout](layout-sitemap.md)) |
| Wireframe · mockup · screen flow | What does each screen look like and where does it lead? | UX spec | Skill `ui-craft` (`mockup/<Project>-mockup.html`) |

## Project

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Gantt | Which task runs when, and what depends on what? | Project plan | Engine `gantt` |
| Timeline / roadmap | What ships in which period, per stream? | Plan · proposal | Figure [`figure-roadmap.html`](../assets/figure-roadmap.html) ([layout](layout-roadmap.md)) · Mermaid `timeline` |
| Dependency graph | Which piece must finish before which? | Plan · build order | Mermaid `flowchart LR` |
| Kanban board | What is in progress right now? | Status page | Mermaid `kanban` |
| RACI | Who is responsible, accountable, consulted, informed? | Plan | A table in the document, not a diagram |
| Burndown · velocity | Is the work on pace? | Status report | Skill `dataviz` or Mermaid `xychart-beta` |

## Other

| Type | Answers | Typical document | Start from |
|---|---|---|---|
| Mind map | What topics hang off one subject? | Workshop notes · scope talk | Figure [`figure-mindmap.html`](../assets/figure-mindmap.html) ([layout](layout-mindmap.md)) · Mermaid `mindmap` |
| Fishbone (cause and effect) | Which causes lead to one problem? | Postmortem (`incidents-and-monitoring`) | `figure-mindmap.html` with cause groups as branches |
| Wardley map | Which parts are commodity and which are our edge? | Strategy · build-or-buy | Figure [`figure-wardley.html`](../assets/figure-wardley.html) ([layout](layout-wardley.md)) |
| Git branching | How do branches split and merge? | Developer guide | Mermaid `gitGraph` |
| Sankey | How does a quantity split along paths? | Report | Skill `dataviz` (Mermaid `sankey-beta` 12.4.1 rejects Thai labels, tested 2026-12-10) |
| Quadrant | Where do items sit on two axes (effort and value)? | Prioritising | Mermaid `quadrantChart` |
| Block | Which blocks make up a system, at a glance? | README | Mermaid `block-beta` |
| Packet | Which bits and bytes make up a message? | Protocol spec | Mermaid `packet-beta` |
| Requirement | Which requirement is met or verified by what? | Traceability | Mermaid `requirementDiagram`; a delivered document uses a table |

## Standards

Follow the official notation when a reader may know it. Links checked 2026-12-10:
- C4 model: <https://c4model.com/diagrams> (opened)
- ArchiMate 3.2: <https://pubs.opengroup.org/architecture/archimate32-doc/> (opened)
- Wardley mapping: <https://learnwardleymapping.com/> (opened)
- Mermaid diagram types: <https://mermaid.js.org/intro/> (opened)
- PlantUML timing and ArchiMate syntax: <https://plantuml.com/timing-diagram> · <https://plantuml.com/archimate-diagram> (opened; PlantUML output is not house style)
- UML 2.5.1 and BPMN 2.0.2 (OMG): <https://www.omg.org/spec/UML/2.5.1> · <https://www.omg.org/spec/BPMN/2.0.2> (the site refused automated fetches on 2026-12-10, so not opened)

Each `layout-*.md` names the notation source its template follows.


## reference: diagram-figures.md

<!-- merged from skill `diagram-figures` on 2026-11-27 · description was: Use when a document or slide needs a designed diagram -->
# Diagram Figures — designed figures (HTML template → PNG) for documents, slides and print

> **One rule:** the figure's main colour = the project's main colour. Look for it in the order in step 5. Only if nothing is found, use the house palette `#2A78D6` from `design-gate/parts/polished-document-style/references/theme-colors.md` ("ค่าตั้งต้นประจำบ้าน", the house default).

> **Pre-work gate (every time):** read the owner's theme → search live for a reference → 3 genuinely different directions → check `design-gate/no-ai-look` before sending. Follow the section "ด่านก่อนลงมือ" (pre-work gate) of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts; the search finds this piece's structure). Close the work with a line `ด่านก่อนลงมือ:`.

## Use when
- A figure in a work document (business plan · process chart · research summary · BRD · SRS · ER diagram) or any figure that must look designed: client proposals · slides · print · sign-off documents, including cloud diagrams with real logos.
- The same style generated from data or code (re-issued when data changes, coordinates on a grid) → SVG/Python engine, [`engine-svg-python.md`](engine-svg-python.md).
- Dozens of Mermaid blocks (sequence · state · ER · gantt) going into Word or PDF as hand-drawn-looking figures → Mermaid engine, [`engine-mermaid.md`](engine-mermaid.md).

Not for: a quick diagram in a README · Pull Request · code note → `software-diagrams.md` (plugin `software-development`; for logos in a repo use its `diagrams` library) · how to embed a figure in markdown → `markdown-visuals.md`. Anything read by people outside the team → this skill. This skill costs time (several rounds of fixes per figure), so skip it for in-team figures.

## Steps
1. **Answer 3 questions first.** Where does the figure go (slide 16:9 · A4 page · screen)? Set `.sheet{width:...}` to match: slide 1600px · A4 portrait 1240px · A4 landscape 1750px. Who reads it (non-technical client → box names in Thai; technical team → real service names)? What single question does it answer (1 figure, 1 question)?
2. **Copy one template from `assets/` and edit it; never write your own.** All share colours, sizes, fonts and the line-drawing script.

   | Question the figure answers | Template | Details |
   |---|---|---|
   | Who outside does this system, shop or organisation talk to? (top-level overview, C4 level 1) | [`figure-context.html`](../assets/figure-context.html) | [layout-context.md](layout-context.md) |
   | Where is the real thing, and what is inside? (departments · places · machines; deployment) | [`figure-template.html`](../assets/figure-template.html) | [layout-deployment.md](layout-deployment.md) |
   | Which cloud services are used? (real AWS · Azure · Google Cloud logos) | [`figure-cloud.html`](../assets/figure-cloud.html) | [layout-cloud.md](layout-cloud.md) |
   | What does 1 item (message · order · money) pass through, in what order? (numbered ①–⑥, user → channel → internal → external) | [`figure-flow.html`](../assets/figure-flow.html) · [example](../assets/figure-flow-example.png) | [layout-flow.md](layout-flow.md) |
| Which apps and data stores make up the system? (C4 level 2; zoom to level 3 component) | [`figure-container.html`](../assets/figure-container.html) | [layout-container.md](layout-container.md) |
| Where does data come from, where is it stored, and where does it cross a trust boundary? (DFD · threat model) | [`figure-dfd.html`](../assets/figure-dfd.html) | [layout-dfd.md](layout-dfd.md) |
| Which zones, firewalls and links connect the machines? (network topology) | [`figure-network.html`](../assets/figure-network.html) | [layout-network.md](layout-network.md) |
| Who does which step across departments? (swimlane · BPMN-lite · activity · as-is/to-be) | [`figure-swimlane.html`](../assets/figure-swimlane.html) | [layout-swimlane.md](layout-swimlane.md) |
| Who uses the system for what, and where is the boundary? (use case) | [`figure-usecase.html`](../assets/figure-usecase.html) | [layout-usecase.md](layout-usecase.md) |
| Which things exist, what they hold, how they relate? (class · domain model) | [`figure-class.html`](../assets/figure-class.html) | [layout-class.md](layout-class.md) |
| What does the user do, feel and get stuck on at each stage? (user journey map) | [`figure-journey.html`](../assets/figure-journey.html) | [layout-journey.md](layout-journey.md) |
| Which stories belong to which activity and release? (user story map) | [`figure-storymap.html`](../assets/figure-storymap.html) | [layout-storymap.md](layout-storymap.md) |
| Which screens exist and how are they grouped? (site map · screen map) | [`figure-sitemap.html`](../assets/figure-sitemap.html) | [layout-sitemap.md](layout-sitemap.md) |
| What ships in which period, per stream? (timeline · roadmap) | [`figure-roadmap.html`](../assets/figure-roadmap.html) | [layout-roadmap.md](layout-roadmap.md) |
| What topics hang off one subject? (mind map · fishbone) | [`figure-mindmap.html`](../assets/figure-mindmap.html) | [layout-mindmap.md](layout-mindmap.md) |
| Which parts are commodity and which are our edge? (Wardley map) | [`figure-wardley.html`](../assets/figure-wardley.html) | [layout-wardley.md](layout-wardley.md) |

   Any other type (sequence · state · ER · Gantt · UML types without a template): [`diagram-catalog.md`](diagram-catalog.md) says what to start from.

3. **Header needs all 6 parts:** project logo (`<img class="logo">` → the project's `assets/logo/`; if there is none, say so in the report) · title · 1-line sub-title (what the real thing is, not an expansion of the title) · figure number · version and date · owner. Wrong/right sub-title example: [`design-system.md`](design-system.md), "Figure header".
4. **Sizes.** Sizes, spacing and corners are already in `:root` of `assets/figure-template.html`; do not set new values in your figure; change tokens in the shared template or theme file so the whole set follows. Icon frame ≥ 66px (below 56px looks hollow). Connectors vertical or horizontal only, bent with rounded corners; no diagonals. Full table: [`design-system.md`](design-system.md), "Size system" (open when adjusting or writing a template). Text size follows the placed size: for a figure placed in an A4 document, smallest text after placing must be ≥ 7 pt → `minimum px = 0.247 × canvas width(px) ÷ placed width(cm)` (2000px canvas: 29px on a 17 cm page, 20px on 25.7 cm). Make boxes wide enough that Thai names are not cut mid-word. In-document version uses `?embed=1` (hides header); aspect ratio width ÷ height ≥ 1.46 for a landscape page; one `figure-theme.css` for the whole set.
5. **Colour.** Stop at the first hit:
   1. `doc-theme` in the project's documents (`design-gate/polished-document-style`, section "ธีมของเอกสาร").
   2. The project's brand colour: `--primary` · `--brand` · `--accent` in CSS · `primary` in Tailwind / UI theme · `colorPrimary` in a mobile app · brand kit · logo. Read the background colour from the same places (`--background` · `--bg` · dark or light mode), because figures follow the project's design.
   3. Nothing yet → search live per `design-gate/design-references` (plugin `superuser`), type `document`, then extract colours from the chosen work. Use the stored colour library only if live search is not possible.
   4. Live search not possible → use `#2A78D6`, write `(รอยืนยัน)` in the report, carry on without asking, and list a tone from [references/colour-by-domain.md](colour-by-domain.md) for later.

   Never use a colour from an example or reference image. In HTML templates change `--accent` in `:root` (SVG/Python: `ACCENT` in `theme.py`); background that follows the project → append `#accent=<main colour>&bg=<background colour>` to the file name. The 7 icon colour groups (`t-neutral` · `t-edge` · `t-app` · `t-view` · `t-data` · `t-alert` · `t-warn`) and provider/structural exceptions: [`design-system.md`](design-system.md), "Colour system". An 8th colour means colour is used for looks. The main colour must show across the whole figure, with 1 `.focus` card (brand border), a 6px main path and thin grey secondary lines; the glow on them belongs only to a figure set whose owner approved the dot-grid look. Full rules: [`focal-point-and-layout.md`](focal-point-and-layout.md).
6. **Icons.** If an official icon exists (AWS · Azure · Google Cloud · Kubernetes · most open-source tools), use it from `assets/icons/` (205 selected) or `python assets/find-icon.py <name>`; groups, commands, licences in [references/icons.md](icons.md). If not, or it is our own system, draw a line icon (`viewBox 0 0 24 24` · `stroke-width 1.6` · no fill · round caps · readable at 24px, max 3 strokes of detail) and footnote that it is not an official logo (the template has this line). Never mix official and hand-drawn icons in one figure. Never use a logo so that it looks like the provider endorses it.
7. **Wires.** Same column → down arrow `.down`. Across columns → the `WIRES` list at the end of the file (`{from, fs, to, ts, tp, label}`); the script draws after layout; never write fixed coordinates. Vertical or horizontal only, rounded bends via `elbow()` (use `mx` when lines share a channel). A label sits beside its line in the gap (`side`), never on a bend, a second line or a box border, and at least 8px clear of each; the gap is wider than the label plus 48px (longer → raise `gap` of `.stage`). Two labels in one gap: set `lp` 0.3 and 0.7 so each has its own stretch. Request and response are two lines, not a double arrow (Azure Well-Architected, opened 2026-12-06). At most 5 cross-column lines per figure, to the smallest correct box. A label says what flows (`HTTPS 443`), not `เชื่อมต่อ`; no label if nothing to say; a not-yet-real connection uses `planned:true` with a footnote. Code example: [`wires.md`](wires.md) (open when writing `WIRES`).
8. **Layout of process and team charts.** Read top to bottom, 1 level per tier (left to right only with a time axis). Middle element (`.focus`) in the centre, whole figure centred. Same-level things in one frame and one row, with a group name on the border; frame has a solid 1px border and a one-step tinted fill; equal card height; see [`design-system.md`](design-system.md) "Frames and depth". One line into a frame if all boxes receive the same thing. Line channels outside frames. Bends are curves (~12px radius), cards 16px corners, frames 20px. Every box has a name and a 1-line description. Details: [`focal-point-and-layout.md`](focal-point-and-layout.md).
9. **Thai.** Headings `line-height` ≥ 1.4, body and descriptions ≥ 1.5, and never a fixed height on a text box (upper vowels and tone marks get cut). Description text ≥ 12px. Thai has no word spaces, so put `<br>` yourself in long text, and never break inside words like ทีละ · สต็อก · ร้านค้า · เช็ก (`white-space:nowrap`). Wrap every phrase between `·` in nowrap; the only break points are ` · ` and spaces. Column width = longest nowrap phrase + 32 padding + 66 tile + 16 gap. After render, assert `scrollWidth <= clientWidth` for every text node and no heading above 1 line unless planned. Font order `"Noto Sans Thai","IBM Plex Sans Thai",Tahoma,Loma` is set in the templates; if the machine has no Thai font vowels land wrong, so always render and look.
10. **Render and look. Never skip.**
    ```bash
    pip install playwright && playwright install chromium
    cp <skill>/assets/render-figure.py docs/figures/render.py     # first time in the project
    python docs/figures/render.py                  # every figure in docs/figures/src/ → docs/figures/*.png + docs/figures/doc/*.png
    python docs/figures/render.py arch-01 --min-px 20             # chosen figures · smallest text by placed size (step 4)
    python assets/render-figure.py figure.html figure.png 2       # single file (slide · trying a direction)
    python scripts/check-figure-geometry.py docs/figures/src     # exit 0 = pass: diagonals, square corners, overlapping labels, lines over text
    python scripts/check-figure-source.py docs/figures/src       # every figure starts from this skill's skeleton
    ```
    Always use multiplier 2 (1 is blurry when enlarged). Folder mode makes 2 versions per figure (full + `?embed=1`) and checks text smaller than `--min-px`, wrapped names or labels, overflow, overlapping labels: `problems: 0` and exit 0 = pass. Keep `render.py` at `docs/figures/render.py` next to `src/`, never in `_to_delete/` or a scratchpad; never delete `docs/figures/src/` (.png files are only output). Send the client a PNG; keep the HTML source in the repo.
11. If a figure comes out wrong (missing arrowhead, line to the wrong box, missing Thai vowels, label over a box), open the symptom → cause → fix table [references/pitfalls.md](pitfalls.md) before fixing it yourself.
12. **When the owner points at a version they like, start from that version.** Change only what the owner named, keep what they liked, and send 2–3 options that differ in how the frame is drawn (border, fill step, shadow), not a full redraw. A full redraw loses what they liked (owner 2026-12-06: "รูปที่สร้างใหม่มันดูไม่สวย ผมว่า 2026-12-06_08-55-18.png ดีแล้วนะ ลองปรับอีกนิด"). Turn short feedback words into concrete changes with `design-gate/design-references` `references/feedback-to-change.md`.
13. Run `design-gate/no-ai-look` item 3 (for HTML, run its script; also eye gate 3.2; 0 findings from the script is not yet a pass). Hand-off by medium: slide → `slide-deck` · Word / PDF → `document-design` · SRS → `requirements-writing` · app screens → `ui-craft`.

## Check before done
- [ ] Every cross-column wire has an arrowhead; no line crosses a box or text; labels sit beside their line, clear of other lines, bends and box borders.
- [ ] Frames are visible in a half-size render: border, fill step and shadow all present; spacing is on the 8px scale; no label closer than 8px to any border; no text wrapped inside a phrase.
- [ ] Colour is neither pale nor loud ([design-system.md](design-system.md), "Colour strength").
- [ ] Thai text complete (no missing vowels or tone marks, no word cut mid-word).
- [ ] Exactly one `.focus` box; header has all 6 parts; logo shows; figure has a date and owner.
- [ ] Shrunk to 25% width, you can still tell what is where.
- [ ] Smallest text converted to pt at the placed size is ≥ 7 pt.
- [ ] Someone who has never seen the system can answer the original question.
- [ ] Icons are all official or all hand-drawn; no diagonal lines or sharp corners.
- [ ] The line `ด่านก่อนลงมือ:` closes the work.

## References
- [`focal-point-and-layout.md`](focal-point-and-layout.md) — open when styling a figure, laying out a process chart, or sizing for a placed page
- [`design-system.md`](design-system.md) — open for header example, size table, colour groups
- [`colour-by-domain.md`](colour-by-domain.md) — open when the colour step falls to the house palette
- [`icons.md`](icons.md) · [`wires.md`](wires.md) · [`pitfalls.md`](pitfalls.md) — open for icons, `WIRES` code, a wrong-looking figure


## reference: engine-mermaid.md

# Mermaid → right-angle figures with rounded corners

Route 3 of `diagrams`. Use it when a document has dozens of Mermaid blocks (sequence · state · ER · gantt) and must be delivered as a Word or PDF file that looks designed.
An image drawn by Mermaid itself has free-curved, diagonal lines and colours that do not match hand-drawn figures. This engine reads the original blocks and redraws them with the same rules as the HTML templates.

## What you get

- Vertical or horizontal lines only, bent with rounded corners (radii are in `theme.py`: `WIRE_R` 12 · box `BOX_R` 10)
- Line labels are white with a light border, and a checker makes sure no label overlaps a box or a line
- The one main box is a dark card with a gradient border, matching the `.focus` box
- Layout is done by ELK (`elkjs`, layered + orthogonal), so you do not place coordinates yourself

## Use

1. Copy the folder `assets/mermaid-engine/` to `docs/figures/src/gen/`
2. Edit `figures.json`:
   - `prefix` is the project name exactly as the line `ชื่อโปรเจกต์` under "กติกา" in `.claude/superuser/CONTEXT.md` (`workspace-rules/document-naming` section 2), such as `Capit` → `Capit-arch-er.png`
   - `drafts` is the folder of `.md` files that hold Mermaid blocks
   - `skip` is the blocks that already have a hand-drawn figure
   - `captions` replaces captions generated from headings
3. Edit `theme.py`: make `ACCENT` and `SECOND` match the project's `doc-theme`, and `MEASURE_FONTS` must point at real font files on the machine
4. Run `python build.py`. You get `docs/figures/<prefix>-<file>-m<N>.png` and `map.md`, which says which block became which file
   - If `elkjs` is not installed yet, `elk.py` installs version 0.9.3 into the configured `node_modules` folder by itself
5. Always check the output:
   - A `PROBLEM` line means a diagonal line, an overlapping label, or an unreadable block. Do not deliver while any such line remains
   - Open and look at at least 1 figure of each type

## Limits

- Works for 4 types: `sequenceDiagram` · `stateDiagram-v2` · `erDiagram` · `gantt`. Draw a flowchart as an HTML template (item 2 of SKILL.md), because flowcharts are the figures people read most
- The figure is 1240px wide to fit a portrait A4 page. If a figure has more than 7 participants, the text gets small; split the figure or put it on a landscape page


## reference: engine-svg-python.md

# SVG/Python engine — figures generated from data or code

Route 2 of `diagrams`. Use it instead of the HTML skeleton when a figure must be generated from data or code. Examples: several figures that must be re-exported every time the data changes, or a figure where you control every position on a grid with right-angle lines and rounded corners.
Python writes the SVG onto the grid, then renders it to PNG. Icons and logos come from the same library as the HTML skeleton ([icons.md](icons.md)).

The cost is time, because 1 figure takes several rounds of fixes. So use it only for figures that people outside the team will see, and see repeatedly.

> **Main colour = the project's main colour.** Find it in the order given in `diagrams` → `references/diagram-figures.md` section 5 (colour system), then put it in `ACCENT` in `theme.py`. Use the house colour `#2A78D6` only when that order finds nothing at all.

---

**Contents**
- [0 · Colour comes from the work — do not stop to ask](#0--colour-comes-from-the-work--do-not-stop-to-ask)
- [1 · Order of work](#1--order-of-work)
- [2 · File layout](#2--file-layout)
- [3 · Rule 1 — grid first, lines after](#3--rule-1--grid-first-lines-after)
- [4 · Connector lines](#4--connector-lines)
- [5 · Labels on lines — only two roles](#5--labels-on-lines--only-two-roles)
- [6 · Zones](#6--zones)
- [7 · Icons and logos](#7--icons-and-logos)
- [8 · Rendering](#8--rendering)
- [9 · Check loop — do not skip](#9--check-loop--do-not-skip)
- [10 · Constants that work](#10--constants-that-work)
- [11 · Legend bar](#11--legend-bar)
- [Abbreviations](#abbreviations)

## 0 · Colour comes from the work — do not stop to ask

**If the source document already declares a `doc-theme`, use that value and do not ask again.**
(See `design-gate/polished-document-style`, section "Document theme".) If there is none yet, follow the steps below, then write the result back into `doc-theme`.

**No brand colour → follow the order in `diagrams` → `references/diagram-figures.md` section 5:** use the house value `#2A78D6`, write `(รอยืนยัน)` (awaiting confirmation) in the report, and carry on without stopping to ask.
Put a tone suggested from the content, using the table in [colour-by-domain.md](colour-by-domain.md), in the report so the user can choose later.

Put **one main colour** in `ACCENT` in `assets/svg-engine/theme.py`. All light and dark shades
are computed from it with `tint()`, so the drawing code has no other colour hard-coded.

The only colour not tied to `ACCENT` is `EXCEPT_HUE`, for the "exception" label. It must always differ from the main colour.
If the main colour is already orange, change `EXCEPT_HUE` to another contrasting colour.

---

## 1 · Order of work

1. Read all existing diagrams first, then ask **what question this figure answers**. 1 figure answers 1 question.
2. Pick the colour by section 0 (no colour → house value + `(รอยืนยัน)`).
3. **Place every box on the grid before drawing any line.** This is the most important step. See section 3.
4. Finish `theme.py` and `ref.py` first, then write the figure file.
5. **Render, then open the image file and look at it.** Checking that the script ran without errors is not enough.
6. Once the figure is clean, write it to the target folder. Move the old figure to `_to_delete/`.

---

## 2 · File layout

```
architecture/
  01-system-context.png      ← output; the number prefix follows reading order
  _src/
    theme.py                 ← all colours — edit here only
    ref.py                   ← visual language: zones, units, lines, labels, legend bar
    render.py                ← SVG → PNG with Playwright at 2x
    d01.py … dNN.py          ← one file per figure; layout only
    logos/                   ← product logos + colors.json
```

Copy the whole folder [`assets/svg-engine/`](../assets/svg-engine/) to `_src/` and start from there. [`d01.py`](../assets/svg-engine/d01.py) is a sample figure that really renders.

---

## 3 · Rule 1 — grid first, lines after

Diagonal lines are hard to read, and bending the lines afterwards does not help. **Fix the positions.**

```python
CA,CB,CC,CD,CE,CF = 178,452,678,896,1080,1312   # columns
R1,R2,R3          = 288,458,624                  # rows, spaced ~170 apart
```

Every box sits on an intersection of a column and a row, and none strays off the grid.
When all points sit on the same lines, the connectors are right-angled by themselves with no bending.

### Midpoint rule

A node that receives from several paths must sit **midway between those paths**, not stick to one row.
If it also sends on to several paths, it must sit midway between the outgoing paths too.

Use **one merge point and one split point** so the lines are symmetric.

```python
RM = (R1+R2)//2      # Nginx sits midway between the two incoming rows
J1, J2 = CB-74, CB+86

flow([(CA+34,R1),(J1,R1),(J1,RM),(CB-30,RM)])   # enters from above
flow([(CA+34,R2),(J1,R2),(J1,RM),(CB-30,RM)])   # enters from below
flow([(CB+30,RM),(J2,RM),(J2,R1),(CC-30,R1)])   # leaves going up
flow([(CB+30,RM),(J2,RM),(J2,R2),(CC-30,R2)])   # leaves going down
```

### Wiring channels

A line that must cross the grid **must not run over a row that holds boxes.** Reserve separate channels for it.

```python
TB = 238        # top channel — at least 36 from the zone edge
MB = R3-48      # middle channel — between rows
```

---

## 4 · Connector lines

All lines are right-angled, with corners rounded at radius 14. This makes the figure look much more refined without losing clarity.
`ref.flow(pts, dashed=False, arrow=True)` computes the rounded corners itself.

**The arrowhead must end at the icon edge, not at the name label.** For example `CD-30` when the icon is 46 wide.

---

## 5 · Labels on lines — only two roles

| Role | Colour | Use for |
|---|---|---|
| Normal | light shade of `ACCENT` | what normally flows along the line |
| Exception | `EXCEPT_HUE` | a path that does not pass the front gate · special cases |

**A figure may have only one exception label.** If there are 2 or more, no label really stands out.

A label says **what flows through**, such as `SQL` `/api/` `DICOM 11112`, not `เชื่อมต่อ` (connect).

---

## 6 · Zones

A zone is a frame with a very light fill. Its name label is a white capsule that straddles the border and has a coloured dot in front.

```python
zone(x, y, w, h, "ห้อง Server ของโรงพยาบาล", "physical")
```

| Type | Line | Meaning |
|---|---|---|
| `physical` | solid | A real physical boundary: room, building, machine |
| `logical` | dashed | A logical boundary: Docker Compose · namespace · VPC |
| `outside` | dashed | Outside the system we look after |

The reader sees at once which one physically exists. Nest zones no more than 3 levels deep.

---

## 7 · Icons and logos

Icons **float on the background with no frame and no tile.** The name and description sit below the image.

```python
unit(cx, cy, "Nginx", "ประตูเดียวที่เข้าระบบได้", slug="nginx")
#  logos/<slug>.svg exists → use the real logo, filled with the colour from colors.json
#  does not exist         → use a line symbol of our own design
```

Values that work: icon 46 · name 11.5 bold, placed `size/2+20` from the centre · description 10, placed `size/2+35` from the centre.

Take logos from this skill's icon library ([icons.md](icons.md)). Run `python assets/find-icon.py --group brands <name>` from the `diagrams/` folder, then `--copy` the result into `_src/logos/`.
Simple Icons gives single-colour SVG with `viewBox 0 0 24 24` and comes with `colors.json`, which holds each brand's official colour code.

### Trademarks — do not skip

- A logo belongs to its owner. You may use it to refer to the product itself in the diagram,
  but **do not alter its shape, do not stretch or squash it, and do not make it look as if the owner endorses the figure.**
- If a product has no logo file, use a symbol instead, and **name that product in the note under the figure.**
- Do not download new logos on your own. Use the set that exists, or have the user get them from that project's brand page.

---

## 8 · Rendering

```bash
pip install playwright && playwright install chromium
python render.py d01.svg ../01-architecture.png 1400 860
```

Always render at 2x, because 1x gives a blurry image when enlarged on a slide.

Thai text needs a Thai font on the machine that renders, declared in the `font-family` of `<svg>`.
**Do not use Python Imaging Library (PIL) to draw mixed Thai and English text**, because it produces square boxes in place of letters.

---

## 9 · Check loop — do not skip

Render → open the image and look → fix → render again, until it is clean.
**These 6 problems come up every time. Check them in every round:**

1. **A label on a line covers an icon or a name.** Move it to the midpoint of the longest segment, or onto the stub.
2. **A line leaving an icon cuts through its own description.** Start the line at `cy+58`, not `cy+32`.
3. **A zone edge cuts the description of the bottom row.** The zone's bottom edge must be ≥ `R_bottom + 58 + 24`.
4. **Zone caption text sits on the border.** Merge it with the name into one capsule.
5. **An arrowhead ends at the name label, not the icon.** Make it end at the icon edge.
6. **Text overflows its frame.** Thai 11.5px ≈ 6.0 px/char · heading 15px ≈ 7.5 px/char.
   If space is short, cut words. **Do not shrink the font.**

---

## 10 · Constants that work

```
width 1400 · margin 56
centred title 22 · subtitle under title 12.5
unit name 11.5 bold · description 10 · label on line 10.5
connector 1.6 · zone border 1.4 · corner radius 14 · label height 21
```

---

## 11 · Legend bar

Every figure ends with a single bar that says what each kind of frame means and where the 2 label colours differ.
After it come 2–4 lines of notes. These include the trademark line and references to other related figures.

---

## Abbreviations

- **SVG** — Scalable Vector Graphics
- **PNG** — Portable Network Graphics
- **PIL** — Python Imaging Library


## reference: focal-point-and-layout.md

# Focal point, layout of process charts, placed size · diagram-figures

Open when you build or restyle a figure and need the full rules behind the short lines in `diagram-figures.md`.

## Placed size, two versions, one theme file

- **Text size depends on where the figure will be placed, not on the canvas.** A figure placed in an A4 document must be worked back from the placed size: the smallest text after placing must be ≥ 7 pt → `minimum px = 0.247 × canvas width(px) ÷ placed width(cm)`. A 2000px canvas on a 17 cm portrait page = 29px; on a 25.7 cm landscape page = 20px. After enlarging the font, boxes must be wide enough that Thai names are not cut mid-word.
- **2 versions from one source file:** the full version (all 6 header parts, for standalone or slide use) and the in-document version (`?embed=1` hides the header because the document's caption already says it; a repeated header makes the figure smaller and cluttered). Make the aspect ratio wide enough to fill a landscape page (width ÷ height ≥ 1.46).
- **The whole set of figures uses one CSS file** (`figure-theme.css` next to the source files) that pulls colour, font and logo from the project's identity (`assets/logo/` · mockup tokens). Change it in one place and every figure follows.
- **The beauty gate for figures** runs together with the beauty gate for documents (`document-design` → `references/branded-document-design.md` step 2): main path is a solid line in the strong colour · secondary lines grey · a legend · flow order numbered when there are more than 3 steps.

## Colour weight

Limit the number of colours, not the weight of colour. The main colour must be visible across the whole figure, not only in the header bar. Labels that must be found fast (step number · owner · status) use a solid fill · card headers are plain text with the icon tile beside them; only the `.focus` frame gets a coloured tab (a full-width band is rejected as loud, [design-system.md](design-system.md) "Colour strength"; a thick colour stripe beside a rounded card is an AI signal in `design-gate/no-ai-look`) · summary boxes use a dark fill · pastel colours only as a fill that has text or a dark border with it · check with the "colour power" axis in the beauty gate of `ui-craft` (`ui-craft/references/states-and-checks.md`, plugin `software-development`).

If you found a colour in step 5 item 2 but there is no `doc-theme` yet, declare a `doc-theme` with that value so the project's figures, documents and slides share it.

## A figure needs a focal point, not flatness

A readable but flat figure (white cards that all look alike, all lines the same thickness) draws the user's "better, but still not striking". Ways that pass the beauty gate:

| Part | What to do |
|---|---|
| Canvas | Use the same background as the app's identity. A dark app gets a figure that is dark all over (not a white frame around a dark image) · faint dot-grid pattern, at most 8% opaque, for depth, only in a figure set whose owner approved the dot-grid look (below); otherwise plain white ([pitfalls.md](pitfalls.md)) |
| Main path | 6px thick in the brand colour + glow in an approved dot-grid set (`filter: drop-shadow(0 0 8px <brand colour 75%>)`) · secondary lines thin, grey, no glow. The difference is clear enough that the legend need not be read |
| Focal point | 1 `.focus` card per figure: 3px brand-colour border, plus surrounding glow and an icon with brand-colour fill in an approved dot-grid set · other cards' fill blends into the canvas |
| Sequence badge | Brand-colour fill, text in the canvas colour + a light glow in an approved dot-grid set |
| Contrast | Secondary text on a dark fill ≥ 7:1 (light grey, not mid grey) |
| Theme | Every colour is a variable in a single css file · arrowheads read colour from the variable (`getComputedStyle`), no values hard-coded in JavaScript · meaning colours (`t-app` `t-alert` `t-warn`) have a dark-background pair · no colour in `style=""` of figure files |

**Dot grid + glowing lines = an approved house style** (the exception "an approved look always wins" in `design-gate/no-ai-look`). When scanning with `slop_scan.py`, add `slop-ok` at `grid-bg` and `neon-glow` of these figures, with a short reason. The approval holds per figure set, not for every figure: a set whose approved look has no dot grid keeps none, and a critic counts an unrequested one as an AI tell (Quanton E3, 2026-12-06). The glow on lines, the focal card and badges, and the brand-colour fill of the focal icon, belong to this look only; elsewhere the focal box keeps its border and the tinted tiles in [design-system.md](design-system.md).

**How to choose a direction:** write 3 directions as override css, inject them into 2 real figures at render time (`add_init_script` before the line-drawing script runs) → place them next to the original → have a reviewer who did not do the work score them → edit the one theme css file and render the whole set. A dark figure in a white-page document must be a recorded decision (for example, chapter-opening pages and the cover are dark too), not an accident.

## Layout: process charts and team charts

Rule set by the user after seeing a real figure (2026-10-28): a figure with wandering curved lines and boxes scattered out of rows is confusing to read.

- **Read top to bottom**, 1 level per tier: entry → middle → receiver → result · use left to right only when there is a time axis (Gantt)
- **The middle element sits in the centre of the figure** (team lead · main system · `.focus` box), and the whole figure is centred, not pushed left leaving the other side empty
- **Things at the same level go in the same frame, in the same row**, with a group name on the border line, such as "ทางเข้า" (entry) or "agent 8 ตัว" (8 agents)
  - The frame has a solid 1px border `#CBD2DC`, a fill one tone off its parent (sheet `#FFF` → host `#F7F8FB` → group `#EEF1F6`) and, for host and focus frames only, the level-2 shadow; inner groups have no shadow. At least 24px between frames. Values are inferred from design-system practice (research 2026-12-06), not an official diagram standard; render and look
  - Cards in the same frame have equal height
  - If there are too many for one row, split into several rows in the same frame and centre the last row
- **If every box in a group receives the same thing, draw one line into the frame**, do not branch a line to every box · if each box is a different choice, draw a separate line per box and move the group name to the bottom border so the line does not cross the name
- **Line channels are outside the frame.** Lines leaving or entering a group bend in the gap between frames and do not cross a group name or a card
- **Keep it soft.** Straight runs of a line are still vertical or horizontal, but every bend is slightly rounded, soft enough not to look stiff yet still read as a corner (E3 example: radius about 12 px, smaller on short runs) · cards and group frames have rounded corners (E3: 16 px and 20 px), per "Readable first" in [design-system.md](design-system.md) · labels are capsules · group names sit on the frame border in a white pill with 8px side padding · wire labels sit in the gap, clear of every border, bend and arrowhead by at least 8px ([wires.md](wires.md)) · no sharp corners on boxes or lines
- **Thai words must not break mid-word.** The browser's word breaker splits some words wrongly (for example `เช็|กมิจฉา|ชีพ`). Keep a list of these words (ทีละ · สต็อก · ร้านค้า · เช็ก) and never break a line inside a word in the list (wrap with `white-space:nowrap`) · wrap every phrase between ` · ` in `white-space:nowrap`, so the only break points are ` · ` and spaces · column width = longest nowrap phrase + 32 padding + 66 tile + 16 gap · for a long text not in the list, put `<br>` yourself · open the figure and look at every card
- **Line height.** Thai headings ≥ 1.4, body and descriptions ≥ 1.5, never a fixed height on a text box (same numbers as `design-gate/no-ai-look`)
- **Every box has a name and a 1-line description**, not only an icon · steps connected in a sequence (1 → 2 → 3) need no frame, because they are not the same level

## Thai fonts

Font order is `"Noto Sans Thai","IBM Plex Sans Thai",Tahoma,Loma`, already set in the templates. For a figure embedded in a deck (`StageDeck` · `slide-deck`), move `"IBM Plex Sans Thai"` to the first position. A Word document uses the brand's Thai font and falls back to Tahoma if it is missing (`document-design` → `references/branded-document-design.md` item 2); a figure inside it may use a different font. If the machine has no Thai font at all, vowels silently end up in the wrong position, so always render and look.


## reference: icons.md

# Icon library — shared by the HTML skeleton and the SVG/Python engine

**205 icons are already provided in `assets/icons/`.** Nothing more to install.
They are PNG files with a transparent background at 160×160, official icons of providers and tools, split into 9 groups.

| Folder | Contents |
|---|---|
| `icons/aws/` | 39 — EC2 · RDS · S3 · Lambda · ELB · Route 53 · CloudFront · SQS · SNS · IAM · CloudWatch … |
| `icons/azure/` | 24 — VM · App Service · AKS · Cosmos DB · Blob Storage · Key Vault … |
| `icons/gcp/` | 21 — Compute Engine · GKE · Cloud Run · BigQuery · Pub/Sub · Firestore … |
| `icons/k8s/` | 16 — Pod · Deployment · Service · Ingress · ConfigMap · Secret · Node … |
| `icons/data/` | 17 — PostgreSQL · MySQL · MongoDB · Redis · Elasticsearch · ClickHouse … |
| `icons/queue/` | 6 — RabbitMQ · Kafka · Celery · NATS · ActiveMQ · EMQX |
| `icons/infra/` | 26 — Nginx · Docker · HAProxy · Traefik · Istio · firewall · router · Windows · Linux … |
| `icons/ops/` | 19 — Prometheus · Grafana · Jenkins · GitLab CI · GitHub Actions · Terraform · Vault … |
| `icons/app/` | 37 — Angular · React · .NET · Spring · Python · LINE · Slack · Stripe · user … |

The full list is in [`assets/icons/INDEX.md`](../assets/icons/INDEX.md). Open [`assets/icons/contact-sheet.html`](../assets/icons/contact-sheet.html) to see every icon on one page.

**If you need an icon that is not among these 205**, search the full library `assets/tech-icons.zip` (8,602 icons · 5 groups) with [`find-icon.py`](../assets/find-icon.py). It needs no installation and does not need the archive unpacked.

| Group | Contents |
|---|---|
| `cloud/` | 1,986 PNG · AWS · Azure · Google Cloud · IBM · Oracle · Alibaba · DigitalOcean · Firebase … |
| `platform/` | 471 PNG · databases · queues · CI/CD · monitoring · Kubernetes · programming languages · GIS |
| `brands/` | 3,461 single-colour SVG · brand logos + official colour codes in `colors.json` |
| `devtools/` | 572 coloured SVG · developer tool logos |
| `ui/` | 2,112 SVG general line icons (Lucide), not logos |

```bash
python assets/find-icon.py kafka redis                       # search by name
python assets/find-icon.py --group ui user                    # search one group only
python assets/find-icon.py --copy cloud/aws/compute/ec2.png brands/docker.svg --to docs/figures/icons
python assets/find-icon.py --colors docker                    # official logo colours
```

Pull out only the icons you use and put them next to the figure file. Do not unpack the whole library into the project. The library's licences are MIT · CC0 · ISC (see `--groups`), but logos remain trademarks of their owners.

> **About licences** — The architecture icon sets of AWS · Azure · Google Cloud
> are published specifically for drawing architecture diagrams, so they may be used in proposal documents.
> What you cannot do is use a logo in a way that suggests the provider endorses or partners with you,
> or use it as part of your own brand. If a tool has no official icon, draw a line icon yourself following [SKILL.md](diagram-figures.md) section 6.


## reference: layout-class.md

# Skeleton `figure-class.html` — classes, attributes, methods and how they relate

Answers "what does the system keep, and how do the kinds of data relate?" (domain / class model). File: [`assets/figure-class.html`](../assets/figure-class.html). Example content: "ร้านค้าออนไลน์ (ตัวอย่าง)".

Notation source: https://www.uml-diagrams.org/class-reference.html (opened 2026-12-10)

```
 Customer --1..0..*-- Order(.focus) <>--1..1..*-- OrderLine --0..*..1-- «abstract» Product
    <>                    |                                              ^
 Address               Payment                        PhysicalProduct, DigitalProduct
 legend · footnote
```

- **Each class is 3 compartments**: name (mono font, Thai meaning under it), attributes (`+ name: Type`), methods (`+ name(): Type`). `+` public · `-` private. An abstract class shows `«abstract»` and an italic name.
- **Three line kinds, set by `kind` in `WIRES`**: `assoc` plain line · `comp` filled diamond at the `from` end (the whole; the part dies with it) · `inh` hollow triangle at the `to` end (the parent class).
- **Multiplicity at each end** with `m1` (at `from`) and `m2` (at `to`): `1` · `0..1` · `0..*` · `1..*`. It sits 10px off the box and above or beside the line, never on it. The relationship name is the pill label (`side`).
- **Grid layout**: 4 equal columns, wide gaps for labels and multiplicities, tall row gap for vertical lines. Equal column widths keep vertical lines straight (`fp`/`tp` 0.5). Same-row neighbours stretch to equal height so horizontal lines are straight.
- **Two child classes under one parent** use the same `to` and `tp`; their last stretch merges into one line with one triangle.
- **One `.focus` class**: the aggregate root the question is about. Show 6 to 10 classes and only the attributes that answer the question; list the rest in the document text.
- Zoom: for a larger model draw one figure per aggregate and say in the footnote which figure holds the rest.

Edit points: header · class cards · grid positions (`#k-...`) · legend · `WIRES`. Wire rules: [wires.md](wires.md).


## reference: layout-cloud.md

# Skeleton `figure-cloud.html` — cloud diagram with provider logos

This skeleton answers "which cloud services do we use?" The skeleton file is at [`assets/figure-cloud.html`](../assets/figure-cloud.html).

Use it when the reader expects to see real Amazon Web Services (AWS) · Azure · Google Cloud ·
Kubernetes icons, like the reference diagrams the providers publish. Find the icons in the library, per [icons.md](icons.md).

```html
<div class="unit"><img src="icons/aws/ec2.png" alt="">
  <div class="name">Web Server</div><div class="desc">AZ-1</div></div>
```

**Rules specific to this skeleton:**

- **A line that crosses a boundary leaves from the edge of the boundary box** (`n-region`), not from a box inside it,
  because a line that starts from an inner box cuts diagonally across everything in the way.
- **Dashed line = a boundary the provider manages for you.** A solid orange line = a machine we look after ourselves.
  Always put these meanings in the legend.
- Show icons bare, with no frame, because a logo already has its own colour and shape.
- Use the official service name (`Amazon RDS`). The description under the name may be in Thai.


## reference: layout-container.md

# Skeleton `figure-container.html` — what runs inside the system (C4 level 2)

Answers "which programs and data stores make up this system, and how do they talk?" File: [`assets/figure-container.html`](../assets/figure-container.html). Example content: "ร้านค้าออนไลน์ (ตัวอย่าง)".

Notation source: https://c4model.com/diagrams/container (opened 2026-12-10)

```
 person ........ person                  (top row)
   |               |
 [ system boundary: web app   web app ]      [ external system ]
 [ API container (.focus)  ------------>  ]  [ external system ]
 [         database                       ]
 legend · footnote
```

- **One box = one container**: a separately running program or data store, not a Docker container. Each card has a kicker `[container: type · technology]`, a name and a 1 to 2 line job.
- **People on top, outside systems on the right**; the system boundary frame holds only containers. Show 4 to 8 containers; more means split the figure.
- **Exactly one `.focus` container**: the one the question is about. Data stores use the green `.data` tile, outside systems the grey `.ext` card.
- **Every line has a label** with what flows and the protocol (`JSON · HTTPS`, `SQL · TCP`); the arrow points to the one being called.
- **Grid does the layout**: all cards sit in one `.stage` grid, tracks A·B·C inside the frame, D for wire labels, E for outside systems. To stay straight, a wire into a wider card needs `tp` = source centre ÷ card width (here 200 ÷ 970).
- **Leave out** clusters, load balancers and replicas; those belong in the deployment figure ([layout-deployment.md](layout-deployment.md)).

## Zoom to level 3 (component)

Use the same file for the inside of one container:
1. Title it "Component — <container name>" and set the header tag to "C4 ระดับ 3".
2. The boundary frame now stands for that one container (name it in `.btag`); the cards inside become components (kicker `[component: Spring service]`); keep the one `.focus`.
3. Neighbouring containers from level 2 become the outside cards and the people, drawn as `.ext` and `.actor`.
4. Keep the same 5 edit points and the same `WIRES` list; the footnote links back to the level-2 figure.

Edit points: header · people · cards in the frame · outside cards · `WIRES`. Wire rules: [wires.md](wires.md).


## reference: layout-context.md

# Skeleton `figure-context.html` — the system and the outside world

This skeleton answers "who and what outside does this system talk to?" (C4 level 1). The skeleton file is at [`assets/figure-context.html`](../assets/figure-context.html).

```
┌─ figure header ─────────────────────────────────────────────────┐
│  users (horizontal strip) → described system (large card) ← external systems │
│  ─ staff                    ─ name + subtitle              ─ external system │
│  ─ doctor                   ─ 3-6 functions                ─ name + status   │
│  ─ admin                    ─ limitation tag                                 │
├─ legend ────────────────────────────────────────────────────────┤
│  footnote — meaning of dashed line · all abbreviations · next figure │
└────────────────────────────────────────────────────────────────┘
```

- **Users go on the left and external systems on the right**, never mixed, because people and machines are different kinds of thing.
- **The central card lists 3 to 6 functions.** More than that means you are writing an SRS (Software Requirements Specification), not drawing a figure.
- **An external system not yet connected** gets a dashed line (`planned:true`), and the card says which version plans it,
  because a figure that shows only what exists gets the question "so is HIS connected yet?" every round.
- **Always include a legend** when a shape or line carries meaning.
- **Spell out abbreviations in the footnote**, because readers on the customer side do not know what SEG is.


## reference: layout-deployment.md

# Skeleton `figure-template.html` — deployment · inside the machine

This skeleton answers "what machine does the real thing run on, and what is inside?" The skeleton file is at [`assets/figure-template.html`](../assets/figure-template.html).

It has 3 columns, left to right in the direction the data flows:

```
┌─ figure header ────────────────────────────────────────┐
│  name + subtitle              figure number · version · owner │
├────────────┬──────────────────────────┬────────────────┤
│ outside    │  ⬅ .focus box             │ destination    │
│ people,    │  what this document       │ regulations    │
│ devices,   │  explains                 │ outgoing items │
│ other      │  can nest 1 more level    │                │
│ systems    │                           │                │
├────────────┴──────────────────────────┴────────────────┤
│ footnote — related figures · icon sources              │
└────────────────────────────────────────────────────────┘
```

**Nest boxes no more than 3 levels:** column → large box → small box.
A 4th level means the figure answers 2 questions, so split it into 2 figures.

**A figure may have only one `.focus` box.** With 2 boxes, you have not yet decided what the figure is about.


## reference: layout-dfd.md

# Skeleton `figure-dfd.html` — data flow diagram with trust boundaries

This skeleton answers "what data moves between whom, and which flows cross a trust boundary?" (DFD level 0 to 1, feeds a threat model). The skeleton file is at [`assets/figure-dfd.html`](../assets/figure-dfd.html).

Notation source: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-getting-started (opened 2026-12-10)

```
┌─ figure header ───────────────────────────────────────────────┐
│ external ──F1──▶ ┌ B1 system boundary (red dashed) ──────┐ ──F3──▶ external │
│                  │  (P1) ──F2──▶ (P2)                    │          │
│                  │   │F4          │F5                    │          │
│                  │  ┌ B2 data zone ───────────────────┐  │          │
│                  │  │  ═ D1 store ═     ═ D2 store ═  │  │          │
├─ legend ─────────┴──┴─────────────────────────────────┴──┴──────────┤
│ footnote — notation, level 0 meaning, STRIDE hint, abbreviations     │
└──────────────────────────────────────────────────────────────┘
```

- **Shapes follow the Microsoft Threat Modeling Tool:** a square is an external entity, a circle is a process, two parallel lines are a data store, a red dotted line is a trust boundary. Do not mix in Gane-Sarson rounded boxes in the same figure.
- **Level 0** is the whole boundary frame as one process. **Level 1** opens it into processes `P1..Pn` and stores `D1..Dn`. Keep to 2 to 5 processes; more means split the figure.
- **Number every flow `F1..Fn`** and every boundary `B1..Bn`, so the threat model can cite them. The label says what moves and over what protocol (`HTTPS`, `TLS`), never "send".
- **A trust boundary is a closed red dashed frame** with a white pill name on its border. It is the only place red is used, so red always means "trust changes here". Nest a second boundary when a store has a different trust level (database zone).
- **Flows run straight.** Put the two ends of a flow on one row or one column so the line has no bend. A flow that crosses a boundary leaves from the process, not from the frame.
- **The footnote lists which flows cross a boundary** (these are the rows to walk with STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege).
- **Exactly one `.focus` process:** the one that handles the most sensitive data.
- A store never talks to a store, and an external never talks to a store: every flow has a process at one end.
- Process names are short verbs (two or three words); detail goes in the one-line description inside the circle or in the footnote.


## reference: layout-flow.md

# Skeleton `figure-flow.html` — what the data flows through, in what order

This skeleton answers "what does 1 message (request · job · document) pass through, and in what order?" The skeleton file is at [`assets/figure-flow.html`](../assets/figure-flow.html) · a rendered example is at [`assets/figure-flow-example.png`](../assets/figure-flow-example.png)

```
┌─ figure header ─────────────────────── ①–⑥ meaning of sequence numbers ┐
│ ┌users┐   ┌channels┐    ┌ host machine (grey) ──────────┐   ┌ external services ┐ │
│ │ person │①→│ web    │②→ │ ┌ system .focus (main colour) ┐ │③→ │ AI · API     │ │
│ │ person │①→│ LINE   │②→ │ │ layer · function      │ │   └─────────────┘ │
│ │ person │ →│ back office│ → │ │ layer · function      │ │④→ ┌ data ────────┐ │
│ └────┘   └──────┘    │ └──────────────────────┘ │   │ files · DB   │ │
│                       └─────────────────────────┘   └─────────────┘ │
├─ footnote: meaning of light fill · dashed line · all abbreviations ────┤
```

## Colour — from the project's single main colour

- Change `--accent` in `:root` in one place. The dark shade, light fill and the text colour on the main-colour fill are computed for you. (For a light colour such as yellow, the script switches the text to a dark colour so it stays readable.)
- Find the main colour in the order in `diagram-figures.md` section 5 · to try another colour without editing the file, open `figure-flow.html#accent=0F8B8D`
- **The main colour is used for only 4 things:** the border of the `.focus` box · the system name label · the data path and its sequence numbers · the project name in the figure header
- The rest of the skeleton is neutral grey: dashed groups, host machine boxes, cards. Icons use the 7 existing meaning colours (section 5).

## Rules

- **One direction, left → right**: users → channels → system → things the system calls. If a line must go back, say so in the layer's description (for example "push the reply back to LINE") instead of drawing a return line.
- **Sequence number = the path of 1 message**, not a line number. Lines that happen together share the same number (two incoming channels are both ②) · a branch that does not happen every time (such as reading an image) needs no number.
- **5–9 layers in the system box**, in the order the message passes through them · short layer names, 1–2 lines for each function. If there are more than 9 layers, split into a separate figure of the inside of the system.
- **At most 2 emphasised `.guard` layers**, and explain what they mean in the footnote.
- **Connect a line to the layer that really does the work**, not the edge of the big box. The lines are drawn above the boxes, so the arrowhead reaches the inner layer.
- **Lines that share the same gap must not cross.** Shift the bend with `mx` (a line whose end sits higher gets a smaller `mx`), and render to check every time.
- A label on a line is 1–3 short words saying what flows through (`HTTPS` · `webhook` · `ถาม LLM`) · if the start of the line carries a sequence number, use `lp:"start"` when the final segment is too short · the label never touches a group border or a second line ([wires.md](wires.md))


## reference: layout-journey.md

# Skeleton `figure-journey.html` — one user, step by step: actions, feelings, pain points, opportunities

Answers "which steps does one kind of user go through, how do they feel, where do they get stuck, and what can we improve?" File: [`assets/figure-journey.html`](../assets/figure-journey.html)

Notation source: https://www.nngroup.com/articles/journey-mapping-101/ (opened 2026-12-10)

```
┌─ figure header ─ title = the conclusion (where it hurts most) ────────┐
│ Phase     │ ① step │ ② step │ ③ step (.focus) │ ④ step │ ⑤ step │
│ Actions   │  ...   │  ...   │      ...        │  ...   │  ...   │
│ Feelings  │ dot    │ dot    │ dot (lowest)    │ dot    │ dot    │
│ Pain pts  │ red    │ red    │ red             │ red    │ red    │
│ Opps      │ green  │ green  │ green           │ green  │ green  │
├─ legend · footnote: who the user is, that the content is an example ──┤
```

- **One user, one scenario.** The footnote names the persona and the goal (NN/g: actor, scenario and expectations). Two personas = two figures.
- **5 to 7 phases, same count in every row.** Rows are a CSS grid; each phase is one cell per row, so columns stay aligned whatever the Thai text length.
- **Feelings are dots at three heights, not a line.** A line between dots is a diagonal and breaks the no-diagonal rule. Put one short word under or above each dot (`.pos` · `.neg` · `.neu`).
- **Exactly one `.focus` column**: the phase with the lowest feeling. Its border (2px, main colour) runs through all rows; set `top` on its first cell and `bot` on its last.
- **Pain points are red-tinted, opportunities green-tinted** (the `t-alert` and `t-edge` tones). Each opportunity answers the pain point above it.
- **No cross-box wires**, so no `WIRES` list; keep `id="stage"` for `check-figure-geometry.py`.
- Row labels use a soft fill (`.rl`), no frame; change `--accent` in `:root` only.
- Row label cell is a column flex (name above the English term); never put them inline.


## reference: layout-mindmap.md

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


## reference: layout-network.md

# Skeleton `figure-network.html` — network topology with zones, firewall and VLANs

This skeleton answers "what sits in which zone, and which firewall does each path cross?" The skeleton file is at [`assets/figure-network.html`](../assets/figure-network.html).

Notation source: https://csrc.nist.gov/glossary/term/demilitarized_zone (opened 2026-12-10)

```
┌─ figure header ─────────────────────────────────────────────┐
│ ┌ internet ┐          ┌ DMZ · VLAN 50 ──────────┐          │
│ │ users    │──HTTPS──▶[firewall]──443──▶ servers │          │
│ │ partners │          │  ├── VLANs ──▶ ┌ internal LAN ┐     │
│ └──────────┘          │  └── SSH ────▶ ┌ management ──┐     │
├─ legend (one swatch per zone type + firewall) ──────────────┤
│ footnote — arrow direction rule · example IPs · abbreviations │
└─────────────────────────────────────────────────────────────┘
```

- **Left to right is trust, low to high.** Internet on the left, firewall in the middle, zones on the right. The reader follows each path across the firewall and never around it.
- **One colour per trust level:** internet grey dashed, DMZ amber, internal accent blue, management neutral solid. The dashed internet frame means "outside our control"; the DMZ is the NIST sense, a segment between internal and external networks.
- **The firewall is the one `.focus` box**, drawn as the single checkpoint with its legs named (internet, DMZ, LAN).
- **Wires go to the zone frame, not to a box inside it.** A label says port and protocol (`TCP 443`, `SSH 22`), or the VLAN ids carried, never "connect". At most 5 wires; arrows show who may start a connection.
- **A VLAN tile has the same parts every time:** VLAN id (monospace), name, one-line purpose, subnet. Tiles in one zone share one row and one icon size. Use example addresses and say so in the footnote.
- Put the middle zone level with the firewall so its wire is straight; the others use `mx` with different values so the vertical runs do not share a channel (about 24px apart).
- Keep labels on the last horizontal stretch (`lp` near 0.8, `side:"above"`), clear of bends.
- Do not draw cables, ports or every switch. Name the core switch in the zone title. Per-device detail belongs in a deployment figure.


## reference: layout-roadmap.md

# Skeleton `figure-roadmap.html` — what each stream does, in which period

This skeleton answers "which stream works on what, in which period, and which dates are fixed?" Skeleton file: [`assets/figure-roadmap.html`](../assets/figure-roadmap.html). It is a themed roadmap, not a task-level Gantt chart.

Notation source: https://www.productplan.com/learn/what-is-a-product-roadmap/ (opened 2026-12-10) — theme-based rows, a milestone line, one time horizon, one legend.

```
┌─ figure header ───────────────────────────────────────────┐
│           │ period 1 │ period 2 │ period 3 │ period 4 │  ← column heads (soft fill)
│ MILESTONE ├──────────┴───────◆───┴──◆───────┴──────◆───┤  ← one rail, diamonds with labels
│ stream A  │ [ bar ]  [ bar ===== .focus ===== ] [ bar ] │
│ stream B  │ [ bar ============ ] [ bar ============= ] │
├─ legend: bar colour = status · ◆ meaning · footnote ─────┤
```

- **Periods are columns, streams are rows.** A bar's `grid-column: start / span n` is its time span; its width never means effort. Use 3 to 6 columns and 3 to 5 streams.
- **One bar row per stream.** Bars of one stream must not overlap; if two things run at once, make two streams.
- **Exactly one `.focus` bar**: the item the rest of the plan waits for. Other bars take a status tint (`t-view` in progress · `t-neutral` planned · `t-warn` has an open condition).
- **Milestones are dates that must be met**, on one rail above the streams. A milestone near the right edge of a column uses `.end` so its label opens leftwards.
- **Bar text is a name plus one line** saying what is delivered; both `nowrap`. Make the column wide enough rather than wrapping inside a phrase.
- **No wires.** Dependencies are said in the bar text ("starts after X"); a figure with arrows between bars is a different question. The page keeps `id="stage"` so the geometry checker runs.
- Column heads, stream labels and the legend use the shared tokens (soft fill heads, hairline lane frames, level-1 shadow on bars).


## reference: layout-sitemap.md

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


## reference: layout-storymap.md

# Skeleton `figure-storymap.html` — user activities left to right, release slices top to bottom

Answers "what does the user do, in order, and which tasks ship in which release?" File: [`assets/figure-storymap.html`](../assets/figure-storymap.html)

Notation source: https://www.jpattonassociates.com/story-mapping/ (opened 2026-12-10)

```
┌─ figure header ─ title = what the first release delivers ─────────────┐
│ Backbone │ ① activity (span 2) │ ② activity (span 2) │ ...            │
│ Tasks    │ task │ task │ task │ task │ task │ task │ ...              │
│ Release 1│ story│ story│ story│ ...            (.band.focus)        │
│ Release 2│ story│ ...                                                │
│ Release 3│ story│ ...                                                │
├─ footnote: how to read, abbreviations (MVP), example-content note ─────┤
```

- **Horizontal = time order of what the user does; vertical = priority.** Higher rows ship earlier (Patton's story mapping: activity flow across, priority down).
- **Backbone** = the top row of activities (solid main colour); **tasks** sit under each activity, two columns per activity here (`grid-column:span 2` on `.act`). Change the column count in `.band` `repeat(8,1fr)` together with the task count.
- **Each release is one `.band` row** with a label cell and one `.col` per task column. A column may hold 0 to 2 `.story` cards; keep 3 releases or fewer.
- **One `.band.focus`**: the first release, a thin slice across every activity (Patton's "walking skeleton"). Do not leave an activity empty in that row.
- **All rows are `.band`** with the same 2px border and 12px padding (transparent when not focus), so columns line up with the focus frame.
- Class `.hi` marks the backbone label cell; never reuse the class name `.act` for anything but the activity cards, it carries `span 2`.
- No cross-box wires, so no `WIRES` list; keep `id="stage"` for `check-figure-geometry.py`.


## reference: layout-swimlane.md

# Skeleton `figure-swimlane.html` — who does what, across departments

This skeleton answers "how does 1 piece of work (an order, a request) move between departments, and who does each step?" Use it for as-is and to-be flows in a BRD, and instead of a UML activity diagram with partitions. File: [`assets/figure-swimlane.html`](../assets/figure-swimlane.html).

Notation source: https://en.wikipedia.org/wiki/Business_Process_Model_and_Notation (opened 2026-12-10; the OMG BPMN 2.0.2 pages returned HTTP 403 on that date, so the symbols below come from this secondary page; the "+" mark inside a parallel gateway is not confirmed there, which is why the template draws a UML fork/join bar).

```
┌ pool (one rounded frame) ─────────────────────────────────────┐
│ lane head │ ○start → [task] ─→ ◇decision ─ yes ─→ ▌fork ─→ [task] ┐   │
│ lane head │                         └ no ─→ [task] → ◉end   [task] ▐join → │
│ lane head │ …one row per department, time runs left → right        │
└───────────────────────────────────────────────────────────────┘
legend row (symbols) · footnote (abbreviations, example data)
```

- **One row per department or role**, 3 to 5 rows. The lane head is a soft-filled band with the name and a 1-line role; no coloured bar.
- **Columns are time.** Place every node with `grid-column` in the shared `--cols` track list; same column = same moment. A node never sits in a lane that does not do the work.
- **Symbols:** thin circle = start; thick circle = end (red ring = ended by an exception); diamond = decision, one exit taken; vertical bar = fork or join for parallel work; rounded box = task with a name and a 1-line description.
- **Exactly one `.focus`**: the decision diamond or the one step the figure is about. Others step down in weight.
- **Wires:** main path solid in the main colour; exception path solid grey. Every wire leaves a right side and enters a left side (`elbow()` bends once, rounded), except a branch that leaves the top or bottom of a diamond and runs straight. A hand-off to another lane is one elbow.
- **Label only branches** (`ครบ` / `ไม่ครบ`), 1 to 2 words, beside the line. Tasks need no label on their arrows.
- **Limits:** at most 6 tasks per lane, at most 1 decision per 6 tasks, nested forks only in a second figure. More means split the figure by phase.
- A join must wait for every branch of its fork; a decision branch never goes into a join.
- The cross-column wire cap of `wires.md` (5) cannot hold here: a swimlane has one wire per step. Keep each wire straight or a single elbow instead.


## reference: layout-usecase.md

# Skeleton `figure-usecase.html` — who uses the system, and for what

This skeleton answers "which actors use which functions of the system, and what lies outside it?" (UML use case diagram). File: [`assets/figure-usecase.html`](../assets/figure-usecase.html).

Notation source: https://www.uml-diagrams.org/use-case-include.html and https://www.uml-diagrams.org/use-case-extend.html (opened 2026-12-10; the OMG UML 2.5.1 pages returned HTTP 403 on that date, so these secondary pages are the source for the include and extend arrows).

```
┌ figure header ───────────────────────────────────────────────┐
│ primary   │ ┌ system boundary ──────────────────────┐ │ supporting │
│ actors    │ │ (use case) ‑ ‑ include ‑ ‑> (use case)  │ │ external   │
│ (left)    │ │ (use case) <‑ ‑ extend ‑ ‑ (use case)   │ │ systems    │
├ legend · footnote ───────────────────────────────────────────┤
```

- **Actors sit outside the boundary.** People who start a use case go left; systems that the system calls go right. Never mix the two sides.
- **A use case is an oval inside the boundary**, named with a verb phrase ("สั่งซื้อสินค้า") plus a 1-line description. The boundary label sits on its border in the main colour.
- **Association** (actor to use case) is a plain solid line with no arrowhead. Do not add arrowheads to it.
- **include:** dashed line, open arrowhead, label «include», from the base use case to the one it always uses. **extend:** dashed line, open arrowhead, label «extend», from the optional use case to the base it adds to.
- **Place related ovals in one row** (include) or one column (extend) so these lines are straight and the label sits beside them. Place grid cells with `grid-row` and `grid-column`.
- **Exactly one `.focus` oval**: the use case the reader should start from.
- **Limits:** 5 to 9 use cases, at most 4 actors per side. More use cases means a second figure per actor group.
- **Dashed means include or extend here**, not "planned" as in the other skeletons; say so in the legend.


## reference: layout-wardley.md

# Skeleton `figure-wardley.html` — where each part of the value chain stands

This skeleton answers "which parts of what the user needs are new, built by us, bought as a product, or a commodity, and which to build or buy?" Skeleton file: [`assets/figure-wardley.html`](../assets/figure-wardley.html).

Notation source: https://learnwardleymapping.com/landscape/ (opened 2026-12-10) — vertical axis is visibility to the user (user on top); horizontal axis is evolution through four stages: Genesis, Custom, Product (+rental), Commodity (+utility).

```
 near user │                 ( user )
           │            (need)     (need)
           │        (capability) (capability) (capability)
 far       │ (.focus)  (component) (component) (component)
           │ (component)                      (component)
           └──────────┬──────────┬──────────┬──────────→
              I Genesis  II Custom  III Product  IV Commodity   evolution →
```

- **Vertical = closeness to the user, horizontal = evolution.** Each node's `left` is its evolution position in percent of the plot; its `top` is the pixel row (one row per dependency level). Place by the stage description, then render and look.
- **Value chain from the top**: user, then needs, then capabilities, then components. A line means "the upper part depends on the lower part" and has no arrowhead. Draw it from the bottom of the parent to the top of the child (`fs:"b"`, `ts:"t"`): vertical, horizontal, vertical, with rounded corners.
- **Keep a link on one level step.** A line that skips a row passes through other nodes; add the missing level instead.
- **Straight when possible.** Give a parent and its main child the same `left`, so the line is one vertical stroke; keep nodes off the dashed stage dividers so no line rides on one.
- **Exactly one `.focus` node**: the part we choose to build ourselves. Other node tints show the kind (user · need · capability · bought or rented), explained in the legend.
- **Stage names have two parts**: the Thai word and the standard English name in brackets, with one short descriptor under each, so a reader needs no Wardley background.
- Positions are judgement, not measurement; the footnote says so.


## reference: markdown-visuals.md

<!-- merged from skill `markdown-visuals` on 2026-11-27 · description was: Use when a Markdown doc needs an image, SVG or ASCII art -->
# Markdown Visuals

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When NOT to use](#when-not-to-use)
- [Decision tree: which format?](#decision-tree-which-format)
- [1 · Inline SVG (for viewers that render it — not GitHub)](#1--inline-svg-for-viewers-that-render-it--not-github)
- [2 · External image files](#2--external-image-files)
- [3 · ASCII art](#3--ascii-art)
- [4 · Mermaid](#4--mermaid)
- [Combining formats in one doc](#combining-formats-in-one-doc)
- [Accessibility checklist](#accessibility-checklist)
- [Anti-patterns](#anti-patterns)
- [Quick-start recipe](#quick-start-recipe)
- [Avoid the AI look](#avoid-the-ai-look)


> **Pre-work gate (every time):** read the content and write the `เนื้อหา:` brief → read the owner's theme → search live references → 3 genuinely different directions → run the `design-gate/no-ai-look` check before sending · follow the "ด่านก่อนลงมือ" (pre-work gate) section of `design-gate/design-references` (plugin `superuser`) even when a brand exists (the brand controls colour and fonts, while the search finds the structure of this piece) · close the work with a `ด่านก่อนลงมือ:` line

> **Scope:** this skill decides *how a picture goes into a markdown file* (inline SVG · image file · ASCII · Mermaid) and how to embed it. What a diagram should show lives in `diagrams` (plugin `software-development`) (Mermaid in the house theme) and `diagrams` (designed figures). Document formatting around the picture lives in `design-gate/polished-document-style`.

> **Rule:** Every plan, process, design, spec, or architecture doc must show — not just tell. If you wrote "the button sits top-right," you owe the reader a picture.

## When to use this skill

- A picture *inside a markdown file* — sketch, flow or state in a business plan, report, process guide, spec or README
- Writing a plan, Functional Specification Document (FSD), Business Requirements Document (BRD), Architecture Decision Record (ADR) or architecture doc that describes layout, flow, or relationships (the diagrams themselves follow the routing rule below)
- Explaining state transitions, user journeys, or system interactions
- Comparing 2+ visual options for the user
- The user asked "show me how it looks" inside a markdown doc or chat reply

**If the doc has zero visuals and is about anything visual or structural — stop and add one.**

## When NOT to use

| Task | Use instead |
|---|---|
| "Make a mockup" — clickable HTML screens in `mockup/<Project>-mockup.html` | `ui-craft` + platform skill (`ui-craft` parts `web-app-design` · `windows-app-design` · `mobile-app-design`) (plugin `software-development`) |
| Chart colours and chart design in an app or dashboard | `ui-craft` part `web-app-design` (plugin `software-development`) → `tokens.md` "สีข้อมูล (กราฟ)" |
| Designed figure for a proposal, slide or print | `diagrams` |

## Decision tree: which format?

```
What are you showing?
│
├─ UI sketch in a doc / component state / icon → Inline SVG (doc read on GitHub → same SVG as a `.svg` file, §2)
├─ Layout sketch / box diagram / state map  →  ASCII art (boxes & arrows)
├─ Flow / process / money flow / decision   →  repo note (README · Pull Request (PR) · code note) → Mermaid (`diagrams`, plugin `software-development`)
│                                              project document (BRD · Software Requirements Specification (SRS) · FSD · ADR) or read outside the team → `diagrams`
├─ Architecture / Entity-Relationship (ER) / class → same rule as the line above
├─ Designed figure (proposal, slide, print) →  diagram-figures → embed the PNG as an image file (§2)
├─ Data viz (chart, pie, quadrant)          →  Mermaid pie/quadrant OR inline SVG, colours from ui-craft part web-app-design (plugin `software-development`) tokens.md "สีข้อมูล (กราฟ)"
├─ Photo, screenshot, complex illustration  →  External file → ![alt](figures/x.png) (file in `docs/figures/`)
└─ Quick concept in chat reply              →  Inline SVG or ASCII (no external file)
```

**Routing rule (same in `diagrams`):** markdown in a repo read by the team (README · PR · code note) → Mermaid via `diagrams` · a project document (BRD · SRS · FSD · ADR · ER · flows) or anything people outside the team read → `diagrams`.

**Follow the tree above.** Where the doc will be read decides inline SVG vs image file:

- **Inline `<svg>` renders** in VS Code preview, Obsidian, many static-site generators and chat replies.
- **Inline `<svg>` does not render on GitHub** — GitHub's sanitizer drops the `<svg>` element, so the reader sees nothing. Other hosts (GitLab, Bitbucket): preview before relying on it.
- **Doc will be read on GitHub** → save the SVG as `docs/figures/x.svg` and reference it with `![alt](figures/x.svg)` or `<img>` (§2). It still versions cleanly in git and stays editable.

## 1 · Inline SVG (for viewers that render it — not GitHub)

### Boilerplate

```markdown
<p align="center">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="<what this shows>">
  <!-- background = bg-canvas of the project palette (see สี below) -->
  <rect width="640" height="280" rx="14" fill="<bg-canvas>"/>

  <!-- content goes here -->
</svg>
</p>
```

**Required attributes:**
- `xmlns="http://www.w3.org/2000/svg"` — required when the same markup is saved as a `.svg` file (GitHub shows `.svg` files only through `![]()` / `<img>`, and only with `xmlns`)
- `viewBox` — sets the coordinate space; lets the SVG scale responsively
- `role="img"` + `aria-label` — accessibility, screen readers
- `<p align="center">` wrapper — centers in the rendered page

**Sizing:** Use `viewBox` (not width/height) so it scales. Common sizes:
- Sketch of a UI bar: `viewBox="0 0 640 200"` (wide, short)
- Component state: `viewBox="0 0 400 300"` (squarer)
- Icon / chip: `viewBox="0 0 64 64"`
- Full screen layout: `viewBox="0 0 800 500"`

### สี

If the document or project already has a colour palette, use it. If not, search for references per `design-gate/design-references` (plugin `superuser`), type `document`, and take the colours from the chosen work · if live search is not possible, use the house value `#2A78D6`, mark it `(รอยืนยัน)` (awaiting confirmation), and carry on without stopping to ask (order in `diagrams` → `references/diagram-figures.md` item 5 · colour-by-domain table [`colour-by-domain.md`](../../diagrams/references/colour-by-domain.md)) · for role-based tokens (`bg-canvas` · `accent-primary` · `state-*` …) see [references/svg-snippets.md](svg-snippets.md) · and **1 document uses 1 palette**

### Reusable snippets

Window chrome, phone frame, button, card, status badge, running dot and tooltip snippets, plus the UI-state worked example, are in [references/svg-snippets.md](svg-snippets.md). Copy the structure and swap in the agreed colour tokens.

## 2 · External image files

Use when:
- The doc will be read on GitHub (inline `<svg>` is dropped there) — save the SVG as a file
- Photo or screenshot
- Illustration too complex to author as SVG by hand (50+ shapes)
- Reusing the same image across many docs
- Generated by a design tool (Figma export, etc.)

### Folder convention

```
docs/
  figures/
    01-hover-state.svg
    02-empty-state.png
    architecture-overview.svg
    src/                      editable sources (.mmd · .drawio · .html)
```

- Put figures in `docs/figures/` (editable sources in `docs/figures/src/`) — relative to the doc · brand files (logo, icons) live in the project-root `assets/`, not here
- Name files `<doc-section-number>-<short-slug>.<ext>` so they sort with the doc
- Prefer `.svg` over `.png` when possible (scales, smaller, diff-friendly)

### Reference syntax

```markdown
![Hover state showing magnified Projects tile](figures/01-hover-state.svg)
```

- **Alt text** describes what the image shows, for accessibility — not "screenshot.png"
- Path is **relative to the markdown file**, not absolute
- For centered + sized images, wrap in HTML:

```markdown
<p align="center">
  <img src="figures/01-hover-state.svg" alt="Hover state" width="640"/>
</p>
```

### Creating SVG files

When the visual is too big to inline (>50 lines of SVG markup), save it as a file instead. Use the `Write` tool to create the SVG file in `docs/figures/`.

## 3 · ASCII art

For quick layouts, state diagrams, and structural sketches that don't need pixel-perfect visuals. Renders identically in every viewer and in terminal/diff output.

Box-drawing characters plus worked layout sketch, state machine and curve examples are in [references/ascii-patterns.md](ascii-patterns.md).

Always wrap ASCII in a fenced code block (` ``` `) so spacing is preserved.

## 4 · Mermaid

**Choosing a diagram type, theme, readability rules and Thai labels is covered in `diagrams` (plugin `software-development`) items 1–5 and `assets/mermaid-theme.md`** · for Mermaid in project documents that must be converted to a picture for Word, use the converter in `diagrams` → `engine-mermaid.md`
This file only says *when to choose Mermaid over other formats*

| Choose Mermaid when | Choose something else when |
|---|---|
| It is boxes and arrows that the engine can lay out | If you must control placement yourself, use inline SVG; for a figure that must look designed, use `diagrams` (HTML layout or engine-svg-python) and embed it as an image file |
| It lives in a file that must be diffed in git | It is a real screenshot: use an image file |
| Readers open it in GitHub or Notion | Readers open it in a Word document or slides: use an image file |

## Combining formats in one doc

A full design spec usually mixes formats (SVG mockup, reference table, ASCII sketch, Mermaid state diagram, acceptance table). The 6-part pattern is in [references/combining-formats.md](combining-formats.md). Don't force everything into one format.

## Accessibility checklist

For every visual:

- [ ] **Inline SVG** has `role="img"` and `aria-label="<description>"`
- [ ] **Image file** has descriptive alt text (not "image.png")
- [ ] **Mermaid** diagrams have a 1-sentence caption above or below
- [ ] **ASCII art** has a prose summary nearby — screen readers will read the characters literally
- [ ] **Colour** is not the only signal — pair red badges with `!`, green dots with a label
- [ ] **Contrast** for text in SVG ≥ 4.5:1 against its background

## Anti-patterns

- **Linking to Figma / external design tools as the only source** — visuals must render in the repo
- **PNG screenshots of text** — use the text, in a code block
- **Mermaid syntax newer than the viewer** — GitHub's Mermaid version changes; check it with a ```` ```mermaid ```` block containing `info` before using new diagram types
- **Generated images checked in without source** — commit the `.svg` source, not just the `.png` export

## Quick-start recipe

When a markdown doc needs a design picture (clickable app screens go to the platform design skill, `mockup/<Project>-mockup.html`):

1. **Identify what kinds of visuals are needed** (UI state? flow? architecture?)
2. **Pick the format(s)** using the decision tree above
3. **For each visual:**
   - State a one-line caption
   - Emit the SVG/Mermaid/ASCII
   - Add `role="img"` + `aria-label` (SVG) or alt text (file)
4. **Add a feature reference table** below the visuals — what each element means
5. **Cross-check accessibility checklist** before delivery

## Avoid the AI look

Before sending, go through item 3 of `design-gate/no-ai-look` — for HTML work, run its script · every piece must also pass eye check 3.2 (a web page adds items 10–14), because a script result of 0 items is not yet a pass · the bans in this file are specific to this work, and the full list for all media is there


## reference: mermaid-catalog.md

# Mermaid catalog — 13 more diagram types for a README or PR

Quick Mermaid templates in the house theme for diagrams that `software-diagrams.md` does not cover. Every block here was rendered and looked at with Mermaid 12.4.1 (latest on jsDelivr, 2026-12-10).
Sample content is one shop, "ร้านค้าออนไลน์ (ตัวอย่าง)". Replace the labels, keep the first line.

Not included: `sankey-beta`. In Mermaid 12.4.1 its parser rejects Thai node names, so a Thai-labelled sankey does not render.

- **Contents:** [1 classDiagram](#1--classdiagram) · [2 journey](#2--journey) · [3 gitGraph](#3--gitgraph) · [4 mindmap](#4--mindmap) · [5 timeline](#5--timeline) · [6 block-beta](#6--block-beta) · [7 C4](#7--c4context-and-c4container) · [8 quadrantChart](#8--quadrantchart) · [9 requirementDiagram](#9--requirementdiagram) · [10 packet-beta](#10--packet-beta) · [11 architecture-beta](#11--architecture-beta) · [12 kanban](#12--kanban) · [13 xychart-beta](#13--xychart-beta) · [After you draw](#after-you-draw)

> **Where these go:** README, PR and chat drafts only. A delivered document, slide or print file uses `diagram-figures.md`. Types marked **beta** change syntax between Mermaid versions and may fail on GitHub or GitLab, which pin an older Mermaid. Render with the version your host uses before you trust one.

**Every block starts with the theme line.** Copy it from [`assets/mermaid-theme.md`](../assets/mermaid-theme.md) (shown here once; the blocks below carry it in full):

```
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
```

Two limits apply to all 13. The theme line fully styles only flowchart, sequence and the shared base colours; each type below reads only part of it, so colours may differ a little from the flowchart look. Keep Thai text inside `"..."` and avoid `()` `[]` `{}` in labels.

Official pages (each opened 2026-12-10): [classDiagram](https://mermaid.js.org/syntax/classDiagram.html) · [journey](https://mermaid.js.org/syntax/userJourney.html) · [gitGraph](https://mermaid.js.org/syntax/gitgraph.html) · [mindmap](https://mermaid.js.org/syntax/mindmap.html) · [timeline](https://mermaid.js.org/syntax/timeline.html) · [block](https://mermaid.js.org/syntax/block.html) · [C4](https://mermaid.js.org/syntax/c4.html) · [quadrantChart](https://mermaid.js.org/syntax/quadrantChart.html) · [requirementDiagram](https://mermaid.js.org/syntax/requirementDiagram.html) · [packet](https://mermaid.js.org/syntax/packet.html) · [architecture](https://mermaid.js.org/syntax/architecture.html) · [kanban](https://mermaid.js.org/syntax/kanban.html) · [xyChart](https://mermaid.js.org/syntax/xyChart.html)

| # | Type | Answers | Use when | Limit |
|---|---|---|---|---|
| 1 | `classDiagram` | What classes exist and how do they relate? | Explaining a code model in a PR | More than about 7 classes becomes unreadable |
| 2 | `journey` | How does a user feel at each step? | Pain points in a flow | Scores 1 to 5 only; not a process map; actor dots keep Mermaid's bright green |
| 3 | `gitGraph` | How do branches and merges run? | Branch strategy in a README | Hand-written history, not read from the repo |
| 4 | `mindmap` | What topics belong under one idea? | Early brainstorm | No flow or order; keep to 3 levels |
| 5 | `timeline` | What happened in which period? | Roadmap or history | Text only; no real date scale (use gantt) |
| 6 | `block-beta` | How are parts laid out in a grid? | Layered architecture sketch | **Beta**; you place blocks by hand; arrows between blocks rendered with a wrong-looking head in 12.4.1, so the sample has none |
| 7 | `C4Context` / `C4Container` | Who uses the system, and what is inside? | C4 levels 1 and 2 as Mermaid's own C4 | Experimental; layout is crude, labels may need `UpdateRelStyle` offsets as in the sample; flowchart in `assets/mermaid-theme.md` is better looking |
| 8 | `quadrantChart` | Which items are high or low on two axes? | Prioritising by two scores | Points are 0 to 1; long labels overlap |
| 9 | `requirementDiagram` | Which requirement is met by which element? | Trace requirement to design or test | Verbose syntax; fixed field names in English |
| 10 | `packet-beta` | What bits and bytes make up a message? | Protocol or file header | **Beta**; bit ranges only |
| 11 | `architecture-beta` | Which services connect to which? | Quick cloud sketch with built-in icons | **Beta**; only 5 built-in icons; manual port sides |
| 12 | `kanban` | What work is in which column? | Board snapshot in a README | Snapshot only; not live |
| 13 | `xychart-beta` | How does a number change over categories? | A small bar or line chart | **Beta**; one chart, few series; the sample sets the bar colour itself because the house theme makes bars pale; real data charts go to `dataviz` |

## 1 · classDiagram

Question: *"What classes exist and how do they relate?"* Limit: keep to about 7 classes.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
classDiagram
  class Order["คำสั่งซื้อ"] {
    +String orderId
    +Decimal total
    +pay()
  }
  class Customer["ลูกค้า"] {
    +String name
    +String email
  }
  class OrderItem["รายการสินค้า"] {
    +int qty
    +Decimal price
  }
  class Product["สินค้า"] {
    +String sku
    +int stock
  }
  Customer "1" --> "*" Order : สั่ง
  Order "1" *-- "*" OrderItem : ประกอบด้วย
  OrderItem "*" --> "1" Product : อ้างถึง
```

## 2 · journey

Question: *"How does the user feel at each step?"* Limit: scores run 1 (bad) to 5 (good).

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
journey
  title ลูกค้าซื้อของจากร้านค้าออนไลน์ (ตัวอย่าง)
  section ค้นหา
    เปิดหน้าร้าน: 4: ลูกค้า
    ค้นหาสินค้า: 3: ลูกค้า
  section ชำระเงิน
    ใส่ตะกร้า: 4: ลูกค้า
    กรอกที่อยู่: 2: ลูกค้า
    จ่ายเงิน: 3: ลูกค้า, ระบบ
  section รับของ
    ติดตามพัสดุ: 5: ลูกค้า
```

## 3 · gitGraph

Question: *"How do branches and merges run?"* Limit: you write the history by hand.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'gitGraph':{'rotateCommitLabel':false}}}%%
gitGraph
  commit id: "เริ่มโปรเจกต์"
  branch feature-cart
  checkout feature-cart
  commit id: "เพิ่มตะกร้า"
  commit id: "คิดค่าส่ง"
  checkout main
  merge feature-cart tag: "v1.1"
  commit id: "แก้บั๊กราคา"
```

## 4 · mindmap

Question: *"What topics sit under one idea?"* Limit: no order and no flow; keep to 3 levels.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
mindmap
  root((ร้านค้าออนไลน์))
    สินค้า
      แคตตาล็อก
      สต็อก
    คำสั่งซื้อ
      ตะกร้า
      ชำระเงิน
    หลังการขาย
      คืนสินค้า
      รีวิว
```

## 5 · timeline

Question: *"What happened in which period?"* Limit: text only, no true date scale.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
timeline
  title แผนงานร้านค้าออนไลน์ (ตัวอย่าง)
  ไตรมาส 1 : เปิดหน้าร้าน : ระบบตะกร้า
  ไตรมาส 2 : ชำระผ่านพร้อมเพย์ : ติดตามพัสดุ
  ไตรมาส 3 : แอปมือถือ
```

## 6 · block-beta

Question: *"How are parts laid out in a grid?"* Limit: beta; you place every block yourself.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
block-beta
  columns 3
  web["หน้าเว็บ"]:3
  api["บริการสั่งซื้อ"] pay["บริการชำระเงิน"] stock["บริการสต็อก"]
  db["ฐานข้อมูล"]:3
```

## 7 · C4Context and C4Container

Question: *"Who uses the system, and what is inside?"* Limit: experimental in Mermaid and the layout is crude. For a good-looking C4, use the flowchart version in `assets/mermaid-theme.md`.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Context
  title ระบบร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า", "สั่งซื้อสินค้า")
  System(shop, "ร้านค้าออนไลน์", "รับคำสั่งซื้อและสต็อก")
  System_Ext(pay, "ผู้ให้บริการชำระเงิน", "รับเงิน")
  Rel(cust, shop, "สั่งซื้อ")
  UpdateRelStyle(cust, shop, $offsetY="-15")
  Rel(shop, pay, "ขอชำระเงิน")
  UpdateRelStyle(shop, pay, $offsetY="-22", $offsetX="-20")
```

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
C4Container
  title ภายในร้านค้าออนไลน์ (ตัวอย่าง)
  Person(cust, "ลูกค้า")
  System_Boundary(shop, "ร้านค้าออนไลน์") {
    Container(web, "หน้าเว็บ", "React", "แสดงสินค้า")
    Container(api, "บริการสั่งซื้อ", "Node.js", "รับคำสั่งซื้อ")
    ContainerDb(db, "ฐานข้อมูล", "PostgreSQL", "เก็บคำสั่งซื้อ")
  }
  Rel(cust, web, "เปิดดู")
  Rel(web, api, "เรียก API")
  Rel(api, db, "อ่านและเขียน")
  UpdateRelStyle(cust, web, $offsetX="40", $offsetY="-25")
  UpdateRelStyle(web, api, $offsetY="-22", $offsetX="-15")
  UpdateRelStyle(api, db, $offsetX="50")
```

## 8 · quadrantChart

Question: *"Which items are high or low on two axes?"* Limit: points run 0 to 1; long labels overlap.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
quadrantChart
  title จัดลำดับงานร้านค้าออนไลน์ (ตัวอย่าง)
  x-axis แรงน้อย --> แรงมาก
  y-axis คุณค่าต่ำ --> คุณค่าสูง
  quadrant-1 ทำก่อน
  quadrant-2 วางแผน
  quadrant-3 ข้าม
  quadrant-4 ทำเมื่อว่าง
  ชำระพร้อมเพย์: [0.3, 0.9]
  แอปมือถือ: [0.9, 0.8]
  ธีมสี: [0.2, 0.2]
```

## 9 · requirementDiagram

Question: *"Which requirement is met by which element?"* Limit: field names stay in English.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
requirementDiagram
  requirement pay_req {
    id: R1
    text: "ลูกค้าชำระเงินได้ภายใน 3 ขั้น"
    risk: medium
    verifymethod: test
  }
  element pay_svc {
    type: "บริการชำระเงิน"
  }
  pay_svc - satisfies -> pay_req
```

## 10 · packet-beta

Question: *"What bits and bytes make up a message?"* Limit: beta; bit ranges only.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
packet-beta
  0-7: "ประเภท"
  8-23: "รหัสคำสั่งซื้อ"
  24-31: "จำนวนรายการ"
  32-63: "ยอดรวม"
```

## 11 · architecture-beta

Question: *"Which services connect to which?"* Limit: beta; the built-in icons are `cloud` `database` `disk` `internet` `server`; you pick the side of each port.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
architecture-beta
  group shop(cloud)[ร้านค้าออนไลน์]
  service web(internet)[หน้าเว็บ] in shop
  service api(server)[บริการสั่งซื้อ] in shop
  service db(database)[ฐานข้อมูล] in shop
  web:R --> L:api
  api:R --> L:db
```

## 12 · kanban

Question: *"What work is in which column?"* Limit: a snapshot, not a live board.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
kanban
  todo[รอทำ]
    t1[เพิ่มช่องทางชำระเงิน]
  doing[กำลังทำ]
    t2[หน้าติดตามพัสดุ]
  done[เสร็จ]
    t3[ตะกร้าสินค้า]
```

## 13 · xychart-beta

Question: *"How does a number change over categories?"* Limit: beta; one chart, few series. A real data chart goes to the `dataviz` skill.

```mermaid
%%{init: {'theme':'base','fontFamily':'Tahoma, Arial, sans-serif','themeVariables':{'fontSize':'13px','primaryColor':'#FFFFFF','primaryTextColor':'#333B4A','primaryBorderColor':'#C6CCD8','lineColor':'#8A93A3','secondaryColor':'#EDF1FB','tertiaryColor':'#F6F7FB','clusterBkg':'#F8F9FC','clusterBorder':'#CBD2DC','edgeLabelBackground':'#FFFFFF','actorBkg':'#FFFFFF','actorBorder':'#C6CCD8','actorTextColor':'#333B4A','signalColor':'#8A93A3','signalTextColor':'#414957','noteBkgColor':'#FFF8E1','noteBorderColor':'#E8D48B','labelBoxBkgColor':'#EDF1FB','labelBoxBorderColor':'#C6CCD8','altBackground':'#F8F9FC'},'flowchart':{'curve':'basis','nodeSpacing':40,'rankSpacing':50},'sequence':{'mirrorActors':false,'actorMargin':60}}}%%
%%{init: {'themeVariables':{'xyChart':{'plotColorPalette':'#2A78D6,#1B4F8F'}}}}%%
xychart-beta
  title "ยอดขายรายเดือน (ตัวอย่าง)"
  x-axis ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย."]
  y-axis "ยอดขาย (พันบาท)" 0 --> 100
  bar [40, 55, 70, 90]
  line [40, 55, 70, 90]
```

## After you draw

Run `node scripts/check-mermaid-theme.mjs <file>` for the theme line, then render with the Mermaid version your host uses and open the image. See `software-diagrams.md` section 6.


## reference: pitfalls.md

# Pitfalls found in practice — HTML skeletons

Symptoms that come up again and again when making figures with the skeletons in `assets/`, with their causes and fixes. Pitfalls of the SVG/Python engine are in [engine-svg-python.md](engine-svg-python.md) section 9.

| Symptom | Cause · fix |
|---|---|
| Arrowheads vanish from the whole figure | The script deletes every `path` before redrawing, including the arrowhead triangle inside `<defs>`. Delete only `path.wire` (the skeletons already do this) |
| A line goes to the wrong box | The `id` is attached to another box that looks the same. Open the console, look for `wire: ไม่พบ id`, and check that the `id` is unique |
| A line aims at the middle of a tall box and cuts across what is inside | Set `tp` / `fp` so the line enters near the top edge |
| Thai vowels disappear | The machine has no Thai font in the list. Install Noto Sans Thai or add an installed font to the list |
| Image is blurry on a slide | Rendered at a 1x multiplier |
| Image has a lot of white margin | You captured the whole page instead of only `.sheet` |
| A line comes loose after editing text | You wrote fixed line coordinates instead of using `WIRES` |
| A label on a line covers a box, a second line or a bend, or hides the line so it cannot be seen | The label sits centred on the line in a gap narrower than the label. Line the tiles up so the line is straight, put the label beside it with `side`, and widen `gap` or break the label with `<br>` ([wires.md](wires.md)) |
| The figure looks pale, or the owner says it looks loud | Colour went into the wrong parts. Strength belongs in tiles, lines and small text; big areas stay white ([design-system.md](design-system.md), "Colour strength") |
| A fresh critic flags the approved house look (icon on every card · pill labels · legend) as AI tells, and the redraw drifts away from what the owner liked (Quanton E3, 2026-12-06) | The owner's approved look wins over the critic's tell list. Five critic rounds took E3 to text-only outside cards, solid sub-project colour, no legend and restacked users, and the owner answered "แบบเก่าสวยกว่า": keep the old look, add shadows, fix the overlaps, change the background. Freeze what the owner liked, change only what was asked, and tell the critic in its brief which parts are the approved look so it does not count them |
| White cards look flat on the sheet (Quanton E3, 2026-12-06) | Keep the house border and add a soft shadow lit from the top left: `0 1px 2px rgba(16,24,40,.06)` plus `0 4px 12px rgba(16,24,40,.06)`; focus box `0 8px 24px -4px rgba(16,24,40,.12)`. The old `0 12px 26px -12px` at 24% black was bottom-heavy and too strong for the owner's "เงาเล็กน้อย" (research 2026-12-06). The owner asked for shadows on the old look ("อาจจะใส่เงา"); dropping the border instead was the critic's idea and went with the rejected round |
| The legend shows colours the figure does not use, or meanings that do not match (Quanton E3, 2026-12-06) | List only colours a reader can see. A tile that shows an app logo hides its tone, so that tone does not count |
| A Thai label breaks mid-phrase, or a line ends with `·` (Quanton E3, 2026-12-06) | Put `<br>` at a phrase boundary yourself and never end a line with `·`: write `ราคาเข้า<br>คำสั่งเทรดออก`, not `ราคา ·<br>คำสั่งเทรด`. Wrap codes and paths in `white-space:nowrap`, so `(NFR-BAK-030)` never splits into `NFR-` and `BAK-030` |
| An arrow stops in empty space beside the box it means, or its head pokes into a borderless card (Quanton E3, 2026-12-06) | The line ends at the unit's box, which is wider than what you see. When the unit has no card of its own, end the line at the edge of its icon tile. On a borderless side card, move the side padding from the card to its rows, so a row is as wide as its card and the arrowhead stops at the card edge |
| A line from a shared outside card ends at a group and the reader cannot tell which member uses it (Quanton E3, 2026-12-06) | Say who uses it in the outside card's description (`Scribe ของ LAB · Pulse ของ INTEL`) and in one footnote line. Splitting the outside cards by user and restacking the members satisfied the critic, but the owner preferred the original layout, so restructure only when the owner asks |
| A footnote line breaks in the middle of a phrase (Quanton E3, 2026-12-06) | One topic per line: put `<br>` between topics and never inside one, keep codes in `nowrap`, and use the secondary-text grey `#4A5466`, not a faint grey, on a tinted background |
| The background is plain white-grey and the white cards do not lift off it (Quanton E3, 2026-12-06: "ปรับสี background ใหม่หน่อย") | Make the sheet plain white `#fff` and let the cards' hairline border and soft shadow lift them. A cool tint lit from the top left (`#FBFCFE` → `#E8EEF6`) was tried next, and the owner then asked for white: "อยากได้พื้นหลังขาวดีกว่า". Add no dot grid unless asked; the critic counted an unrequested dot grid as an AI tell |
| A Thai box name wraps to a second line | The column is too narrow. Widen that column. Do not shrink the font. Compute the width from the longest nowrap phrase: phrase + 32 padding + 66 tile + 16 gap, and wrap every phrase between `·` in `white-space:nowrap` |
| Inner group frame sinks into the sheet | Raise the fill one step and the border to `#CBD2DC` ([design-system.md](design-system.md), "Frames and depth") |
| A label touches a frame border | Widen the gap and keep 8px clear distance from every border ([wires.md](wires.md)) |
| A column title wraps to 2 lines, or the sub-line shows one word | Width is not computed from the longest nowrap phrase. Give the heading row `flex:1; min-width:max-content` |
| Icons used as image files, and the lines go wrong everywhere | The script calculates before the images finish loading. Call `draw()` in `window.onload`, not when the script is read (`figure-cloud.html` already does this) |
| Elbow lines in `figure-flow.html` cross each other | Several lines use the same gap. Set `mx` so a line whose end is higher gets a smaller value, then render again |
| Arrows disappear under the system box | The `.wires` layer has no `z-index`. The flow skeleton sets it already. If you copy to another skeleton, set it there too |
| The figure comes out in the example figure's colour | You forgot to edit `--accent`. Find the project's main colour by `diagram-figures.md` section 5 before rendering |
| A line cuts diagonally across the whole figure | The line starts from a box inside the boundary box. Start it from the edge of the boundary box instead |


## reference: software-diagrams.md

<!-- merged from skill `software-diagrams` on 2026-11-27 · description was: Use when a README or PR needs a quick Mermaid diagram -->
# Software Diagrams

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [1 · Which question, which diagram](#1--which-question-which-diagram)
- [2 · Theme — one set for the whole project](#2--theme--one-set-for-the-whole-project)
- [3 · Diagrams that need real logos (infrastructure)](#3--diagrams-that-need-real-logos-infrastructure)
- [4 · Rules that make it readable](#4--rules-that-make-it-readable)
- [5 · Thai in diagrams](#5--thai-in-diagrams)
- [6 · Render and look — never skip](#6--render-and-look--never-skip)
- [Do not look AI-made](#do-not-look-ai-made)

> **The one rule of this skill:** a diagram answers **one question**.
> If it answers 2 questions, draw 2 pictures.

> **The destination decides the tool:** this skill draws quick diagrams with Mermaid in the house theme, only for a README · Pull Request · note in code.
> For figures in project documents (BRD · SRS · FSD · ADR · ER · process maps), client proposals, slides and print work, go to `diagram-figures.md`. The full table for choosing is at the top of that skill.
>
> **Colour in a figure must carry meaning, not decorate.** If the source document already declares a `doc-theme`, use that value and do not pick new colours per figure (the default is the house set in `design-gate/polished-document-style` · for the meaning of colours see `document-design/references/tokens-and-type.md`):
> A quick diagram uses **one main colour** = "the thing we are talking about" · grey = external/closed systems · white with a grey line (`store`) = data stores · other boxes use the defaults (3 classes `focus` · `ext` · `store` in `assets/mermaid-theme.md`). If you need several colours to separate failure points, exceptions and successes, the figure answers several questions. Split it into new figures or use `diagram-figures.md`.

## When to use this skill

In a README · Pull Request · note in code:

- Explain the system architecture
- Explain the order of work across several parts
- Explain the states of data
- Design a database
- Say what runs on which machine
- Review a diagram someone else drew


Not for: choosing SVG / ASCII / Mermaid → `markdown-visuals.md` · screenshots and wireframes → `ui-craft` + the platform skill · data charts → `ui-craft` part `web-app-design` `tokens.md` heading "สีข้อมูล (กราฟ)" · choosing an architecture → `architecture`

## 1 · Which question, which diagram

**Start from the question, not from the diagram type.**

| The question in the reader's head | Diagram |
|---|---|
| "Who outside does this system talk to?" | C4 level 1 — System Context |
| "What is inside the system? Do the parts run separately?" | C4 level 2 — Container |
| "How is this service divided inside?" | C4 level 3 — Component |
| "When I press this button, what happens, in order?" | Sequence |
| "How can this document change state?" | State |
| "Which table links to which table?" | Entity Relationship (ER) |
| "What machines does the real thing run on, and how many?" | Deployment |
| "Who approves after whom?" | Flowchart (work steps) |
| "A cloud diagram in the repo with real AWS / Azure logos" | Infrastructure — section 3 |
| "I want a nice picture for the client proposal" | Not the job of this skill — `diagram-figures.md` |

**Always draw C4 levels 1 and 2 in full first.** Draw level 3 only for the parts that are truly complex.

## 2 · Theme — one set for the whole project

Put the `%%{init: ...}%%` line on the **very first line** of every diagram, and use the one main colour with the 3 classes `focus` · `ext` · `store`. The main colour is reserved for "the thing we are talking about" only.
The theme line, colour stand-ins, classes and rendered examples are in [`assets/mermaid-theme.md`](../assets/mermaid-theme.md). The table that matches kinds of work to colour tones is in `diagrams/references/colour-by-domain.md`.

> Warning: **`fontFamily` must sit outside `themeVariables`.** If you put it inside, it is silently ignored and Mermaid falls back to its default font.

**Check with a tool before every send.** This rule is forgotten most often:

The scripts are in the `scripts/` folder of this skill. Run them with the script's full path and the `docs` folder of the project being checked (`<path ของ skill>` = the folder where this skill is installed):

```bash
node <path ของ skill>/scripts/check-mermaid-theme.mjs docs          # exit 1 with file:line of each block that lacks %%{init
node <path ของ skill>/scripts/check-mermaid-theme.mjs --self-test   # proves the checker still catches it
```

An agent with no shell cannot run it → the main agent runs it after taking the work back.

## 3 · Diagrams that need real logos (infrastructure)

If an infrastructure diagram that lives in the repo needs real Amazon Web Services (AWS) · Azure · Kubernetes icons, which Mermaid cannot draw, use the **`diagrams`** library (Python + Graphviz), starting from [`assets/infra-diagram.py`](../assets/infra-diagram.py).
Install steps, the commonly used node rules and the traps are in [`assets/diagrams-python.md`](../assets/diagrams-python.md). For cloud diagrams that a client or a slide will show, use `diagram-figures.md`.

## 4 · Rules that make it readable

**No more than 7 boxes.** Past that, readers stop reading (count real boxes, not subgraphs).

**Count boxes before drawing, not after.** If there are more than 7, **split the figure by the order of the story before drawing**. Note the split in `decision-desk/decision-log` and say so in the reply.
Never draw everything and then say so afterwards.

The sample reply to the Thai user (kept in Thai because it is the text the agent says):

```
เนื้อหาที่ให้มามี 20 กล่อง เกินเพดานสามเท่า ขอแยกเป็น 3 รูป:
  รูปที่ 1 — ตอนทดลอง: อะไรเข้า อะไรออก
  รูปที่ 2 — ตอนรันชุดการทดลอง
  รูปที่ 3 — ตอนออกรายงาน
อยากแบ่งแบบอื่น บอกได้ — แยกใหม่ได้
```

> **"Separate files are fine" means you must split.** If the request leaves room to split and the content passes the cap,
> treat it as an order to split, not an option.

**These 3 things do not belong in a diagram.** They are manual content, not a picture, and they swell the boxes until the diagram warps.

| Do not put in | Where it goes |
|---|---|
| Command-line options `--all` `--resume` `--limit N` | `README` or `docs/cli.md` |
| Lists of inputs/outputs for several parts | **A table beside the figure** — columns: component · takes what · gives what · stored where |
| Every file name or path | The same table. Put in the figure only the ones that carry the point |

**A request like "show the input/output too" does not mean draw everything as boxes.**
A box is something that *does work*. What *flows through* is a label on the line. *Detail* goes in the table.

**One level of detail across the whole figure.** If `PostgreSQL` and `OrderRepository.cs` sit in the same figure,
that signals a mix of 2 levels.

**Every line needs a label,** and the label must say **what flows through**, not that they are connected.

```
Wrong: api --> db
Wrong: api -->|ใช้| db
Right: api -->|SQL · อ่าน-เขียนคำสั่งซื้อ| db
```

**One direction.** Top to bottom (`TB`) or left to right (`LR`). Choose one and let no line run backwards.
A backward line means the boxes are in the wrong order. It does not mean you need a double-headed arrow.

**Box name = what it does, not the technology.** Put the technology on a second line in small type.

```
Wrong: [Redis]
Right: ["ที่พักข้อมูลชั่วคราว<br><small>Redis</small>"]
```

**Add a legend when colour or shape carries meaning.**
If you cannot explain why this box has a different colour, that colour should not be there.

## 5 · Thai in diagrams

- **A Thai line label longer than 3 words overlaps the line.** Shorten it, or add `<br>` yourself.
- **Do not use `()` `[]` `{}` in text.** They clash with Mermaid syntax. Always wrap the text in `"..."`.
- **Tone marks float above the box** when `fontSize` is below 12px. Do not go lower.
- Table and field names in an ER diagram use English (matching the real database).
  Descriptions can use Thai.

## 6 · Render and look — never skip

A diagram that was never rendered is still only text, not a picture. Some syntax mistakes give no error in Mermaid,
and the result often does not match what you thought.

```bash
# not installed on the machine · pin the version the theme was tested on (11.17.0 · the latest 12.0.0 as of 2026-10-14 has not been tested with the theme)
npx -y @mermaid-js/mermaid-cli@11.17.0 -i diagram.mmd -o diagram.png -b white -s 2
```

Then **open the image file and look at it with your eyes**. Go through this list:

- [ ] Are there at most 7 boxes?
- [ ] Does every line have a label, and does the label say what flows through?
- [ ] Does any line run in the opposite direction?
- [ ] Does a label overlap a line or a box?
- [ ] Is the Thai text complete, with no missing vowels?
- [ ] Is the level of detail the same across the figure?
- [ ] Does the diagram carry a date and an owner? (without them nobody dares to edit it after a year)
- [ ] Can someone who has never seen this system read it and answer the original question?

**Mermaid limits to know before you waste time:**

| Symptom | Cause |
|---|---|
| `direction LR` inside a subgraph does not work | It is ignored when the subgraph has a line linking out — order the boxes yourself |
| A box is abnormally wide | One long line of text — add `<br>` yourself, Mermaid does not wrap lines |
| Lines overlap in a mess | Too many boxes — Mermaid has no smart line routing, so cut boxes |
| The font does not change | `fontFamily` is in the wrong place (see section 2) |

If you truly cannot get the layout you want and the figure stays in a markdown document, draw an inline SVG per `markdown-visuals.md`. If the figure must look designed, go to `diagram-figures.md`.

To record why a design was chosen, use `architecture`. A figure that must look designed or needs sign-off → `diagram-figures.md`.

## Do not look AI-made

Before sending, walk through item 3 of `design-gate/no-ai-look`. For HTML work, run its script. Every job must also pass eye check 3.2 (web pages also answer items 10–14), because a script result of 0 items is not yet a pass.


## reference: svg-snippets.md

# Inline SVG snippets

Reusable building blocks for inline SVG pictures of a screen inside .md docs (the real mockup is HTML) · used by [SKILL.md](markdown-visuals.md) §1

## Colour: it comes from the subject, not from a ready-made table

If the document or project already has a colour set, use that set.
If not, use the house value `#2A78D6`, write `(รอยืนยัน)` (awaiting confirmation), and carry on without stopping to ask. Propose a tone drawn from the subject in the report: medical green · finance dark blue ·
industrial amber · government navy · general software blue (the full table is in [`diagrams/references/colour-by-domain.md`](../../diagrams/references/colour-by-domain.md))

Define **tokens by role** at the top of the document, then use the same values in every figure in that document:

| Token | Role | Comes from |
|---|---|---|
| `bg-canvas` | Background of the figure | The darkest shade (dark mode) or the lightest (light mode) |
| `bg-surface` | Sheets, panels, cards | Different enough from canvas to show the edge without drawing a line |
| `bg-elevated` | A tile raised one more layer | |
| `accent-primary` | Emphasis, the active state | **The brand colour** (none → `#2A78D6` + `(รอยืนยัน)`) |
| `text-primary` | Main text | Contrast ≥ 4.5:1 against the surface it sits on |
| `text-muted` | Secondary text, placeholder | `rgba(...,0.55)` of `text-primary` |
| `state-success` · `state-warning` · `state-danger` | Status | **Does not change with the brand.** Green always means pass and red always means fail |

**One document, one colour set.** 10 figures in one document with mismatched colours are harder to read than plain figures with matching colours.

## Snippets

> The examples below use one dark-mode colour set as a stand-in only.
> **Change the colour values to match the agreed set before use.** The structure is what you copy, not the colour values.

**Window chrome (desktop app mockup):**
```xml
<rect x="20" y="20" width="600" height="360" rx="10" fill="#2a3245"/>
<circle cx="42" cy="42" r="6" fill="#ff5f57"/>
<circle cx="62" cy="42" r="6" fill="#febc2e"/>
<circle cx="82" cy="42" r="6" fill="#28c940"/>
<text x="320" y="46" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12">Window title</text>
<line x1="20" y1="64" x2="620" y2="64" stroke="rgba(255,255,255,0.08)"/>
```

**Phone frame (mobile mockup):**
```xml
<rect x="100" y="20" width="200" height="400" rx="28" fill="#0a0d14" stroke="#2a3245" stroke-width="2"/>
<rect x="120" y="50" width="160" height="340" rx="6" fill="#1c2230"/>
<rect x="170" y="28" width="60" height="14" rx="7" fill="#0a0d14"/>
```

**Button:**
```xml
<rect x="40" y="100" width="120" height="40" rx="8" fill="#0078d4"/>
<text x="100" y="125" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="14" font-weight="500">Click me</text>
```

**Card with title and body:**
```xml
<rect x="40" y="40" width="240" height="120" rx="12" fill="#2a3245"/>
<text x="60" y="72" fill="#fff" font-family="system-ui" font-size="14" font-weight="600">Card title</text>
<text x="60" y="96" fill="rgba(255,255,255,0.7)" font-family="system-ui" font-size="12">Supporting body text goes here.</text>
<rect x="60" y="116" width="80" height="28" rx="6" fill="#0078d4"/>
<text x="100" y="134" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12">Action</text>
```

**Status badge (top-right of tile):**
```xml
<circle cx="<tile-right-x>" cy="<tile-top-y>" r="9" fill="#e24b4a"/>
<text x="<tile-right-x>" y="<tile-top-y + 4>" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="13" font-weight="500">!</text>
```

**Running dot (indicator below tile):**
```xml
<circle cx="<tile-center-x>" cy="<tile-bottom-y + 12>" r="4" fill="#4cc2ff"/>
```

**Tooltip text (no balloon — plain floating text):**
```xml
<text x="<tile-center-x>" y="<tile-top-y - 12>" text-anchor="middle" fill="#fff" font-family="system-ui" font-size="12" font-weight="500">Tooltip label</text>
```

## Worked example — UI state mockup

Use this pattern by default for showing UI feature states. On GitHub, save the SVG as a file in `docs/figures/` and reference it (inline `<svg>` is dropped there).


## reference: wires.md

# Connector wires — details

Open this when writing `WIRES` or fixing a line that goes the wrong way.

**Within the same column**, use the downward arrow `.down` between boxes. Nothing more to write.

**Across columns**, use the `WIRES` list at the end of the file. The script draws the lines after the layout is done:

```js
{from:"n-browser", fs:"r", to:"n-server", ts:"l", tp:0.10, label:"HTTPS 443"}
//    ^source id   ^exit side ^target id  ^entry side ^position on the edge 0=top 1=bottom
```

The calculation happens after layout because box positions depend on the length of the Thai text.
If you write fixed coordinates, one text edit knocks the lines off across the whole figure.

**Rules:**

- **Lines run only vertically or horizontally, and turn with rounded corners.** The `elbow()` function in the skeleton does this itself (horizontal → vertical → horizontal). Use `mx` to shift the bend when several lines share one gap. Do not write a `path` as a straight line from point to point, because when the boxes at the two ends have different heights, the line goes slanted.
- **Make the line straight first.** A line between two tiles at different heights needs an elbow, and an elbow leaves little straight room for a label. Move the side box down with a top margin until the two tile centres are level, then draw one straight line.
- **A label sits beside its line, or on one straight stretch of its own line.** Never on a bend, an arrowhead, a second line or a box border (owner 2026-12-06: "ข้อความมันดูทับกันตรงเส้นเชื่อม"; the older checker passed exactly these). Put it in the gap between columns, on the longest straight stretch. `side:"above"` (horizontal stretch) or `side:"left"` / `side:"right"` (vertical stretch) moves it 6px off the line, so the line stays whole (`figure-flow.html` already puts every label above its line, so it has no `side`); a label centred on its own stretch is fine only when the stretch is longer than the label plus 16px.
- **The gap must be wider than the label plus 2 × 24px.** If not, raise the `gap` of `.stage`, break the label into 2 lines with `<br>`, or move it with `lp`; do not shrink the font. A label stays at least 8px from any frame border, bend, arrowhead or second line. `scripts/check-figure-geometry.py` fails a label that touches 2 stretches, covers a bend or an arrowhead, or comes within 8px of a box border.
- Move a label along the line with `lp` (0 = source · 1 = target · omit = middle of the line). Two labels in one gap: set `lp` 0.3 and 0.7 so each sits on its own stretch with 24px clear. Request and response are two single-ended lines, not a double arrow (Azure Well-Architected, opened 2026-12-06).
- For a line not yet really connected, use `planned:true` to get a dashed line, and **explain the meaning in the footnote.**
- **No more than 5** cross-column lines per figure, because beyond that the figure turns into a spider web.
- Connect to the **smallest box that is correct**, not the large box around it. If a box is very tall, set `tp` so the line does not aim at the middle of the box.
- A label on a line says **what flows through**, such as `HTTPS 443`, not `เชื่อมต่อ` (connect). If there is nothing to say about a line, leave the label off rather than writing "use".


---

# skill: web-service-essentials

Use when building an HTTP backend, login, config, uploads or audit

# web-service-essentials — the basic parts every HTTP backend needs before its first business endpoint

> **The one rule:** before writing the first business endpoint, the service must be able to answer "Are you still alive? · Are you ready for work? · Which version are you running now?" If it cannot, on the day the system goes down you will be guessing blind.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| New service, health check, ping, readiness, version endpoint | This file: section 1 |
| Kubernetes probes, response shape, graceful shutdown, how to check the endpoints | [`references/health-and-shutdown.md`](references/health-and-shutdown.md) |
| One error format, status codes, request id | [`references/error-format.md`](references/error-format.md) |
| What must exist before deploy (timeouts, body limit, CORS, security headers), ready-made code | [`references/pre-deploy-and-code.md`](references/pre-deploy-and-code.md) |
| Login with sessions, JWT, OAuth, SSO, MFA, passwords, lockout, API keys, RBAC | [`references/auth-implementation-patterns.md`](references/auth-implementation-patterns.md) |
| Settings differ by environment, secrets must stay hidden, `.env` files | [`references/config-and-secrets.md`](references/config-and-secrets.md) |
| Users upload files, or the app serves stored files | [`references/file-upload-and-storage.md`](references/file-upload-and-storage.md) |
| The system must record who did what and when | [`references/audit-trail.md`](references/audit-trail.md) |
| Ready-made libraries and sample code | [`references/libraries-and-code.md`](references/libraries-and-code.md) |
| Stack-specific setup (.NET, Angular, Node, Python) | [`references/per-stack.md`](references/per-stack.md) |

## When to use this skill

- Starting a new service / REST API / microservice
- Someone asks for a health check, ping, readiness, liveness, or version endpoint
- Deploying to production for the first time, or moving into Docker/Kubernetes
- You must set one API error format for the whole system

## When **not** to use it

- To design business endpoints, use the command `/api-design`
- For URL style · paging · dates · API ids, use `api-design`
- For log format, use `errors-and-logs`
- To choose an architecture, use `architecture`
- To check responses against OpenAPI in CI or catch breaking changes, see `api-design` [`references/contract-testing.md`](../api-design/references/contract-testing.md)

---

## 1 · The 4 basic endpoints

| Endpoint | What it answers | auth | Checks dependencies | Who calls it |
|---|---|:---:|:---:|---|
| `GET /ping` | `pong` (text) | no | no | load balancer, every second |
| `GET /health/live` | the process is still alive | no | **no** | orchestrator (restarts if dead) |
| `GET /health/ready` | ready to take traffic | no | yes | orchestrator (removes from the pool) |
| `GET /version` | what is running | no* | no | a person, when tracing a problem |

> **live must not check dependencies.** This is the most common mistake.
> If `/health/live` checks the database (DB) and the DB goes down briefly, Kubernetes will **kill every pod**
> even though the app itself is fine. When the DB comes back, no pod is left to take traffic.
> The dependency check belongs in `/health/ready`, which only removes a pod from the pool for a while.

\* If you do not want the public to see the commit hash in `/version`, restrict it so only the internal network can call it.

Open `references/health-and-shutdown.md` (section 1, continued) for the Kubernetes wiring, the response shape and the 3 states. Every check must have a timeout (default 3 seconds).

**Never send a stack trace or connection string out through these endpoints**, because anyone can call them.

## Steps

1. Build the 4 endpoints above. Open `references/health-and-shutdown.md` for the probe wiring and response shape.
2. Set one error format and a request id for the whole system: open `references/error-format.md` (sections 2 and 3).
3. Make shutdown graceful: open `references/health-and-shutdown.md` (section 4).
4. Before deploy, go through `references/pre-deploy-and-code.md` (section 5) and check the work with `references/health-and-shutdown.md` (section 7).

## Check before done

- **Never** store passwords in plain text or with MD5, SHA-1 or raw SHA-256. Use Argon2id, or bcrypt with cost 12 or more.
- **Never** put a secret in git, in a log, or in a file sent to the browser. Log only "set" or the last 4 characters of a secret.
- **Never** use the file name the user sent as the stored name. Check the file's real contents, not its extension, and strip EXIF location data from photos.
- **Never** edit or delete an audit record. Write a correction entry instead, and never record passwords, tokens, ID card numbers or health data in it.
- Every request, outgoing call and database query has a timeout, and the checks in `references/pre-deploy-and-code.md` (section 5) and `references/health-and-shutdown.md` (section 7) pass before deploy.
- **Never** send a stack trace or connection string out through an error body or a health endpoint. Send `requestId` instead.


## reference: audit-trail.md

<!-- merged from skill `audit-trail` on 2026-11-27 · description was: Use when a system must record who did what and when -->
# Audit trail

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When to use another skill, or together](#when-to-use-another-skill-or-together)
- [1 · audit log ≠ application log](#1--audit-log--application-log)
- [2 · Fields every entry must have](#2--fields-every-entry-must-have)
- [3 · Which events to record](#3--which-events-to-record)
- [4 · How to record "what changed"](#4--how-to-record-what-changed)
- [5 · Never edit after writing](#5--never-edit-after-writing)
- [6 · Who can view, and what must not be recorded](#6--who-can-view-and-what-must-not-be-recorded)
- [7 · Show it to people](#7--show-it-to-people)

> **One rule:** a trail cannot be built after the fact.
> The day a customer asks "who changed this price", if it was not recorded beforehand, it can never be answered.

## When to use this skill

- The system has approvals, money, user permissions, or personal data
- A customer or auditor can ask "who did it, when, and what was changed from what to what"
- There was a dispute over edited data and nobody could answer
- The system falls under the Personal Data Protection Act (PDPA) or a standard that must be checkable after the fact

## When to use another skill, or together

| Job | skill | |
|---|---|---|
| Logs for technical troubleshooting | `errors-and-logs` | instead |
| Metrics and alerts | `incidents-and-monitoring` | instead |
| Columns `created_by` `updated_at` in working tables | `database-design` | instead |
| Permissions and identity verification | `auth-implementation-patterns.md` | instead |
| Consent and data-subject rights | `pdpa-compliance` | instead |
| Requirements on what to keep and for how many years | `requirements-writing` | together |

---

## 1 · audit log ≠ application log

| | application log | **audit log** |
|---|---|---|
| Who reads it | developers, when troubleshooting | auditors · customers · the legal team |
| What it records | anything that helps troubleshooting | **only events with business meaning** |
| Where it is kept | files · a log collection system | **a table in the database**, or storage that cannot be overwritten |
| Lifetime | 7–90 days | **years, as the law or contract requires** |
| Can it be edited | does not matter | **never edit, never delete** |
| Can it be lost | some loss is acceptable | **cannot be lost.** If the write fails, the transaction must fail with it |

> **Always keep these 2 separate.** An audit log mixed into the general log files
> gets deleted by the log retention period within a month, and nobody finds it when it is needed.

---

## 2 · Fields every entry must have

| Field | Example | Note |
|---|---|---|
| `id` | UUIDv7 | sortable by time |
| `occurred_at` | `2026-09-25T09:42:13.482Z` | **UTC**, and the time it happened, not the time it was recorded |
| `actor_id` | `1042` | the user id, not the name, because names can change |
| `actor_type` | `user` · `system` · `api_client` | automated jobs need an identity too |
| `actor_ip` · `user_agent` | | keep only when needed for the audit |
| `action` | `order.cancelled` | **a past-tense verb**, in one style across the system |
| `entity_type` · `entity_id` | `order` · `1042` | the thing acted on |
| `changes` | `{"status":{"from":"confirmed","to":"cancelled"}}` | only the fields that changed |
| `reason` | "ลูกค้าโทรแจ้งยกเลิก" (customer phoned to cancel) | required for actions that need a reason |
| `correlation_id` | `01J9Z8…` | links back to the application log |
| `result` | `success` · `denied` | **denied attempts must be recorded too** |

> **A denied action is worth more than a successful one**, because someone trying to reach something
> they have no right to is what auditors most want to see, and it is the best warning sign there is.

---

## 3 · Which events to record

**Record:**

| Group | Examples |
|---|---|
| money and contracts | create/cancel/refund · price change · discount change |
| approvals | approve · reject · send back for fixing |
| permissions and identity | grant/revoke permission · create/close account · change password · consecutive failed logins |
| personal data | view · edit · export · delete |
| system settings | changing a value that affects the whole system |
| bulk data access | exporting a report · downloading a name list |

**Do not record:** ordinary screen views · searches · sorting · clicks that change nothing.
An audit log that records everything is worth the same as none, because nothing can be found in it.

**Name actions in one style across the system:** `<entity>.<past-tense verb>`, for example `order.cancelled` · `user.role_granted` ·
`invoice.exported` · `patient_record.viewed`

---

## 4 · How to record "what changed"

| Method | Good | Bad |
|---|---|---|
| **Record only the changed fields (from/to)** ✓ | small, readable at once | to see the whole picture you must trace back |
| Record the whole row before and after | full picture | grows very fast and risks keeping more sensitive data than needed |
| Record only that "it was edited" | smallest | **cannot answer the question**, so do not use it |

```jsonc
"changes": {
  "status":       { "from": "confirmed", "to": "cancelled" },
  "total_amount": { "from": "1250.00",   "to": "0.00" }
}
```

**For sensitive fields, record only that it changed, not the value:**

```jsonc
"changes": { "password_hash": { "changed": true } }
```

---

## 5 · Never edit after writing

- Grant the audit table only **INSERT and SELECT**. The account the app uses must have no UPDATE or DELETE permission.
- Write in the same transaction as the real data change. **If the audit write fails, the transaction must fail with it.**
- Never edit history to "tidy up". If a record is wrong, add a correction entry. Do not overwrite.
- A system that needs stronger protection should chain the entries with hashes, to prove nobody inserted or deleted anything.

**Retention** follows the law or the contract. Accounting documents in Thailand usually must be kept 5 years.
When the period ends, move them to cheap storage. Never delete them without someone's approval.

---

## 6 · Who can view, and what must not be recorded

| Topic | Rule |
|---|---|
| Read permission | only roles with an audit duty, and **reading the audit log must also be recorded in the audit** |
| Export | record every time who exported which period |
| **Must not record** | passwords · tokens · ID card numbers · health data · the content of personal data |
| Record instead | point to **which item** was viewed or edited, not the content inside |

> `patient_record.viewed` with the `entity_id` is enough. **Never copy test results into the audit log.**
> Otherwise the audit log becomes the most sensitive data store in the system, without anyone meaning it to.

---

## 7 · Show it to people

The history screen must filter by at least 4 things: **time period · actor · action type · which item**.

Show it as a sentence people can read, not raw JSON (the sample below is the Thai text shown to Thai users: on 25 Sep 2569 [B.E.; 2026] at 16:42, Somchai (sales) cancelled order SO-2026-00042, status: confirmed → cancelled, reason: customer phoned to cancel):

```
25 ก.ย. 2569 16:42  สมชาย (ฝ่ายขาย)  ยกเลิกคำสั่งซื้อ SO-2026-00042
                    สถานะ: ยืนยันแล้ว → ยกเลิก · เหตุผล: ลูกค้าโทรแจ้งยกเลิก
```

Show the time in the viewer's time zone, but store it as UTC (see `i18n-and-locale`).


## reference: auth-implementation-patterns.md

<!-- merged from skill `auth-implementation-patterns` on 2026-11-27 · description was: Use when building login with sessions, JWT, OAuth or SSO -->
# auth-implementation-patterns — secure login, token, MFA and authorization choices

Contents: [Use when](#use-when) · [Steps](#steps) · [Check before done](#check-before-done) · [Order of steps](#order-of-steps-in-each-flow) · [MFA](#pattern-4-multi-factor-authentication-mfa) · [API auth](#api-authentication-และ-authorization-patterns)

## Use when
- Building login/signup/logout or a password reset flow.
- Adding multi-factor authentication (MFA): TOTP, SMS, WebAuthn.
- Choosing session vs token authentication.
- Integrating OAuth or OpenID Connect (OIDC) logins, or single sign-on (SSO) with SAML or OIDC.
- Designing API authentication (API keys, JSON Web Token (JWT), OAuth).
- Reviewing existing auth code for security issues.

## Steps

1. **Choose the pattern by who is authenticating.**
   - Browser user, first-party app → session cookies (`HttpOnly`, `Secure`, `SameSite`). Cross-domain → JWT in an `HttpOnly` cookie, never `localStorage`.
   - Mobile app → OAuth 2.0 PKCE flow.
   - Service-to-service → same org: mTLS or service mesh; external: OAuth 2.0 Client Credentials.
   - Third-party developer → API keys (with rotation) or OAuth.

2. **Sessions (server-rendered apps, monoliths, one domain).** Cookie `HttpOnly` + `Secure` + `SameSite=Lax` (or Strict). Session ID cryptographically random, ≥ 128 bits. Store in Redis with a time-to-live (TTL), not in app memory if more than one instance runs. Idle timeout 30 min, absolute timeout 8–12 hours. Issue a new session ID when privileges change (login, role change). On logout, delete the session from the store. Avoid: session inside a JWT (cannot revoke) · session token in `localStorage` (cross-site scripting (XSS) can steal it) · same ID after login (session fixation).

3. **JWT (microservices, mobile, single-page app (SPA) with a backend API).** JWT is overused: with a single backend, sessions are simpler and safer. Algorithm `RS256` or `ES256`, not `HS256` for distributed systems. Access token 5–15 min. Refresh token lives days, is stored separately, is revocable, and is replaced each time it is used. Required claims `sub`, `iat`, `exp`, `iss`, `aud`. Store in an `HttpOnly Secure` cookie. Have a way to cancel tokens (blocklist, short expiry). Avoid: accepting `alg: none` (check the algorithm explicitly) · skipping signature verification · sensitive data in the payload (base64, not encrypted).

4. **OAuth 2.0 / OIDC ("Login with Google/GitHub", handing login to an identity provider (IdP)).** Always Authorization Code Flow with PKCE, even for confidential clients (steps in [order of steps](#order-of-steps-in-each-flow)). Validate the `id_token` signature with the IdP's JWKS, and validate `aud`, `iss`, `exp`, `nonce`. Use the `state` parameter against cross-site request forgery (CSRF) and validate it. Match `code_verifier` to `code_challenge`. Use a library (Auth0, Passport.js), do not write your own. Avoid: implicit flow · Resource Owner Password Credentials flow (both deprecated).

5. **MFA.** For a new app use WebAuthn (passkeys) by default (no shared secret to steal). Use TOTP when users need easy standard 2FA. Use SMS or email only as a last resort (SMS is not safe against SIM swap). Details: [MFA details](#pattern-4-multi-factor-authentication-mfa).

6. **Passwords.**
   - Hash with **Argon2id** (preferred) or **bcrypt** with cost ≥ 12. Never MD5, SHA-1, raw SHA-256 or plain text.
   - Policy per NIST SP 800-63B-4 (checked 2026-10-14): minimum **15 characters** when the password is the only factor, **8** when used only inside MFA. Check against breached passwords (Have I Been Pwned (HIBP) API). Allow long passphrases (any maximum at least 64) and special characters. No forced composition rules, no forced regular changes (only on suspected breach).
   - Reset flow: the response is the same whether or not the email exists. Token random, ≥ 256 bits, stored as a hash, expires in 15 minutes. After the new password is set, revoke all old sessions and send a confirmation email. All 9 steps: [order of steps](#order-of-steps-in-each-flow).

7. **Lockout and rate limiting.** 5 failed attempts in 15 min → lock 15 min; 10 in 1 hour → lock 1 hour; key on IP + email together. Message "Too many failed attempts. Try again in 15 minutes." Never "Account locked." (reveals the account exists). Use existing tools: [`libraries-and-code.md`](libraries-and-code.md).

8. **API authentication.** API key for simple server-to-server · OAuth 2.0 Client Credentials for service-to-service · mTLS for high-security internal · HMAC signing for webhooks. For an API key, show the secret once at creation, store it as a hash, let users revoke it at once. Table: [API authentication table](#api-authentication-และ-authorization-patterns).

9. **Authorization.** RBAC (Role-Based Access Control) as the main model; ABAC (Attribute-Based Access Control) when permissions depend on data attributes. Check at every endpoint, on the server, using the user from the session or token. Never trust a role sent by the client or JWT claims as the authorization source.

## Check before done
- [ ] Session ID regenerated on login (fixation)
- [ ] CSRF token or SameSite cookie
- [ ] Rate limiting (brute force) and HIBP check or MFA (credential stuffing)
- [ ] Redirect URLs on an allowlist (open redirect)
- [ ] Same error message every time (user enumeration)
- [ ] Constant-time comparison (timing attacks)
- [ ] No token in the URL; header or cookie only
- [ ] Logout invalidates on the server
- [ ] Authorization re-checked after a role change
- [ ] No homemade crypto or auth; no reversible password storage

## References
- [`libraries-and-code.md`](libraries-and-code.md) — open when choosing a library or needing hashing and rate-limit samples
- [`sources.md`](sources.md) — NIST source and check date

---

## Reference material merged from `auth-flows.md`, `mfa.md` and `api-auth-and-authorization.md` (2026-12-01)

## Order of steps in each flow

Step-by-step order for session, JWT, OAuth with PKCE and password reset. Use it when writing code, or when reviewing whether the code covers every step. The requirements and mistakes to avoid are in `SKILL.md`

### Pattern 1: Session-Based Auth — Flow

```
1. User submits credentials
2. Server validates, creates session ID
3. Server stores session in Redis/DB
4. Server sets HttpOnly Secure cookie
5. Client sends cookie on every request
6. Server looks up session, identifies user
```

### Pattern 2: JWT — Flow

```
1. User submits credentials
2. Server validates, signs JWT
3. Client stores JWT (in HttpOnly cookie preferred)
4. Client sends JWT on every request (Authorization header or cookie)
5. Server verifies signature, extracts claims
```

### Pattern 3: OAuth 2.0 / OIDC — Authorization Code Flow with PKCE

PKCE = Proof Key for Code Exchange. It stops a stolen code from being swapped for a token.

```
1. App → IdP: /authorize?code_challenge=...
2. User logs in at IdP
3. IdP → App: /callback?code=...
4. App → IdP: /token (with code_verifier)
5. IdP → App: access_token + id_token + refresh_token
```

### Pattern 5: Password reset flow

```
1. User requests reset (enter email)
2. Server: always show "if email exists, link sent" (don't leak)
3. Generate random token (≥ 256 bits), hash it, store with expiry (15 min)
4. Email link with raw token
5. User clicks → /reset?token=...
6. Server hashes input, compares, verifies expiry
7. User sets new password (apply policy)
8. Invalidate all existing sessions
9. Send confirmation email
```

## Pattern 4: Multi-Factor Authentication (MFA)

Details of all 3 types of multi-factor authentication. Use it when choosing or building MFA

### TOTP (Google Authenticator, Authy)
**When:** standard two-factor login (2FA), easy for users. TOTP = time-based one-time password.

```
Setup:
1. Server generates random secret (160 bits)
2. Server shows QR code: otpauth://totp/...?secret=...
3. User scans with authenticator app
4. User confirms with first code
5. Server stores secret encrypted

Verify:
1. User enters 6-digit code
2. Server computes expected code(s) (±1 window for clock drift)
3. Match → grant access
```

### WebAuthn (Passkeys) — Future-proof
**When:** you want login that phishing can't beat, no SMS, hardware keys

- Use `@simplewebauthn` library
- Supports Touch ID, Face ID, YubiKey
- No shared secret, so nothing to phish
- Default for new apps in 2026+

### SMS / Email codes
**When:** there's no other option (users without smartphone apps)

- Note: SMS is **NOT secure** (SIM swap attacks)
- Use only as a last resort, never as the main method
- Use strict rate limits
- Codes: 6 digits, 5 min expiry

## API Authentication และ Authorization Patterns

How each type of API authentication works, principles for managing API keys, and examples of RBAC and ABAC

### Pattern 7: API Authentication

| Method | Use case | Token format |
|--------|----------|--------------|
| **API Keys** | Server-to-server, simple | `sk_live_xxx` |
| **OAuth 2.0 Client Credentials** | Service-to-service | JWT bearer |
| **mTLS** (both sides present certificates) | High-security, internal | X.509 certs |
| **HMAC signing** | Webhook verification | `HMAC-SHA256` |

#### API Key best practices
- Prefix with environment: `sk_test_xxx`, `sk_live_xxx`
- Show the secret ONCE, when it is created
- Store it hashed (like a password)
- Allow scopes/permissions per key
- Allow expiry and replacement
- Show when each key was last used
- Let users revoke a key instantly

### Authorization Patterns (after authentication)

#### RBAC (Role-Based Access Control)
```
User → Role → Permissions
e.g., user@example.com → admin → [users.read, users.write, billing.read]
```

#### Enforcing a role on an endpoint
- Check on the server in middleware before the handler runs; never trust a role sent by the client
- Deny by default: a route with no rule is closed
- No or bad credentials → `401`; signed in but without the role → `403`; do not reveal whether the resource exists
- Test both: a request without the role gets `403`, one with it gets `200` (name tests after the rule, e.g. `A01_non_manager_gets_403`)

#### ABAC (Attribute-Based) — fine-grained
```
Allow if user.department === resource.department AND action === "read"
```


## reference: config-and-secrets.md

<!-- merged from skill `config-and-secrets` on 2026-11-27 · description was: Use when settings differ by environment or secrets need hiding -->
# Config and secrets

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When to use another skill instead, or together](#when-to-use-another-skill-instead-or-together)
- [1 · Tell config and secret apart first](#1--tell-config-and-secret-apart-first)
- [2 · Order of priority: later values override earlier ones](#2--order-of-priority-later-values-override-earlier-ones)
- [3 · Check at boot: if any value is missing, die at once](#3--check-at-boot-if-any-value-is-missing-die-at-once)
- [4 · Naming environment variables](#4--naming-environment-variables)
- [5 · `.env` and `.env.example`](#5--env-and-envexample)
- [6 · Where to keep secrets](#6--where-to-keep-secrets)
- [7 · Rotation](#7--rotation)
- [8 · When a secret leaks: order matters more than speed](#8--when-a-secret-leaks-order-matters-more-than-speed)
- [9 · Do not let secrets flow out other ways](#9--do-not-let-secrets-flow-out-other-ways)
- [10 · Frontend config: nothing in it is secret](#10--frontend-config-nothing-in-it-is-secret)

> **2 rules:**
> 1. The same code must run in every environment. The only difference is config.
> 2. A secret must not be in git, not in logs, and not in any file sent to the browser.

## When to use this skill

- Starting a project, or adding a new environment.
- You need to store a connection string, API key, certificate, or signing key.
- You find a hardcoded value in code and must move it out.
- A secret leaked into git, or you suspect it did: go to step 8 at once.

## When to use another skill instead, or together

| Task | Skill | |
|---|---|---|
| Storing secrets in a pipeline · approval gates | `cicd-and-release` | instead |
| Secrets in a Jenkinsfile (`withCredentials` · single quote) | `cicd-and-release` | together |
| Kubernetes secrets kept out of values.yaml (External Secrets · SealedSecret) | `infra-and-deploy` | together |
| Designing login, tokens, user permissions | `auth-implementation-patterns.md` | instead |
| Keeping sensitive values out of logs | `errors-and-logs` | instead |
| Database connection strings | `database-design` | together |
| Recording a secret leak · steps during the incident | `incidents-and-monitoring` | together |

**How to do it in each language and framework** is in `per-stack.md`.

---

## 1 · Tell config and secret apart first

| | config | secret |
|---|---|---|
| Examples | API address, log level, page size, time zone, feature flag | Database password, API key, token signing key, certificate |
| Allowed in git | ✓ yes | ✗ never |
| Who can see it | The whole team | Only those who need it |
| If it leaks | No harm | Must be revoked and replaced at once |
| Changes how often | With the work | On a rotation schedule |

> **If you cannot decide which one it is, treat it as a secret.** Being too careful costs only a small annoyance.
> But if you guess wrong, the key stays in git history forever.

---

## 2 · Order of priority: later values override earlier ones

```
1. Defaults in code             (safe, really usable for dev)
2. Config file per environment  (appsettings.Production.json, config/production.yaml)
3. Environment variables
4. Secret store                 (Key Vault, Secrets Manager, Kubernetes secret)
5. Arguments at launch          (for troubleshooting only)
```

**Defaults must be safe.** If someone forgets to set a value, the system must run in its strictest mode.
For example `DEBUG=false` · `ALLOWED_ORIGINS=` empty · Transport Layer Security (TLS) on, not the opposite.

---

## 3 · Check at boot: if any value is missing, die at once

> **Important:** this step is worth the most on this page.
> A system that boots with wrong config will break at 2 a.m. in a function that is rarely used.
> A system that **refuses to boot** on wrong config tells you at deploy time, when you can still roll back.

Node zod example: `per-stack.md` section 2. The pattern is a schema that parses `process.env` once at boot, so an invalid value kills the process and names the value.

**What to check:** every value is present · types are right · values are in the accepted range ·
keys are long enough · values banned on production (`JWT_SECRET=dev-secret` must fail).

**Print a config summary at boot:** the value names, and the values that are not secrets.
For a secret, print only "set" or the last 4 characters, never the full value.

---

## 4 · Naming environment variables

```
<system>_<group>_<name>

APP_DB_HOST          APP_DB_PASSWORD
APP_REDIS_URL        APP_SMTP_PASSWORD
APP_FEATURE_NEW_CHECKOUT
```

| Rule | Reason |
|---|---|
| Uppercase with underscores | The convention on every operating system |
| Start with a system prefix | Avoids clashing with the system's `PATH`, `HOME`, `USER` |
| Same name in every environment | Values may differ, but names must not, or every move between environments means editing code |
| Put the unit in the name | `APP_TIMEOUT_SECONDS`, not `APP_TIMEOUT` |
| Do not put the environment name in the variable name | ✗ `APP_PROD_DB_HOST` |

---

## 5 · `.env` and `.env.example`

| File | In git | Role |
|---|:--:|---|
| `.env.example` | ✓ | The list of **all** required values, with explanations and example values that are not real |
| `.env` | ✗ | Real values on each developer's machine |
| `.env.production` | ✗ | **This file should not exist at all**, because production uses a secret store |

```bash
# .gitignore
.env
.env.*
!.env.example
```

```bash
# .env.example
APP_DB_HOST=localhost              # database address
APP_DB_PASSWORD=change-me          # important: the real value is in the team's 1Password vault
APP_JWT_SECRET=                    # important: generate with: openssl rand -base64 48
APP_LOG_LEVEL=debug
```

**Update `.env.example` in the same commit that adds a new value.**
Otherwise the next person who clones hits an error nobody can explain.

> **A `.env` added to `.gitignore` too late:** once the file has been tracked, even once,
> adding it to `.gitignore` later **does not remove it from history.** Run `git rm --cached` and treat the secret as leaked.

**Pre-commit gate**: `.gitignore` blocks only files you know by name, but a key pasted by mistake into code or YAML needs a scanner. Install gitleaks as a pre-commit hook in every repo (`gitleaks git --pre-commit --staged` in gitleaks 8.19 and later · earlier versions use `gitleaks protect --staged`) and rerun it in CI over the whole history with `gitleaks git --redact`. If the hook fails, never use `--no-verify`; move the value out first. If you find one in history, go to step 8 at once, not just delete the line.

---

## 6 · Where to keep secrets

| Situation | Use | Note |
|---|---|---|
| Developer machine | A `.env` that stays out of git; for .NET use `dotnet user-secrets` | Never use production values |
| Small team sharing | The team's password manager (1Password, Bitwarden) | Not chat, not email, not a Google Sheet |
| Production in the cloud | Azure Key Vault · AWS Secrets Manager · Google Secret Manager | Grant access with a managed identity, not another key |
| Kubernetes | External Secrets Operator pulling from a vault above | A Kubernetes secret is only base64, **not encryption** |
| You really must store in git | SOPS or sealed-secrets (encrypt before commit) | Last resort |

**Permissions:** each service reads only its own secrets, environments are fully separate, and
no account can read all of them, except an admin account whose access is logged.

---

## 7 · Rotation

**Design for it from day one**, not when you finally have to rotate.

| Must have | Detail |
|---|---|
| Two values valid at once | During the change, both the old and the new value must work, or you must shut the system down |
| Reload without restart | Or accept that you need one deploy, and write down that it must be done |
| Schedule | Token signing key 90 days · database password 180 days · certificate 30 days before expiry |
| Automatic | A task that depends on someone remembering ends up done by nobody |

**A token signing key must carry an id (key id)**, so that after signing new tokens with the new key,
you can still verify old tokens that have not expired.

---

## 8 · When a secret leaks: order matters more than speed

1. **Revoke the old value first:** disable that key at its source.
2. Issue a new value, then deploy.
3. Check past logs for anyone using it from a place that is not ours.
4. Remove it from git history (`git filter-repo`) and tell everyone to clone again. (If you must force push, wait for the user's approval and tell the team first.)
5. Record the incident with `incidents-and-monitoring`.

> **Step 4 is not step 1**, because deleting the commit does not make the key any safer.
> Anyone who forked or cloned already, and the provider's backups, still have the old value.
> **Treat every secret that has ever been in git as leaked**, even if the repo is private.

---

## 9 · Do not let secrets flow out other ways

| Leak path | How to close it |
|---|---|
| Logs | The list of terms to mask is in `errors-and-logs` |
| Error messages sent to the client | Return only a `requestId`, not a stack trace or connection string |
| Crash reports / error trackers | Set a sensitive-data filter before sending out |
| Shell command history | Use `read -s` or read from a file, instead of typing the value on the command line |
| `docker history` | Do not put secrets in `ARG`/`ENV` at build time; use a mount at run time instead |
| Backup files and dumps | Encrypt them and store them where you control access |
| Screenshots in documents and issues | Always mask before attaching |

---

## 10 · Frontend config: nothing in it is secret

> **Important:** everything in a file the browser loads **is public information**,
> whether it is named `VITE_SECRET_KEY` or sits in a file minified until it is unreadable.
> Minifying code is not encryption. Open DevTools and you can see it.

| Allowed in the frontend | Must stay on the server only |
|---|---|
| API address · environment name | API keys of any external service |
| Publishable key of a payment provider | The secret key of the same provider |
| Feature flags that are not secret | Pricing rules · approval thresholds |
| Web ID of an analytics tool | Tokens that call a third party's API |

**If you need to change a value without rebuilding,** load `/config.json` when the app starts,
instead of embedding the value at build time (`import.meta.env`), which locks the value into the built files.

---


## reference: error-format.md

# Error format and request id

Sections 2 and 3 of the old `SKILL.md`: the one error format (RFC 9457) and the request id rules.

## 2 · One error format for the whole system

Follow **RFC 9457 (`application/problem+json`)**, which is a real standard, so you do not invent your own.

```jsonc
// 422 — the format is right, but the data fails a rule (see the table below)
{
  "type": "https://api.example.com/errors/validation",
  "title": "ข้อมูลที่ส่งมาไม่ถูกต้อง",
  "status": 422,
  "detail": "จำนวนสินค้าต้องมากกว่า 0",
  "instance": "/api/v1/orders",
  "requestId": "a3f9c1b2",              // matches the cid in the log — trace the case at once
  "errors": [                           // validation only · every field in one response
    { "field": "items[0].qty", "code": "min_value", "message": "ต้องมากกว่า 0" }
  ]
}
```

- `field` is the full path including array indexes · `code` is for programs · `message` is for people

| Status | Use when |
|---|---|
| 400 | Malformed data |
| 401 | Not yet authenticated |
| 403 | Authenticated but not allowed |
| 404 | The thing does not exist |
| 409 | Conflicts with current state (duplicate, overwrite) |
| 422 | Format is right but breaks a business rule |
| 429 | Called too often — must have `Retry-After` |
| 500 | Our side broke — **never send internal details out**, send `requestId` instead |

### Endpoint that takes a batch

- **Check every item before saving any.** If one item is wrong, reject the whole batch with 422 (this file's validation status; the course rule only says reject the whole batch) and save nothing. Reason: a half-saved batch leaves the caller unsure what is stored.
- **Save in one transaction.** Reason: a failure midway then rolls back instead of leaving part of the batch.
- **Say which item failed and why.** Use the `errors` array with the index in `field`, for example `items[2].text` with `code: "max_length"`. Report all bad items in one response. Reason: the caller fixes the batch in one pass.
- **Check size limits first.** An empty batch or one over the maximum count is rejected before the items. Reason: it is cheaper and the answer is the same for every item.
- For a file import with the same rule, see `data-import-export` (the "All or nothing" mode). Example: CWN2026 course `05_Final_Homework/README.md` rules G1 and G2 and the `submit-error` note, viewed 2026-12-14.

> **A 500 must say only "an error occurred, please report this requestId".** The real details stay in the log.
> Sending a stack trace out is like handing the system's blueprint to someone looking for a way in.

---

## 3 · Request id

- Accept it from the **`X-Request-Id`** header only when it matches `^[A-Za-z0-9-]{1,64}$` · if it is missing or does not match → create a new one (a uuid cut to 8 characters).
  This value goes into every log line. If you accept it as is, the sender can insert new lines or fake text into the log (log injection).
- **Return it in a response header every time**, including on errors.
- Put it in every log line (see `errors-and-logs`) and in the error body.
- Pass it on to the downstream service every time you call across systems.

When a customer calls to say "it broke", ask for the requestId and `grep` once to find the whole story.


## reference: file-upload-and-storage.md

<!-- merged from skill `file-upload-and-storage` on 2026-11-27 · description was: Use when users upload files or an app serves stored files -->
# Accepting file uploads and storing files

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When to use another skill instead, or together](#when-to-use-another-skill-instead-or-together)
- [1 · Check before accepting](#1--check-before-accepting)
- [2 · Where to store](#2--where-to-store)
- [3 · Naming the stored file](#3--naming-the-stored-file)
- [4 · Sending files back to the user](#4--sending-files-back-to-the-user)
- [5 · Images](#5--images)
- [6 · Deleting and retention](#6--deleting-and-retention)

> **One rule:** a file a user sends is untrusted data.
> The file name, the extension, the type the browser reports, and the size it claims can **all be faked**.

## When to use this skill

- A screen lets users attach files, images, or documents.
- The system must store files and send them back for viewing or download.
- You must decide where to keep the files.
- Some files should be hidden from others, but right now anyone with the link can open them.

## When to use another skill instead, or together

| Task | Skill | |
|---|---|---|
| Import Excel/CSV and load the data into the system | `data-import-export` | instead |
| Permissions: who may access what | `auth-implementation-patterns.md` | instead |
| Process large files as a background job | `async-messaging` | instead |

---

## 1 · Check before accepting

| What to check | How |
|---|---|
| **File type** | Read the **contents** (magic bytes). Do not trust the extension or `Content-Type`. |
| **Size** | Enforce it on the server **and** at the front-facing request receiver. A check in the browser is only a convenience. |
| Files per request | Set a limit. |
| Total size per user | Set a quota, or one person uses up all the space. |
| Allowed types | **An allow list, not a deny list.** |

```
Typical allow list: jpg · png · webp · pdf · xlsx · docx · csv
Always forbidden: executables (exe, sh, bat) · server script files (php, aspx, jsp) · svg that has not been sanitised
```

> **SVG is HTML.** It can run scripts. To accept it, sanitise it first or convert it to PNG.
>
> **Check the size before reading the file into memory.** Otherwise a 5 GB file kills the server
> before the size-check code gets to run.

**Virus-scan** any file that other people will download. While the scan result is pending, set the status to `pending`
and give nobody access.

---

## 2 · Where to store

| Store | Good for | Note |
|---|---|---|
| **object storage** (S3 · Azure Blob · GCS) | The default to use | Scales · has expiring links built in |
| The server's disk | A small, single-machine system | **Must sit outside the folder the web serves**, and must be backed up |
| In the database | Very small files that must be in the same transaction | Grows fast · backups get much slower |

> Wrong: **keeping files in the app's folder.** They vanish on every deploy, and with several instances they cannot see each other.
> Wrong: **keeping files directly in the folder the web serves.** Someone uploads a script file and runs it.

**The database holds only metadata; the file itself lives elsewhere.** The metadata table needs the columns
`id` · `original_name` · `stored_key` · `content_type` · `size_bytes` · `checksum` ·
`uploaded_by` · `uploaded_at` · `scan_status` · `owner_entity_type` · `owner_entity_id`

---

## 3 · Naming the stored file

**Never use the file name the user sent as the real stored name.**

```
Wrong: uploads/รายงาน (1).xlsx              spaces · Thai · brackets
Wrong: uploads/../../etc/passwd             escapes the folder
Right: 2026/09/25/01J9Z8K7X2M4.xlsx         random · split into folders by date
```

- The real stored name is a random value (UUIDv7 or ULID) + an extension that you have **verified**.
- Keep the user's original name in the database, and send it back on download through a header.
- Split folders by date. One folder with millions of files is slow and cannot be browsed.
- Store a checksum too. It detects duplicates and checks the file is not corrupted.

---

## 4 · Sending files back to the user

| File | How to send |
|---|---|
| Public (logo, product image) | A direct URL through a CDN is fine |
| **Private** (document, receipt, user photo) | **A signed link that expires** in 5–15 minutes |

> **A "hard-to-guess link" is not access control.** Links get forwarded, logged by proxies,
> and left in the `Referer` header. For a private file, **check permission every time**, then issue a temporary link.

- For large files, let the user upload straight to object storage with a link we sign, so the file does not pass through the app.
  **The checks in §1 are still all required.** This route bypasses the app, so restore the checks like this:
  - **When signing the link:** limit size and type inside the signature. S3 uses a presigned POST whose policy has `content-length-range` and a `Content-Type` condition (a presigned PUT cannot enforce size). Other providers have equivalents, for example GCS uses the header `x-goog-content-length-range`.
  - **When signing the link:** set the key yourself (a random name as in §3) in a holding folder · keep the link's expiry short · save a metadata row with `scan_status = pending`.
  - **After the upload finishes** (a storage event, or the user reports it done): read the real magic bytes from the object · compare the real size with the limit · virus-scan. If it passes, move it to the real store and set `clean`. If it fails, delete or quarantine it.
  - While `pending`, issue no download link to anyone.
- When serving a file for download, set `Content-Disposition` and `Content-Type` correctly,
  and never send back user-uploaded HTML in a way that lets the browser render it.
- If you can, serve user files from a different domain than the app, so scripts in a file cannot reach the app's cookies.

---

## 5 · Images

- **Never send the original camera image to the screen.** An 8 MB photo on a phone is a page that does not load.
- Pre-generate 2–3 sizes (thumbnail · medium · a downsized full size).
- **Strip EXIF.** The photo holds the location where it was taken, and users do not know they are publishing it.
- Convert to WebP if the browser supports it.
- Rotate the image according to EXIF before you strip EXIF, or phone photos come out sideways.
- If the file is large or there are many, resize as a background job (see `async-messaging`).

---

## 6 · Deleting and retention

| Topic | Rule |
|---|---|
| Deleting the parent record | A job must also hunt down and delete the orphan files left behind. |
| Order of deletion | Delete the metadata first, then the file. An orphan file is harmless, but metadata pointing to a file that is gone breaks the screen. |
| An uploaded file never linked to anything | Delete it after 24 hours. |
| Retention | Set it per file type · a file with personal data needs an expiry date (see `pdpa-compliance`). |
| Backup | Files belong in the backup plan just like the database, **and a restore must have been tested for real.** |


## reference: health-and-shutdown.md

# Health endpoints, shutdown and checks

Details of sections 1, 4 and 7 of `SKILL.md`: Kubernetes probes, response shapes, graceful shutdown and the check list. Contents: [Probes](#1--the-4-basic-endpoints-continued) · [Shutdown](#4--graceful-shutdown) · [Check the work](#7--check-the-work)

## 1 · The 4 basic endpoints (continued)

**Wire it to Kubernetes like this** — live and ready must point to different paths, or the point above means nothing.

```yaml
livenessProbe:            # dead → restart the container
  httpGet: { path: /health/live, port: 3000 }
  initialDelaySeconds: 15 # let the app start first, or it gets killed before it can listen
  periodSeconds: 10
  failureThreshold: 3     # restart only after 3 failures in a row (30 seconds)
readinessProbe:           # not ready → remove from the Service for a while, no restart
  httpGet: { path: /health/ready, port: 3000 }
  initialDelaySeconds: 5
  periodSeconds: 10
```

For an app with a long warm-up (loading a model · a big cache), add a `startupProbe` pointing to `/health/live` with a high `failureThreshold`, instead of stretching the liveness `initialDelaySeconds`.

### Response shape (the same in every language)

```jsonc
// GET /health/ready → 200 normally · 503 when a critical dependency is down
{
  "status": "up",                       // up | degraded | down
  "timestamp": "2026-08-31T09:42:13.482Z",
  "checks": {
    "db":    { "status": "up",   "durationMs": 12 },
    "redis": { "status": "up",   "durationMs": 3 },
    "mail":  { "status": "down", "durationMs": 3001, "error": "smtp timeout" }
  }
}
```

```jsonc
// GET /version → 200
{
  "name": "orders-api", "version": "1.4.0", "commit": "abc1234",
  "buildTime": "2026-08-31T09:00:00Z", "env": "production", "host": "pod-7f9c"
}
```

**3 states, not 2:**
- `up` — everything is normal → 200
- `degraded` — a **non-critical** dependency is down (such as email) but the service can still take traffic → 200
- `down` — a critical dependency is down (such as the DB) → **503**

**Every check must have a timeout** (default 3 seconds). Otherwise a hung dependency
makes the health endpoint hang too, and the orchestrator makes the wrong decision for the whole system.

**Never send a stack trace or connection string out through these endpoints**, because anyone can call them.

---

## 4 · Graceful shutdown

On a new deploy the orchestrator sends `SIGTERM`. If the app dies at once, requests in progress are cut off midway.

```
SIGTERM → 1. Stop accepting new requests (make /health/ready answer down at once)
          2. Wait for in-flight requests to finish (timeout 15–30 seconds)
          3. Close the DB pool / queues / files
          4. exit(0)
```

> Step 1 matters more than it looks. `/health/ready` must answer `down` about 5 seconds **before** the real shutdown,
> so the load balancer removes us from the pool in time. Otherwise traffic keeps arriving while we are closing.

---

## 7 · Check the work

```bash
curl -i localhost:8080/ping                    # 200 pong
curl -s localhost:8080/health/live  | jq
curl -s localhost:8080/health/ready | jq
curl -s localhost:8080/version      | jq

# stop the DB and call again — ready must be 503 but live must still be 200
docker stop mydb && curl -i localhost:8080/health/ready && curl -i localhost:8080/health/live
```

- [ ] `/health/live` does **not** touch the DB — it still answers 200 with the DB stopped
- [ ] `/health/ready` answers 503 when a critical dependency is down
- [ ] When a non-critical dependency is down, the result is `degraded` + 200 (still takes traffic)
- [ ] Every check has a timeout — make a dependency hang, and the endpoint must answer within ~3 seconds
- [ ] `/version` matches the commit actually deployed
- [ ] Every response has `X-Request-Id`, including a 500
- [ ] Trigger a 500 and confirm no stack trace / connection string leaks out
- [ ] After `SIGTERM`, in-flight requests finish before the app closes
- [ ] `/ping` is not written to the log (or the file fills up with pings)


## reference: libraries-and-code.md

# Libraries and example code

Sample code for storing passwords, rate-limiting tools, and recommended libraries by language

## Password storage — code

```typescript
// Good (using bcrypt)
const hash = await bcrypt.hash(password, 12);
const valid = await bcrypt.compare(password, storedHash);

// Bad
const hash = crypto.createHash('sha256').update(password).digest('hex');
```

## Rate limiting tools

Use existing tools:
- `express-rate-limit` (Node.js)
- `django-ratelimit` (Django)
- Cloudflare / AWS WAF (edge)

## Library Recommendations

| Stack | Library | Notes |
|-------|---------|-------|
| Node.js | `passport`, Auth.js, Better Auth | Lucia v3 is deprecated (lucia-auth.com, checked 22 Oct 2026) so do not start new work on it; Better Auth status (รอยืนยัน, check before use) |
| Python | `authlib`, `PyJWT` (or `joserfc`) | authlib for OAuth; python-jose is rarely maintained (รอยืนยัน) |
| Go | `oauth2`, `golang-jwt` | Standard |
| Rust | `axum-login`, `jsonwebtoken` | — |
| Any | Auth0, Clerk, Supabase Auth | Managed (faster) |


## reference: per-stack.md

# .NET and Angular

> Caution: the code in this file is **not yet compiled or tested** (unlike `assets/health.node.js` and
> `assets/health_py.py`, which have been run against every endpoint). It is the standard setup of
> ASP.NET Core. On the first run, compare the response with the shape in SKILL.md section 1.

---

## Contents

1. [ASP.NET Core — health checks](#aspnet-core--health-checks)
2. [Angular — the calling side](#angular--the-calling-side)
3. [Comparison table](#comparison-table)

---

## ASP.NET Core — health checks

```bash
dotnet add package AspNetCore.HealthChecks.NpgSql
dotnet add package AspNetCore.HealthChecks.Redis
dotnet add package AspNetCore.HealthChecks.Network   # AddSmtpHealthCheck อยู่ในแพ็กเกจนี้
```

```csharp
builder.Services.AddHealthChecks()
    // tag "ready" = ตัวที่ /health/ready จะเรียก · ไม่ติด tag = ไม่ถูกเรียกที่ไหนเลย
    .AddNpgSql(cs, name: "db", timeout: TimeSpan.FromSeconds(3), tags: ["ready", "critical"])
    .AddRedis(redisCs, name: "redis", timeout: TimeSpan.FromSeconds(3), tags: ["ready", "critical"])
    .AddSmtpHealthCheck(o => { }, name: "mail",
        failureStatus: HealthStatus.Degraded,          // ไม่ critical → degraded ไม่ใช่ down
        tags: ["ready"])
    // ตอนกำลังปิด → Unhealthy → /health/ready ตอบ 503 (ดู "Graceful shutdown" ข้างล่าง)
    .AddCheck<ShutdownHealthCheck>("shutdown", tags: ["ready", "critical"]);
```

```csharp
// ---- ping: เบาที่สุด ไม่ผ่าน middleware ที่ไม่จำเป็น ----
app.MapGet("/ping", () => Results.Text("pong")).ExcludeFromDescription();

// ---- liveness: ไม่เรียก check ตัวไหนเลย (predicate = _ => false) ----
// ถ้าเผลอให้เช็ค DB ตรงนี้ DB สะดุด = Kubernetes ฆ่า pod ยกแถว
app.MapHealthChecks("/health/live", new HealthCheckOptions
{
    Predicate = _ => false,
    ResponseWriter = WriteLive,
});

// ---- readiness: เฉพาะ check ที่ติด tag "ready" ----
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = c => c.Tags.Contains("ready"),
    ResponseWriter = WriteReady,
    ResultStatusCodes =
    {
        [HealthStatus.Healthy]   = StatusCodes.Status200OK,
        [HealthStatus.Degraded]  = StatusCodes.Status200OK,     // ยังรับ traffic ได้
        [HealthStatus.Unhealthy] = StatusCodes.Status503ServiceUnavailable,
    },
});

app.MapGet("/version", () => Results.Ok(new
{
    name = "orders-api",
    version = typeof(Program).Assembly.GetName().Version?.ToString() ?? "0.0.0",
    commit = Environment.GetEnvironmentVariable("GIT_SHA") ?? "unknown",
    buildTime = Environment.GetEnvironmentVariable("BUILD_TIME") ?? "unknown",
    env = app.Environment.EnvironmentName,
    host = Environment.MachineName,
}));
```

Make the response match the same format as the other stacks:

```csharp
static Task WriteReady(HttpContext ctx, HealthReport report)
{
    ctx.Response.ContentType = "application/json; charset=utf-8";
    return ctx.Response.WriteAsJsonAsync(new
    {
        status = report.Status switch
        {
            HealthStatus.Healthy  => "up",
            HealthStatus.Degraded => "degraded",
            _                     => "down",
        },
        timestamp = DateTimeOffset.UtcNow,
        checks = report.Entries.ToDictionary(
            e => e.Key,
            e => new
            {
                status = e.Value.Status == HealthStatus.Healthy ? "up" : "down",
                durationMs = (int)e.Value.Duration.TotalMilliseconds,
                // ข้อความเท่านั้น ห้ามส่ง exception เต็ม ๆ — endpoint นี้เปิดสาธารณะ
                error = e.Value.Exception?.Message,
            }),
    });
}

static Task WriteLive(HttpContext ctx, HealthReport _)
{
    ctx.Response.ContentType = "application/json; charset=utf-8";
    return ctx.Response.WriteAsJsonAsync(new { status = "up", timestamp = DateTimeOffset.UtcNow });
}
```

### Error envelope (RFC 9457)

ASP.NET Core already ships `ProblemDetails`. Use it, and do not invent your own format.

```csharp
builder.Services.AddProblemDetails(o => o.CustomizeProblemDetails = ctx =>
{
    ctx.ProblemDetails.Instance = ctx.HttpContext.Request.Path;
    ctx.ProblemDetails.Extensions["requestId"] =
        ctx.HttpContext.Response.Headers["X-Request-Id"].ToString();
});

app.UseExceptionHandler();      // แปลง exception ที่หลุดเป็น problem+json ให้อัตโนมัติ
app.UseStatusCodePages();
```

### Graceful shutdown

Make `/health/ready` answer down for a short while before the real shutdown, so the load balancer removes the instance from its pool in time.
Use `IHostedLifecycleService.StoppingAsync` (.NET 8 and later), because the host calls it **before** it stops Kestrel (after `ApplicationStopping`).
So you can wait with `await Task.Delay` without blocking a thread, and the server still answers 503 for the load balancer to see.

```csharp
// สถานะร่วม: ตัวรอปิดเขียน · health check อ่าน
public sealed class ReadinessState { public volatile bool IsShuttingDown; }

public sealed class ShutdownHealthCheck(ReadinessState state) : IHealthCheck
{
    public Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken ct = default) =>
        Task.FromResult(state.IsShuttingDown
            ? HealthCheckResult.Unhealthy("shutting down")
            : HealthCheckResult.Healthy());
}

public sealed class DrainOnShutdown(ReadinessState state) : IHostedLifecycleService
{
    public async Task StoppingAsync(CancellationToken ct)
    {
        state.IsShuttingDown = true;                       // /health/ready → 503 ทันที
        await Task.Delay(TimeSpan.FromSeconds(5), ct);     // รอ load balancer ตัดออก
    }
    public Task StartingAsync(CancellationToken ct) => Task.CompletedTask;
    public Task StartAsync(CancellationToken ct)    => Task.CompletedTask;
    public Task StartedAsync(CancellationToken ct)  => Task.CompletedTask;
    public Task StopAsync(CancellationToken ct)     => Task.CompletedTask;
    public Task StoppedAsync(CancellationToken ct)  => Task.CompletedTask;
}

// ก่อน builder.Build()
builder.Services.AddSingleton<ReadinessState>();
builder.Services.AddHostedService<DrainOnShutdown>();
builder.Services.Configure<HostOptions>(o =>
    o.ShutdownTimeout = TimeSpan.FromSeconds(30));   // รวมเวลารอ 5 วินาทีข้างบน + request ที่ค้าง
```

Host shutdown order (.NET 8+): `ApplicationStopping` → `StoppingAsync` → `StopAsync` of the hosted services (including Kestrel) → `StoppedAsync` → `ApplicationStopped` — per the .NET Generic Host page at learn.microsoft.com (checked 22 Oct 2026)

### What to turn on before deploy

Register services only **before** `builder.Build()`. After Build the service list is read-only, and calling `builder.Services.Add…` then throws `InvalidOperationException` at app start.

```csharp
// ---- ก่อน Build: ลงทะเบียน service ----
builder.Services.Configure<KestrelServerOptions>(o => o.Limits.MaxRequestBodySize = 1_048_576);
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    // อย่างน้อยที่ /login และที่ส่งรหัสผ่านใช้ครั้งเดียว (One-Time Password · OTP)
    o.AddFixedWindowLimiter("login", w => { w.PermitLimit = 5; w.Window = TimeSpan.FromMinutes(1); });
});
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
    p.WithOrigins("https://app.example.com")   // ระบุ origin ห้าม AllowAnyOrigin คู่กับ cookie
     .AllowAnyHeader().AllowAnyMethod().AllowCredentials()));

var app = builder.Build();

// ---- หลัง Build: ลำดับ middleware ----
if (!app.Environment.IsDevelopment())
    app.UseHsts();                             // ตั้งแค่ Strict-Transport-Security · ไม่ใช้ตอน dev เพราะเบราว์เซอร์จำค่าไว้
app.UseHttpsRedirection();
app.Use(async (ctx, next) =>                   // header ที่ UseHsts ไม่ได้ตั้งให้
{
    ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
    ctx.Response.Headers["Content-Security-Policy"] = "frame-ancestors 'none'";
    ctx.Response.Headers["X-Frame-Options"] = "DENY";   // สำหรับเบราว์เซอร์เก่า
    await next();
});
app.UseCors();
app.UseRateLimiter();

app.MapPost("/api/v1/login", Login).RequireRateLimiting("login");
```

To avoid writing your own middleware, use the package `NetEscapades.AspNetCore.SecurityHeaders` (`app.UseSecurityHeaders()`) which sets the full basic header set

---

## Angular — the calling side

**Interceptor that adds a request id to every request** (pairs with `errors-and-logs`):

```ts
export const requestIdInterceptor: HttpInterceptorFn = (req, next) => {
  const id = crypto.randomUUID().slice(0, 8);
  return next(req.clone({ setHeaders: { 'X-Request-Id': id } }));
};
```

**Turn problem+json into a message the user can understand**:

```ts
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);
  return next(req).pipe(
    catchError((e: HttpErrorResponse) => {
      const p = e.error;                       // ProblemDetails
      // 500 ไม่มีรายละเอียดให้แสดง — โชว์ requestId เพื่อให้ผู้ใช้แจ้งทีมได้
      const msg = p?.detail || p?.title || 'เกิดข้อผิดพลาด';
      toast.error(p?.requestId ? `${msg} (รหัสอ้างอิง ${p.requestId})` : msg);
      return throwError(() => e);
    }),
  );
};
```

**System status page**, so the support team can check it without calling a developer:

```ts
this.http.get<ReadyResponse>('/health/ready').subscribe(r => this.status.set(r));
// r.status = 'up' | 'degraded' | 'down' → แสดงเป็น pill สีเขียว/เหลือง/แดง
// (ใช้คลาส .pill-green / .pill-amber / .pill-red จาก ui-craft ส่วน web-app-design)
```

---

## Comparison table

| Topic | .NET | Node/Express | Python/FastAPI |
|---|---|---|---|
| health | `AddHealthChecks()` + tag | `createHealthRouter()` | `make_health_router()` |
| error envelope | `ProblemDetails` (built in) | `express-problem-json` or write your own middleware | `HTTPException` + custom handler |
| request id | middleware + `LogContext` | `AsyncLocalStorage` | `ContextVar` + middleware |
| graceful shutdown | `IHostedLifecycleService.StoppingAsync` | `server.close()` on `SIGTERM` | FastAPI `lifespan` context |
| security headers | `UseHsts()` (HTTP Strict Transport Security (HSTS) only) + a short middleware or `NetEscapades.AspNetCore.SecurityHeaders` | `helmet` | `secure` middleware |
| OpenAPI | `Microsoft.AspNetCore.OpenApi` (`AddOpenApi()` + `MapOpenApi()` · ships with the template since .NET 9) · alternatives: Swashbuckle / NSwag | `swagger-jsdoc` | built in at `/docs` |
| rate limit | `AddRateLimiter` | `express-rate-limit` | `slowapi` |

## Wiring the ready-made health router

```js
// Node
app.use(createHealthRouter({
  version: { name: 'orders-api', version: '1.4.0', commit: process.env.GIT_SHA },
  checks: {
    db:   async () => { await pool.query('SELECT 1'); },          // critical
    mail: { critical: false, run: async () => { await smtp.verify(); } },
  },
}));
```

```python
# Python
app.include_router(make_health_router(
    version={"name": "orders-api", "version": "1.4.0", "commit": os.getenv("GIT_SHA")},
    checks={"db": lambda: db.execute("SELECT 1"),
            "mail": {"critical": False, "run": smtp.verify}},
))
```


## reference: pre-deploy-and-code.md

# Pre-deploy list and ready-made code

Sections 5 and 6 of the old `SKILL.md`: what must exist before deploy, and the ready-made code files.

## 5 · What must exist before deploy (not optional)

- **Timeouts everywhere**: incoming requests, outgoing calls, and DB queries. Without a timeout, the moment a downstream is slow, the whole system hangs with it.
- **Limit body size** (for example 1MB) to stop memory blowing up from a large payload.
- **Cross-Origin Resource Sharing (CORS) names the origin explicitly** — `*` is allowed only for a public API with no cookies.
- **Rate limit** at least on the login endpoint and on anything that sends a one-time password (OTP)/email.
- **Security headers**: `X-Content-Type-Options: nosniff` · `Content-Security-Policy: frame-ancestors 'none'` (replaces the old `X-Frame-Options` header · also add `X-Frame-Options: DENY` for old browsers) ·
  `Strict-Transport-Security` (HTTP Strict Transport Security · HSTS)
  Node: `helmet` sets them all in one line · .NET: `UseHsts()` sets only HSTS, and the rest needs a short middleware or the package `NetEscapades.AspNetCore.SecurityHeaders` (example in `references/per-stack.md`)
- **Turn off the full error page in production** (`app.UseDeveloperExceptionPage()` in dev only)
- **Put the version in the path**: `/api/v1/...` from day one, because moving later costs much more.
- **OpenAPI** generated from the real code, not written by hand and then forgotten.

---

## 6 · Ready-made code

| File | Stack | Status |
|---|---|---|
| `assets/health.node.js` | Node / Express | ✓ all 4 endpoints run and tested, plus the degraded/down/timeout cases |
| `assets/health_py.py` | Python / FastAPI | ✓ run and tested the same way, results match on every field |
| `references/per-stack.md` | .NET (ASP.NET Core health checks) + Angular | Caution: not yet compiled or tested |

Usage snippets for the Node and Python routers: [`references/per-stack.md`](per-stack.md).


## reference: sources.md

# Sources · auth-implementation-patterns

- Password policy (minimum 15 characters as the only factor, 8 inside multi-factor authentication, breached-password check, no composition rules, no forced rotation, maximum at least 64): NIST SP 800-63B-4 §3.1.1.2, https://pages.nist.gov/800-63-4/sp800-63b.html, checked 2026-10-14.


---

# skill: errors-and-logs

Use when code can fail, needs retry or timeout, or writes logs

# errors-and-logs — handle failures on purpose and write logs people can read

> **One rule:** catch an error only when you can really do something about it, and log each failure once, at the outermost layer.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| Code calls a network, database, file or another system; "should I retry?"; "the user sees a blank error" | [`references/error-handling-patterns.md`](references/error-handling-patterns.md) |
| Writing or reviewing log lines, log levels, log files, "nothing in the log" | [`references/logging-standards.md`](references/logging-standards.md) |
| Code for a specific stack (.NET, Angular, Node, Python) | [`references/per-stack.md`](references/per-stack.md) |

## Steps every part shares

1. **Decide where the error is handled.** Inner layers (DB, HTTP, files) let it pass or turn it into a domain error. Business logic catches only where a real fallback exists. The outermost layer (controller, handler, main) catches everything, logs once, and returns an answer the user understands.
2. **Sort the failure before you act.** A user mistake, a transient failure, a rate limit, a permanent failure, or our own bug. Only a transient failure or a rate limit may retry, and only after the time the server asks for.
3. **Give every outside call a timeout.** Most libraries wait forever by default. The total retry time must be shorter than the caller's own timeout.
4. **Write the log line in the shared format.** Time with timezone, level 5 characters wide, an 8-character correlation id, the source module, one sentence, then `key=value` context. Read `references/logging-standards.md` section 1 for the full layout.
5. **Show the user a message they can act on, and log the detail.** Never send a stack trace or SQL text to the user.

## Check before done

- **Never log** passwords, tokens or API keys, cookies or Authorization headers, OTP or PIN, card numbers or CVV, national ID numbers, health data, or full payloads that hold personal data. Check that a test log with `password` and `token` prints `***`.
- Never write an empty `catch`, and never `return null` in place of an error. If you really swallow an error, write the reason in a comment next to it.
- A write that retries carries an idempotency key, or a customer may be charged twice.
- A person waiting on a screen gets at most 1 automatic retry, then a retry button they press themselves.
- Each outside dependency has at least one failure-path test (timeout, 5xx, bad payload).

## References

- [`references/sources.md`](references/sources.md) and [`references/error-handling-patterns.md`](references/error-handling-patterns.md) — error patterns and where the ideas came from
- [`assets/logger.node.js`](assets/logger.node.js) and [`assets/logger_py.py`](assets/logger_py.py) — tested logger starters with password masking
- Retry numbers for background jobs live in `async-messaging`; alarms and error-rate metrics live in `incidents-and-monitoring`


## reference: error-handling-patterns.md

<!-- merged from skill `error-handling-patterns` on 2026-11-27 · description was: Use when writing code that can fail, with retry and timeout -->
# Error handling

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When to use another skill, or use it alongside](#when-to-use-another-skill-or-use-it-alongside)
- [1 · Where to catch, where to let it pass](#1--where-to-catch-where-to-let-it-pass)
- [2 · The message to the user ≠ the message in the log](#2--the-message-to-the-user--the-message-in-the-log)
- [3 · Classify before deciding](#3--classify-before-deciding)
- [4 · Timeout and retry](#4--timeout-and-retry)
- [5 · Circuit breaker](#5--circuit-breaker)
- [6 · Partial failure](#6--partial-failure)
- [7 · Check before sending](#7--check-before-sending)
- [References](#references)

> **The one rule:** catch an error only when you **can really do something about it.**
> Catching it and doing nothing is worse than not catching, because the system keeps going while it is already broken inside.

## When to use this skill

- Writing code that calls the network, a database, files, or another team's system
- Deciding whether to retry, how many times, and how long to wait
- The user sees "an error occurred" and does not know what to do next
- Tracing a problem and finding nothing in the log because someone caught and discarded the error

## When to use another skill, or use it alongside

| Task | Skill | |
|---|---|---|
| The JSON shape of errors the API sends out | `web-service-essentials` · `api-design` | instead |
| Log line format and data masking | `logging-standards.md` | instead |
| Fixing one specific bug someone reported | `fix-at-source/targeted-fix` | instead |
| Steps when the system is really down | `incidents-and-monitoring` | instead |
| Error-rate metrics and alerts | `incidents-and-monitoring` | alongside |
| Where a failed background job goes next | `async-messaging` | alongside |
| Error messages that must be translated into several languages | `i18n-and-locale` | alongside |
| Tests for failure cases | `test-automation` | alongside |

---

## 1 · Where to catch, where to let it pass

| Layer | What to do |
|---|---|
| Innermost layer (calls DB, HTTP, files) | **let it pass**, or convert it into a domain error that has meaning |
| Business logic layer | catch only where there is a real fallback (a default value, a backup data source) |
| **Outermost layer** (controller, handler, main) | **catch everything** · log once · convert to an answer the user understands |

> **Log in one place only, the outermost layer.** If every layer catches, logs, and rethrows,
> 1 error becomes 10 log lines and nobody knows they are the same event.

**3 things you must never do:**

```csharp
try { ... } catch { }                      // wrong: swallowed silently
try { ... } catch (Exception) { return null; }   // wrong: the caller gets null and never learns what happened
catch (Exception ex) { log.Error(ex); throw; }   // wrong: logs again at every layer
```

**If you really mean to swallow it, write the reason:**

```csharp
catch (SmtpException ex)
{
    // swallowed on purpose — a failed notification email should not make the order fail
    log.Warning(ex, "ส่งอีเมลยืนยันไม่สำเร็จ orderId={OrderId}", order.Id);
}
```

---

## 2 · The message to the user ≠ the message in the log

| | The user sees | The log keeps |
|---|---|---|
| Content | what happened · what to do next | stack trace · variable values · request id |
| Language | the user's language | English is fine |
| Internal detail | **none at all** | allowed |
| Link between the 2 sides | **a reference code** | the same code |

```
Wrong: "เกิดข้อผิดพลาด" (An error occurred)   the user cannot tell what to do
Wrong: "SqlException: timeout expired"      leaks internal detail, and they cannot read it anyway
Right: "บันทึกไม่สำเร็จเพราะระบบตอบช้า ลองอีกครั้งใน 1 นาที (อ้างอิง: 01J9Z8K)"
       (Save failed because the system was slow. Try again in 1 minute. Reference: 01J9Z8K)
```

**A good message has 3 parts**: what happened · why (if you can say) · what to do next.
The reference code is the same correlation id as in `logging-standards.md`.

---

## 3 · Classify before deciding

| Type | Example | What to do | Log level |
|---|---|---|---|
| **User mistake** | incomplete input, wrong format | tell them to fix it · **do not retry** | no log needed |
| **Transient** | timeout · 503 · deadlock · dropped connection | **may retry** | warning |
| **Rate limited** | 429 Too Many Requests | may retry **after the time `Retry-After` gives** (if absent, use the formula in §4) · never fire faster than that | warning |
| **Permanent** | 404 · 401 · data fails a condition | do not retry · say so clearly | warning |
| **Our bug** | null reference · cannot convert the type | do not retry · **someone must fix it** | error |
| **Inconsistent data** | totals do not match, an impossible state | stop · **call a person** | error + alert |

> **Retrying an error that no number of tries will cure means firing again at a system that is already down, so it falls harder.**
> Sending `400` or `401` another 100 times gets the same answer.

---

## 4 · Timeout and retry

**Every call that leaves the process needs a timeout** — the default in most libraries is "wait forever"

| Call | A timeout that works in general |
|---|---|
| Ordinary database query | 5–10 seconds |
| Internal HTTP | 3–5 seconds |
| External HTTP | 10–30 seconds |
| Heavy background job | set it from the real work, and it must be possible to cut it off |

**The retry formula** (service-to-service calls · jobs in a queue use the numbers in [`async-messaging`](../../async-messaging/SKILL.md) §4 · when a person sits waiting on the screen → see the last item below):

```
at most 3 tries · exponential delay + jitter
try 1 waits 1 second · try 2 waits 2 · try 3 waits 4  (each ±20% random)
```

- **You need the random part** — otherwise every instance retries at the exact same moment and hits the target system again together
- **The total retry time must be less than the caller's timeout**, or the caller has given up while we are still trying
- **Retrying a write needs an idempotency key**, or the customer is charged twice (see `api-design`)
- **A person sits waiting on the screen** → at most 1 automatic retry, then show a "ลองอีกครั้ง" (try again) button for them to press (do not use the 3 tries of the formula above)

---

## 5 · Circuit breaker

When the target is down, firing more does not help. It only makes us hang along with it.

```
closed (normal) → N failures in a row → open (do not call at all, answer with an error at once)
                → wait X seconds → half-open: let 1 request try → success: back to closed · failure: stay open
```

A default that works: if 5 calls fail in a row within 30 seconds, keep the circuit open for 60 seconds.

**Add one when** — calling an external system that has gone down before · calling across several services · a slow target spreads the slowness to us
**Not needed when** — calling your own database · a job that runs once a day

---

## 6 · Partial failure

Work that handles many items must be able to answer **"8 of 10 succeeded, where did the other 2 go?"**

| Style | Fits |
|---|---|
| All or nothing (transaction) | money · stock · anything that breaks when half done |
| Do what you can, then report the items that failed | data import · notifying many people |

The second style must **return the failed items with a reason for each**, not just say "some items failed".

**Cleanup must always run**, whether or not the main work succeeds: closing files, returning connections, deleting temp files.
Use `finally` / `using` / `with` / `defer` instead of repeating it on every exit path.

---

## 7 · Check before sending

Go through this against the diff every time you touch code that calls outside the process

- [ ] Every `catch` clearly does one of these: handles it and goes on · converts it to an error of its own layer and throws on · lets it pass to the outermost layer to log (section 1) — no `catch` that logs and rethrows
- [ ] Every outside call (HTTP · DB · queue · file) has a deliberate timeout and retries only the transient types in section 3 · a write that retries has an idempotency key (section 4)
- [ ] The message to the user says what to do next · no stack trace or table name goes out (section 2) · the log for the same error has a correlation id and enough data to reproduce it
- [ ] Outcomes the business expects (not found · insufficient balance · duplicate) are return values or types the caller must handle, not exceptions
- [ ] Each outside dependency has at least 1 failure-path test (timeout · 5xx · bad payload), and a test confirms that partial failure follows section 6 and does not fail the whole page
- [ ] None of these 4 kinds of silent failure swallowing:
  - **optional chaining or `?? default`** that lets a missing value pass with nobody knowing (`order?.total ?? 0` turns an order that failed to load into a zero total)
  - **falling back to a mock or sample data outside tests** — the live system shows fake data and looks normal
  - **retries run out, then silence** — after the last try it returns empty or success, throws no error, and tells the caller nothing
  - **a catch that logs and carries on in the UI** — the user sees a normal screen although the data never arrived; show an error state they can see

## References

- [`sources.md`](sources.md) — where the checklist ideas came from


## reference: logging-standards.md

<!-- merged from skill `logging-standards` on 2026-11-27 · description was: Use when writing or reviewing code that logs -->
# Logging Standards

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [When **not** to use it](#when-not-to-use-it)
- [1 · Line format — the same in every language](#1--line-format--the-same-in-every-language)
- [2 · Log levels — write them to match their meaning](#2--log-levels--write-them-to-match-their-meaning)
- [3 · Correlation id — what makes logs usable](#3--correlation-id--what-makes-logs-usable)
- [4 · Log files](#4--log-files)
- [5 · What must never go into a log](#5--what-must-never-go-into-a-log)
- [6 · Ready-to-use code](#6--ready-to-use-code)
- [7 · Checking the work](#7--checking-the-work)
- [8 · Anti-patterns not covered above](#8--anti-patterns-not-covered-above)
- [9 · Links to other skills](#9--links-to-other-skills)

> **The one rule:** Logs exist for a person to read at 3 a.m. when the system is down, not while writing the code.
> If a line does not help answer "what happened, to whom, and when", do not write it.

## When to use this skill

- Starting any new project (service, API, worker, batch, desktop, frontend)
- Someone asks for "a log file", or asks about log format and levels
- You are chasing a production problem and find that the existing logs are unusable

## When **not** to use it

- You need metrics or tracing (Prometheus, OpenTelemetry). That is a different topic from logs, so use `incidents-and-monitoring`.
- You are building a service health endpoint. Use `web-service-essentials`.

---

## 1 · Line format — the same in every language

```
2026-08-31 09:42:13.482 +07:00  INFO   [a3f9c1b2] orders  สร้างคำสั่งซื้อสำเร็จ  orderId=1042 userId=57 ms=134
└───────── time + timezone ─────────┘ └level┘  └ cid ┘ └source┘ └─ message ─┘  └──── context k=v ────┘
```

| Part | Rule |
|---|---|
| time | `YYYY-MM-DD HH:mm:ss.SSS ±HH:MM` — **the timezone is required**, or you cannot compare logs across machines |
| level | Left-aligned, 5 characters wide (`INFO ` `WARN ` `ERROR` `DEBUG` `FATAL`), so the columns line up |
| cid | An 8-character correlation id in square brackets. If there is none, use `[--------]` (also 8 characters, so the columns line up) |
| source | The module or class that writes the log, not the file name |
| message | One sentence, with no variables embedded in the string |
| context | `key=value` separated by spaces. If a value contains a space, wrap it in `"` |

**Why not JSON:** This file is mainly for people to open and `grep`. This format still works with `grep "\[a3f9c1b2\]"` or `awk`, but the eye reads it at once without any tool.
When you must ship logs to a central system such as Grafana Loki or Elasticsearch, Logstash, Kibana (ELK), add one more JSON sink (the destination logs are sent to). But **do not drop the text file**.

**1 event = 1 line**, except a stack trace, which follows indented by 4 spaces.

---

## 2 · Log levels — write them to match their meaning

| Level | Use when | Example |
|---|---|---|
| `FATAL` | The app is about to die and cannot continue | Cannot connect to the DB at start |
| `ERROR` | This job failed **and someone must look** | Saving an order failed |
| `WARN` | Abnormal, but the system can continue | Retry number 2, disk down to 10% |
| `INFO` | An important business event | Order created, user logged in, job started/finished |
| `DEBUG` | Details for chasing problems — **off in production** | Values computed along the way |
| `TRACE` | Step-by-step detail — turn on only when really chasing | Raw payload |

> Warning: **an `ERROR` that nobody needs to act on is a `WARN`.** If ERROR fires every minute until people stop looking,
> you have just destroyed your own alarm system.

The default is `DEBUG` in dev and `INFO` in production, adjustable with the env var `LOG_LEVEL`. **No new build is needed; just restart (or reload the config).** .NET reads it from `appsettings.json` instead (see `per-stack.md`).

---

## 3 · Correlation id — what makes logs usable

One request uses one id from start to finish, so every line that comes from that request has the same id.

```
Client ──X-Request-Id?── API Gateway ──┬── Service A ──┐
                        (create if none)└── Service B ──┴─→ every line has the same cid
```

- Take it from the header **`X-Request-Id`** only when it matches `^[A-Za-z0-9-]{1,64}$`. If it is missing or does not match, create a new one (`uuid v4`, first 8 characters). For the reason, see `web-service-essentials` item 3.
- **Always return it in the response header**, so the customer can send the id when reporting a problem and we can trace it at once.
- Pass it to the downstream service on every cross-system call.
- Store it with a mechanism that is separate per request: `AsyncLocalStorage` (Node) · `ContextVar` (Python)
  · `IHttpContextAccessor`/`LogContext` (.NET). **Never use a global variable**, because ids mix as soon as several requests run at once.

---

## 4 · Log files

```
logs/
  app-20260831.log        all levels · rotate at midnight · keep 30 days · max 100MB per file
  error-20260831.log      ERROR/FATAL only · keep 90 days
  fatal.log               uncaught exceptions (app died)
```

- Set the folder with the env var `LOG_DIR`. **Never hardcode the path.**
- Compress old files (`.gz`) and **retention is required**. Otherwise the disk fills and the system goes down from its own logs.
- In a container, also log to stdout (besides the file) so `docker logs` works.
- `logs/` must be in `.gitignore`.

---

## 5 · What must never go into a log

Passwords · tokens/API keys · cookies/Authorization headers · OTP/PIN · credit card numbers/CVV ·
**national ID numbers** · health data · full payloads that contain personal data

Helper already provided: the redaction function (which hides secret values) checks **whether the key name contains a forbidden word** (`userPassword`, `pwd`,
`accessToken` are all caught) and replaces the value with `***`. It checks up to 4 levels deep inside an object.

> **Log injection** — A value from a user may contain `\n`. If you let it through, the user can "forge" a fake log line,
> which misleads readers and breaks parsers. So the provided code strips `\r\n\t` from every value and from the main message.

---

## 6 · Ready-to-use code

| File | Stack | Status |
|---|---|---|
| `assets/logger.node.js` | Node/TS — winston + winston-daily-rotate-file | ✓ Run and tested 2026-10-25 (Node 22.23.2 · winston 3.19.0 · winston-daily-rotate-file 5.0.0 · password redaction · correlation id · strips line breaks in the main message and values) |
| `assets/logger_py.py` | Python — stdlib only, nothing to install | ✓ Run and tested 2026-10-25 (Python 3.13.5 · same test set) |
| `per-stack.md` | .NET (Serilog) + Angular | Caution: not yet compiled or tested |

```js
// Node
const { withCorrelation } = require('./logger.node');
const log = withCorrelation(req.id).child({ source: 'orders' });
log.info('สร้างคำสั่งซื้อสำเร็จ', { orderId: 1042, ms: 134 });
log.error('บันทึกไม่สำเร็จ', err);          // pass an Error directly; the stack is added for you
```

```python
# Python
from logger_py import setup_logging, get_logger, set_correlation_id
setup_logging(app_name="myapi")             # once, when the app starts
log = get_logger("orders")
log.info("สร้างคำสั่งซื้อสำเร็จ", extra={"ctx": {"order_id": 1042, "ms": 134}})
log.exception("บันทึกไม่สำเร็จ")             # inside except — the stack is added for you
```

---

## 7 · Checking the work

```bash
# no leftover print/console.log in production code
grep -rnE "console\.(log|error)|Console\.WriteLine|^\s*print\(" src/ --include="*.ts" \
  --include="*.js" --include="*.cs" --include="*.py" | grep -v test | head -30

# the output logs are readable and greppable
tail -n 50 logs/app-*.log
grep "a3f9c1b2" logs/app-*.log          # does one request show every line?
```

- [ ] Every line has all of: time+timezone · level · cid · source
- [ ] `grep` with one cid shows the story of that request from start to finish
- [ ] No secrets leak: log an object with `password` and `token`, and you must see `***`
- [ ] Feeding in a value that contains `\n` produces no fake line
- [ ] With `LOG_LEVEL=INFO`, DEBUG really disappears
- [ ] Files rotate daily and have retention (left for 1 month, the disk must not fill)
- [ ] `logs/` is in `.gitignore`
- [ ] The response sends `X-Request-Id` back to the customer

---

## 8 · Anti-patterns not covered above

- **A silent `try { } catch (e) { }`** — log at least 1 line
- **Log, then rethrow** — one problem shows up 3 times in the file. Log at the top layer that really handles the error instead.
- **Logging inside a loop that runs thousands of times** — log one summary when the loop ends
- **Logging everything** — the file grows so large you cannot find anything, and it is expensive and slow

---

## 9 · Links to other skills

`test-automation` (tests with full coverage) · `incidents-and-monitoring`


## reference: per-stack.md

# Set up the logger to produce the same format — .NET and Angular

> Warning: the code in this file is **not yet compiled or tested** (unlike `assets/logger.node.js` and
> `assets/logger_py.py`, which have really been run). It uses the standard setup of each library.
> At the first build, compare the output lines with the format in `logging-standards.md` item 1.

---

## Contents

1. [.NET / C# — Serilog](#net--c--serilog)
2. [Angular / frontend](#angular--frontend)
3. [Comparison table](#comparison-table)

---

## .NET / C# — Serilog

```bash
dotnet add package Serilog.AspNetCore
dotnet add package Serilog.Sinks.File
```

`appsettings.json` — keeps the settings outside the code, so you can change the log level without a new build:

```json
{
  "Serilog": {
    "MinimumLevel": {
      "Default": "Information",
      "Override": {
        "Microsoft.AspNetCore": "Warning",
        "Microsoft.EntityFrameworkCore.Database.Command": "Warning"
      }
    }
  }
}
```

`Program.cs`:

```csharp
using Serilog;
using Serilog.Events;

const string LineTemplate =
    "{Timestamp:yyyy-MM-dd HH:mm:ss.fff zzz}  {Level:u5}  " +
    "[{CorrelationId}] {SourceContext}  {Message:lj}  {Context:l}{NewLine}{Exception}";

Log.Logger = new LoggerConfiguration()
    .ReadFrom.Configuration(builder.Configuration)
    .Enrich.FromLogContext()
    .Enrich.WithProperty("CorrelationId", "--------") // default when there is no request (8 characters)
    .Enrich.WithProperty("Context", "")              // empty when there is no context k=v
    .WriteTo.Console(outputTemplate: LineTemplate)
    .WriteTo.File(
        path: Path.Combine(Environment.GetEnvironmentVariable("LOG_DIR") ?? "logs", "app-.log"),
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 30,
        fileSizeLimitBytes: 100 * 1024 * 1024,
        rollOnFileSizeLimit: true,
        outputTemplate: LineTemplate)
    .WriteTo.File(
        path: Path.Combine(Environment.GetEnvironmentVariable("LOG_DIR") ?? "logs", "error-.log"),
        restrictedToMinimumLevel: LogEventLevel.Error,
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 90,
        outputTemplate: LineTemplate)
    .CreateLogger();

builder.Host.UseSerilog();
```

> `{Level:u5}` means upper case, 5 characters wide, which gives `INFO ` `WARN ` `ERROR` to match the other stacks.
> `{Message:lj}` and `{Context:l}` mean the string is not wrapped in an extra layer of `"`.

### Middleware correlation id

```csharp
using System.Text.RegularExpressions;

public sealed class CorrelationIdMiddleware(RequestDelegate next)
{
    public const string Header = "X-Request-Id";
    // accept from the customer only letters, digits, and - up to 36 characters — blocks people stuffing long text or \n into the log
 into the log
    private static readonly Regex Valid = new("^[A-Za-z0-9-]{1,36}$", RegexOptions.Compiled);

    public async Task Invoke(HttpContext ctx)
    {
        var cid = ctx.Request.Headers[Header].FirstOrDefault();
        if (cid is null || !Valid.IsMatch(cid))
            cid = Guid.NewGuid().ToString("N")[..8];   // missing or invalid → create a new one

        var logCid = cid.Length > 8 ? cid[..8] : cid;   // the log uses the first 8 characters to fit the cid column (same as Node/Python) — the header returns the full value

        ctx.Response.Headers[Header] = cid;          // return it so the customer can quote it

        // LogContext is tied only to this request's async flow — it does not mix with other requests
        using (Serilog.Context.LogContext.PushProperty("CorrelationId", logCid))
            await next(ctx);
    }
}
```

### Writing logs

```csharp
// Right: fixed message + values go in {Context} as k=v, per the format in `logging-standards.md` item 1
//    Output: ... INFO   [a3f9c1b2] Orders  สร้างคำสั่งซื้อสำเร็จ  orderId=1042 ms=134
using (Serilog.Context.LogContext.PushProperty("Context", $"orderId={orderId} ms={sw.ElapsedMilliseconds}"))
    _logger.LogInformation("สร้างคำสั่งซื้อสำเร็จ");

// Wrong: a variable embedded in the string — every line becomes a different message and cannot be grouped
_logger.LogInformation($"สร้างคำสั่งซื้อ {orderId} สำเร็จ");
```

### Redacting secrets

Serilog does not redact secrets automatically. The surest way is to **never pass a whole object into the log**.
Pick only the fields you need. If you must pass the whole object, write an `IDestructuringPolicy`
or add `[NotLogged]` through `Destructure.ByTransforming<T>()`.

---

## Angular / frontend

The principle differs from the backend: **a browser cannot write files**, so important logs must be sent up to the backend.

```ts
// core/logger.service.ts
import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';

type Level = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  private http = inject(HttpClient);
  private buffer: unknown[] = [];

  private write(level: Level, message: string, ctx: Record<string, unknown> = {}) {
    // dev: print to the console for chasing problems — prod: silent, except WARN and above, which go to the server
    if (isDevMode()) console[level === 'ERROR' ? 'error' : 'log'](level, message, ctx);
    if (level === 'DEBUG' || (!isDevMode() && level === 'INFO')) return;   // prod sends only WARN and above

    this.buffer.push({ ts: new Date().toISOString(), level, message, ctx });
    if (this.buffer.length >= 10 || level === 'ERROR') this.flush();
  }

  /** Send in batches, not line by line — otherwise the network tab fills with the log's own requests */
  flush() {
    if (!this.buffer.length) return;
    const batch = this.buffer.splice(0);
    this.http.post('/api/client-logs', { entries: batch }).subscribe({ error: () => {} });
  }

  debug = (m: string, c?: Record<string, unknown>) => this.write('DEBUG', m, c);
  info  = (m: string, c?: Record<string, unknown>) => this.write('INFO', m, c);
  warn  = (m: string, c?: Record<string, unknown>) => this.write('WARN', m, c);
  error = (m: string, c?: Record<string, unknown>) => this.write('ERROR', m, c);
}
```

Catch every uncaught error:

```ts
// core/global-error.handler.ts
import { ErrorHandler, Injectable, inject, isDevMode } from '@angular/core';
import { LoggerService } from './logger.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private log = inject(LoggerService);
  handleError(err: unknown) {
    const e = err as Error;
    this.log.error(e?.message ?? 'unknown error', { stack: e?.stack?.slice(0, 2000) });
    if (isDevMode()) console.error(err);
  }
}
// app.config.ts → providers: [{ provide: ErrorHandler, useClass: GlobalErrorHandler }]
```

Send a correlation id with every request so client-side and server-side logs connect:

```ts
// core/correlation.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const correlationInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Request-Id': crypto.randomUUID().slice(0, 8) } }));
```

**On the backend** you need an endpoint `POST /api/client-logs` that:
- Limits the body size and applies a rate limit. Otherwise it becomes a hole for people to flood you with logs.
- Writes to a separate file `logs/client-YYYYMMDD.log`
- **Treats the content as untrusted data**, so strip `\r\n` from every value just like a normal log

---

## Comparison table

| Topic | .NET | Node | Python | Angular |
|---|---|---|---|---|
| Library | Serilog | winston | stdlib `logging` | Hand-written (thin) |
| File rotation | `rollingInterval: Day` | `winston-daily-rotate-file` | `TimedRotatingFileHandler` | — (sent to the backend) |
| correlation | `LogContext.PushProperty` | `AsyncLocalStorage` + `child()` | `ContextVar` | header `X-Request-Id` |
| Level | `LogEventLevel` | `level` | `setLevel` | Its own enum |
| External configuration | `appsettings.json` | env `LOG_LEVEL` | env `LOG_LEVEL` | `isDevMode()` |


## reference: sources.md

# Sources · error-handling-patterns

- Section 7 checklist: idea from ECC error-handling.
- The 4 silent-failure kinds in section 7: adapted from silent-failure-hunter in pr-review-toolkit · claude-plugins-official · Apache-2.0 · viewed 2026-11-10.
