# skill: income-tax-th

Use when asking about Thai tax on gains or cutting tax with deductions

# income-tax-th — personal income tax, dividends and deductions

> **One rule:** the tax is computed by the script from the year's rates and caps file, never by hand and never from memory.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| How Thai tax applies to gains or dividends | [references/tax-basics-th.md](references/tax-basics-th.md) |
| Cutting income tax with deductions, and what is worth buying | [references/tax-deduction-planner.md](references/tax-deduction-planner.md) |
| Tax on forex or CFD profit from an offshore broker | [references/forex-cfd-tax.md](references/forex-cfd-tax.md) |
| Foreign income brought into Thailand (orders ป.161/2566 and ป.162/2566), money earned before 2024, foreign tax credit, the draft exemption | [references/foreign-income.md](references/foreign-income.md) |

Other files in this folder: `deductions-2569.md` and `deductions-2570.md` (caps and rates per tax year), `investment-income-rules.md`, `documents-to-keep.md`, `checklist-and-example.md` and `worked-example.md`. Scripts: `scripts/tax.mjs` (with `scripts/example.json`) and the rates files `scripts/rates-2569.json` and `scripts/rates-2570.json`.

Which skill answers which tax question (shop, company, trading, personal): `superuser:thai-law-basics` part `tax-map`.

## Steps every part shares

1. Collect the year's income, expenses and the allowances already locked in from the user's own documents.
2. Run `node scripts/tax.mjs <file.json> [--year 2569|2570]` for every tax figure (default 2569).
3. Take every cap and rate from the year's file (`deductions-2569.md` for income in 2026, `deductions-2570.md` for 2027), and write the year checked next to it.

## Check before done

- General information, not tax advice. For a real return or an unusual case, the user asks a นักบัญชี or a tax agent, or calls the Revenue Department (RD) call centre on 1161.
- Never buy insurance only for the deduction; the cover is decided by the risks the user has.
- Keep the documents for each deduction (receipts, certificates, statements) in the list from `documents-to-keep.md`.
- Dividend and gain treatment is checked against the current year's rules before it is stated as fact.

Whole job with several steps → playbook [tax-season](../../playbooks/playbook-tax-season.md).


## reference: checklist-and-example.md

# Year-end checklist and worked example · tax-deduction-planner

Open when walking the deduction checklist with the user (workflow step 5), or when a worked example of before / after tax helps.

## Year-end checklist

| # | Item | Cap (2569) | Question to ask |
|---|---|---|---|
| 1 | Personal | 60,000 | automatic |
| 2 | Spouse with no income | 60,000 | registered marriage? spouse earns nothing? |
| 3 | Children | 30,000 / 60,000 from 2nd child born 2018+ | ages, studying? |
| 4 | Parents 60+, income ≤ 30,000 | 30,000 each | sibling already claiming? |
| 5 | Disabled dependant | 60,000 | disability card |
| 6 | Pregnancy / birth | 60,000 | receipts this year |
| 7 | Social security | 10,500 | employee or ม.39? |
| 8 | PVD | 15% wage | can the rate be raised next January? |
| 9 | Life insurance | 100,000 (with health) | 10-year+ policy? |
| 10 | Own health insurance | 25,000 | — |
| 11 | Parents' health insurance | 15,000 | parents' income ≤ 30,000 |
| 12 | Pension insurance | 15% income, 200,000 | inside 500,000 cap |
| 13 | RMF | 30% income, 500,000 | inside 500,000 cap |
| 14 | ThaiESG | 30% income, 300,000 (2570: 100,000, 8-year hold) | outside 500,000 cap |
| 15 | SSF | none for new buys | old units still under 10-year hold? |
| 15a | LTF switched to ThaiESGX in 2568 | (switched value − 300,000, at most 200,000) ÷ 4 a year, 2569–2572 | switched in May–Jun 2568? units still held 5 years? |
| 16 | Home loan interest | 100,000 | bank certificate |
| 17 | Donations ×2 (schools, state hospitals, sport) | within 10% of net | e-Donation recorded? |
| 18 | Donations ×1 | within 10% of net | e-Donation recorded? |
| 19 | Political party | 10,000 | — |
| 20 | Easy e-Receipt / ช้อปดีมีคืน | no 2569 round as of 2026-10-25 (news: Finance Ministry not continuing it) — plan without it (รอยืนยัน) | e-Tax Invoice in own name and ID |

## Worked example (tax year 2569)

Salary 60,000/month, no bonus = 720,000. PVD 5% = 36,000. Life premium 20,000, health premium 15,000. Single, no dependants.

| Line | Before | After plan |
|---|---|---|
| Income 40(1) | 720,000 | 720,000 |
| Expense deduction 50% (cap) | −100,000 | −100,000 |
| Personal | −60,000 | −60,000 |
| Social security | −10,500 | −10,500 |
| PVD | −36,000 | −36,000 |
| Life + health insurance | −35,000 | −35,000 |
| RMF | — | −50,000 |
| ThaiESG | — | −50,000 |
| **Net income** | **478,500** | **378,500** |
| Tax | 7,500 + 10% × 178,500 = **25,350** | 7,500 + 10% × 78,500 = **15,350** |
| **Saved** | | **10,000** |

Checks: RMF 50,000 ≤ 30% × 720,000 = 216,000; PVD 36,000 + RMF 50,000 = 86,000 ≤ 500,000; ThaiESG 50,000 ≤ 216,000 and ≤ 300,000 (also ≤ 100,000, so the same amounts fit 2570). Net income stays in the 10% band, so every baht saved 10%. Cost: 50,000 locked to age 55, and 50,000 of ThaiESG locked 5 years when bought in 2569, or 8 years when bought in 2570.


## reference: deductions-2569.md

# Thai personal income tax — deductions and rates, tax year 2569 (income Jan–Dec 2026, filed early 2027)

Contents
1. Progressive rate table
2. Expense deduction
3. Family allowances
4. Insurance and social security
5. Retirement and investment funds (and the 500,000 combined cap)
6. Home, donations, stimulus
7. What changed versus tax year 2568

## 1. Progressive rate table (อัตราภาษีเงินได้บุคคลธรรมดาแบบขั้นบันได)

| Net income (เงินได้สุทธิ), baht | Rate | Tax on the full band | Cumulative tax at top of band |
|---|---|---|---|
| 0 – 150,000 | exempt | 0 | 0 |
| 150,001 – 300,000 | 5% | 7,500 | 7,500 |
| 300,001 – 500,000 | 10% | 20,000 | 27,500 |
| 500,001 – 750,000 | 15% | 37,500 | 65,000 |
| 750,001 – 1,000,000 | 20% | 50,000 | 115,000 |
| 1,000,001 – 2,000,000 | 25% | 250,000 | 365,000 |
| 2,000,001 – 5,000,000 | 30% | 900,000 | 1,265,000 |
| over 5,000,000 | 35% | — | — |

