# playbook · hire-and-payroll — first hire through the first payslip

Use when: the shop hires its first or next employee (packer, admin, live host) · "จ้างคนเพิ่ม" · setting up payroll for a new hire · the head-count is about to reach 10.
Result: job ad, offer letter, employee file checklist, registrations, and the first month's payroll table · Markdown and sheet
Main principles: [`shop-principles`](../principles/shop-principles/SKILL.md) · [`thai-paperwork.md`](../principles/shop-principles/references/thai-paperwork.md) · [`shop-money.md`](../principles/shop-principles/references/shop-money.md)
Main skills: `thai-employment` ([`hiring-th`](../skills/thai-employment/references/hiring-th.md) · [`offer-letter-first-week`](../skills/thai-employment/references/offer-letter-first-week.md) · [`interview-reference-check-pdpa`](../skills/thai-employment/references/interview-reference-check-pdpa.md) · [`social-security-th`](../skills/thai-employment/references/social-security-th.md) · [`welfare-fund-employer`](../skills/thai-employment/references/welfare-fund-employer.md) · [`payroll-th`](../skills/thai-employment/references/payroll-th.md)) · `thai-business-docs` · `thai-tax` · agents `tax-helper`, `thai-doc-writer`
Every month after the first → [`monthly-close`](playbook-monthly-close.md).

## ขั้นตอน (Steps — copy into the todo exactly)

1. Write the role, hours, pay and start date from the owner's facts, plus the head-count after this hire and whether the company has a provident fund; unknown → `(รอยืนยัน)` · ใคร: หัวหน้าทีม
2. Check this year's minimum wage for the shop's province, the social security wage base and the welfare fund status on official pages, with the date read · ใคร: `tax-helper` ตัวใหม่
3. Draft the job ad and the interview questions per `hiring-th` and `interview-reference-check-pdpa` (no questions on age, religion, pregnancy or marital status unless the law allows) · ใคร: `thai-doc-writer` ตัวใหม่
4. Draft the offer letter, first-week plan and employee file checklist (signed contract, ล.ย.01, social security registration, privacy notice, and a consent form only where the law needs consent; names of papers only, no ID or bank numbers) per `offer-letter-first-week` and `payroll-th`; the offer goes to "รออนุมัติ" (awaiting approval) before the candidate sees it · ใคร: `thai-doc-writer` ตัวใหม่
5. List the registrations with due dates: social security for the new employee, the employer's own registration if this is the first hire, withholding tax, and the Employee Welfare Fund if the company has 10+ employees and no provident fund from January 2027 (รอยืนยัน · ภายนอก: royal decree start date); reaching 10 employees also means written Thai work rules within 15 days (`labour-law-basics` section on work rules) · ใคร: `tax-helper` ตัวใหม่
6. Build the first payroll table with `scripts/payroll.mjs`: gross, social security, welfare fund saving if it applies, withholding tax, net; the employer's match shown as a cost. The fund saving goes in the script's `welfare_fund_pct`, never in `other_deductions`, which is a tax allowance and does not lower net pay · ใคร: `tax-helper` ตัวใหม่
7. ตรวจ — pay is at or above the minimum wage, every rate carries its source and date or stays (รอยืนยัน), the welfare fund line appears only when the condition holds, one employee recalculated by hand, no ID card or bank numbers in the files · ใคร: `reviewer` ตัวใหม่
8. Report: documents ready for the owner, registrations and their due dates, first payday totals, and what moves to `monthly-close` · ใคร: หัวหน้าทีม

## Done when

The offer waits for the owner's approval, every registration has a due date, and the first payroll table recalculates by hand to the same net pay.
