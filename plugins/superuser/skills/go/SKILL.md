---
name: go
description: Use when the user types /go to finish the open work in one run
argument-hint: "[item numbers or extra order, blank = all open work]"
disable-model-invocation: true
---

# /go: carry on until it is finished

Same meaning as "ทำต่อให้จบ". Which items: $ARGUMENTS

## Steps

1. Pick the work.
   - Numbers (`1 3`, `1-4`): those items of the latest numbered list or table in this chat.
   - Words: that order, added to the open work it belongs to.
   - Blank: work this chat stopped in the middle of, then every open item that does not wait for the user. No list in the chat: collect it with steps 1 and 2 of [`pending`](../pending/SKILL.md).
2. Say in one line what you will finish, then start. Do not ask "continue?".
3. Finish every item: do, check against the real thing, fix, check again. Size and split the work as `superuser` says.
4. `/go` approves carrying on and nothing more. Deleting the user's things, spending money, sending outside the machine and other irreversible actions still follow the approval list in [`autonomy`](../superuser/references/autonomy.md), and push or merge follows the project's git rule. Prepare such an item, list it under **ต้องให้คุณทำ**, and go on with the rest.
5. Report once at the end, one line per item with its evidence, in the form of [`superuser`](../superuser/SKILL.md) section 7. Nothing to do: say `ไม่มีงานค้าง` and stop.
