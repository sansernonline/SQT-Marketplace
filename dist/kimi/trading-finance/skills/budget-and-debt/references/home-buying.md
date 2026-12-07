# Home Buying (ซื้อบ้าน · ซื้อคอนโด) — down payment, loan size, fees and first-year cost

General information, not financial advice. The bank decides the loan; every rate, fee and loan amount is confirmed with the bank and the Land Office (สำนักงานที่ดิน) in writing before the user signs.

> **One rule:** size the purchase from the monthly payment the user's real budget can carry, then add every one-off cost for year 1, before looking at the listing price.

## Use when
- "ซื้อบ้านหลังแรก" · "กู้ได้เท่าไหร่" · "ต้องมีเงินดาวน์เท่าไหร่" · "ค่าโอนเท่าไหร่" · buying a 2nd home or condo
- Not for: an existing home loan whose rate is ending → `home-refinance.md` · a refused loan → `credit-bureau.md` · the home-loan interest tax deduction → `income-tax-th` skill (`deductions-2569.md`)

## Steps
1. **Monthly room from the budget.** Take 2–3 months of real statements (`personal-budget.md`). Room = take-home income − living costs − every existing debt payment − savings. Keep the emergency fund untouched (`emergency-fund.md`); the down payment comes from other money.
2. **Loan the payment supports.** Max loan = payment × (1 − (1 + r)^−n) ÷ r, with r = yearly rate ÷ 12 and n = months. Check a payment with `node scripts/refinance.mjs pmt <loan> <rate %> <months>` (path: `home-refinance.md`). Use the bank's rate after the promo (MRR − x), not the promo rate, so the payment still fits in year 4.
3. **What the bank will lend.** Banks cap the payment at a share of income (debt service ratio, DSR) and cap age at the last payment; both are each bank's own rules (ยังไม่ได้ตรวจ · ask the loan officer for the DSR and age limit in writing). The BOT caps only the loan-to-value (LTV) ratio, below.
4. **Down payment = price − loan**, where loan = min(LTV cap × appraised value, what the bank approves, what step 2 allows). The bank appraises; a price above appraisal is paid in cash.
5. **Add the one-off costs** (table below) and the yearly running costs.
6. **Lay out year 1** (worked example) and 2–3 price options side by side; the user picks.

## BOT LTV cap (loan ÷ collateral value)

| Collateral value | 1st contract | 2nd contract | 3rd contract on |
|---|---|---|---|
| Normal rule, under 10 million baht | 100%, plus up to 10% top-up for furnishing | 80–90% (depends on how long the 1st loan has been paid) | 70% |
| Normal rule, 10 million baht and over | 90% | 80% | 70% |
| **Relaxed, contracts signed 1 Jul 2026 – 30 Jun 2027 (B.E. 2569–2570)** | 100% (10% top-up for under 10 million is the normal rule) | 100% | 100% |

Relaxed row: BOT notice ที่ 30/2569, which sets 100% for under 10 million from the 2nd contract and for 10 million and over from the 1st contract (checked 2026-12-02). Normal rows: Krungsri the Coach and REIC (รอยืนยัน · agent: open the BOT LTV base notice for the 2nd-contract condition, 2 or 3 years paid). After 30 Jun 2027 check bot.or.th for an extension. LTV is a ceiling; the bank can lend less.

## One-off costs at transfer (กรมที่ดิน and Revenue Department)

| Item | Normal rate | Who pays |
|---|---|---|
| Transfer fee (ค่าธรรมเนียมการโอน) | 2% of the appraised value | Split as the sale contract says; often 50/50 |
| Mortgage registration (ค่าจดจำนอง) | 1% of the mortgage amount, max 200,000 baht | Buyer |
| **Fee cut to 0.01%** (transfer and mortgage) | Until 30 Jun 2027 (B.E. 2570), when the price and the appraised value are each at most 7 million baht, the mortgage is at most 7 million, the buyer is a Thai individual, and transfer and mortgage are registered together | — |
| Specific business tax (ภาษีธุรกิจเฉพาะ) | 3.3% of the higher of price or appraised value, when the seller sells within 5 years of acquiring; exempt when the home is the seller's residence ("อันเป็นแหล่งสำคัญ") and the seller's name has been in its house registration for at least 1 year from the date acquired (stamp duty applies instead). Source: Royal Decree No. 342 B.E. 2541, s. 4(6)(ค), given 24 Dec 2541, Royal Gazette vol. 115 part 102 (rd.go.th/2818.html, opened 2026-12-07) | Seller, unless the contract says otherwise |
| Stamp duty on the transfer | 0.5% (1 baht per 200 baht), only when specific business tax does not apply | Seller, unless the contract says otherwise |
| Seller's withholding income tax | Varies by seller and years held; estimate with the Land Office calculator https://eqlands.dol.go.th/rcal/note | Seller, unless the contract says otherwise |
| Stamp duty on the loan contract · appraisal · fire insurance | As in `home-refinance.md` step 4 (0.05% max 10,000 baht · GSB appraisal 2,000–3,700 baht) | Buyer |
| Mortgage reducing term assurance (MRTA) | Optional; quote from the bank and an outside insurer, compare with the cover the user already has (`retirement-and-insurance` skill) (ยังไม่ได้ตรวจ amounts) | Buyer |

Condo extras: sinking fund (one-off) and common fee (yearly) are in the developer's sale contract; read the amounts there. Fees: กรมที่ดิน fee schedule and the Royal Gazette notice, checked 2026-12-02 (sources in [`sources.md`](sources.md)). Read the sale contract for who pays each line before counting it.

## Worked example (ตัวอย่าง only; real numbers come from the bank and the contract)

Condo, first home, price 3,000,000 baht, appraised 2,800,000 baht, signed and transferred in Dec 2026. Loan 2,700,000 baht (90% of price; within the 100% LTV cap of the appraised value), 30 years, rate for sizing 5.5% (ตัวอย่าง, use the bank's MRR − x).

| Line | Baht |
|---|---|
| Down payment (price − loan) | 300,000 |
| Transfer fee 0.01% × 2,800,000, buyer's half | 140 |
| Mortgage fee 0.01% × 2,700,000 | 270 |
| Stamp duty on loan 0.05% × 2,700,000 | 1,350 |
| Appraisal (GSB range, upper end) | 3,700 |
| Fire insurance, sinking fund, common fee year 1 | (from the quote and the contract) |
| Payments year 1: 12 × 15,330 (`refinance.mjs pmt 2700000 5.5 360`) | 183,960 |
| **Year 1 total before insurance and condo fees** | **489,420** |

Without the fee cut, the buyer's half of the transfer fee would be 28,000 and the mortgage fee 27,000, so 54,590 more. If the bank caps DSR at 40% (ยังไม่ได้ตรวจ, ask the bank), a 15,330 payment needs about 38,300 baht income a month with no other debts.

## Check before done
- Payment sized at the rate after the promo, and the emergency fund left whole
- Every one-off cost listed with who pays, from the sale contract
- The fee cut's end date and 7-million cap checked against the transfer date
- The user picks the price; no bank or project named as "the best"
