---
name: cancel-chat
description: Use when the user types /cancel-chat 1-3,5 to cancel only those requests
argument-hint: "<numbers from /chat-queue, such as 1-3,5,6 or R12>"
disable-model-invocation: true
---

# /cancel-chat: cancel only the picked requests

Picked: $ARGUMENTS

The SuperUser hook normally answers this command by itself, before any model runs. Reading this means the hook is off or this tool has no hooks, so only requests of this chat can be cancelled here.

1. Match the picks to the numbers of the last list shown in this chat, or to ids such as `R12`. No list, or a pick that is not in it → show the list and cancel nothing.
2. Stop work on the picked requests, with the workers and background jobs started for them. Take back only your own unfinished edits that belong to nothing else. What is merged, sent or installed stays: name it.
3. Say in one line what was cancelled, then go on with the other requests.
