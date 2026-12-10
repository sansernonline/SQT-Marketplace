# playbook · market-watch — set up a watchlist with news and price alerts

Use when: "ช่วยตามหุ้นพวกนี้ให้หน่อย" · rebuilding a watchlist · wanting alerts on price levels, results dates or SET measures for held stocks · trading SET stocks often or through an API.
Main principles: [`money-principles`](../principles/money-principles/SKILL.md) · [`market-watch.md`](../principles/money-principles/references/market-watch.md)
Main skills: `market-watch` (`watchlist-setup.md` · `news-impact.md` · `alert-set.md` · `set-trading-rules.md`) · `stock-fundamentals` · agents `market-analyst` and `alert-dispatcher`

## ขั้นตอน (Steps — copy into the todo exactly)

1. Collect the symbols, the reason each is watched (holding or thesis pillar), the alert channel the user already has, and how often they trade. A name with no reason is dropped or written down as "no reason yet" · ใคร: หัวหน้าทีม
2. Build the watchlist under `watchlist-setup.md`: one row per symbol with its reason, the levels and events that matter, and the plan for each case written before the event · ใคร: `market-analyst` ตัวใหม่
3. Mark dates: results and dividend dates only when announced (`ยังไม่ประกาศ` otherwise), macro dates from `fx-macro-calendar.md`, and, for frequent traders, the SET measures that apply to each symbol now (`set-trading-rules.md`) · ใคร: `market-analyst` ตัวใหม่
4. Draft the alerts under `alert-set.md`: symbol, level or event, cooldown, one batched run, and the message format with no holdings or amounts · ใคร: `alert-dispatcher` ตัวใหม่
5. ตรวจ — every symbol has a reason and a written plan; no guessed date; every SET measure has its source and check date; alert messages carry no holdings, cost or P/L; the run batches symbols within the data source's limits · ใคร: `reviewer` ตัวใหม่ · fail → back to step 2
6. Show the schedule and message format. Turning on a scheduled task or a new notification channel is under "รออนุมัติ" (awaiting approval) · ใคร: หัวหน้าทีม

## Done when

The watchlist file has a reason and plan per symbol, dates are sourced or marked `ยังไม่ประกาศ`, and the alert schedule is shown to the user for approval.
