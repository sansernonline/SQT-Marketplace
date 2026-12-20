# skill: product-planning

Use to name a product or app, plan a roadmap or sprint, or copy an app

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


## reference: client-pipeline.md

# Client pipeline — project proposal, pipeline and follow-up for consulting work

Use when: a lead asks for a system and we need a project proposal (ใบเสนอโครงการ) · "where do our deals stand?" · "who do we need to chase this week?" · a won deal must turn into a project.

The price itself (breakdown, three-point estimate, buffer, fixed price or T&M, the quote document, change requests) is in [`estimate-and-quote.md`](estimate-and-quote.md). The contract, NDA, code ownership and DPA are in `software-law`. This file is the path between: from first contact to a signed contract and a project kick-off.

## 1 · Stages

Keep one file per deal and one index. Each deal is in exactly one stage.

| Stage | Enter when | Leave when (exit check) | Output |
|---|---|---|---|
| 1 Lead | Someone asks, or we reach out | We know the problem, who decides and the rough budget or timing | Lead note |
| 2 Discovery | A call or meeting is booked | Problem, goal, users, current system, constraints and decision date written and confirmed by the client | Discovery note · NDA first if they will show internal data (`software-law` → `nda.md`) |
| 3 Proposal | Discovery confirmed | Proposal and quote sent | Proposal (section 2) + quote (`estimate-and-quote.md` §5) |
| 4 Negotiation | Client replied with questions or changes | Scope, price and terms agreed in writing | Revised quote · contract draft (`software-law` → `dev-contract-sla.md`) |
| 5 Won | Contract signed and first payment terms set | Kick-off held | Project folder, backlog, first sprint (`sprint-plan.md`) |
| × Lost / On hold | Client said no, or no reply after the follow-up rule | — | One line why, for the review in section 4 |

## 2 · Project proposal (ใบเสนอโครงการ) outline

A proposal explains why and what; the quote states the price and terms. Send both, the quote as an annex.

1. The client's problem in their words, and the outcome they want (a number if they gave one).
2. What we propose: the solution in plain language, with one simple diagram if it helps (`diagrams`).
3. Scope: in and out, phased if large (phase 1 small enough to decide fast).
4. How we work: milestones, demos, who the client needs to provide and when.
5. Team and relevant past work.
6. Timeline summary and price summary, pointing to the quote.
7. Risks and assumptions, each with what happens if it turns out wrong.
8. Next step and the date the offer is valid until.

Write it with `human-writing`; lay it out with `document-design` when it goes out as Word or PDF.

## 3 · Tracking and follow-up

Deal index columns: `| ดีล | ลูกค้า | ขั้น | มูลค่าประมาณ | โอกาส (0–1) | ติดต่อล่าสุด | ทำต่อ | วันที่นัด |` (deal · client · stage · estimated value · chance as a fraction · last contact · next action · due date).

- Every open deal has a next action and a date. A deal without one is stale; list stale deals at the top of the weekly review.
- Follow-up rhythm after a proposal is sent `(ตัวอย่าง · a starting habit, not a measured value)`: day 3 check it arrived · day 7 offer a call · day 14 ask whether to close or hold · then move to On hold.
- Weighted pipeline = sum of value × chance, by expected close month. Use it for capacity planning only; chance is a guess, so show it as a range when presenting.
- Client contacts are personal data: keep only what the deal needs, in one place, and delete lost leads' details after a set period (`pdpa-compliance`).

## 4 · Monthly review
- Win rate by stage reached and by source of the lead.
- Lost reasons grouped (price · timing · scope · went with someone else · no reply).
- One change to try next month, written as an action item.

## Sources

No official standard governs a sales pipeline; the stages and rhythm above are common consulting practice written for this plugin (`(รอยืนยัน)` as numbers to adjust per team). Rules with legal effect are linked to `software-law` and `pdpa-compliance`, which carry their own sources and check dates.


## reference: estimate-and-quote.md

# Estimate and Quote

Use when someone asks "how long and how much will this take?", "write me a quote", or "fixed price or by the hour?". Turns a scope into a range, a buffer, a price, and change-request terms.

## 1. Break the work down

1. List the deliverables the customer will see, then split each into tasks of about 1 to 3 days. If a task is bigger, split again. If it is unknown, make a short spike (timeboxed research) and estimate that.
2. Include the work people forget: testing, bug fixing, deploy, data migration, meetings and review, documentation, handover.
3. Write assumptions next to the list: what the customer supplies (content, accounts, designs), which integrations exist, how many review rounds, which devices and browsers. An estimate is only valid under its assumptions.
4. List what is out of scope in plain words.

## 2. Estimate each task as a range (3 points)

Give three numbers per task: **a** optimistic, **m** most likely, **b** pessimistic.

