#!/usr/bin/env python3
"""Replay one trading rule over real OHLC bars, net of costs, and print a verdict.

Answers "is there anything left after costs?" before anyone writes a robot.
Pure Python stdlib. Reads a MetaTrader 5 bar export (tab, <DATE> <TIME> ...) or a
CSV with time,open,high,low,close.

Usage (every price input is in price units: EURUSD 1 pip = 0.0001):
  python -I setup_replay.py bars.csv --rule donchian --entry-bars 55 --exit-bars 20 --spread 0.0001 --slippage 0.00002 --commission 0 --trials 1
  python -I setup_replay.py bars.csv --rule session-breakout --range-start 10:00 --range-end 10:30 --flat-by 22:00 --spread 0.0001 --slippage 0.00002 --commission 0 --trials 3
  python -I setup_replay.py bars.csv --rule tsmom --entry-bars 252 --hold-bars 21 --spread 0.3 --slippage 0.05 --commission 0 --swap-long -0.05 --swap-short 0.02 --trials 1
  python -I setup_replay.py bars.csv --rule rsi2 --spread 0.5 --slippage 0.1 --commission 0 --trials 1

Fill rules: signal on a closed bar, entry at the next bar's open. A bar that touches
both stop and target counts as the stop. A gap through the stop fills at the open.
Close-only data is refused: it hides stops hit inside the bar and invents profit.
Exit codes: 0 = CONTINUE or WEAK, 2 = REJECT or NOT ENOUGH DATA, 1 = bad input.
"""

import argparse
import csv
import math
import random
import sys
from bisect import bisect_right
from datetime import datetime
from statistics import NormalDist, mean, stdev

MIN_TRADES = 100        # same floor as backtest-and-analytics step 2
MIN_OOS_TRADES = 30     # same floor as backtest-overfit.md section 2
OOS_SHARE = 0.30        # last 25-33% is held out (backtest-overfit.md section 2)
RANDOM_RUNS = 2000      # enough for a stable 95th percentile
POOL_SIZE = 10000       # random-time entries per side to draw from
MAX_CLOSE_ONLY = 0.5    # real bars almost always trade beyond their open and close
COST_STRESS = 1.5       # live spread is usually wider than the assumed one
TIME_FORMATS = ("%Y.%m.%d %H:%M:%S", "%Y.%m.%d %H:%M", "%Y-%m-%d %H:%M:%S",
                "%Y-%m-%dT%H:%M:%S", "%Y-%m-%d %H:%M", "%Y.%m.%d", "%Y-%m-%d")


class InputError(Exception):
    pass


def parse_time(text):
    for fmt in TIME_FORMATS:
        try:
            return datetime.strptime(text, fmt)
        except ValueError:
            continue
    raise InputError(f"cannot read time '{text}'. Use YYYY-MM-DD HH:MM or an MT5 export")


def load_bars(path):
    """Return [(time, open, high, low, close)], checked for order and sane prices."""
    with open(path, "rb") as fh:
        encoding = "utf-16" if fh.read(2) in (b"\xff\xfe", b"\xfe\xff") else "utf-8-sig"   # MT5 may export either
    with open(path, encoding=encoding, newline="") as fh:
        first = fh.readline()
        fh.seek(0)
        reader = csv.DictReader(fh, delimiter="\t" if "\t" in first else ",")
        names = {(n or "").strip("<> ").lower(): n for n in (reader.fieldnames or [])}
        time_col = names.get("time") if "date" not in names else None
        time_col = time_col or names.get("datetime")
        missing = [c for c in ("open", "high", "low", "close") if c not in names]
        if missing or not (time_col or "date" in names):
            raise InputError(f"missing columns {missing or ['time']}; found {list(names)}")
        bars = []
        for line, row in enumerate(reader, 2):
            if time_col:
                text = row[time_col] or ""
            else:
                text = row[names["date"]] or ""
                if "time" in names:
                    text += " " + (row[names["time"]] or "")
            try:
                o, h, l, c = (float(row[names[k]]) for k in ("open", "high", "low", "close"))
            except (TypeError, ValueError):
                raise InputError(f"line {line}: a price is not a number")
            if not (all(map(math.isfinite, (o, h, l, c))) and 0 < l <= min(o, c) and max(o, c) <= h):
                raise InputError(f"line {line}: high/low do not contain open/close, or price is not above 0")
            bars.append((parse_time(text.strip()), o, h, l, c))
    if any(a[0] >= b[0] for a, b in zip(bars, bars[1:])):
        raise InputError("bars are not in strictly rising time order")
    if len(bars) < 50:
        raise InputError(f"only {len(bars)} bars; export a longer history")
    flat = sum(h == max(o, c) and l == min(o, c) for _, o, h, l, c in bars) / len(bars)
    if flat > MAX_CLOSE_ONLY:
        raise InputError(f"{flat:.0%} of bars have no range beyond open/close (close-only data). Stops hit inside "
                         "the bar are invisible, so even random entries look profitable. Export real OHLC bars")
    return bars


