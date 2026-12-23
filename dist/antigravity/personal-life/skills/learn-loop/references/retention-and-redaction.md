# What superuser writes: never in, how long kept, how to purge

Part of skill `learn-loop`. Open before writing a handoff note, learn record or inbox reply, or when someone asks how long the log is kept or how to clear it. Applies to everything under `.claude/superuser/` and `~/.claude/superuser/`. Commit rules stay in `superuser/references/team-files.md`.

## Never goes in (any file below, written by the hook or an agent)

Passwords · API keys and tokens · ID card numbers · full bank or card numbers · One-Time Passwords · health data and other people's personal data · customer lists · the user's money figures. If a lesson needs one, write the shape ("a 13-digit ID appeared in a prompt"), not the value. An agent that finds one in a file removes it and notes only that it did.

## Redaction by the hook (log only)

The hook strips keys, tokens, passwords, 13-digit IDs, Luhn-valid card numbers, `xxx-x-xxxxx-x` accounts and 10 to 12 digit runs before writing, and cuts `target` to 2,000 and `prompt` to 4,000 characters. It does not strip hyphenated phone numbers, names or health words, so the log is never committed. Test: `node plugins/superuser/hooks/superuser-hook.mjs --self-test`. Agent-written files get no automatic redaction; the writer is the filter.

## Retention (a rule; the hook deletes nothing by itself, checked 2026-12-10)

| Where | Holds | Keep | Then |
|---|---|---|---|
| `log/<date>/*.jsonl` · `blocks-errors.jsonl` · `tokens.json` | Actions, typed messages (redacted), gate blocks | 30 days (the window `SUMMARY.md` reports) | Move the day folder to `_to_delete/` |
| `log/SUMMARY.md` | Totals, no raw text | Rewritten each round | No purge needed |
| `inbox/` and `inbox/done/` | Messages from people and bots | Open until read; done items 30 days | Move to `_to_delete/` |
| `handoff/<id>.md` and `handoff/<id>/` | Orders, handover notes, long results | Until the job is closed in `CONTEXT.md`, then 30 days | Move to `_to_delete/` |
| `learn/` · `learn/drop/` | Lesson records | Until merged into a skill or rejected (`learn/drop/used/`), then 90 days | Move to `_to_delete/` |
| `notes/` · `ledger/` · `out-of-scope/` · `outbound/` | Plan notes, request ledger, drafts | Until the job is closed | Move to `_to_delete/` |
| `~/.claude/superuser/IMPROVEMENTS.md` | Central queue of lessons, no job data | Row stays until `รวมแล้ว` | Keep the row, drop the evidence text |
| `~/.claude/superuser/log/` | Hook state when a project has no team folder | 30 days | Move to `_to_delete/` |

The numbers (30, 90 days) are our choice, not a legal limit (รอยืนยัน · ผู้ใช้: shorten them if a client contract or a PDPA duty sets a shorter time). If another person's data landed in a file, purge it now, not at the date.

## How to purge

1. List first: `find .claude/superuser/log -maxdepth 1 -type d -mtime +30` (PowerShell: `Get-ChildItem .claude\superuser\log -Directory | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)`).
2. Move the listed folders into `_to_delete/<YYYY-MM-DD>-purge-superuser/backup/` per `workspace-rules/temp-file-discipline`; `backup/` is never cleared by an agent, the user empties it.
3. Re-list and confirm they are gone from `log/`.
4. Say what was moved and how many days remain. Never delete the user's own files, and never touch `handoff/` pieces that are still open.
