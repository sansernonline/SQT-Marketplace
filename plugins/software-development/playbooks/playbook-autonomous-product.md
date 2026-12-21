# playbook · autonomous-product — build a software product end to end without stopping to ask

Use when: "build product X end to end without asking" · turning a product idea or brief into a tested, profiled, security-audited release candidate autonomously using research + 3-agent vote and free local test infrastructure
Result: `docs/BUILD-PLAN.md`, working codebase with unit/integration/Playwright E2E tests running on free local Docker/Ollama/mocks, performance and OWASP security reports, fresh reviewer sign-off, and `รออนุมัติ` production deploy pack
Main principles: [`dev-principles`](../principles/dev-principles/SKILL.md) · [`architecture-api.md`](../principles/dev-principles/references/architecture-api.md) · [`testing.md`](../principles/dev-principles/references/testing.md) · [`security.md`](../principles/dev-principles/references/security.md)
Main skills: `autonomous-product-build` · `project-bootstrap` · `spec-to-code-loop` · `code-craft` · `ui-craft` · `test-automation` · `performance-profiling` · `security-gate` · `security-audit` · `infra-and-deploy`

## ขั้นตอน (Steps — copy into the todo exactly)

1. Open `autonomous-product-build`, `architecture-api.md`, `testing.md` and `security.md`. Expand the product brief into a one-page spec (`F-01` …) and `docs/BUILD-PLAN.md`, settling every ambiguous product, UX, schema or stack choice through Tier-1 research + 3-agent vote with Devil's Advocate (`superuser` `references/voting.md`) and logging each decision as `D<n>` without asking the owner; mark only private owner facts (domain, billing key, legal name) as `(รอยืนยัน · ผู้ใช้: <what>)` · ใคร: `product-manager` ตัวใหม่ (architecture & stack vote: `solution-architect` ตัวใหม่)
2. Bootstrap the repository (`project-bootstrap`), data schema (`database-design`), UI tokens/wireframe (`design-system` · `ui-craft`) and free local test environment (Docker Compose, local Ollama container if LLM is needed, local API mocks — zero paid accounts per `testing.md` principle 9), verifying one-command startup · ใคร: `developer` ตัวใหม่ (UI layout: `ux-designer` ตัวใหม่)
3. Implement core and secondary features iteratively via `spec-to-code-loop` (red failing test → minimal passing implementation → clean refactor, 1 verified commit per passing piece on the work branch), building the automated `verify` E2E harness (`test-automation` / Playwright) before feature 2 · ใคร: `developer` ตัวใหม่ per independent slice (sent in parallel when slices do not collide)
4. Run automated end-to-end Playwright/API verification against the live local stack (using `.env.qa` ignored by git, never touching real user accounts), capture screenshots to inspect visually, profile hot paths/queries (`performance-profiling`), and fix every defect found · ใคร: `qa-tester` ตัวใหม่ (fixes: `developer` ตัวใหม่)
5. Check (ตรวจ) security (`security-gate` + OWASP A01–A10 + license/SBOM scan) and run a fresh full-diff review panel (`handoff/adversarial-review-panel`) judging against `architecture-api.md`, `testing.md` and `security.md` · ใคร: `security-engineer` ตัวใหม่ และ `reviewer` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์)
6. Fix every confirmed high/medium finding from step 5 (failing test first) · ใคร: `developer` ตัวใหม่
7. Check (ตรวจ) again every earlier finding and changed file until zero `สูง` (high) or `กลาง` (medium) findings remain, confirming all tests and `verify` pass cleanly after the final edit · ใคร: `reviewer` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์)
8. Prepare the release candidate handover (`README.md`, `docs/BUILD-PLAN.md` status + `ตัดสินใจเอง` `D<n>` log, `infra-and-deploy` runbook) and place production deployment, DNS/billing keys and merge to main under `รออนุมัติ` · ใคร: หัวหน้าทีม

## Done when

One-command local setup runs cleanly · unit, integration and Playwright E2E tests pass on free local Docker/mocks with zero paid keys · security-gate and performance checks pass · fresh `reviewer` signs off with zero high/medium issues · every decision is logged as `D<n>` and production release sits under `รออนุมัติ`