def atr_series(bars, n=14):
    """Simple average true range, using bars up to and including i."""
    tr = [bars[0][2] - bars[0][3]]
    tr += [max(b[2], a[4]) - min(b[3], a[4]) for a, b in zip(bars, bars[1:])]
    out, total = [None] * len(bars), 0.0
    for i, x in enumerate(tr):
        total += x
        if i >= n:
            total -= tr[i - n]
        if i >= n - 1:
            out[i] = total / n
    return out


def run_trade(bars, i, side, risk, target_r, should_exit):
    """Enter at bars[i] open. Return (exit index, exit price, reason)."""
    entry = bars[i][1]
    stop = entry - side * risk
    target = entry + side * risk * target_r if target_r else None
    for j in range(i, len(bars)):
        _, o, h, l, _ = bars[j]
        if j > i and (o - stop) * side <= 0:
            return j, o, "gap"
        if (l <= stop) if side > 0 else (h >= stop):
            return j, stop, "stop"
        if target and ((h >= target) if side > 0 else (l <= target)):
            return j, target, "target"
        if should_exit(i, j, side):
            if j + 1 < len(bars):
                return j + 1, bars[j + 1][1], "rule"
            break
    return len(bars) - 1, bars[-1][4], "end of data"


# --- rules: each returns signal(i) -> (side, risk) or None, and should_exit(entry, j, side) ---

def rule_donchian(bars, a):
    atr = atr_series(bars)

    def signal(i):
        if i < a.entry_bars or not atr[i]:
            return None
        past = bars[i - a.entry_bars:i]
        if bars[i][4] > max(b[2] for b in past):
            return 1, a.atr_stop * atr[i]
        if bars[i][4] < min(b[3] for b in past):
            return -1, a.atr_stop * atr[i]

    def should_exit(entry, j, side):
        past = bars[max(0, j - a.exit_bars):j]
        return bars[j][4] < min(b[3] for b in past) if side > 0 else bars[j][4] > max(b[2] for b in past)
    return signal, should_exit


def rule_tsmom(bars, a):
    atr = atr_series(bars)

    def signal(i):
        if i < a.entry_bars or not atr[i]:
            return None
        change = bars[i][4] - bars[i - a.entry_bars][4]
        return (1 if change > 0 else -1, a.atr_stop * atr[i]) if change else None
    return signal, lambda entry, j, side: j - entry + 1 >= a.hold_bars


def rule_rsi2(bars, a):
    atr = atr_series(bars)
    closes = [b[4] for b in bars]

    def rsi2(i):
        moves = [closes[k] - closes[k - 1] for k in (i - 1, i)]
        up, down = sum(m for m in moves if m > 0), -sum(m for m in moves if m < 0)
        return 100 * up / (up + down) if up + down else 50

    def signal(i):
        if i < 200 or not atr[i]:
            return None
        trend = mean(closes[i - 199:i + 1])
        if closes[i] > trend and rsi2(i) < 10:
            return 1, a.atr_stop * atr[i]
        if closes[i] < trend and rsi2(i) > 90:
            return -1, a.atr_stop * atr[i]
    return signal, lambda entry, j, side: (closes[j] - mean(closes[max(0, j - 4):j + 1])) * side > 0


