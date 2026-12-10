# GenAI observability and token budget — see every LLM call, cap what it can spend

> Open when an LLM app goes to production, a bill surprises you, or a user can trigger many model calls. Cost per request is a number you read from a trace, not a guess.

## 1. Trace every model call (OpenTelemetry `gen_ai.*`)

One span per model call, kind `CLIENT`, name `{gen_ai.operation.name} {gen_ai.request.model}` (for example `chat <model>`). Attributes:

| Attribute | Use |
|---|---|
| `gen_ai.operation.name` | `chat`, `generate_content`, `embeddings`, tool call |
| `gen_ai.provider.name` | which vendor |
| `gen_ai.request.model` · `gen_ai.response.model` | what you asked for vs what answered |
| `gen_ai.usage.input_tokens` · `gen_ai.usage.output_tokens` | the base of every cost figure |
| `gen_ai.response.finish_reasons` | `length` means the answer was cut |
| `error.type` | failures and rate limits |

Status: these names are in **Development** status, so they can still be renamed. Pin the instrumentation library version and re-read the spec before upgrading. Source: OpenTelemetry GenAI semantic conventions, https://github.com/open-telemetry/semantic-conventions-genai (`docs/gen-ai/client-inference.md`), checked 2026-12-10. (The older page under opentelemetry.io now only points there.)

Prompts and answers are personal data and secrets in practice. Content capture is off by default (`OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT=NO_CONTENT`); turn it on only in a test environment or with masking, never in production by default.

Add your own attributes (not part of the standard): `app.feature`, `app.user_tier`, `app.prompt_version`, so cost can be split by feature and prompt change.

## 2. Cost per request

1. Cost = input tokens x input price + output tokens x output price (+ cached-token price if the vendor bills it). Prices are not stored here: open the vendor's price page, write the link and date next to the figure.
2. Compute it in the span or the metrics pipeline, not in a monthly spreadsheet.
3. Track per feature: p50 and p95 cost per request, requests per user per day, and the share of cost from the top 1% of users.
4. A multi-step agent run is one trace; sum its spans to get cost per task. This is the number to compare with the value of the task.

## 3. Token budget and alerts

| Layer | Rule |
|---|---|
| Per request | Cap `max_tokens` on output, cap input size, cap tool-loop steps and wall time |
| Per user or key | Quota per day or hour; over quota returns a plain refusal, not a retry loop |
| Per feature | Daily spend ceiling set by the owner; the app cannot raise it |
| Whole account | Vendor-side hard limit or budget alarm as a last net |

Alert on: spend rate above x times the 7-day baseline (pick x with the owner) · one key or user above its quota · average input tokens per request rising after a prompt change · `finish_reasons=length` rate · retry storm (same trace, many calls). Each alert names who acts.

## 4. OWASP LLM10:2025 Unbounded Consumption

Floods, oversized inputs, "denial of wallet" on pay-per-use plans, and model extraction through the API. Mitigations that map to this file: input size validation, rate limits and quotas, timeouts, anomaly monitoring on usage, graceful degradation under load, limited exposure of logprobs. Source: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/, checked 2026-12-10. Agent-specific rows: `security-gate/references/owasp-agentic.md`.

## Check before done

- Every model call produces a span with input and output token counts.
- You can state cost per request and per task for the main feature from the trace.
- Output cap, user quota and a spend ceiling exist, and a test shows what the user sees when each trips.
- Prompt and answer text is not stored unless masked, and the retention is written down.
