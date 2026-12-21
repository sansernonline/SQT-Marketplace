#!/usr/bin/env python3
"""Compute decision-grade backtest & equity-curve analytics from a CSV of trades
(CAGR proxy, Sharpe, Sortino, Max Drawdown %, Win Rate, Profit Factor, Expectancy in R,
and 1,000-run Monte Carlo 95th-percentile drawdown). Pure Python stdlib.

Expected CSV columns: pnl (required), r_multiple (optional), date_out (optional).

Usage:
  python -I equity_stats.py trades.csv --capital 100000
  python -I equity_stats.py trades.csv --capital 100000 --json
  python -I equity_stats.py --self-test
"""

import argparse
import csv
import json
import math
import random
import tempfile
from pathlib import Path


def max_drawdown(pnls, capital):
    eq = capital
    peak = capital
    worst_dd_pct = 0.0
    for p in pnls:
        eq += p
        if eq > peak:
            peak = eq
        if peak > 0:
            dd = (peak - eq) / peak
            if dd > worst_dd_pct:
                worst_dd_pct = dd
    return worst_dd_pct * 100.0, eq


def compute_stats(rows, capital=100000.0, mc_runs=1000, seed=42):
    pnls = [float(r["pnl"]) for r in rows]
    n = len(pnls)
    if n == 0:
        raise ValueError("no trades in CSV")
    wins = [p for p in pnls if p > 0]
    losses = [p for p in pnls if p < 0]
    gross_win = sum(wins)
    gross_loss = abs(sum(losses))
    pf = (gross_win / gross_loss) if gross_loss > 0 else float("inf")
    win_rate = (len(wins) / n) * 100.0
    dd_pct, end_eq = max_drawdown(pnls, capital)
    net_ret_pct = ((end_eq - capital) / capital) * 100.0

    # Per-trade return ratios for Sharpe / Sortino (annualization omitted unless frequency given)
    rets = [p / capital for p in pnls]
    mean_r = sum(rets) / n
    var = sum((x - mean_r) ** 2 for x in rets) / max(n - 1, 1)
    std = math.sqrt(var)
    downside = [min(0.0, x) ** 2 for x in rets]
    down_std = math.sqrt(sum(downside) / max(n - 1, 1))
    sharpe_per_trade = (mean_r / std) if std > 0 else 0.0
    sortino_per_trade = (mean_r / down_std) if down_std > 0 else 0.0

    r_vals = [float(r["r_multiple"]) for r in rows if r.get("r_multiple") not in (None, "")]
    exp_r = (sum(r_vals) / len(r_vals)) if r_vals else None

    # Monte Carlo trade-order resampling
    rng = random.Random(seed)
    mc_dds = []
    buf = list(pnls)
    for _ in range(mc_runs):
        rng.shuffle(buf)
        d, _ = max_drawdown(buf, capital)
        mc_dds.append(d)
    mc_dds.sort()
    p95_dd = mc_dds[min(int(0.95 * len(mc_dds)), len(mc_dds) - 1)]

    return {
        "trades": n,
        "sample_warning": "too few trades (< 100) to rule out overfitting" if n < 100 else None,
        "start_capital": capital,
        "end_capital": round(end_eq, 2),
        "net_return_pct": round(net_ret_pct, 2),
        "win_rate_pct": round(win_rate, 2),
        "profit_factor": round(pf, 3) if math.isfinite(pf) else "inf",
        "expectancy_r": round(exp_r, 3) if exp_r is not None else None,
        "sharpe_per_trade": round(sharpe_per_trade, 3),
        "sortino_per_trade": round(sortino_per_trade, 3),
        "historical_max_dd_pct": round(dd_pct, 2),
        "monte_carlo_p95_dd_pct": round(p95_dd, 2),
        "mc_runs": mc_runs,
    }


def self_test():
    sample = "pnl,r_multiple\n1500,1.5\n-1000,-1.0\n2000,2.0\n-1000,-1.0\n1200,1.2\n"
    with tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False, encoding="utf-8") as tf:
        tf.write(sample)
        p = Path(tf.name)
    try:
        with p.open("r", encoding="utf-8") as fh:
            rows = list(csv.DictReader(fh))
        res = compute_stats(rows, capital=100000.0, mc_runs=200, seed=7)
        assert res["trades"] == 5
        assert res["end_capital"] == 102700.0
        assert res["win_rate_pct"] == 60.0
        assert res["profit_factor"] == 2.35
        assert res["expectancy_r"] == 0.54
        assert res["monte_carlo_p95_dd_pct"] >= res["historical_max_dd_pct"]
        print("equity_stats self-test passed")
    finally:
        p.unlink(missing_ok=True)


def main():
    ap = argparse.ArgumentParser(description="Compute backtest equity stats and Monte Carlo drawdown.")
    ap.add_argument("csv_file", nargs="?")
    ap.add_argument("--capital", type=float, default=100000.0)
    ap.add_argument("--mc-runs", type=int, default=1000)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        self_test()
        return
    if not args.csv_file:
        ap.error("provide a CSV path or --self-test")
    with open(args.csv_file, "r", encoding="utf-8-sig") as fh:
        rows = list(csv.DictReader(fh))
    res = compute_stats(rows, capital=args.capital, mc_runs=args.mc_runs)
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        for k, v in res.items():
            print(f"{k}: {v}")


if __name__ == "__main__":
    main()