def rule_session(bars, a):
    if not (a.range_start and a.range_end and a.flat_by):
        raise InputError("session-breakout needs --range-start --range-end --flat-by (HH:MM, bar time of the file)")
    try:
        start, end, flat = (datetime.strptime(x, "%H:%M").time() for x in (a.range_start, a.range_end, a.flat_by))
    except ValueError:
        raise InputError("session times must be HH:MM")
    if not start < end < flat:
        raise InputError("session times must run start < end < flat-by within one day")
    levels, triggered = {}, set()
    for t, _, h, l, _ in bars:
        if start <= t.time() < end:
            hi, lo = levels.get(t.date(), (h, l))
            levels[t.date()] = (max(hi, h), min(lo, l))

    def signal(i):
        t, close = bars[i][0], bars[i][4]
        if t.date() not in levels or t.date() in triggered or not end <= t.time() < flat:
            return None
        if i + 1 >= len(bars) or bars[i + 1][0].date() != t.date() or bars[i + 1][0].time() >= flat:
            return None
        hi, lo = levels[t.date()]
        side = 1 if close > hi else -1 if close < lo else 0
        if side:
            triggered.add(t.date())     # first breakout of the day only
            return side, abs(bars[i + 1][1] - (lo if side > 0 else hi))

    def should_exit(entry, j, side):
        nxt = bars[j + 1][0] if j + 1 < len(bars) else None
        return nxt is None or nxt.date() != bars[entry][0].date() or nxt.time() >= flat
    return signal, should_exit


RULES = {"donchian": rule_donchian, "tsmom": rule_tsmom, "rsi2": rule_rsi2, "session-breakout": rule_session}


def result_of(bars, start, end, price, side, risk, a):
    """Entered at bars[start] open, left at bars[end] for price: the costs and the result in R."""
    nights = (bars[end][0].date() - bars[start][0].date()).days
    swap = ((a.swap_long if side > 0 else a.swap_short) or 0.0) * nights
    charges, credit = a.spread + 2 * a.slippage + a.commission + max(0.0, -swap), max(0.0, swap)
    gross, cost = (price - bars[start][1]) * side / risk, (charges - credit) / risk
    # the stress run raises what you pay, never what you are paid
    return {"gross": gross, "cost": cost, "net": gross - cost, "nights": nights, "stress": gross - (COST_STRESS * charges - credit) / risk}


def settle(bars, start, side, risk, a, should_exit):
    end, price, why = run_trade(bars, start, side, risk, a.target_r, should_exit)
    return {"held": end - start, "why": why, **result_of(bars, start, end, price, side, risk, a)}


def replay(bars, a):
    """One position at a time. Each trade also stores the result of the opposite side."""
    signal, should_exit = RULES[a.rule](bars, a)
    trades, i = [], 0
    while i < len(bars) - 1:
        found = signal(i)
        if not found or found[1] <= 0:
            i += 1
            continue
        side, risk = found
        start = i + 1
        t = settle(bars, start, side, risk, a, should_exit)
        i = start + t["held"]
        trades.append({"in": bars[start][0], "out": bars[i][0], "side": side, "risk": risk, **t,
                       "flip_net": settle(bars, start, -side, risk, a, should_exit)["net"]})
    return trades


def random_time_trades(bars, a, trades, seed=19):
    """Same side, costs, hours of the day and time in the market as the rule, at random bars.

    What a market pays for just being in it grows with the time held, so these trades are held as long as
    the rule's own. The rule's exits are not used: at a random bar they would leave sooner and look worse.
    """
    rng, times = random.Random(seed), [t["in"] for t in trades]
    holds = {}      # by hour of entry, so a rule that closes the same day is not given nights it never holds
    for t in trades:
        holds.setdefault(t["in"].time(), []).append(t["held"])
    starts = [i for i in range(1, len(bars) - 1) if bars[i][0].time() in holds]
    pool = {side: [] for side in {t["side"] for t in trades}}
    for side, results in pool.items():
        for _ in range(POOL_SIZE):
            i = rng.choice(starts)
            held = rng.choice(holds[bars[i][0].time()])
            end = min(i + held, len(bars) - 1)
            risk = trades[max(0, bisect_right(times, bars[i][0]) - 1)]["risk"]    # in line with that period
            results.append(result_of(bars, i, end, bars[end][1], side, risk, a)["net"])
    return pool


