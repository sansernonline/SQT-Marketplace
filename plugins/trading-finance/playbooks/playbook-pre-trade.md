# playbook · pre-trade — before opening a position

Use when: about to buy or sell a stock · "how many shares should I buy" · "is it good to enter now".
Main principles: [`money-principles`](../principles/money-principles/SKILL.md) · [`trading.md`](../principles/money-principles/references/trading.md) · [`fundamentals.md`](../principles/money-principles/references/fundamentals.md) · [`market-watch.md`](../principles/money-principles/references/market-watch.md)
Main skills: `market-watch` · `technical-signals` · `position-sizing` · `trade-journal` · `backtest-and-analytics` · `stock-fundamentals` · `trade-journal` part `copy-trade-check`

> **Selling a stock already held:** do steps 1 and 2, skip steps 3 and 4 (they size a new position), then write in step 5: shares held and shares to sell, average cost, the thesis and whether its invalidation level was reached, fees and tax, and what is left after the sale. Short selling is a new position: do every step.

## ขั้นตอน (Steps — copy into the todo exactly)

1. Open `trading.md` first. Read capital, budget, entry, stop and price-history CSV from the user's message, finance folder (`watchlist.md`), or connected market-data tool; any missing owner fact is marked `(รอยืนยัน · ผู้ใช้: <what>)` and the work continues without stopping to ask. Read the thesis for this stock from `watchlist.md` (`market-watch` → `references/watchlist-setup.md` step 5); if none exists, draft the thesis, entry, and invalidation level under `market-watch`. If the trade copies another person's signals, check that source under `trade-journal` part `copy-trade-check` first · ใคร: หัวหน้าทีม
2. Open `fundamentals.md` and `market-watch.md`, then look at the price and signals under `technical-signals` (price history: the `date,close,volume` CSV collected in step 1 with the other inputs; none and no market-data tool → mark the signal part `(รอยืนยัน)`), the company's statements under `stock-fundamentals`, and the affecting news under `market-watch` — every number has a reference time. Asked "are the financials OK?": pass on the script's flags and the company's own trend, say peers were not compared unless the user supplied them, and give no verdict · ใคร: `market-analyst` ตัวใหม่
3. Have `risk-manager` calculate the position size under `position-sizing` from capital (the trading account), risk per trade and stop-loss distance, then check the portfolio's concentration; when the user also names a budget, the final size is the smaller of the script's size and the budget, and both numbers are shown · ใคร: `risk-manager` ตัวใหม่
4. If there is no stop-loss point, stop at this step and do not calculate the size · ใคร: `risk-manager` ตัวใหม่
5. Write an order the user places themselves — price, quantity, stop-loss point, target — then draft the trade journal entry under `trade-journal` · ใคร: หัวหน้าทีม (pressing send on the order is under "รออนุมัติ" (awaiting approval); the user presses it after the run ends)
6. ตรวจ the order — for a sale, the quantity is not above the shares held and the reason names the thesis, not the price paid; for a new position, the position size matches the result of step 3, there is a stop-loss point, every number has a reference time, and the order follows `trading.md` principles 1–4 and 8 (loss cap, size from the loss, exit written first, concentration, costs) and the step 2 summary follows `fundamentals.md` (no verdict, statement date shown) · ใคร: `reviewer` ตัวใหม่

## Done when

New position: an order ready to press that has a stop-loss point, a size that passed `risk-manager`, and a pre-entry journal entry. Sale: an order ready to press with the quantity, the reason and the costs, and the journal exit entry drafted. The user sends the order themselves.
