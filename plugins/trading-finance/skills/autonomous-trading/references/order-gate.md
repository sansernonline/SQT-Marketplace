# order_gate.py · files, wiring and limits

Read when putting `scripts/order_gate.py` in front of a broker connection. Prices and money must use the same account currency through `value_per_price_unit`.

## Three JSON files

`limits.json` belongs to the owner. The robot's account may read it and must not be able to write it.
```json
{"symbols": ["XAUUSD"], "max_qty": 1, "max_risk_money": 100, "max_open_risk_money": 200,
 "max_daily_loss_money": 300, "max_trades_per_day": 5, "max_orders_per_minute": 3, "min_reward_risk": 0,
 "max_spread_share_of_stop": 0.1, "price_collar_pct": 0.5, "max_quote_age_seconds": 5, "live_enabled": false}
```
Example values, not advice. The owner sets the money limits; until then keep `(รอยืนยัน · ผู้ใช้: เพดานขาดทุน)` and stay on paper. `min_reward_risk: 0` suits trend rules that have no target.

`order.json` comes from the strategy.
```json
{"id": "2026-12-28-001", "symbol": "XAUUSD", "side": "buy", "qty": 0.1, "entry": 2000.0, "stop": 1990.0, "mode": "paper"}
```
Optional: `target` · `reduce_only: true` for an order that only shrinks an open position (then `entry` and `stop` may be left out). It still passes with the kill switch on, live trading off or the symbol off the list, so an open position can always be closed.
- `order_type`: `market` (default) · `limit` · `stop`. Risk of a `limit` order counts from its `entry`, of the others from the worse of `entry` and the live price. Only a `stop` order may have the market on the far side of its stop-loss, because it waits for the price to reach `entry`. For the other two that means the trade is already lost, and the gate blocks.
- `expires_at`: time with a zone, such as `2026-12-28T09:05:00+00:00`. Required when `mode` is `live`, at most 24 hours ahead; an order with `reduce_only` may leave it out or set a later time. The approval covers it, so an old approval stops working.

`state.json` comes from the broker connection, read fresh for every order, never from the strategy's own memory.
```json
{"symbol": "XAUUSD", "now": "2026-12-28T09:00:02+00:00", "quote_time": "2026-12-28T09:00:00+00:00", "bid": 1999.8, "ask": 2000.0,
 "value_per_price_unit": 100, "daily_pnl_money": -40, "open_risk_money": 0, "trades_today": 1,
 "orders_last_minute": 0, "position_qty": 0, "seen_order_ids": [], "kill_switch": false}
```
- `symbol`: the symbol the quote and `position_qty` belong to. It must match the order.
- `now`: when the file was written. More than `max_quote_age_seconds` away from the computer's own clock means the feed stopped, and the gate blocks. Keep the clock synchronised.
- `value_per_price_unit`: account money gained when price moves 1.0 on `qty` 1. In MT5 it is tick value ÷ tick size.
- `daily_pnl_money`: closed plus open result today, negative when losing.
- `position_qty`: positive long, negative short. `max_qty` caps one order and the position it would leave.
- `seen_order_ids`: text ids, as in the order.

## Order of work
1. Strategy writes `order.json`.
2. `check` → `BLOCK` ends it. `PASS <fingerprint>` goes on.
3. Paper: go on. Live: the owner approves this one order, and the fingerprint is stored with the approval, where the robot can read but not write. The fingerprint is not a secret: `check` prints it to the robot too, so it proves which order was approved, not that anyone approved it.
4. Refresh `state.json`, then `verify --approved <fingerprint>` immediately before sending. Any change to the order or the limits breaks the approval. Exit code other than 0 means do not send.
5. Log the order id into `seen_order_ids`, then send, then add fill price and slippage. In this order a crash or timeout in the middle cannot send twice. No answer from the broker: ask it for that order id before trying again, and use a new id only when the broker does not have it.

## What it does not do
- It does not send, cancel or watch orders, and cannot stop code that skips it. Keep broker keys only in the process that calls the gate.
- It does not set the kill switch. The monitor does, on daily loss, repeated errors or a stale feed.
- Worst case assumes stops fill at their price. A gap can lose more.
- Two orders checked at the same moment see the same state. Send one at a time.