def t_stat(xs):
    if len(xs) < 2 or stdev(xs) == 0:
        return 0.0
    return mean(xs) / (stdev(xs) / math.sqrt(len(xs)))


def max_dd(xs):
    eq = peak = worst = 0.0
    for x in xs:
        eq += x
        peak = max(peak, eq)
        worst = max(worst, peak - eq)
    return worst


def beats_random(trades, seed):
    """Share of coin-flip-direction runs (same entry times, same costs) that this rule beats."""
    rng = random.Random(seed)
    actual = mean(t["net"] for t in trades)
    pairs = [(t["net"], t["flip_net"]) for t in trades]
    return sum(actual > mean(p[rng.random() < 0.5] for p in pairs) for _ in range(RANDOM_RUNS)) / RANDOM_RUNS


def beats_random_times(trades, pool, seed):
    """Share of runs with the same number of same-side trades at random times that this rule beats."""
    rng = random.Random(seed)
    actual = mean(t["net"] for t in trades)
    return sum(actual > mean(rng.choice(pool[t["side"]]) for t in trades) for _ in range(RANDOM_RUNS)) / RANDOM_RUNS


def assess(trades, trials, pool=None, seed=19, swap_given=True):
    if len(trades) < 2:
        return {"trades": len(trades)}, "NOT ENOUGH DATA", [f"{len(trades)} trades; need {MIN_TRADES}"]
    net = [t["net"] for t in trades]
    split = trades[0]["in"] + (trades[-1]["in"] - trades[0]["in"]) * (1 - OOS_SHARE)
    ins = [t["net"] for t in trades if t["in"] < split]
    oos = [t["net"] for t in trades if t["in"] >= split]
    loss = -sum(x for x in net if x < 0)
    s = {
        "trades": len(net), "win_rate": sum(x > 0 for x in net) / len(net),
        "gross_r": mean(t["gross"] for t in trades), "cost_r": mean(t["cost"] for t in trades),
        "net_r": mean(net), "t": t_stat(net), "pf": sum(x for x in net if x > 0) / loss if loss else math.inf,
        "max_dd_r": max_dd(net), "is_r": mean(ins) if ins else 0.0, "oos_r": mean(oos) if oos else 0.0,
        "oos_trades": len(oos), "stress_r": mean(t["stress"] for t in trades), "beats_times": beats_random_times(trades, pool, seed) if pool else 0.0,
        "beats_random": beats_random(trades, seed),
        # one-sided 5% level divided by the number of rule versions tried (Bonferroni), never below 2
        "t_needed": max(2.0, NormalDist().inv_cdf(1 - 0.05 / trials)),
    }
    # too few trades cannot reject a rule either: a good one often starts with losses
    if len(net) < MIN_TRADES or len(oos) < MIN_OOS_TRADES:
        return s, "NOT ENOUGH DATA", [f"{len(net)} trades ({len(oos)} held out); need {MIN_TRADES} and {MIN_OOS_TRADES}"]
    if s["net_r"] <= 0:
        return s, "REJECT", ["loses money after costs"]
    if s["oos_r"] <= 0:
        return s, "REJECT", ["loses money in the held-out last 30%"]
    weak = []
    if s["t"] < s["t_needed"]:
        weak.append(f"t {s['t']:.2f} is below {s['t_needed']:.2f} needed for {trials} version(s) tried")
    if s["beats_random"] < 0.95:
        weak.append(f"beats only {s['beats_random']:.0%} of coin-flip entries; need 95%")
    if s["beats_times"] < 0.95:
        weak.append(f"beats only {s['beats_times']:.0%} of same-direction trades at random times; need 95%, else the gain is the market's drift")
    if not swap_given and any(t["nights"] for t in trades):
        weak.append("trades were held overnight but --swap-long and --swap-short were not given")
    if s["stress_r"] <= 0:
        weak.append(f"edge is gone when costs are {COST_STRESS}x")
    return s, ("WEAK" if weak else "CONTINUE"), weak or ["go on to walk-forward and overfitting checks in backtest-and-analytics"]


