# skill: requirements-writing

Use when writing an SRS, FSD or user stories before code

# requirements-writing — write requirements a developer can build and a tester can check

> **One rule:** every requirement must let you write a test case from it right away. If a developer must guess, the document is not finished.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| "Write the SRS", "software requirements spec", "review this SRS before sign-off", "tender or SOW requirements" | [`references/srs-writing.md`](references/srs-writing.md) |
| "Write the FSD", "functional spec", "developers keep asking questions" | [`references/fsd-writing.md`](references/fsd-writing.md) |
| "Write user stories", "acceptance criteria", "split this requirement into stories" | [`references/user-story-writer.md`](references/user-story-writer.md) |
| "Start this feature", "feature kickoff", "from idea to BRD, FSD and plan" | [`references/feature-kickoff.md`](references/feature-kickoff.md) (playbook: `playbooks/playbook-feature.md`) |

Shared material: the difference between FSD and SRS is in [`references/fsd-vs-srs.md`](references/fsd-vs-srs.md). Templates are in `assets/` (`srs-outline.md`, `fsd-outline.md`, `user-stories.md`). Reader checks are in [`references/reader-test.md`](references/reader-test.md) and [`references/review-checklist.md`](references/review-checklist.md).

## Steps every part shares

1. Find the client's existing format first (TOR, template, past documents). Use it before inventing a new one.
2. Write each requirement with one fixed word for the strength: **ต้อง** (must), **ควร** (should), **อาจ** (may).
3. Give every item an ID. Never reuse an issued ID. A dropped item is marked, not deleted.
4. Mark each unknown `(รอยืนยัน)` (awaiting confirmation) and put it on the open-questions list. Do not fill it with a guess.
5. Test the result with a fresh reader: a new agent that sees only the file answers 8 to 10 questions a developer or tester would ask. Fix the document at each gap, then ask again.

## Check before done

- Every numeric value (price, time, limit) came from the customer or the SRS. Nothing is invented, and no silent guess is written as fact.
- An FSD adds no new requirement. A missing point goes to the SRS first, or to the open-questions list.
- Every status has a table of From · To · Who · Condition · Side effects, and every error case has its own test case.
- A story whose acceptance criteria change after work starts is logged in the change history, and related test cases are updated.
- A Thai document and its English version are checked by a fresh reader, and the answers match.


## reference: brd-template.md

# BRD template — stakeholder version (Mode B)

Business Requirements Document (BRD) template, the version sent to stakeholders, for the agent `business-analyst` · format it following `design-gate/polished-document-style`

**Contents:**

