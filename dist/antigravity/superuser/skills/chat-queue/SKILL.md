---
name: "chat-queue"
description: "Use when the user types /chat-queue to list the open requests of every chat"
disable-model-invocation: true
---

# /chat-queue: what every chat of this project still has to do

The SuperUser hook normally answers this command by itself, before any model runs. Reading this means the hook is off or this tool has no hooks.

1. Read `.claude/superuser/requests.md` in the project root. Missing → say there is no request record here and stop.
2. List the rows whose status is `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่`, numbered, each with its id and status, in the user's language. Change nothing.
3. Last line: `/cancel-chat R12` cancels by id.
