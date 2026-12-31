---
name: autonomous-trading
description: Use when building an automated trading bot, broker API or risk engine
---

# autonomous-trading — build, validate, and run a systematic trading bot with hard risk gates

> **One rule:** no algorithm or AI guarantees profit; positive long-term expectancy requires a closed-bar signal verified out-of-sample, a mandatory paper-trading gate, and programmatic pre-trade risk limits with a kill switch that no strategy code can bypass.

## Use when
- Designing or implementing an automated signal-to-execution trading bot (SET/TFEX, MetaTrader 5, or US equities/crypto).
- Integrating an official broker API (Settrade Open API, MetaTrader 5 Python, Alpaca Trading API) with pre-trade risk controls and monitoring.

Not for: finding or first-testing a strategy idea → `strategy-lab` · validating a standalone backtest CSV → `backtest-and-analytics` · logging manual trades or copy-trade signals → `trade-journal` · sizing one manual trade → `position-sizing` · writing raw MQL4/MQL5 syntax → `software-development:stack-mql`.

## Steps

1. **Define the strategy hypothesis and signal contract (zero look-ahead bias).**
   - Specify market/symbols, timeframe, entry trigger, hard stop-loss, take-profit or trailing exit, and max holding time using **closed-bar data only** (combining `stock-fundamentals`, `technical-signals`, and `market-watch` macro calendar).
   - Never fit rules on live account money or promise guaranteed return. General engineering and educational guidance, not licensed investment advice.
2. **Pass out-of-sample validation (`backtest-and-analytics`).**
   - Include real broker commission, VAT, spread, slippage, and survivorship-free data; run walk-forward OOS validation and `python -I <backtest-and-analytics>/scripts/equity_stats.py` (1,000-run Monte Carlo 95th-percentile drawdown). Reject strategies with < 100 trades over the whole test, < 30 trades out of sample, or walk-forward efficiency < 50% (`backtest-and-analytics`).
3. **Wire the official broker sandbox / paper API** per [`references/broker-apis-and-risk.md`](references/broker-apis-and-risk.md):
   - Thai SET/TFEX → Settrade Open API Sandbox (`developer.settrade.com`)
   - Forex/CFD/Futures → MetaTrader 5 Python (`pip install MetaTrader5`, demo account)
   - US Stocks/Crypto → Alpaca Paper Trading API (`alpaca-py`, `paper=True`)
4. **Build an independent Pre-Trade Risk Engine & Kill Switch** (modeled on SEC Rule 15c3-5 and FIA Best Practices, [`references/broker-apis-and-risk.md`](references/broker-apis-and-risk.md)):
   - Every order passes programmatic checks BEFORE reaching the broker: hard stop-loss attached (`position-sizing`), max per-order & per-symbol notional, price collar (fat-finger block), order-rate limit, daily max loss kill switch (cancels working orders + blocks new risk-increasing entries), and max portfolio drawdown circuit breaker.
   - Ready-made per-order check: `python -I scripts/order_gate.py check --order <o.json> --limits <l.json> --state <s.json>` prints PASS or BLOCK with reasons; `verify` ties an approval to that one order. File shapes and limits: [`references/order-gate.md`](references/order-gate.md).
   - Store risk ceilings in an owner-controlled config file; strategy and agent code have read-only access and can never raise limits.
5. **Run the mandatory Paper Trading Gate autonomously.**
   - Run the bot live in sandbox/paper mode for ≥ 30 trading sessions, going on until 30 trades or 3 months, whichever comes first (a bot that trades many times a day still runs all 30 sessions, because a few busy days show one market mood; one that trades rarely has shown too little after 30), reconciling fills, slippage, latency, and kill-switch tests against backtest expectations.
6. **Live promotion gate (`รออนุมัติ` per `superuser` `autonomy.md`).**
   - Signal scanning, backtesting, paper execution, and daily audit reports run **100% autonomously**.
   - Switching to live real-money API keys and setting capital / daily-loss ceilings stay strictly under owner approval (`รออนุมัติ`).

## Check before done
- Strategy uses closed-bar inputs only and includes realistic transaction costs and slippage.
- Independent pre-trade risk engine enforces stop-loss, notional cap, price collar, rate throttle, and daily-loss kill switch.
- Bot is wired to an official sandbox/paper environment first with reconciliation logging and audit trail.
- Live real-money keys and capital ceilings remain under `รออนุมัติ`; no guaranteed-profit claim appears anywhere.

## References
- [`references/broker-apis-and-risk.md`](references/broker-apis-and-risk.md) — official Settrade, MetaTrader 5 Python, and Alpaca API pointers plus SEC Rule 15c3-5 & FIA risk control checklist (checked 2026-12-21)
- [`references/order-gate.md`](references/order-gate.md) — open when wiring `scripts/order_gate.py` in front of a broker connection