- [Standard Output: Polished BRD (Mode B)](#standard-output-polished-brd-mode-b) — template sections: Executive Summary · Business Objective · Stakeholders · Scope · Business Requirements · Business Rules · Assumptions & Constraints · Open Questions · Process Flow · Sign-off

## Standard Output: Polished BRD (Mode B)

```markdown
# BRD: <Feature Name>

| | |
|--|--|
| **Document Type** | Business Requirements Document |
| **Version** | 1.0 |
| **Status** | Draft |
| **Date** | YYYY-MM-DD |
| **Author** | @ba-name |
| **Reviewer(s)** | @stakeholder |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Business Objective](#2-business-objective)
3. [Stakeholders](#3-stakeholders)
4. [Scope](#4-scope)
5. [Business Requirements](#5-business-requirements)
6. [Business Rules](#6-business-rules)
7. [Assumptions & Constraints](#7-assumptions--constraints)
8. [Open Questions](#8-open-questions)
9. [Process Flow](#9-process-flow-if-applicable)
10. [Sign-off](#sign-off)

---

## 1. Executive Summary

> **For non-technical readers** — 1 paragraph capturing what, why, and impact.

## 2. Business Objective

| Aspect | Details |
|--------|---------|
| **Problem** | ... |
| **Goal** | ... |
| **Success Metrics** | • Metric 1: target<br>• Metric 2: target |
| **Business Impact** | Revenue / Efficiency / UX |

## 3. Stakeholders

| Role | Name | Interest | Influence | RACI |
|------|------|:--------:|:---------:|:----:|
| Product Owner | @alice | High | High | A |
| End User | @customer | High | Medium | C |
| Engineering | @bob | Medium | High | R |
| Legal | @charlie | Low | Medium | I |

> **RACI:** R=Responsible, A=Accountable, C=Consulted, I=Informed

## 4. Scope

### In Scope
- ...

### Out of Scope
- ...

> **Note:** Out-of-scope items may be addressed in future phases (list each one in Section 8, Open Questions, with its target phase).

## 5. Business Requirements

| ID | Requirement | Priority | Acceptance |
|:---|:------------|:--------:|:-----------|
| BREQ-001 | System shall... | Must | Verified by ... |
| BREQ-002 | System should... | Should | Verified by ... |
| BREQ-003 | System could... | Could | Verified by ... |

> **MoSCoW prioritization:** Must / Should / Could / Won't

## 6. Business Rules

| ID | Rule | Source |
|:---|:-----|:-------|
| BRL-001 | Returns accepted within 14 days of delivery | Return policy |
| BRL-002 | Max discount = 30% per order | Pricing policy |

## 7. Assumptions & Constraints

### Assumptions
- ...

### Constraints
| Type | Constraint |
|------|------------|
| Budget | ฿XX,XXX |
| Timeline | Launch by YYYY-MM-DD |
| Compliance | Personal Data Protection Act (PDPA), Payment Card Industry Data Security Standard (PCI-DSS) |
| Technical | Must integrate with existing Customer Relationship Management (CRM) system |

## 8. Open Questions

| ID | Question | Owner | Due |
|:---|:---------|:------|:---:|
| Q-001 | Which payment gateway? | @alice | MM/DD |
| Q-002 | Refund policy? | @legal | MM/DD |

## 9. Process Flow (if applicable)

[Flowchart: Customer requests → Validate → Process → Notify; invalid → Reject]
(draw it as a house-style figure with `diagrams`, not inline Mermaid)

## Sign-off

| Role | Name | Status | Date |
|------|------|:------:|------|
| Product Owner | @alice | Pending | — |
| Tech Lead | @bob | Pending | — |
| Compliance | @charlie | Pending | — |
```


## reference: edge-cases.md

# Errors and edge cases to answer in full

The test team uses this table, and most FSDs lack it. Go through every row that touches the feature, then write the answers into section 9 of the document.

| Case | Question to answer |
|---|---|
| No data | What does the empty screen show? Is there a button that points to the next step? |
| Very large data | How many items per page? How are they sorted? Can the user search? |
| Rapid repeated clicks | How do you prevent duplicate work? (See idempotency key in `api-design`) |
| Two people edit at once | Who wins? What does the other person see? (See ETag in `api-design`) |
| Connection drops midway | Is the entered data lost? Does a retry create a duplicate? |
| Session timeout | Does the user get kicked out at once, or is their input kept? |
| Boundary values | 0 · negative values · today · last day of the month · leap year |
| Unusually long text | Does a 200-character name break the layout? |
| Thai text and special characters | Does sorting work? Does search find it? Do emoji break anything? |
| External system does not respond | How many seconds to wait? How many retries? What does the user see meanwhile? |
| Insufficient permission | Visible but not clickable, or not visible at all? **Choose one clearly.** |


## reference: feature-kickoff.md

<!-- merged from skill `feature-kickoff` on 2026-11-27 · description was: Start a feature — business analyst → solution architect → system analyst → planning. Requirements, FSD, architecture. -->
> **Shortcut into SuperUser:** open the `superuser` skill with the `feature` playbook, then copy the playbook's steps into the todo first. The steps below give the work format and the output of this command; use them together with the playbook, not in place of it.

You will run a complete feature kickoff workflow. The feature is:

**the user's request**

Execute these steps **in order**, using sub-agents:

1. **Business Analyst** — Use the `business-analyst` agent to:
   - Do not ask: decide what changes the whole BRD by research + vote (list under ตัดสินใจเอง); missing facts → `(รอยืนยัน · ผู้ใช้: <what to give>)`, keep going
   - Produce a Business Requirements Document (BRD) with objective, scope, stakeholders, business rules
   - Write user stories with acceptance criteria into `docs/USER-STORIES.md` (`user-story-writer.md` — read the file first, continue its IDs, update the index table)

2. **Solution Architect** — Use the `solution-architect` agent to:
   - Propose high-level architecture
   - Recommend tech stack with trade-offs (use the `architecture` skill)
   - Identify non-functional requirements (NFRs)

3. **System Analyst** — Use the `system-analyst` agent to:
   - Write a Functional Specification Document (FSD) with use cases
   - Define API endpoints
   - Create data model

4. **Project Manager** — Use the `project-manager` agent to:
   - Estimate phases / milestones
   - Identify dependencies and risks
   - Produce a project plan where every task starts with a 3-line header a developer can act on without re-reading the FSD: **Files** to create or touch · **Interfaces** it adds or changes (signature, endpoint, table) · **Failing test** that proves it, written before the code

Run all 4 roles in one go without stopping to ask. Report once at the end and list your own judgment calls under **ตัดสินใจเอง**.

## References

- [`sources.md`](feature-kickoff/sources.md) — open to re-check dated figures, prices and rules, and their sources


## reference: figures.md

# Figures in an FSD document

This table says which figure type belongs in which FSD section. The drawing tool and the color theme are in `SKILL.md` item 10.

| Section | Figure to include |
|---|---|
| 3 Process overview | Flowchart of the work from start to finish |
| 4 Use cases with several parties | Sequence diagram |
| 5 Screens | Screen sketch with numbers pointing to the field table |
| 6 States | State diagram — **a companion to the table, not a replacement** |
| 8 Data | ER diagram of only the tables this module touches |


## reference: fsd-vs-srs.md

# How an FSD differs from an SRS

This table compares the two documents one dimension at a time. Use it when you must decide whether a piece of content belongs in the SRS or the FSD.

| | SRS | FSD |
|---|---|---|
| Question answered | What the system **must be able to do** | **How** the system does it |
| Main readers | Customer · executives · the person who signs off | developer · tester · ux |
| Level of detail | "The system must let users cancel an order" | Where the button sits · which statuses allow cancelling · who has permission · what confirms it · what message appears when cancelling is impossible · what the system does next |
| Changes | Need approval and affect the contract | Can change inside the team, as long as they still meet the same SRS item |
| Content unit | Requirement (`FR-…`) | Use case (`UC-…`) + screen requirement (`SC-…`) |
| Numbers | Come from the customer | Come from the SRS; never invent new ones |


## reference: fsd-writing.md

<!-- merged from skill `fsd-writing` on 2026-11-27 · description was: Use when writing or reviewing a Functional Specification Document -->
# Writing a Functional Specification Document (FSD)

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [Read more when](#read-more-when)
- [0 · Look for an existing template first (every time)](#0--look-for-an-existing-template-first-every-time)
- [1 · How an FSD differs from an SRS — the boundary must be clear](#1--how-an-fsd-differs-from-an-srs--the-boundary-must-be-clear)
- [2 · Working order](#2--working-order)
- [3 · Document outline](#3--document-outline)
- [4 · Use cases — one format across the document](#4--use-cases--one-format-across-the-document)
- [5 · Screen requirements](#5--screen-requirements)
- [6 · State diagram — the point FSDs forget most often](#6--state-diagram--the-point-fsds-forget-most-often)
- [7 · Business rules separate from the steps](#7--business-rules-separate-from-the-steps)
- [8 · Errors and edge cases to answer in full](#8--errors-and-edge-cases-to-answer-in-full)
- [9 · Codes and traceability](#9--codes-and-traceability)
- [10 · Figures in the document](#10--figures-in-the-document)
- [11 · Completeness review before sending](#11--completeness-review-before-sending)

> For Thai text, use the business register (`human-writing` `thai-grammar.md` section 4).

> **The one rule:** An FSD is done when a developer can read it and **write code without guessing or asking**.
> Every point that forces a guess becomes rework after delivery.

## When to use this skill

- Writing an FSD or Functional Spec for a feature, a module, or a whole system
- Expanding a Software Requirements Specification (SRS) or Business Requirements Document (BRD) to a level detailed enough to build from
- Reviewing someone else's FSD, where you must say what is missing
- A developer keeps asking the same questions while building. That means the FSD is incomplete.

Not for: requirements a customer signs off → `srs-writing.md` · user stories for a sprint → `user-story-writer.md` · endpoints of one feature → command `/api-design` (system-wide agreements → `api-design`) · tables and columns → `database-design`

## Read more when

| File | Open when |
|---|---|
| [references/worked-examples.md](worked-examples.md) | You are writing the first use case, screen, state table, or business rule of the document. Open the full examples and copy the format. |
| [references/edge-cases.md](edge-cases.md) | You are writing the errors and edge cases section, and when you review before sending, to cover every case. |
| [references/fsd-vs-srs.md](fsd-vs-srs.md) | You are unsure whether a piece of content belongs in the SRS or the FSD. Open this comparison table. |
| [references/stakeholder-doc-templates.md](stakeholder-doc-templates.md) | You are writing an easy-to-read FSD for stakeholders (Mode B, the same 11 sections as item 3), or you need a reviewer-friendly template for a use case, API endpoint, or data model. |
| [references/figures.md](figures.md) | You are planning which section needs which figure type. |
| [references/outline-sections.md](outline-sections.md) | You must decide which section can be skipped. Open this table. The full copy-and-fill outline is in [assets/fsd-outline.md](../assets/fsd-outline.md). |
| [references/related-skills.md](related-skills.md) | The task needs another skill alongside this one, such as figures, API agreements, or test cases. Open it to see which one. |

## 0 · Look for an existing template first (every time)

Before you use the outline or templates in this file, check whether the user, customer, or project already has its own:

- **Where to look:** the FSD (Functional Specification Document) template from the client or the TOR (terms of reference) · an earlier FSD of the same system · the screen spec template the dev team uses (look in `docs/`, or ask the user one question)
- **Result:** Found → use it (sections, order, field names, numbering) and say in the reply which file it came from. Not found → use the template in this file as a fallback and say that no earlier template was found.
- **Still required in every template:** the FSD/SRS boundary in item 1 and linking codes to use cases.

## 1 · How an FSD differs from an SRS — the boundary must be clear

These two documents get mixed up most often. The result is an SRS so long the customer does not read it, and an FSD so shallow that developers must ask.
The SRS says what the system **must be able to do**. The FSD says **how** the system does it. A dimension-by-dimension comparison is in [references/fsd-vs-srs.md](fsd-vs-srs.md).

> **An FSD must not create new requirements.** When you find something the SRS does not cover, **add it to the open-questions list**, mark it `(รอยืนยัน)` (awaiting confirmation), and keep working on the rest.
> The item must be added to the SRS first. Do not write it quietly into the FSD.
> An item that shows up in the FSD with no source is one the customer will refuse to pay for at acceptance.

## 2 · Working order

1. Read the whole SRS or BRD first, then **list the items that are still unclear**. Do not ask. Where different readings would change the whole deliverable, pick the reading that loses least if wrong, cite the SRS/BRD item, and list it under ตัดสินใจเอง. Mark missing facts `(รอยืนยัน · ผู้ใช้: <what to give>)` and keep going.
2. Confirm who the document is for: developers only (**Mode A**, the default), or also a customer who reads it to sign off (**Mode B**: the same 11 sections in the same order, only laid out so a reviewer can read them easily; see [references/stakeholder-doc-templates.md](stakeholder-doc-templates.md)).
3. Go use case by use case, not screen by screen. Screens come from use cases, not the other way around.
4. Write the business rules separately first, then refer to them from the steps (item 7).
5. Build the traceability matrix as you go, not at the end.
6. **Draw, then collect questions.** While drawing the sequence diagram, cancellation flow, and ERD, you will find matters the stories and SRS do not answer (for example, whether a course deducts a session at booking or at attendance). Note them at the end of the document as questions with a proposed answer marked `(รอยืนยัน)`. Do not choose for the customer.
7. Review by item 11 before sending.

## 3 · Document outline

There are 11 sections, in this order: Introduction · Users and permissions · Process overview · Use cases · Screen requirements · State diagram · Business rules · Data and integrations · Errors and edge cases · Traceability matrix · Revision history.
You may skip only the screen requirements if there is no screen, and the state diagram if there are no states. The full outline is in **[`assets/fsd-outline.md`](../assets/fsd-outline.md)**. The table of the question each section answers is in [references/outline-sections.md](outline-sections.md).

## 4 · Use cases — one format across the document

Every use case has a header table (comes from · actor · preconditions · result on success · frequency), followed by tables for the main steps, alternatives, and error cases. The full example UC-ORD-010 is in [references/worked-examples.md](worked-examples.md).

**Rules for a use case:**

- **One use case = one user goal**, not one screen.
- Every use case needs at least one **alternative** and one **error case**.
  A use case with only the smooth path is a use case that is not finished.
- The "what the system does next" column must not be empty. An empty cell means nobody has worked out how the system responds.
- **Always re-check preconditions on the server.** Hiding a button is not access control.
- Write it as alternating "user does → system responds", not as a paragraph of narrative.

## 5 · Screen requirements

The full example SC-ORD-020 with its field table is in [references/worked-examples.md](worked-examples.md).

**Every screen must specify all 6 things:**

| Required | Detail |
|---|---|
| Field table | Type · required or not · validation rule · **the actual error message** · default value |
| Permission per role | Which role can see · edit · only read · not see at all |
| The five screen states | Empty · loading · error · partial · success (see `ui-craft`) |
| Actions and results | Which button goes where · which button opens a confirmation box |
| Display rules | Date format · decimals for money · rounding · time zone |
| Data source | Which endpoint or table this field comes from |

> **"The actual error message" means the words the user will really see**, not "show a warning message".
> If you leave it out, the developer will invent one, and the system will end up with ten different phrasings.
>
> **Display rules must be written down.** A "total" that does not say how it rounds
> is a bug you will find at month-end reconciliation.

## 6 · State diagram — the point FSDs forget most often

Anything with a "status" (an order, a leave request, a work ticket, a document) needs a table with the columns From · To · Who can do it · Condition · Side effects, and **must not have only a picture**. A sample table is in [references/worked-examples.md](worked-examples.md).

**Rules:**

- **A transition not in the table is a transition that must be rejected.** Write a clear "not allowed" row.
  What is forbidden is the hardest thing to test if nobody wrote it down.
- Every state needs an exit, except a final state that is meant to end.
- Side effects on other systems (email, stock, accounting) belong in this table, not hidden in the steps.

## 7 · Business rules separate from the steps

Each rule has a code, a name, the rule text, and a source. A sample BR-030 is in [references/worked-examples.md](worked-examples.md).

- **Write each rule in one place**, then cite it by code from everywhere it applies. If you copy it into three places, someday you will miss one when you change it.
- Every rule needs a **source**. A rule with no source is a rule the team made up.
- A rule that changes over time (tax rate, fee) must say **where it is stored**:
  in code, in a settings table, or editable by the system administrator.

## 8 · Errors and edge cases to answer in full

The edge-case table is what the test team will use, and it is what most FSDs lack. It runs from no data, rapid repeated clicks, and two people editing at once, to insufficient permission. Go through every row in [references/edge-cases.md](edge-cases.md) and answer every row that touches the feature.

## 9 · Codes and traceability

```
UC-<module>-<3-digit number>      use case              UC-ORD-010
SC-<module>-<3-digit number>      screen requirement    SC-ORD-020
BR-<3-digit number>               business rule         BR-030
```

Use the same system as `srs-writing.md`: **number in steps of 10**, and **never reuse a code that has been issued**.

| SRS | FSD | Screen | test case | Status |
|---|---|---|---|---|
| FR-ORD-040 | UC-ORD-010 | SC-ORD-020 | TC-ORD-010..014 | Done |
| FR-ORD-040 | UC-ORD-010 · 010-E1 | SC-ORD-020 | TC-ORD-015 | Done |

- **Every use case must trace back to a requirement in the SRS.** If it cannot, someone added a bonus nobody ordered.
- **Every requirement in the SRS must have at least one use case.** If it has none, it was forgotten.
- Alternatives and error cases need their own test cases. Do not count them with the main path.

## 10 · Figures in the document

The table of which section needs which figure type is in [references/figures.md](figures.md). The point to remember: a state diagram goes **with the table, not instead of it**.

Every figure in an FSD document (Mode A and Mode B, in markdown and in the file the customer signs off) uses `diagrams` in one house style. Screen sketches use `diagrams`.
Mermaid through `diagrams` is only for drafts discussed in chat. Do not put it in a delivered document.
**Every figure in one version uses the same color theme**, per `doc-theme` (see `design-gate/polished-document-style`).

## 11 · Completeness review before sending

**Completeness**

- [ ] Every requirement in the SRS has at least one use case
- [ ] Every use case has at least one alternative and one error case
- [ ] Every screen has a field table with all 5 columns, and the five states
- [ ] Everything that has a status has a state transition table, including the "not allowed" rows
- [ ] Every relevant row of the edge-case table in item 8 is answered

**Clarity**

- [ ] No phrase such as "as appropriate", "automatically", or "as needed" without saying what it means
- [ ] Every error message is written as real words, not "show a warning message"
- [ ] Every number has a unit and a source
- [ ] Field names, status names, and endpoint names are in English, matching what the real code will use

**Consistency**

- [ ] The same word means the same thing throughout (there is a glossary)
- [ ] State names match across the diagram, the table, and the use cases
- [ ] No new requirement that is missing from the SRS

> **Final test:** Have one developer who was not in the meeting read it.
> Every question they ask is one gap to fill before sending.

If nobody is free to read it, use a fresh agent that gets only the FSD file. Have it answer 8–10 questions that a developer and QA would ask (for example, "what happens on a duplicate booking?" and "which states can be reversed?"). Fix every answer that is wrong or says "I don't know" before sending. For the method and the Thai-specific questions (B.E. years · document number format), see [`../requirements-writing/references/reader-test.md`](../../requirements-writing/references/reader-test.md).

**Once code exists, compare the FSD with the real code.** Do this when you review the FSD after a build or before taking over a fix.

- Go code by code through item 9. Search the code and tests for use case codes and screen names (`rg -n "UC-0[0-9]+" --glob '!**/node_modules/**' | head -50`). A code that appears nowhere in the code or tests is a gap. Answer whether it is not built yet or built under another name.
- Compare the 3 places that differ most often: field table (item 5) ↔ validation code · state transition table (item 6) ↔ the code that changes state (including "not allowed" rows) · error messages (item 8) ↔ strings in the code.
- Record each difference as a table `| spec:line | file:line | who is right |` and let a person decide. During the review, do not change the FSD to match the code, and do not change the code to match the FSD.


## reference: nfr-categories.md

# NFR categories and vague-word conversion

Open this when writing section 5 (non-functional requirements) or when a customer's wording is vague.

## How to convert vague words

| Customer says | Ask back | Write down |
|---|---|---|
| "ต้องเร็ว" (must be fast) | How fast, measured where, with how many users | Return results within 2 seconds at the 95th percentile with 200 concurrent users |
| "ใช้ง่าย" (easy to use) | What must a new user be able to do, in how long, without training | A new user creates their first order within 5 minutes without opening the manual |
| "ปลอดภัย" (secure) | Against whom, what must they be unable to do | A user with the "viewer" role must be unable to call an API that changes data, and gets code 403 |
| "รองรับคนเยอะ" (supports many people) | How many at once, which period is heaviest | Supports 500 concurrent users during month-end closing |
| "รายงานครบ" (complete reports) | Which reports, who views them, how often | List them item by item, one report per item |

## NFR categories to ask about every time

The categories that hurt most when forgotten are **maintainability** and **backup**: nobody asks at contract signing, but everyone asks when the system goes down.

| Category | Must ask | Example that can be written |
|---|---|---|
| Performance | What is the slowest acceptable, at which percentile | หน้ารายการโหลดภายใน 1.5 วิ ที่ p95 |
| Capacity | How much data grows per year, how many years it will be used | รองรับ 2 ล้านรายการใน 3 ปี |
| Concurrent users | Which period is heaviest, how many people | 500 คน ช่วงปิดยอดสิ้นเดือน |
| Availability | Can it be shut down for maintenance, when | 99.5% ต่อเดือน · ปิดได้คืนวันอาทิตย์ 01:00–03:00 |
| Backup | How far back can it restore, how long does recovery take | สำรองทุกวัน · เก็บ 90 วัน · กู้คืนภายใน 4 ชม. |
| Security | How many permission levels, which data is sensitive · for web apps and APIs, put in NFR-SEC per `security-gate/references/owasp-contract-clause.md` | 4 บทบาท · เลขบัตรประชาชนเข้ารหัสตอนพัก |
| Audit trail | Must we know who changed what, when | บันทึกทุกการเปลี่ยนสถานะ เก็บ 2 ปี |
| Compatibility | Which browsers, mobile or not | Chrome/Edge 2 รุ่นล่าสุด · จอ ≥ 360px |
| Language | 2 languages, currency, time zone | ไทย/อังกฤษ · Asia/Bangkok · พ.ศ. ในรายงาน |
| Maintenance | Who takes over, what is handed over | ส่งมอบซอร์สโค้ด · คู่มือติดตั้ง · อบรม 2 วัน |
| Legal | Which regulations apply | พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) |

NFR testability from the requirements stage (reported from a training exercise, not measured for effect): the AI part uses fixed rules (same question, same answer) · a button to reset test data · the system's "today" date can be locked · every button has a label so tools can find it.


## reference: outline-sections.md

# FSD sections and when you may skip them

This table sums up the question each FSD section answers. The full outline with fill-in hints is in [`../assets/fsd-outline.md`](../assets/fsd-outline.md).

| # | Section | Question it answers | Skippable? |
|---|---|---|---|
| 1 | Introduction · scope · references | What does this version cover? Which SRS items does it cite? | No |
| 2 | Users and permissions | Who can do what? | No |
| 3 | Process overview | How does the work flow from start to finish? | No |
| 4 | Individual use cases | How is each task done, step by step? | No |
| 5 | Screen requirements | What is on the screen? What does each field validate? | Skippable if there is no screen |
| 6 | State diagram | Which states can this item move between? | Skippable if there are no states |
| 7 | Business rules | Which rules are enforced? | No |
| 8 | Data and integrations | What data is used? Which systems connect? | No |
| 9 | Errors and edge cases | How can it fail, and what does the user see? | No |
| 10 | Traceability matrix | Which SRS item does this come from, and what tests it? | No |
| 11 | Revision history | Who changed what, and when? | No |


## reference: reader-test.md

# Fresh-reader test — for SRS · FSD · BRD before sending to the customer

A checklist says the sections are all there. It does not say the reader understood what we meant. In this method, an agent that never saw the meeting reads the document and answers questions. A wrong answer, or an answer of "don't know", marks a gap in the document. (Adapted from Stage 3 Reader Testing of `doc-coauthoring` in anthropics/skills · viewed 2026-11-10 · not a literal translation)

## Steps

1. **Write 8–10 questions before showing the document to anyone** — questions a developer and QA would really ask, such as "what happens on a double booking of the same time" · "which statuses can be reversed" · "how is the amount rounded" · "who may cancel". Write down the correct answer to each first (from us).
2. **Send to a new agent that gets only the document file** — no chat history, no code, no other files (`handoff` · empty folder). It answers one question at a time and cites the section it used.
3. **Compare with the correct answers** — wrong · answered "don't know" · right but had to guess = 1 gap.
4. **Fix the document at that point, then ask the same question again to another new agent** — do not change the answer to match.
5. **If it fails, do not send to the customer** — it passes when every question is answered right without guessing.

## Thai-specific questions (add at least 2)

- Are years on screens and reports in Buddhist Era (พ.ศ.) or Common Era (ค.ศ.)? Which field is stored as which in the database?
- What format do document numbers (quotations · tax invoices) use, and when does the count restart?

## Bilingual documents

Have a different new agent read the Thai version and the English version, answer the same set of questions, then compare the answers. A difference = the 2 versions do not match.


## reference: related-skills.md

# Links to other skills

If the task needs knowledge beyond the FSD, open the skill in the right-hand column alongside this one.

| Need | Use with |
|---|---|
| Requirement level the customer signs off | `srs-writing.md` |
| Markdown format and color theme of the document | `design-gate/polished-document-style` |
| Look of the exported .docx file | `document-design` |
| Figures in the document | `diagrams` (every figure in a delivered document) · `diagrams` (screen sketches) · `diagrams` (Mermaid drafts for chat only) |
| API agreements the FSD refers to | `api-design` |
| Data model the FSD refers to | `database-design` |
| The five screen states and design rules | `ui-craft` + the platform skill |
| Turning use cases into test cases | `qa-docs` |
| Splitting into user stories at sprint start | `user-story-writer.md` |
| Cutting unneeded content from the document | `superuser:ground-rules` |

**Document outline you can copy and fill in right away** → [`../assets/fsd-outline.md`](../assets/fsd-outline.md)


## reference: review-checklist.md

# SRS completeness review

Use with `requirements-writing` → `references/srs-writing.md` section 8. Go through all of it before every send. "Section 5" means the chapter of non-functional requirements in `SKILL.md`.

**Scope**

- [ ] Is there an "ไม่อยู่ในขอบเขต" (out of scope) list?
- [ ] Are the assumptions written down clearly, and who must confirm each one?
- [ ] Are all the other systems to connect to listed, and who owns each one?

**Individual requirements**

- [ ] Does every requirement have an id?
- [ ] Can a test case be written for every requirement?
- [ ] Are any of the words "เร็ว" (fast) "ง่าย" (easy) "เหมาะสม" (suitable) "เสถียร" (stable) "ยืดหยุ่น" (flexible) left over?
- [ ] Are any of "เป็นต้น" (and so on) "ฯลฯ" (etc.) "และ/หรือ" (and/or) left over?
- [ ] Does any requirement state a way of doing it instead of the result?
- [ ] Do any 2 requirements conflict?

**Chapter coverage**

- [ ] Are all 11 chapters in section 5 present (or does the document say which chapter does not apply and why)?
- [ ] Is there a requirement on user permissions?
- [ ] Is there a requirement on migrating old data into the new system?
- [ ] Is there a requirement on reports? (Often forgotten, then it pops up near delivery.)
- [ ] Is there a requirement on notifications? (email · LINE · in-system)
- [ ] Are there acceptance criteria that can be measured?

**Document**

- [ ] Does every requirement have a source in the traceability table?
- [ ] Is "must have" no more than 60%?
- [ ] Is there a revision history with version numbers?
- [ ] Is there a sign-off box with real names and positions?
- [ ] Does the glossary cover every term used in the document?


## reference: sources.md

# Sources · user-story-writer

- The "Blocked by" rule is adapted from mattpocock `to-tickets` (MIT).
- Interview-notes rules come from a real shop job: 36 stories · 19 open questions · 6 items the system had that the shop did not ask for.


## reference: srs-writing.md

<!-- merged from skill `srs-writing` on 2026-11-27 · description was: Use when writing a Software Requirements Specification -->
# SRS Writing — a Software Requirements Specification where every requirement can be tested

> **One rule:** every requirement must let you write a **test case** from it right away. If you cannot, it is not a requirement, just a hope.

## Use when
- Writing a Software Requirements Specification (SRS)
- Reviewing an SRS someone else wrote, before sign-off
- Turning meeting notes into usable requirements
- Preparing documents for a tender or statement of work (SOW)

Not for: user stories → `user-story-writer.md` · why a technology was chosen → `architecture` · screen-level spec → `fsd-writing.md` · look of the Word file → `document-design`

## Steps
1. **Find an existing format first.** Look for the client's TOR (Terms of Reference), the scope in the contract, the agency's forms, and the earlier SRS of the same system in `docs/`. If none is in files, ask the user one question: does the client require a document format? If found, use its headings, order, field names and running numbers, and say which file it came from. If not found, use this skill's template and say no earlier format was found. In every format: a small internal system drops sections with nothing in them; a system with legal rules or an inspector uses everything the TOR orders; testable requirement IDs are always needed.
2. Collect before writing: who uses it · how work is done now · the problem · how success is measured · systems to connect · legal obligations.
3. Draft the outline from `assets/srs-outline.md` (headings only). Declare one line at the top saying which section is `เขียน` · `ข้าม (เหตุผล)` · `ตัดออก`. Do not fill a slot just because the template has it.
4. Write scope and stakeholders before requirements. Section 1.2 Scope must have both "in scope" and "out of scope".
5. Write each requirement by "Requirement rules" below and assign its ID at once.
6. Write non-functional requirements (NFRs) by "NFR rules" below.
7. Build the traceability tables. This is the step people skip most, and it is what gives value when a change request arrives.
8. Add figures. Figures in the SRS itself use `diagrams`; quick figures outside the SRS (README · PR) use `diagrams`. One colour theme per document, declared at the top per `design-gate/polished-document-style`.
9. Run the review, then send.

## Structure
Based on ISO/IEC/IEEE 29148. Sections: 1 Introduction · purpose · scope · definitions · 2 System overview · users · constraints · assumptions · 3 Functional requirements · 4 Interface requirements (skip only if it connects to nothing) · 5 Non-functional requirements · 6 Data and business rules · 7 Acceptance criteria · 8 Traceability matrix · 9 Appendices · revision history. All others cannot be skipped. A glossary goes in 1.3: Thai term · English term · meaning · name in the system.

## Requirement rules
- Mandatory words: **ต้อง** (shall) = mandatory, fails acceptance if missing · **ควร** (should) = may be absent if the reason is recorded · **อาจ** (may) = optional. Do not mix "ต้อง" and "จะ"; pick one for the whole document.
- Sentence form: `<รหัส> · <ผู้กระทำ> ต้อง <ทำอะไร> <เงื่อนไข/ขีดจำกัดที่วัดได้>`
  - ผิด: ระบบต้องค้นหาได้เร็ว
  - ถูก: FR-SRCH-010 · ระบบต้องคืนผลการค้นหาคำสั่งซื้อภายใน 2 วินาที เมื่อฐานข้อมูลมีคำสั่งซื้อไม่เกิน 500,000 รายการ
- 1 requirement per item. If you see "และ" (and), suspect it should be split.
- Always name the actor (ระบบ · ผู้อนุมัติ · งานตามเวลา). No sentence without a subject.
- Numbers instead of adjectives ("fast" "many" "easy" "stable" each become a number).
- State what must be obtained, not how (`ต้องเก็บใน Redis` is wrong · `ต้องคืนผลภายใน 200ms` is right).
- No "เป็นต้น" · "ฯลฯ" · "และ/หรือ".
- Every item must show at once how to prove it passes. After writing, look for items that contradict each other.

## IDs and traceability
- ID scheme: `FR-<โมดูล>-<3 หลัก>` (FR-ORD-010) · `NFR-<หมวด>-<3 หลัก>` (NFR-PERF-010) · `BR-<3 หลัก>` business rule (BR-020) · `IF-<ระบบปลายทาง>-<เลข>` interface (IF-LINE-010). Number in steps of 10.
- Never reuse an issued ID. Mark a cancelled item in place, such as `(ยกเลิก v1.3)`; do not delete it.
- Traceability table columns: รหัส · ที่มา · โมดูล · ความสำคัญ · ทดสอบด้วย · สถานะ (for example `FR-ORD-010 | ประชุม 12 ส.ค. ข้อ 3 | คำสั่งซื้อ | ต้องมี | TC-ORD-001..004 | ตกลงแล้ว`).
- Every requirement has a source (an item with none was made up by the team; go ask) and at least 1 test case.
- Priority is MoSCoW: ต้องมี · ควรมี · มีก็ดี · ไว้ทีหลัง. If "ต้องมี" exceeds 60% of the total, the items are not really prioritised.
- The BR table gets a column "boundary values to test": for a rule with a number, write 3 values (below · at · over the boundary), and put the boundary numbers into a story's acceptance criteria too (for example ฿9,999 and ฿10,000).
- Two-way traceability: at the end add a table story | FR | BR. Pass rule "nothing dropped": every story is backed by an FR or BR; mark and fix any that is not before sending.

## NFR rules
- Ask every category in [`nfr-categories.md`](nfr-categories.md); forgotten maintenance and backup hurt most.
- Every number comes from the customer, not the writer. If the customer does not know, propose a number and record it as an assumption in section 2.
- Never guess silently a fact the interviewee did not state (service time or price · whether discounts stack · travel cost per vehicle or per person). Flag the item "(รอยืนยัน)", write the assumption used with the source question number, and summarise at the end of the document in a table: question → assumption → business rule that uses it.
- Every NFR has a "how to measure" column (for example `scrollWidth ≤ 375` · requests sending images off the device = 0).

## Check before done
- Go through [`review-checklist.md`](review-checklist.md) in full before every send.
- Fresh-reader test: a new agent that gets only the SRS file answers 8–10 questions a developer and QA would ask. A wrong or "don't know" answer is a point to fix. If it has not passed, do not send to the customer (see `reader-test.md`).
- No "out of scope" list missing · not every item "Must" · no vague word left · IDs unique · version number and revision history present.

## References
- [`structure-options.md`](structure-options.md) — open when choosing sections by project type, writing 2.6 or 3.6 (AI/ML), adding figures, or writing a Thai/English document
- [`nfr-categories.md`](nfr-categories.md) — open when writing section 5 or converting a vague customer word into a number
- [`brd-template.md`](brd-template.md) — open when writing the Business Requirements Document before the SRS
- [`reader-test.md`](reader-test.md) — open when running the fresh-reader test


## reference: stakeholder-doc-templates.md

# Stakeholder document (Mode B) — style, diagrams, templates

**Contents:** Document Structure · Formatting Rules (hierarchy · markers · callouts · tables · badges) · Diagrams · Templates: Use Case · API Endpoint · Data Model

Moved from the system-analyst agent. Read when writing a Mode B document. A Mode A use case follows `SKILL.md` §4 and [`worked-examples.md`](worked-examples.md); the templates below are the same content in reviewer-friendly form, never a different format.

Mode B is **the same FSD** as Mode A — the same 11 sections in the same order as `SKILL.md` §3 — styled for reviewers who sign off: a short summary up front, plain words, more tables, less code. It never adds or drops a section; only the style changes. Diagrams follow `SKILL.md` §10. IDs follow `SKILL.md` §9 (`UC-<module>-<3 digits>`, steps of 10).

## Document Structure

Every stakeholder doc MUST follow the 11 FSD sections (`SKILL.md` §3, full outline in [`assets/fsd-outline.md`](../assets/fsd-outline.md)):

````markdown
# <Document Title>

> **Version:** 1.0 · **Date:** YYYY-MM-DD · **Status:** Draft | Review | Approved
> **Authors:** ... · **Reviewers:** ...

---

## Table of Contents

1. [Introduction](#1-introduction) — starts with a one-paragraph summary for non-technical readers
2. [Users & Permissions](#2-users--permissions)
3. [Process Overview](#3-process-overview)
4. [Use Cases](#4-use-cases)
5. [Screen Specifications](#5-screen-specifications)
6. [State Machines](#6-state-machines)
7. [Business Rules](#7-business-rules)
8. [Data & Integrations](#8-data--integrations) — API endpoints and data model go here
9. [Errors & Edge Cases](#9-errors--edge-cases)
10. [Traceability](#10-traceability)
11. [Revision History](#11-revision-history)

---

## 1. Introduction

> **For non-technical readers** — 1 paragraph explaining what this feature does and why.

### Scope

**In scope**
- ...

**Out of scope**
- ...

### Glossary
- ...

[... continue all 11 sections; skip 5 only if there are no screens and 6 only if nothing has a status ...]
````

## Formatting Rules

### Hierarchy & Numbering
- H1 = document title (only ONE)
- H2 = numbered sections (1., 2., 3.)
- H3 = sub-sections (1.1, 1.2)
- Always add TOC for docs with 5+ sections
- Use anchor links in TOC

### Visual Markers

No emoji or icons in headings, body, tables, labels or callouts (`human-writing` · `design-gate/polished-document-style`). Use words:

| Need | Write |
|--------|---------|
| Yes / no in a table | ✓ / ✗ |
| Status | Draft · Approved · Pending · In Progress |
| Severity or priority | Critical · High · Medium · Low |
| Tip, warning, critical, note | Bold callout label (below) |

### Callout Boxes (Blockquotes)

```markdown
> **Tip:** Brief insight here.

> **Warning:** Important caveat.

> **Critical:** Must read before proceeding.

> **Note:** Additional context.
```

### Tables

Prefer tables over bullet lists when data has 2+ attributes:

```markdown
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | ✓ | User's email |
| age | number | ✗ | Optional |
```

Align headers to data when helpful:
```markdown
| Field | Type | Required |
|:------|:-----|:--------:|
```

### Status Badges (in tables/inline)

```markdown
**Status:** Approved
**Priority:** High
**Risk:** Medium
```

---

# Diagrams

Follow `SKILL.md` §10. A Mode B document is delivered to people who sign it, so every figure is a house-style figure made with `diagrams` (same theme for every figure in one document, per `doc-theme`). Mermaid through `diagrams` is only for a quick sketch in chat, never for the delivered file. Screen sketches use `diagrams`.

## When to use which diagram

| Diagram | Use for | FSD section |
|---------|---------|---|
| Flowchart | Business processes, decision trees | 3 Process Overview |
| Sequence diagram | Interactions between systems/actors over time | 4 Use Cases (multi-party) |
| State diagram | Object lifecycle, status transitions — **next to the table, not instead of it** | 6 State Machines |
| ER diagram | Tables of this module only | 8 Data & Integrations |
| Timeline (Gantt) | Schedule, if the document has one | appendix |

Embed each figure as an image with a numbered caption, for example `![Figure 4-1 Place order — sequence](figures/uc-ord-010-sequence.svg)`.

---

# Templates

## Use Case Template (Mode B)

````markdown
### UC-ORD-010: <Use Case Name>

| Field | Value |
|-------|-------|
| **ID** | UC-ORD-010 (next use case in this module: UC-ORD-020) |
| **From (SRS)** | FR-ORD-040 |
| **Actor** | Customer |
| **Priority** | High |
| **Status** | Approved |
| **Trigger** | User clicks "Place Order" |
| **Frequency** | ~200 per day `(รอยืนยัน)` |

#### Preconditions
- User is authenticated
- Cart contains at least 1 item

#### Postconditions
- Order created with status `pending`
- Inventory reserved
- Confirmation email sent

#### Main Flow

| Step | Actor | Action | System Response |
|:----:|:------|:-------|:----------------|
| 1 | User | Reviews cart and clicks "Place Order" | Shows order summary |
| 2 | User | Confirms payment method | Validates payment info |
| 3 | System | Submits payment to gateway | Receives auth code |
| 4 | System | Creates order record | Returns order #ORD-XXXX |
| 5 | System | Sends confirmation email | — |
| 6 | User | Sees confirmation page | — |

#### Alternative Flows

> **010-A1: Payment declined at step 3**
> 3a. Gateway returns decline
> 3b. System shows error, suggests alternate payment
> 3c. Returns to step 2

#### Exception Flows

> **010-E1: Gateway timeout at step 3**
> 3a. System waits 30s
> 3b. Logs incident, marks order as `payment_pending`
> 3c. Sends "We'll retry" email to user

#### Sequence Diagram

![Figure 4-1 UC-ORD-010 Place order — Customer, UI, API, Payment Gateway, Database](figures/uc-ord-010-sequence.svg)

> Drawn with `diagrams` (house style). Steps: Customer clicks "Place Order" → UI sends POST /orders → API charges the gateway → gateway returns auth code → API inserts the order → UI shows the confirmation page.
````

## API Endpoint Template (Mode B)

````markdown
### POST `/api/v1/orders`

> Create a new order from cart contents.

| Attribute | Value |
|-----------|-------|
| **Auth Required** | Yes (Bearer token) |
| **Rate Limit** | 10 req/min per user |
| **Idempotent** | Yes (use `Idempotency-Key` header) |

#### Request Headers

| Header | Required | Example |
|--------|:--------:|---------|
| `Authorization` | ✓ | `Bearer eyJ...` |
| `Idempotency-Key` | Recommended | `unique-request-id` |
| `Content-Type` | ✓ | `application/json` |

#### Request Body

```json
{
  "items": [
    { "product_id": "uuid", "quantity": 2 }
  ],
  "shipping_address_id": "uuid",
  "payment_method_id": "uuid"
}
```

#### Response: 201 Created

```json
{
  "data": {
    "id": "ORD-12345",
    "status": "pending",
    "total": 1250.00,
    "created_at": "2025-01-15T10:30:00Z"
  }
}
```

#### Error Responses

Every error body is `application/problem+json` (RFC 9457): `type` · `title` · `status` · `detail` · `requestId`, plus `errors[]` for validation. Shape and status rules: `web-service-essentials` `references/error-format.md` section 2.

| Code | When | `type` (suffix) |
|:----:|:-----|:-----|
| 401 | Missing/invalid token | `unauthorized` |
| 402 | Payment declined | `payment-declined` |
| 409 | Inventory unavailable | `out-of-stock` |
| 422 | Validation failed | `validation` + `errors[]` (`field` · `code` · `message`) |
| 429 | Rate limit exceeded | `rate-limited` + `Retry-After` header |
````

## Data Model Template (Mode B)

````markdown
## 8. Data & Integrations

### Entity Relationship Diagram

![Figure 8-1 Order module — USER places ORDER, ORDER contains ORDER_ITEM](figures/order-er.svg)

> Drawn with `diagrams` (house style), tables of this module only.

### Tables

#### `users`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK | Unique identifier |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Login email |
| `created_at` | TIMESTAMP | NOT NULL, DEFAULT NOW() | Account creation |

> **Security:** `email` is encrypted at rest using AES-256.
````

---


## reference: structure-options.md

# SRS structure options, figures, bilingual rules

Open this when choosing which sections to write, adding figures, or writing a Thai/English document.

Structure is based on ISO/IEC/IEEE 29148. The full outline with hints per section is in `assets/srs-outline.md`. For the Business Requirements Document (BRD), written before the SRS, use [`brd-template.md`](brd-template.md).

## Two subsections ISO 29148 has that people forget

(Idea from jam01/SRS-Template, which states no licence, so this is rewritten in our own words.)

| Subsection | What to put in | When it is needed |
|---|---|---|
| 2.6 Apportioning of requirements | A table of which release · milestone or subsystem each group of requirements goes to, and which items are **deferred to a later round**. For an item whose destination is not yet known, write "not yet apportioned" and track it as a pending task | More than 1 release or 1 team · matches the `milestone` column of `spec-to-code-loop` |
| 3.6 Systems with AI/ML | 6 items: what the model does and which number measures a pass · where training data comes from, who consented, how it is stored · guardrails (check input · filter output · limit the actions it can take · fallback) · fairness and explainability · points where a person must check before it takes effect · release, monitoring, retraining, and retiring the model | Every system that calls an LLM or has a model; write it together with `ai-engineering` and `pdpa-compliance` |

## Choosing sections by project

| Project | Write in addition to core 1 2 3 5 6 7 8 9 | Can drop |
|---|---|---|
| Internal web or app, no other systems | none | 4 interface · 2.6 · 3.6 |
| Connects to an external API or device | 4 interface (both sides) | 3.6 |
| Multiple releases or teams | 2.6 | 3.6 if no AI |
| Has an LLM or model | 3.6 + the security and personal-data categories in 5 | none |
| Regulated work (finance · health · insurance) | The compliance category in 5 as its own section, citing the law with the date checked | none |

## Figures

An SRS with no figures makes each reader imagine a different picture.

| Which figure | Draw with |
|---|---|
| Every figure in the SRS itself (overview · flowchart · sequence · ER · state), whether delivered as markdown, .docx or PDF | `diagrams` (sharp image files, placement under your own control, source files kept in the repo so git can track them) |
| Quick figures in a README · PR · code note, outside the SRS | `diagrams` (Mermaid) |

Every figure in one document uses the same colour theme. Declare the theme at the top per `design-gate/polished-document-style` section "ธีมของเอกสาร" (Document theme); every tool reads values from that one place.

Minimum figures:

| Section | Figure |
|---|---|
| 2 System overview | C4 level 1 (who the system talks to) |
| 2 Users | Table of roles and permissions |
| 3 Functional requirements | Work-flow chart of the main process |
| 3 Complex processes | Sequence diagram |
| 6 Data | ER diagram + state diagram of the main document |

## Bilingual documents

- Choose 1 main language and put the other in brackets or a 2nd column; never switch back and forth.
- First time a technical term appears, write Thai (full English name: abbreviation), for example ปัญญาประดิษฐ์ (Artificial Intelligence: AI), per the rule "Thai documents" in `human-writing/spell-out-abbreviations`. Afterwards use the Thai or the abbreviation, one way through the document.
- Thai text: `human-writing` `references/thai-grammar.md` section 4, the business register.
- Field names, API names, and status names in the database are always English even if the document is Thai; otherwise people translate them differently when writing code.
- Complete the glossary in section 1.3: Thai term · English term · meaning · name in the system.
- Fonts and page layout of the Word file: `document-design`.

## Anti-patterns

- Pasting meeting notes in as requirements (different form, different level of detail).
- Putting already-designed screens into the SRS (screen sketches belong in the FSD).
- Non-functional requirements written together as one paragraph; split into items with IDs.
- No version number and revision history.
- Sending a Word file with the default look (see `document-design`).
- Every item "Must", no "out of scope" section, vague items, invented numbers, reused IDs: covered by the rules in `SKILL.md`.

## Other skills to use together

`design-gate/polished-document-style` (markdown while drafting) · `fsd-writing.md` (detail a developer can start from) · `user-story-writer.md` (break into stories) · `qa-docs` (turn requirements into test cases) · `superuser:ground-rules` (cut unneeded content) · `slide-deck` (present to executives).


## reference: user-story-writer.md

<!-- merged from skill `user-story-writer` on 2026-11-27 · description was: Use when writing user stories with acceptance criteria -->
# User Story Writer

## Contents

- [When to use this skill](#when-to-use-this-skill)
- [Workflow](#workflow)
- [Which file to write to](#which-file-to-write-to)
- [When starting from interview notes](#when-starting-from-interview-notes)
- [INVEST Checklist (check before sending)](#invest-checklist-check-before-sending)
- [Output Template](#output-template)
- [Example](#example)
- [Prohibitions](#prohibitions)
- [How the document looks](#how-the-document-looks)
- [References](#references)

## When to use this skill

- The user asks for a new user story
- A requirement arrives as long text and must be split into stories
- You must write acceptance criteria
- You must review or refine an existing user story that is unclear

Do not use when: you need a full requirements document → `srs-writing.md` · a screen spec → `fsd-writing.md` · writing test cases → `qa-docs`

## Workflow

1. **Collect complete information** before writing. Ask if anything is missing:
   - Who is the user (persona/role)
   - What do they want to do
   - Why (business value)
   - Are there any constraints or business rules

2. **Write the user story in this format**:
   ```
   As a <type of user>
   I want <some goal>
   So that <some reason / business value>
   ```

3. **Write the acceptance criteria (AC)** in Given-When-Then form:
   ```
   Given <precondition>
   When <action>
   Then <expected result>
   ```
   - At least 1 happy path
   - At least 1 edge case / error case

4. **Add extra metadata**:
   - Priority (High/Medium/Low)
   - Story Points — use Fibonacci: 1, 2, 3, 5, 8, 13 · **the developers or the team estimate** · the story author (for example `business-analyst`) leaves it blank, or enters a proposed value with `(เสนอ · รอทีมประเมิน)` (proposed · awaiting team estimate)
   - Dependencies (if any)

5. **Save to a file** — see the next section. A story that exists only in chat counts as not yet written.

## Which file to write to

Every story lives in the single file **`docs/USER-STORIES.md`**, starting from the template [assets/user-stories.md](../assets/user-stories.md)

- **Always read the file before writing.** If it exists, continue the ID numbering from the last one, and edit an existing story in place instead of creating a duplicate.
- **Never reuse an ID.** For a story that is dropped, change its status to Dropped and do not delete it.
- **The index table at the top must always match the content.** When you add or change a story, update its table row in the same round. `/sprint-plan` reads from this table.
- **The reference column** holds the story's source, such as a requirement in the Software Requirements Specification (SRS) (`REQ-xxx`), a business rule (`BR-xxx`) or a change request (`CR-xxx`), so it can be traced back.
- **When you change the AC of a story that has started or finished (In sprint or Done)**, record it in the change history section at the end of the file. Then search `qa/` for test cases that cite that `US-xxx, ACn`, and put their names in the "test cases to fix" cell. Do not edit the Quality Assurance (QA) team's files yourself.
- **Over 30 stories, or several epics worked by separate teams:** move the content to `docs/stories/<epic>.md`. The index table stays in `docs/USER-STORIES.md` only.

## When starting from interview notes

- **Cover everyone who spoke.** Go person by person. Every person needs at least 1 story, or a reason why there is none.
- **Never drop statements that contradict each other.** Write the story that respects the shop's rule first, then raise the conflict as a question. (Example from that job: the shop forbids storing customers' face photos, but customers want to upload selfies → the story analyzes on the device without storing, then asks the shop whether it accepts.)
- **Close the file with a section "คำถามที่ยังไม่ชัด" (open questions).** Every item has a number, the proposed options and the story it blocks.
- **Users nobody mentioned.** The shop owner always needs their own story (for example, mark a service as finished). Anything the builders added on their own that nobody asked for (an admin page · an owner account) goes in a list "ระบบมีแต่ร้านไม่ได้ขอ" (things the system has that the shop did not ask for), and you ask back whether the shop accepts it. Never leave it to be treated as agreed.

## INVEST Checklist (check before sending)

Every story must meet these criteria:

- [ ] **I**ndependent — does not depend on another story
- [ ] **N**egotiable — open to discussion of details
- [ ] **V**aluable — has clear business value
- [ ] **E**stimable — effort can be estimated
- [ ] **S**mall — small enough to finish within 1 sprint
- [ ] **T**estable — can be tested

## Output Template

```markdown
## US-XXX: <short title>

**Story**
As a <role>
I want <goal>
So that <value>

**Acceptance Criteria**

AC1: <scenario name>
- Given <context>
- When <action>
- Then <result>

AC2: <scenario name>
- Given ...
- When ...
- Then ...

**Priority:** High | Medium | Low
**Story Points:** X
**Blocked by:** US-YYY (a story that must finish before this one can start) · none → write `None (เริ่มได้ทันที)`
**Notes:** extra information / business rules
```

**List in Blocked by only real blockers**. Story A blocks B when B cannot start until A is done (it needs A's table, API or screen), not merely when A "should come first". Order `USER-STORIES.md` so a blocker comes before the story it blocks. The team or agent picks work from the set "every story whose blockers are all done", which is the set that can run in parallel. If you use a real tracker (GitHub · Linear), use its blocking relationship, not only text in the description.

## Example

See the full example at [`examples/login-story.md`](examples/login-story.md)

## Prohibitions

- Do not write a technical solution in a story (for example "use JWT")
- Do not write UI detail (for example "blue button") — the designer decides
- Do not use plain "user". Name a specific role (admin, customer, guest).
- Do not write a story bigger than 13 points — split it

---

## How the document looks

This skill decides **what content the document needs**, not **how it looks**.
Load the skill that matches the destination before you start writing, not after you finish:

| Delivered as | Load |
|---|---|
| Markdown that people read (repo · wiki · tracker) | `design-gate/polished-document-style` |
| A `.docx` / `.pptx` / PDF that stakeholders sign off | `document-design` |
| Needs a picture to be understood | `diagrams` (the house style of project documents) |

## References

- [`sources.md`](sources.md) — open to re-check dated figures, prices and rules, and their sources


## reference: worked-examples.md

# Full examples of a use case, screen, state diagram, and business rule

Every example in this file follows one story: cancelling an order. Copy the format and use it right away. The rules for each format are in `SKILL.md`. The Thai text inside the code blocks is sample output for a Thai FSD, so it stays in Thai.

## Use case (item 4)

```markdown
### UC-ORD-010 · ยกเลิกคำสั่งซื้อ

| | |
|---|---|
| **มาจาก** | FR-ORD-040 |
| **ผู้ทำ** | ลูกค้า · เจ้าหน้าที่ฝ่ายขาย |
| **เงื่อนไขก่อนเริ่ม** | เข้าสู่ระบบแล้ว · คำสั่งซื้ออยู่ในสถานะ `confirmed` |
| **ผลเมื่อสำเร็จ** | คำสั่งซื้อเป็น `cancelled` · คืนจำนวนสินค้าเข้าคลัง · ส่งอีเมลแจ้ง |
| **ความถี่** | ประมาณ 30 ครั้งต่อวัน |

**ขั้นตอนหลัก**

| # | ผู้ทำ | การกระทำ | ระบบทำอะไรต่อ |
|:--:|---|---|---|
| 1 | ลูกค้า | เปิดหน้ารายละเอียดคำสั่งซื้อ | แสดงปุ่ม "ยกเลิก" เฉพาะเมื่อ BR-030 ผ่าน |
| 2 | ลูกค้า | กด "ยกเลิก" | เปิดกล่องยืนยัน พร้อมช่องเหตุผล (บังคับ) |
| 3 | ลูกค้า | เลือกเหตุผล แล้วกดยืนยัน | ตรวจ BR-030 อีกครั้งที่ฝั่งเซิร์ฟเวอร์ |
| 4 | ระบบ | — | เปลี่ยนสถานะ · คืนสต็อก · บันทึกผู้ทำและเวลา · ส่งอีเมล |
| 5 | ระบบ | — | แสดงข้อความสำเร็จ และปุ่มยกเลิกหายไป |

**ทางเลือกอื่น**

| รหัส | แยกที่ขั้น | เงื่อนไข | ผลลัพธ์ |
|---|:--:|---|---|
| 010-A1 | 3 | ผู้ทำเป็นเจ้าหน้าที่ | ข้ามช่องเหตุผล แต่บังคับกรอกหมายเหตุภายใน |

**กรณีผิดพลาด**

| รหัส | เกิดที่ขั้น | สาเหตุ | ผู้ใช้เห็นอะไร | ระบบทำอะไร |
|---|:--:|---|---|---|
| 010-E1 | 3 | มีคนเปลี่ยนสถานะไปก่อนแล้ว | "คำสั่งซื้อนี้ถูกจัดส่งแล้ว ยกเลิกไม่ได้" | ไม่เปลี่ยนอะไร · โหลดหน้าใหม่ |
| 010-E2 | 4 | คืนสต็อกไม่สำเร็จ | "ระบบขัดข้อง กรุณาลองใหม่" + รหัสอ้างอิง | ย้อนกลับทั้งรายการ · บันทึก log ระดับ error |
```

## Screen requirement (item 5)

```markdown
### SC-ORD-020 · หน้ารายละเอียดคำสั่งซื้อ

**เส้นทาง:** `/orders/{id}` · **ใช้ใน:** UC-ORD-010, UC-ORD-020

| ฟิลด์ | ชนิด | บังคับ | กฎตรวจ | ข้อความเมื่อไม่ผ่าน | ค่าเริ่มต้น |
|---|---|:--:|---|---|---|
| เหตุผลที่ยกเลิก | เลือกจากรายการ | ลูกค้า ✓ · เจ้าหน้าที่ ✗ (010-A1) | ต้องเป็นค่าในรายการ BR-031 | "กรุณาเลือกเหตุผล" | — |
| หมายเหตุภายใน | ข้อความยาว | เจ้าหน้าที่ ✓ · ลูกค้าไม่เห็นช่องนี้ | ไม่เกิน 500 ตัวอักษร | "กรุณากรอกหมายเหตุ" · "หมายเหตุยาวเกิน 500 ตัวอักษร" | ว่าง |
```

## State transition table (item 6)

| From | To | Who can do it | Condition | Side effects |
|---|---|---|---|---|
| `draft` | `confirmed` | Customer | At least 1 item · complete address | Deduct stock · send email |
| `confirmed` | `cancelled` | Customer · staff | BR-030 | Return stock · send email |
| `confirmed` | `shipped` | Warehouse staff | Has a tracking number | Send SMS |
| `shipped` | `cancelled` | — | **Not allowed** | — |

## Business rules (item 7)

```markdown
**BR-030 · ยกเลิกคำสั่งซื้อได้เมื่อไหร่**
ยกเลิกได้เมื่อสถานะเป็น `confirmed` และยังไม่เกิน 24 ชั่วโมงนับจากเวลายืนยัน
เจ้าหน้าที่ระดับหัวหน้าขึ้นไปยกเลิกได้โดยไม่จำกัดเวลา แต่ต้องกรอกหมายเหตุ
**ที่มา:** นโยบายคืนเงิน ฉบับ 2026-03 ข้อ 4.2

**BR-031 · เหตุผลที่ลูกค้าเลือกได้ตอนยกเลิก**
สั่งผิดรายการ · ได้ราคาที่ถูกกว่า · รอนานเกินไป · ไม่ต้องการแล้ว · อื่น ๆ
ผู้ดูแลระบบแก้รายการนี้ได้ในหน้าตั้งค่า โดยไม่ต้องแก้โค้ด
**ที่มา:** นโยบายคืนเงิน ฉบับ 2026-03 ข้อ 4.3 `(รอยืนยัน)`
```


---

# skill: stack-dotnet

Use when writing or fixing C# and .NET code

# stack-dotnet — write C# that builds clean, passes tests, and avoids the usual traps

Use whenever the work touches C# code of any kind: ASP.NET Core (Web API · Model-View-Controller (MVC) · minimal API) · Entity Framework (EF) Core · ASP.NET MVC 5 on .NET Framework 4.x that is still maintained.

---

## 1 · Start: read the version first, then run the same commands every time

- Find the Software Development Kit (SDK) version in `global.json`, and the target version in `<TargetFramework>` in `*.csproj` or `Directory.Build.props`.
- Versions (last checked 2026-11-30 · source: https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core): `net10.0` is the current Long Term Support (LTS) release, supported until 2028-11-14 · `net11.0` is a Standard Term Support (STS) release · `net8.0` and `net9.0` went out of support on 2026-11-10 and get no more security patches · if a repo still targets 8 or 9, tell the owner it is unsupported and propose moving to `net10.0` as its own task; do not upgrade on your own mid-task · recheck this page before relying on it.
- If you find `net48` or `v4.x` in `<TargetFrameworkVersion>`, it is .NET Framework, so use the legacy commands below.

| Step | .NET (Core) 8+ | .NET Framework 4.x (Windows) |
|---|---|---|
| Restore packages | `dotnet restore` | `msbuild App.sln -t:restore` or `nuget restore App.sln` |
| build | `dotnet build -warnaserror` (or per the repo's policy) | `msbuild App.sln -p:Configuration=Release` |
| Run all tests | `dotnet test` | `vstest.console.exe Tests/bin/Release/App.Tests.dll` |
| Format | `dotnet format --verify-no-changes` | Per `.editorconfig` in Visual Studio |

Run a single test:

```bash
dotnet test --filter "FullyQualifiedName~OrderServiceTests.Cancel"   # VSTest (default)
dotnet test --filter-method "*Cancel_*"                               # xUnit v3 on Microsoft Testing Platform (MTP)
vstest.console.exe App.Tests.dll /TestCaseFilter:"FullyQualifiedName~Cancel"   # .NET Framework
```

- A full test run prints a long log. Append `2>&1 | tail -40` to see only the summary and the failed tests.
- If the repo sets MTP in `global.json` (`"test": { "runner": "Microsoft.Testing.Platform" }`), use the `--filter-*` form on the 2nd line.
- `msbuild` and `vstest.console.exe` live in Visual Studio or Build Tools. Open them through Developer PowerShell. A Linux machine cannot build a .NET Framework web project, so say plainly that it has not been built.

## 2 · Structure and patterns

Set this once in `Directory.Build.props` for every project in the solution:

```xml
<PropertyGroup>
  <Nullable>enable</Nullable>
  <ImplicitUsings>enable</ImplicitUsings>
  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  <AnalysisLevel>latest-recommended</AnalysisLevel>
  <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
</PropertyGroup>
```

- If an old repo has hundreds of warnings, do not switch on `TreatWarningsAsErrors` for the whole solution in one task. Turn it on only for new projects, and add no new warnings.
- Organise folders by feature (`Features/Orders/...`) per `code-craft`, but if the repo already uses `Controllers/ Services/`, follow the existing layout.
- Use file-scoped namespaces (`namespace App.Orders;`), make Data Transfer Objects (DTO) a `record`, and never return an EF entity straight out of an API.
- Async all the way: a method that waits on I/O takes `CancellationToken ct` and passes it down every layer to EF and `HttpClient`.
- Choose minimal API or controllers to match what the repo uses. Do not mix them within one feature.

Service lifetimes in Dependency Injection (DI):

| Lifetime | Use for | Never |
|---|---|---|
| Singleton | Stateless things · caches · `TimeProvider` | Take a Scoped service in the constructor (`DbContext` would live across requests) |
| Scoped | `DbContext` · services that use per-request data | Call it from a `BackgroundService` directly (use `IServiceScopeFactory.CreateScope()` instead) |
| Transient | Light, stateless things | Hold a resource that needs disposing and hand it to a singleton |

Use the options pattern for config values, and validate them at app start:

```csharp
builder.Services.AddOptions<SmtpOptions>()
    .BindConfiguration("Smtp")
    .ValidateDataAnnotations()
    .ValidateOnStart();
```

An outcome that is "unsuccessful but expected" (not found · duplicate · out of stock) is returned as a value (a `Result<T>` record with `IsSuccess`, `Value`, `Error`, `Code`), not thrown. Keep exceptions for what the code does not expect. Use one code → status mapping for the whole system, then emit `ProblemDetails`. If the repo already has `FluentResults` or `ErrorOr`, use that one and do not add a second record on top. Code: [`references/patterns.md`](references/patterns.md).

**4 checks for a new type**: (1) hide the internals: use a `record` whose constructor is `private` and give it a `Create` factory (2) the rules live in the type, so an invalid value cannot be built (3) validate once, in the constructor or factory (4) expose no setter: use `init` or a `readonly record struct`

## 3 · EF Core

| Topic | Do this |
|---|---|
| Read-only | `AsNoTracking()` · fetch only the columns you use with `Select(o => new OrderDto(...))` |
| N+1 | Never loop and query inside the loop. Use `Include` or a projection. If you `Include` several collections, add `AsSplitQuery()` |
| Update or delete many rows | Use `ExecuteUpdateAsync` / `ExecuteDeleteAsync`, do not load and edit one by one, but note these commands bypass the change tracker |
| migration | Read the SQL every time: `dotnet ef migrations script --idempotent -o migrate.sql` |
| production | Never `EnsureCreated()`, and never `Database.Migrate()` at app start when several instances start together. Run the script at deploy time instead |
| Concurrent edits | Use `[Timestamp] byte[] RowVersion` (SQL Server) or `IsConcurrencyToken()`, then catch `DbUpdateConcurrencyException` to tell the user |
| Time | Always store UTC, and PostgreSQL (Npgsql) requires `DateTimeKind.Utc` for `timestamptz` |

Look at the SQL EF really generates before handing over:

```csharp
var sql = db.Orders.Where(o => o.Status == Status.Open).ToQueryString();
// or in Development
options.LogTo(Console.WriteLine, LogLevel.Information).EnableSensitiveDataLogging();
```

Use `EnableSensitiveDataLogging` on dev machines only. For schema and indexes, follow `database-design`.

## 4 · Common traps

| Trap | What happens | Do this instead |
|---|---|---|
| `async void` | An exception crashes the process and cannot be caught | Use `async Task`, except for UI event handlers |
| `.Result` · `.Wait()` · `GetAwaiter().GetResult()` | MVC 5 deadlocks · Core eats threads until the app slows | Use `async Task<ActionResult>` all the way, and `ConfigureAwait(false)` in libraries |
| `new HttpClient()` every time | Sockets run out and DNS never refreshes | Use `IHttpClientFactory` or a typed client; on .NET Framework use `static readonly HttpClient` |
| Forgetting to dispose | Connections and files stay open | `using var` · `await using` for `IAsyncDisposable` |
| Building SQL by string concatenation | SQL injection | LINQ · `FromSql($"...{id}")` (it parameterises for you) · Dapper with `new { id }` · never `FromSqlRaw` with a string you built |
| Parsing or formatting with the machine's culture | A `th-TH` machine uses the Buddhist calendar, so the year comes out as 2569 and parsing "2026-01-05" gives a year wrong by 543 | Store and parse with `CultureInfo.InvariantCulture` · show Buddhist Era years only when displaying, per `i18n-and-locale` |
| Money as `double` | 0.1 + 0.2 ≠ 0.3 | Use `decimal` and state the column as `decimal(18,2)` explicitly |
| `DateTime.Now` | Cannot be tested, and time drifts with the server | Use `TimeProvider` through DI and `FakeTimeProvider` in tests |
| Thai time | The server runs in UTC | `TimeZoneInfo.FindSystemTimeZoneById("Asia/Bangkok")`; on .NET Framework on Windows use `"SE Asia Standard Time"` |
| An array or string ≥ 85,000 bytes | Lands on the Large Object Heap (LOH) and burdens the memory garbage collector (GC) | Stream the data · `ArrayPool<T>` · `IAsyncEnumerable<T>` for long lists |
| A container memory limit | The GC sizes its heap from the limit (75% by default), and Alpine, distroless and chiseled images need `InvariantGlobalization=true` | Set `DOTNET_GCHeapHardLimit` or `GCConserveMemory` if needed; table in `infra-and-deploy` `references/runtime-memory-settings.md` |
| `$"..."` in a log call | Cannot search by field, and builds the string even when the log level is off | Message template: `log.LogInformation("Order {OrderId} paid", id)`; for other formats see `errors-and-logs` |

For where to catch exceptions and how to retry, see `errors-and-logs`. In ASP.NET Core, use `IExceptionHandler` + `AddProblemDetails()` in one place.

## 5 · Tests

- Use the framework the repo already has. For a new project use xUnit (v3 for .NET 8+), per `test-automation`.
- FluentAssertions from v8 onward needs a paid licence for commercial use, while v7 is still free (Apache 2.0). In a new project use xUnit's asserts or AwesomeAssertions (a free fork). If the repo already uses v8, ask the owner about the licence.
- Test names: `Method_Condition_Result`, for example `Cancel_WhenAlreadyShipped_Throws`
- For new logic or a bug, write a failing test first, then fix it until green, and a bug needs a test that reproduces the real symptom.
- Test a whole API path with `WebApplicationFactory<Program>`. If the test cannot see `Program`, add `public partial class Program;`.
- For a real database use Testcontainers (`Testcontainers.MsSql` · `Testcontainers.PostgreSql`). Never use EF InMemory in place of a real database, because it does not check constraints and translates SQL differently.

For the full xUnit setup and a `WebApplicationFactory` example, see [`test-automation/references/per-stack.md`](../test-automation/references/per-stack.md#net--xunit)

## 6 · .NET-specific security

| Topic | ASP.NET Core | MVC 5 (.NET Framework) |
|---|---|---|
| Cross-Site Request Forgery (CSRF) | For MVC add `AutoValidateAntiforgeryToken` as a global filter; Razor Pages check it themselves | `@Html.AntiForgeryToken()` + `[ValidateAntiForgeryToken]` on every POST |
| Login required by default | Set `FallbackPolicy` to `RequireAuthenticatedUser()`, then add `[AllowAnonymous]` one place at a time on pages open to everyone | `GlobalFilters.Filters.Add(new AuthorizeAttribute())` |
| Extra fields posted (over-posting) | Bind into a DTO that holds only the editable fields | Use a separate view model, never bind the entity directly |
| Output | Razor encodes for you, but never use `Html.Raw` on user data | The same, and beware `MvcHtmlString` |
| Data Protection keys | With several instances or containers, keep the keys in one shared place (`PersistKeysToDbContext` or a file share), or cookies break on every restart | The same `machineKey` in `web.config` on every machine |
| secret | dev: `dotnet user-secrets set "Db:Password" "..."` · prod: environment variable or secret store | Keep a separate `web.config` transform and never commit real values |

- A committed `appsettings.json` or `web.config` must not hold passwords, real connection strings or API keys. For storing secrets, see `web-service-essentials`.
- For input validation · uploads · encryption, see `security-gate`.

## 7 · Check before sending

- [ ] `dotnet build -warnaserror` gives 0 warnings (or, in an old repo, adds no warnings over before)
- [ ] `dotnet test` all pass, and the report says how many passed out of how many (long output → `> _to_delete/test.txt 2>&1`, then `tail -20`)
- [ ] `dotnet format --verify-no-changes` finds nothing to fix
- [ ] New behaviour has a test that was red before the fix
- [ ] No new `.Result` · `.Wait()` · `async void`: `grep -rnE "\.Result\b|\.Wait\(\)|async void" --include=*.cs`
- [ ] For any query you changed, you looked at the real SQL and there is no N+1
- [ ] The migration has an `--idempotent` script, you read it, and it has no unintended `DROP`
- [ ] If you cannot build .NET Framework on this machine, write in the report that it was not built. Do not say it passed.

## References

- [`references/patterns.md`](references/patterns.md) — open when writing a `Result<T>` or a validated value type (Thai national ID example, not compiled)
- [`references/desktop-wpf-winui.md`](references/desktop-wpf-winui.md) — open for a WPF or WinUI 3 app: MVVM, dispatcher and threading, hand-off to packaging
- [`references/framework-to-modern-dotnet.md`](references/framework-to-modern-dotnet.md) — open when a repo is on .NET Framework 4.x and the owner asks about support status or moving to modern .NET


## reference: desktop-wpf-winui.md

# WPF and WinUI 3 app code · stack-dotnet

Open when writing or fixing code in a Windows Presentation Foundation (WPF) or WinUI 3 app. Screen look and layout: `ui-craft/parts/windows-app-design/`. Packaging, signing, updates: [`cicd-and-release/references/windows-packaging.md`](../../cicd-and-release/references/windows-packaging.md). Not built or run on Windows when written (2026-12-10): say "not built" in your report for anything you did not run. WinForms is out of scope here.

## Pick one: read the project file first

| Look for | Means | Rule |
|---|---|---|
| `<UseWPF>true</UseWPF>` · `net8.0-windows` or newer | WPF on modern .NET | Keep it. Do not move to WinUI 3 on your own: that is a rewrite of every view |
| `<TargetFramework>net48</TargetFramework>` · `App.config` | WPF on .NET Framework | Maintained as is; a move is its own task: [`framework-to-modern-dotnet.md`](framework-to-modern-dotnet.md) |
| `<UseWinUI>true</UseWinUI>` · `Microsoft.WindowsAppSDK` package | WinUI 3 (Windows App SDK) | Packaged (MSIX) or unpackaged; the choice changes APIs such as notifications and file access |
| New app, no constraint | Ask which one the owner needs; default WPF for line-of-business, WinUI 3 for a modern-look app | Write the choice and the reason in the plan (`architecture` ADR if it is a team call) |

## MVVM (Model-View-ViewModel)

- View (XAML) binds to a ViewModel; the ViewModel knows nothing about controls, windows or dialogs. Code-behind holds only view work (focus, animation).
- Use `CommunityToolkit.Mvvm` unless the repo has another: `[ObservableProperty]` for properties, `[RelayCommand]` for commands (async methods become `AsyncRelayCommand` and disable the button while running).
- Open a dialog or navigate through an interface (`IDialogService`, `INavigationService`) registered in DI, so a ViewModel can be unit tested without a window.
- Compiled bindings `{x:Bind}` (WinUI 3) are checked at build time and are one-time by default: add `Mode=OneWay` or `TwoWay` when the value changes. WPF `{Binding}` fails silently: watch the Output window for `BindingExpression path error`.
- Lists shown in the UI use `ObservableCollection<T>`; replacing the whole list needs a property-changed notification.

## Threading and the dispatcher

| Rule | Why |
|---|---|
| Controls and bound collections are touched only on the UI thread | Other threads throw `InvalidOperationException` (WPF) or a `COMException` (WinUI 3) |
| `await` on the UI thread comes back to the UI thread; keep the default context there | `ConfigureAwait(false)` inside a ViewModel moves the next line off the UI thread |
| Work that takes more than about 50 ms goes through `await Task.Run(...)` with a `CancellationToken` | A frozen window is the most reported desktop bug |
| From a background thread: WPF `Application.Current.Dispatcher.InvokeAsync(...)` · WinUI 3 `DispatcherQueue.TryEnqueue(...)` (take the queue from the window or page, not from `Window.Current`, which does not exist in WinUI 3) | The two frameworks use different types |
| Never `.Result` or `.Wait()` on the UI thread | Deadlock; same trap as section 4 of `SKILL.md` |
| `async void` only for event handlers | A command should be `async Task` through `[RelayCommand]` |

Progress and results from a background job: `IProgress<T>` created on the UI thread posts back by itself.

## Lifecycle and leaks

- Use the generic host (`Host.CreateApplicationBuilder`) for DI, options and logging; register windows and ViewModels there. Dispose subscriptions when a view closes.
- A long-lived object holding an event handler to a short-lived view keeps the view in memory: unsubscribe, or use `WeakReferenceMessenger` from the toolkit.
- Settings and files go in `%LocalAppData%\<AppName>`, never beside the exe (a packaged app's install folder is read-only).

## Tests

- ViewModels and services: plain xUnit, no UI. Fake the dispatcher behind an interface if the ViewModel needs it.
- Screens: UI Automation (`AutomationId` on controls) with FlaUI or WinAppDriver; the same ids serve accessibility, see `ui-craft`.

## Before sending

- [ ] No `.Result`, `.Wait()`, or UI access from `Task.Run` (grep `Task.Run` blocks for control names)
- [ ] The window stays responsive during the longest action, cancel works
- [ ] ViewModel has a test that needs no window
- [ ] Not built on Windows here? The report says so


## reference: framework-to-modern-dotnet.md

# Moving off .NET Framework 4.8 · stack-dotnet

Open when a repo targets `net48` (or any `v4.x`) and the owner asks to modernise it, or asks "is it still supported". Do not start a move uninvited: it is its own task (see `SKILL.md` section 1). For the general pattern see [`architecture/references/advanced-patterns.md`](../../architecture/references/advanced-patterns.md) Pattern 8; for code with no spec see `legacy-spec-recovery`.

## Support status (checked 2026-12-18)

- .NET Framework 4.8 and 4.8.1 have no end date of their own. Each is a Windows component and follows the lifecycle of the Windows version it runs on. Source: https://learn.microsoft.com/en-us/lifecycle/faq/dotnet-framework and https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework (both opened 2026-12-18; the product page lists no end date for 4.8 or 4.8.1).
- So the real deadline is the Windows Server or client version under the app: look it up at https://aka.ms/lifecycle/search. For a given server, write `(รอยืนยัน · ภายนอก: end-of-support date of <Windows version>)` until you have opened it.
- .NET Framework gets security and reliability fixes only: no new language or runtime features, and new libraries drop it. That is the reason to move, not a support deadline.
- Older 4.x: 4.6.2 support ends 2027-01-12 and it is out of support after that day. The product page above shows the end as "1/13/2027 6:59:59 AM", the same one-day-later form it uses for 4.5.2 to 4.6.1, which it says "retired on April 26, 2022". A repo on those must reach 4.8 first, an in-place update.
- Re-open both pages before quoting these lines to anyone.

## Is it worth moving? Decide with the owner's facts

| Condition | Lean |
|---|---|
| App is stable, rarely changed, runs on a supported Windows | Stay on 4.8; move only the parts you change |
| You need a library that dropped .NET Framework, containers, Linux hosting, or faster builds | Move |
| Depends on Web Forms, WCF server, `System.Web` heavily, or Windows-only COM | Move in slices; some parts need a rewrite (see traps) |
| The Windows version under it nears end of support | Move, or upgrade the OS and stay |

## Steps

1. **Inventory.** List projects, target versions, NuGet packages, and what each uses (`System.Web`, WCF, `app.config`, COM, GAC). Get an incompatibility report from the tooling below (analysis only). Nothing changed yet.
2. **Make it testable.** Add tests around the paths you will move (characterisation tests: record what it does now). No tests, no move.
3. **Lift shared code.** Convert class libraries to SDK-style `.csproj` and multi-target `net48;net10.0` (or `netstandard2.0` where a library must serve both). Libraries move first because both worlds can use them.
4. **Move the edge, slice by slice (strangler fig).**
   - ASP.NET MVC 5 / Web API: put an ASP.NET Core app in front, using YARP or the incremental migration support (`System.Web` adapters); the new app serves migrated routes and forwards the rest to the old one. Move one feature at a time, with its tests.
   - WPF / WinForms: upgrade the project in place or side by side; UI code mostly carries over, see [`desktop-wpf-winui.md`](desktop-wpf-winui.md).
   - Services (WCF): replace by an HTTP API or gRPC; CoreWCF only when clients cannot change.
5. **Cut over.** Route 100 percent of a slice, watch error rate for an agreed period, then delete the old slice. Keep a way back (flag or proxy rule) until then.
6. **Retire the old app** when no route points to it; remove `net48` targets.

## Tooling (checked 2026-12-10)

- .NET Upgrade Assistant is **officially deprecated**; Microsoft points to the GitHub Copilot modernization chat agent in Visual Studio 2026 or Visual Studio 2022 17.14.16 or later. Source: https://learn.microsoft.com/en-us/dotnet/core/porting/upgrade-assistant-overview (updated 2026-11-30, opened 2026-12-10). It lists in-place, side-by-side and side-by-side incremental modes for ASP.NET, WPF, WinForms and class libraries.
- Treat any tool output as a draft: build, run the tests, and read the diff. A tool run is not a migration.
- Not run on a real solution when this was written: say "not tried" for steps you did not execute.

## Traps

| Trap | Do this |
|---|---|
| `System.Web`, `HttpContext.Current`, `Global.asax`, `web.config` modules | No equivalent in ASP.NET Core: rebuild as middleware and `IOptions`; use the `System.Web` adapters only as a bridge |
| `Newtonsoft.Json` behaviour differences, `DateTime` defaults | Keep Newtonsoft during the move if outputs must not change; test serialised output |
| Entity Framework 6 | EF Core differs (lazy loading, some mappings); move per feature, compare generated SQL |
| Packages with no modern version | Find a maintained alternative or wrap it behind an interface; do not leave a hidden `net48` dependency |
| Big-bang rewrite | Avoid; it ships nothing for months. Slices ship each time |
| Session or auth cookies shared by old and new apps | Share the data protection keys and cookie name, or users are logged out at every switch |


## reference: patterns.md

# C# patterns · stack-dotnet

## Result<T> for expected failures

```csharp
public sealed record Result<T>(bool IsSuccess, T? Value, string? Error, string? Code)
{
    public static Result<T> Ok(T value) => new(true, value, null, null);
    public static Result<T> Fail(string error, string? code = null) => new(false, default, error, code);
}

// service
return stock < qty ? Result<Order>.Fail("สต็อกไม่พอ", "OUT_OF_STOCK") : Result<Order>.Ok(order);

// endpoint — one code → status mapping for the whole system, then emit ProblemDetails
return r.IsSuccess ? Results.Ok(r.Value) : Results.Problem(r.Error, statusCode: r.Code switch { "NOT_FOUND" => 404, "OUT_OF_STOCK" => 409, _ => 400 });
```

## Value type with private constructor (Thai national ID)

```csharp
// Thai national ID: 13 digits + check digit · money in satang (long), never double
public readonly record struct ThaiNationalId
{
    public string Value { get; }
    private ThaiNationalId(string v) => Value = v;
    public static ThaiNationalId? Create(string s)
    {
        if (s.Length != 13 || !s.All(char.IsAsciiDigit)) return null;
        var sum = s.Take(12).Select((c, i) => (c - '0') * (13 - i)).Sum();
        return (11 - sum % 11) % 10 == s[12] - '0' ? new ThaiNationalId(s) : null;
    }
}
```
(This C# example has not been compiled · the check-digit formula is the same as in the TypeScript example that has been run)


---

# skill: stack-typescript

Use when writing or reviewing TypeScript code

# stack-typescript — TypeScript the team can read easily and that is hard to break

> **One rule:** let the compiler catch bugs instead of people. `tsc` passing with 0 errors does not mean done, but failing means not started.

## Use when
- Writing or reviewing TypeScript in a Node backend (Express · Fastify · NestJS), Angular, or React/Vite code.

Not for: least code → `code-craft` · names and layout → `code-craft` · types and data shape before writing → `code-craft` · browser tests → `test-automation` · screens and tokens → `ui-craft` part `web-app-design`

## Steps
1. Look at the repo before the first command. Use the package manager its lockfile shows (`package-lock.json` · `pnpm-lock.yaml` · `yarn.lock`), never 2 lockfiles. Follow `.nvmrc` or `engines` for Node; if absent use the latest Long Term Support (LTS), re-checking https://nodejs.org/en/about/previous-releases first (dated notes: `references/sources.md`). Follow the existing module system (`"type"` · `tsconfig` `module`), never mix ESM and CJS. Use an existing `package.json` script before guessing a command.
2. Install and verify with the repo's commands: `npm ci` (pnpm `install --frozen-lockfile` · yarn `install --immutable`) · `npx tsc --noEmit` · `npm run lint && npm test && npm run build 2>&1 | tail -40` · one test: `npx vitest run <file> -t "<name>"`. Angular: `ng test --include=...` and check the bundle size at the end of `ng build`. `npm install <pkg>` changes the lockfile, so commit it in the same round.
3. Write strict TypeScript. Instead of `any` use `unknown` then narrow (`typeof` · `in` · a type guard). Instead of `value!` to silence an error, check `if (!value) throw …` or fix the source type. Instead of `as Order` on outside data, parse with zod (or the repo's library). Instead of several booleans for a state, use a discriminated union. Instead of `const x: Config = {...}` that loses the literal, use `satisfies Config`.
4. Set `tsconfig` `"strict": true` · `noUncheckedIndexedAccess` · `noImplicitOverride`. If an old repo has strict off, turn it on one folder at a time, not for the whole repo in one task. For `enum` vs string union follow the repo; a new repo uses `as const` + union. Keep API types shared by frontend and backend in one place.
5. For types standing for a national ID number, an amount of money or a document number, apply 4 checks: hide the internals (one `parse` function creates values) · put the rules in the type (a rule-breaking value cannot be created) · validate once at the entrance · expose nothing mutable (`readonly` fields, never return an internal array). Examples: `references/examples.md`.
6. Node backend: turn on `@typescript-eslint/no-floating-promises` and `no-misused-promises`; every `async` is `await`ed or has a `.catch` that does something real. Express 4 does not forward `async` handler errors: use Express 5 or wrap (Fastify and NestJS handle it). Parse `process.env` with a schema once at startup and refuse to start on a bad value (`web-service-essentials`). Shut down cleanly: on `SIGTERM` stop accepting requests → wait for pending → close the DB pool, with a force-exit timer (code in `references/examples.md`). Use `stream.pipeline` for large files, never `readFile` them whole. No `fs.*Sync` · heavy `crypto.*Sync` · big loops in a request path. Use parameterized queries (`$1` · `?`) or an ORM, never string-concatenated SQL. Use structured logs per `errors-and-logs`, no `console.log` in a server. Container/serving: set `NODE_OPTIONS=--max-old-space-size` from the container limit (`infra-and-deploy` `references/runtime-memory-settings.md`).
7. Angular: standalone components · `inject()` · `signal`/`computed`/`input()`/`output()` · `OnPush` · `@if`/`@for (x of xs; track x.id)` · lazy routes · `async` pipe/`toSignal`/`takeUntilDestroyed()`. No new NgModule, no `*ngIf`/`*ngFor`, no `BehaviorSubject` state inside a component, no `subscribe` without unsubscribing. Keep logic in `computed`, never call a heavy function in a binding. Never use `DomSanitizer.bypassSecurityTrust*` on user data (if truly needed, comment why it is safe). In an old repo (v14–19) follow its style and do not migrate inside a feature task; propose migration separately. Full table, React/Vite notes and v22 facts: `references/angular.md`. For speed work on a React or Next.js repo read Vercel `react-best-practices` live (link in `references/angular.md`); on a conflict with step 3, follow this skill.
8. Avoid the common traps (time zone: store ISO 8601 UTC · money: integer satang · `===` · no shared-object mutation · cancel subscriptions · narrow imports · `Intl.Collator('th')` for Thai sorting · schema-parse `JSON.parse` at the edge): `references/traps.md`.
9. Test with the framework the repo has (Vitest and Angular examples: [`test-automation/references/per-stack.md`](../test-automation/references/per-stack.md#node--typescript--vitest)). HTTP API: `supertest` (Express · NestJS) or `fastify.inject()`, no real port. Angular v21+ CLI uses Vitest, not Karma. For new logic or a bug fix, write a red test first, then fix to green. A snapshot alone is not a test; assert the values that matter. Read a signal directly (`component.unpaid()`); skip `fakeAsync` if nothing is really async.
10. Security: before installing a new package check spelling (typosquat) · download count · maintainer · latest release date, and for an internal scope set the registry in `.npmrc`. Run `npm audit --omit=dev`; commit the lockfile and use `npm ci` in CI. Never use `innerHTML` · `[innerHTML]` · `dangerouslySetInnerHTML` with user data. Cookie login sets `HttpOnly` · `Secure` · `SameSite` and guards against Cross-Site Request Forgery (CSRF: token or `withXsrfConfiguration`). Cross-Origin Resource Sharing (CORS): list origins one by one, never `*` with `credentials`. No secrets in the frontend (`environment.ts` and `VITE_*` are readable by everyone). Security headers: `helmet` · `@fastify/helmet`.

## Check before done
- `tsc --noEmit` 0 errors · lint 0 warnings in the changed files
- The whole test suite passes, and new behaviour has a test that was red before the fix
- No `any` · `as` on external data · new `!` in the diff
- No floating promise and no subscription left uncancelled
- Frontend: bundle size compared before and after; if it grew more than 20 KB (gzip), give the reason in the report
- If the lockfile changed, the new packages were checked per step 10

## References
- [`references/examples.md`](references/examples.md) — open for zod/union code, the branded ID type and the shutdown handler
- [`references/angular.md`](references/angular.md) — open for an Angular or React/Vite task (full do/do-not table, v22 facts)
- [`references/browser-extension-mv3.md`](references/browser-extension-mv3.md) — open for a Chrome extension (service worker lifetime, permissions, store review)
- [`references/traps.md`](references/traps.md) — open when touching dates, money, equality, shared state, imports or sorting
- [`references/sources.md`](references/sources.md) — dated sources (Node LTS status to re-check)
- Also: `security-gate` · `errors-and-logs` · `i18n-and-locale` (Thai dates, Buddhist Era)


## reference: angular.md

# Angular and React notes · stack-typescript

Open when the repo is Angular (or React/Vite/Next.js) and you write or review components, state, forms, HTTP or routes.

The latest is v22 (released 3 Jun 2026 · source: https://angular.dev/reference/releases · checked 22 Oct 2026): new apps are zoneless and `OnPush` is the default, and Signal Forms are production-ready (these last 3 points (รอยืนยัน) — the source page does not state them; check the v22 release notes before citing).

| Topic | Do this | Do not |
|---|---|---|
| component | standalone · `inject()` | create a new NgModule |
| state | `signal` · `computed` · `input()` · `output()` | `BehaviorSubject` for state inside a component |
| change detection | `OnPush` (default in v22) | `Default`/`Eager` without a reason |
| template | `@if` · `@for (x of xs; track x.id)` · `@switch` | `*ngIf` · `*ngFor` (deprecated since v20) |
| form | Signal Forms (v22); an existing repo uses typed reactive forms | `UntypedFormGroup` |
| HTTP | `HttpClient` + functional interceptor (`withInterceptors`) | add the token header one place at a time |
| subscription | `async` pipe · `toSignal` · `takeUntilDestroyed()` | `subscribe` and never unsubscribe |
| route | lazy `loadComponent` · `loadChildren` | import every page in the root route |

- Move logic out of templates into `computed` so a template only displays, and never call a heavy function in a binding.
- Never use `DomSanitizer.bypassSecurityTrust*` on data sent by users. If it is truly needed, comment why it is safe.
- **Old repo (v14–19)**: write in the style the repo already uses, use new features only where that version supports them, and do not migrate the whole repo inside a feature task. If you want to migrate, propose it as a separate task, then use `ng generate @angular/core:control-flow` and Angular's other schematics.
- React or Vite: keep state in the component first · `useEffect` needs a cleanup · list keys are ids, not indexes · client-side env may use only `VITE_*`, and treat it as visible to everyone.
- For a React or Next.js repo where speed must be chased (repeated renders · bundle · waterfall data fetching), pull the rules from Vercel `react-best-practices` and read them live while working: https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices — a link only, no rules copied here, because that repo's licence has not been checked (checked 23 Oct 2026) · a rule that conflicts with item 2 of this skill (strict TS): follow ours.

```ts
export class OrderList {
  private orders = toSignal(inject(OrderApi).list(), { initialValue: [] });
  readonly unpaid = computed(() => this.orders().filter(o => o.status === 'unpaid'));
}
// <ul>@for (o of unpaid(); track o.id) { <li>{{ o.id }}</li> } @empty { <li>ไม่มีรายการค้างจ่าย</li> }</ul>
```


## reference: browser-extension-mv3.md

# Browser extensions — Manifest V3 (Chrome and Chromium browsers)

Use when: building, fixing or submitting a browser extension in TypeScript. Other browsers differ (Firefox and Safari have their own manifest and store rules); this file covers Chrome. Normal TypeScript rules stay in `SKILL.md`.

Facts below checked 2026-12-10 against developer.chrome.com. They change, so reopen the page before a submission.

## 1 · Shape

| Part | Role | Trap |
|---|---|---|
| `manifest.json` (`"manifest_version": 3`) | Declares everything | Type it once and validate it in the build, not by eye |
| Service worker (`background.service_worker`) | Event handler, no DOM, no `window` | Dies when idle; no `localStorage` |
| Content script | Runs in the page, isolated world | Sees the page DOM, not the page's JS variables |
| Popup / options page | Normal HTML + TS | Closes when focus leaves; save state at once |
| Offscreen document | The DOM or audio the worker cannot have | One reason per document; create on demand |

Use a bundler (Vite · esbuild · WXT or similar) with `@types/chrome` and one `tsconfig`; the output must contain every script, because remote scripts are not allowed (section 4).

## 2 · Service worker lifetime

Chrome usually stops the worker after 30 seconds without events or extension API calls. One event or API call that runs over 5 minutes, or a `fetch()` whose response takes over 30 seconds, is cut off. A WebSocket (Chrome 116+) or message traffic on a long-lived port (Chrome 114+) keeps it alive; do not build on tricks.

- Register every listener at the top level, synchronously (`chrome.runtime.onInstalled`, `onMessage`, `alarms.onAlarm`, `action.onClicked`); a listener added inside a callback or after `await` can miss the event that woke the worker.
- Keep no state in globals. Use `chrome.storage.session` (cleared on browser close) or `chrome.storage.local` (kept); both store JSON. For big data use IndexedDB.
- Use `chrome.alarms` for timers, not `setTimeout` or `setInterval` beyond a few seconds.
- A message handler that answers later must `return true` (or return a promise) and the sender must handle "no receiver" errors.
- Test by stopping the worker in `chrome://extensions` (service worker link → DevTools → stop) and repeating the action.

## 3 · Permissions

- `permissions`, `host_permissions`: asked at install; adding one later can disable the extension until the user accepts.
- `optional_permissions`, `optional_host_permissions`: asked at runtime with `chrome.permissions.request`, called from a user action (click). The page checked does not state the user-gesture rule; test it. `(รอยืนยัน · ภายนอก: กฎ user gesture ของ permissions.request)`
- Ask for the least: a named host beats `<all_urls>`; prefer `activeTab` when the user clicks the extension to act on the current tab (verify its scope on the Chrome page before relying on it).
- Do not request what the code does not use; reviewers check that each permission is needed.
- Content Security Policy: no inline script, no `eval`, no `new Function`. Keep the default.

## 4 · Store review

- All logic must be in the submitted package. Forbidden: script tags loading outside code, `eval` of fetched strings, an interpreter for remote commands. Allowed: fetching data, images, a remote config or feature toggle whose logic is already in the package, syncing account data.
- Obfuscation is not allowed; minifying is fine. Keep source maps out of the package, in your repo.
- Review is usually a few days, sometimes weeks; over three weeks pending → contact developer support. Slower for: new developer or extension, dangerous or broad host permissions, big code changes, hard-to-read code.
- Prepare before submitting: a one-sentence single purpose · a plain reason for each permission · a privacy policy if you handle user data · screenshots. Policy details (single purpose, Limited Use of user data) sit on the developer program policies pages. `(รอยืนยัน · ภายนอก: เปิดหน้า Developer Program Policies แล้วตรวจข้อ single purpose และ user data)`
- Publishing and the developer account are owner-only actions: prepare the package and listing text, mark "รออนุมัติ".

## 5 · Check before done

- `tsc --noEmit` 0 errors; build output loads unpacked in Chrome with 0 errors on `chrome://extensions`.
- The main flow still works after stopping the service worker once.
- `manifest.json` lists no permission the code does not use; no remote code, no `eval`.
- Packed zip contains no source maps, `.env`, or test fixtures.

## Sources (checked 2026-12-10)
- https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle
- https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions
- https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements
- https://developer.chrome.com/docs/webstore/review-process


## reference: examples.md

# Code examples and new-type checks · stack-typescript

Open when writing a zod parse, a discriminated union, a branded type for IDs or money, or the graceful-shutdown handler.

## Parse and union

```ts
const Order = z.object({ id: z.uuid(), totalSatang: z.number().int().nonnegative() });
type Order = z.infer<typeof Order>;

type PayResult =
  | { status: 'paid'; receiptId: string }
  | { status: 'failed'; reason: 'declined' | 'timeout' };
// switch (r.status) ครบทุกกรณี · default: const _never: never = r;
```

**4 new-type checks** (idea from the type-design-analyzer of pr-review-toolkit · claude-plugins-official · Apache-2.0 · viewed 2026-11-10). Apply them to types that stand for a national ID number, an amount of money, a document number:

1. **Hide the internals** — users of the type create a value in only one way (a `parse` function) and never edit fields directly.
2. **The rules live in the type** — a value that breaks the rules cannot be created; the rules are not written only in a document.
3. **Check at the entrance** — validate once at creation, and then the whole system can trust the type.
4. **Expose nothing mutable** — `readonly` on every field, and never return an internal array for others to change.

```ts
type ThaiNationalId = string & { readonly __brand: 'ThaiNationalId' };  // 13 หลัก + ตรวจเลขท้าย
const checkDigit = (d: string) => (11 - (d.slice(0, 12).split('').reduce((s, c, i) => s + Number(c) * (13 - i), 0) % 11)) % 10;
const parseNationalId = (s: string): ThaiNationalId | null =>
  /^\d{13}$/.test(s) && checkDigit(s) === Number(s[12]) ? (s as ThaiNationalId) : null;
// จำนวนเงินเก็บเป็นสตางค์ (number เต็ม) ไม่ใช้ float · ตัวอย่างเลข 1234567890121 สร้างขึ้นเอง ไม่ใช่เลขของใคร
```

## Graceful shutdown

```ts
const server = app.listen(port);
process.on('SIGTERM', () => {
  server.close(async () => { await db.end(); process.exit(0); });
  setTimeout(() => process.exit(1), 10_000).unref();
});
```


## reference: sources.md

# Sources · stack-typescript

- Node LTS · https://nodejs.org/en/about/previous-releases · last checked 2026-10-14: LTS is 24 and 22 · 26 is still Current, so do not use it in production until this page lists it as LTS · the next one to expire is 22 (2027-04-30 (รอยืนยัน)) · re-check this page before use · Node 26 will probably become LTS in late Oct 2026 (รอยืนยัน); re-check this line right after that date
- Angular releases · https://angular.dev/reference/releases · checked 22 Oct 2026 (v22 released 3 Jun 2026)
- 4 new-type checks · idea from the type-design-analyzer of pr-review-toolkit · claude-plugins-official · Apache-2.0 · viewed 2026-11-10
- Vercel react-best-practices · https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices · licence not checked (checked 23 Oct 2026) · link only, no rules copied


## reference: traps.md

# Common traps · stack-typescript

Open when the code touches dates and time zones, money, equality, shared objects, subscriptions, large imports, sorting Thai names or JSON parsing.

| Trap | Symptom | Do this |
|---|---|---|
| time and time zone | the date goes back 1 day between 00:00–06:59 Thai time | store and send ISO 8601 in UTC, then display with `Intl.DateTimeFormat('th-TH', { timeZone: 'Asia/Bangkok' })`; for the Buddhist Era year see `i18n-and-locale` |
| money | `0.1 + 0.2 !== 0.3` | store as satang (integer); for tax or currency conversion use the decimal library the repo uses |
| `==` | `'0' == false` is true | always use `===` and turn on eslint `eqeqeq` |
| mutating a shared object | values change by themselves across pages | create a new one with spread · `structuredClone` · `readonly` in the type |
| memory leak | RAM keeps growing | cancel subscriptions · `removeEventListener` · `clearInterval`, and caches need a cap |
| big imports | bundle bloats by hundreds of KB | `import { debounce } from 'lodash-es'`, not all of lodash, and check the bundle after the build |
| sorting Thai names | leading vowels sort wrong | use `new Intl.Collator('th').compare`, not bare `localeCompare` |
| `JSON.parse` without checks | crash deep in the code | parse with a schema at the system edge (item 2) |
