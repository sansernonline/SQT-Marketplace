"""Run: python -m unittest discover -s <this folder>"""
import random
import tempfile
import unittest
from datetime import datetime, timedelta
from pathlib import Path
from unittest import mock

import setup_replay as sr

sr.RANDOM_RUNS = 300     # enough for these tests; the tool itself draws 2000
COSTS = ["--spread", "0", "--slippage", "0", "--commission", "0", "--trials", "1"]


def opts(rule, *extra, costs=COSTS):
    return sr.build_parser().parse_args(["x.csv", "--rule", rule, *costs, *extra])


def climb(n, seed, lift=0.12):
    """A random walk that also rises by lift every bar: a market gain, no timing edge."""
    bars = [(t, *(x + lift * (i + (k == 3)) for k, x in enumerate(ohlc))) for i, (t, *ohlc) in enumerate(walk(n, seed=seed))]
    return [(t, o, max(o, h, c), min(o, l, c), c) for t, o, h, l, c in bars]


def judge(bars, a, trials=1, **kw):
    trades = sr.replay(bars, a)
    return sr.assess(trades, trials, sr.random_time_trades(bars, a, trades), **kw)


def walk(n, noise=1.0, seed=1, momentum=0.0, substeps=60):
    """Bars built from small moves inside each bar, so highs and lows are real."""
    rng, price, step, bars = random.Random(seed), 1000.0, 0.0, []
    for i in range(n):
        step = momentum * step + rng.gauss(0, noise) * (momentum > 0)
        path = [price]
        for _ in range(substeps):
            path.append(path[-1] + step / substeps + rng.gauss(0, noise / substeps ** 0.5))
        bars.append((datetime(2000, 1, 1) + timedelta(days=i), path[0], max(path), min(path), path[-1]))
        price = path[-1]
    return bars


class RunTrade(unittest.TestCase):
    day = datetime(2020, 1, 1)

    def bars(self, *ohlc):
        return [(self.day + timedelta(days=i), *x) for i, x in enumerate(ohlc)]

    def test_stop_wins_when_bar_touches_both(self):
        b = self.bars((100, 103, 97, 100))
        self.assertEqual(sr.run_trade(b, 0, 1, 2, 1, lambda *_: False)[1:], (98, "stop"))

    def test_gap_through_stop_fills_at_open_not_stop(self):
        b = self.bars((100, 101, 99, 100), (90, 91, 89, 90))
        self.assertEqual(sr.run_trade(b, 0, 1, 2, 0, lambda *_: False)[1:], (90, "gap"))

    def test_short_target(self):
        b = self.bars((100, 101, 99, 100), (99, 100, 95, 96))
        self.assertEqual(sr.run_trade(b, 0, -1, 2, 2, lambda *_: False)[1:], (96, "target"))


