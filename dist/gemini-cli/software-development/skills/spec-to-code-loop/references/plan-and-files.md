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
