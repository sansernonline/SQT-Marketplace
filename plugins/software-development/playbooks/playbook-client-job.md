# playbook · client-job — a client job from quote to contract to handover

Use when: "ลูกค้าขอทำระบบ" · a lead asks for a system and we must propose, price, sign and deliver · a won deal must become a project · handover and final payment.
Main principles: [`dev-principles`](../principles/dev-principles/SKILL.md) · [`references/operations.md`](../principles/dev-principles/references/operations.md)
Main skills: `product-planning` [`client-pipeline`](../skills/product-planning/references/client-pipeline.md) · [`estimate-and-quote`](../skills/product-planning/references/estimate-and-quote.md) · [`software-law`](../skills/software-law/SKILL.md) (`nda` · `dev-contract-sla` · `code-ownership` · `pdpa-and-dpa`) · [`pdpa-compliance`](../skills/pdpa-compliance/SKILL.md) when personal data is handled · `project-docs` for handover documents

> Contract signing, sending the quote or invoice, and legal sign-off are owner-only. Prepare drafts under "รออนุมัติ" (awaiting approval); legal text is a draft for a lawyer to check, not legal advice.

## ขั้นตอน · Steps (copy into the todo as written)

1. Open the deal file and put it in a stage with `client-pipeline` section 1; write the problem, who decides, rough budget and date in one lead note · ใคร: `product-manager` ตัวใหม่
2. Discovery: if the client will show internal data, draft an NDA first from `software-law` `nda.md`; then write the discovery note (problem, goal, users, current system, constraints, decision date) and get the client to confirm it in writing · ใคร: `business-analyst` ตัวใหม่
3. Price per `estimate-and-quote`: breakdown, three-point estimate, buffer, fixed price or time and materials; then the proposal outline of `client-pipeline` section 2, quote attached · ใคร: `project-manager` ตัวใหม่
4. Draft the contract from `dev-contract-sla.md`: scope and out-of-scope, acceptance test, payment terms, change-request rule, code ownership (`code-ownership.md`), open-source terms of what you ship (`open-source-in-products.md`), and a data processing agreement when you touch personal data (`pdpa-and-dpa.md`) · ใคร: `legal-compliance-officer` ตัวใหม่
5. Negotiation: record each change in the revised quote and contract; every term the client asks to drop gets a one-line risk note for the owner · ใคร: หัวหน้าทีม
6. Won: after the owner confirms signing, open the project folder and first sprint (`sprint-plan.md`), hold the kick-off, and start `new-project` or `feature` for the work · ใคร: `project-manager` ตัวใหม่
7. During delivery: log every change request, price it by `estimate-and-quote`, get written approval before building it · ใคร: `project-manager` ตัวใหม่
8. Handover: acceptance test with the client's sign-off, documents and credentials handed over (`project-docs`), repository and licences per the contract, support or SLA start date, final invoice prepared · ใคร: `technical-writer` ตัวใหม่
9. Close: one line why won or lost into the monthly review (`client-pipeline` section 4); delete lost leads' personal data after the set period · ใคร: หัวหน้าทีม
10. ตรวจ: a fresh reader checks the contract against the quote (scope, price, dates, ownership agree) and the handover list against the contract · ใคร: `reviewer` ตัวใหม่

## Done when

Each deal sits in one stage with a next action and date; for a won deal the signed contract, accepted delivery, handover documents and final invoice (sent by the owner) all match the agreed scope.
