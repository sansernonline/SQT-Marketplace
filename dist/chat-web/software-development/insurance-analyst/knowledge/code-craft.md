# skill: code-craft

Use when writing, changing or reviewing code, simple and readable

# code-craft — the simplest code that works, and names a newcomer can read

> **One rule:** write the least code that works, and name each piece so a teammate understands it six months later with no other context. When short and easy to read conflict, easy to read wins.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Make it simpler", any new code, "do we need this?" | [`references/lazy-coding.md`](references/lazy-coding.md) |
| Naming a variable, function or file, "hard to read", "where does this go?" | [`references/readable-code.md`](references/readable-code.md) |
| Changing code you have not read yet | [`references/code-orientation.md`](references/code-orientation.md) |
| A small edit to shared code, "what else does this touch?" | [`references/blast-radius.md`](references/blast-radius.md) |
| Reading big files or tables, loops, caches, timers, background work, "uses too much RAM or CPU", "the machine is slow" | [`references/light-on-ram-and-cpu.md`](references/light-on-ram-and-cpu.md) |
| Building an app that must be light: idle CPU, battery and energy, background or tray work, app size, logs and cache that grow, "save resources" | [`references/energy-and-idle.md`](references/energy-and-idle.md) |
| A slow page or API from N+1 queries, "should we cache this?", cache keys, TTL, stampede | [`references/slow-code-and-caching.md`](references/slow-code-and-caching.md) |
| "Clean up duplicates or dead code" | [`references/code-gardener.md`](references/code-gardener.md) |
| "Tech debt", a deliberate shortcut, "what do we fix between features?" | [`references/tech-debt-register.md`](references/tech-debt-register.md) |
| Logic that crosses functions or modules, many `if`s | [`references/principle-data-shape-first.md`](references/principle-data-shape-first.md) |
| Replacing an API, table or component | [`references/principle-replace-then-delete.md`](references/principle-replace-then-delete.md) |
| Code that may run twice or stop halfway, retries | [`references/principle-safe-to-rerun.md`](references/principle-safe-to-rerun.md) |

## Steps every part shares

1. **Climb the ladder and stop at the first rung that holds.** Does it need to exist? Does the standard library do it? Does a native platform feature do it? Does a dependency already in the project do it? Can it be one line that still reads at a glance? If none of these, write the smallest code that works.
2. **Add no abstraction nobody asked for.** No interface with one implementation, no factory for one product, no code "for later". Delete before you add.
3. **Mark a deliberate shortcut in a comment** that starts with the literal word `simple:` in any reply language, then names the limit and the upgrade path: `// simple: in-memory cache, swap for Redis when we run two processes`. The fixed word is what lets the team search for every shortcut later. A shortcut the user agreed to ("in memory is fine") still gets the mark.
4. **Keep one concern per file.** Group by feature, not by type: no `utils/` folder. Config and secrets live outside the code, but fixed domain tables stay in code. Tests sit beside the code they test.
5. **Name by meaning.** A number carries its unit (`timeoutMs`, `priceSatang`). A boolean starts with `is`, `has`, `should` or `can`, never a negative like `isNotReady`. Avoid `data`, `info`, `manager`, `helper`, `util` and `temp`.
6. **Shape each function.** One level of detail per function. At most 3 parameters; beyond that, pass an object with named fields. No boolean parameter (`render(true)`). Return early instead of nesting `else`. One step per statement: give the filter, the total and the sort their own named lines instead of nesting them in one expression. Split a function that indents past 3 levels.
7. **Write comments only for why.** A comment that says what the code does means the name is wrong: rename, then delete the comment. Keep a comment only for an outside constraint, an odd but deliberate decision, a business rule with its source clause, or a `TODO(owner)` with a condition.
8. **Use little memory and CPU by default.** Read big input piece by piece and keep only the running result, filter where the data lives, give every cache a ceiling, close what you open, do repeated work once outside the loop, and let idle code sleep instead of polling. Measure before tuning further: [`references/light-on-ram-and-cpu.md`](references/light-on-ram-and-cpu.md). For an app, page or service that stays open, also stop work while hidden, give logs, caches and the database a disk ceiling, and set the idle budget before building: [`references/energy-and-idle.md`](references/energy-and-idle.md).

9. **Stay inside the change.** Add no docstring, comment or type annotation to code you did not change. Example default for size: diff about 1.5 times a reference answer or less, and no file, class or dependency the task did not name.
10. **Output people read** (CLI text, error messages): [`references/cli-and-error-output.md`](references/cli-and-error-output.md).

## Check before done

- Every rung of the ladder was considered, and nothing was added that the user did not ask for.
- **Measure, do not judge by eye.** Run the repo's complexity lint (and a duplication scanner if it has one) on the changed files, then report the max complexity and the longest function. Settings: ruff `lint.mccabe.max-complexity = 10` (ruff default 10) or ESLint `complexity: ["error", 10]` (ESLint default 20). The 10 is an example default, so use the repo's own number if it has one. Sources: <https://docs.astral.sh/ruff/settings/#lint_mccabe_max-complexity> · <https://eslint.org/docs/latest/rules/complexity> · checked 2026-12-17. If the repo has no lint config, say so in the report and count by hand.
- Non-trivial logic (a branch, loop, parser, money or security path) has one runnable check.
- Memory stays flat as input grows (no whole-file or whole-table load), every cache and list has a ceiling, and nothing polls while idle.
- An app that stays open has an idle budget and a measured number beside it (`performance-profiling/scripts/idle-check.mjs`, or `footprint.mjs` for a container), or `ยังไม่ได้ตรวจ`.
- **Never be lazy about** input validation at trust boundaries, error handling that prevents data loss, security, or anything the user explicitly asked for. If the user insists on the full version, build it.
- Before a shared change, find every caller and run one real check on the riskiest one. Never answer "it probably affects nothing."
- Code-gardener writes its findings to `docs/GARDEN.md` and does not delete code itself.
- A rename never lands in the same commit as a logic change.

## References

- [`references/structure.md`](references/structure.md) — where code, config, constants and tests live
- [`references/examples.md`](references/examples.md) — shortcut marks and the 3 intensity levels (lite · full · ultra) on one request
- [`references/readable-code/examples.md`](references/readable-code/examples.md) — name, comment and folder-layout examples
- [`assets/naming-reference.md`](assets/naming-reference.md) — function-name prefixes, forbidden-word replacements and the 12-item checklist

Pairs with: `ground-rules/simplify` · `project-bootstrap` · `git-and-review` (a lazy diff still gets reviewed)

## Parts
| When | Open |
|---|---|
| Changing coding skills or the developer agent, to measure | [parts/coding-evals/guide.md](parts/coding-evals/guide.md) |


## reference: blast-radius.md

<!-- merged from skill `blast-radius` on 2026-11-27 · description was: Use when a small change touches shared code -->
# blast radius — a tiny edit, what does it affect

> Never answer "it probably affects nothing." Find every place, then run something real to prove the riskiest spot.

## Steps

