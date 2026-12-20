---
name: product-planning
description: Use to name a product or app, plan a roadmap or sprint, or copy an app
argument-hint: '<time horizon, e.g. "Q1-Q4 2026", or sprint number or goal>'
---

# product-planning — plan what to build next, sprint by sprint, and learn from each one

> **One rule:** every plan states the outcome it serves and the number it must move. Items without that link wait in the backlog.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Build a roadmap", "quarterly plan", "RICE scores", "success metrics for next half-year" | [`references/product-roadmap.md`](references/product-roadmap.md) (templates: [`references/product-doc-templates.md`](references/product-doc-templates.md)) |
| "Plan sprint 12", "backlog refinement", "what fits in this sprint" | [`references/sprint-plan.md`](references/sprint-plan.md) |
| "How long and how much?", "write a quote", "fixed price or by the hour?" | [`references/estimate-and-quote.md`](references/estimate-and-quote.md) |
| "Write a project proposal", "client pipeline", "which deals do we chase this week?" | [`references/client-pipeline.md`](references/client-pipeline.md) |
| "Run the retro", "what went well, what did not, action items" | [`references/retrospective.md`](references/retrospective.md) |

Scoring files: `templates/rice.json` for RICE and `templates/knapsack.json` for fitting work into a capacity. Sources are in [`references/sources.md`](references/sources.md).

## Steps every part shares

1. Look for the team's existing format first (roadmap, backlog file, last retro). Use it before writing a new one.
2. Do not ask. Decide the choices that change the plan by research + vote (list under ตัดสินใจเอง); write missing facts as `(รอยืนยัน · ผู้ใช้: <what to give>)` and go on.
3. Score items by putting them in a JSON file and running `decision-desk/decision-scoring` (`priority` for RICE, `knapsack` for capacity). Do not do the arithmetic by hand.
4. Save the output to its own file, such as `docs/sprints/sprint-NN.md`. Never overwrite an earlier sprint.

## Check before done

- Each roadmap outcome names a counter-metric that must not get worse, such as refund rate while pushing conversion.
- Confidence is a fraction from 0 to 1, never a percentage.
- A retrospective changes only the retro document and the action items. It does not edit any skill, agent or playbook. Lessons go into the agent team's skills only on a separate order to collect lessons.
- The sprint plan lists only stories with status Ready from the backlog index.
- A roadmap or quarter plan has a section "สิ่งที่ไม่ทำในรอบนี้" naming each item left out and why in one line, because the trade-off is what the reader needs to agree to.

## Parts
| When | Open |
|---|---|
| Naming a product, shop, app or brand | [parts/product-naming/guide.md](parts/product-naming/guide.md) |
| Someone wants an app like another app | [parts/reference-app-research/guide.md](parts/reference-app-research/guide.md) |
