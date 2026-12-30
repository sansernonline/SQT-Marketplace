#!/usr/bin/env python3
"""Pre-trade gate: check one order against the owner's limits, print PASS or BLOCK.

Never talks to a broker. The strategy may read the limits file but must not write it.
A PASS carries a fingerprint of the exact order, limits and mode: an approval is good
for that order only.

Usage:
  python -I order_gate.py check  --order order.json --limits limits.json --state state.json
  python -I order_gate.py verify --order order.json --limits limits.json --state state.json --approved FINGERPRINT
  (verify re-runs every check, then compares the fingerprint; call it right before sending)

Exit codes: 0 = PASS, 2 = BLOCK, 1 = bad input (treat as BLOCK).
File shapes: see references/order-gate.md
"""

import argparse
import hashlib
import json
import math
import sys
from datetime import datetime, timedelta, timezone

MAX_APPROVAL = timedelta(hours=24)
ORDER_KEYS = {"id", "symbol", "side", "qty", "entry", "stop", "target", "mode", "reduce_only", "order_type", "expires_at"}
LIMIT_KEYS = {"symbols", "max_qty", "max_risk_money", "max_open_risk_money", "max_daily_loss_money",
              "max_trades_per_day", "max_orders_per_minute", "min_reward_risk", "max_spread_share_of_stop",
              "price_collar_pct", "max_quote_age_seconds", "live_enabled"}
STATE_KEYS = {"symbol", "now", "quote_time", "bid", "ask", "value_per_price_unit", "daily_pnl_money", "open_risk_money",
              "trades_today", "orders_last_minute", "position_qty", "seen_order_ids", "kill_switch"}


class InputError(Exception):
    pass


def no_constant(name):
    raise InputError(f"{name} is not allowed as a number")


def load(path, keys, optional=()):
    with open(path, encoding="utf-8-sig") as fh:
        data = json.load(fh, parse_constant=no_constant)
    if not isinstance(data, dict):
        raise InputError(f"{path}: expected one JSON object")
    missing, extra = keys - set(optional) - data.keys(), data.keys() - keys
    if missing or extra:
        raise InputError(f"{path}: missing {sorted(missing)}, unknown {sorted(extra)}")
    return data


def number(data, key, low=None, above=None):
    v = data[key]
    try:
        ok = isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)
    except OverflowError:       # a whole number too long for a float
        ok = False
    if not ok:
        raise InputError(f"{key} must be a number")
    if (low is not None and v < low) or (above is not None and v <= above):
        raise InputError(f"{key} = {v} is out of range")
    return v


def flag(data, key, default=None):
    v = data.get(key, default)
    if not isinstance(v, bool):
        raise InputError(f"{key} must be true or false")
    return v


def when(text):
    try:
        t = datetime.fromisoformat(text)
    except (TypeError, ValueError):
        raise InputError(f"'{text}' is not an ISO time")
    if t.tzinfo is None:
        raise InputError(f"'{text}' needs a time zone, for example 2026-12-28T09:00:00+00:00")
    return t.astimezone(timezone.utc)


def utc_now():
    return datetime.now(timezone.utc)


