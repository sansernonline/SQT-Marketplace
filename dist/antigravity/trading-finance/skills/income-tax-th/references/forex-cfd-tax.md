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
