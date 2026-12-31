---
name: backtest-and-analytics
description: Use when validating a backtest, overfitting risk or equity curve stats
---

# backtest-and-analytics — prove a trading strategy survives out-of-sample before real money

> **One rule:** an in-sample backtest proves nothing; a strategy is ready for paper trading only after out-of-sample walk-forward testing, realistic fees/slippage, and a drawdown check you can actually stomach.

## Use when
- Evaluating a backtest result, EA (Expert Advisor), or systematic trading rule before putting real money at risk.
- Computing or plotting equity curves, maximum drawdown, R-multiple distribution, monthly return heatmaps, or correlation across strategies.

Not for: finding or first-testing a strategy idea → `strategy-lab` · logging live trades or reviewing a copy-trade signal → `trade-journal` · calculating share or lot size per trade → `position-sizing` · writing MQL4/MQL5 code → `software-development:stack-mql`.

## Steps

1. **Check data and cost realism first.** Verify survivorship bias (delisted stocks included?), look-ahead bias (signals use only closed-bar data?), and transaction costs (broker commission + spread + slippage + swap/funding). Missing cost assumptions → mark `(รอยืนยัน)` and re-run with conservative estimates before judging profitability.
2. **Audit overfitting risk:**
   - Count tuned parameters and total trials tested. Many parameters on few trades (< 100 trades over the whole test, or < 3 market regimes) is curve-fitting. The out-of-sample part alone needs ≥ 30 trades.
   - Require **out-of-sample (OOS)** or **walk-forward** splits (train → validate → unseen test). Pass mark: walk-forward efficiency (annualised OOS return ÷ in-sample return) ≥ 50%, worked out in section 2 of `references/backtest-overfit.md`.
   - Run **Monte Carlo trade-order resampling** (≥ 1,000 shuffles) to estimate 95th-percentile maximum drawdown rather than trusting one historical path.
3. **Report decision-grade metrics** in one table: CAGR · Sharpe · Sortino · Max Drawdown (% and duration) · Win Rate · Profit Factor · Expectancy (in R) · Trade Count · Exposure (% time in market).
4. **Compute & visualize from real trade CSVs** using `python -I scripts/equity_stats.py <trades.csv> --capital <start>` (pure stdlib; computes Sharpe, Sortino, Max Drawdown %, 1,000-run Monte Carlo 95th-percentile drawdown, Profit Factor, Expectancy in R; `--self-test` verifies maths). When plotting is requested, render equity curve, underwater drawdown, and monthly return heatmap with `matplotlib`/`pandas`.
5. **Gate before live capital:** pass OOS + Monte Carlo → run forward paper-trading gate in `autonomous-trading` / `trade-journal` before risking real money. General educational information, not investment advice.

## Check before done
- Survivorship bias, look-ahead bias, and real fees/slippage were explicitly checked.
- Out-of-sample or walk-forward validation is separated from in-sample optimization.
- Drawdown risk (including Monte Carlo or worst-regime stress) is computed via `scripts/equity_stats.py` when CSV data is supplied.
- No guarantee of future profits and no recommendation to trade a specific ticker or EA live.

## References
- [`references/backtest-overfit.md`](references/backtest-overfit.md) — open for Probability of Backtest Overfitting (PBO), Deflated Sharpe Ratio, walk-forward windows, and risk-of-ruin checks
- `scripts/equity_stats.py` — stdlib backtest metrics and Monte Carlo drawdown calculator (`--self-test`)
