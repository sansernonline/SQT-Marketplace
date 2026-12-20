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