- Expected = (a + 4m + b) / 6. Spread (standard deviation) = (b − a) / 6. For a sum of independent tasks, add the expected values, then take the square root of the sum of squared spreads. About a 90% interval is expected ± 1.645 × spread. Source: Wikipedia, Three-point estimation. Only 1 source was opened (รอยืนยัน · agent: open PMBOK or a university text for the PERT weights).
- Worked example (ตัวอย่าง): a = 2, m = 4, b = 12 days gives expected (2 + 4×4 + 12) / 6 = 5.0 days and spread (12 − 2) / 6 = 1.7 days. The long tail is why 5.0 is higher than the most likely 4.
- Show the customer a range ("6 to 9 weeks"), not one number. A single figure sounds like a promise.
- Ask the developers, not only the manager. Estimate effort first, then convert to calendar time with real availability (days per week, holidays, other work).

## 3. Add risk buffer

- Give each risk a line: what could go wrong, how likely, how many days it costs. Add the likely cost as a named buffer line, not hidden inside task numbers.
- Raise the buffer when requirements are vague, a third-party API or new tool is involved, the customer answers slowly, or the team has not done this kind of job before. The size is a judgement; agree it with the owner. No standard percentage is claimed here (รอยืนยัน · agent: GAO Cost Estimating and Assessment Guide or a PMI source on contingency; the GAO PDF did not download this round).
- Keep a record of past estimates against actuals, and use the ratio to calibrate the next one.

## 4. Pick the contract type

| | Fixed price | Time and material (T&M) |
|---|---|---|
| Customer pays | An agreed price for an agreed scope | Hours worked × rate, plus approved expenses |
| Cost risk sits with | The builder | The customer |
| Fits when | Scope is clear and stable | Scope is unclear, or will change as you learn |
| Needs | Detailed spec, acceptance criteria, change-request rules | A cap or budget alert, regular time reports |

