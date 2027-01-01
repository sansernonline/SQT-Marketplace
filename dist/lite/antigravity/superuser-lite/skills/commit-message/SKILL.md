---
name: commit-message
description: Use to write a git commit message, เขียนข้อความ commit, commit โค้ด
---

# Write a git commit message

1. Run `git status`, `git diff` and `git diff --staged`. See what changed. New files and new folders show only in `git status`: open the files in them.
2. Passwords, keys or a `.env` file in the changes or the new files: the first line of your answer warns the user and names the file, and it stays out of the commit.
   The user wants the commands: `git add <file> <file>` with every other file by name, never `git add .`, then `git commit -m "<message>"`.
3. Pick one type: `feat` new feature · `fix` bug · `docs` documents · `refactor` same behaviour · `test` · `chore` upkeep · `perf` faster.
4. Write `<type>(<scope>): <what changes for the user>`. Scope is the module, such as `auth`. At most 72 characters. No full stop at the end.
5. Check it: `node <skill folder>/scripts/commit-msg-check.mjs "<message>"`. Fix until it passes.
6. Commit only on a work branch, not on `main`. Never push unless the user asks.

Good: `fix(stock): เบิกของเท่ากับที่เหลือพอดีได้แล้ว`
Good: `feat(auth): เพิ่มล็อกอินด้วย LINE`
Bad: `update code` · `fix bug` · `WIP`

Two different changes = two commits.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
