# Tax map — which plugin and skill answers which Thai tax question

> General information, not tax advice. This file stores no rates. Rates and deadlines live in the skill named, with their own sources and check dates; before filing, check with the Revenue Department (กรมสรรพากร, [rd.go.th](https://www.rd.go.th)) or a tax adviser.

Map checked against the repo on 2026-12-09 (file names as they exist that day).

| Question (what the user says) | Plugin · skill | File to open |
|---|---|---|
| Personal income tax return (ภ.ง.ด.90/91), deductions, what to buy to cut tax | `trading-finance` · `income-tax-th` | `references/tax-deduction-planner.md` · `deductions-<year>.md` |
| Tax on stock gains, dividends, fund income | `trading-finance` · `income-tax-th` | `references/tax-basics-th.md` · `investment-income-rules.md` |
| Forex or CFD profit at an offshore broker · foreign income brought into Thailand | `trading-finance` · `income-tax-th` | `references/forex-cfd-tax.md` |
| Online seller as an individual: personal tax on shop income (ภ.ง.ด.90) | `e-commerce` · `thai-tax` | `references/seller-tax-basics.md` |
| Company tax, value added tax (VAT), withholding tax (WHT), monthly calendar | `e-commerce` · `thai-tax` | `references/tax-vat-th.md` · `wht-rates.md` |
| Electronic tax invoice (e-Tax Invoice) | `e-commerce` · `thai-tax` | `references/e-tax-invoice.md` |
| Register as individual or company, compare the tax | `e-commerce` · `thai-tax` | `parts/thai-business-setup/` |
| Year-end accounts to the Department of Business Development (DBD) | `e-commerce` · `thai-tax` | `references/dbd-annual-filing.md` |
| Bookkeeping, receipts and how long to keep records | `e-commerce` · `shop-books` | `references/sme-bookkeeping.md` |
| Payroll: tax withheld from staff, social security | `e-commerce` · `thai-employment` | `references/payroll-th.md` · `social-security-th.md` |
| Updating tax and records after a life event (death, marriage) | `personal-life` · `family-legal` | `references/life-event-update-list.md` |

## When one person has several kinds of income
Someone with a salary or company, a shop and trading income (the owner's case) files one personal return. Start in `income-tax-th` for the return and deductions, add shop income from `thai-tax` `seller-tax-basics.md`, and foreign income from `forex-cfd-tax.md`. If two skills give different numbers, quote both with their sources and check dates, and mark `(รอยืนยัน · ภายนอก: กรมสรรพากร)` instead of picking one.

## Rules with a status to watch
The draft exemption for foreign income remitted in the same or next year is **ร่าง**, not law (gap report item 8, 2026-12-09). Follow [`rule-status`](rule-status.md).
