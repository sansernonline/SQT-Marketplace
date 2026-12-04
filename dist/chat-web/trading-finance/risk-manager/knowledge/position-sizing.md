# skill: position-sizing

Use before a trade to set share size and stop placement

# Position Sizing (คำนวณขนาดไม้)

Size every trade from risk, not from conviction. General information, not investment advice.

## The formula — fixed-fractional

```
risk budget (บาท)   = capital × risk%            (default 1%, max 2%; higher only if the user writes it in CONTEXT.md)
risk per share      = |entry − stop|              (+ round-trip cost per share)
raw size (shares)   = risk budget ÷ risk per share
size                = round DOWN to the board lot (100 shares on SET)
position value      = size × entry
```

If there is no stop, stop and ask for one — no sizing without a stop. That includes the budget ceiling: do not turn the budget into a share count ("at most about 20,000 shares") until the stop is known, because any share number reads as how much to buy. Get the stop from the invalidation price in `technical-signals`.

Forex, CFDs (gold, indices), crypto or a prop-firm account → lots, pip value, margin, swap and daily loss limits are in [references/forex-cfd-crypto.md](references/forex-cfd-crypto.md). The rest of this file is SET shares.

TFEX futures (SET50, gold, USD) → contracts from multiplier, stop and margin are in [references/tfex-futures.md](references/tfex-futures.md).

## SET trading rules that change the answer

| Rule | Value |
|---|---|
| Board lot (ล็อต) | **100 shares**; 50 shares for a stock priced ≥ 500 baht for 6 consecutive months. Fewer shares trade on the odd-lot board (worse liquidity) |
| Daily price limit (ceiling/floor) | ±30% of previous close |
| Settlement | T+2 |
| ETFs / unit trusts tick | 0.01 baht at every price |

Tick size (ช่วงราคา) for SET/mai shares, in force from 16 Nov 2569 (2026) · SET cancels every order carried over from earlier days before Pre-open that day:

| Price (baht) | < 2 | 2–<5 | 5–<10 | 10–<25 | 25–<50 | 50–<100 | 100–<200 | 200–<400 | ≥ 400 |
|---|---|---|---|---|---|---|---|---|---|
| Tick | 0.01 | 0.02 | 0.02 | 0.05 | 0.10 | 0.25 | 0.50 | 1.00 | 2.00 |

SET changes ticks rarely, so check the SET page only when a user says the tick changed or a broker rejects a price, then update this table and `scripts/ticks.json` together. Source and check date: [references/sources.md](references/sources.md)

Why ticks matter: stop and entry must sit on a valid tick, and on a 9.90-baht stock one tick (0.02) is 0.2% — a "1-tick" stop is not a real stop.

## Workflow

1. Collect: capital in the trading account (not net worth; a separate "budget for this trade" is a ceiling, not capital: final size = the smaller of this calculation and the budget, show both), risk % (default 1%), entry, stop, and the user's broker commission (typical internet rate around 0.15–0.25% + 7% VAT on commission (รอยืนยัน — use the user's own broker statement)).
2. Snap entry and stop to valid ticks; put the stop just beyond the invalidation level, not on it.
3. Compute risk budget, risk per share (add round-trip cost per share), raw size, round down to 100.
4. **Sanity checks**
   - Concentration: position ≤ 10% of capital by default (≤ 20% for an ETF). If larger, reduce size — never widen the risk %.
   - Liquidity: position ≤ 5% of the stock's average daily value traded, so it can be exited in a day.
   - Gap risk: if the stock can gap past the stop (earnings, XD, news), assume the loss could be 1.5–2× planned.
   - Total open risk across all positions ≤ 5–6% of capital.
5. If rounding to 100 shares makes the risk exceed the budget, round down again; if size becomes 0, the stop is too wide for this account — skip the trade.

## Script

`size.mjs` does the arithmetic so the number is not worked out in the model's head: risk budget, risk per share (with cost), raw size, round down to the board lot, then the concentration cap (10% of capital, 20% for an ETF) and the liquidity cap (5% of average daily value, only when `avgDailyValue` is given). It reports which rule bound the size. Entry and stop must sit on a valid tick from `scripts/ticks.json` (the table above, with `checked` and `source`); an off-tick price stops the script.

```
node size.mjs <file.json> [--json]     # example file: scripts/example.json
node size.mjs --self-test
```

