# Forex and CFD through an offshore broker · legal status for a Thai and how to check the broker

Use when a Thai user trades or plans to trade forex (FX) or contracts for difference (CFD) on MT4/MT5 or a similar platform with a broker outside Thailand, or someone offers a forex account, signal, "fund manager" or course. Tax on the profit is in `income-tax-th` → `references/forex-cfd-tax.md`.

General information, not legal advice. Before real money leaves Thailand, the user asks the Bank of Thailand (ธนาคารแห่งประเทศไทย, ธปท., BOT) on **1213** (ศคง., office hours). This file never says a transfer is allowed; the user decides.

## The legal position in Thailand (checked 2026-11-29)

| Question | Answer | Source |
|---|---|---|
| Can a forex business get a licence in Thailand? | No. BOT has no policy to license forex trading businesses, so **no forex broker is licensed in Thailand**. | BOT FAQ items 2 and 7 · BOT news 2026-06-25 |
| What is the offence for running it? | Offering forex trading, or receiving or sending money to settle forex trades inside or outside Thailand, breaks the Exchange Control Act (พ.ร.บ.ควบคุมการแลกเปลี่ยนเงิน พ.ศ. 2485, via กฎกระทรวง ฉบับที่ 13 พ.ศ. 2497 ข้อ 3): fine up to **20,000 baht**, prison up to **3 years**, or both. | BOT FAQ items 2 and 5 · BOT news 2026-06-25 · PPTV 2026-06-25 |
| A Thai company acting as agent for a foreign broker and taking or paying money for clients? | Illegal: it counts as a foreign-payment business that needs a licence BOT does not issue. | BOT FAQ item 3 |
| Advertising or inviting the public to trade forex? | Falls under the public-fraud loan decree (พ.ร.ก.การกู้ยืมเงินที่เป็นการฉ้อโกงประชาชน พ.ศ. 2527): prison **5–10 years** and fine **500,000–1,000,000 baht**, plus up to **10,000 baht a day** while it continues. Teaching forex classes can fall under this when it amounts to inviting people to trade. | BOT FAQ items 5 and 8 · BOT news 2026-06-25 · PPTV 2026-06-25 |
| Pooling other people's money into one account to trade ("รับฝากเทรด", "AI เทรดให้", "การันตีผลตอบแทนรายเดือน")? | Illegal under the same decree (Ponzi law) and the Exchange Control Act. BOT says most such offers are Ponzi schemes. | BOT FAQ item 6 |
| Can an individual Thai open an account on a foreign broker's website himself? | BOT FAQ item 4 says yes, "within the limits BOT sets": the person invests abroad through a foreign broker, sends the money **through a Thai commercial bank**, up to **USD 5 million a year** per person, registered and reported to BOT. The limit is not split by wealth for individuals: every individual is a retail investor; only institutions and companies with assets of 5,000 million baht or more have no limit ([BOT exchange-control notice no. 32, 18 Apr 2565](https://www.bot.or.th/content/dam/bot/fipcs/documents/FOG/2565/EngPDF/25650062.pdf) · [ASCO guide 2568](https://www.asco.or.th/uploads/articles_attc/1756451038.pdf), viewed 2026-11-29), in shares, bonds, fund units, deposits, derivatives or investment-linked insurance. | BOT FAQ item 4 |
| Does leveraged forex or CFD count as "derivatives" in that list? | The rule text says yes for some: notice no. 32 item 20/3(2) lets a resident pay a non-resident to invest in derivatives that do **not** reference the baht and whose notional is in foreign currency (for example a EURUSD CFD); a pair with THB needs BOT approval first. But BOT FAQ item 7 says BOT does not support sending money out to speculate on exchange rates, so the two sources conflict (รอยืนยัน · ภายนอก: ask BOT 1213 or your bank whether it will send money to an offshore CFD account). | BOT notice no. 32 item 20/3(2) · BOT FAQ items 4 and 7 |
| Does the SEC (ก.ล.ต.) supervise forex? | No. Forex is not a securities, derivatives or digital-asset business under SEC law, so SEC licence lists do not cover forex brokers. The SEC still licenses people who give investment advice in Thailand (Investment Consultant licence). | PPTV 2022-09-19 report of an SEC statement · BOT FAQ item 8. Only a news report of the SEC text was opened (รอยืนยัน · agent: open the SEC's own statement; sec.or.th returned 403 on 2026-11-29) |

**What this means for the user.** There is no confirmed legal route yet. The narrowest route — the user's own money from the user's own Thai bank account to an account in the user's own name at the foreign broker, by bank transfer — is the only one BOT does not name as illegal, but it is not confirmed as allowed for leveraged forex or CFD, and BOT FAQ item 7 says BOT does not support sending money out to speculate on exchange rates (รอยืนยัน · ผู้ใช้: call BOT 1213 before sending money). Paying through a Thai agent, an introducer's personal account, a payment gateway, an e-wallet or a "local deposit" option is the part BOT names as illegal. In June 2026 BOT said it is working with DSI (กรมสอบสวนคดีพิเศษ) to block forex websites that collect money through payment gateways (BOT news 2026-06-25).

## Checking an offshore broker (before any deposit)

Run all 6 steps. One fail is enough to stop.

1. **Find the exact legal entity.** Read the footer and the client agreement. Groups run several companies: an EU or UK entity and an offshore entity under a different name. Write down which company holds **this** account, its licence number and its regulator.
2. **Check that regulator's own register, from the regulator's own website.** Type the address yourself; never follow the broker's link. Examples: UK FCA [Firm Checker](https://www.fca.org.uk/consumers/fca-firm-checker) · Cyprus CySEC investment-firm list and its "List of Approved Domains". The licence number, company name **and website domain** must all match. The FCA tells consumers to use only the contact details on its register, because scammers pose as authorised firms (FCA ScamSmart, viewed 2026-11-29).
3. **Check the warning lists.** IOSCO [I-SCAN](https://www.iosco.org/i-scan/) collects regulators' alerts and can be filtered by product "Derivatives (options, futures, binary options, CFDs, forex, swaps)". Also check the FCA Warning List and the Thai SEC [Investor Alert](https://market.sec.or.th/public/idisc/th/InvestorAlert). Not being listed proves nothing.
4. **Know which protections the entity gives.** The EU rules for retail CFD clients (ESMA 2018) cap leverage at 30:1 for major currency pairs, close positions at 50% of required margin, give negative-balance protection and ban bonuses. An offshore entity offering 1:500 or a deposit bonus is outside those rules, even when its group also owns an EU firm. ESMA found 74–89% of retail CFD accounts lose money.
5. **Test the money path.** Deposit only by bank transfer from your own account to an account in the broker entity's name. Make a small withdrawal before trading size, and keep the slip and statement.
6. **Read the people around the offer.** An introducer (IB), "coach" or LINE group that takes the deposit, guarantees a return or manages your account is a stop, whatever the broker is.

## Warning signs specific to forex and CFD

| Sign | Why it matters |
|---|---|
| "Licensed by BOT" or "licensed by SEC" for forex | Impossible: BOT issues no forex licence and SEC does not cover forex. |
| Deposit to a Thai personal account, an agent company, QR to a shop, or a payment gateway | BOT names receiving money for forex as the offence; the money is also outside the broker's client account. |
| Monthly fixed return, "AI/EA trades for you", "ฝากเทรด", profit sharing in a pooled account | BOT FAQ item 6: pooling public money is illegal and most such offers are Ponzi schemes. |
| Licence only from a registry that does not supervise conduct, or a number that is not on the regulator's own site | No real supervisor behind it. |
| Withdrawal needs a "tax", "fee" or "unlock deposit" first | Same pattern as every withdrawal-trap scam in `scam-check`. |
| Seminar or free course that ends in "open an account with my link" | BOT FAQ item 8: inviting people to trade forex can fall under the public-fraud loan decree. |
| A copy-trade or signal offer | Check the signal itself with `trade-journal` part `copy-trade-check`, after this file. |

If money is already gone, go back to `scam-check` "Already transferred — the first hour". Forex Ponzi cases go to DSI **1202** as well.

## Worked example (ตัวอย่าง)

User: "A LINE group says broker X is regulated, 1:1000 leverage, 50% deposit bonus, and I deposit by QR to 'X Thailand Co., Ltd.'"

Checks: QR to a Thai company for forex deposits (fail: BOT says this is illegal) · 1:1000 and a deposit bonus (fail: outside EU retail rules, so the account sits with an offshore entity) · "regulated" with no named regulator or licence number (fail until step 2 passes).

Bottom line: "Do not deposit this way. The payment route itself is what BOT names as illegal, and nothing protects the money. If you still want an offshore broker, find the exact entity on its regulator's own register first, then call BOT 1213 about sending money through your bank."

## Sources

- [BOT FAQ: คำถามพบบ่อยเกี่ยวกับ FOREX, items 1–8](https://www.bot.or.th/th/faqs/faqs-21.html) · viewed 2026-11-29
- [BOT news 2026-06-25: ธปท. ยืนยันไม่มีนโยบายให้ใบอนุญาตประกอบธุรกิจ FOREX](https://www.bot.or.th/th/news-and-media/news/news-20260625.html) · viewed 2026-11-29
- [PPTV 2026-06-25, report of the same BOT statement](https://www.pptvhd36.com/wealth/monetary/278311) · viewed 2026-11-29
- [PPTV 2022-09-19, SEC says forex is outside its supervision](https://www.pptvhd36.com/wealth/stock-investment/180854) · viewed 2026-11-29
- [FCA ScamSmart: how to avoid investment scams (Firm Checker, Warning List)](https://www.fca.org.uk/scamsmart/how-avoid-investment-scams) · viewed 2026-11-29
- [IOSCO I-SCAN alerts network](https://www.iosco.org/i-scan/) · viewed 2026-11-29
- [CySEC investment firms (Cypriot) and List of Approved Domains](https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/) · viewed 2026-11-29
- [ESMA 2018 press release: product intervention on CFDs and binary options](https://www.esma.europa.eu/sites/default/files/library/esma71-98-128_press_release_product_intervention.pdf) · viewed 2026-11-29
- [SEC Thailand Investor Alert](https://market.sec.or.th/public/idisc/th/InvestorAlert) · opened 2026-11-10 in `copy-trade-check`