Tax saved by a deduction = deduction × your marginal rate (the band your last baht of net income falls in), until the deduction pushes you into a lower band. A 10,000-baht deduction saves 0 / 500 / 1,000 / 1,500 / 2,000 / 2,500 / 3,000 / 3,500 baht in each band above.

Last checked 2026-10-06 · Sources: https://www.rd.go.th/59670.html , https://www.kalberry.com/en/thailand/blog/tax-deductions-2026-complete-list/

## 2. Expense deduction (ค่าใช้จ่าย)

| Income type | Deduction |
|---|---|
| 40(1) salary + 40(2) fees/commission combined | 50%, max 100,000 |
| 40(8) business, online sellers | 60% flat for most trades, or actual expenses with records |

## 3. Family allowances (ค่าลดหย่อนส่วนตัวและครอบครัว)

| Item | Cap, baht | Condition |
|---|---|---|
| Personal (ส่วนตัว) | 60,000 | automatic |
| Spouse (คู่สมรส) | 60,000 | legally married, spouse has no income |
| Child (บุตร) | 30,000 each | under 20, or under 25 and studying |
| 2nd child onward born 2561 (2018) or later | 60,000 each | same |
| Parents (บิดามารดา) | 30,000 each | age 60+, own income not over 30,000/yr; one child claims per parent; ล.ย.03 form |
| Disabled dependant (ผู้พิการ/ทุพพลภาพ) | 60,000 each | disability card |
| Pregnancy and childbirth (ฝากครรภ์และคลอดบุตร) | 60,000 per pregnancy | actual cost |

## 4. Insurance and social security

| Item | Cap, baht | Condition |
|---|---|---|
| Social security (เงินสมทบประกันสังคม) | 10,500 | 2569 wage ceiling 17,500 × 5% = 875/month; was 9,000 in 2568 |
| Life insurance (เบี้ยประกันชีวิต) | 100,000 | term 10 years or more, Thai insurer |
| Own health insurance (เบี้ยประกันสุขภาพตนเอง) | 25,000 | life + health together max 100,000 |
| Parents' health insurance (เบี้ยประกันสุขภาพบิดามารดา) | 15,000 | parents' income not over 30,000 |
| Pension life insurance (ประกันชีวิตแบบบำนาญ) | 15% of income, max 200,000 | inside the 500,000 cap; unused normal life cap (100,000) can be used first |

## 5. Retirement and investment funds

| Item | Cap, baht | Holding rule |
|---|---|---|
| Provident fund (PVD, กองทุนสำรองเลี้ยงชีพ) employee contribution | 15% of wage, max 500,000 | first 10,000 is an exemption, the rest a deduction |
| Government Pension Fund (GPF, กบข.) / private teachers' fund | 15% of wage | — |
| Retirement Mutual Fund (RMF) | 30% of income, max 500,000 | hold 5 years and redeem at age 55+ |
| National Savings Fund (กอช.) | 30,000 | — |
| **Combined retirement cap** | **500,000** | PVD + GPF + teachers' fund + RMF + กอช. + pension insurance together |
| ThaiESG | 30% of income, max 300,000 | **outside** the 500,000 cap; for buys in 2567–2569 hold 5 full years; ThaiESGX new money merges into this 300,000 in 2569 |
| Super Savings Fund (SSF) | 0 for new buys | no deduction for purchases from 2568; units bought 2563–2567 must still be held 10 years or the tax saved is repaid |
| LTF switched to ThaiESGX in May–Jun 2568 (กฎกระทรวง ฉบับที่ 126 ข้อ 2 (107), as amended by ฉบับที่ 398) | the part of the switched value above 300,000 and up to 500,000, in equal parts over 2569–2572 (so at most 50,000 a year) | an exemption, outside the 500,000 cap; hold all switched units 5 years from the switch notice or the tax saved is repaid |

ThaiESG after 2569: max 100,000 and 8-year hold for units bought 2570–2575, confirmed 2026-12-02 against RD and กฎกระทรวง ฉบับที่ 395 → [`deductions-2570.md`](deductions-2570.md).

Last checked 2026-10-06 (table) and 2026-12-02 (the ThaiESG-after-2569 line and the LTF switch row) · Sources: https://www.sec.or.th/TH/Documents/Thai%20ESGX/QA-LTF-to-Thai%20ESGX-010468.pdf , https://www.thairath.co.th/money/economics/thai_economics/2899435 · 2026-12-02: https://www.rd.go.th/fileadmin/user_upload/news/2567thai/news5_2567.pdf , https://ratchakitcha.soc.go.th/documents/52639.pdf , https://www.rd.go.th/2502.html

## 6. Home, donations, stimulus

| Item | Cap, baht | Condition |
|---|---|---|
| Home loan interest (ดอกเบี้ยกู้ซื้อที่อยู่อาศัย) | 100,000 | lender's interest certificate; co-borrowers split |
| Donations to schools/universities, state hospitals, listed sport bodies | 2 × amount | together with general donations, max 10% of income after other deductions; e-Donation receipt needed |
| General donations (temples, charities) | 1 × amount | max 10% of income after other deductions |
| Political party donation | 10,000 | — |
| Easy e-Receipt / ช้อปดีมีคืน | 2568: 50,000 (30,000 general VAT shops + 20,000 OTOP/community enterprise, e-Tax Invoice or e-Receipt only, 16 Jan–28 Feb 2568) | **no 2569 round** — news (Dec 2568, Feb 2569) reports the Finance Ministry will not continue it; no Cabinet approval or RD notice seen as of 2026-10-25; plan without it (รอยืนยัน: no official statement found) |

Last checked 2026-10-06 · Sources: https://www.thairath.co.th/money/economics/thai_economics/2832789 , https://www.bangkokbiznews.com/economics/1214725 · Easy e-Receipt 2569 last checked 2026-10-25, no announcement found (https://www.rd.go.th) · News that the Finance Ministry will not continue it: https://thethaiger.com/th/news/1509461/ , https://www.sanook.com/money/946276/ , https://www.bangkokbiznews.com/economics/1221930

## 7. What changed versus tax year 2568

