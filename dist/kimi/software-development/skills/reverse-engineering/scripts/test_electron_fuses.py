"""Tests for electron_fuses.py. Run: python -I scripts/test_electron_fuses.py"""

import io
import os
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import electron_fuses as ef  # noqa: E402


def wire(states=b"01r1", version=1):
    return ef.SENTINEL + bytes([version, len(states)]) + states


def run_cli(blob):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "app.exe")
        with open(p, "wb") as f:
            f.write(blob)
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "electron_fuses.py"), p],
                           capture_output=True, text=True)
    return r.returncode, r.stdout


class Fuses(unittest.TestCase):
    def test_states_and_names(self):
        code, out = run_cli(b"MZ" * 100 + wire(b"01r1") + b"tail")
        self.assertEqual(code, 0)
        self.assertIn("RunAsNode: disabled", out)
        self.assertIn("EnableCookieEncryption: enabled", out)
        self.assertIn("EnableNodeOptionsEnvironmentVariable: removed", out)
        self.assertIn("EnableNodeCliInspectArguments: enabled", out)

    def test_unknown_index(self):
        code, out = run_cli(wire(b"0" * 10))
        self.assertEqual(code, 0)
        self.assertIn("WasmTrapHandlers: disabled", out)
        self.assertIn("fuse#9: disabled", out)

    def test_no_sentinel(self):
        code, out = run_cli(b"nothing here" * 50)
        self.assertEqual(code, 1)
        self.assertIn("no fuse wire found (not Electron, or Electron < 12)", out)

    def test_sentinel_split_across_chunks(self):
        blob = b"x" * 37 + wire(b"1r0") + b"y" * 50
        for cut in range(1, len(ef.SENTINEL) + 4):   # boundary lands inside sentinel and header
            pos = 37 + cut
            with self.subTest(cut=cut):
                got = ef.find_wire(io.BytesIO(blob), chunk=pos)
                self.assertEqual(got, (1, b"1r0"))


if __name__ == "__main__":
    unittest.main()
