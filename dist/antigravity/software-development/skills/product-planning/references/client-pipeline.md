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
