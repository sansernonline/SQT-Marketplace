---
name: market-watch
description: Use for a watchlist, news that moves my stocks or price alerts
---

# market-watch — watchlist, news that matters and price alerts

> **One rule:** every watched name has a reason, every news item is tied to a holding or thesis, and an alert says what to look at next, never what to buy or sell.

## Pick the part

| Job (what the user says) | Open |
|---|---|
| Following new stocks, or rebuilding a watchlist | [references/watchlist-setup.md](references/watchlist-setup.md) |
| Which news or events matter for my stocks, or the week ahead | [references/news-impact.md](references/news-impact.md) |
| Price or news alerts on watched symbols, with cooldowns | [references/alert-set.md](references/alert-set.md) |
| Short selling, HFT or API trading, or SET measures such as tick size and OTR fees | [references/set-trading-rules.md](references/set-trading-rules.md) |
| FOMC, NFP, US CPI or กนง. dates for FX, gold and index trades | [references/fx-macro-calendar.md](references/fx-macro-calendar.md) |

Templates: [references/watchlist-template.md](references/watchlist-template.md). Worked example: [references/worked-example.md](references/worked-example.md). The alert work is run by the `alert-dispatcher` agent.

## Steps every part shares

1. Tie each name or event to a reason the user wrote down: a thesis pillar or a holding.
2. Write down, before the event, what the user will do in each case (better than the thesis needs, as needed, worse).
3. Mark any date the company has not announced as "expected (not announced)". In a Thai reply, write the exact words `ยังไม่ประกาศ` next to that date (for example "วันที่งบ: ยังไม่ประกาศ"), then say where to look it up live (the company's investor-relations page or the exchange's company calendar). Do not offer an estimated date from memory, and that includes "it is usually around mid-February" and "last year it came out on the 14th", because a reader plans around any date you print. The legal filing deadline may be mentioned only as the latest allowed date, in words that say it is not the announcement date ("ต้องส่งไม่เกิน 45 วันหลังปิดไตรมาส ซึ่งเป็นเส้นตายตามกฎ ไม่ใช่วันประกาศ"; the deadlines and their sources are in `references/watchlist-setup.md` step 3).
4. In the final reply, say how the news ties to the holding (what part of the company's income it touches) and what to check next, even when live data is missing. Mark each unchecked figure `ยังไม่ได้ตรวจ`.

## Check before done

- General information, not investment advice. The skill never gives a buy or sell call.
- An alert carries the symbol, the level or event and the time only, never holdings, amounts, cost or P/L.
- A new scheduled task or notification channel needs the user's OK first; show the schedule and the message format before setting it up. When you cannot set it up yourself (no LINE or scheduler access), still show the proposed time and message and ask for that OK, so the user has a ready setup to apply.
- Never fill in a guessed date for news or results; "nothing scheduled" is a valid answer.
- Batch many symbol checks into one run, and respect the data source's rate limits.

Setting up a whole watchlist with alerts → playbook [market-watch](../../playbooks/playbook-market-watch.md). Before any trade that follows from a news item, follow the playbook [pre-trade](../../playbooks/playbook-pre-trade.md).
