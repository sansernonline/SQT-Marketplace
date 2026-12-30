"""Run: python -m unittest discover -s <this folder>"""
import contextlib
import io
import json
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest import mock

import order_gate as og

ORDER = {"id": "a1", "symbol": "XAUUSD", "side": "buy", "qty": 0.1, "entry": 2000.0, "stop": 1990.0,
         "target": 2020.0, "mode": "paper"}
LIMITS = {"symbols": ["XAUUSD"], "max_qty": 1, "max_risk_money": 120, "max_open_risk_money": 300,
          "max_daily_loss_money": 300, "max_trades_per_day": 3, "max_orders_per_minute": 5, "min_reward_risk": 1.5,
          "max_spread_share_of_stop": 0.1, "price_collar_pct": 0.5, "max_quote_age_seconds": 5, "live_enabled": False}
STATE = {"symbol": "XAUUSD", "now": "2026-12-28T09:00:02+00:00", "quote_time": "2026-12-28T09:00:00+00:00", "bid": 1999.8, "ask": 2000.0,
         "value_per_price_unit": 100, "daily_pnl_money": 0, "open_risk_money": 0, "trades_today": 0,
         "orders_last_minute": 0, "position_qty": 0, "seen_order_ids": [], "kill_switch": False}


CLOCK = datetime(2026, 12, 28, 9, 0, 3, tzinfo=timezone.utc)


def run(order=None, limits=None, state=None, command="check", *extra, clock=CLOCK):
    with tempfile.TemporaryDirectory() as d:
        args = [command, *extra]
        for name, base, change in (("order", ORDER, order), ("limits", LIMITS, limits), ("state", STATE, state)):
            data = {k: v for k, v in {**base, **(change or {})}.items() if v != "DROP"}
            path = Path(d) / f"{name}.json"
            path.write_text(json.dumps(data), encoding="utf-8")
            args += [f"--{name}", str(path)]
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err), mock.patch.object(og, "utc_now", lambda: clock):
            code = og.main(args)
        return code, out.getvalue() + err.getvalue()