class Replay(unittest.TestCase):
    def test_no_look_ahead(self):
        """Changing future bars must not change trades that already closed."""
        bars = walk(600, momentum=0.5)
        full = sr.replay(bars, opts("donchian", "--entry-bars", "20", "--exit-bars", "10"))
        cut = sr.replay(bars[:400], opts("donchian", "--entry-bars", "20", "--exit-bars", "10"))
        closed = [t for t in cut if t["why"] != "end of data"]
        self.assertGreater(len(closed), 3)
        seen = lambda ts: [{k: v for k, v in t.items() if k != "flip_net"} for t in ts]  # flip side may still be open
        self.assertEqual(seen(closed), seen(full[:len(closed)]))

    def test_cost_is_charged_in_r(self):
        bars = walk(600, momentum=0.5)
        free = sr.replay(bars, opts("donchian"))
        paid = sr.replay(bars, opts("donchian", costs=["--spread", "1", "--slippage", "0.5", "--commission", "0", "--trials", "1"]))
        self.assertEqual([t["gross"] for t in free], [t["gross"] for t in paid])
        self.assertTrue(all(p["net"] < f["net"] for p, f in zip(paid, free)))

    def test_costs_by_hand(self):
        """Buy 100, out 110 two nights later, risk 5: gross 2R. Costs 1 + 2 x 0.5 + 0.4 + 2 x 0.3 = 3.0 = 0.6R."""
        bars = [(datetime(2020, 1, 1) + timedelta(days=i), 100, 111, 99, 110) for i in range(3)]
        a = opts("donchian", "--swap-long", "-0.3", "--swap-short", "0.2", costs=["--spread", "1", "--slippage", "0.5", "--commission", "0.4", "--trials", "1"])
        long = sr.result_of(bars, 0, 2, 110, 1, 5, a)
        for key, want in (("gross", 2), ("cost", 0.6), ("net", 1.4), ("nights", 2), ("stress", 2 - 0.6 * sr.COST_STRESS)):
            self.assertAlmostEqual(long[key], want, msg=key)
        # short: pays 2.4, is paid 2 x 0.2, so 2.0 = 0.4R
        self.assertAlmostEqual(sr.result_of(bars, 0, 2, 110, -1, 5, a)["net"], -2.4)

    def test_signal_uses_only_closed_bars(self):
        """The signal on bar i stays the same whatever comes after it."""
        bars = walk(300, momentum=0.5)
        for rule in ("donchian", "tsmom", "rsi2"):
            a = opts(rule, "--entry-bars", "20", "--exit-bars", "10")
            before = sr.RULES[rule](bars, a)[0]
            for i in range(60, 290, 10):
                changed = bars[:i + 1] + [(t, *(x * 3 for x in prices)) for t, *prices in bars[i + 1:]]
                self.assertEqual(before(i), sr.RULES[rule](changed, a)[0](i), (rule, i))

    def test_session_breakout_by_hand(self):
        """Range 10-12, close 13 breaks up, enter 13 (risk 3), flat at 16:00 open 16 = +1R."""
        d = datetime(2020, 1, 2)
        rows = [(10, 11, 12, 10, 11), (11, 11, 13.5, 11, 13), (12, 13, 15, 12.5, 14), (13, 14, 16, 13.5, 16), (16, 16, 17, 15, 15)]
        bars = [(d.replace(hour=h), *x) for h, *x in rows]
        t = sr.replay(bars, opts("session-breakout", "--range-start", "10:00", "--range-end", "11:00", "--flat-by", "16:00"))
        self.assertEqual(len(t), 1)
        self.assertAlmostEqual(t[0]["gross"], 1.0)
        self.assertEqual(t[0]["why"], "rule")


