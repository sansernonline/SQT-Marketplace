---
name: workspace-rules
description: Use for commits, temp files, file names or a new project folder
---

# workspace-rules — commits, temp files, document names, workspace setup

> **The one rule:** finish 1 step → make 1 commit when permitted; anything that is not a work product lives only in `.workspace/`; a file that leaves its history system carries a version in its name; the agent never grants itself permissions.

## Hard rules

- **Commit-log:** finish 1 step → make 1 commit. Reading `git log --oneline` from bottom to top must tell what was done, in what order, and why.
- Commit by default: each step that passes its check is committed on the work branch without being told, then the next item starts (owner 2026-12-21: "อยากให้ทำไป commit ไปเองเลย"). Skip the commit only when the user, the section "กติกา" in `CONTEXT.md` or `docs/AGENT-LOOP.md` says not to, and then put the suggested message in the answer. Never commit to the main branch without asking. Do not push, amend or edit history unless the user orders it or **git อัตโนมัติ** is `auto`.
- Never commit secrets · `.env` · keys · build files · large files · `.claude/superuser/log/` `inbox/` `learn/` `handoff/` `state.json` · `.workspace/`: put them in `.gitignore`. Scope is a module or feature name, never `misc`.
- **Temp-file-discipline:** anything that is not a real work product must live only in `.workspace/`. Never leave it in the project root, and never mix it with work files.
- Never place a file directly in `.workspace/`, except what a tool or hook creates at a fixed place (`superuser-lock/` · `STOP`) and `delete-plan.txt`. Never move files the user placed themselves without asking. Never use `.cache/`.
- Add `.workspace/` to `.gitignore` in every git project. Its name before 2026-12-31 was `_to_delete/`: older task folders stay there until cleared, under the same rules, and a new task folder is never made there.
- List every path a task makes outside its folder in `.workspace/<task>/paths.txt` as you make it. When the task closes, clear it with `clear-task.mjs` (read the lists first, then `--closed --yes`); `keep/` and `backup/` stay (owner 2026-12-23). Searches skip `.workspace/`.
- **Never ask the owner to approve deleting temporary files an agent made**, whatever the size: when you judge them unused, clear them yourself in the background and report one line with what was freed (owner 2026-12-24: "ให้ลบเองเลยไม่ต้องอนุมัติ จัดการด้วยตัวเอง background ด้านหลังเลย"). Older task folders of this project count too, under the checks in step 11 of temp-file-discipline.
- **Stop what you started and give the space back** (owner 2026-12-28): long-running programs start through `processes.mjs` so they can be stopped by proof, each stops when its check ends, and `free-space.mjs` clears build leftovers a command can make again. Never stop a program or clear a shared store you did not make (steps 14 and 15 of temp-file-discipline).
- Never delete the user's own files, `backup/`, `keep/` or another project's folder on your own. Delete those only when the user orders it: move into `.workspace/<task>/backup/` first, tell the user, run `delete-plan-check.mjs` and delete only what it lists. Never build the delete list from `ls`. `task-folders.mjs` shows which task folders are open, done or deletable, read from the tracker.
- **Document-naming:** a file that a system already keeps history for (git · Google Docs version history) must not carry a version in its name. A file that leaves that system must carry one.
- The project name in a file name is written exactly as the line `- **ชื่อโปรเจกต์:**` under "กติกา" in `.claude/superuser/CONTEXT.md` (`Capit-mockup.html`, never `CAPIT` or `capit`); the rest of the name is lowercase. No line yet → set it per section 2 of document-naming and write the line.
- Never put a person's name in a file name. Never name a file `final` · `final2` · `final_ล่าสุด` · `แก้แล้ว`. Never rename received files. Never send `เอกสาร.docx` without a version in the name.
- Version numbers only move forward. Every change gets a row in the revision history, even a typo fix, and its "แก้อะไร" column must be concrete. No file name carries a status word (`-draft` · `-review` · `-approved`): `v0.x` is a draft, `v1.0` on is finished, and no approval step is needed (owner 2026-12-09). Never edit a numbered file once sent: revise the source and export the next number (`v1.1` small · `v2.0` large). Never edit a rendered .docx by hand: edit the source and render again.
- **Workspace-setup:** the agent may run checks and edit `.gitignore` on its own. It may add its own permissions only when the user says so in the chat that round. Otherwise the user runs one command. The user's personal rules are always run by the user. Never look for a way around this.
- Tell the user in 1 line what a setup run will do before every run. Never run `git rm --cached` yourself.

## Parts

| When | Open |
|---|---|
| Committing a finished step, writing a commit message | [parts/commit-log/guide.md](parts/commit-log/guide.md) |
| Leaving or cleaning checks, logs, backups, old versions, deleting files · stopping programs left running · freeing disk space | [parts/temp-file-discipline/guide.md](parts/temp-file-discipline/guide.md) |
| Naming a document, version, status, revision history | [parts/document-naming/guide.md](parts/document-naming/guide.md) |
| Setting up a project, `.gitignore`, CLAUDE.md, permissions, git policy · merging a PR and cleaning up after it · a `.git` that grew large | [parts/workspace-setup/guide.md](parts/workspace-setup/guide.md) |

## Check before done

- Temp files are inside `.workspace/`, and `.workspace/` is in `.gitignore`.
- Nothing this task started still runs, unless the user uses it.
- No secret or log file is staged.
- Every exported document has version, status and revision history.
