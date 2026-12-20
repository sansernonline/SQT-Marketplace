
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
8. **At the end of the work,** say where this task's temporary things are in one line (`_to_delete/2026-11-06-login-page-redesign/`), with no long list. Then run `node <this skill's folder>/scripts/root-check.mjs <project root>`. It lists things in the root outside the allowed list (`ref` `docs` `mockup` `assets` `qa` `_to_delete` `.claude` the code folder, and things in `.gitignore`); for things the project keeps in the root on purpose, add `--allow README.md,LICENSE`.
9. **To see which task folders are open, done or deletable,** run `node <this skill's folder>/scripts/task-folders.mjs <project root>` (read-only). It prints one summary line, the open folders and the delete candidates: done or cited nowhere, and at least 14 days old (`--days 30` to change it). Status comes from the newest `CONTEXT.md` · `CONTEXT-archive.md` · `HISTORY.md` line that cites the folder, using the status word nearest the citation; a folder without a date in its name (`bench/` · `superuser-lock/`) is never a candidate. `--all` lists every folder. When the owner orders a clean-up, `--plan` writes the candidates to `_to_delete/delete-plan.txt` (never over an existing plan) for step 10; it deletes nothing.
10. **Never delete on your own.** Delete only when the user orders it (deleting in the user's folder cannot be undone). When ordered, move into `_to_delete/` first, tell the user, and actually delete only things inside `_to_delete/` when the user orders that directly:
   1. Write the plan into `_to_delete/delete-plan.txt`, 1 path per line from the project root (a whole task = its folder on one line).
   2. Run `node <this skill's folder>/scripts/delete-plan-check.mjs _to_delete/delete-plan.txt`. It prints the delete list and the keep list to compare. A path that escapes `_to_delete/` (`..` · full path · a link pointing outside) makes it exit 1, and you must not delete.
   3. Only after it passes, delete line by line from the "delete" list. The script does not delete. Never build the list from `ls` (on Windows names may end in `/`; see `context-budget` → [`windows-shell`](../../../context-budget/references/windows-shell.md)).

## Check before done
- [ ] Every temporary file is under `_to_delete/<task folder>/` using the standard subfolder names.
- [ ] `root-check.mjs` shows nothing unexpected in the root.
- [ ] `_to_delete/` is in `.gitignore`.
- [ ] The tracker line that closes the task cites its task folder.
- [ ] The reply says where the temporary things are, in one line, and nothing was deleted without the user's order.

## References
- [`references/layout.md`](references/layout.md) — open when unsure whether a file is temporary, or for the example layout and anti-patterns.