class Verdict(unittest.TestCase):
    def test_random_prices_give_no_gross_edge(self):
        """If this fails, the fill model itself is inventing profit."""
        for rule in ("donchian", "tsmom", "rsi2"):
            gross = [t["gross"] for s in range(8) for t in sr.replay(walk(3000, seed=s), opts(rule, "--entry-bars", "20", "--exit-bars", "10"))]
            self.assertLess(abs(sr.t_stat(gross)), 3, rule)

    def test_random_walk_rarely_continues(self):
        a = opts("donchian", "--entry-bars", "20", "--exit-bars", "10", costs=["--spread", "0.2", "--slippage", "0.1", "--commission", "0", "--trials", "1"])
        got = [judge(walk(4000, seed=s), a)[1] for s in range(12)]
        self.assertLessEqual(got.count("CONTINUE"), 1, got)

    def test_real_trend_continues(self):
        a = opts("donchian", "--entry-bars", "20", "--exit-bars", "10")
        s, verdict, why = judge(walk(6000, momentum=0.8), a)
        self.assertEqual(verdict, "CONTINUE", why)

    def test_more_trials_raise_the_bar(self):
        trades = sr.replay(walk(3000, momentum=0.5), opts("donchian"))
        self.assertGreater(sr.assess(trades, 100)[0]["t_needed"], sr.assess(trades, 1)[0]["t_needed"])

    def test_edge_in_one_direction_continues(self):
        """A long-only rule with real timing must pass, even though every trade is a buy."""
        both = sr.rule_donchian

        def long_only(bars, a):
            signal, should_exit = both(bars, a)
            return lambda i: found if (found := signal(i)) and found[0] > 0 else None, should_exit
        with mock.patch.dict(sr.RULES, donchian=long_only):
            s, verdict, why = judge(walk(6000, momentum=0.8), opts("donchian", "--entry-bars", "20", "--exit-bars", "10"))
        self.assertEqual(verdict, "CONTINUE", why)

    def test_market_drift_is_not_credited_to_the_rule(self):
        """A steady climb with no timing edge: buying every time earns as much, so it may not reach CONTINUE."""
        a = opts("tsmom", "--entry-bars", "50", "--hold-bars", "10")
        for seed in range(3):
            self.assertNotEqual(judge(climb(4000, seed), a)[1], "CONTINUE", seed)

    def test_drift_with_exits_that_wait_for_a_gain(self):
        """rsi2 leaves on a rise and waits through a fall, so it holds longer than a random entry would."""
        passed = sum(judge(climb(4000, seed), opts("rsi2"))[1] == "CONTINUE" for seed in range(20))
        self.assertLessEqual(passed, 3, "a 95% check lets about 1 in 20 through")

    def test_missing_swap_and_swap_income(self):
        bars = walk(6000, momentum=0.8)
        plain, paid = ("donchian", "--entry-bars", "20", "--exit-bars", "10"), ("--swap-long", "1", "--swap-short", "1")
        verdict, why = judge(bars, opts(*plain), swap_given=False)[1:]
        self.assertEqual(verdict, "WEAK")
        self.assertIn("swap", why[0])
        s = judge(bars, opts(*plain, *paid))[0]
        self.assertLessEqual(s["stress_r"], s["net_r"] + 1e-9)

    def test_few_trades(self):
        self.assertEqual(sr.assess([], 1)[1], "NOT ENOUGH DATA")
        losing = [{"in": datetime(2020, 1, 1 + i), "gross": -1.0, "cost": 0.1, "net": -1.1, "stress": -1.2, "nights": 0, "side": 1, "flip_net": 0.9} for i in range(3)]
        self.assertEqual(sr.assess(losing, 1)[1], "NOT ENOUGH DATA", "three losses do not reject a rule")


class Loading(unittest.TestCase):
    def load(self, text):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "b.csv"
            p.write_text(text, encoding="utf-8")
            return sr.load_bars(p)

    def test_mt5_export(self):
        head = "<DATE>\t<TIME>\t<OPEN>\t<HIGH>\t<LOW>\t<CLOSE>\t<TICKVOL>\t<VOL>\t<SPREAD>\n"
        rows = "".join(f"2020.01.{1 + i // 24:02d}\t{i % 24:02d}:00:00\t1.1\t1.2\t1.0\t1.15\t9\t0\t8\n" for i in range(60))
        self.assertEqual(self.load(head + rows)[1], (datetime(2020, 1, 1, 1), 1.1, 1.2, 1.0, 1.15))

    def test_utf16_export(self):
        rows = "".join(f"2020-01-{1 + i // 24:02d} {i % 24:02d}:00,1.1,1.2,1.0,1.15\n" for i in range(60))
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "b.csv"
            p.write_text("time,open,high,low,close\n" + rows, encoding="utf-16")
            self.assertEqual(len(sr.load_bars(p)), 60)

    def test_close_only_data_is_refused(self):
        rows = "".join(f"{datetime(2020, 1, 1) + timedelta(days=i):%Y-%m-%d},{10 + i % 3},{max(10 + i % 3, 11)},{min(10 + i % 3, 11)},11\n" for i in range(60))
        with self.assertRaisesRegex(sr.InputError, "close-only"):
            self.load("time,open,high,low,close\n" + rows)

    def test_bad_input_is_named(self):
        for text, word in [("time,open\n2020-01-01,1\n", "missing"), ("time,open,high,low,close\n2020-01-01,1,0.5,2,1\n", "line 2"),
                           ("time,open,high,low,close\n2020-01-01,1,2,0.5,nan\n", "line 2"),
                           ("open,high,low,close,time\n1,1,1,1\n", "cannot read time")]:
            with self.assertRaisesRegex(sr.InputError, word):
                self.load(text)


if __name__ == "__main__":
    unittest.main()
