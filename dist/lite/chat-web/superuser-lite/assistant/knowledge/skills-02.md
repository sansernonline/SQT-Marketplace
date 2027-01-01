# skill: commit-message

Use to write a git commit message, เขียนข้อความ commit, commit โค้ด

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


---

# skill: file-name

Use to name a document file, ตั้งชื่อไฟล์ docx pdf pptx xlsx, เปลี่ยนชื่อไฟล์เอกสาร

# Name a document file

Pattern: `<Project>-<type>[-<topic>]-v<M>.<m>[-YYYY-MM-DD].<ext>`

- Use only English letters, digits, `-` and `.`. No spaces, no Thai.
- Project: spell it as the user wrote it. It has a space: take the space out (`My Shop` → `MyShop`). It is in Thai: write it in English letters and tell the user. Everything after it is lowercase, joined with `-`.
- Version: draft number n = `v0.n` · first finished = `v1.0` · small change = last number + 1 · big change = first number + 1 and last number 0.
- Date: only for a file sent to a customer. Year in ค.ศ.
- Never use the words draft, final, new, copy.

Examples:
- รายงานเรื่องภาษี (tax) โปรเจกต์ Zeta ร่างครั้งที่ 2 docx → `Zeta-report-tax-v0.2.docx`
- ใบเสนอราคา (quote) โปรเจกต์ Zeta รุ่น 1.4 ส่งลูกค้า 3 มีนาคม 2026 pdf → `Zeta-quote-v1.4-2026-03-03.pdf`
- ใบเสนอราคา โปรเจกต์ My Shop รุ่นแรกที่เสร็จ pdf → `MyShop-quote-v1.0.pdf` (not `My-shop`, not `my-shop`)

Check the name before you answer:
`node <skill folder>/scripts/doc-name-check.mjs <file name> --project <Project>`

If it does not print `pass`, the name is wrong: fix it and check again. Answer with the file name only.

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
