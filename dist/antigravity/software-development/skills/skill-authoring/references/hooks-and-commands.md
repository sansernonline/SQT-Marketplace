# Hooks and slash commands · skill-authoring

Open when a rule must hold every time (a hook, not a sentence in a skill), or when writing a hook for a plugin, or a command the user types as `/name`.

- [Hook or text rule](#hook-or-text-rule) · [How a hook is built](#how-a-hook-is-built) · [Main events](#main-events-and-what-you-get) · [Matcher](#matcher)
- [Exit code and JSON](#exit-code-and-json) · [Fail-open](#fail-open-on-purpose) · [Prompt and agent hooks](#prompt-and-agent-hooks)
- [Hooks in a plugin](#hooks-in-a-plugin) · [Test a hook](#test-a-hook) · [Slash commands](#slash-commands-and-user-invoked-skills)

Facts below come from the official pages in Sources, viewed 2026-11-29. The hook event list grows often. Before you rely on an event or field that is not on this page, open the hooks reference.

## Hook or text rule?

| The rule | Use |
|---|---|
| Must hold even if the skill is never called (never push --force, never read `.env`) | Hook. A skill is only advice; the model may not load it |
| Needs a check on real data (the file path, the command string) | Hook |
| Is judgement, style or order of steps | Text in a skill or CLAUDE.md |
| Must hold for a whole organization | Permission rules or managed settings. The `if` filter on a hook is best effort, so the docs say not to use a hook as the only hard allow or deny |

## How a hook is built

Three levels: event → matcher group → handler. Handler types: `command`, `http`, `mcp_tool`, `prompt`, `agent`. A command hook gets the event JSON on stdin. Matching hooks of one event run in parallel.

```json
{ "hooks": { "PreToolUse": [ { "matcher": "Bash",
  "hooks": [ { "type": "command", "command": "node", "args": ["${CLAUDE_PLUGIN_ROOT}/hooks/guard.mjs"], "timeout": 10 } ] } ] } }
```

Fields every handler has: `type` · `if` (one permission rule such as `Bash(git *)`, only on tool events) · `timeout` (seconds; default 600 for command, 30 for prompt, 60 for agent; 30 on `UserPromptSubmit`) · `statusMessage` · `once` (skill frontmatter only). Command handlers also take `args` (exec form, no shell) · `async` · `asyncRewake` · `shell` · `onFailure`.

## Main events and what you get

Every event adds `session_id` · `transcript_path` · `cwd` · `permission_mode` · `hook_event_name` to stdin. Extra fields:

| Event | When | Extra input | Matcher filters |
|---|---|---|---|
| `SessionStart` | session begins or resumes | `source` (how it started) | `startup` `resume` `clear` `compact` `fork` |
| `UserPromptSubmit` | before Claude reads a prompt | `prompt` | none |
| `PreToolUse` | before a tool runs; can block | `tool_name` `tool_input` `tool_use_id` | tool name |
| `PostToolUse` | after a tool succeeds | same plus the tool response | tool name |
| `PostToolUseFailure` | after a tool fails | same | tool name |
| `Stop` | Claude finishes answering | `stop_hook_active` `last_assistant_message` | none |
| `SubagentStart` · `SubagentStop` | subagent begins or ends | agent fields | agent type |
| `PreCompact` | before context compaction | `trigger` `custom_instructions` · its plain stdout becomes instructions for the summary, under 10,000 characters; exit 2 blocks the compaction ([hooks](https://code.claude.com/docs/en/hooks), viewed 2026-12-29) | `manual` `auto` |
| `PostCompact` | after context compaction | `compact_summary` · no decision control | `manual` `auto` |
| `PermissionRequest` | a permission dialog is about to show | tool fields | tool name |

Other events exist (`Notification` · `SessionEnd` · `FileChanged` · `ConfigChange` · `WorktreeCreate` and more). Read the "Hook events" section of the reference for their fields. Tool input differs per tool: Bash has `command`; Write has `file_path` and `content`; Edit has `file_path` `old_string` `new_string`. On Windows `file_path` arrives with backslashes, so normalise them before matching `/src/`.

## Matcher

| Matcher value | Meaning |
|---|---|
| `"*"`, `""`, or omitted | every occurrence |
| only letters, digits, `_`, `-`, space, `,`, `\|` | exact name, or a list: `Edit\|Write` |
| any other character | JavaScript regular expression, unanchored (`Edit.*` also matches `NotebookEdit`; use `^Edit$` for exact) |

Hooks that inspect shell commands should match `Bash|PowerShell`, because on Windows without Git Bash only PowerShell exists. Plugin MCP tools are named `mcp__<server>__<tool>`.

## Exit code and JSON

| Hook result | Effect |
|---|---|
| exit 0, nothing or plain text | success; the action goes ahead. On `UserPromptSubmit`, `UserPromptExpansion`, `SessionStart` the stdout text is added to Claude's context |
| exit 0 plus one JSON object on stdout | the fields apply (print nothing else on stdout) |
| exit 2 | blocking error where the event can block; stderr becomes the reason Claude sees |
| any other code (including 1), a crash, a timeout, bad JSON | non-blocking error; the action goes ahead |

Exit 1 does not block. A policy hook must exit 2 or return a deny decision. Choose one style per hook: exit codes alone, or exit 0 with JSON.

Exit 2 per event: blocks on `PreToolUse` · `UserPromptSubmit` · `Stop` (keeps Claude working) · `SubagentStop` · `PreCompact` · `TaskCreated` · `TaskCompleted`. It only shows stderr on `PostToolUse` (the tool already ran). It is ignored on `Notification` · `SessionEnd` · `PermissionDenied`. The full table is in the reference.

JSON by event:

| Event | Block or decide with |
|---|---|
| `PreToolUse` | `hookSpecificOutput`: `hookEventName` `"PreToolUse"` · `permissionDecision` (`allow` `deny` `ask` `defer`) · `permissionDecisionReason` · optional `updatedInput` · `additionalContext`. With several hooks, `deny` beats `defer` beats `ask` beats `allow`. Top-level `decision` and `reason` are deprecated here |
| `UserPromptSubmit` · `PostToolUse` · `Stop` · `SubagentStop` | top-level `decision: "block"` plus `reason`. The only value is `block`; to allow, leave it out |
| `SessionStart` · `SubagentStart` | `hookSpecificOutput.additionalContext` only; no blocking |
| any event | universal fields `continue` · `stopReason` · `systemMessage` (shown to the user) |

`additionalContext` and plain stdout are capped at 10,000 characters. On `Stop`, test `stop_hook_active` so the hook does not loop; Claude Code also ends the turn after 8 continuations in a row.

## Fail-open on purpose

A hook that crashes must not break the session. In this repo the hooks catch every error and print nothing:

```js
try { const out = decide(input); if (out) process.stdout.write(JSON.stringify(out)); } catch { /* the hook must not break the session */ }
```

Claude Code agrees: a crash, timeout or bad output is a non-blocking error, so the action goes ahead. The cost is that a guard with a wrong path guards nothing. For a hard gate, set `"onFailure": "block"` (Claude Code 2.1.295 or later) and test that it blocks when the script is missing. A timed-out `PreToolUse` hook does not block unless `onFailure` says so.

## Prompt and agent hooks

`type: "prompt"` sends the event plus your `prompt` to a model; `$ARGUMENTS` is replaced by the input JSON. The model answers `{"ok": true}` or `{"ok": false, "reason": "..."}`. `type: "agent"` does the same with a subagent that can read files (experimental). Use them for judgement a regex cannot make, such as "are all tasks done?" on `Stop`. They cost a model call each time, so keep them off `PreToolUse` for common tools. Which events accept them: the "Prompt-based hooks" section of the reference.

## Hooks in a plugin

Put them in `hooks/hooks.json` with the same `{ "hooks": { Event: [...] } }` shape (optional top-level `description`). They merge with the user's hooks when the plugin is on. Rules:

- Reference scripts with `${CLAUDE_PLUGIN_ROOT}` (install folder, changes on update) and keep state in `${CLAUDE_PLUGIN_DATA}` (survives updates). Both are also set as environment variables.
- With `args`, write the path unquoted inside `args`. Without `args`, the command goes through a shell, so wrap the path in double quotes. This repo uses the shell form: `node "${CLAUDE_PLUGIN_ROOT}/hooks/superuser-hook.mjs"`.
- Prompts show a `[plugin:<name>]` label when a plugin hook asks the user.

Real examples in `plugins/superuser/hooks/`:

| File | Shows |
|---|---|
| `hooks.json` | one script on many events; `matcher` as a list (`Write\|Edit\|MultiEdit`), `*`, and a regex (`mcp__.*(secret\|credential\|password\|token)`); an `if` filter (`Read(**/.env*)`); a `timeout` per entry |
| `guard-rules.json` + `superuser-hook.mjs` | `PreToolUse` answer `{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":...}}`; rules kept as data, not in code |
| `code-pattern-warn.mjs` | `PostToolUse` warning only (never blocks), once per rule per session, reads stdin, silent on bad input, switch-off in config |

## Test a hook

1. Pipe fake stdin: `echo '{"hook_event_name":"PreToolUse","tool_name":"Bash","tool_input":{"command":"git push --force"}}' | node hooks/superuser-hook.mjs`, then read stdout and `echo $?`. Check one case that must block, one that must pass, and one with broken input (it must stay silent).
2. Give the script a `--self-test` flag with built-in cases, as `code-pattern-warn.mjs` does (`node hooks/code-pattern-warn.mjs --self-test` prints `self-test N/N` and exits 1 on any failure). Add a case for every rule you add.
3. In Claude Code run `/hooks` to see what is registered, and start with `claude --debug` (or `--debug-file <path>`) to see which hooks fired and their exit codes.
4. A hook that never runs gives only a small notice. Check the script path first; JSON that does nothing is usually extra text on stdout (a shell profile echo).

## Slash commands and user-invoked skills

Custom commands are merged into skills. `.claude/commands/deploy.md` and `.claude/skills/deploy/SKILL.md` both create `/deploy`; the skill wins if both exist. Write new ones as skills; keep `commands/` for old files. In a plugin, `commands/<file>.md` becomes `/<plugin>:<file>`, and a subfolder adds a segment (`commands/db/migrate.md` → `/my-plugin:db:migrate`).

| Frontmatter | Effect |
|---|---|
| `disable-model-invocation: true` | only the user can run it with `/name`. Use for deploy, commit, anything with side effects |
| `user-invocable: false` | only Claude can load it; hidden from the `/` menu. Use for background knowledge |
| `argument-hint` | text shown in autocomplete, such as `[issue-number]` |
| `allowed-tools` | tools Claude may use without asking during that turn |

In the body, `$ARGUMENTS` is everything typed after the name; `$0` `$1` (or `$ARGUMENTS[N]`) are single arguments, split shell style. If no placeholder is used, the arguments are appended as `ARGUMENTS: <value>`. A command file takes the same frontmatter as a skill except `name` and `paths`. Frontmatter fields a skill may carry outside Claude Code are limited: see [`description-and-frontmatter`](description-and-frontmatter.md). Command file headings for this marketplace: [`agents-and-playbooks`](agents-and-playbooks.md).

## Sources

- [Hooks reference](https://code.claude.com/docs/en/hooks) · viewed 2026-11-29 (events, matchers, exit codes, JSON, `onFailure`, prompt and agent hooks)
- [Hooks guide](https://code.claude.com/docs/en/hooks-guide) · viewed 2026-11-29 (hook locations, debugging)
- [Plugin components](https://code.claude.com/docs/en/plugins/components) · viewed 2026-11-29 (`hooks/hooks.json`, `${CLAUDE_PLUGIN_ROOT}`, commands folder)
- [Skills](https://code.claude.com/docs/en/skills) · viewed 2026-11-29 (commands merged into skills, frontmatter, `$ARGUMENTS`; the `/slash-commands` page serves this same text)
