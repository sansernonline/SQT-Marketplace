---
name: commit-message
description: Use to write a git commit message, เขียนข้อความ commit, commit โค้ด
---

# Write a git commit message

1. Run `git diff --stat` and `git diff`. See what changed.
2. If there are passwords, keys or `.env` in the changes, stop and tell the user.
3. Pick one type: `feat` new feature · `fix` bug · `docs` documents · `refactor` same behaviour · `test` · `chore` upkeep · `perf` faster.
4. Write `<type>(<scope>): <what changes for the user>`. Scope is the module, such as `auth`. At most 72 characters. No full stop at the end.
5. Check it: `node <skill folder>/scripts/commit-msg-check.mjs "<message>"`. Fix until it passes.
6. Commit only on a work branch, not on `main`. Never push unless the user asks.

Good: `fix(stock): เบิกของเท่ากับที่เหลือพอดีได้แล้ว`
Good: `feat(auth): เพิ่มล็อกอินด้วย LINE`
Bad: `update code` · `fix bug` · `WIP`

Two different changes = two commits.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
