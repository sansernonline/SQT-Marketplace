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

Reading the code and saying "it matches" does not work. Capture both screens, diff them, then look.

**1. Diff the two captures.** Run the script that ships with this skill, `<this skill's folder>/scripts/mockup_diff.py`, once per screen (give its full path; it is not copied into the project). First time: `pip install playwright pillow` and `playwright install chromium` (or add `--channel chrome`). It shoots the mockup frame and the app at the same size, paints live areas grey (clock, video), and counts the pixels whose colour differs by more than 40 on any channel. It writes one image of three panels (mockup · app · differences in red) and prints the share that differs:

```bash
python <this skill's folder>/scripts/mockup_diff.py --mockup mockup/App-mockup.html#screen=home --mockup-selector .car-display \
  --app http://localhost:3000/#view=home --app-init "localStorage.setItem('consent','1')" \
  --width 1360 --height 826 --mask ".clock;video" --out _to_delete/check/home.png --limit 12
```

- Open every three-panel image. The red shows where to look: a whole block in red means a layout or size change, red only on text edges means a font or 1–2 px shift, red inside photos means different content.
- The share never reaches 0: parts the app leaves out on purpose (a later phase) and real data still count. Run once, read the images, fix what is wrong, then store the share of each screen as its limit in a JSON file beside the test; your test reads it and passes each screen's number to `--limit`. Exit code 0 is within the limit, 1 is worse, 2 means it could not run. From then on the check fails only when a screen gets worse than its limit, so a regression shows up as a number.
- Paint grey anything that changes on its own (clock, playing video, live thumbnails) with `--mask`; otherwise the same screen gives a different number every run.
- Store or consent first with `--app-init` so the app shows the real screen, not a sign-in or consent gate.
- Measured by the author on the BlipPlay project, 2026-12-14 (Playwright 1.63, Chrome; results kept in that project, not in this repo): 9 screens at 1360×826 gave 2.4–12% with live areas masked; the YouTube grid gave 40% because its thumbnails are other clips than the mockup's, which the images showed at once.

**2. Look at both images** for what a number cannot tell you, 5 items:

- [ ] Do the order and grouping of elements match
- [ ] Are spacing and font size close (the red panel shows how far they shift; it never reaches zero)
- [ ] Are all the states the mockup shows present: empty · loading · error
- [ ] Does the text match the mockup, or was it made up
- [ ] Does Thai wrap badly or lose vowels

Wherever they differ, say so as a list with the share per screen and the image path. Do not stay silent and claim done.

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