class Gate(unittest.TestCase):
    def test_good_order_passes(self):
        self.assertEqual(run()[0], 0, run())

    def test_each_limit_blocks(self):
        cases = [
            ({"stop": "DROP"}, {}, {}, "no stop-loss"),
            ({"stop": 2010.0}, {}, {}, "wrong side"),
            ({"side": "sell"}, {}, {}, "wrong side"),
            ({"qty": 0.2}, {}, {}, "per trade"),
            ({"qty": 2}, {}, {}, "qty 2"),
            ({"symbol": "BTCUSD"}, {}, {}, "allowed list"),
            ({"entry": 2100.0}, {}, {}, "too far"),
            ({"target": 2005.0}, {}, {}, "reward to risk"),
            ({"target": "DROP"}, {}, {}, "no target"),
            ({"mode": "live"}, {}, {}, "live trading is off"),
            ({}, {}, {"daily_pnl_money": -250}, "worst case"),
            ({}, {}, {"open_risk_money": 250}, "open risk"),
            ({}, {}, {"trades_today": 3}, "trades-per-day"),
            ({}, {}, {"orders_last_minute": 5}, "rate limit"),
            ({}, {}, {"kill_switch": True}, "kill switch"),
            ({}, {}, {"seen_order_ids": ["a1"]}, "already sent"),
            ({}, {}, {"bid": 1998.0}, "spread"),
            ({}, {}, {"now": "2026-12-28T09:01:00+00:00"}, "old"),
            ({}, {}, {"symbol": "EURUSD"}, "state is for EURUSD"),
            ({}, {}, {"position_qty": 0.95}, "position would be"),
            ({"target": 1500.0}, {"min_reward_risk": 0}, {}, "wrong side"),
            ({}, {}, {"now": "2026-12-28T08:59:00+00:00"}, "old"),
        ]
        for order, limits, state, word in cases:
            with self.subTest(word=word, order=order, state=state):
                code, text = run(order, limits, state)
                self.assertEqual(code, 2, text)
                self.assertIn(word, text)

    def test_price_moved_past_plan_counts_as_more_risk(self):
        """Planned risk is 100, but the ask is now 2005 so the real risk is 150."""
        self.assertIn("risk 150.00", run({}, {}, {"bid": 2004.8, "ask": 2005.0})[1])

    def test_market_already_past_the_stop_or_target_blocks(self):
        for order, bid, ask, word in [({"entry": 2000.0, "stop": 1998.0}, 1994.9, 1995.0, "passed the stop"),
                                      ({"side": "sell", "entry": 2000.0, "stop": 2002.0, "target": 1990.0}, 2005.0, 2005.1, "passed the stop"),
                                      ({"target": 2002.0}, 2004.9, 2005.0, "passed the target")]:
            code, text = run(order, {"min_reward_risk": 0, "max_risk_money": 300}, {"bid": bid, "ask": ask})
            self.assertEqual(code, 2, text)
            self.assertIn(word, text)

    def test_limit_order_is_judged_at_its_own_price(self):
        wide = {"price_collar_pct": 1, "min_reward_risk": 0}
        for order in ({"entry": 1990.0, "stop": 1985.0, "target": 1998.0}, {"side": "sell", "entry": 2010.0, "stop": 2015.0, "target": 2002.0}):
            code, text = run({**order, "order_type": "limit"}, wide)
            self.assertEqual(code, 0, text)
        self.assertIn("risk 150.00", run({"order_type": "limit", "entry": 1990.0, "stop": 1975.0}, wide)[1])
        self.assertIn("passed the stop", run({"order_type": "limit", "entry": 1990.0, "stop": 1985.0}, wide, {"bid": 1984.8, "ask": 1985.0})[1])

    def test_stop_inside_the_spread_blocks(self):
        """A buy is closed at the bid, so a stop between bid and ask is hit at once."""
        for order, bid, ask in [({"stop": 1990.0, "entry": 1990.1, "target": 2010.0}, 1989.9, 1990.1), ({"side": "sell", "stop": 2000.0, "entry": 1999.9, "target": 1980.0}, 1999.9, 2000.1)]:
            self.assertIn("passed the stop", run(order, {"max_spread_share_of_stop": 9}, {"bid": bid, "ask": ask})[1])

    def test_stop_order_waits_beyond_the_market(self):
        order = {"order_type": "stop", "entry": 2000.0, "stop": 1998.0}
        limits = {"max_spread_share_of_stop": 0.2}
        self.assertEqual(run(order, limits, {"bid": 1994.9, "ask": 1995.0})[0], 0)
        self.assertIn("must wait", run(order, limits, {"bid": 2000.9, "ask": 2001.0})[1])
        self.assertEqual(run({"order_type": "soon"})[0], 1)

    def test_owner_who_stops_live_trading_can_still_close(self):
        close = {"side": "sell", "reduce_only": True, "stop": "DROP", "entry": "DROP", "target": "DROP", "mode": "live", "expires_at": "2026-12-28T09:05:00+00:00"}
        self.assertEqual(run(close, {"live_enabled": False, "symbols": []}, {"position_qty": 0.1})[0], 0)
        self.assertEqual(run({**close, "expires_at": "DROP"}, {}, {"position_qty": 0.1})[0], 0)
        self.assertEqual(run({**close, "expires_at": "2099-01-01T00:00:00+00:00"}, {}, {"position_qty": 0.1})[0], 0)
        self.assertEqual(run({**close, "qty": 0.1 + 0.1 + 0.1}, {}, {"position_qty": 0.3})[0], 0)

    def test_approval_ends(self):
        live, on = {"mode": "live", "expires_at": "2026-12-28T09:05:00+00:00"}, {"live_enabled": True}
        mark = run(live, on)[1].split()[-1]
        self.assertEqual(run(live, on, None, "verify", "--approved", mark)[0], 0)
        later = {"now": "2027-01-27T09:00:02+00:00", "quote_time": "2027-01-27T09:00:00+00:00"}
        code, text = run(live, on, later, "verify", "--approved", mark, clock=datetime(2027, 1, 27, 9, 0, 3, tzinfo=timezone.utc))
        self.assertEqual(code, 2)
        self.assertIn("expired", text)
        self.assertIn("needs expires_at", run({"mode": "live"}, on)[1])
        self.assertIn("24 hours", run({**live, "expires_at": "2099-01-01T00:00:00+00:00"}, on)[1])

    def test_closing_still_works_after_kill_switch(self):
        close = {"side": "sell", "reduce_only": True, "stop": "DROP", "entry": "DROP", "target": "DROP"}
        state = {"kill_switch": True, "daily_pnl_money": -999, "position_qty": 0.1}
        self.assertEqual(run(close, {}, state)[0], 0)
        self.assertEqual(run({**close, "qty": 0.5}, {}, state)[0], 2)      # would flip the position
        self.assertEqual(run({**close, "side": "buy"}, {}, state)[0], 2)   # would add to it

    def test_state_file_that_stopped_updating_blocks(self):
        for hour in (8, 10):
            code, text = run(clock=CLOCK.replace(hour=hour))
            self.assertEqual(code, 2)
            self.assertIn("clock", text)

    def test_closing_order_is_tied_to_its_symbol_and_price(self):
        close = {"side": "sell", "reduce_only": True, "stop": "DROP", "entry": "DROP", "target": "DROP"}
        self.assertEqual(run(close, {}, {"position_qty": 0.1, "symbol": "EURUSD"})[0], 2)
        self.assertEqual(run({**close, "entry": 1500.0}, {}, {"position_qty": 0.1})[0], 2)
        self.assertEqual(run({**close, "entry": -5, "stop": "x"}, {}, {"position_qty": 0.1})[0], 1)

    def test_bad_input_never_passes(self):
        for order, state in [({"qty": -1}, {}), ({"qty": 10 ** 400}, {}), ({"target": "abc"}, {}), ({"id": 1}, {}), ({"id": None}, {}), ({"id": ""}, {}), ({}, {"seen_order_ids": [1]}), ({"qty": "0.1"}, {}), ({"qty": True}, {}), ({"side": "long"}, {}),
                             ({"surprise": 1}, {}), ({"qty": float("nan")}, {}), ({}, {"kill_switch": "no"}),
                             ({}, {"now": "2026-12-28T09:00:02"}), ({}, {"bid": "DROP"})]:
            with self.subTest(order=order, state=state):
                self.assertEqual(run(order, {}, state)[0], 1)

    def test_approval_is_for_one_exact_order(self):
        mark = run()[1].split()[-1]
        self.assertEqual(run(None, None, None, "verify", "--approved", mark)[0], 0)
        self.assertEqual(run({"stop": 1991.0}, None, None, "verify", "--approved", mark)[0], 2)
        self.assertEqual(run(None, {"max_qty": 5}, None, "verify", "--approved", mark)[0], 2)
        self.assertEqual(run(None, None, None, "verify")[0], 1)


if __name__ == "__main__":
    unittest.main()