def report(s, verdict, why, trades):
    if trades and "net_r" in s:
        print(f"period       {trades[0]['in']:%Y-%m-%d} to {trades[-1]['out']:%Y-%m-%d}")
        print(f"trades       {s['trades']} (held out: {s['oos_trades']})   win rate {s['win_rate']:.1%}")
        print(f"average R    gross {s['gross_r']:+.3f}  cost {s['cost_r']:.3f}  net {s['net_r']:+.3f}   t {s['t']:.2f} (need {s['t_needed']:.2f})")
        print(f"first 70%    {s['is_r']:+.3f}   held-out 30% {s['oos_r']:+.3f}   at {COST_STRESS}x cost {s['stress_r']:+.3f}")
        print(f"profit factor {s['pf']:.2f}   max drawdown {s['max_dd_r']:.1f}R   beats coin-flip entries {s['beats_random']:.0%}   random times {s['beats_times']:.0%}")
    print(f"{verdict}: " + "; ".join(why))


def write_trades(path, trades, risk_money):
    with open(path, "w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["date_in", "date_out", "side", "exit_reason", "r_multiple", "pnl"])
        for t in trades:
            w.writerow([t["in"], t["out"], "long" if t["side"] > 0 else "short", t["why"],
                        round(t["net"], 4), round(t["net"] * risk_money, 2)])


def build_parser():
    p = argparse.ArgumentParser(description="Replay one rule over real bars, net of costs.")
    p.add_argument("bars", help="MT5 bar export or CSV with time,open,high,low,close")
    p.add_argument("--rule", required=True, choices=sorted(RULES))
    p.add_argument("--spread", type=float, required=True, help="full spread, price units; 0 must be typed on purpose")
    p.add_argument("--slippage", type=float, required=True, help="per side, price units")
    p.add_argument("--commission", type=float, required=True, help="round trip, price units; 0 must be typed on purpose")
    p.add_argument("--swap-long", type=float, help="per night, price units, negative = you pay; left out = no verdict above WEAK for trades held overnight")
    p.add_argument("--swap-short", type=float)
    p.add_argument("--trials", type=int, required=True, help="rule versions, symbols and settings tried so far, this one included")
    p.add_argument("--entry-bars", type=int, default=55)
    p.add_argument("--exit-bars", type=int, default=20)
    p.add_argument("--hold-bars", type=int, default=21)
    p.add_argument("--atr-stop", type=float, default=2.0)
    p.add_argument("--target-r", type=float, default=0.0, help="0 = no target")
    p.add_argument("--range-start")
    p.add_argument("--range-end")
    p.add_argument("--flat-by")
    p.add_argument("--out", help="write trades CSV for equity_stats.py")
    p.add_argument("--risk-money", type=float, default=1000.0, help="money per 1R in --out")
    return p


def main(argv=None):
    a = build_parser().parse_args(argv)
    try:
        if not all(math.isfinite(v) for v in vars(a).values() if isinstance(v, float)):
            raise InputError("numbers must be finite")
        if min(a.spread, a.slippage, a.commission, a.target_r) < 0:
            raise InputError("costs and --target-r cannot be negative")
        if min(a.trials, a.entry_bars, a.exit_bars, a.hold_bars) < 1 or a.atr_stop <= 0:
            raise InputError("--trials and bar counts must be 1 or more, --atr-stop above 0")
        bars = load_bars(a.bars)
        trades = replay(bars, a)
        s, verdict, why = assess(trades, a.trials, random_time_trades(bars, a, trades) if trades else None, swap_given=None not in (a.swap_long, a.swap_short))
        if a.out:
            write_trades(a.out, trades, a.risk_money)
    except (InputError, OSError, UnicodeError, csv.Error) as e:
        print(f"ERROR: {e}", file=sys.stderr)
        return 1
    before, after = max(zip(bars, bars[1:]), key=lambda pair: pair[1][0] - pair[0][0])
    print(f"longest gap  {after[0] - before[0]} from {before[0]:%Y-%m-%d %H:%M}")
    report(s, verdict, why, trades)
    return 0 if verdict in ("CONTINUE", "WEAK") else 2


if __name__ == "__main__":
    sys.exit(main())
