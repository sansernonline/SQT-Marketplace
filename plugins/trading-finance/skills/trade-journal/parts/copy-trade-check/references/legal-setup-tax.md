# Legal box, research, setup and costs, tax · copy-trade-check

Full text moved out of SKILL.md. Open it when the answer ends in subscribing with real money (legal), when the user asks for the top-Growth signal (research), when setting up the copy or counting costs (setup), or when asked about tax.

## Legal route in Thailand

The full legal text and its sources now live in one place: `scam-check` → [references/forex-cfd-broker-check.md](../../../../scam-check/references/forex-cfd-broker-check.md) (BOT issues no forex licence · the money path that is an offence · the USD 5 million route through a Thai bank · how to check an offshore broker). Read it before any answer that ends in subscribing with real money. **Before any real money leaves Thailand, the user asks BOT on 1213.** This skill never says a transfer is allowed; the user decides.

## Why not "highest Growth" (research)

Following the providers with the highest past cumulative return lost heavily on social-trading platforms; ranking by Sharpe ratio did better, and after costs no selection rule earned a positive abnormal return (Dorfleitner et al. 2018, Quarterly Review of Economics and Finance 70 — **abstract only read**). AAII's summary of the same data: copying the top leader lost about 92% over 36 months on Ayondo and about 79% over 29 months on Wikifolio. Popularity did not predict later returns on eToro (Nasr et al. 2026, abstract only). Base rate: 74–89% of retail CFD accounts lose money (ESMA 2018).

## Section 5 · Setup settings and costs

Settings from the MetaTrader 5 help ([signal subscriber](https://www.metatrader5.com/en/terminal/help/signals/signal_subscriber), read 2026-11-10):

| Setting | What it does | Set it to |
|---|---|---|
| Use no more than X% of deposit | Lot = provider lot × (follower balance ÷ provider balance) × X%, adjusted for currency. Official example: follower 8,000 EUR at 50%, provider 10,000 USD, EURUSD 1.2 → provider 1 lot becomes 0.48 lot. Higher follower leverage does not raise lots; lower leverage shrinks them (provider 1:100, follower 1:10 → 1 lot becomes 0.1) | From the sizing rule in SKILL.md |
| Stop if equity is less than | Below this equity the copying stops and all positions close · 0 = no limit | Never 0 · starting equity × (1 − L) |
| Deviation / slippage | Set in spreads · a requote widens it by 0.5 spread · a second requote drops sync until re-sync | Keep low; prefer the provider's broker server |
| Copy Stop Loss and Take Profit | SL/TP sit at the follower's broker, so they work while the terminal is off | On |

**Why our result will differ from the provider's.** The MQL5 Signals rules (VI.1) say subscriber results can differ. Causes named in the help: a different broker (other prices, spread and execution, so stops can trigger earlier), slippage and requotes, volume limits or missing symbols at the follower's broker, and any manual or EA trade on the following account. Pending orders are not copied. One account follows one signal. Prefer the same broker and server as the provider; section 8 measures the gap.

**Costs, counted before subscribing:**

| Cost | Fact | Source, read 2026-11-10 |
|---|---|---|
| Subscription | Monthly fee in USD set by the provider, paid up front for the period · no refund when the subscriber cancels (V.7) · MQL5 keeps 20% (V.6) · unsubscribing passes the locked payment to the provider · auto-renew covers at most 3 months and is cancelled if the price rises · a current minimum price was not found on an official page (รอยืนยัน) | [Signals rules](https://www.mql5.com/en/signals/rules) · [signal subscriber help](https://www.metatrader5.com/en/terminal/help/signals/signal_subscriber) · [provider help](https://www.metatrader5.com/en/terminal/help/signals/signal_provider) |
| VPS | The terminal must stay online. MetaTrader VPS list price: 15 USD for 1 month · 39 for 3 · 65 for 6 · 120 for 12 (10 USD a month) · full refund within the first 24 hours | [VPS plans](https://www.mql5.com/en/vps/forex-plans) |
| Spread and commission | The follower's broker, not the provider's; read the symbol spec | `position-sizing` forex reference |

**Break-even example.** A 20 USD signal plus a 15 USD VPS on a 1,500 USD account is 35 ÷ 1,500 = 2.3% a month (ตัวอย่าง).

## Section 9 · Tax

The remittance rule (ป.161/2566 and ป.162/2566), the unconfirmed income class, loss offset and the records to keep are in `income-tax-th` → [references/forex-cfd-tax.md](../../../../income-tax-th/references/forex-cfd-tax.md).