Source for the logic: the US Federal Acquisition Regulation (FAR). Fixed price fits when requirements are reasonably definite and a fair price can be set up front (FAR 16.202-2). It puts maximum risk and full responsibility for costs on the contractor (FAR 16.202-1). T&M is for when it is not possible at the start to estimate accurately the extent or duration of the work, and it carries a ceiling price that the contractor exceeds at its own risk (FAR 16.601). FAR governs US government buying; use it for the logic, not as Thai law. For Thai contract and tax wording, ask a lawyer or accountant (รอยืนยัน · agent: check with the owner's counsel).

Middle paths: a fixed price for phase 1 (discovery or a first release), then T&M or a new fixed price for later phases; or T&M with a not-to-exceed cap.

Price = effort (expected + buffer) × rate + third-party costs (hosting, licences, stock assets) + margin. Show the customer the total and the phases.

## 5. Write the quote

A quote has: customer and project name · date and validity period · scope as a deliverable list · assumptions · exclusions · timeline with milestones · price and payment steps tied to milestones · what counts as acceptance and how long the customer has to review · warranty or bug-fix period · change-request rule · who owns the code and when.

Sample wording for a Thai customer (ตัวอย่าง):

> ใบเสนอราคานี้ครอบคลุมเฉพาะงานตามรายการในข้อ 1 และอยู่ภายใต้สมมติฐานในข้อ 2 หากขอบเขตหรือสมมติฐานเปลี่ยน ทีมจะประเมินผลกระทบต่อราคาและเวลาเป็นลายลักษณ์อักษรก่อนเริ่มงานส่วนที่เปลี่ยน
> ราคามีผลถึงวันที่ ... งวดชำระเป็นไปตามตารางในข้อ 5

## 6. Scope and change requests

- Scope is the written deliverable list plus the exclusions. Anything not in it is a change.
- Each change request records: what is asked, who asked, the effect on days, price and date, and who approves. Work on it starts only after written approval (an email or chat message is enough if both sides agreed).
- Small fixes inside a stated allowance (for example, review rounds in the assumptions) are not changes. State the allowance in the quote.
- Under T&M the same rule works as a budget alert: tell the customer when 80% of the budget is used (a suggested habit, not a standard).
- The change-request process is common practice; no official source was opened for it (รอยืนยัน · agent: open PMBOK or Scrum Guide text on change control).

## Sources

- [Wikipedia: Three-point estimation](https://en.wikipedia.org/wiki/Three-point_estimation) · viewed 2026-11-29
- [Wikipedia: PERT](https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique) · viewed 2026-11-29
- [FAR 16.202-1 Firm-fixed-price contracts: description](https://www.acquisition.gov/far/16.202-1) · viewed 2026-11-29
- [FAR 16.202-2 Firm-fixed-price contracts: application](https://www.acquisition.gov/far/16.202-2) · viewed 2026-11-29
- [FAR 16.601 Time-and-materials contracts](https://www.acquisition.gov/far/16.601) · viewed 2026-11-29


## reference: product-doc-templates.md

# Product document templates — vision · roadmap · PRD brief

**Contents:** Product Vision Statement · Polished Roadmap · Product Requirements Document (PRD) Brief

Open this only when you actually need to write this kind of document · put `(รอยืนยัน)` (awaiting confirmation) on anything you do not know

- [Product Vision Statement](#product-vision-statement)
- [Polished Roadmap](#polished-roadmap)
- [Product Requirements Document (PRD) Brief](#product-requirements-document-prd-brief)

## Standard Outputs

### Product Vision Statement

```markdown
# Product Vision: <Product Name>

## Vision (5-year)
> One sentence describing what the product will become.

## Mission (1-year)
> One sentence describing what we'll achieve this year.

## Target User
- Primary persona: ...
- Their key job-to-be-done: ...

## Differentiation
- We are NOT: ...
- We ARE: ...
- Why we win: ...
```

### Polished Roadmap

```markdown
# Product Roadmap: <Product> — Q1-Q4 <YYYY>

| | |
|--|--|
| **Document Type** | Product Roadmap |
| **Version** | 1.0 |
| **Status** | Draft |
| **Product Owner** | @pm-name |
| **Time Horizon** | 12 months |

---

## Strategic Themes

| Theme | Why It Matters | Success Metric |
|-------|---------------|----------------|
| Activation Lift | Conversion is 30% below industry | +15% activation rate |
| Monetization | Unlock paid tier | $XXk Monthly Recurring Revenue (MRR) by Q4 |
| International | Expand to APAC | 3 new locales |

## Quarterly Plan

> รูปไทม์ไลน์ (Gantt) วาดตามแบบประจำบ้านของ skill `diagrams` — เอกสารโปรเจกต์ไม่ใช้ Mermaid ค่าเริ่มต้น · ข้อมูลที่ใช้วาด:

| Theme | งาน | เริ่ม | ยาว / ต่อจาก |
|-------|-----|-------|--------------|
| Activation | Onboarding redesign | `<YYYY>`-01-01 | 60 วัน |
| Activation | Free trial extension | ต่อจาก Onboarding redesign | 30 วัน |
| Monetization | Pricing experiments | `<YYYY>`-02-01 | 45 วัน |
| Monetization | Paid tier launch | ต่อจาก Pricing experiments | 30 วัน |
| International | Asia-Pacific (APAC) research | `<YYYY>`-03-01 | 30 วัน |
| International | JP/KR/TH localization | ต่อจาก APAC research | 90 วัน |

## Feature Prioritization (RICE)

| Feature | Reach (users / quarter) | Impact (0.25–3) | Confidence | Effort (person-months) | RICE Score | Priority |
|---------|:-----:|:------:|:----------:|:------:|:----------:|:--------:|
| Onboarding redesign | 10,000 | 2 | 80% | 2 | 8,000 | P0 |
| Paid tier | 5,000 | 3 | 90% | 3 | 4,500 | P1 |
| Mobile app | 8,000 | 1 | 60% | 4 | 1,200 | P2 |

> **RICE = (Reach × Impact × Confidence) / Effort** — ตัวเลขข้างบนเป็นตัวอย่างสมมติ · Impact ใช้สเกล 0.25 / 0.5 / 1 / 2 / 3 · Effort เป็นคน-เดือน (ตรงกับ `SKILL.md` ข้อ 4)

## Out of Scope (This Year)

- Enterprise Single Sign-On (SSO) (revisit Q1 next year)
- AI chatbot (waiting for market signal)

## Key Metrics Dashboard

| Metric | Current | Q1 Target | Q4 Target |
|--------|--------:|----------:|----------:|
| Activation rate | 18% | 25% | 35% |
| MRR | $50k | $80k | $200k |
| Net Promoter Score (NPS) | 32 | 40 | 50 |

## Strategic Risks

| Risk | Likelihood | Impact | Mitigation |
|------|:----------:|:------:|------------|
| Competitor launches similar feature | Medium | High | Speed to market |
| Key engineering hire delayed | Low | Medium | External contractors |

## Sign-off

| Role | Name | Status | Date |
|------|------|:------:|------|
| CEO | @ceo | Pending | — |
| Head of Eng | @eng | Pending | — |
| Head of Sales | @sales | Pending | — |
```

### Product Requirements Document (PRD) Brief

```markdown
# PRD: <Feature Name>

| | |
|--|--|
| **Author** | @pm-name |
| **Status** | Draft |
| **Target Release** | Q2 <YYYY> |

## Problem Statement

> What user problem are we solving? Why now?

## Target User

Primary persona + their context.

## Solution Overview

High-level approach — NOT detailed spec.

## Success Metrics

| Metric | Baseline | Target | How Measured |
|--------|---------:|-------:|--------------|
| ... | ... | ... | ... |

## Hypothesis

> If we build <X>, then <metric Y> will improve by <Z>%, because <reasoning>.

## Out of Scope

What we explicitly are NOT doing in v1.

## Risks & Open Questions

| ID | Item | Owner |
|----|------|------|
| Q1 | ... | @pm |

## References

- User research: [link]
- Competitive analysis: [link]
```


## reference: product-roadmap.md

<!-- merged from skill `product-roadmap` on 2026-11-27 · description was: Build a product roadmap with the product-manager agent — quarterly plan, RICE, success metrics. -->
Use the `product-manager` agent to build a product roadmap for: **the user's request**

The product manager should:

1. **Initial Discovery** — gather (unknown → `(รอยืนยัน)`, keep going):
   - Business strategy / company Objectives and Key Results (OKRs)
   - Target users + key personas
   - Current product state (what exists)
   - Resources (team size, budget)
   - Strategic themes (what matters most)
   - Past learnings (what's been tried)

2. **Define strategic themes** (3-5 max):
   - Each theme = a focus area for the period
   - Each theme has a measurable success criterion, written as an outcome: **จาก X เป็น Y ภายใน Z สำหรับใคร** (e.g. "checkout completion from 62% to 75% by end of Q3 for mobile buyers") — a feature list is not an outcome
   - Each outcome names one counter-metric that must not get worse while chasing it (e.g. refund rate while pushing conversion)
   - Themes should align with company strategy

3. **Generate candidate features:**
   - From user research / feedback
   - From competitive analysis
   - From data / analytics insights
   - From team brainstorming

4. **Prioritize using RICE (Reach, Impact, Confidence, Effort):**
   - **R**each — how many users affected per period
   - **I**mpact — magnitude (0.25 = minimal, 3 = massive)
   - **C**onfidence — how sure are we, as a fraction 0–1 (0.5 / 0.8 / 1), never a percentage
   - **E**ffort — person-days (or hours), same unit for every item
   - Score = (R × I × C) / E — do not compute by hand: put the items in a JSON file and run `decision-desk/decision-scoring` command `priority` (`node decide.mjs priority <file.json>`; example [`templates/rice.json`](../templates/rice.json), verified run: PromptPay 853.33 ranks first). Paste the script's table, not your own arithmetic

5. **Allocate to quarters:**
   - Consider dependencies
   - Balance theme coverage
   - Leave buffer (~20%) for unknowns

6. **Define out-of-scope explicitly:**
   - What we're NOT doing this period and why
   - When we'll revisit

7. **Set measurable goals per quarter:**
   - North star metric
   - Supporting Key Performance Indicators (KPIs) (AARRR framework — Acquisition, Activation, Retention, Referral, Revenue)
   - Leading indicators

8. **Produce polished roadmap document** using `design-gate/polished-document-style` skill:
   - Cover with version/status
   - Strategic themes table
   - Gantt timeline (a figure in the house style of the skill `diagrams` — no Mermaid in project documents)
   - RICE prioritization table
   - KPI dashboard
   - Strategic risk register
   - Sign-off section

9. **Hand-off suggestions:**
   - Detail requirements → `business-analyst`
   - Technical feasibility → `solution-architect`
   - Delivery planning → `project-manager`

**Read more when needed:** [`product-doc-templates.md`](product-doc-templates.md) — product document templates

## References

- [`sources.md`](sources.md) — open to re-check dated figures, prices and rules, and their sources


## reference: retrospective.md

<!-- merged from skill `retrospective` on 2026-11-27 · description was: Run a sprint retrospective covering what went well, what didn't, and action items. -->
> This retro belongs to the **human team**. The result is only the retro document and action items. **Do not edit any skill · agent · playbook.** If the user wants the lessons to go into the agent team's skills, the user must give a separate "รวมบทเรียน" (collect lessons) order (the `learn-from-session` playbook of `superuser`).

Use the `project-manager` agent to facilitate a retrospective for: **the user's request**

The PM should run this structured retro:

## 0 · Look for an existing format first (every time)

Before using the structure or template in this file, check whether the user, the customer or the project already has its own format:

- **Where to look:** the retro format the team used last round (recorded in `docs/retros/` or on the board the user points to) · action items left open from the last round · team size and the main problem of this round
- **Result:** found → use that format (headings, order, field names, running numbers) and say in the answer which file it came from · not found → use the template in this file as a fallback and say that no earlier format was found
- **Every format still needs:** choose the style to fit this round: a normal round can use Start/Stop/Continue · a round with a major event uses a timeline · a quiet team uses write-first-then-speak · always open with the action items left open from the last round

## 1. Set the Stage
Take the following from the conversation and the sprint files (sprint facts and the retro input in step 2); do not ask. Anything missing → write `(รอยืนยัน · ผู้ใช้: <what to give>)` and keep going:
- What was the sprint goal?
- Was it achieved? (yes/partial/no)
- Any major events during sprint?
- What went well — what should we keep doing?
- What didn't go well — what should we stop doing?
- Any ideas to try next sprint, or puzzles we don't understand yet?

## 2. Gather Data (Start/Stop/Continue + Mad/Sad/Glad)

Using the answers from the start question, organize into:

### Went Well (Glad)
What should we **continue** doing?
- ...

### Didn't Go Well (Sad/Mad)
What should we **stop** doing?
- ...

### Ideas to Try
What should we **start** doing?
- ...

### Puzzles
Things we don't yet understand:
- ...

## 3. Generate Insights

For each major theme:
- Why did this happen?
- What's the systemic cause?
- Is this a one-time issue or pattern?

## 4. Decide on Actions

Produce **3-5 concrete action items** (not 20 — focus matters):

| Action | Owner | Due | Success Metric |
|--------|-------|-----|----------------|
| ...    | ...   | ... | ...            |

Rules:
- Each action has ONE owner (not "the team")
- Each action has a due date
- Each action has a way to measure if it worked
- If you can't measure it, it's not a real action

## 5. Close

- Summarize key takeaways (2-3 lines)
- Acknowledge team wins
- Confirm next retro date

## Output Format

```markdown
# Sprint Retrospective: <sprint>

## Contents

- [0 · Look for an existing format first (every time)](#0--look-for-an-existing-format-first-every-time)
- [1. Set the Stage](#1-set-the-stage)
- [2. Gather Data (Start/Stop/Continue + Mad/Sad/Glad)](#2-gather-data-startstopcontinue--madsadglad)
- [3. Generate Insights](#3-generate-insights)
- [4. Decide on Actions](#4-decide-on-actions)
- [5. Close](#5-close)
- [Output Format](#output-format)

**Date:** YYYY-MM-DD
**Facilitator:** ...
**Participants:** ...

## Sprint Goal & Outcome
- Goal: ...
- Achieved: Yes | Partial | No

## What Went Well
- ...

## What Didn't Go Well
- ...

## Ideas to Try
- ...

## Action Items
| Action | Owner | Due | Metric |

## Key Takeaways
- ...

## Carry-over from Last Retro
- Action X: Done | In progress | Not started
```


## reference: sources.md

# Sources · product-roadmap

- Step 2 outcome and counter-metric rule: idea from borghei outcome-roadmap, rewritten.


## reference: sprint-plan.md

<!-- merged from skill `sprint-plan` on 2026-11-27 · description was: Use when the user asks to plan a sprint — backlog refinement, prioritization, capacity (user command). -->
Use the `project-manager` agent to facilitate sprint planning for: **the user's request**

The project manager (PM) should:

1. Read the backlog from the index table in `docs/USER-STORIES.md` (format: `requirements-writing`). Candidates are stories with status Ready. Only if the file does not exist, ask for the backlog — and have `business-analyst` write it into that file first
2. Ask for team capacity (members, days, allocation %)
3. For each story:
   - Verify it has acceptance criteria (AC) (if not, refer to `business-analyst`)
   - Get story point estimate (consult `developer` if needed)
   - Confirm dependencies are clear
4. Propose sprint scope based on capacity: when stories do not all fit, use `decision-desk/decision-scoring` command `knapsack` (`node decide.mjs knapsack <file.json>`; example [`templates/knapsack.json`](../templates/knapsack.json)) — budget = the team's story points, cost = points, value = RICE score, `"must": true` for stories already promised. The script also names the runner-up set; if it is within 10% let the product owner choose
5. Identify risks for this sprint
6. Write the sprint plan to `docs/sprints/sprint-NN.md` (two-digit number, one file per sprint, never overwrite an earlier sprint) with:
   - Sprint goal (one sentence)
   - Committed stories with point totals
   - Daily standup schedule
   - Demo / review date
7. Write back to `docs/USER-STORIES.md`: committed stories get status In sprint and the sprint number in the Sprint column; new estimates go into Points. Stories sent back for missing AC stay Draft


---

# skill: context-budget

Use when a task reads large material or writes long output

# context-budget — decide before you read what enters context

> **One rule:** decide **before** you read, not regret it after. Tokens that enter context cannot be removed, except by `/clear` (drops everything) · `/compact` (shrinks to a summary) · `/rewind` (cuts back to an earlier point). Things you read in (files · PDFs · web pages · search results · command output) are the biggest source, so be most disciplined about them. If a Command-Line Interface (CLI) can do what a Model Context Protocol (MCP) tool does, use the CLI.

## Use when
- About to read something big: a folder of documents · a long PDF · several web pages · search results · a whole code project · command output that may be long.
- Starting work on a folder or project whose structure you do not know.
- Context fills unusually fast, or `/compact` triggers often.
- Setting context rules for the whole team or every project.

Not for: shorter **answers** → `human-writing/answer-shape` · work summary across sessions → `handoff` · where temp files go → `workspace-rules/temp-file-discipline` · a coding loop that must survive context loss → `spec-to-code-loop` (plugin `software-development`).

## Steps

### 2 · Before reading, choose the route
- Know the file, page and line → read only that range (item 3); several items → read them together in one message.
- Need to find where it is → bounded search (item 3).
- Must search across many items whose location you do not know → send a subagent (item 4).
- Must convert, merge or count a lot of data → write to a file and read only the summary (item 5).

If you do not know how big the thing is, check the size first: PDF pages · file count and size in a folder (`ls -l`, `du -h`) · lines (`wc -l`).

### 3 · Read only a range, and search with a boundary
3 numeric rules (use them as they are if the user's `CLAUDE.md` has no "งบ context" section): **read only a range of any file over 300 lines** · **add `--glob` to `grep`/`rg`** · **end with `| head -50`**.

| Thing | How to read it |
|---|---|
| Folder of documents | Names and sizes first, then open only files whose names match the question |
| PDF · long report | Table of contents first, then name the pages or chapters |
| Web page | Ask for only the part you need (a number, a date, one heading) |
| Code | `rg -l` to learn which file, then drill in · `-C2` context is enough |
| Session files · `.jsonl` logs | One line can be megabytes: never `cat` · `wc -l -c <file>` first · find long lines with `awk 'length>100000{print NR": "length}' <file> \| head -20` · read one field at a time with `cut -c1-2000` or `jq` |

Read the whole file when you are about to overwrite it, or it is short, or you must understand all of it to edit correctly and it is under ~300 lines.

### 4 · Send a subagent instead (the biggest saving)
A subagent has its own context: it can read 20 items and send back one paragraph.

| Use a subagent when | Do it yourself when |
|---|---|
| You expect to read over 20k tokens or over 5 files whose location you do not know (default, not measured; estimate from the step's PERT in `superuser/model-scorecard` if present), or must search across many items to answer one question | You know the files and locations, even 4–6 of them: read them together in one message, faster than a new subagent |
| Exploring an unknown folder or project · checking across many files | Editing the file already open · work that needs full detail to continue |

**Always set the format and length of the result**, or the subagent returns a long report and you save nothing. Wrong: "Take a look at these 12 contracts". Right: "Find the expiry date, penalty and renewal terms of each contract. Return a table, 1 line per contract, with file:page. Do not paste contract text. At most 15 lines." Code work: "Return a list of file:line in call order, do not paste code".

### 5 · Write to a file instead of holding it in the conversation
```bash
<command with long output> > <temp folder>/out.log 2>&1; tail -20 <temp folder>/out.log
```
Use it for text pulled from the web or PDFs · big data tables (filter or count with a script, do not read every row) · test results · logs · file conversions. Where to put these files → `workspace-rules/temp-file-discipline`. Note what you find into a file on the first pass so you do not read it again.

If it repeats on every task, let a hook filter long output before it enters context: coding example in `superuser` → `references/code-extensions.md` (the addition in plugin `software-development`).

### 6 · So the next session does not explore again
Work you return to often needs a short map that **loads automatically**: where things are · what must not be read · commands used often. General work: the section "ของอยู่ที่ไหน" in `.claude/superuser/CONTEXT.md`, at most 40 lines. Files with other names (`notes.md`) do not load themselves, so they are wasted. An outdated map is worse than none: no full file list or change history in it. Code work (project and folder `CLAUDE.md`, example maps) → `superuser` → `references/code-extensions.md`.

### 7 · Other settings that help
Turn off MCP servers and plugins you do not use · pick model and effort at the start · `/clear` when the topic changes · project `CLAUDE.md` at most 40 lines (table with reasons: [`references/settings.md`](references/settings.md)) · on Windows (Git Bash · PowerShell) see [`references/windows-shell.md`](references/windows-shell.md).

**Compact yourself at about 70%, do not wait for the system** (70% is a default, not measured). When about 70% of context is used and a step has just finished (tests pass · file saved · check passed): first update "รับงานต่อ" in `CONTEXT.md` (`handoff` item 5), then `/compact` and say what to keep (files edited · decisions · next step). The system's own compaction often hits mid-step, before anything is written down.

### 7.1 · Seams between phases
Ask in order; **the first yes is the route**, then stop:

| # | Ask | If yes |
|---|---|---|
| 1 | Does the next phase need this context as its source, and is there room left (roughly over 150k tokens · default, not measured)? | **Continue** in the same session |
| 2 | Will the next phase move to another vendor's tool, model, or repo? | **handoff**: update "รับงานต่อ" and start in the new place (`handoff` item 5) |
| 3 | Can the next phase be split off without talking to us (no user answer to wait for, no context beyond what a brief can say)? | **subagent**: send the 5-part brief |
| 4 | Can this whole context be dropped (everything needed is in files) and the new topic is unrelated? | **clear**: cannot be undone; check `notes/` and "รับงานต่อ" are complete first |
| 5 | None of the above | **compact** and say what to keep (item 7) |

Item 4 is the only one that cannot be undone: answer yes only with evidence everything is in files; if unsure, go to 5.

## Project map
- Workers read `docs/FILE-MAP.md` instead of exploring the repo.
- Generate it: `node scripts/map-folder.mjs [dir=.] [--out docs/FILE-MAP.md] [--max 400] [--stdout]`.
- It lists each file with a role line and its relative imports, then a Mermaid folder graph.
- Over `--max` files it lists folders with file counts only.
- It never copies file contents beyond the role line. Regenerate after big changes.

## Check before done
- Big things were read by range, bounded search, subagent or file, not opened whole.
- Every subagent brief said the result format and length.
- Long output went to a file with only a tail or summary read back.

## Anti-patterns
Opening the whole thing to "see what is in it" when the table of contents or `head -40` answers it · searching without a boundary (`rg` without `--glob`; opening every search link) · searching across 10 items yourself instead of a subagent · sending a subagent to read something whose location you know · letting long output in one lump · reading the same thing again because you forgot (note findings to a file) · a map file that does not load automatically · a 300-line `CLAUDE.md` · all MCP servers always on.

## References
- [`references/settings.md`](references/settings.md) — open when setting rules for a team or project
- [`references/windows-shell.md`](references/windows-shell.md) — open when working in Git Bash or PowerShell on Windows
- [`references/subagent-route-table.md`](references/subagent-route-table.md) — open when changing `hooks/core-rules.md` (size of the table every subagent gets, and its cap)
- [`references/phase-reset.md`](references/phase-reset.md) — open when resetting context cleanly between phases (pre-mortem + 25-line state packet)
- [`references/sources.md`](references/sources.md) — sources and licences

## Squeeze logs
- Run long test or build logs through `node scripts/squeeze-log.mjs [file] [--max 100] [--context 3]` (stdin if no file) before reading them or handing them to another agent.
- It keeps the first 10 and last 20 lines, every error/fail/warn line with context, and collapses repeated lines as `(×N)`.
- The first output line says `squeeze-log: <in> → <out> lines · errors <k>`.


## reference: phase-reset.md

# Phase-reset & pre-mortem checklist · context-budget

Open when splitting a multi-phase project so each phase starts in a clean subagent context instead of dragging stale conversation history (prevents context rot, idea from `gsd-build/get-shit-done` · MIT).

## 1 · Before starting a large phase: 3-minute pre-mortem
Write 3 bullets into `CONTEXT.md` (or `docs/BUILD-PLAN.md`) before dispatching workers:
1. **Top failure mode:** what is the single most likely way this phase breaks or wastes a round?
2. **Early tripwire:** what fast check (< 30 seconds) proves the phase is still on track?
3. **Rollback / stop line:** what stays untouched if this phase has to stop early?

## 2 · Clean phase-reset packet (≤ 25 lines)
When a phase ends and context is above ~60%, write a compact state block to `.claude/superuser/CONTEXT.md` under "รับงานต่อ" and dispatch the next phase in a fresh subagent:
- **Goal of next phase** (1 sentence)
- **Files already finished** (paths + 1-line role)
- **Locked decisions** (`D<n>` IDs only — never re-debate)
- **Open items** (`(รอยืนยัน)` with owner)
- **Verification command** (exact command that must exit 0 to close the phase)


## reference: settings.md

# Settings that save context

Moved from `SKILL.md` item 7. Open it when you are about to advise the user on settings.

| Action | Effect |
|---|---|
| **Turn off MCP servers the task does not use**. If a CLI can do the job, use the CLI | Tool names and instructions of every server still load in every session |
| Pick the model and effort at the start of the session | Switching model mid-session loses the cache, so the whole conversation is read again (changing effort on Opus · Sonnet · Haiku 5.5 and Fable 5.1 through an Application Programming Interface (API) key or a subscription keeps the cache · through Bedrock · Agent Platform · a gateway or special setups, see the conditions at the link) · ([Claude Code: prompt caching](https://code.claude.com/docs/en/prompt-caching) · checked 21 Oct 2569 BE) |
| Fast mode — the user turns it on with `/fast` at the start of the session · the agent never turns it on | Opus only · up to 2.5 times faster text generation, but the first token is not faster · 2 times the price, and subscription users pay from usage credits, not the quota · worth it for a step that writes a long piece, not for short steps that wait on tools · turning it on mid-session pays the fast price once for the whole uncached conversation · ([Claude Code: fast mode](https://code.claude.com/docs/en/fast-mode) · [API: fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) · checked 21 Oct 2569 BE) |
| Turn off plugins unrelated to the task | The description of every skill is always in context |
| `permissions.deny` in `.claude/settings.json` for folders that should not be read | The system guards it, so you do not depend on discipline |
| `/clear` when the topic changes (costs nothing) · `/compact <what to keep>` at a rest point in the work, not when nearly full · on the wrong path → `/rewind` to an earlier point | Frees space · `/compact` while the cache is warm is cheap, but after a long pause the whole conversation is read again · `/rewind` cuts back to a point where the cache already exists |
| Project `CLAUDE.md` at most 40 lines · `~/.claude/CLAUDE.md` (used by every project) at most 60 lines — this set's own cap, stricter than the official docs, which suggest at most 200 · the one shipped in `scripts/install/CLAUDE.global.md` is 84 lines (over the cap, waiting to be cut) | Every line costs tokens in every session |


## reference: sources.md

# Sources · context-budget

- Compact yourself at about 70% (section 7): idea from strategic-compact in everything-claude-code (MIT). 70% is a default, not measured.
- Seams between phases (section 7.1): mattpocock-skills (MIT) · PHASE-BOUNDARIES · seen 2026-11-10. The 150k token line is a default, not measured.


## reference: subagent-route-table.md

# Routing table the hook sends to every subagent

Part of skill `context-budget`. Open when you change `hooks/core-rules.md` or wonder what a subagent sees at start.

## What is sent

On `SubagentStart` the hook (`superuser-hook.mjs` → `coreRules({ routeOnly: true })`) sends only the section `## Open skills before you start` of `hooks/core-rules.md`: the "task → skill" table. It sends nothing when the user's `~/.claude/CLAUDE.md` already carries the core-rules mark.

## Measured 2026-12-10 (hook of this repo, text as sent, `configDir` empty)

| Measure | Value |
|---|---|
| Characters | 2,610 |
| Bytes (UTF-8) | 2,780 |
| Words (split on spaces) | 395 |
| Lines | 20 |
| Thai characters | 56 |
| Approx tokens | about 700 (about 4 characters per token for English, about 1 per Thai character; no tokenizer was run, so treat as ±20%) |

For comparison the full core rules the lead gets are 9,499 characters (hard cap `CONTEXT_MAX` 9,500).

## Cap

The table may grow to **3,000 characters (about 800 tokens)**. A self-test case in `superuser-hook.mjs` (`กฎประจำตัว: ตาราง subagent ไม่เกินเพดาน`) fails above that. Why: every subagent pays this cost once at start, and a parallel team of 10 pays it 10 times. Over the cap → shorten rows or move detail into the skill, then re-measure; raise the cap only with a new measurement and date here.

Re-measure: `node plugins/superuser/hooks/superuser-hook.mjs --self-test` prints the case; for the numbers, import `coreRules` and print `.length` of the `routeOnly` result.


## reference: windows-shell.md

# Shell traps on Windows

Open it when working on a Windows machine through Git Bash or PowerShell · every item happened in the SQT-Marketplace repo between 2026-10-23 and 25 · kept as a reference file first; if it happens again, promote it to a skill.

| Symptom | Cause | Do this instead |
|---|---|---|
| Deleted every folder the user told you to keep (2026-10-25) | `ls` on the machine is aliased to `ls -F`, so folder names end with `/`. The keep list written as a regex matched no name, and then `rm -rf` deleted all of them · `rm` in Git Bash does not use the recycle bin | Build the list with `find <dir> -mindepth 1 -maxdepth 1 -printf '%f\n'` or `\ls -1A` · print the delete list and the keep list and compare them before running `rm` · move to `_to_delete/` instead of deleting |
| A pattern in JSON or a regex is wrong: `\b` became `\b` (2026-10-23) | Python code was sent through a heredoc in the Bash tool, and the escapes were interpreted twice | Edit the file with the Edit tool · or write the script to a file first and then run it · check the result by reading the actual value · a `\r` that became a real CR character in a .md is now caught by the SQT-Marketplace checker (2026-10-25), but a lost `\b` is still not caught |
| The validator fails with "documents do not match the real ones" though the content matches · the zip in `dist/` changes though nothing was edited (2026-10-25) | A new worktree with `core.autocrlf=true` checks files out as CRLF, but the scripts build text with LF | Scripts that compare or build files must convert CRLF to LF first (`sync-docs` · `writeZip` already do) · files that must be CRLF are declared in `.gitattributes` · check whether they really differ with `git diff --ignore-cr-at-eol --stat` |
| A plugin hook does nothing, with no error (2026-10-25) | It checks it is the main file with `fileURLToPath(import.meta.url) === process.argv[1]`, which does not match on Windows when called through `${CLAUDE_PLUGIN_ROOT}/…` | Compare with `process.argv[1].replace(/\/g, "/").endsWith("<file name>")` as in `superuser-hook.mjs` · test the hook by calling it through the real path Claude Code uses |

## Small things worth knowing

- `perl -i` or `sed -i` on a CRLF file: a regex anchored to the line end with `$` must allow for `\r` (`(\r?)$`), or the edit silently does not apply
- `cd` in Bash does not carry across commands · use a full quoted path, because folder names often contain spaces and `&`
- A `.cmd` script that ends with `pause` waits for a key · when running it from an agent, pass empty stdin (`< /dev/null`), save the output to a file, and read the end of the file
