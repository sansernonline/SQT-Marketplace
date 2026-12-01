---
name: api-design
description: Use when designing an API spec or checking API consistency
argument-hint: <feature or API to design, e.g., "user management API">
disable-model-invocation: true
---

# api-design — design an API spec and keep every endpoint consistent

> **One rule:** decide each API rule once and apply it to every endpoint, and the spec is the contract that consumers test against.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Design the API for this feature", new endpoints with schemas and examples | This file: the command steps below |
| Naming URLs, versioning, pagination, filtering, data formats, errors, repeat calls, rate limits, retiring an endpoint | [`references/api-conventions.md`](references/api-conventions.md) (sections 2 to 12) |
| "Is this API consistent?", "check before releasing a new endpoint" | [`references/api-conventions.md`](references/api-conventions.md) section 11 |
| OpenAPI as the contract, CI checks that the real code matches it | [`references/contract-testing.md`](references/contract-testing.md) |
| The conventions document every project needs (`docs/API-CONVENTIONS.md`) | [`assets/API-CONVENTIONS.md`](assets/API-CONVENTIONS.md) |

> **Shortcut into SuperUser:** open the `superuser` skill with the `feature` playbook (or `project-docs` if the work is documents only) and copy the playbook's steps into the todo first. The steps below describe the work format and output of this command. Use them together with the playbook, not instead of it.

Use the `system-analyst` agent to design API specifications for: **$ARGUMENTS**

The system analyst should:

0. **Load the rulebooks first** — [`references/api-conventions.md`](references/api-conventions.md) (URLs, versioning, pagination, dates, ids, idempotency) and `web-service-essentials` (RFC 9457 error shape, request ids, operational endpoints). The spec follows them; do not invent new rules per document.

1. **Initial Discovery** — gather (unknown → `(รอยืนยัน)`, keep going):
   - User stories / use cases this API supports
   - Consumers (web app, mobile, third-party)
   - Existing API conventions in the codebase
   - Rate limit / SLA requirements
   - Authentication mechanism in use

2. **Design RESTful resources** (or GraphQL types):
   - Identify the nouns (resources)
   - Map verbs to HTTP methods
   - Consider resource hierarchy
   - Plan for pagination, filtering, sorting

3. **For each endpoint, specify:**
   - HTTP method + path
   - Auth requirements
   - Request headers
   - Request body schema with examples
   - Response 2xx schema with examples
   - All error responses (4xx, 5xx)
   - Rate limits
   - Idempotency notes

4. **Check every endpoint against the rulebooks from step 0** (URLs, status codes, pagination per `api-conventions.md` · errors per `web-service-essentials` `references/error-format.md` section 2). Do not restate the rules in the spec

5. **Plan cross-cutting concerns:**
   - Authentication (Bearer? API key? OAuth?)
   - Rate limiting tiers
   - Versioning per `api-conventions.md` section 3
   - CORS (if browser clients)
   - Idempotency keys for mutations
   - Request ID tracing

6. **Generate examples:**
   - cURL command per endpoint
   - Sample request/response JSON
   - Common error scenarios

7. **Produce polished API spec document** using `design-gate/polished-document-style` skill:
   - Cover block with version
   - Authentication section
   - Endpoint-by-endpoint reference (use template from system-analyst)
   - Common errors section
   - Versioning policy
   - Rate limiting table

8. **Change protocol** (the spec is the contract consumers test against):
   - Spec first, code second — every later change edits the OpenAPI/proto file before any handler, and the diff of that file is what reviewers read
   - Additive changes only in place (new optional field · new endpoint · new enum value the client ignores); rename, remove, type change or new required field → new version or deprecation per `api-conventions.md` section 10
   - Each spec change names its consumers and how they were told (changelog line · deprecation header date)

9. **Hand-off suggestions:**
   - Implementation → `developer`
   - Security review → `security-engineer`
   - Documentation for external devs → `technical-writer`
   - Performance testing → `qa-tester`