1. **Name what changes**: the symbol name · field · column · class · config value · behavior that differs from before
2. **Find every place this change reaches** with commands that can be rerun, and keep the commands in the report

   | Look for | With |
   |---|---|
   | Direct callers | find references in the IDE or language server · `grep -rn` the full name (limit the output with `head -50`) |
   | Indirect callers | names in strings · reflection · routes · dependency injection (DI) registration · templates · raw SQL |
   | Data already stored | rows in the database · cache · files · queue messages that still have the old shape |
   | Outside the repo | public API · old mobile app versions · scheduled jobs · other systems that read the same table |

3. **Sort into 3 groups:** surely safe (with a 1-line reason) · needs checking · unknown
4. **Prove the most important spot.** Pick the spot where a failure would cost the most, then run something real: a test that covers that path · call the app through a verify skill · query data in a sandbox. "Type check passed" does not count as evidence.
5. **The "unknown" group must not vanish quietly.** Either check it, or write in the report that it is still risky.
6. **After the edit is done, compare the plan with the real diff** (`git diff --stat`). A file touched but not in the step 2 table → go back to step 2 for that file. A spot in the table that was finally not touched → write a 1-line reason, and do not delete the row silently.

## Report

| Spot reached | Group | Evidence |
|---|---|---|

Follow it with the search commands used and the run results from step 4.

## Skip when

Code just written in this task that nobody calls yet


## reference: cli-and-error-output.md

# CLI output and error messages

