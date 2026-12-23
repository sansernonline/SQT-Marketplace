---
name: pending
description: Use when the user types /pending to see what work is still open
argument-hint: "[topic or project, blank = this project]"
disable-model-invocation: true
---

# /pending: what is still open

List the open work of this project. Read only: change no file, start no work.

Filter (blank = everything): $ARGUMENTS

## Steps

1. Collect from all four places, because each one misses some work. Skip a place that does not exist.
   - This chat: asks not finished, things promised, results not checked.
   - `.claude/superuser/CONTEXT.md`, headings `## ความคืบหน้า` and `## รับงานต่อ`. Read the copy in the current folder first. Only when it has none and the folder is a git worktree, read the copy in the main folder.
   - `docs/BUILD-PLAN.md`, heading `## สถานะล่าสุด`.
   - Git, in the code folder: `git status -sb`, `git worktree list`, branches not merged, and `gh pr list --author @me` when `gh` works.
2. Check each item against the real thing before listing it: a file that exists, a PR that is merged. Drop finished items. Uncommitted files, a worktree, a branch or a PR that this chat did not make may belong to another session: mark it `ภายนอก`. Files outside the project root (the folder that holds `docs/` and the code folder) are not work, such as a `.gitconfig` in the home folder: leave them out. A `../docs/` path seen from the code folder is still inside the project. An item you could not check gets `ยังไม่ได้ตรวจ`.
3. Answer in the language of the user's last own message (the command itself has none), Thai when unknown. The Thai wording below is the Thai form; translate it for other languages:
   - First line: how many items are open, and how many wait for the user.
   - One table: `#` · งาน · สถานะ · รอใคร (`ผู้ใช้` · `agent` · `ภายนอก`). Work that `/go` can finish comes first. At most 15 rows; say how many were left out.
   - Last line, only when at least one row waits for `agent`: `พิมพ์ /go เพื่อทำทุกข้อที่ไม่ต้องรอคุณ หรือ /go 1 3 เพื่อเลือกข้อ`.
4. Nothing open: say `ไม่มีงานค้าง` and name the places checked, and in one short line any place you could not check (no shell, no permission). Do not invent work to fill the table.
