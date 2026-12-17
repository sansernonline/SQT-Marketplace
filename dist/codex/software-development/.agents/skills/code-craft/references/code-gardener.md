<!-- merged from skill `code-gardener` on 2026-11-27 · description was: Use when patrolling code for duplication or dead code -->
# code-gardener — a gardener who notes first and does not prune yet

## The only file used — `docs/GARDEN.md`

This is a template the agent writes into the user's repo, so its text stays Thai. The column "รูปแบบ" means pattern, and "ทบทวนแล้ว" means reviewed.

```markdown
## บันทึก (ต่อท้ายทุกรอบ ไม่แก้ของเก่า · เกิน 300 แถว ย้ายแถวที่ทบทวนแล้วไป docs/garden-archive.md)
| วันที่ | ไฟล์:บรรทัด | สิ่งที่เห็น | ทำไมน่ากังวล | รูปแบบ |

## ทบทวนแล้ว
| วันที่ | ธีม | จำนวนข้อ | ทำอะไรต่อ | ไฟล์งาน |
```

## Survey round (every day, or after new commits)

1. Read the "ทบทวนแล้ว" (reviewed) section of `docs/GARDEN.md`. A theme already decided does not need noting again.
2. Look only at files changed since the last round (`git log --since`). Look at the whole repo only once a week, and split big jobs with `handoff/parallel-split-and-merge`.
3. For duplication, run the repo's scanner if it has one (for example `jscpd` or Sonar) and write the percentage it reports in the log row. If the repo has no threshold, write `(รอยืนยัน · ผู้ใช้: duplication threshold)` and do not invent one.
4. Look for: duplicated logic · calls that skip a layer (a screen talking to the database directly) · traps of the framework in use · dead code · names that do not match `readable-code.md` · tests that pass although the code is wrong · anything that conflicts with `docs/AGENT-RULES.md`.
5. **Append to the log table. Never edit code.** In the "รูปแบบ" (pattern) column, put a short, reusable word so grouping is easy.
6. If you find nothing, write nothing.

## Review round (every 2–3 days, or when the log passes 20 rows)

1. Group the unreviewed log entries by "รูปแบบ" (pattern) and root cause.
2. Choose one path for every theme.
   - If it can happen again, use `learn-loop/repeated-mistakes-to-checks` to turn it into a guard in the code: structure · type or lint.
   - If something that exists must be reorganised, use the `refactor` playbook of [`superuser`](../../superuser/SKILL.md).
   - If it is not worth fixing, write the reason.
3. **Choose the themes to fix by numbers.** Use the skill `decision-desk/decision-scoring`, command `knapsack`.
   - **Hard rule (not in the table, hand over at once):** a theme that is a vulnerability → `security-gate` · a theme that already makes data or results wrong → the `bug-fix` playbook.
   - Budget = the hours the user set for tidy-up work this round (if not set → `(รอยืนยัน · ผู้ใช้: tidy-up hours this round)`, plan the smallest safe batch, do not guess).
   - A theme's cost = the estimated hours to fix · its value = number of repeats (counted from the log table) × minutes lost each time (estimated, tag it `อนุมาน` if not measured).
   - A theme that falls out of the best set and has a low value per hour = "not worth fixing". Write the reason as numbers in the table. Read the "next best set" line in the result (shown when there are 20 items or fewer). If it is within 10% of the best set (a default, not yet measured), let the user choose.
4. Add rows to the "ทบทวนแล้ว" (reviewed) table, then propose to the user which theme to do first, and start fixing only once the user has chosen.
5. Summarise the result with `superuser/status-report`.

## Set it to run by itself

Set up a scheduled task in the Claude app or Windows Task Scheduler: run `claude -p "ใช้ code-gardener รอบสำรวจ"` every day, and `"... รอบทบทวน"` every Monday and Thursday. If it runs unattended, use a sandbox (`.sandbox/`, see `infra-and-deploy`) in `-Isolated -Locked` mode and allow only the tools this skill uses · for the full steps see [`playbook-unattended-run`](../../../playbooks/playbook-unattended-run.md) · command inside the sandbox (isolated mode only — `sandbox.ps1 claude` refuses mount mode): to run unattended, use `.\.sandbox\sandbox.ps1 exec "claude -p '<command>'"` after logging in inside the sandbox. `exec` uses `compose exec -T`, whereas `sandbox.ps1 claude` can pass arguments on but has no `-T`, so it needs a terminal window, which Task Scheduler does not have (whether to add `-T` to `claude` is รอยืนยัน (awaiting confirmation)) · an unattended round does only the survey round and the review round (writing a log), and never edits code or commits.