Open this when code prints text a person reads: a command-line tool, a log line, an error shown to a user. Sources viewed 2026-12-17: [clig.dev](https://clig.dev/) · [GOV.UK error message](https://design-system.service.gov.uk/components/error-message/) · [NN/g error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/). These are guidelines; if the repo has its own style, follow the repo.

## Command-line tools

- Result goes to stdout. Messages and errors go to stderr.
- Exit code 0 on success, non-zero on failure.
- Offer `--json` when another program may read the output.
- No color or animation when output is not a terminal (TTY) or when `NO_COLOR` is set.
- Keep success output short. If the command changed state, say what changed.
- `--help` shows a short usage line and at least one example.
- Catch errors and rewrite them for people; do not print a raw stack trace by default.

## Error messages

- Say what went wrong and how to fix it, in one or two sentences.
- Name the field or item. Use the same words next to the field and in any summary.
- Keep what the user typed. Do not blame the user.
- Avoid "invalid", "please", "sorry", "oops", "illegal", "you forgot" and bare "An error occurred".
- Show an error code only if it helps diagnosis.
- Never use color alone to show an error.

Wrong: `Invalid input. Please try again.`
Right: `Date of birth must be in the past, for example 27 3 1990.`

How to check: one runnable check that a failure exits non-zero and writes to stderr; read each message aloud once.


## reference: code-gardener.md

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


## reference: code-orientation.md

<!-- merged from skill `code-orientation` on 2026-11-27 · description was: Use before changing code you have not yet read -->
# code-orientation — understand the existing code before touching it

Use it before every `feature` · `bug-fix` · `refactor` · `review` playbook, whenever you have not yet read that part of the code in this session.

Skip it when you change one piece of text or one constant, or when you write a new file that nothing calls.

---

## Do not use when

| Job | Use this instead |
|---|---|
| The whole existing system has no documents and you must recover the spec before taking the fix | `legacy-spec-recovery` |
| There is no source code, only compiled files | `reverse-engineering` |
| A newcomer must learn the whole repo (install, run, full structure), not just the part to be changed | `/onboard` |

## 1 · How — how the code works

1. **Find the entry point.** This is the route · controller · command · job · event handler that takes this work. Search from the on-screen text, the URL or the API name the user mentioned (`rg -n "ข้อความ" --glob '!**/node_modules/**'`).
2. **Follow the real path.** Go from the entry point → business rules → data store, and note file and function names in the order they are called. Do not guess from names. Open and read them.
3. **Find the shared points.** Check where else the function or type you will touch is called (`rg -n "ชื่อฟังก์ชัน\("`). If there are several callers, use `blast-radius.md` when you make the change.
4. **Run it for real if you can.** Add 1–2 temporary logs or breakpoints, then follow the user's steps. Seeing real values beats reading alone. Remove the temporary logs before you hand in.

If the code is long, send a small-model (haiku) or mid-model (sonnet) subagent to trace it, and take back only a map of at most 30 lines (`context-budget`).

## 2 · Why — why it was written this way

Before you change something that looks odd, look for the reason first, because odd code often guards against a bug that happened before.

| Look at | Command |
|---|---|
| Who changed this line, and why | `git log -L <เริ่ม>,<จบ>:<ไฟล์> \| head -40` · `git blame -w -L <เริ่ม>,<จบ> <ไฟล์>` then `git show <commit>` |
| Commits that mention this | `git log --oneline -n 20 -S "ชื่อฟังก์ชัน"` · `git log --oneline -n 20 --grep "คำค้น"` |
| Documents | `docs/` · ADR · `CONTEXT.md` · comments that say "why" |
| Tests that lock the behaviour | Search for the function name in the test folder, because tests show intent better than comments |

If you cannot find the reason, do not delete the code yet. Note it as `(รอยืนยัน)` (awaiting confirmation) in the map, and write a test that locks the old behaviour before you change it.

## 3 · Repo conventions

Read 2–3 files similar to the one you will write, then note:
- **Commands** — install · build · test · lint · format · run a single test (from README · `package.json` · `*.csproj` · `pyproject.toml` · CI config)
- **Structure** — how files are placed · how things are named · how errors and logs are handled · how tests are written
- **Convention checklist** (note only what differs from the language default)

  | Look at | Evidence to open |
  |---|---|
  | Names of files, classes, functions, variables (`PascalCase` · `kebab-case` · prefix `I` · suffix `Service`) | 2–3 sibling files in the same folder |
  | The lint and format tools actually used | `.editorconfig` · `.eslintrc*` · `.prettierrc` · `ruff.toml` · `.globalconfig` or `Directory.Build.props` (.NET) · pre-commit |
  | Imports (path alias · order · barrel file) · errors (throw vs Result) · logs (library · fields) · async (Promise vs Observable · `async`/`await` vs callback) | The entry file and 1 file in the same layer as the code to change |
  | Tests: file names · beside the code or in a separate folder · fixtures or builders the repo already has | The nearest test folder |
- **Stack** — open the skill for the language: `stack-dotnet` · `stack-typescript` · `stack-python` · `stack-sql`

Follow the repo's style even if it is not the style you like. If you want to change a convention, propose it in the report. Do not change it quietly in the middle of the work.

## 4 · The 10-line map

Write it into the todo or the reply before you start the change, and pass it to the subagent that will write the code.

```text
Task: <1 line>
Entry point: <file:line>
Path: <A.fn> → <B.fn> → <C.fn> → <table/file>
Place to change: <file:function>
Shared with: <other callers> (blast-radius: yes/no)
Why it is written this way: <reason from commit or docs> · unknown → (รอยืนยัน)
Conventions: <naming · error · test to follow>
Commands: build <...> · test <...> · single test <...>
Tests that lock the behaviour: <file> · none → write before the change
เสี่ยง: <what could break>
```

## 5 · Traps

- Reading only the file whose name matches the task, and missing a wrapper or middleware that transforms the data before it arrives.
- Trusting an old comment that no longer matches the code, when the code and tests are the truth.
- Tracing the whole repo until the context is full, when you should read only the path of this task.
- "Cleaning up" along the way without a test. That should be a separate refactor task.

- Project map: if `docs/FILE-MAP.md` exists, read it first; else generate it with `node plugins/superuser/skills/context-budget/scripts/map-folder.mjs`.


## reference: energy-and-idle.md

# Energy, idle and disk budget — an app that costs almost nothing when nobody uses it

> An app is idle far longer than it is busy, so what it does while idle decides the battery, the fan, the RAM left for other programs and the server bill. `light-on-ram-and-cpu.md` covers the code patterns; this page covers the budget, the platform switches and the proof.

Contents: 1 Budget · 2 Pick the light shape · 3 Rules for every app · 4 Switches per platform · 5 Disk · 6 Prove it · 7 Limits

## 1 · Write the budget before building

Put one table in the spec (`docs/`), and check it again before saying done. The numbers below are example starting values chosen by this skill, not an official limit: change them to fit the product and the weakest machine it must run on.

| Item | Example start value | Measured with |
|---|---|---|
| CPU while idle (window open, nobody touching it; hidden or in the tray) | under 1% of one core, over 60 s | `performance-profiling/scripts/idle-check.mjs` |
| RAM while idle, all processes of the app together | a number you set per product: write it down | the same script |
| RAM after 30 minutes or 100 repeats of the main job | flat: back near the idle number | the same script, twice |
| Wake-ups: timers and polls that run while idle | 0, or each one listed with its reason and interval | search the code for timers |
| Disk growth per month of normal use (logs, cache, database, old versions) | a ceiling for each | folder size before and after |
| Network while idle | 0 requests, or each one listed | developer tools or a proxy |

## 2 · Pick the light shape first

The shape costs more than any later tuning, so compare on it when choosing the stack (`architecture` step 3):

1. One process before several. A second service, broker or cache server must earn its idle RAM with a measured need: SQLite or the database already there before Redis, an in-process queue before a broker.
2. For a desktop app, the platform's own UI or the web view already on the machine before a bundled browser. Electron runs a main process plus a renderer per window ([process model](https://www.electronjs.org/docs/latest/tutorial/process-model)); Tauri uses the system web view instead of shipping one ([process model](https://v2.tauri.app/concept/process-model/)). Neither page gives a RAM figure, so measure an empty window of each candidate on the target machine.
3. A job that runs a few times a day is a scheduled task that starts, works and exits, not a service that waits all day.
4. A page that rarely changes is static or cached, not rendered on every request.

## 3 · Rules for every app

1. **Hidden means stopped.** When the window is minimised, covered, in the tray, or the tab is hidden: stop animation, redraw, polling, camera, sensors and video. Resume with one fresh read, not a replay of what was missed.
2. **Be told, do not ask.** Push, file watcher, database notification or webhook before a poll. When only a poll exists: the longest interval the user will accept, longer each time nothing changed, stopped while hidden.
3. **Batch and allow slack.** One timer for several small jobs. Group network calls and disk writes. Give repeating timers a tolerance so the system can wake once for many (Apple's archived guide says at least 10% of the interval).
4. **Load on first use, free after use.** Heavy screens, models, fonts and libraries load when opened. Free big buffers, images and web views when the screen closes, and an AI model after a set idle time.
5. **Heavy optional work waits for power.** Indexing, sync, thumbnails and backup run in the background at low priority, pause on battery saver, and can be paused by the user.
6. **Send less.** Compress text, cache with versioned URLs, ask only for the fields and rows on screen, and send images at display size.
7. **Exit fully.** Closing the app ends its child processes, timers and temporary files. Check the process list after closing.

Never pay for the saving with lost data, a missed alarm, a weaker security check or a screen that shows stale data without saying so.

## 4 · Switches per platform (official pages, checked 2026-12-28)

| Platform | Use | Source |
|---|---|---|
| Windows, background work | EcoQoS: `SetProcessInformation` with `ProcessPowerThrottling`, `ControlMask` and `StateMask` both `PROCESS_POWER_THROTTLING_EXECUTION_SPEED`. Never for foreground or time-critical work | [SetProcessInformation](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-setprocessinformation) |
| Windows, timers | Avoid `timeBeginPeriod`: a high resolution can keep the CPU out of its power-saving modes. If needed, pair it with `timeEndPeriod` right after | [timeBeginPeriod](https://learn.microsoft.com/en-us/windows/win32/api/timeapi/nf-timeapi-timebeginperiod) |
| Windows, battery saver | Windows App SDK `PowerManager.EnergySaverStatus` and `EnergySaverStatusChanged`; Win32 `GetSystemPowerStatus` (`SystemStatusFlag` 1 = saver on) | [PowerManager](https://learn.microsoft.com/en-us/windows/windows-app-sdk/api/winrt/microsoft.windows.system.power.powermanager) · [SYSTEM_POWER_STATUS](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-system_power_status) |
| WebView2 | One shared `CoreWebView2Environment`; when inactive `MemoryUsageTargetLevel = Low` and `TrySuspendAsync()` (best effort), then `Resume()`; `Dispose()` when closed | [WebView2 performance](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/performance) |
| Electron | Keep `backgroundThrottling` at its default `true`; load modules late; bundle the code; `Menu.setApplicationMenu(null)` when there is no menu; hide or destroy unused windows | [performance](https://www.electronjs.org/docs/latest/tutorial/performance) · [web preferences](https://www.electronjs.org/docs/latest/api/structures/web-preferences) |
| Web page | `visibilitychange` to stop work; `IntersectionObserver` instead of scroll handlers; `content-visibility: auto` with `contain-intrinsic-size` for long pages. Browsers throttle hidden timers, but by different rules, so stop them yourself | [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) · [content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility) · [Chrome timer throttling](https://developer.chrome.com/blog/timer-throttling-in-chrome-88) |
| Android | WorkManager with constraints (`RequiresCharging`, `BatteryNotLow`, `NetworkType`), periodic work at least 15 minutes apart, push through FCM. Doze cuts the network, ignores wake locks and defers jobs on an unused phone, so never fight it. Google counts 2 hours or more of wake locks in 24 hours as excessive | [define work](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work) · [Doze](https://developer.android.com/training/monitoring-device-state/doze-standby) · [excessive wake locks](https://developer.android.com/topic/performance/vitals/excessive-wakelock) |
| iOS, macOS | `BGTaskScheduler` (iOS), `NSBackgroundActivityScheduler` (macOS); do less when `ProcessInfo.isLowPowerModeEnabled`; MetricKit for field data | [BGTaskScheduler](https://developer.apple.com/documentation/backgroundtasks/bgtaskscheduler) · [low power mode](https://developer.apple.com/documentation/foundation/processinfo/islowpowermodeenabled) · [timers](https://developer.apple.com/library/archive/documentation/Performance/Conceptual/power_efficiency_guidelines_osx/Timers.html) |
| Server | Runtime caps and measured limits: `infra-and-deploy` step 4. Scale idle services to zero where a cold start is acceptable; test and staging sleep outside working hours | [Container Apps scaling, one example](https://learn.microsoft.com/en-us/azure/container-apps/scale-app) |

`prefers-reduced-data` and the Battery Status API are not supported widely enough to rely on (MDN, checked 2026-12-28): use them only as an extra.

## 5 · Disk: everything that grows has a ceiling

| What grows | Ceiling |
|---|---|
| Log files | Rotate by size and count, delete by age. Docker's default `json-file` driver has no size limit: set `max-size` and `max-file` (for example `10m` and `3`), or use the `local` driver, which rotates by default. Existing containers must be recreated ([json-file](https://docs.docker.com/engine/logging/drivers/json-file/) · [local](https://docs.docker.com/engine/logging/drivers/local/)) |
| Cache folder | A maximum size and age, kept in the system's cache folder, cleared by a button in settings |
| SQLite file | It does not shrink after deletes by default. Set `auto_vacuum` when the database is created, or run `VACUUM` at a quiet time; it may need up to twice the file's size free ([pragma](https://sqlite.org/pragma.html#pragma_auto_vacuum) · [vacuum](https://sqlite.org/lang_vacuum.html)) |
| Uploads and exports | Originals once, smaller copies made on demand, temporary exports deleted after download or a set age |
| Old app versions and update downloads | Keep the current and the previous one |
| Install size | Production dependencies only. .NET: `PublishTrimmed` for self-contained apps, but not WPF or Windows Forms ([trimming](https://learn.microsoft.com/en-us/dotnet/core/deploying/trimming/trim-self-contained) · [limits](https://learn.microsoft.com/en-us/dotnet/core/deploying/trimming/incompatibilities)) |

Never delete user data to stay under a ceiling: only logs, caches and files the app can make again.

## 6 · Prove it

1. Build the release version. Open the main screen and wait until loading has finished.
2. Idle and visible: `node <performance-profiling>/scripts/idle-check.mjs --pid <pid> --seconds 60 --max-cpu-pct 1`. Repeat with the window minimised or in the tray.
3. Run the main job 100 times or for 30 minutes, let it rest, then measure again: RAM should return near the first number.
4. Close the app: no process of it is left.
5. Battery on Windows: `powercfg /energy /duration 60` on an idle machine lists what blocks power saving, and `powercfg /srumutil` gives the energy estimate per app ([powercfg](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options)). Web: the Performance monitor panel in Chrome DevTools. A container: `infra-and-deploy/scripts/footprint.mjs`.
6. Write the numbers, the machine and the date beside the budget. Not measured → write `ยังไม่ได้ตรวจ`.

## 7 · Limits

- Meet the budget, then stop. Tuning beyond it costs readability for a gain nobody feels.
- A saving that makes the first click slow is a poor trade: keep what the user touches first ready, and load the rest later.


## reference: examples.md

# Examples · lazy-coding

Open when you need to see how a simplification is marked, or how the 3 intensity levels answer the same request.

## Mark your simplifications

A deliberate shortcut reads as intent, not ignorance, when you label it. Name the ceiling and the upgrade path:

```python
# simple: in-memory dict cache — swap for Redis if we run more than one process
```

```ts
// simple: O(n) scan, fine under ~1k items — index it if the list grows
```

## Intensity example — "Add a cache for these API responses."

- **lite:** "Done. FYI `functools.lru_cache` does this in one line if you'd rather not own a cache class."
- **full:** "`@lru_cache(maxsize=1000)` on the fetch function. Skipped a custom cache class — add when lru_cache measurably falls short."
- **ultra:** "`@lru_cache` on the fetch function — done, since you asked. Do you have a profile showing these calls are slow? If not, this line can go. A hand-rolled TTL cache is a bug farm with a hit rate."


## reference: lazy-coding.md

<!-- merged from skill `lazy-coding` on 2026-11-27 · description was: Use when writing or reviewing code, for the simplest that works -->
# lazy-coding — the least code that works, still easy to find and to read

> **One rule:** a tired teammate must understand it in 6 months, with no context. If they can't, simplify until they can. The best code is the code you never had to write.

## Use when

- Writing or reviewing any code. On by default at **full** in every response; switch with `lazy lite | full | ultra`; off only on "stop lazy" / "normal mode".

Not for: names, function shape and file layout → `readable-code.md` (**always load together**: lazy decides how much code, readable-code decides how it looks) · the repo skeleton → `project-bootstrap` · docs, plans, architecture → `superuser:ground-rules`

## Steps

1. **Climb the ladder and stop at the first rung that holds** (a reflex, not a research project; if two rungs work, take the higher one):
   1. Does this need to exist? Speculative need → skip it, say so in one line (YAGNI).
   2. Does the stdlib do it? Use it.
   3. Does a native platform feature cover it? (`<input type="date">` over a picker lib, CSS over JS, a DB constraint over app code.) On mobile (Flutter, React Native) "native" means a platform channel in Kotlin/Swift, the costly rung: a maintained plugin or framework widget comes first.
   4. Does an already-installed dependency solve it? Use it. Never add a dependency for what a few lines can do.
   5. Can it be one line that a newcomer reads at a glance? One line. If they must decode it, use a few named steps.
   6. Only then: the smallest code that works.
2. **Apply the rules:**
   - No unrequested abstractions (no interface with one implementation, no factory for one product, no config for a value that never changes). No scaffolding "for later".
   - Delete before you add. Boring before clever.
   - Deletion test: remove the piece, run the tests; still green → it stays deleted.
   - The shortest working diff that still reads at a glance wins, but never by merging concerns into one file: fewest files **that still keep one concern per file**.
   - Match the repo: read 2–3 nearby files and copy their style.
   - Two stdlib options the same size → take the one correct on edge cases.
3. **Keep it simple, not scattered.** Lazy cuts how much code exists, never where it lives: one concern per file · feature folders, not type folders (no `utils/`) · names carry meaning · signatures and data shapes between layers written out · config and secrets outside code (but domain constant tables stay in code) · tests beside the code · new project → `project-bootstrap` first. Details and the cold-open test → [`structure.md`](structure.md).
4. **Mark a deliberate shortcut** with a comment naming the ceiling and the upgrade path (`# simple: in-memory dict cache — swap for Redis if we run more than one process`). Examples → [`examples.md`](examples.md).
5. **Never be lazy about:** input validation at trust boundaries, error handling that prevents data loss, security, accessibility basics, or anything explicitly requested. If the user insists on the full version, build it; no re-arguing.
6. **Non-trivial logic** (a branch, loop, parser, or money/security path) leaves ONE runnable check: an `assert`-based self-check or one small `test_*`. No frameworks or fixtures unless asked. Trivial one-liners need no test.
7. **Output:** code first, then at most three short lines on what you skipped and when to add it: `[code] → skipped: [X] — add when [Y].` If the explanation is longer than the code, delete the explanation.

## Intensity

| Level | What changes |
|---|---|
| **lite** | Build what's asked, but name the lazier option in one line. The user picks. |
| **full** | The ladder enforced. Stdlib and native first. Shortest readable diff, shortest explanation. Default. |
| **ultra** | YAGNI extremist. Ship the one-liner and challenge the rest of the requirement in the same breath. |

## Check before done

- Each rung of the ladder was considered; nothing added that was not asked
- One concern per file; config outside code; one runnable check for non-trivial logic
- Output is code plus at most three short lines

## References

- [`structure.md`](structure.md) — open when deciding where code, config, constants and tests live
- [`examples.md`](examples.md) — open for shortcut-marking examples and the 3 intensity levels answering the same request

Pairs with: `ground-rules/simplify` · `readable-code.md` · `project-bootstrap` · `git-and-review` (a lazy diff still gets reviewed)


## reference: light-on-ram-and-cpu.md

# Light on RAM and CPU — simple code that does not waste the machine

> The owner's machines often run low on memory and CPU (owner 2026-12-06: keep working slowly on a low-memory machine), and the same code later runs on a small server. Simple code and light code usually agree: the shortest version is often the one that does the least work. When they disagree, keep the simple version until a measurement shows a real cost.

This page sets defaults, not tuning. Do not micro-optimise code nobody measured. Do avoid the patterns below from the first draft, because each one costs memory or CPU for no gain and is no harder to write the light way.

## 1 · Memory: hold only what you need, for as long as you need it

| Default | Why | Instead of |
|---|---|---|
| Read files and query results piece by piece (line by line, a fixed chunk size, a database cursor or pages) | Memory then stays the same whether the input is 1 MB or 20 GB | Reading the whole file or table into one list, then looping |
| Filter, group and sum where the data lives (SQL `WHERE` `GROUP BY`, a tool's own filter) | The database does it without copying every row into the app | Loading every row and filtering in code |
| Keep only the running result (a total, a count per key, the top N) | The result is usually far smaller than the input | Keeping every row "in case" |
| Give every cache and in-memory list a ceiling (maximum entries or bytes, plus an expiry time) | An unbounded cache is a memory leak that grows slowly until the process dies | A plain dictionary or `Map` that only ever grows |
| Close what you open in the same block (`with` · `using` · `try/finally`) and remove listeners and timers when the screen or job ends | Open files, sockets and handlers keep their memory and keep CPU waking up | Relying on the garbage collector or program exit |
| Shrink images and media before holding them (decode at display size, load images only when they scroll into view) | A decoded photo typically takes width × height × 4 bytes (8-bit RGBA), many times its file size | Loading full-size originals to show thumbnails |
| Import a heavy library only where it is used, and choose the smaller library when two do the job | Every import costs startup time and resident memory in every process | Importing a large framework for one helper |

## 2 · CPU: do each piece of work once, and do nothing while idle

| Default | Why | Instead of |
|---|---|---|
| Lift work that does not change out of the loop (compile a regex once, open one connection, read config once) | The loop body runs n times, so anything inside it is multiplied by n | Rebuilding the same object on every pass |
| Look items up in a set or dictionary when you check membership many times | A list scan inside a loop turns linear work into n × m | `if x in some_list` inside a loop over another list |
| Wait for an event, a callback or a timer with backoff, and let the process sleep | An idle program should usually sit near 0% CPU | `while True` polling with no sleep, or a very short sleep |
| In the browser, animate with `requestAnimationFrame` or CSS, pause animations and timers when the tab is hidden, and debounce scroll, resize and typing handlers | The page then stops drawing when nobody can see it | `setInterval` redrawing every few milliseconds forever |
| Bound parallel work (a worker pool and a queue; for CPU-bound work, about one worker per core; gunicorn's documented start value is `(2 x cores) + 1`, tuned under load, from [gunicorn design](https://gunicorn.org/design/); PHP-FPM uses `pm = ondemand` or `dynamic` with `pm.max_children` set from memory per child, from [FPM config](https://www.php.net/manual/en/install.fpm.configuration.php); both checked 2026-12-17) | For CPU-bound work, more threads than cores only add switching and memory per thread; I/O-bound pools can be larger but still need a limit | One thread, process or promise per item for a list of thousands |
| On a developer machine, run one heavy job at a time (build · test · eval) and stop servers and watchers when done; point file watchers away from `node_modules`, `.git` and build output | Parallel heavy jobs on a low-memory machine swap and slow everything down | Starting every job at once and leaving dev servers running |

## 3 · Prove it when it matters

Measure before and after on the same input whenever you change code for speed or memory, or when a job touches large data. Record peak memory and CPU time, not a guess. Example tools, one per stack (pick what the project already uses):

- Python: `tracemalloc` for peak memory, `time.perf_counter()` for elapsed time, `cProfile` for where the time goes.
- Node: `process.memoryUsage().rss` before and after, `node --cpu-prof` for a CPU profile.
- Browser: the Performance and Memory panels in developer tools.
- Go: `GOMEMLIMIT` caps the runtime and `runtime.ReadMemStats` shows heap use. .NET: `DOTNET_GCHeapHardLimit` and `GCConserveMemory` cap and shrink the heap. JVM: `-XX:MaxRAMPercentage` with `-Xlog:os+container=trace` shows what the JVM saw. Values and sources: `infra-and-deploy` `references/runtime-memory-settings.md` (checked 2026-12-17).
- Windows, any process: `Get-Process <name> | Select-Object WorkingSet64, CPU` in PowerShell.
- A running app with all its child processes, on Windows or Linux: `node <performance-profiling>/scripts/idle-check.mjs --pid <pid> --max-cpu-pct 1`.
- A container about to be deployed: `node <infra-and-deploy>/scripts/footprint.mjs <container>` idle and under the smoke load, then size the limits from its peak (`infra-and-deploy` step 4).

A rule of thumb for a check that needs no tool: run the job on an input 10 times larger. If memory grows about 10 times too, the code holds the whole input; streaming code stays flat, or grows only as much as the result itself grows (for example, more distinct customers).

## 4 · Where this stops

- Never trade correctness, input validation, error handling that prevents data loss, or security for speed.
- Do not rewrite clear code into clever code for a saving nobody measured. Readability still wins by default (`readable-code.md`).
- Slow pages and APIs caused by queries and caching have their own page: `slow-code-and-caching.md`.
- Idle budget, battery, platform power switches and disk ceilings: `energy-and-idle.md`.
- Memory leaks and a process that keeps CPU busy while idle are bugs: follow `playbook-bug-fix`.


## reference: principle-data-shape-first.md

<!-- merged from skill `principle-data-shape-first` on 2026-11-27 · description was: Use when logic crosses functions or modules -->
# principle-data-shape-first — get the data shape first and the code follows

> **One rule:** most messy code comes from the wrong data shape from the start; with the right types and data structure, most `if`s disappear by themselves.

## Use when

- Logic crosses functions or modules
- Starting a feature or new project: the `feature` and `new-project` playbooks write the data shape into the todo before starting

Not for: a one-off script, or a change inside a single function that does not change the data shape · a new table → `database-design` · APIs → `api-design`

## Steps

1. **Before the first line, answer 4 questions** and write the answers as a real type or schema, not in your head:
   - What is the main data of this work, and what fields does it have?
   - How many possible states are there? Use one union or enum instead of several booleans that can contradict each other.
   - Where does data enter from outside the system? Use a single point that parses and validates, then trust the types inside.
   - Who writes this data at the same time? Separate them so they do not share; use a lock or queue only when there truly must be a single writer.
2. **Make an invalid state impossible to create:** `{ status: 'paid', paidAt }`, not `isPaid` + `paidAt?` that can contradict.
3. **Give a value with meaning its own type:** `OrderId`, not a bare `string`. For money use an exact decimal type, never float; in the database `decimal(19,4)` per `stack-sql`; integer satang only in memory or in JSON sent to a payment gateway that asks for it.
4. **Put business rules in the structure:** a map table, state machine or lookup instead of repeating `if (type === ...)` across files.
5. **Validate when data enters** (CLI · config · requests · files · external APIs): convert with a schema on arrival so inner code does not re-check null.
6. **Do not lie to the compiler:** no `any` · `as` · `!` just to make it compile; a `switch` covers every case with an exhaustive check.
7. **Take types from one source:** generate from the database schema or OpenAPI, do not rewrite by hand.
8. **When a new requirement does not fit the old shape,** design the new shape as if you had known from day one; do not bolt on another flag.

## Check before done

- The 4 questions have written answers (type or schema)
- No pair of booleans can contradict each other; no `any` · `as` · `!` added to compile
- Outside data is parsed at a single entry point


## reference: principle-replace-then-delete.md

<!-- merged from skill `principle-replace-then-delete` on 2026-11-27 · description was: Use when replacing an API, table or component -->
# principle · replace then delete — migrate everything, then delete the old thing in the same round

> An old thing "kept for now in case we need it" stays forever, and the next person cannot tell which one to use.

## Steps

1. **Delete before you add.** Remove dead code · duplicate validators · stubs · flags that are now permanently on. Then build on the smaller base.
2. **Count every user of the old thing** with a repeatable command (grep · find references). This number is the evidence.
3. **Build the new thing in the shape it should have.** Do not bend it to look like the old one.
4. **Migrate every user.** If there are more than 10 places, use a codemod (`ground-rules/principle-build-a-tool-not-handwork`).
5. **Delete the old thing in the same PR or batch**, then rerun the command from step 2. It must show 0 places.

## Do not

- A wrapper that calls the new thing through the old name "temporarily"
- A flag that switches between old and new and never gets removed
- Code that supports the halfway state between phases of an already planned migration. Go straight to the end state.

## Exceptions — a real compatibility layer is needed

| Case | Do this |
|---|---|
| A public API that outsiders call | Deprecate per `api-design` and set a removal date |
| A database table that is live | Expand-and-contract per `database-design` |
| Old mobile app versions still in use | Support down to the minimum version that is forced to update |

Record every exception in `decision-desk/decision-log` with the date it will be removed.

Upgrading a whole framework (.NET Framework → .NET 8 · Angular major · Python 2 → 3 · Node LTS) follows the same principle, one package at a time. The playbook per stack is at [`legacy-spec-recovery/references/framework-upgrade.md`](../../legacy-spec-recovery/references/framework-upgrade.md)


## reference: principle-safe-to-rerun.md

<!-- merged from skill `principle-safe-to-rerun` on 2026-11-27 · description was: Use when code may run twice or stop halfway -->
# principle · safe to rerun — the same result however many times it runs

> Something that can run only once will break on the day it runs twice — a retry · someone clicking twice · a machine going down halfway.
> Write it so the final result is the same however many times it runs (idempotent).

## Patterns

| Instead of | Do this |
|---|---|
| A bare `INSERT` | Upsert on a natural key, or add a unique constraint to block duplicates |
| `CREATE TABLE` · `mkdir` | `IF NOT EXISTS` · `mkdir -p` |
| `balance = balance + 100` | Record entries with unique ids, then compute the balance from the entries |
| Receive a webhook and act at once | Store the event ids already handled, and skip a repeat |
| An API that creates things | Accept an `Idempotency-Key` from the client (`api-design`) |
| A script that edits a file | Check first whether it was already edited, and replace the old value instead of appending again |
| Do the whole batch in one go | Do it in chunks and record how far you got, so a rerun continues from that point |

## Trial mode

A script that changes real data has a `--dry-run` that prints what it would change without changing it.

## Prove it

- Run it twice in a row, and compare the result with a single run. The results must match.
- Stop it halfway (kill), then run again. The job must finish completely with no duplicates.
- Add these 2 checks as tests for migrations and for scripts that are reused.

## See also

Use `async-messaging` for background work, and `database-design` for database migrations.

## Not needed when

A read-only command, or a one-off script that is thrown away in `.workspace/`.


## reference: readable-code.md

<!-- merged from skill `readable-code` on 2026-11-27 · description was: Use when writing or reviewing code for readability -->
# readable-code — names, functions, comments and file layout that people can read

> **One rule:** a name you must open up to understand is a badly chosen name

## Use when

- Writing new code · naming variables, functions, files, or folders
- Reviewing code that feels "correct but hard to read"
- A newcomer joins the project and cannot find files
- The `utils/` folder is starting to become a junk drawer

Not for: writing **less** code → `lazy-coding.md` · repo-level folder structure, README, linter → `project-bootstrap` · correctness, security, testing → `git-and-review` · documentation file names → `workspace-rules/document-naming` · product or brand names → `product-planning` part `product-naming`

## Steps

1. **Name it so it answers what it is · what unit · when it can be used.** A number with a unit has the unit in its name, always (`timeoutMs` · `priceSatang` · `Seconds` · `Bytes` · `Percent` · `Ratio`). Examples → [`examples.md`](readable-code/examples.md).
2. **Use one word for one meaning across the whole project.** Function prefixes (10 groups: what each promises, can it fail, side effects; for example `get` never hits the network, `validate` throws, `ensure` can be called repeatedly) are in [`assets/naming-reference.md`](../assets/naming-reference.md) step 2.
3. **Apply the naming rules:**
   - Never name a boolean in the negative (`isNotReady` gives `if (!isNotReady)`). A boolean starts with `is` `has` `should` `can`.
   - A collection is plural and says the type inside (`userIds`, not `users`, if it holds numbers).
   - A function name containing `and` is 2 functions: split it.
   - Constants use upper case only for values truly set once; a value read from config is not a constant.
   - Order function names verb → big context → small context (`getUserMessages` · `shouldDisplayBanner`).
   - Do not repeat context the surrounding name gives (`user.userName` → `user.name`).
4. **Set the name length by distance from declaration to last use.** 5 lines or fewer (a loop counter): 1 character is enough. Within one function: 1–2 words. Whole class or file: 2–3 words. Exported outside the file: full words, no abbreviations.
5. **Do not use `data` `info` `manager` `helper` `util` `do` `temp` or self-invented abbreviations** in names you choose yourself. Replacement words → [`assets/naming-reference.md`](../assets/naming-reference.md) step 4. Exceptions: abbreviations the whole field uses (`id` · `url` · `http` · `db` · `api` · `ui`) and names a platform or framework already set (`SensorManager` · Android `Service` · `ChangeNotifier`).
6. **Shape the function:**
   - One level of abstraction per function.
   - At most 3 parameters; beyond that, take an object with named fields.
   - No boolean parameter (`render(true)` hides what `true` is): split into `renderDraft()` and `renderFinal()`, or take `{ mode: "draft" }`. A named parameter whose call site shows the name (`TextField(obscureText: true)` · `enabled: true`) is fine.
   - Return early rather than nest `else`.
   - If indentation goes past 3 levels, split the function.
7. **Write comments for "why", not "what".** A comment that explains what the code does means the name is wrong: fix the name and delete the comment. Keep a comment only for: an external constraint (API · law · hardware) · a deliberate decision that looks odd · a formula or business rule with its source (cite the clause number) · a `TODO(owner)` with a condition. If you change code, change its comment in the same round.
8. **Before review, sort every comment the diff adds or edits:** delete (translates code · outdated · commented-out code) · rename then delete (explains what a name is) · turn into a type, assert, test or lint then delete (states a constraint; `learn-loop/repeated-mistakes-to-checks`) · keep (the 4 kinds in step 7). If the diff is large, have a mid-level subagent read only and make the list, while the main agent decides. Report counts: deleted · renamed · became checks · kept.
9. **Lay out files by feature, not by file type.** The test: a newcomer gets "the save-invoice button does not work" and must guess the right folder within 30 seconds. Layout example → `examples.md`.
   - A file name is the name of what it mainly exports (`InvoiceRenderer` in `invoice-renderer.ts`); letter case follows the language (Dart/Python snake_case, .NET `InvoiceRenderer.cs`).
   - A test file sits beside the file it tests, except where tooling forces a test folder (Flutter `test/` · .NET `tests/`; table in `project-bootstrap` step 1), where `test/` mirrors `lib/` exactly.
   - No single `utils/` lump: `shared/` is fine only if split by topic. A folder with a single file should not exist yet.
   - An `index` that re-exports a whole folder breaks "go to definition": use it only where truly needed.
10. **Order inside a file:** import → constants → types → what is exported → private helpers. A called function sits below its caller, so it reads top to bottom. A file over about 300 lines is a signal, not a rule.
11. **Language in code:** names of variables, functions, classes, files, folders, tables and columns are always English. Comments may be Thai if the team reads Thai. User-facing text is Thai but not embedded in code (`i18n-and-locale`). Never mix half-words (`checkบัตร`). For a Thai term with no English word, look for the closest English word first (`taxId` · `withholdingTax`); otherwise transliterate in full words and explain it in `DATA-DICTIONARY.md`.

## Check before done

- Use the 12-item checklist in [`assets/naming-reference.md`](../assets/naming-reference.md) step 5; fix any failed item by the matching step above.
- No rename of a whole file in the same commit as a logic change (split the commits).
- No `utils.ts` with unrelated functions · no commented-out code · no `@author` `@version` header · no name by pattern instead of role (`InvoiceFactoryStrategyImpl`) · no change of naming style midway · no name cut short because the line is long (wrap the line).

## References

- [`examples.md`](readable-code/examples.md) — open for name, comment and folder-layout examples, and for related skills
- [`assets/naming-reference.md`](../assets/naming-reference.md) — open for prefix groups, forbidden-word replacements and the 12-item checklist


## reference: slow-code-and-caching.md

# Slow code, caching and N+1 on the application side

Open when a page or API is slow because of how the code talks to the database, or someone proposes a cache. Measure first with playbook [`performance`](../../../playbooks/playbook-performance.md). Query plans, indexes and paging are in [`stack-sql/references/performance.md`](../../stack-sql/references/performance.md); schema mistakes are in [`database-design/references/anti-patterns.md`](../../database-design/references/anti-patterns.md). This file covers what those do not.

## 1 · Spot an N+1

N+1 means 1 query loads a list, then 1 more query runs for each row; the definition and the SQL-side fix are in [`stack-sql/references/performance.md`](../../stack-sql/references/performance.md). This section is about finding it from application code.

- Turn on the ORM (Object-Relational Mapper) SQL log in a dev or test run and load one screen. Count the statements.
- Look for the same statement repeated with a different id, and for a query inside a `for` loop or a `map` callback.
- Write a test that asserts the query count for the hot path (for example "at most 3 queries"), so it cannot return unseen.
- In production, use the slow-query log or the database's statistics view and look at calls per request, not only time per call.

## 2 · Fix it: eager load or batch load

| Situation | Fix |
|---|---|
| The screen always needs the children | Eager load with the ORM: `Include` (EF Core) · `selectinload` (SQLAlchemy) · `include` (Prisma) |
| Several parents, children needed sometimes | Batch load: collect the ids, run 1 query with `WHERE parent_id IN (...)`, group the rows in memory |
| Only a count or a sum is needed | Do it in SQL with `GROUP BY`; never load rows to count them |
| One-to-many with wide parents | Prefer a separate query (`selectinload` style) over a join, because a join repeats the parent columns on every child row |
| GraphQL or a nested API | Use a per-request batching loader (the DataLoader pattern) for each relation |

Eager loading everything "just in case" is also a bug: it loads data nobody shows. Load what the screen uses, and select only the needed columns when rows are wide.

## 3 · Other slow-code causes to check before caching

- A query or HTTP call inside a loop: lift it out and do it once.
- Reading a whole table into memory to filter it: filter in SQL.
- Calling an outside service one item at a time when it has a batch endpoint.
- Work that does not need to block the user (email, report, resize): move it to a background job.
- No timeout on an outside call: one slow dependency then holds every thread.
- Memory or CPU high rather than slow queries (whole-file loads, unbounded lists, polling loops): see `light-on-ram-and-cpu.md`.

## 4 · When to cache, and when not to

Cache only after the fixes above are done and the measurement still misses the target. A cache hides a slow path; it does not repair it.

| Cache | Do not cache |
|---|---|
| Read far more often than written | Data that must be exact now (balance · stock at checkout · permissions) |
| Expensive to compute or fetch, and the same for many users | Data unique per request, so the hit rate is near 0 |
| A little staleness is acceptable, and you can say how much | Anything you cannot invalidate or expire |
| An outside service with a rate limit | A fast query that an index would fix |

Start with the smallest place that works: a value held in memory for one request, then a process-local cache, then a shared cache (Redis · Memcached) only when you run more than one process. Mark the shortcut per `code-craft` rule 3.

## 5 · Cache key, TTL and invalidation

- **Key** holds everything that changes the answer: a version prefix, the entity, the id, and any parameter such as language, tenant, role or page (`v2:product:42:lang=th`). A missing part leaks one user's data to another. Never put a secret or personal data in the key text.
- **TTL** (time to live) is a business decision: "price may be up to 5 minutes old". Pick it from how stale the data may be, not from habit. Add random jitter (for example ±10%) so many keys do not expire together. Give every key a TTL, so a forgotten key cannot live forever.
- **Invalidate** in one of 3 ways: let the TTL run out (simplest, accept staleness) · delete or update the key in the same code path that writes the data, after the database commit and not before · bump the version in the key prefix to drop a whole group at once. Name the writer of each cached value in a comment; a cache with no known writer will go stale.
- Cache a "not found" result too, with a short TTL, or repeated misses hit the database every time.

## 6 · Stampede (many requests rebuild one expired key at once)

When a popular key expires, hundreds of requests miss together and all hit the database.

- **Single flight**: the first request rebuilds and the others wait for it (a lock per key, or an in-process promise map).
- **Serve stale while refreshing**: keep a soft TTL shorter than the hard TTL; after the soft TTL, return the old value and refresh in the background.
- **Jitter** the TTL, and **warm** known hot keys before a launch or deploy.
- Put a timeout on the lock so a crashed rebuilder cannot block the key forever.

## 7 · Prove it

Record before and after for the same data: query count, latency (median and 95th percentile), and for a cache the hit rate. A cache with a hit rate under about 50% on a hot path is usually not worth its cost, so drop it (a starting value, not measured here). Test once with the cache cold, once warm, and once after a write to confirm the old value is gone.


## reference: structure.md

# Simple is not scattered · lazy-coding

Open when deciding where code, config, constants and tests live. Lazy cuts how much code exists, never where it lives.

- One concern per file: entry point, logic, config and I/O each have their own place.
- Feature folders, not type folders; no `utils/` dumping ground (`readable-code.md`).
- Names carry meaning (not `tmp`, `data`, `handle()`).
- Boundaries stay explicit: signatures, module exports and the data shape between layers are written out.
- Config and secrets outside code: even one environment variable goes in `.env.example`. A project that reads none (an offline mobile app) has no `.env.example`; do not invent one.
- Domain constant tables (thresholds, unit tables, lux ranges) change only with a code release: one named constants file next to the feature, not env vars. "Config outside code" means values that differ per environment or deployment.
- Tests sit next to the code they test; where the toolchain fixes the test folder (Flutter `test/` mirroring `lib/`), follow it.
- New project → `project-bootstrap` first; never scatter files at the root to save a minute.
- Test: can a tired teammate opening the repo cold guess which file holds a behaviour in 30 seconds? If not, the structure is missing, not too complex.


## reference: tech-debt-register.md

# Tech debt register — write the debt down, price it, decide once

Use when: "tech debt" · "we should refactor this someday" · planning what to fix between features · a shortcut was taken on purpose · the gardener's notes need a decision

## 1 · What counts as debt

A known shortcut or flaw that makes later changes slower or riskier. It is not a bug (broken now → playbook `bug-fix`) and not a wish for new features. If nobody has felt it cost anything, it may only be taste: write it, but mark the cost "ยังไม่รู้".

## 2 · The register file — `docs/TECH-DEBT.md`

This is a template the agent writes into the user's repo, so its text stays Thai. Append new rows and never edit old text; close a row by changing its status.

```markdown
| รหัส | ไฟล์/ส่วนที่เกี่ยว | ปัญหา | ต้นทุนที่เกิดทุกครั้ง | ความเสี่ยงถ้าไม่แก้ | ขนาดงานแก้ | เจ้าของ | ตัดสินใจ | วันทบทวน | สถานะ |
```

| Column | How to fill |
|---|---|
| ต้นทุนที่เกิดทุกครั้ง (cost of delay) | Say it in time or events: "adds about 1 day to every report change", "2 support tickets a month". If no number is known, write what is counted, not a guess |
| ความเสี่ยงถ้าไม่แก้ (risk if left) | Data loss, outage, security hole, cannot upgrade. Rate `สูง · กลาง · ต่ำ` |
| ขนาดงานแก้ (fix size) | `S` under half a day · `M` 1 to 3 days · `L` more (our scale; re-estimate when picked up) |
| ตัดสินใจ (decision) | Exactly one of the 3 decisions below |
| วันทบทวน (review date) | A date on every row, so "accept" never means "forget" |

## 3 · The 3 decisions

| Decision | When | What happens |
|---|---|---|
| **Pay now** | Risk is high, or the cost hits every week, or it blocks the next feature | Make it a task with an owner; run it as playbook `refactor` |
| **Pay with a feature** | The debt sits in code the next feature must touch anyway | Put the fix in that feature's task; the PR says so; no separate trip |
| **Accept** | Rarely touched, low risk, the fix costs more than it saves | Write the reason and a review date; if risk is above `ต่ำ` the user sees it and agrees (record in `decision-desk/decision-log`) |

## 4 · Order the list

1. Sort by risk first, then by cost of delay divided by fix size (high cost, small fix first).
2. Debt in a file changed in the last 30 days (`git log --since`) moves up; debt in code nobody touches moves down.
3. A security-related row goes to `security-gate`, not through this ordering.

## 5 · Keep it paid down — maintenance share

Set aside a fixed share of each sprint or week for register items, so debt work is not done only "when there is time". Starting point: about 1 day in 5 for a small team (our default, not from a source). After 3 sprints, adjust by how many rows closed. Report at the end of each round: rows opened · closed · accepted · the oldest open row.

## 6 · Use with code-gardener

[`code-gardener.md`](code-gardener.md) notes what it sees in `docs/GARDEN.md` and does not prune. When a gardener theme is reviewed ("ทบทวนแล้ว") and the decision is anything other than "ignore", copy one row into the register and cite the GARDEN line. GARDEN is the log of sightings; the register is the log of decisions. Do not keep the same item open in both.

## 7 · Rules

- A shortcut taken on purpose gets a row the same day, and a `TODO(TD-<รหัส>)` comment at the spot. Otherwise do not take the shortcut.
- Never close a row without a PR link or a decision note.
- A debt row is not a reason to widen the current task ([`lazy-coding.md`](lazy-coding.md)).

## Sources

- Our own template; the row format follows the gardener log in [`code-gardener.md`](code-gardener.md).
- SWEBOK v4, Software Maintenance chapter: not opened, computer.org blocked (รอยืนยัน · agent: เปิด PDF SWEBOK v4 บท Maintenance).
- The 1-day-in-5 share and the S/M/L scale are our defaults (รอยืนยัน · ผู้ใช้: adjust to the real team).