def fingerprint(order, limits):
    text = json.dumps([order, limits], sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(text.encode()).hexdigest()[:16]


def check(order, limits, state):
    """Return a list of reasons to block. Empty list = pass."""
    if order["side"] not in ("buy", "sell"):
        raise InputError("side must be buy or sell")
    if order["mode"] not in ("paper", "live"):
        raise InputError("mode must be paper or live")
    if order.get("order_type", "market") not in ("market", "limit", "stop"):
        raise InputError("order_type must be market, limit or stop")
    if not isinstance(limits["symbols"], list) or not isinstance(state["seen_order_ids"], list):
        raise InputError("symbols and seen_order_ids must be lists")
    if not all(isinstance(x, str) and x for x in [order["id"], *state["seen_order_ids"]]):
        raise InputError("order ids must be text, never empty or a number")
    side = 1 if order["side"] == "buy" else -1
    qty = number(order, "qty", above=0)
    bid, ask = number(state, "bid", above=0), number(state, "ask", above=0)
    held = number(state, "position_qty")
    reducing = flag(order, "reduce_only", False)
    market = ask if side > 0 else bid
    prices = {k: number(order, k, above=0) for k in ("entry", "stop", "target") if order.get(k) is not None}
    block = []

    # checks for every order
    max_age = number(limits, "max_quote_age_seconds", above=0)
    age = (when(state["now"]) - when(state["quote_time"])).total_seconds()
    if not 0 <= age <= max_age:
        block.append(f"quote is {age:.0f}s old")
    # both times above come from the same file, so a file that stopped updating looks fresh without this
    drift = (utc_now() - when(state["now"])).total_seconds()
    if abs(drift) > max_age:
        block.append(f"state file is {drift:.0f}s away from this computer's clock")
    if state["symbol"] != order["symbol"]:
        block.append(f"state is for {state['symbol']}, the order is for {order['symbol']}")
    if "entry" in prices and abs(prices["entry"] - market) / market * 100 > number(limits, "price_collar_pct", above=0):
        block.append(f"entry {prices['entry']} is too far from the market {market}")
    if "target" in prices and (prices["target"] - prices.get("entry", market)) * side <= 0 and not reducing:
        block.append("target is on the wrong side of the entry")
    if ask < bid:
        block.append("ask is below bid")
    if order["id"] in state["seen_order_ids"]:
        block.append(f"order id {order['id']} was already sent")
    if number(state, "orders_last_minute", low=0) >= number(limits, "max_orders_per_minute", above=0):
        block.append("order rate limit reached")
    # the approval covers expires_at too, so an old approval cannot be used on another day
    if order.get("expires_at") is not None:
        left = when(order["expires_at"]) - utc_now()
        if left <= timedelta(0):
            block.append(f"order expired at {order['expires_at']}")
        elif left > MAX_APPROVAL and not reducing:
            block.append("expires_at is more than 24 hours away")
    elif order["mode"] == "live" and not reducing:
        block.append("a live order needs expires_at")

    # an order that only shrinks an open position must stay possible after the owner stops trading:
    # kill switch on, live off, or the symbol taken off the list
    if reducing:
        if held * side >= 0 or qty > abs(held) * (1 + 1e-9):     # 0.1 + 0.1 + 0.1 is not exactly 0.3
            block.append(f"reduce_only does not match the open position {held}")
        return block

    if order["symbol"] not in limits["symbols"]:
        block.append(f"{order['symbol']} is not on the allowed list")
    if order["mode"] == "live" and not flag(limits, "live_enabled"):
        block.append("live trading is off in the owner's limits file")
    if flag(state, "kill_switch"):
        block.append("kill switch is on")
    if qty > number(limits, "max_qty", above=0):
        block.append(f"qty {qty} is over {limits['max_qty']}")
    elif abs(held + side * qty) > limits["max_qty"] * (1 + 1e-9):     # 0.2 + 0.1 is not exactly 0.3
        block.append(f"position would be {held + side * qty}, over {limits['max_qty']}")
    if number(state, "trades_today", low=0) >= number(limits, "max_trades_per_day", above=0):
        block.append("trades-per-day limit reached")
    if "stop" not in prices:
        return block + ["no stop-loss"]
    if "entry" not in prices:
        raise InputError("entry is missing")
    entry, stop = prices["entry"], prices["stop"]
    kind = order.get("order_type", "market")
    # a limit order never fills worse than its entry · for the others the worse of the planned entry and the live price counts
    fill = entry if kind == "limit" else max(entry, market) if side > 0 else min(entry, market)
    distance = (fill - stop) * side
    if distance <= 0 or (entry - stop) * side <= 0:
        return block + ["stop is on the wrong side of the entry"]
    waiting = kind == "stop"     # a stop order waits for the price to come to its entry
    leave = bid if side > 0 else ask     # the price that triggers the stop-loss: a buy is closed at the bid
    if waiting and (entry - market) * side <= 0:
        block.append(f"a stop order must wait beyond the market {market}")
    if not waiting and (leave - stop) * side <= 0:
        block.append(f"the market {leave} has already passed the stop {stop}")
    if "target" in prices and (prices["target"] - fill) * side <= 0:
        block.append(f"the market {market} has already passed the target {prices['target']}")
    risk = qty * distance * number(state, "value_per_price_unit", above=0)
    if risk > number(limits, "max_risk_money", above=0):
        block.append(f"risk {risk:.2f} is over {limits['max_risk_money']} per trade")
    open_risk = number(state, "open_risk_money", low=0)
    if open_risk + risk > number(limits, "max_open_risk_money", above=0):
        block.append(f"open risk would be {open_risk + risk:.2f}, over {limits['max_open_risk_money']}")
    lost = max(0.0, -number(state, "daily_pnl_money"))
    if lost + open_risk + risk > number(limits, "max_daily_loss_money", above=0):
        block.append(f"today's worst case would be {lost + open_risk + risk:.2f}, over {limits['max_daily_loss_money']}")
    if (ask - bid) / distance > number(limits, "max_spread_share_of_stop", above=0):
        block.append(f"spread is {(ask - bid) / distance:.0%} of the stop distance")
    need = number(limits, "min_reward_risk", low=0)
    if need:
        if "target" not in prices:
            block.append("no target, but the limits ask for a minimum reward to risk")
        elif (prices["target"] - fill) * side / distance < need:
            block.append(f"reward to risk is below {need}")
    return block


def main(argv=None):
    p = argparse.ArgumentParser(description="Check one order against the owner's limits.")
    p.add_argument("command", choices=["check", "verify"])
    for name in ("order", "limits", "state"):
        p.add_argument(f"--{name}", required=True)
    p.add_argument("--approved", help="fingerprint the approval was given for (verify)")
    a = p.parse_args(argv)
    try:
        if a.command == "verify" and not a.approved:
            raise InputError("verify needs --approved FINGERPRINT")
        order = load(a.order, ORDER_KEYS, optional=("target", "stop", "entry", "reduce_only", "order_type", "expires_at"))
        limits, state = load(a.limits, LIMIT_KEYS), load(a.state, STATE_KEYS)
        block = check(order, limits, state)
        mark = fingerprint(order, limits)
        if a.command == "verify" and a.approved != mark:
            block.append(f"approval {a.approved} is for a different order or different limits")
    except (InputError, OSError, ValueError, KeyError, TypeError) as e:
        print(f"ERROR (treat as BLOCK): {e}", file=sys.stderr)
        return 1
    for reason in block:
        print(f"- {reason}")
    print(f"BLOCK {mark}" if block else f"PASS {mark}")
    return 2 if block else 0


if __name__ == "__main__":
    sys.exit(main())
