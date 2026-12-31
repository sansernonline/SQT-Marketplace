# playbook · ea-check — before an EA or trading bot touches real money

Use when: an Expert Advisor (EA), trading bot or signal system is about to run on a real account · "EA นี้ใช้เงินจริงได้ยัง" · a backtest looks too good · a vendor or prop firm sells a ready-made robot.
Main principles: [`money-principles`](../principles/money-principles/SKILL.md) · [`trading.md`](../principles/money-principles/references/trading.md) principles 1, 2, 5, 6 and 8
Main skills: `backtest-and-analytics` (`scripts/equity_stats.py` · `references/backtest-overfit.md`) · `autonomous-trading` · `trade-journal` (paper trade · part `copy-trade-check`) · `position-sizing` · `scam-check` · if the software-development plugin is installed, `stack-mql` step "Never judge from optimized results"

## ขั้นตอน (Steps — copy into the todo exactly)

1. Read the EA file or vendor name, backtest report (period, symbol, spread, commission, parameter count), account size and daily/account loss caps from the supplied files or finance folder; mark any missing owner fact `(รอยืนยัน · ผู้ใช้: <what>)` and keep going. A vendor promising guaranteed returns or asking to deposit with an unlicensed broker goes to `scam-check` first and stops here · ใคร: หัวหน้าทีม
2. Audit the backtest against `trading.md` principles 6 and 9 using `backtest-and-analytics` (`references/backtest-overfit.md` and `scripts/equity_stats.py`): out-of-sample / walk-forward results, real spread/commission/slippage, Monte Carlo p95 drawdown, and parameter trials tested. Missing any of these → verdict is "not tested", not "passed" · ใคร: `risk-manager` ตัวใหม่
3. Check robustness: change each main parameter a little and rerun; results that collapse with a small change mean the EA fits past noise. Report the worst drawdown and the longest losing streak, not only the net profit · ใคร: `risk-manager` ตัวใหม่
4. Run it on a demo account for at least 30 trading sessions, and go on until 30 trades or 3 months, whichever comes first, logged separately under `trade-journal`, and compare the demo results with the backtest for the same period. A gap larger than costs explain → back to step 2 · ใคร: หัวหน้าทีม
5. Set the real-money size under `position-sizing` from the loss cap in step 1, never from the backtest's best month; write the stop rule for the EA itself (for example, switch off after a drawdown of X% or N losses in a row) · ใคร: `risk-manager` ตัวใหม่
6. ตรวจ — out-of-sample result, costs and parameter count are shown; the demo log exists; size works back from the loss cap; the switch-off rule is written; no number lacks its period. Switching the EA on with real money is under "รออนุมัติ" (awaiting approval) and the user does it · ใคร: `reviewer` ตัวใหม่

## Done when

The user has a one-page verdict (tested or not tested, with the missing evidence named), a demo log, a size from the loss cap and a written switch-off rule, and turns the EA on themselves.
