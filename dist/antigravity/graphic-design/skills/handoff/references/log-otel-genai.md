# Log fields mapped to OpenTelemetry GenAI (`gen_ai.*`)

Part of skill `handoff`. Open when someone wants to ship the superuser log to an OpenTelemetry (OTel) backend or compare it with another agent tool. The log format in [`team-memory`](team-memory.md) section 5 does not change; this is a read-only map.

Source: OpenTelemetry GenAI semantic conventions, `docs/gen-ai/gen-ai-spans.md` · `gen-ai-agent-spans.md` · `execute-tool.md` in https://github.com/open-telemetry/semantic-conventions-genai (the old opentelemetry.io page now redirects there). Checked 2026-12-10. Status of every `gen_ai.*` attribute and operation name there: **Development**, so names can still change. Only `error.type` is Stable. Review-by 2027-03-10.

## Field map

| Log field (`log/<date>/<agent>.jsonl`) | OTel attribute | Fit |
|---|---|---|
| `event: run` (lead hands work to a subagent) | span `invoke_agent` · `gen_ai.operation.name` = `invoke_agent` | Close. Span name `invoke_agent {gen_ai.agent.name}` |
| `event: PostToolUse` · `tool` | span `execute_tool {gen_ai.tool.name}` · `gen_ai.operation.name` = `execute_tool` | Close |
| `tool` | `gen_ai.tool.name` | Same value (`Bash` · `Edit` ...) |
| `tool_use_id` | `gen_ai.tool.call.id` | Same meaning (id from the model side) |
| `role` (agent type called) · `agent` (type of the actor) | `gen_ai.agent.name` | Name only |
| `id` · `spawned_id` (8-char short id) | `gen_ai.agent.id` | Ours is a short Claude Code id, not a stable agent resource id |
| `session` (8 chars) | `gen_ai.conversation.id` | Truncated; a full id would be needed for joins |
| `model` · `lead_model` | `gen_ai.request.model` | Model in use; `role_model` is what the lead asked for |
| `resolved_model` | `gen_ai.response.model` | Same |
| `tokens.input` · `tokens.output` | `gen_ai.usage.input_tokens` · `gen_ai.usage.output_tokens` | Same. OTel input counts may include cached tokens per provider; ours leave cache out (SUMMARY says so) |
| `tokens.cacheRead` | `gen_ai.usage.cache_read.input_tokens` | Same |
| `tokens.cacheCreate` · `cacheCreate1h` | none found in the spec | Keep as a custom `sqt.*` attribute |
| `ok: false` | `error.type` (Stable) | We store pass/fail only, no error class |
| `target` (file · command · URL, redacted) | `gen_ai.tool.call.arguments` (Opt-In) | Redacted and cut to 2,000 chars; send only if the user opts in |
| `prompt` (user message, redacted) | `gen_ai.input.messages` (Opt-In) | Same; never send by default |
| `ts` | span start time | We log one point, not start and end; `duration_ms` on `run` gives length |
| `duration_ms` | span end minus start | Only on `run` rows |
| `provider` | `gen_ai.provider.name` | Not logged; constant `anthropic` for Claude Code |

## No OTel equivalent (keep as `sqt.*` custom attributes)

`correction` · `event: review` (`task` `round` `by` `result` `high` `mid` `low`) · `event: expect` · `event: feedback` · `step` · `brief_sections` · `estimate_tokens` · `account` · `inferred`.

## Rules for any exporter

1. Content fields (`gen_ai.input.messages` · `gen_ai.tool.call.arguments` · results) are Opt-In in the spec and stay off unless the user turns them on; the log is already redacted but still holds file names, commands and typed messages (see [`retention-and-redaction`](../../learn-loop/references/retention-and-redaction.md)).
2. An exporter reads the jsonl; it never changes what the hook writes.
3. Not built or run: this map is on paper only (2026-12-10).
