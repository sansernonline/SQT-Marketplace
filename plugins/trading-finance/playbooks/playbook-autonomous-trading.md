# playbook · autonomous-trading — build, verify and paper-test a systematic trading bot

Use when: building or automating a rule-based trading system · connecting Settrade Open API, MetaTrader 5 or Alpaca · backtesting signals and enforcing automated pre-trade risk controls before live deployment
Result: validated strategy specification, OOS + Monte Carlo report, broker sandbox integration with independent pre-trade risk engine and kill switch, ≥ 30-session paper-trade journal, and a `รออนุมัติ` live-enablement checklist (never guarantees profit)
Main principles: [`money-principles`](../principles/money-principles/SKILL.md) · [`trading.md`](../principles/money-principles/references/trading.md) principles 1–6, 8 and 9
Main skills: `autonomous-trading` · `backtest-and-analytics` (`scripts/equity_stats.py` · `references/backtest-overfit.md`) · `position-sizing` · `technical-signals` · `trade-journal` · `software-development:developer` (if installed, for code modules)

## ขั้นตอน (Steps — copy into the todo exactly)

1. Open `trading.md` and `autonomous-trading` first. Define the market, symbols, timeframe, closed-bar signal rules (no look-ahead bias), exit/stop-loss logic, and cost model (commission, spread, slippage) from user inputs or Tier-1 research + 3-agent vote (`voting.md`); mark unknown owner account limits `(รอยืนยัน · ผู้ใช้: <what>)` and continue without stopping to ask · ใคร: `market-analyst` ตัวใหม่
2. Run walk-forward / out-of-sample backtesting with real costs and evaluate stability with `backtest-and-analytics` (`references/backtest-overfit.md` and `scripts/equity_stats.py` — Sharpe, Sortino, Max DD, Profit Factor, Expectancy R, 1,000-run Monte Carlo p95 DD, parameter count tested). Any strategy that fails OOS or collapses on small parameter perturbations is rejected before coding broker execution · ใคร: `risk-manager` ตัวใหม่
3. Design and build the broker sandbox connector (`Settrade Open API`, `MetaTrader 5 Python`, or `Alpaca Paper API` per `autonomous-trading/references/broker-apis-and-risk.md`) separated strictly from an independent pre-trade risk engine enforcing hard stop-loss presence, position sizing (`position-sizing`), fat-finger price/size collar, order-rate throttle, and daily-loss kill switch (SEC Rule 15c3-5 / FIA best practices; delegate code modules to software-development developer if installed) · ใคร: `worker` ตัวใหม่
4. Run automated dry-run risk tests proving the risk engine rejects orders with missing stop-loss, oversized lot, price-collar breach, or daily-loss kill-switch trigger, then execute paper/sandbox trading logged separately in `trade-journal` for the mandatory ≥ 30-session gate (going on until 30 trades or 3 months, whichever comes first) comparing paper fills against backtest expectations · ใคร: `risk-manager` ตัวใหม่
5. Check (ตรวจ) the full package against `trading.md` principles 1–6, 8 and 9: closed-bar signal integrity, OOS + Monte Carlo metrics with date and costs, passing pre-trade risk-engine rejection tests, ≥ 30-session paper-log readiness, zero hardcoded secrets, zero profit-guarantee language, and live broker API keys plus live risk ceilings placed under `รออนุมัติ` · ใคร: `reviewer` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์)
6. Deliver the report with test evidence, logged decisions (`D<n>`), paper-gate checklist, and the `รออนุมัติ` items (owner supplies live API keys, sets hard loss ceilings, and switches live mode on) · ใคร: หัวหน้าทีม

## Done when

OOS + Monte Carlo stats pass with real costs · the independent pre-trade risk engine and kill switch pass negative rejection tests · sandbox/paper logging runs cleanly for the ≥ 30-session gate · no secrets or profit guarantees appear · live activation stays under `รออนุมัติ`
