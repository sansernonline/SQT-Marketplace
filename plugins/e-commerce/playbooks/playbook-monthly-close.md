# playbook · monthly-close — month-end close — payroll, tax, social security

Use when: running the monthly payroll · filing withholding tax, value added tax and social security
Main principles: [`shop-principles`](../principles/shop-principles/SKILL.md) · [`shop-money.md`](../principles/shop-principles/references/shop-money.md) · [`thai-paperwork.md`](../principles/shop-principles/references/thai-paperwork.md)
Main skills: `shop-books` · `thai-employment` · `thai-tax` · agent `tax-helper`

## ขั้นตอน (Steps — copy into the todo exactly)

1. Open both principle files first. Then collect the real data for the month — from the shop's books per `shop-books` (bank and PromptPay QR statements) and the payroll inputs: employee list, salary, overtime, attendance bonus, absence and leave deductions, provident fund, and whether the Employee Welfare Fund applies. If the data is incomplete, put `(รอยืนยัน)` (to be confirmed) · ใคร: หัวหน้าทีม
2. Check this year's rates and caps on official websites — the social security wage base, tax rates, and the Employee Welfare Fund's status and rate · ใคร: `tax-helper` ตัวใหม่
3. Calculate gross → net per person with `scripts/payroll.mjs` of `thai-employment` (a month with overtime: put the pay without overtime in `sso_wage`, because social security is not taken on overtime, and check PVD by hand as [`script-and-example.md`](../skills/thai-employment/references/script-and-example.md) says; tax withheld by the annualised estimate; the welfare fund saving, if it applies, lowers net pay but not tax) · ใคร: `tax-helper` ตัวใหม่
4. Make the list of forms due this month with their due dates, following `thai-tax` and `thai-employment` (from January 2027, if the company has 10+ employees and no provident fund, add the Employee Welfare Fund per [`welfare-fund-employer.md`](../skills/thai-employment/references/welfare-fund-employer.md)) · ใคร: `tax-helper` ตัวใหม่
5. Prepare the filing files and click-by-click steps on the e-Filing system — the actual filing and payment must wait for approval · ใคร: `tax-helper` ตัวใหม่ prepares, then the user files and pays personally
6. Check (ตรวจ) — the totals in the forms and filing files must match the payroll table, and recalculate 1 person by hand. Judge the close against both principle files · ใคร: `reviewer` ตัวใหม่

## Done when

A payroll table that has been recalculated, and the filing set for every form of the month ready to file before the due date.