Input file: `{ "type": "share", "capital": 100000, "riskPct": 1, "entry": 48.5, "stop": 47.5, "costPerShare": 0.19 }` · `type` is `share` (default), `etf` (tick 0.01), `crypto` (needs `lot` = coin step, no tick check) or `forex` (`stopPips`, `pipValuePerLot`, `costPerLot`, `volumeStep`; formula in [references/forex-cfd-crypto.md](references/forex-cfd-crypto.md)). Optional: `lot` (default 100), `maxPositionPct`, `avgDailyValue`. Every number must be finite; a bad field stops the script with a message naming it. **No stop = the script stops** — it never sizes without one. A `riskPct` above 2 stops the script unless `riskPctApprovedBy` says where the user set it (for example `"CONTEXT.md 2026-10-28"`). Optional what-ifs that never change the size: `gapMultiplier` (1.5–2 when the price can gap past the stop) prints the gap loss · `openRiskPct` (risk already open, % of capital) prints total open risk and warns above 6% · forex `price` + `leverage` (+ `contractSize`, default 100,000) prints margin. Size 0 means the stop is too wide for the account: skip the trade.

**Script path:** installed from the marketplace: `ls -d ~/.claude/plugins/cache/*/trading-finance/*/skills/position-sizing/scripts/size.mjs | sort -V | tail -1` · in the SQT-Marketplace repo: `plugins/trading-finance/skills/position-sizing/scripts/size.mjs` · Node only, no dependencies.

## Why the risk % stays small — drawdown and the way back

Gain needed = drawdown ÷ (1 − drawdown): a 10% loss needs 11.1% back, 50% needs 100%. At 1% risk, 10 losses in a row cost about 9.6% (compounded) and need 10.6% back; at 5% risk the same streak costs 40% and needs 66.7%. Show the full table in [references/drawdown-recovery.md](references/drawdown-recovery.md) when a user asks to raise the risk %.

## Worked example

Capital 100,000 baht · risk 1% · entry 48.50 · stop 47.50 gives 800 shares by risk but only **200 shares** after the 10% concentration cap, which is the binding rule. Full steps: [references/worked-example.md](references/worked-example.md).

## Output

Risk budget · risk per share (with cost) · size in shares and baht · % of capital · which rule bound the size (risk, concentration, liquidity) · the one assumption that would change the answer. No sizing without a stop-loss.

Related: `risk-manager` agent applies these limits; log the planned size in `trade-journal`.


## reference: drawdown-recovery.md

# Drawdown and the gain needed to get back to even

Moved from `SKILL.md` (position-sizing) · arithmetic only: gain needed = drawdown ÷ (1 − drawdown) · show when a user asks to raise the risk %

| Drawdown | Gain needed to get back to even |
|---|---|
| 5% | 5.3% |
| 10% | 11.1% |
| 20% | 25% |
| 30% | 42.9% |
| 40% | 66.7% |
| 50% | 100% |
| 60% | 150% |
| 75% | 300% |
| 90% | 900% |


## reference: forex-cfd-crypto.md

# Sizing forex, Contracts for Difference (CFDs — gold, indices) and crypto

Same rule as shares: size from risk, never without a stop. What changes is the unit (lots or coins), leverage, and costs that run while the trade is open. General information, not investment advice.

Contents: 1 Read the symbol spec · 2 Forex and CFD formula · 3 Margin is not risk · 4 Costs while holding · 5 Crypto spot and perpetuals · 6 Prop-firm limits · 7 Worked example

## 1 · Read the symbol spec first

Every number below differs by broker and account. Read it from the platform (MetaTrader: right-click symbol → Specification; MQL `SYMBOL_TRADE_CONTRACT_SIZE`, `SYMBOL_VOLUME_MIN/STEP`) or the exchange's contract page, and note the date. If unknown → `(รอยืนยัน)`, never assume.

| Item | Common value — confirm per broker |
|---|---|
| Contract size, FX | 1 standard lot = 100,000 units of the base currency (mini 10,000 · micro 1,000) |
| Contract size, gold (XAUUSD) | often 100 oz per lot, but 1, 10 or 100 all exist |
| Pip | 0.0001 for most pairs · 0.01 for JPY pairs · a 5- or 3-digit quote has 10 points per pip |
| Volume step / minimum | often 0.01 lot |
| Account currency | USD, THB or other — pip value must end in this currency |

## 2 · Forex and CFD formula

```
risk money          = capital × risk%                      (same 1% default, 2% max as shares)
pip value per lot   = pip size × contract size              (in the quote currency)
                      → account currency = quote currency: use as is
                      → account currency = base currency: ÷ the pair price
                      → otherwise: × the quote→account rate
risk per lot        = stop distance (pips) × pip value per lot  + round-trip spread and commission per lot
lots                = risk money ÷ risk per lot             → round DOWN to the volume step
```

- If lots round to below the minimum, the stop is too wide for this account — skip the trade.
- EURUSD, 1 standard lot: 0.0001 × 100,000 = **10 USD per pip**. USDJPY, 1 lot: 0.01 × 100,000 = 1,000 JPY per pip ≈ 1,000 ÷ USDJPY rate in USD (at 150 → 6.67 USD).
- Use the stop from `technical-signals`; put it beyond the level plus the typical spread, not on it.

