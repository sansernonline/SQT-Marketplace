---
name: go
description: Use when the user types /go to finish the open work in one run
argument-hint: "[item numbers or extra order, blank = all open work]"
disable-model-invocation: true
---

# /go: carry on until it is finished

Same meaning as "ทำต่อให้จบ". Which items: $ARGUMENTS

Answer in the language of the user's last own message (the command itself has none), Thai when unknown.

## Steps

1. Pick the work.
   - Numbers (`1 3`, `1-4`): those items of the numbered list or table in your latest answer. No such list, or a number that is not in it: show the `/pending` table and stop, so nobody gets work they did not pick.
   - Words: that order, added to the open work it belongs to.
   - Blank: work this chat stopped in the middle of, then every open item that waits for `agent`. No list in the chat: collect it with steps 1 and 2 of [`pending`](../pending/SKILL.md).
2. Leave other sessions' work alone. Uncommitted files, a worktree, a branch or a PR that this chat did not make belong to someone else, even when `/pending` found them: do not edit, commit, merge or clean them up. Take one over only when the user names it or picks it by number.
3. Say in one line what you will finish, then start. Do not ask "continue?".
4. Finish every item: do, check against the real thing, fix, check again. Size and split the work as `superuser` says.
5. `/go` approves carrying on and nothing more. Typing it, or picking an item by number with it, is not the order that [`autonomy`](../superuser/references/autonomy.md) needs for an irreversible action. Deleting the user's things, spending money, sending outside the machine and other irreversible actions still follow its approval list, and push or merge follows the project's git rule. Prepare such an item, list it under **ต้องให้คุณทำ**, and go on with the rest.
6. Report once at the end, one line per item with its evidence (more than 8 items: one table), in the form of [`superuser`](../superuser/SKILL.md) section 7. When only items that wait for the user are left, list them under **ต้องให้คุณทำ**. When nothing at all is open, say `ไม่มีงานค้าง` (in the user's language), name any place you could not check in one short line, and stop there: no commands to run, no question.
