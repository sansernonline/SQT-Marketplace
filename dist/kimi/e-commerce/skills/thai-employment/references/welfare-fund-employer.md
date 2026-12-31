# Employee Welfare Fund (กองทุนสงเคราะห์ลูกจ้าง) — the employer's duties

General information, not legal advice. The Department of Labour Protection and Welfare (กรมสวัสดิการและคุ้มครองแรงงาน, กสร.) and the Ministry of Labour hotline 1506 have the final say. Facts checked 2026-12-10, start date and rates checked again in news 2026-12-23; sources at the bottom.

Use when: an employer asks whether it must pay into the Employee Welfare Fund, how much to deduct from wages, or what changes in January 2027. The employee's side (what the money becomes, tax) belongs to the `trading-finance` plugin, if installed.

## What it is

A fund under the Labour Protection Act B.E. 2541, section 126, run by กสร. Employees save part of their wage (เงินสะสม), the employer adds the same amount (เงินสมทบ), and the employee gets both back with returns as a lump sum when the job ends (paid within 25 days, per the government page below). It is separate from social security (`social-security-th.md`) and from the Workmen's Compensation Fund (กองทุนเงินทดแทน, employer-only).

## Does the shop have to join? (decide from the owner's facts, never assume)

| The business | Duty |
|---|---|
| Has **10 or more** employees and **no** provident fund (กองทุนสำรองเลี้ยงชีพ) | Must deduct, match and send the money (government page, 6 Aug 2026 (2569)) |
| Has 10 or more employees and **a registered provident fund** | Target group excludes it; check the fund covers every employee group (รอยืนยัน · ภายนอก: กสร. rule on partial coverage) |
| Has 10 or more employees and **its own scheme** that pays employees when they leave or die | Exempt under LPA s.130 paragraph 2, if the scheme meets the ministerial regulation (รอยืนยัน · ภายนอก: กฎกระทรวง setting the criteria for such a scheme) |
| Has fewer than 10 employees | Not in the target group today; recount each month, because crossing 10 starts the duty (รอยืนยัน · ภายนอก: how กสร. counts head-count — per branch or per employer) |

Head-count, provident fund and payroll dates come from the company's own records. Unknown → write the duty as "if the company has 10+ employees and no provident fund ...".

## Start date and rates

| Item | Value | Status |
|---|---|---|
| First collection month | **1 Jan 2027 (2570)**, moved from 1 Oct 2026 (2569) | Reported by news: cabinet took up the draft decree 14 Oct 2026 (2569), and news on the published decree gives 1 Jan 2027 (2570) as the start; indexed in Royal Gazette vol. 143, part 65 ก (22 Oct 2026) (รอยืนยัน · ภายนอก: read section 4 of the decree in the Royal Gazette) |
| Rate, first period | **0.25% of wages** from the employee + **0.25%** from the employer (`1 Jan 2027 – 31 Dec 2031` / `2570–2574`) | Reported by news from the draft ministerial regulation; the rate matches the 6 Aug 2026 (2569) government page (รอยืนยัน · ภายนอก: rate regulation B.E. 2569 in the Royal Gazette) |
| Rate, later period | **0.5%** each side from **1 Jan 2032 (2575)** onward | Step-up date reported by news; the earlier official schedule said 1 Oct 2031 (2574) (รอยืนยัน · ภายนอก: rate regulation B.E. 2569 in the Royal Gazette) |
| Wage cap | none stated on the official page | (รอยืนยัน · ภายนอก: กสร. — is there a ceiling like social security's?) |
| What counts as "wage" | the wage as defined in the Labour Protection Act | Which extras count (overtime, commission, allowances): (รอยืนยัน · ภายนอก: กสร. guidance) |
| Send by | 15th of the following month is reported | (รอยืนยัน · ภายนอก: LPA section 131, whose deadline paragraph did not extract from the Council of State PDF, and the กสร. remittance notice) |
| Late payment | 5% per month on the unpaid amount, counted from the due date; a part-month of 15 days or more counts as a month, less is dropped | LPA section 131 (Council of State text, opened 2026-12-10) |
| Registration and filing | กสร. e-Service | form codes and register-by date (รอยืนยัน · ภายนอก: กสร. e-Service page) |

Never fill a (รอยืนยัน) cell from a blog or an HR software vendor. Those are leads for where to look, not the source.

## Monthly payroll steps (once the duty applies)

1. Confirm the duty from the table above with the owner's head-count and provident fund status, and write the date checked.
2. Per employee: `employee saving = wage × rate` and `employer match = the same amount`. Use the rate from the table only after its status is no longer (รอยืนยัน); until then, show the formula and the rate as "0.25% (รอยืนยัน)". `scripts/payroll.mjs` takes the rate as `welfare_fund_pct` per employee and lowers net pay by it; `other_deductions` is a tax allowance and must not hold it.
3. Show the saving as its own deduction line on the payslip, next to social security and withholding tax; the match is an employer cost, not a deduction.
4. Send both amounts through กสร. e-Service by the due date, and keep the receipt with the month's payroll file.
5. When an employee leaves, tell them the fund pays them directly; the employer files whatever กสร. requires for the exit (รอยืนยัน · ภายนอก: exit form).

Example (labelled, not a promise of the real rate): wage 15,000 × 0.25% = 37.50 baht saved by the employee and 37.50 matched by the employer each month.

## Check before done

- The duty is stated as a condition on head-count and provident fund, not assumed.
- Every rate and date carries its status; (รอยืนยัน) values stay marked.
- The welfare fund is not mixed with social security or the Workmen's Compensation Fund.
- No ID card or bank account numbers in the payroll summary.

## Sources

- [Royal Thai Government: Employee Welfare Fund, target group and rates](https://www.thaigov.go.th/th/news/167291) · page dated 6 Aug 2026 (2569) · checked 2026-12-10 (official; 10+ employees without provident fund, 0.25% each side, lump sum within 25 days; start date there is the old 1 Oct 2026 (2569))
- [Royal Thai Government: cabinet summary 14 Oct 2026 (2569), item on the welfare fund drafts](https://www.thaigov.go.th/th/news/170173) · checked 2026-12-10 (official; lists the draft decree on the start date and the rate regulation; resolution text in attachments not read)
- [Office of the Council of State: law index](https://www.ocs.go.th/searchlaw/law-index/) · search snippet 2026-12-10 (decree B.E. 2569 dated 22 Oct 2026; rate regulation B.E. 2569 dated 13 Nov 2026; page itself would not open, certificate error)
- [Labour Protection Act B.E. 2541, consolidated text (Council of State, hosted by mol.go.th)](https://www.mol.go.th/wp-content/uploads/sites/2/1998/01/labour_protection_2541_new62.pdf) · opened 2026-12-10 (official; s.130 exemptions, s.131 deduction, 5% cap and late surcharge)
- [Ministry of Labour: Employee Welfare Fund](https://www.mol.go.th/employee/employee_fund) · checked 2026-12-10 (official; claims and payouts only, no contribution rules)
- News on the postponement, seen as search results 2026-12-23, not official text: [PPTV](https://www.pptvhd36.com/news/%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87/285736) (decree, start 1 Jan 2027 (2570)) · [Thansettakij](https://www.thansettakij.com/economy/671409) (draft regulation: 0.25% each side to 31 Dec 2031 (2574), 0.5% from 1 Jan 2032 (2575))
- [Thai PBS: cabinet moves collection to 1 Jan 2027 (2570)](https://www.thaipbs.or.th/news/content/571006) · news, used only to point at the decree
