# Sizing TFEX futures (contracts from multiplier and margin)

Use when the user trades futures on TFEX (Thailand Futures Exchange), such as SET50 index futures, gold or USD futures, and asks how many contracts to open. Same rule as shares: size from risk and a stop, never from margin. General information, not investment advice.

Contents: 1 Read the contract spec · 2 Formula · 3 Margin and daily settlement · 4 Worked example · 5 Check before sending

## 1 · Read the contract spec first

Every number below must come from the TFEX contract specification page and the TFEX margin notice for the date of the trade. Write the page and date beside it. TFEX pages could not be read by script on 2026-11-29 (the site blocked automated access), so **no TFEX number in this file is confirmed** (รอยืนยัน · agent: open tfex.co.th → product → contract specification, and market data → margin notice, in a browser; ผู้ใช้: or read them from the broker app).

| Item | What it means | Where |
|---|---|---|
| Multiplier (ตัวคูณดัชนี / ขนาดสัญญา) | baht per 1 point (index) or per price unit (gold, USD) | contract specification |
| Tick size | smallest price step, in points or price units | contract specification |
| Initial margin, IM (หลักประกันเริ่มต้น) | baht per contract to open | TFEX margin notice; brokers may ask for more |
| Maintenance margin, MM (หลักประกันรักษาสภาพ) | level that triggers a margin call | same notice |
| Contract months, last trading day | when the series expires and how it settles (cash or delivery) | contract specification |
| Daily price limit | largest move allowed in one session, if any | contract specification |

## 2 · Formula

```
risk money          = capital × risk%                          (same 1% default, 2% max as shares)
risk per contract   = |entry − stop| × multiplier + round-trip commission and fees per contract
contracts by risk   = risk money ÷ risk per contract            → round DOWN to a whole contract
margin needed       = contracts × IM
contracts by margin = (capital × max share of capital you allow as margin) ÷ IM   → round down
contracts           = the smaller of the two
```

- If contracts by risk is 0, the stop is too wide for this account. Skip the trade or use a smaller contract on the same underlying if TFEX lists one (for example a mini or a smaller gold contract; check the spec).
- The stop distance is in points (index) or price units. Put it beyond the level, not on it, as in `technical-signals`.
- Total open risk across all positions, including shares and FX, stays at or under 5–6% of capital (same cap as [forex-cfd-crypto.md](forex-cfd-crypto.md) section 3). A long SET50 future and a portfolio of large SET shares move together; count them as one bigger position.
- Leverage lowers the margin, not the risk. One contract of an index future can lose many times its margin in a large move.

## 3 · Margin and daily settlement

- Futures are **marked to market** each day: the day's gain or loss is added to or taken from the account in cash, not only when you close (รอยืนยัน · agent: confirm the TFEX settlement rule and timing on tfex.co.th or the broker's derivatives agreement).
- If equity falls below MM, the broker issues a margin call. Usually you must top up to IM by a deadline, or the broker closes positions (รอยืนยัน · same sources; the deadline and the top-up level are set by the broker agreement).
- Keep free cash in the account above IM, so a normal day's move does not force a close at the worst price. A simple buffer: margin used ≤ half of the account's cash (house rule, not a TFEX rule).
- Margin rates change. TFEX can raise them in volatile markets, and a raise applies to open positions too. Re-read the margin notice before adding contracts.
- Near expiry, decide in advance to close or roll to the next month. Rolling costs a spread and fees on both legs; count them in the journal.

## 4 · Worked example

`ตัวอย่าง` (numbers chosen to show the steps, not confirmed TFEX values): capital 500,000 baht, risk 1% = **5,000 baht**. SET50 index futures long, entry 900.0, stop 890.0 = **10 points**. Multiplier 200 baht per point (รอยืนยัน). Commission and fees 100 baht per contract round trip (ตัวอย่าง). IM 20,000 baht per contract (ตัวอย่าง). House margin cap: 30% of capital.

- Risk per contract = 10 × 200 + 100 = **2,100 baht**
- Contracts by risk = 5,000 ÷ 2,100 = 2.38 → **2 contracts**
- Contracts by margin = (500,000 × 30%) ÷ 20,000 = 7.5 → 7 contracts
- Size = the smaller = **2 contracts** · real risk = 2 × 2,100 = 4,200 baht (0.84%) · margin used = 40,000 baht (8% of capital)
- A gap of 20 points past the stop at the open would cost 2 × 20 × 200 = 8,000 baht more. Hold through a holiday or a big event with that in mind ([market-watch/references/fx-macro-calendar.md](../../market-watch/references/fx-macro-calendar.md) for the dates).

## 5 · Check before sending

- Multiplier, IM and tick come from a TFEX page or the broker app with a date, or carry `(รอยืนยัน)`.
- Contracts were taken from risk first; margin only capped the number.
- Total open risk across shares, FX and futures is stated.
- Expiry date of the series and the plan at expiry are written down.
- Licence: TFEX futures are bought through a Thai derivatives broker licensed by the SEC (สำนักงาน ก.ล.ต.) (รอยืนยัน · agent: sec.or.th licence search). Check the broker in `scam-check` if it is not a known Thai securities company.

## Sources

- [TFEX · SET50 Index Futures product page](https://www.tfex.co.th/th/products/equity/set50-index-futures/market-data) · opened 2026-11-29 (product list only; contract specification and margin pages blocked automated reads, HTTP 302/403)
- [TFEX · Margin calculator](https://www.tfex.co.th/th/education/pricing-calculator/margin) · not readable by script on 2026-11-29
- Sizing method follows this skill's share and FX rules: [SKILL.md](../SKILL.md) · [forex-cfd-crypto.md](forex-cfd-crypto.md)