## 3 · Margin is not risk

```
margin = lots × contract size × price ÷ leverage            (then convert to account currency)
```

- High leverage lowers margin, not risk. A 1:500 account can still lose the whole balance; risk is set by lots × stop distance.
- Keep free margin well above the broker's stop-out level after all open positions, so a drawdown does not close trades at the worst price.
- Total open risk across all positions ≤ 5–6% of capital, as for shares. Correlated pairs (EURUSD and GBPUSD long) count as one bigger position.

## 4 · Costs while holding

| Cost | What to check |
|---|---|
| Spread | widens at the daily rollover and around news; use the real spread at the planned entry time |
| Commission | per lot, per side, on Electronic Communication Network (ECN) / raw-spread accounts |
| Swap (overnight) | charged or paid per lot per night; many brokers charge 3 nights on one weekday — read the spec |
| Weekend gap | FX and CFDs close for the weekend; a Monday gap can skip the stop → assume 1.5–2× planned loss on trades held over the weekend or news |

## 5 · Crypto spot and perpetuals

- **Spot:** size (coins) = risk money ÷ (entry − stop + fees per coin) → round down to the exchange's step size; check the minimum order value. Fees differ for maker and taker orders.
- **Perpetual futures:** leverage works as in section 3. The liquidation price must sit beyond the stop with room to spare; if it does not, cut leverage, not the stop. Funding is paid or received at fixed intervals set by the exchange — it is a holding cost like swap.
- Crypto trades every day; gaps come from thin weekend liquidity and exchange outages, not market closes.
- Before funding an exchange or broker account, check its licence and the user's local rules → `scam-check`.

## 6 · Prop-firm limits

Prop-firm challenges add hard limits that override the usual 1–2%.

- Read the firm's own rules and note the date: daily loss limit, maximum total loss, profit target, minimum trading days, news and weekend rules, whether Expert Advisors are allowed.
- Check **how the daily limit is measured** — from the day's starting balance or equity, at which server time it resets, whether floating losses count.
- Risk per trade ≤ daily loss limit ÷ the number of losing trades in a row you will allow in one day (for example 3–4), counting the risk of trades already open.
- Stop trading for the day at a buffer before the limit (for example at 80% of it), not at the limit.

## 7 · Worked example

Account 10,000 USD, risk 1% = **100 USD**. EURUSD long, entry 1.08500, stop 1.08200 = **30 pips**. Pip value 10 USD per lot; spread + commission ≈ 1 pip = 10 USD per lot.

- Risk per lot = 30 × 10 + 10 = 310 USD → lots = 100 ÷ 310 = 0.322 → round down to step 0.01 → **0.32 lots**
- Real risk = 0.32 × 310 = **99.2 USD (0.99%)**
- Margin at 1:100 = 0.32 × 100,000 × 1.085 ÷ 100 = **347 USD** — about 3.5% of the account; risk is still 1%
- Held over a weekend → plan for a possible 150–200 USD loss on a gap


## reference: sources.md

# Sources · position-sizing

Source: SET circular ปก.(ว) 4/2569 (15 Oct 2026, checked 2026-11-12) https://media.set.or.th/rulebook/circular-letter/attachment-file/379.pdf (unofficial English translation; Thai original not read) · SET tick page https://www.set.or.th/en/trading-units-tick-sizes-price-limits · SET changes ticks rarely (the SET tick page dated the previous table 30 Mar 2009), so check the SET page only when a user says the tick changed or a broker rejects a price, then update this table and `scripts/ticks.json` together.


## reference: tfex-futures.md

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


## reference: worked-example.md

# Worked example · position-sizing

## Worked example

Capital 100,000 baht, risk 1% = **1,000 baht**. Entry 48.50, invalidation 48.00 → stop 0.50 below at **47.50** (on the 0.10 tick). Risk per share = 1.00. Round-trip cost ≈ 0.2% × 2 × 48.50 ≈ 0.19 → use **1.19**.

- Raw size = 1,000 ÷ 1.19 = 840 → round down to board lot = **800 shares**
- Position value = 800 × 48.50 = **38,800 baht = 38.8% of capital** → fails the 10% concentration check
- Cap at 10% → 10,000 ÷ 48.50 = 206 → **200 shares** (9,700 baht); real risk = 200 × 1.19 = **238 baht (0.24%)**

Size if the user takes the trade: 200 shares, stop 47.50; the concentration limit, not the stop, is the binding rule here. A wider stop at 45.50 (below the 46.00 swing low) would give risk 3.19/share → 313 → 300 shares, but still capped at 200 by concentration.
