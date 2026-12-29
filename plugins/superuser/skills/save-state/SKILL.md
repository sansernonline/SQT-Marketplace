---
name: save-state
description: Use when the user types /save-state to save the work before shutting down
argument-hint: "[note for the next chat, blank = none]"
disable-model-invocation: true
---

# /save-state: save the work so the computer can be shut down

A new chat remembers nothing, so everything it needs goes into one file. Be quick: the user is waiting to switch off. Start no new work.

Note from the user: $ARGUMENTS

## Steps

1. Stop what this chat started: background commands, workers and loops. For programs started with `processes.mjs`, run `stop` on their task folder ([guide step 14](../workspace-rules/parts/temp-file-discipline/guide.md)). Write down what each was doing before you stop it. Never stop another chat's work. A step that would break if cut in the middle (a merge, an install, a database change): let it finish first.
2. Create the file, from the code folder this chat works in:
   `node <plugin>/skills/handoff/scripts/save-state.mjs`
   It writes `handoff/<date>-<time>-save-state.md` in the project's `.claude/superuser/` with what a script can know (open requests in the user's words, every worktree with its branch, uncommitted files and unpushed commits) and prints the path. No Node or no shell: write the same headings by hand.
3. Fill in every `(เติม: ...)` in that file with Edit: where the work stands, decisions made and why, what was tried and failed, facts found that would cost time to find again, and the next steps, the first one ready to run. Keep the user's words as they are. Delete requests that this chat did not work on. No passwords or keys.
4. Commit the unfinished edits of this chat when it is on its own task branch, by the rules in [`commit-log`](../workspace-rules/parts/commit-log/guide.md), saying in the body what does not work yet. On the main branch, or with files this chat did not edit: do not commit. Files on disk survive a shutdown, so name them in the file instead. No push unless the project's git rule allows it.
5. Point to the file from `CONTEXT.md`, heading `## รับงานต่อ`, top line: `- **<date> ทำต่อจากตรงนี้:** handoff/<file> (<work in a few words>)`.
6. Check: `node <plugin>/skills/handoff/scripts/save-state.mjs --check <file>` must end with `READY`. Fix what it names and run it again.
7. Answer in the language of the user's last own message, at most 8 lines:
   - First line: safe to shut down, or what is still running and must end first. Say you checked only this chat's work: other chats and programs are the user's to look at.
   - What is saved and what is unfinished, one line each.
   - The full path of the file.
   - The command to type after starting again, in the same project folder: `ทำต่อจาก handoff/<file>`.
