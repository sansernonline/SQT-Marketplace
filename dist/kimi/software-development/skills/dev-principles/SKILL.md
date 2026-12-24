---
name: dev-principles
description: Use when judging if code, tests or shipping practices are good enough
---

# dev-principles — what good looks like for software-development work

> **One rule:** open the principle file of the kind of work before you start, and judge the finished work against it. A principle says what good is and why; how-to lives in the skills, order and roles in the playbooks. The 3-layer idea and the principles for every job are in `superuser:work-principles`.

Asked "is this good enough?" → Read the principle file in the table before answering. This page holds no principles, so an answer from it alone is a guess.

## Kind of work → principle → skills → playbook

| Kind of work | Principle file | Main skills (full list in each file) | Main playbooks |
|---|---|---|---|
| Code | [`references/code.md`](references/code.md) · the 5 criteria every diff passes: [`references/code-criteria.md`](references/code-criteria.md) | `code-craft` · `stack-*` · `errors-and-logs` · `project-bootstrap` | `feature` · `bug-fix` · `refactor` · `housekeeping` |
| Architecture · API · database | [`references/architecture-api.md`](references/architecture-api.md) | `architecture` · `api-design` · `database-design` | `new-project` · `feature` |
| Desktop apps · client contracts and licences | [`references/desktop-and-law.md`](references/desktop-and-law.md) | `cicd-and-release` · `stack-dotnet` · `software-law` | `windows-release` · `new-project` · `ship` |
| Testing · quality evidence | [`references/testing.md`](references/testing.md) | `test-automation` · `qa-docs` | `feature` · `bug-fix` · `review` |
| Security | [`references/security.md`](references/security.md) | `security-gate` · `security-audit` · `security-operations` | `review` · `ship` |
| Operations · release · incidents · performance | [`references/operations.md`](references/operations.md) | `cicd-and-release` · `incidents-and-monitoring` · `performance-profiling` | `ship` · `incident` · `investigation` · `performance` |
| Requirements · project documents | [`references/requirements-docs.md`](references/requirements-docs.md) | `requirements-writing` · `architecture` · `project-docs` | `project-docs` · `new-project` |
| Application screens (web · mobile · Windows) | [`references/ui.md`](references/ui.md) | `ui-craft` · `web-audit` | `feature` · `visual-parity` |
| Data · AI/LLM · voice agents · MCP | [`references/data-ai.md`](references/data-ai.md) | `data-analysis` · `data-import-export` · `ai-engineering` | `ai-feature` · `feature` · `prototype` |
| Mobile apps · games | [`references/mobile-game.md`](references/mobile-game.md) | `mobile-engineering` · `ui-craft` part `mobile-app-design` · `game-development` | `feature` · `ship` · `performance` |
| Regulated or money domains (payments · health · insurance · IoT · smart contracts · SaaS · checkout · legal docs) | [`references/domain-systems.md`](references/domain-systems.md) | `domain-systems` | `feature` · `review` · `ship` |
| Designed documents · slides · diagrams · one-off logo or poster | [`references/documents-diagrams.md`](references/documents-diagrams.md) | `document-design` · `slide-deck` · `diagrams` · `graphic-design:design-by-type` | `project-docs` |
| Product and project planning (roadmap · sprint · retrospective · naming · reference apps) | [`references/product-project.md`](references/product-project.md) | `product-planning` · `product-planning` part `product-naming` · `product-planning` part `reference-app-research` · `requirements-writing` | `new-project` · `prototype` · `project-docs` |
| Systems without docs or source (legacy spec recovery · authorized reverse engineering · framework upgrades) | [`references/legacy-reverse.md`](references/legacy-reverse.md) | `legacy-spec-recovery` · `reverse-engineering` · `code-craft` | `investigation` · `refactor` · `project-docs` |
| End-to-end autonomous product build (zero-ask build from idea to verified release candidate) | [`references/testing.md`](references/testing.md) · [`references/architecture-api.md`](references/architecture-api.md) · [`references/security.md`](references/security.md) | `autonomous-product-build` · `spec-to-code-loop` · `performance-profiling` · `security-gate` | `autonomous-product` · `new-project` |

Writing or changing a skill, agent or playbook: the principles are in `superuser:work-principles` → `references/skill-authoring.md`; how-to in `superuser:skill-authoring`; playbook `skill-authoring`.

Every job also follows `superuser:work-principles` (prove it works · small steps · simple · root cause · human writing · sources).

## Adding a kind of work

Follow `superuser:work-principles` section "Adding a principle" (format and source rule), then add 1 row to the table above.

## Check before done

See `superuser:work-principles` section "Check before done".
