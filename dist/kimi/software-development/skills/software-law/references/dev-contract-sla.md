# Development contract, SLA and limit of liability

Use when: writing or reviewing a software development contract, a maintenance or hosting contract with an SLA (service level agreement), or a limitation-of-liability clause.

Scope, estimate, price, fixed price versus time and material, and change requests are in `product-planning` [`estimate-and-quote.md`](../../product-planning/references/estimate-and-quote.md). The quote is the commercial offer; the contract below turns it into duties. Keep the two consistent: the contract points to the quote's scope list as an annex instead of restating it.

## 1 · Sections of a development contract

| Section | Holds | Tie to |
|---|---|---|
| Parties and definitions | Legal names, who signs, what "deliverable", "acceptance", "defect" mean | — |
| Scope | The quote's deliverable list and exclusions as an annex | `estimate-and-quote` §5 |
| Timeline and milestones | Dates that depend on the client's inputs say so | `estimate-and-quote` §5 |
| Acceptance | Test against agreed criteria; review window in days; silence after the window counts as accepted `(ตัวอย่าง)` | `qa-docs` for acceptance tests |
| Payment | Instalments tied to milestones; late payment and suspension | — |
| Change requests | Written approval before work starts | `estimate-and-quote` §6 |
| Intellectual property | Who owns what, pre-existing materials, open-source | [`code-ownership.md`](code-ownership.md) · [`open-source-in-products.md`](open-source-in-products.md) |
| Confidentiality | Or point to a separate NDA | [`nda.md`](nda.md) |
| Personal data | DPA as an annex if we touch live data | [`pdpa-and-dpa.md`](pdpa-and-dpa.md) |
| Warranty | Bug-fix period after acceptance, what counts as a defect | — |
| Liability | Cap and exclusions, section 3 below | — |
| Termination | For breach, for convenience, what is paid and handed over | — |
| Law and disputes | Thai law, court or arbitration | lawyer decides |

## 2 · SLA (for maintenance, hosting or SaaS)

| Item | Write it as | Note |
|---|---|---|
| Service hours and support channel | e.g. Mon–Fri 09:00–18:00 via ticket `(ตัวอย่าง)` | — |
| Severity levels | P1 system down · P2 major feature broken · P3 minor · P4 question | Define each with an example |
| Response and resolve targets per level | Response time is what you control; "resolve" should be a target, not a promise | — |
| Availability | Percentage per calendar month, how it is measured, what is excluded (planned maintenance, client's own systems, third-party outages) | Monitoring from `incidents-and-monitoring` gives the numbers |
| Service credits | A small share of the monthly fee per missed target, capped, as the client's sole remedy for SLA misses | Keeps SLA misses out of open-ended damages |
| Reporting | Monthly report of incidents and availability | — |

No law sets these numbers; they are a business choice for the owner (`รออนุมัติ`).

## 3 · Limit of liability — what Thai law allows

| Rule | Law | Status |
|---|---|---|
| An agreement made in advance that excludes a debtor's liability for its own fraud or gross negligence is void | Civil and Commercial Code ม.373 | ใช้แล้ว · text checked at [Thai Law Online ม.373](https://www.thailawonline.com/th/thai-civil-code/section-373/) (unofficial) · official text: [Office of the Council of State](https://www.krisdika.go.th/) `(รอยืนยัน · open the Thai text · ลองเปิดทั้งจาก cloud และ built-in browser https://www.krisdika.go.th/ 2026-12-09 ไม่ได้: ใบรับรองไม่ผ่าน; https://www.ocs.go.th/ ลองจาก cloud เท่านั้น)` · ตรวจ 2026-12-09 |
| Unfair contract terms, including limitation clauses, can be cut down by a court to what is fair | Unfair Contract Terms Act B.E. 2540 (พ.ร.บ.ว่าด้วยข้อสัญญาที่ไม่เป็นธรรม) | ใช้แล้ว · [Office of the Council of State](https://www.krisdika.go.th/) · section numbers `(รอยืนยัน)` · ตรวจ 2026-12-09 |

So the clause should:
1. Cap total liability, commonly at the fees paid in the last 12 months `(ตัวอย่าง · business choice)`.
2. Exclude indirect loss (lost profit, lost data beyond the last backup) `(ตัวอย่าง)`.
3. **Not** try to exclude fraud or gross negligence (void under ม.373), and leave out-of-cap any duty the law makes absolute `(รอยืนยัน · lawyer)`.
4. Carve out of the cap what the client will insist on (confidentiality breach, IP infringement claims) only if the owner agrees, since that is where the money is (`รออนุมัติ`).

Sample cap clause `(ตัวอย่าง)`:
> ความรับผิดรวมทั้งหมดของผู้รับจ้างตามสัญญานี้ไม่เกินค่าจ้างที่ผู้ว่าจ้างชำระแล้วในระยะ 12 เดือนก่อนเกิดเหตุ ทั้งนี้ไม่ใช้กับความเสียหายที่เกิดจากกลฉ้อฉลหรือความประมาทเลินเล่ออย่างร้ายแรงของผู้รับจ้าง
