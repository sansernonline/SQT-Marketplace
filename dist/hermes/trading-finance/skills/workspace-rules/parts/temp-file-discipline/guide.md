
# Temporary file discipline — keep non-products in `_to_delete/<task folder>/`

> **One rule:** anything that is not a real work product must live only in `_to_delete/`. Never leave it in the project root, and never mix it with work files.

## Use when
- A task creates check images, logs, one-off scripts, backups, extracted zips, converted copies of documents (`.docx`/`.pdf` → `.md`), or replaces a file (the old one is now temporary).
- Finishing work in a project: confirm the root holds no stray files.

Not for: a work product the user keeps (goes in its own destination folder) · intermediate steps not tied to any project (use the session's workspace).

## Steps
1. **Decide what is temporary:** check images, logs, one-off scripts, backups, extracted zips, converted copies, old versions, anything no longer in use. Not temporary: a work product the user asked for · the source file of a work product (keep it in a subfolder beside it) · files the user placed themselves (never move them without asking) · build output (leave it, check `.gitignore`). If unsure whether the user created or uses a file, do not move it; tell the user. Detail: [`references/layout.md`](references/layout.md).
2. **Use one `_to_delete/` at the project root.** From inside a subfolder (such as the code folder), write to the project root's `_to_delete/`; do not nest one. A temporary file that landed in the root: move it into `_to_delete/` right away.
3. **Make a task folder when the task starts**, before the first temporary file: `_to_delete/YYYY-MM-DD-<topic>/` (the day the task started; topic lowercase English joined by `-`, 2–5 words, such as `2026-11-06-temp-task-folders`, not `task1`). A task that spans rounds or sessions reuses its folder; a new topic gets a new folder. Sub-agents write into the lead's task folder; put the path in the brief.
   - **Status lives in the tracker, not in the folder.** Do not split `_to_delete/` into done and not-done folders, and do not move a task folder when its status changes: `CONTEXT.md`, decision rows and PR text cite these paths, and a move breaks every one of them. The status is in `CONTEXT.md` "รับงานต่อ" and the request ledger (owner asked 2026-12-07 "folder _to_delete ควรแยกงานที่เสร็จ/ไม่เสร็จไหม").
   - **Cite the task folder in the line that changes its status,** above all the line that closes it (`- 2026-12-10 01:00 · เสร็จ · PR #284 merge แล้ว · _to_delete/2026-12-09-doc-no-status/`). `task-folders.mjs` (step 9) reads the newest line that cites the folder; a closing line that does not cite it leaves the folder shown as open.
   - **A file an open task still needs is not temporary.** A patch waiting to deploy, a deliverable waiting for the owner, the source of a figure: keep it in its destination (`docs/` · `ref/` · the code folder · the owner's folder) and cite that path. `_to_delete/` holds only what can go when the task is closed.
   - **Write down every path the task makes, when you make it,** in `_to_delete/<task folder>/paths.txt`, 1 per line: `temp <path>` for what goes at the end (a folder you made inside the scratchpad, a clone, a worktree) and `keep <path>` for a work product. Use a full path, or one relative to the project root. Files already inside the task folder need no line. Say the main work path in the first progress message and in every worker brief. Without the list, things outside the project are forgotten and nobody can tell later whose they are (owner 2026-12-23: "ให้มีการระบุ path ในการทำงาน แล้วอันไหนไม่ได้ใช้ก็ตามไปลบให้ด้วย").
   - **What must outlive the task goes in `keep/` or `backup/`** inside the task folder: raw results that cost money or hours to make, and copies of the user's files taken before overwriting. Step 10 leaves both.
4. **Never place a file directly in `_to_delete/`**, except what a tool or hook creates at a fixed place (`superuser-lock/` · `STOP`), `delete-plan.txt`, and a fixed folder a project script writes by default (name it in the project README, such as `_to_delete/bench/`).
5. **When another skill writes `_to_delete/<x>`** (such as `_to_delete/screenshots/`), read it as `_to_delete/<task folder>/<x>`. For a script whose default is `_to_delete/...`, pass `--out` pointing into the task folder.
6. **Use only these subfolder names inside the task folder:**

   | Subfolder | What goes in |
   |---|---|
   | `drafts/` | Temporary drafts that are not the original (a re-rendered markdown original lives at `docs/src/<topic>.md`; `superuser:workspace-rules`) |
   | `attempts-<topic>/` | Work of each competing agent ([`handoff/parallel-attempts-pick-best`](../../../handoff/parts/parallel-attempts-pick-best/guide.md)) |
   | `screenshots/` | Rendered mockup images or images for checking work |
   | `logs/` | Logs from a one-time run |

   Code work (`verify-runs/` · `security/` · `check/`) → `superuser` → `references/code-extensions.md` in plugin `software-development`.
7. **Add `_to_delete/` to `.gitignore`** in every git project (check first, add if missing). If the project README already names another temporary folder (`tmp/` `scratch/`), follow it and record 1 row in the "การตัดสินใจ" table. Never use `.cache/`.
8. **At the end of the work,** clear the task's temporary things (step 10) and say in one line what was freed and what was kept. Then run `node <this skill's folder>/scripts/root-check.mjs <project root>`. It lists things in the root outside the allowed list (`ref` `docs` `mockup` `assets` `qa` `_to_delete` `.claude` the code folder, and things in `.gitignore`); for things the project keeps in the root on purpose, add `--allow README.md,LICENSE`.
9. **To see which task folders are open, done or deletable,** run `node <this skill's folder>/scripts/task-folders.mjs <project root>` (read-only). It prints one summary line, the open folders and the delete candidates: done or cited nowhere, and at least 14 days old (`--days 30` to change it). Status comes from the newest `CONTEXT.md` · `CONTEXT-archive.md` · `HISTORY.md` line that cites the folder, using the status word nearest the citation; a folder without a date in its name (`bench/` · `superuser-lock/`) is never a candidate. `--all` lists every folder. When the owner orders a wider clean-up, `--plan` writes the candidates to `_to_delete/delete-plan.txt` (never over an existing plan) for step 12; it deletes nothing.
10. **Clear your own task when it closes** (standing order, owner 2026-12-23: "อยากให้มีการ clear พื้นที่ temporary หลังจากทำงานเสร็จในแต่ละงานด้วย"). Closed = checked, reviewed, merged if it had a PR, and nothing waits on its files.
   1. Move any figure or evidence the answer cites into its destination (report · `docs/` · PR text) or `keep/`, then write the closing line in `CONTEXT.md`.
   2. Run `node <this skill's folder>/scripts/clear-task.mjs "<project root>" <task folder name>` and read the list. Anything you do not recognise → do not delete; tell the user. Open any folder it shows only by file count. Read the tracker lines it prints too, above all those marked `(?)`: any work left → stop, because the script knows only some of the words that say so. It stops by itself when a list line is unreadable, a `keep` path is not found, or a tracker line says the task is open; then correct that line, never work around it.
   3. Your own task and finished → run it again with `--closed --yes`. It deletes this task's folder (not `keep/` or `backup/`) and the `temp` paths inside the system temp folder; a path another task also lists stays. While by-hand items remain, `paths.txt` stays as the record.
   4. Handle its "by hand" lines yourself: a worktree → run `git -C <path> status --porcelain --ignored` and `git -C <path> log HEAD --not --branches --remotes` first; a commit in the second → `git -C <path> branch <name>` to save it; copy what matters (`_to_delete/<task>/keep/` and `backup/`, `.env`, raw results) to the main folder, because removing a worktree also deletes its ignored files, then `git worktree remove <path>` without `--force`; a clone → delete it only when `git status --porcelain --ignored`, `git stash list` and `git log HEAD --branches --tags --not --remotes` show nothing to keep; a test repository you created as a throwaway → delete it; a file in the project that you made → move it into the task folder and run again.

   Only the lead clears, after every worker has finished.
11. **Clear older leftovers yourself too, never ask for approval** (owner 2026-12-24: "ให้ลบเองเลยไม่ต้องอนุมัติ จัดการด้วยตัวเอง background ด้านหลังเลย ถ้าคิดว่าไม่ได้ใช้แล้ว"). A test set, clone or cache an agent made in this project's `_to_delete/` is not the user's data, however large: a line such as "913 MB in `_to_delete/`, approve before I delete" never reaches the owner. Judge it unused only when all of these hold, else leave it and say why in one line:
   - `task-folders.mjs` lists the folder as a delete candidate: done or cited nowhere, and in both cases at least 14 days old. Open, cited without a status, or undated → leave it.
   - You opened it and it holds agent output only: no file the user placed, no result that cost money and exists nowhere else, no `keep/` or `backup/` deeper inside, and no repository or worktree with uncommitted files, stashes or unpushed commits (checks in step 10.4).
   - No running session or process uses it (nothing in it changed in the last 24 hours, except in your own task).

   Then run `clear-task.mjs` on it as in step 10, in the background, while you go on with the work. `keep/` and `backup/` stay. Report one line: the folder and the MB freed.
12. **Everything else: never delete on your own.** The user's files, `backup/`, `keep/`, folders of another project and anything outside `_to_delete/` that you did not make are deleted only when the user orders it (deleting in the user's folder cannot be undone). When ordered, move them into the task's `backup/` first (step 10 never clears it), tell the user, and actually delete only things inside `_to_delete/` when the user orders that directly:
   1. Write the plan into `_to_delete/delete-plan.txt`, 1 path per line from the project root (a whole task = its folder on one line).
   2. Run `node <this skill's folder>/scripts/delete-plan-check.mjs _to_delete/delete-plan.txt`. It prints the delete list and the keep list to compare. A path that escapes `_to_delete/` (`..` · full path · a link pointing outside) makes it exit 1, and you must not delete.
   3. Only after it passes, delete line by line from the "delete" list. The script does not delete. Never build the list from `ls` (on Windows names may end in `/`; see `context-budget` → [`windows-shell`](../../../context-budget/references/windows-shell.md)).
13. **Searches skip `_to_delete/`,** or old copies show up as real results: the Grep tool and `rg` already skip it through `.gitignore`; add `--exclude-dir=_to_delete` to `grep -r` and `-not -path '*/_to_delete/*'` to `find`. Look inside only for a path a task line cites.
14. **Stop what you started, as soon as it is not needed** (owner 2026-12-28: "ให้มีการ clear process หรือว่าพื้นที่เมื่อไม่ได้ใช้งาน ... ปิด process เพื่อประหยัด cpu,ram ที่สุด"). A dev server, watcher, browser, model, container or sandbox left open costs RAM and CPU until someone notices.
   - A program that must stay up: `node <this skill's folder>/scripts/processes.mjs start "<task folder>" <name> '<command>'`. It records the process, so it can later be proven yours. Stop it with `stop "<task folder>" [<name>]` when the check that needed it ends, not when the whole task ends. One used again within a few minutes may stay.
   - Before a long wait, a hand-off and the final answer: `list "<task folder>"` shows nothing you do not still need. `clear-task.mjs --closed --yes` stops the rest before it deletes the folder.
   - Containers you made: `docker stop <project>-<service>-qa` between checks. At the close `docker rm` them, and the images and volumes made only for that check, each by its exact name. Never `docker system prune` or a volume prune: they reach other projects.
   - A .NET build keeps worker processes for reuse. For a single build or test run in the background, add `-nodeReuse:false -p:UseSharedCompilation=false`.
   - Stop only what you started. `scan` shows developer tools whose starter is gone, but another session or the owner may be using them, so it is a list to read, never a list to stop. A database gets its own stop command, not a kill.
15. **Give disk back.** Build leftovers that a command can make again (`node_modules` with a lock file, `obj`, `.next`, test caches) go when their work is over.
   - Your own finished worktree or clone: remove the whole folder as in step 10.4, which frees the most.
   - A project that stays: `node <this skill's folder>/scripts/free-space.mjs "<project root>"` lists them, and `--yes` deletes only those git ignores in a project with no work for 14 days (`--days`). In a Rust project only what Cargo makes again goes; the program in `target/debug` or `target/release` stays. Run it when `resources.mjs` reports low disk, or when the owner asks for space; report the MB freed in one line. It keeps a project that a running program was started from, but Windows does not show a program started with a relative path, so stop your own dev servers first. `dist`, `publish`, `backup` and `.venv` are never entered, and `bin/Debug` and `target/debug` are only shown, because a program run from there may have saved data in them.
   - Do not create waste: shallow or partial clones, one worktree per task, no second `node_modules` when the first will do, logs with a size limit, images and videos at the size used.
   - Shared stores (Docker build cache, NuGet, npm, pip, model files) serve every project: report the size and the exact command under **คำสั่งแนะนำ**, do not clear them yourself.
16. **The hook clears finished work by itself** (owner 2026-12-29: "ผมต้องมาสั่งเคลียร์เอง"): module `auto_clean` runs `scripts/sweep.mjs` at session start and after a turn. It can only trust the tracker, so cite the task folder in the closing line (step 2) or the folder waits 14 days. When its note names folders that still hold space, judge each after the user's request: finished and merged → step 10. See what it would do: `node <this skill's folder>/scripts/sweep.mjs "<project root>"`.
   - Not covered, look yourself when the disk is low: a merged worktree (`git worktree remove`), Docker build cache and unused images (Docker's disk file on Windows stays large until it is compacted), shared package caches.

## Check before done
- [ ] `processes.mjs list` shows nothing left running for this task, and its containers are stopped or removed.
- [ ] Every temporary file is under `_to_delete/<task folder>/` using the standard subfolder names.
- [ ] `root-check.mjs` shows nothing unexpected in the root.
- [ ] `_to_delete/` is in `.gitignore`.
- [ ] The tracker line that closes the task cites its task folder.
- [ ] `paths.txt` lists every path the task made outside its folder.
- [ ] The closed task was cleared with `clear-task.mjs`; the reply says in one line what was freed and kept; finished agent-made leftovers were cleared without asking; nothing of the user's was deleted without an order.

## References
- [`references/layout.md`](references/layout.md) — open when unsure whether a file is temporary, or for the example layout and anti-patterns.
