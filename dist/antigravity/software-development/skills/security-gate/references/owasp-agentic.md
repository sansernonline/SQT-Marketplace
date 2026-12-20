# OWASP Agentic Top 10 (ASI01–ASI10) and LLM Top 10 2025 — checks in agent code

Use when: the code calls an LLM, runs an agent that calls tools, keeps memory across sessions, talks to other agents, or is or uses an MCP server · a customer or contract names OWASP for an AI product · before shipping an agent or chatbot.

This is the gate list: each item says what to look for in code and what counts as passed. For hunting and proving a finding across the codebase, use `security-audit` [`classes-ai-mcp.md`](../../security-audit/references/classes-ai-mcp.md). For design (how to build the agent), use `ai-engineering`. Rule from that file applies here too: a system prompt that says "do not do X" is not a control; only code, permissions and separation count.

Sources and status: OWASP Top 10 for Agentic Applications 2026, released 9 December 2025 ([OWASP GenAI, Agentic Top 10](https://genai.owasp.org/top-10-for-agentic-applications-2026/) · page modified 2026-11-16 · ตรวจ 2026-12-09 · ใช้แล้ว as a published standard, not a law) · OWASP Top 10 for LLM Applications 2025 ([OWASP GenAI, LLM Top 10](https://genai.owasp.org/llm-top-10/) · ตรวจ 2026-12-09 · ใช้แล้ว). Names below are the official item names; the checks are ours.

## 1 · Agentic Top 10 (ASI) — what to check in code

| ID · name | Look for in code | Passed when | Also see |
|---|---|---|---|
| ASI01 Agent Goal Hijack | Untrusted text (web pages, email, files, tool results, user uploads) concatenated into the instruction part of the prompt; the agent can change its own goal or plan from that text | Untrusted content is passed as marked data, separate from instructions; actions with effect are checked by code against the original task, not by the model | LLM01 |
| ASI02 Tool Misuse and Exploitation | Tools with broad verbs (`run_shell`, `http_request`, `sql`) and free-form arguments; no argument validation; no per-tool rate or cost limit | Each tool does one narrow job, validates arguments against a schema and an allow-list, and has a limit; destructive tools need human approval | LLM06 |
| ASI03 Identity and Privilege Abuse | The agent runs with a service account or the owner's token for every user; tokens with more scope than the task; credentials in the prompt or memory | Tools act with the requesting user's identity or a scoped short-lived token; authorization is checked server-side on every call | LLM06 · `principle-secure-by-default.md` |
| ASI04 Agentic Supply Chain Vulnerabilities | MCP servers, plugins, skills, prompts or models loaded by URL or name without pinning; tool descriptions trusted as instructions | Versions pinned and reviewed; new servers or tools need approval; tool descriptions treated as untrusted | LLM03 · [`license-check.md`](license-check.md) · `security-scan.md` |
| ASI05 Unexpected Code Execution (RCE) | `eval`/`exec`, a shell, or a code interpreter fed by model output; generated code run on the host | Generated code runs only in a sandbox with no secrets, no network by default, CPU and time limits | LLM05 |
| ASI06 Memory & Context Poisoning | Long-term memory, RAG stores or "lessons" written from untrusted content and later loaded as instructions; no record of where a memory came from | Every memory write records source, time and run; untrusted-source memories are quarantined or need approval before they can steer behaviour; memory is read as data | LLM04 · LLM08 |
| ASI07 Insecure Inter-Agent Communication | Agents pass free text to each other with no sender identity; a sub-agent's result is executed as an instruction by the lead; plain HTTP between agents | Messages are authenticated and typed (schema); results from other agents are data; the lead re-checks actions with effect | — |
| ASI08 Cascading Failures | One agent's error or bad output fans out to many tools or agents; retries with no ceiling; no circuit breaker | Per-run limits on steps, tool calls, spend and fan-out; a failure stops the chain and is reported, not retried forever | LLM10 · `errors-and-logs` |
| ASI09 Human-Agent Trust Exploitation | The agent's message to a human can ask for approval of something other than what will run; approvals by "the owner said yes" text in content | The approval screen shows the exact action and arguments from code, not the model's summary; approval comes only from the real user channel | LLM09 |
| ASI10 Rogue Agents | An agent can create agents, change its own config, prompts or permissions, or keep running after the task; no kill switch; no logs of what it did | Agents cannot widen their own rights; every action is logged with run ID; a stop switch works and is tested | LLM06 |

## 2 · LLM Top 10 2025 — what to check in code

| ID · name | Look for in code | Passed when |
|---|---|---|
| LLM01 Prompt Injection | Same as ASI01, including indirect injection through retrieved documents | As ASI01 |
| LLM02 Sensitive Information Disclosure | Secrets, other users' data or personal data in prompts, logs or responses; one shared context across tenants | Context built per user and tenant; logs masked (`errors-and-logs`); personal data minimised (`pdpa-compliance`) |
| LLM03 Supply Chain | Unpinned models, datasets, adapters, SDKs | Pinned and scanned like any dependency |
| LLM04 Data and Model Poisoning | Fine-tune or RAG data from unreviewed sources | Source recorded and reviewed before training or indexing |
| LLM05 Improper Output Handling | Model output used as HTML, SQL, a shell command, a file path or a URL without encoding or validation | Output treated as untrusted input: encoded, parameterised, validated |
| LLM06 Excessive Agency | More tools, more permission or more autonomy than the task needs | Least tools, least privilege, human approval for effects |
| LLM07 System Prompt Leakage | Secrets, keys or access rules kept in the system prompt | Nothing in the system prompt that would hurt if published; rules enforced in code |
| LLM08 Vector and Embedding Weaknesses | One vector index for all tenants; no access filter at query time | Index or filter per tenant and permission, applied in the query |
| LLM09 Misinformation | Answers shown as fact with no source in a domain where errors cost money or health | Sources shown; low-confidence answers say so; human review where it matters |
| LLM10 Unbounded Consumption | No limit on tokens, calls, or cost per user or per run | Per-user and per-run budgets, rate limits and timeouts, with an alert |

## 3 · How to use it at the gate
1. Mark which rows apply: no memory → ASI06 is "not applicable" with a reason; no inter-agent traffic → ASI07 likewise.
2. For each applicable row, point to the file and line that passes it, or record a finding in the gate report table from `SKILL.md` step 6.
3. A row with no evidence is `ยังไม่ยืนยัน`, never `ผ่าน`.
4. When a contract names OWASP for an AI product, attach this table filled in as `qa/security/<year-month-day>-owasp-agentic.md`.
