---
name: autonomous-product-build
description: Use to build and ship a full software product end-to-end with no asks
---

# autonomous-product-build — take a product idea to a tested, shippable build without stopping to ask

> **One rule:** settle every product, UX, architecture, and spec ambiguity by credible Tier-1 research + 3-agent vote (`superuser` `references/voting.md`), verify every requirement with free automated tests in Docker/local mocks, and deliver a complete working build without mid-task questions.

## Use when
- The user wants a complete software product, SaaS, API, CLI, or web/mobile app built end-to-end from a brief or idea with minimal/no back-and-forth.
- Running a multi-stage unattended build loop (`superuser` `unattended-run`) across planning, design, coding, QA, and release packaging.

Not for: fixing a single bug → `fix-at-source` · implementing from an already-finalized SRS/FSD + mockups → `spec-to-code-loop` · architecture decision only → `architecture`.

## Steps

1. **Stage 0 — Bootstrap & Free Test Environment (`project-bootstrap` + `workspace-rules`).**
   - Create an isolated branch/worktree, initialize repo structure, linter, formatter, test runner, and `CONTEXT.md`.
   - Stand up any needed database, queue, mail catcher, or mock API in local Docker (`infra-and-deploy` + `superuser` `autonomy.md` "Tests are free and need no people" — use Ollama in Docker or local mocks for LLM/external APIs, never paid keys during testing).
2. **Stage 1 — Product Scope & Testable Requirements (`product-planning` → `requirements-writing`).**
   - Define MVP scope, explicit non-goals, and numbered testable requirements (`FR-001`, `NFR-001`) with acceptance criteria.
   - **Zero-ask resolution:** any missing product decision (pricing tiers, auth flow, data retention, tech stack, UI layout) is resolved via Tier-1 research + 3-agent vote + Devil's Advocate (`superuser` `references/voting.md`) and logged as `D<n>` under **ตัดสินใจเอง**; only truly unknown owner-private facts (domain name, production API key) stay `(รอยืนยัน · ผู้ใช้: ...)` with a working local stand-in.
3. **Stage 2 — Architecture, Schema & Clickable HTML Mockup (`architecture` + `database-design` + `ui-craft` + `design-system`).**
   - Pick the simplest reversible architecture (modular monolith before microservices), design normalized schema + migrations, and deliver `docs/DESIGN.md` plus clickable `mockup/<Project>-mockup.html` screens that pass `design-gate/no-ai-look` (used as the baseline for Stage 4 parity checks).
4. **Stage 3 — Test-First Implementation Loop (`spec-to-code-loop` + `stack-*` + `web-service-essentials` + `security-gate`).**
   - Implement requirement by requirement (red test → minimal green code → refactor), including `/health/live`, `/health/ready`, RFC 9457 error shapes, timeouts, input validation, and structured logging (`errors-and-logs`).
   - Use `context-budget` `references/phase-reset.md` between stages so long builds avoid context rot.
5. **Stage 4 — Automated QA, 3-Layer UI Parity, Profiling & Security Audit (`test-automation` + `spec-to-code-loop` + `performance-profiling` + `security-audit`).**
   - Run unit, integration, and browser E2E tests (Playwright against local Docker stack with `.env.qa` gitignored); for every UI screen, run `spec-to-code-loop/scripts/mockup_diff.py` against `mockup/<Project>-mockup.html` (Layer 1 DOM computed-style & bounding-box diff + Layer 2 deterministic per-zone pixel diff + Layer 3 fresh visual check on the 3-panel image and `.report.md`); profile slow queries/endpoints; run static security checks and fix root causes until green.
6. **Stage 5 — Release Package & Fresh Reviewer Gate (`cicd-and-release` + `project-docs` + `reviewer`).**
   - Generate `README.md` (1-command setup that runs cleanly), `CHANGELOG.md`, and CI/container build config.
   - Run a fresh `reviewer` on the final diff + test evidence. Deliver the working repo/build; list only live production deploys, paid cloud spend, or external publishing under **รออนุมัติ**.

## Check before done
- Every product/tech fork was settled by research + vote and logged under **ตัดสินใจเอง** (`D<n>`), with zero mid-task questions.
- Every numbered requirement has passing automated tests executed against real local/Docker dependencies (zero paid test accounts), and every UI screen passed the 3-layer mockup parity check (`mockup_diff.py` + fresh visual check).
- Fresh `reviewer` checked the diff and verified build, tests, and security basics.
- Only production deploys, paid resources, or owner credentials appear under **รออนุมัติ** / **ต้องให้คุณทำ**.
