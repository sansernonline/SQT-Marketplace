# Foreign income brought into Thailand · orders ป.161/2566 and ป.162/2566

Use when a Thai tax resident has income abroad (foreign dividends, US or other stocks, foreign salary or fees, rent, interest, profit at an offshore broker) and asks when it is taxed in Thailand, how to keep money earned before 2024 out of tax, or how to claim tax already paid abroad. Forex and CFD profit at an offshore broker has its own open questions (income class, loss netting): [forex-cfd-tax.md](forex-cfd-tax.md).

General information, not tax or investment advice. For a real return the user asks a tax adviser or the Revenue Department (กรมสรรพากร, RD) call centre on **1161**.

- Contents: [1 · The rule in force](#1--the-rule-in-force) · [2 · Money earned before 2024](#2--money-earned-before-2024) · [3 · Foreign tax credit](#3--foreign-tax-credit) · [4 · Offshore broker profit](#4--offshore-broker-profit) · [5 · The draft exemption (still a draft)](#5--the-draft-exemption-still-a-draft) · [6 · Worked example](#6--worked-example) · [7 · Records to keep](#7--records-to-keep) · [Sources](#sources)

## 1 · The rule in force

| Rule | Status (checked 2026-12-09) | Source |
|---|---|---|
| Order ป.161/2566 (signed 15 September 2566): a resident who brings foreign income into Thailand must add it to the return **of the year it is brought in**, whatever year it was earned. Applies to income brought in from **1 January 2567** (2024) | In force | [ป.161/2566 on rd.go.th](https://www.rd.go.th/fileadmin/user%5Fupload/kormor/newlaw/dn161A.pdf) |
| Order ป.162/2566 (20 November 2566) amends clause 1 of ป.161: income that arose **before 1 January 2567** is not covered, even if brought in later | In force | same PDF, note under clause 1 |
| Resident = in Thailand 180 days or more in the calendar year, in one stay or several | In force | [RD Foreign Tax Credit manual, Nov 2025](https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf) p. 5 |
| Bringing in = any route (bank transfer, online transfer, cash carried in); capital sent out and brought back is not income | In force | [RD Q&A on ป.161 and ป.162](https://www.rd.go.th/fileadmin/user_upload/lorkhor/newsbanner/2024/1/QnA161-162-1.pdf) (viewed 2026-11-29, see `forex-cfd-tax.md`) |
| Exchange rate: a commercial bank's rate on the day the money is brought in, **or** the Bank of Thailand (BOT) reference rate published at the end of the business day before | In force | RD manual, Nov 2025, p. 8 and example pp. 13–14 |
| Report on ภ.ง.ด.90 or ภ.ง.ด.91 of the year brought in | In force | RD manual, Nov 2025, pp. 8, 18 |

Brackets, allowances and deductions are the same as for Thai income; take them from `deductions-2569.md` or `deductions-2570.md` and compute with `scripts/tax.mjs`.

## 2 · Money earned before 2024

Income that arose before 1 January 2567 is not taxed when brought in (ป.162/2566; RD manual p. 12, "not required to be included"). The taxpayer has to be able to show which money is old.

- Keep a statement balance as at **31 December 2566** for every foreign account (bank, broker, crypto exchange). That balance is the ceiling of "old money".
- Keep income earned from 2567 on in a **separate account** where possible. A mixed account forces a split the RD may question; the RD Q&A says the taxpayer assesses the split from the facts and gives no fixed ordering rule (viewed 2026-11-29).
- Write a short note per transfer: date, amount, which account, how much is old money, capital or new income, and the evidence.

Whether old money can be treated as leaving first from a mixed account is not stated by the RD (รอยืนยัน · ผู้ใช้: ask 1161 with the statements).

## 3 · Foreign tax credit

All from the [RD Foreign Tax Credit manual (Personal Income Tax), November 2025](https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf), viewed 2026-12-09, status in force:

| Point | What the manual says |
|---|---|
| Treaty needed | Credit only under a Double Tax Agreement (DTA). No DTA with the source country → no credit (p. 6) |
| Year | Credit in the tax year the income is brought in (p. 12) |
| Limit | Credit = the lower of foreign tax paid (O) and the limit P = N × L ÷ K (pp. 17–18) |
| Excess | Foreign tax above the limit is lost; no carry-forward (p. 8) |
| Granularity | Computed separately per source country and per income type, for example Japan-40(1) and Japan-40(4) are separate lines (p. 8) |
| Documents | Foreign tax return or official receipt, withholding certificate, and remittance records (p. 7) |
| Tool | RD e-Filing computes the credit when the return is filed online (manual; no separate URL given) |

```
P = N × L ÷ K
N = foreign income of that country and type brought into Thailand (baht)
L = Thai tax payable on the whole return before the credit
K = total assessable income, before expenses and allowances
```

Whether Thailand has a DTA with a given country: check the RD treaty list (รอยืนยัน · agent: open the DTA list on rd.go.th; https://www.rd.go.th/2664.html opened 2026-12-09 is the US treaty text, not the list). Treaty withholding rates (for example on US dividends) are not stored here; read them from the broker's tax form and the treaty text.

## 4 · Offshore broker profit

| Account | Read |
|---|---|
| Foreign stocks or ETFs at an offshore broker | Dividends and realised gains earned from 2567 on are foreign income, taxed in the year brought in (section 1). Unrealised gains are not income (RD Q&A, viewed 2026-11-29). The Thai dividend tax credit is for dividends from Thai companies, so it does not apply here (รอยืนยัน · agent: check section 47 bis wording on rd.go.th) |
| Forex, CFD, gold CFD | Same timing rule; income class and loss netting are open questions, see [forex-cfd-tax.md](forex-cfd-tax.md) |
| Crypto at a foreign exchange | Same timing rule. The 2025–2029 exemption under Ministerial Regulation No. 399 covers only trades through operators licensed by the Securities and Exchange Commission (SEC) (Forvis Mazars, 29 Oct 2025). Scope and period 1 Jan 2025 – 31 Dec 2029 match the [RD press release 74/2568 on thaigov.go.th](https://www.thaigov.go.th/uploads/document/275/2025/06/pdf/Doc_20250617164330000000.pdf) (Cabinet approval in principle, 17 Jun 2025, viewed 2026-12-09); the regulation number 399 is not in that release (รอยืนยัน · agent: open the regulation on rd.go.th) |
| Prop-firm payout | Not checked; no source found 2026-12-09 (รอยืนยัน · ผู้ใช้: ask 1161) |

Withdrawing only the capital you sent is not income. Keep the ledger in section 7 so a withdrawal can be split into capital, old money and new income.

## 5 · The draft exemption (still a draft)

The RD has drafted an exemption for foreign income brought in **in the year it is earned or the next year** (income earned in 2568 and brought in during 2568 or 2569 would be exempt; brought in during 2570 or later would be taxed).

- Status on 2026-12-09: **draft, not law**. Still needs Cabinet approval, Council of State review and publication in the Royal Gazette; no effective date ([Thailawonline tracker](https://www.thailawonline.com/thailand-remittance-tax-exemption-status/), page updated 6 Dec 2026, its status last checked 19 Oct 2026). First reported by [HLB Thai](https://www.hlbthai.com/thai-revenue-department-drafts-foreign-income-remittance-tax-relief/) (May 2025).
- No rd.go.th page on the draft was found: the [RD public hearing page](https://rd.go.th/68878.html) (updated 2026-12-03) and the [RD draft-regulation notice](https://rd.go.th/68872.html) viewed 2026-12-09 list other drafts only (รอยืนยัน · agent: search ratchakitcha.soc.go.th before stating the status).
- Plan with the rule in force (section 1). Do not delay or time a transfer on the draft alone; say it is a draft every time it comes up.
- Some secondary pages still use the pre-2024 wording ("taxed only if brought in the same year"), for example PwC Tax Summaries reviewed 24 Aug 2026. That wording is out of date; the RD orders win.

## 6 · Worked example

Tax year 2569, resident all year. Thai salary 600,000 baht, social security 9,000. US stock dividends of USD 1,000 brought into Thailand in 2569 at 33.00 baht (example rate) = 33,000 baht; the broker withheld 15% in the US (4,950 baht; the rate is from this example, not checked against the treaty). Computed with Python 3 on 2026-12-09, brackets and allowances from `deductions-2569.md` ([rd.go.th/59670.html](https://www.rd.go.th/59670.html), checked 2026-10-06, in force):

| Step | Baht |
|---|---|
| Salary expense 50% capped at 100,000 | 100,000 |
| Personal allowance | 60,000 |
| Net income = 600,000 − 100,000 − 60,000 − 9,000 + 33,000 (foreign dividend, no expense deduction) | 464,000 |
| Thai tax L (0% to 150,000 · 5% to 300,000 · 10% to 500,000) | 23,900 |
| Same return without the dividend | 20,600 |
| K = assessable income 600,000 + 33,000 | 633,000 |
| Limit P = 33,000 × 23,900 ÷ 633,000 | 1,245.97 |
| Credit = lower of O 4,950 and P 1,245.97 | 1,245.97 |
| Tax payable after credit | 22,654.03 |

Read: the dividend adds 3,300 baht of Thai tax, but the credit is limited to 1,245.97 by the formula, and the remaining 3,704.03 of US tax is lost (no carry-forward). Run the real figures through `scripts/tax.mjs` for L, then apply P by the formula.

## 7 · Records to keep

- Foreign account statements for every year, plus the balance at 31 December 2566.
- Every transfer into Thailand: date, amount, bank slip, the exchange rate used and which method (bank rate or BOT rate).
- A ledger per year: capital sent out · income earned by type and country · money brought in · split of each transfer into capital, pre-2024 money and new income.
- Foreign tax forms and receipts (for example a US Form 1042-S from the broker).
- Proof of days in Thailand if near 180.

## Sources

- [Order ป.161/2566 with the ป.162/2566 amendment note, rd.go.th](https://www.rd.go.th/fileadmin/user%5Fupload/kormor/newlaw/dn161A.pdf) · viewed 2026-12-09 · in force
- [RD, Manual for Foreign Tax Credit Calculation Tool (Personal Income Tax), November 2025](https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf) · viewed 2026-12-09 · in force
- [RD Q&A on section 41 paragraph 2, orders ป.161 and ป.162](https://www.rd.go.th/fileadmin/user_upload/lorkhor/newsbanner/2024/1/QnA161-162-1.pdf) · viewed 2026-11-29 · in force
- [RD personal income tax rates](https://www.rd.go.th/59670.html) · checked 2026-10-06 · in force
- [Thailawonline remittance tax tracker](https://www.thailawonline.com/thailand-remittance-tax-exemption-status/) · viewed 2026-12-09 · reports the draft as not law
- [HLB Thai, RD drafts foreign income remittance relief](https://www.hlbthai.com/thai-revenue-department-drafts-foreign-income-remittance-tax-relief/) · viewed 2026-12-09 · draft
- [Forvis Mazars, crypto gains exemption](https://www.forvismazars.com/th/en/insights/doing-business-in-thailand/tax/thailand-exempts-tax-on-digital-asset-gains) · from research notes 2026-12-09, not re-opened