- Social security cap up from 9,000 to 10,500
- ThaiESGX separate 300,000 (May–Jun 2568 window) was 2568-only; the LTF switch window closed 30 Jun 2568, but the switched value above 300,000 (up to 500,000) is exempt in equal parts over 2569–2572
- Easy e-Receipt: no 2569 round as of 2026-10-25; news reports the Finance Ministry will not continue it (last round 16 Jan–28 Feb 2568, cap 50,000)
- Proposed TISA savings account not law at check date — do not plan on it


## reference: deductions-2570.md

# Thai personal income tax — deductions and rates, tax year 2570 (income Jan–Dec 2027, filed early 2028)

Use this file for money paid in 2027. For returns on 2026 income (filed by 31 March 2027 on paper, about 8 April online (รอยืนยัน · ภายนอก: กรมสรรพากร)) use [`deductions-2569.md`](deductions-2569.md). Checked 2026-12-02; tax year 2570 has not started, so measures announced later in 2027 are not here.

Contents
1. [Progressive rate table](#1-progressive-rate-table-อัตราภาษีเงินได้บุคคลธรรมดาแบบขั้นบันได)
2. [Expense deduction](#2-expense-deduction-ค่าใช้จ่าย)
3. [Family allowances](#3-family-allowances-ค่าลดหย่อนส่วนตัวและครอบครัว)
4. [Insurance and social security](#4-insurance-and-social-security)
5. [Retirement and investment funds (and the 500,000 combined cap)](#5-retirement-and-investment-funds)
6. [Home, donations, stimulus](#6-home-donations-stimulus)
7. [What changed versus tax year 2569](#7-what-changed-versus-tax-year-2569)
8. [Sources](#8-sources)

## 1. Progressive rate table (อัตราภาษีเงินได้บุคคลธรรมดาแบบขั้นบันได)

Same as 2569. The table is in the Revenue Code (amended 2560) and the 0–150,000 exemption is a royal decree; neither has an end date.

| Net income (เงินได้สุทธิ), baht | Rate | Tax on the full band | Cumulative tax at top of band |
|---|---|---|---|
| 0 – 150,000 | exempt | 0 | 0 |
| 150,001 – 300,000 | 5% | 7,500 | 7,500 |
| 300,001 – 500,000 | 10% | 20,000 | 27,500 |
| 500,001 – 750,000 | 15% | 37,500 | 65,000 |
| 750,001 – 1,000,000 | 20% | 50,000 | 115,000 |
| 1,000,001 – 2,000,000 | 25% | 250,000 | 365,000 |
| 2,000,001 – 5,000,000 | 30% | 900,000 | 1,265,000 |
| over 5,000,000 | 35% | — | — |

## 2. Expense deduction (ค่าใช้จ่าย)

| Income type | Deduction |
|---|---|
| 40(1) salary + 40(2) fees/commission combined | 50%, max 100,000 |
| 40(8) business, online sellers | 60% flat for most trades, or actual expenses with records |

## 3. Family allowances (ค่าลดหย่อนส่วนตัวและครอบครัว)

Standing rules with no end date, carried from 2569 (RD deduction list, section 8).

| Item | Cap, baht | Condition |
|---|---|---|
| Personal (ส่วนตัว) | 60,000 | automatic |
| Spouse (คู่สมรส) | 60,000 | legally married, spouse has no income |
| Child (บุตร) | 30,000 each | under 20, or under 25 and studying |
| 2nd child onward born 2561 (2018) or later | 60,000 each | same |
| Parents (บิดามารดา) | 30,000 each | age 60+, own income not over 30,000/yr; one child claims per parent; ล.ย.03 form |
| Disabled dependant (ผู้พิการ/ทุพพลภาพ) | 60,000 each | disability card |
| Pregnancy and childbirth (ฝากครรภ์และคลอดบุตร) | 60,000 per pregnancy | actual cost |

## 4. Insurance and social security

| Item | Cap, baht | Condition |
|---|---|---|
| Social security (เงินสมทบประกันสังคม) | 10,500 | wage ceiling 17,500 × 5% = 875/month for 2569–2571 under the 2568 ministerial regulation on the contribution wage base; ceiling rises to 20,000 in 2572 (รอยืนยัน · agent: open the Royal Gazette text; news and an SSO page agree, gazette PDF not opened) |
| Life insurance (เบี้ยประกันชีวิต) | 100,000 | term 10 years or more, Thai insurer |
| Own health insurance (เบี้ยประกันสุขภาพตนเอง) | 25,000 | life + health together max 100,000 |
| Parents' health insurance (เบี้ยประกันสุขภาพบิดามารดา) | 15,000 | parents' income not over 30,000 |
| Pension life insurance (ประกันชีวิตแบบบำนาญ) | 15% of income, max 200,000 | inside the 500,000 cap; unused normal life cap (100,000) can be used first |

## 5. Retirement and investment funds

| Item | Cap, baht | Holding rule |
|---|---|---|
| Provident fund (PVD, กองทุนสำรองเลี้ยงชีพ) employee contribution | 15% of wage, max 500,000 | first 10,000 is an exemption, the rest a deduction |
| Government Pension Fund (GPF, กบข.) / private teachers' fund | 15% of wage | — |
| Retirement Mutual Fund (RMF) | 30% of income, max 500,000 | hold 5 years and redeem at age 55+ |
| National Savings Fund (กอช.) | 30,000 | — |
| **Combined retirement cap** | **500,000** | PVD + GPF + teachers' fund + RMF + กอช. + pension insurance together |
| **ThaiESG** | **30% of income, max 100,000** (was 300,000 in 2567–2569) | **outside** the 500,000 cap; units bought from 1 Jan 2570 must be held **8 years** (was 5) |
| Super Savings Fund (SSF) | 0 for new buys | no deduction for purchases from 2568; units bought 2563–2567 must still be held 10 years or the tax saved is repaid |
| LTF switched to ThaiESGX in May–Jun 2568 (กฎกระทรวง ฉบับที่ 126 ข้อ 2 (107), as amended by ฉบับที่ 398) | the part of the switched value above 300,000 and up to 500,000, in equal parts over 2569–2572 (so at most 50,000 a year) | an exemption, outside the 500,000 cap; hold all switched units 5 years from the switch notice or the tax saved is repaid |

ThaiESG basis: the original measure (RD news 5/2567, 21 Nov 2566) gives 30% of income, max 100,000, 8-year hold, for units bought up to 31 Dec 2575. กฎกระทรวง ฉบับที่ 395 (พ.ศ. 2567) raised it to 300,000 with a 5-year hold only for units bought 1 Jan 2567 – 31 Dec 2569, so 2570 purchases fall back to the original rule. No extension of the 300,000 cap into 2570 found as of 2026-12-02.

## 6. Home, donations, stimulus

| Item | Cap, baht | Condition |
|---|---|---|
| Home loan interest (ดอกเบี้ยกู้ซื้อที่อยู่อาศัย) | 100,000 | lender's interest certificate; co-borrowers split |
| Donations for education, sport and state hospitals via e-Donation | 2 × amount | together with general donations, max 10% of income after other deductions. State hospitals: พ.ร.ฎ. ฉบับที่ 663 (พ.ศ. 2561), for donations from 1 Jan 2561 onward, no end date. Education and sport: Cabinet on 16 มิ.ย. 2569 approved two draft royal decrees for donations 1 Jan 2568 – 31 Dec 2570 (RD news 15/2569); the royal decrees not yet found in ราชกิจจานุเบกษา (รอยืนยัน · ภายนอก: ราชกิจจานุเบกษา has not published them) |
| General donations (temples, charities) | 1 × amount | max 10% of income after other deductions |
| Political party donation | 10,000 | — |
| Easy e-Receipt / ช้อปดีมีคืน | none | no round for 2570 announced as of 2026-12-02 (none for 2569 either); plan without it (รอยืนยัน · ภายนอก: กระทรวงการคลัง/ครม. has not announced one) |

Not carried into 2570 because each was a one-off: domestic tourism (2567), home and car flood repairs (2567), new home construction (2567–2568), the ThaiESGX separate 300,000 for new money (2568). The LTF switch itself closed on 30 Jun 2568, but its exemption still runs to 2572 (section 5).

## 7. What changed versus tax year 2569

- ThaiESG: cap down from 300,000 to 100,000 (still 30% of income) and hold up from 5 to 8 years for units bought in 2570
- Double deduction for education and sport donations: extension to end of 2570 approved by Cabinet, royal decree pending (รอยืนยัน · ภายนอก: ราชกิจจานุเบกษา has not published it)
- Everything else in sections 1–5 is unchanged

## 8. Sources

All checked 2026-12-02.
- RD deduction list (การหักลดหย่อน, updated 28 Jan 2568): https://www.rd.go.th/fileadmin/download/tax_deductions_update280168.pdf
- RD rate table: https://www.rd.go.th/59670.html
- ThaiESG original measure, RD news 5/2567: https://www.rd.go.th/fileadmin/user_upload/news/2567thai/news5_2567.pdf
- กฎกระทรวง ฉบับที่ 395 (พ.ศ. 2567), ราชกิจจานุเบกษา เล่ม 141 ตอนที่ 77 ก, 3 ธ.ค. 2567: https://ratchakitcha.soc.go.th/documents/52639.pdf
- Donation extension for education and sport, RD news 15/2569 (16 มิ.ย. 2569): https://www.rd.go.th/fileadmin/user_upload/news/2569thai/news15_2569.pdf
- State hospital 2×, พ.ร.ฎ. ฉบับที่ 663 (ราชกิจจานุเบกษา เล่ม 135 ตอนที่ 98 ก, 22 พ.ย. 2561): https://www.rd.go.th/fileadmin/user_upload/kormor/newlaw/dc663.pdf
- LTF switch exemption, กฎกระทรวง ฉบับที่ 126 ข้อ 2 (107) as amended by ฉบับที่ 398 (RD consolidated text, updated 16-11-2026): https://www.rd.go.th/2502.html
- Social security wage ceiling 2569–2571 (news on the 2568 regulation): https://www.thairath.co.th/money/economics/thai_economics/2899435 , https://www.thebangkokinsight.com/news/politics-general/general/1591608/


## reference: documents-to-keep.md

# Documents to keep

Open at step 5 to list documents for the user.

- 50 ทวิ from the employer
- dividend withholding certificates (หนังสือรับรองการหักภาษี ณ ที่จ่าย, from the registrar TSD or the broker's annual tax report)
- bank interest certificates
- broker annual statements (even for exempt gains)
- crypto exchange annual statement and transaction CSV (for foreign venues, the transfers into Thailand)
- foreign broker statements, foreign tax withheld, dated remittance records
- deduction certificates listed in `tax-deduction-planner.md`.


## reference: foreign-income.md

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


## reference: forex-cfd-tax.md

# Tax on forex and CFD profit from an offshore broker · Thai tax resident

Use when a Thai tax resident made profit or loss on forex (FX), CFDs or gold CFDs at a broker outside Thailand and asks what is taxable, when, and what to keep. Whether such trading is legal to fund is in `scam-check` → `references/forex-cfd-broker-check.md`.

General information, not tax advice. The income class of this profit is not confirmed by an official page, so every figure built on it is a draft until the user asks the Revenue Department (กรมสรรพากร, RD) on **1161** or a tax adviser.

## What is settled (RD Q&A on orders ป.161/2566 and ป.162/2566, viewed 2026-11-29)

| Rule | What it means for a forex or CFD account | Q&A topic |
|---|---|---|
| Foreign-source income is taxed when **both** hold: (1) it was earned on or after **1 January 2567** in a tax year the person stayed in Thailand **180 days or more**, and (2) it is brought into Thailand in that year or any later year. | Trading profit left in the broker account is not yet taxed. It becomes taxable in the Thai tax year the money is brought in. | หลักการ |
| The 180 days count all days in Thailand from 1 January to 31 December, whether in one stay or several. | A year with fewer than 180 days makes that year's income outside the rule, even if brought in later. | ผู้อยู่ในประเทศไทย |
| Income earned **before** 1 January 2567 is not taxed when brought in. | Profit closed in 2566 or earlier is outside the rule; keep the statements that prove the date. | เงินได้ก่อนปี 2567 |
| "Bringing in" means any route: bank transfer, online transfer, or carrying it in person. | Withdrawing to a Thai bank counts. A card or an e-wallet that pays out in Thailand very likely counts too (อนุมาน from "any route"; รอยืนยัน · ผู้ใช้: ask RD 1161). | การนำเงินได้เข้ามา |
| Money sent out as capital and brought back is **not** income. | Withdrawing only your own deposits is not taxed. | เงินต้น |
| When deposits and withdrawals are mixed over the years, the taxpayer assesses from the facts which part of the money brought in is income and which is capital. | Keep a running ledger of deposits, withdrawals and closed profit so you can show the split. RD gives no fixed ordering rule. | เงินต้น |
| Gain is computed **per transaction**: sale price minus cost on the day acquired; any generally accepted accounting method may be used for cost. | Each closed trade is one transaction. Whether swap and commission are part of cost is not written (รอยืนยัน). | เงินได้พึงประเมิน |
| An unrealised gain is not income. | Open positions at 31 December are not taxed. | กำไรที่ยังไม่รับรู้ |
| Convert at the exchange rate **on the day the income is brought into Thailand**. | Not the rate on the day of the trade. Use a commercial bank's rate on the day the money comes in, or the Bank of Thailand (BOT) reference rate published at the end of the business day before (Revenue Department manual, Nov 2025 · details and link in [foreign-income](foreign-income.md)). | อัตราแลกเปลี่ยน |
| Tax paid abroad can be credited against Thai tax in the year the income is brought in, under the double-tax treaty with that country. | Offshore brokers in places with no treaty, or that withhold nothing, give no credit. | การขจัดภาษีซ้อน |

## What is not settled

| Question | Best reading today | Status |
|---|---|---|
| Which class of section 40 is forex or CFD profit? | Section 40(4)(ช) lists gains on transfer of partnership interests, fund units, shares, debentures, bonds, bills and debt instruments. Forex and CFDs are not named. Section 40(8) covers business and "other" income not in (1)–(7). So 40(8) is the likely class, not 40(4)(ช). The closest RD ruling, กค 0811/757 (2545), treats an individual's foreign-exchange gain as 40(8) with actual expenses under section 8 ทวิ, but it was an export business, not trading. No ruling on retail forex or CFD trading was found (searched 2026-11-29). | รอยืนยัน · ภายนอก: RD ruling or 1161 |
| Can losses offset gains? | If it is 40(8) business-type income, gains and losses inside the same tax year likely net, with actual expenses (swap, commission) deducted. If treated like a capital gain, the RD Q&A on foreign income (item 7) computes each transaction alone, so losses do not net. Losses do not carry to another year (อนุมาน: the Revenue Code has no carry-forward for individuals outside business accounts; no ruling found). | รอยืนยัน · ภายนอก: RD ruling or 1161 |
| If 40(8), which expense deduction? | A news guide says 40(8) income can deduct actual expenses with full documents; the deemed rate for unlisted 40(8) income was not checked. | รอยืนยัน · agent: open พ.ร.ฎ. ฉบับที่ 11 on rd.go.th |
| Gold CFD vs physical gold | Same as forex CFD: a contract, not gold delivered. | รอยืนยัน |
| Has the remittance rule changed after the Q&A? | Not checked this round. | รอยืนยัน · agent: search rd.go.th for any order after ป.162/2566 |

Do not compute the tax with `scripts/tax.mjs` until the class is confirmed. If the user needs a number now, run it both ways (as 40(4) with no expense and as 40(8)) and show the range, labelled draft.

## Records to keep for a forex or CFD account

- Broker statements for every year: closed trades with open and close time, price, volume, swap, commission and profit in account currency. MT4/MT5 account history export works.
- Every deposit and withdrawal with date and amount, and the matching Thai bank slip.
- A ledger per year: capital sent out · closed profit by trade · money brought in · how much of each transfer is capital and how much is income.
- Proof of days in Thailand if near 180 (passport stamps or immigration record).
- Any foreign tax certificate.

## Worked example (ตัวอย่าง)

Stayed in Thailand all of 2568. Sent 300,000 baht to an offshore broker in 2568. Closed trades in 2568 netted 60,000 baht of profit (80,000 gains, 20,000 losses). In 2569 withdrew 100,000 baht to a Thai bank.

Settled part: the 2568 profit is foreign income earned while resident, so it is taxed in **2569**, the year brought in, at the rate on the withdrawal day. The taxpayer decides from the ledger how much of the 100,000 is profit and how much is capital.

Unsettled part: whether the taxable amount is 60,000 (losses netted) or up to 80,000 (gains only), and which class and expense rule apply (รอยืนยัน · ผู้ใช้: ask 1161 with the ledger before filing).

## Sources

- [RD Q&A on section 41 paragraph 2, orders ป.161 and ป.162 (กองกฎหมาย กรมสรรพากร)](https://www.rd.go.th/fileadmin/user_upload/lorkhor/newsbanner/2024/1/QnA161-162-1.pdf) · viewed 2026-11-29
- [Revenue Code sections 39–49 on rd.go.th, section 40(4)(ช) and 40(8) wording](https://www.rd.go.th/5937.html) · viewed 2026-11-29
- [Thairath, eight income classes for 2568 returns (40(8) actual expenses)](https://www.thairath.co.th/money/personal_finance/financial_planning/2915853) · viewed 2026-11-29


## reference: investment-income-rules.md

# Thai tax treatment of investment income — individual resident

| Income | Withholding at source | Exempt? | Option to include in annual return | Notes |
|---|---|---|---|---|
| Gain selling shares on SET / mai through a Thai broker | none | **exempt** (gain on listed shares sold on the exchange); a loss is not deductible | — | Selling unlisted shares off-exchange is taxable under 40(4)(ช) |
| Dividends from Thai companies | 10% | no | yes — include and claim dividend tax credit (เครดิตภาษีเงินปันผล) | Credit only for dividends paid from profit taxed at corporate level; BOI-exempt profit gives no credit · choosing to include means including **all** such dividends that year · include when marginal rate is 25% or less |
| Dividends from Thai mutual funds | 10% | no | yes, but **no** dividend tax credit | Redemption gain on Thai funds is exempt for individuals |
| Savings account interest | 0 if total ≤ 20,000/yr across all banks and consent to share data | ≤ 20,000 exempt | — | If you refuse consent or exceed 20,000, 15% is withheld on all savings interest |
| Fixed deposit, bonds, debentures interest | 15% | no | yes — include if marginal rate < 15% | Must include all interest of that kind if you choose to |
| Crypto / digital token gains on SEC-licensed Thai exchange, broker or dealer | none | **exempt 1 Jan 2568 – 31 Dec 2572** (กฎกระทรวง ฉบับที่ 399, ราชกิจจานุเบกษา 5 Sep 2568) | — | Keep statements anyway |
| Crypto gains elsewhere (foreign exchange, P2P, DeFi) | 15% legally applies but rarely withheld | no | taxable at progressive rates as 40(4)(ฌ) | Foreign-held: also falls under the remittance rule below |
| Staking rewards, airdrops | 15% may apply to 40(4)(ซ) | no — the exemption above is for transfer gains (40(4)(ฌ)) only (รอยืนยัน) | taxable: staking / yield farming on a **digital token** = 40(4)(ซ); on a **cryptocurrency** = 40(8); airdrop, gift or prize = 40(8) (RD guide, รอยืนยัน) | Value at market price on the day received; that value becomes the cost when sold later |
| FX / CFD profit through a foreign broker | none | no (รอยืนยัน) | income type 40(8) or 40(4)(ช) not settled — see [forex-cfd-tax.md](forex-cfd-tax.md) | Also falls under the remittance rule below |
| Foreign income earned from 1 Jan 2567 (dividends, gains, interest abroad) | foreign tax | no | taxable in the Thai year it is **brought into Thailand**, if you were in Thailand 180+ days that year (ป.161/2566, ป.162/2566) | Foreign income earned before 2567 is exempt when remitted; claim double-tax-treaty credit for foreign tax paid |

Last checked 2026-10-06 · Sources:
- https://www.rd.go.th/fileadmin/user_upload/lorkhor/newsbanner/2024/1/QnA161-162-1.pdf (foreign income)
- https://www.thairath.co.th/money/investment/digital_assets/2881566 (crypto exemption, กฎกระทรวง 399)
- https://www.krungsri.com/th/about-krungsri/about-us/overview/announce/exemption-tax-interest-savings-deposit (savings interest 20,000)
- Last checked 2026-10-25 (staking, airdrop): https://www.rd.go.th/fileadmin/user_upload/lorkhor/newsbanner/2022/03/Instructions_for_paying_personal_income_tax.pdf (Revenue Department guide, Mar 2565, pages 18–21) , https://www.finnomena.com/z-admin/cryptocurrency-tax/ (token = 40(4)(ซ)) , https://thestandard.co/cryptocurrency-tax-summary/ (airdrop = 40(8)) · Fewer than 3 independent sources per point, and the guide is the 2565 edition

## Dividend tax credit formula

credit = dividend × t ÷ (100 − t), where t = corporate tax rate the payer paid.

| Corporate rate t | Credit as share of dividend |
|---|---|
| 20% (most listed companies) | 1/4 = 25% |
| 0% (BOI-exempt profit) | 0 |

Break-even: with t = 20% and 10% withheld, including dividends wins when your marginal rate is **25% or lower**; at 30% and 35% keep the 10% as final tax. Including can push net income into a higher band — compute both ways.


## reference: knapsack.md

# Knapsack — picking deduction items under one budget

Moved from `SKILL.md` (tax-deduction-planner) section "Choosing several items under a budget" · open only when several items compete for one budget

Use `decision-desk/decision-scoring`, command `knapsack`. Its `templates/knapsack.json` is an example. Script path: see `decision-desk/decision-scoring` (superuser plugin).

| Field | What to enter |
|---|---|
| `budget` | Cash the user sets aside for deductions this year (baht) |
| `groups` | Top level: `{"<name>": <cap on total cost>}`. One group per shared cap, for example the room left under the 500,000 combined cap (500,000 minus what PVD already took) |
| Each `item` | Split into blocks, for example RMF 50,000, ThaiESG 50,000; a block must not exceed the item's cap in the Year-end checklist · `cost` = cash paid · `value` = tax saved by that block (`tax.mjs` prints it per block in order: block 1, 2, …) minus the cost of locking the money (if the user states one, else 0) · `group` = the group it counts against |
| `must` | Items the user needs anyway (for example an insurance premium already due) |

Example (made-up numbers): salary 1,500,000 a year. After the expense deduction 100,000, personal 60,000, social security 10,500, PVD 150,000 (10% of wage, under the 15% cap), pension insurance 150,000 (its cap is 15% of income = 225,000, limited to 200,000, so 50,000 is left), an earlier RMF purchase 80,000, two parents 60,000 and life insurance 89,500, net income is 800,000 before these blocks. PVD, pension insurance and RMF already took 380,000 of the 500,000 combined cap (so 120,000 is left). At 800,000 the first 50,000 block saves 20% (10,000) and the next ones 15% (7,500):

```json
{ "budget": 150000, "groups": { "cap-500k": 120000, "thaiesg": 300000 },
  "items": [
    { "name": "RMF block 1", "cost": 50000, "value": 10000, "group": "cap-500k" },
    { "name": "RMF block 2", "cost": 50000, "value": 7500, "group": "cap-500k" },
    { "name": "Pension insurance", "cost": 50000, "value": 7500, "group": "cap-500k" },
    { "name": "ThaiESG block", "cost": 50000, "value": 7500, "group": "thaiesg" } ] }
```

`node <decide.mjs> knapsack file.json` picks RMF block 1 + RMF block 2 + ThaiESG (value 25,000). Pension insurance ties with RMF block 2, and the script lists that set as the runner-up, so the user chooses. Each `value` is an estimate from the marginal rate of the band that block lands in (block 1: 50,000 × 20% = 10,000; later blocks fall into the 15% band). Because one block changes the saving of the next, **after the script gives a set, put that set under `buy` and rerun `tax.mjs`** and show that figure, not the sum of the estimates. Lists over 20 blocks are ranked by value per cost and not fully searched. Limits that depend on income (RMF and ThaiESG at 30% of income) are checked outside the knapsack: `tax.mjs` cuts each item to its cap and prints the room left. Tax output is information; the user decides.


## reference: script.md

# Tax script input and output · tax-deduction-planner

Open when writing the input file for `scripts/tax.mjs` or reading its output.

Input: `{ "salary": 720000, "deductions": { "socialSecurity": 10500, "pvd": 36000, "lifeInsurance": 20000, "ownHealth": 15000 }, "buy": { "rmf": 50000, "thaiesg": 50000 }, "dividends": { "amount": 40000 } }`. `salary` = 40(1) + 40(2) for the year; other income goes in `otherIncome` with its own expense in `otherExpense` (reference section 2 of `deductions-2569.md` or `deductions-2570.md`). The personal 60,000 and the expense deduction are added by the script. Keys with a cap check: `socialSecurity` `lifeInsurance` `ownHealth` `parentsHealth` `pensionInsurance` `pvd` `gpf` `rmf` `nsf` `thaiesg` `homeLoanInterest` `politicalParty` `donation` `donationDouble`; any other key (spouse, child, parents) is counted as entered and listed as not checked. An LTF switched to ThaiESGX in 2568 goes under `deductions` as `ltfSwitch` for 2569–2572: the script does not check it, so work it out by hand as (switched value − 300,000, at most 200,000) ÷ 4, and 0 when the switched value was 300,000 or less.

Output: net income, tax before / after / saved, marginal rate, room left (RMF, ThaiESG, pension insurance, 500,000 combined cap), knapsack `value` per 50,000 block, and with `dividends` the cost of keeping the 10% as final versus including with the credit (formula from `tax-basics-th.md`). The 30% caps use income without dividends.

Rates and caps live in `scripts/rates-2569.json` and `scripts/rates-2570.json` (`checked` date, `source` line in the reference file); pick the year with `--year 2569|2570`, default 2569. A new tax year needs a new file from a checked reference, never edited from memory.


## reference: sources.md

# Sources · tax-basics-th

Form deadlines and extension dates, checked 2026-10-06:
- https://www.infoquest.co.th/?p=576625
- https://www.thaipbs.or.th/news/content/501063

Per-income-type sources and check dates are at the end of `investment-income-rules.md`.

Foreign income brought into Thailand (`foreign-income.md`), viewed 2026-12-09:
- Order ป.161/2566 with the ป.162/2566 note · in force: https://www.rd.go.th/fileadmin/user%5Fupload/kormor/newlaw/dn161A.pdf
- RD Foreign Tax Credit manual, November 2025 · in force: https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf
- Draft same-year or next-year exemption · draft, not law (no rd.go.th page found): https://www.thailawonline.com/thailand-remittance-tax-exemption-status/
- RD public hearing page (searched for the draft 2026-12-09, not listed): https://rd.go.th/68878.html
- RD press release 74/2568, digital-asset gains exemption 2025–2029 · Cabinet approval in principle: https://www.thaigov.go.th/uploads/document/275/2025/06/pdf/Doc_20250617164330000000.pdf


## reference: tax-basics-th.md

<!-- merged from skill `tax-basics-th` on 2026-11-27 · description was: Use when asking how Thai tax applies to gains or dividends -->
# Thai Tax Basics for Investors — which form, by when, and how each investment income is taxed

General information, not tax advice. For a real filing ask a นักบัญชี / tax agent or the Revenue Department (RD) call centre 1161.

## Use when
- A Thai resident asks how tax applies to share gains, dividends, fund income, deposit interest, crypto, or foreign income.
- Choosing between leaving withheld tax as final or including the income in the annual return.
- Picking the return form and deadline.

Not for: year-end deductions → `tax-deduction-planner.md` · dividend dates and income tracking → `portfolio` · income from selling online (40(8)) → `e-commerce:thai-tax` (if installed).

## Steps
1. **Confirm the tax year and residence** (180-day rule). State the tax year in every answer; numbers change yearly.
2. **List every income source** with gross amount and tax withheld, and sort each into the table in [`investment-income-rules.md`](investment-income-rules.md). A number not in that table is `(รอยืนยัน)` until checked on rd.go.th. Before relying on the crypto exemption, check the platform on the SEC licence list (sec.or.th). For foreign income, track the earn date and remit date of every transfer.
3. **For each optional item, compute both ways and pick the cheaper.** Dividends: final 10% withheld, or include in ภ.ง.ด.90 and claim the credit (worth it at a marginal rate of 25% or less; including means including **all** such dividends that year). Re-check the band after adding the income; if it crosses into 30%, final tax wins. `tax-deduction-planner.md` script `tax.mjs` with a `dividends` field prints both ways. Fixed deposit or bond interest (15% withheld): include only if the marginal rate is below 15%. Savings interest: exempt up to 20,000 a year across all banks if the banks may send data to RD.
4. **Run `tax-deduction-planner.md` for deductions** and combine into one net-income calculation.
5. **Pick the form and deadline** from the table below, and list the documents to keep.
6. **Hand complex cases** (foreign income, business income, large crypto) to a licensed tax agent. This skill prepares and explains.

| Form | Who | Paper deadline | Online (e-filing / D-MyTax) |
|---|---|---|---|
| ภ.ง.ด.91 | salary 40(1) only | 31 March of next year | usually extended to about 8 April (2568 year: 8 April 2569) |
| ภ.ง.ด.90 | any other income: freelance, rent, business, dividends or interest you choose to include, foreign remitted income | 31 March | same extension |
| ภ.ง.ด.94 | half-year return for rent, business, 40(5)–(8) income Jan–Jun | 30 September | about 8 October |

Tax year 2569 (income 2026): paper by 31 March 2570; the online extension date is announced each year (รอยืนยัน, expect about 8 April 2570). Refunds go to PromptPay linked to the national ID, so register before filing. Late filing: surcharge 1.5% per month on tax due plus a fine. Form dates checked 2026-10-06 (sources in [`sources.md`](sources.md)).

Documents to keep (50 ทวิ · dividend and interest certificates · broker and crypto statements · foreign remittance records): [`documents-to-keep.md`](documents-to-keep.md).

## Check before done
- [ ] The tax year is stated.
- [ ] Every income source is sorted, and each optional item was computed both ways.
- [ ] The form is ภ.ง.ด.90 if any dividend or interest is included, not 91.
- [ ] Unverified numbers are marked `(รอยืนยัน)`.

## References
- [`investment-income-rules.md`](investment-income-rules.md) — open at step 2: per-income-type table, staking and airdrops, dividend credit formula.
- [`worked-example.md`](worked-example.md) — open to see a full comparison of final tax versus including income.
- [`documents-to-keep.md`](documents-to-keep.md) — open at step 5 for the full document list.
- [`sources.md`](sources.md) — sources and check dates for form deadlines.


## reference: tax-deduction-planner.md

<!-- merged from skill `tax-deduction-planner` on 2026-11-27 · description was: Use when cutting Thai income tax with deductions -->
# tax-deduction-planner — a year-end plan that cuts Thai income tax, with before / after / saved

General information, not tax advice: for a real return or an unusual case ask a นักบัญชี / tax agent, or call RD 1161.

## Use when

- Planning year-end deductions (insurance, PVD, RMF, ThaiESG, donations, home loan interest) for Thai personal income tax
- Asking how much tax a purchase would save, or which items fit a budget

Not for: filing itself (ภ.ง.ด.90/91, deadlines) and dividends, interest, crypto, foreign income → `tax-basics-th.md` · choosing the fund → `fund-and-bond-picker` · long-term fit → `retirement-and-insurance` · how much cover is needed → `retirement-and-insurance`

## Steps

1. **Fix the tax year.** Planning in October 2026 means tax year 2569, filed Jan–Mar 2570. Money must be paid by **31 December**. Do not use 2568-only items (ThaiESGX May–June window, 9,000 SSO) for 2569. An LTF already switched to ThaiESGX in 2568 still gives an exemption each year 2569–2572 (the part above 300,000, up to 500,000, in equal parts, so at most 50,000 a year); switched value not known → `(รอยืนยัน · ผู้ใช้: LTF value switched in 2568)`. Money paid in 2027 is tax year 2570: run with `--year 2570` and take caps from [`deductions-2570.md`](deductions-2570.md) (ThaiESG drops to 100,000 with an 8-year hold).
2. **Collect income** in one question if missing: yearly salary + bonus (employer's ทวิ 50 estimate or payslips × 12), freelance 40(2), other income, PVD rate, social security deducted, premiums already paid.
3. **Compute tax now** with `node scripts/tax.mjs <file.json> --year <tax year from step 1>` (never by hand): income − expense deduction (50%, max 100,000 for salary) − allowances already locked in = net income → rate table. Caps and rates → [`deductions-2569.md`](deductions-2569.md) (2569) or [`deductions-2570.md`](deductions-2570.md) (2570), never from memory.
4. **Find the marginal rate.** A 1-baht deduction saves the marginal rate of the band the net income falls in. A deduction that crosses into a lower band saves the lower rate on the crossing part (`tax.mjs` prints the rate before and after). If net income is already in the 0% band, stop: more deductions save nothing.
5. **Walk the checklist** (20 items with caps and the question to ask) in [`checklist-and-example.md`](checklist-and-example.md); for each line ask "already have it / can still add / not applicable".
6. **Size the funds last.** Room left: RMF ≤ 30% of income, ThaiESG ≤ 30% and 300,000 (2569) or 100,000 (2570), and PVD + RMF + pension insurance + กอช. ≤ 500,000 combined. When items compete for one budget, use `decision-desk/decision-scoring` command `knapsack` (script path in `decision-desk/decision-scoring`, superuser plugin; fields, example, `value` per block → [`knapsack.md`](knapsack.md)). One block changes the saving of the next, so **after the script gives a set, put it under `buy` and rerun `tax.mjs`** and show that figure, not the sum of the estimates.
7. **Recompute** and show before / after / saved, and the cash the plan locks up (RMF to age 55, ThaiESG 5 years for 2569 buys, 8 years for 2570 buys).
8. **List the paperwork** for January: 50 ทวิ, insurance premium certificates (ask the insurer to send data to RD), fund tax certificates (ask the AMC to send data), home loan interest certificate, e-Donation, ล.ย.03 for parents.

Rules:
- Never buy insurance only for the deduction; `retirement-and-insurance` decides cover.
- Do not buy RMF/ThaiESG past the point where net income drops into a lower band unless the user wants the saving anyway.
- RMF and ThaiESG can lose money.
- Do not count an amount not yet paid; plan "buy by 20 December" to leave settlement days (AMC cut-off before New Year varies).
- Breaking an RMF / ThaiESG / old SSF condition means repaying all tax saved plus surcharge 1.5% per month: say so.
- Tax output is information; the user decides.

## Tax script

```
node scripts/tax.mjs <file.json> [--year 2569|2570] [--json]     # default 2569 · example file: scripts/example.json
node scripts/tax.mjs --self-test
```

Input file shape, keys with a cap check, output fields and where rates live → [`script.md`](script.md). Put other income in `otherIncome`, a purchase plan under `buy`, dividends under `dividends`. A new tax year needs a new `scripts/rates-<year>.json` file from a checked reference and its year added to `YEARS` in `tax.mjs`, never edited from memory.

**Script path:** installed: `ls -d ~/.claude/plugins/cache/*/trading-finance/*/skills/income-tax-th/scripts/tax.mjs | sort -V | tail -1` · in the SQT-Marketplace repo: `plugins/trading-finance/skills/income-tax-th/scripts/tax.mjs` · Node only, no dependencies.

## Output format

- Tax before / after / saved, marginal rate, the purchase list with amounts and deadlines
- "Room left" line: RMF, ThaiESG, 500,000 combined cap
- Documents to collect by January (step 8)
- Any line marked (รอยืนยัน) stays marked

## Check before done

- Every tax figure comes from a `tax.mjs` run in this session (not added up by hand), and the final plan was rerun as one `buy` set.
- The rates file's `checked` date is stated; the tax year in the answer matches `tax_year` in the file the script printed (`rates-2569.json` or `rates-2570.json`).
- Each `คำเตือน` line from the script is either fixed in the input or repeated to the user.
- Room left and the cash locked up are in the answer.

## References

- [`deductions-2569.md`](deductions-2569.md) — open for caps and the rate table, tax year 2569 (income 2026)
- [`deductions-2570.md`](deductions-2570.md) — open for tax year 2570 (money paid in 2027)
- [`checklist-and-example.md`](checklist-and-example.md) — open to walk the 20-item checklist or show a worked before / after example
- [`script.md`](script.md) — open when writing the script's input file or reading its output
- [`knapsack.md`](knapsack.md) — open when several items compete for one budget

## Run as a command

`/trading-finance:income-tax-th [yearly income and what you already have, e.g. "salary 60k/month, PVD 5%, life 20k"]`

Run the `income-tax-th` skill: **the user's request**

- No income given → ask for yearly salary/bonus, other income, PVD rate, and premiums already paid, in one question
- Show tax before / after / saved, the marginal rate, and the purchase list with deadlines
- For dividends, interest or crypto in the same return, use `tax-basics-th.md`; for choosing the RMF or ThaiESG fund, use `fund-and-bond-picker`


## reference: worked-example.md

# Worked example — tax year 2568 (filed 2569)

Open when you want a worked comparison of final tax versus including dividends and interest.

Salary net income after all deductions 350,000 (marginal rate 10%). Investment income: SET share trading gain 120,000; dividends from listed companies 40,000 (4,000 withheld); savings interest 8,000; 12-month fixed deposit interest 10,000 (1,500 withheld); BTC gain 30,000 on a Thai licensed exchange.

| Item | Treatment | Tax effect |
|---|---|---|
| Share trading gain 120,000 | exempt | 0 |
| Savings interest 8,000 | exempt (≤ 20,000) | 0 |
| BTC gain 30,000 (licensed exchange, 2568) | exempt | 0 |
| Dividends — option A: final | 10% withheld | cost 4,000 |
| Dividends — option B: include | add 40,000 + credit 10,000 = 50,000 at 10% = 5,000; minus credit 10,000; minus withheld 4,000 | net **refund 9,000** versus option A's cost 4,000 → B better by 9,000 |
| Deposit interest — include | 10,000 at 10% = 1,000 minus withheld 1,500 | refund 500 |

Result: file ภ.ง.ด.90 (not 91, because dividends and interest are included). Net income becomes 350,000 + 50,000 + 10,000 = 410,000, still inside the 10% band — check this every time; if the added income crossed into 30%, option A would win.
