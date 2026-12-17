"""Tests for dotnet_bundle.py, using single-file bundles built here (nothing is run).
Run: python -I scripts/test_dotnet_bundle.py
"""
import os
import struct
import subprocess
import sys
import tempfile
import unittest
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "dotnet_bundle.py")
SIGNATURE = bytes.fromhex("8b1202b96a612038727b930214d7a03213f5b9e6efae3318ee3b2dce24b36aae")


def net_string(text):
    raw = text.encode()
    length, prefix = len(raw), b""
    while True:                                   # 7-bit-encoded length, as BinaryWriter writes it
        prefix += bytes([length & 0x7F | (0x80 if length > 0x7F else 0)])
        length >>= 7
        if not length:
            return prefix + raw


def raw_deflate(data):
    c = zlib.compressobj(9, zlib.DEFLATED, -15)
    return c.compress(data) + c.flush()


def build(entries, major=6, minor=0, header_offset=None, flags=0):
    """entries: (path, type, bytes, compress[, stated size]). Returns fake apphost + bundle bytes."""
    host = b"MZ" + bytes(100) + bytes(8) + SIGNATURE + bytes(50)
    host_offset = host.index(SIGNATURE) - 8
    body, rows = b"", b""
    for path, etype, data, compress, *stated in entries:
        stored = raw_deflate(data) if compress else data
        offset = len(host) + len(body)
        body += stored
        row = struct.pack("<qq", offset, stated[0] if stated else len(data))
        if major >= 6:
            row += struct.pack("<q", len(stored) if compress else 0)
        rows += row + bytes([etype]) + net_string(path)
    manifest = struct.pack("<IIi", major, minor, len(entries)) + net_string("AbCdEf123456")
    manifest += struct.pack("<qqqqQ", 0, 0, 0, 0, flags)
    manifest += rows
    at = len(host) + len(body) if header_offset is None else header_offset
    host = host[:host_offset] + struct.pack("<q", at) + host[host_offset + 8:]
    return host + body + manifest


def run(*args):
    p = subprocess.run([sys.executable, "-I", SCRIPT, *args], capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


class BundleTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.out = os.path.join(self.tmp.name, "out")

    def write(self, data, name="app"):
        path = os.path.join(self.tmp.name, name)
        with open(path, "wb") as f:
            f.write(data)
        return path

    def test_lists_version_id_and_rows(self):
        path = self.write(build([("App.dll", 1, b"IL" * 10, False), ("App.deps.json", 3, b"{}" * 300, True)]))
        rc, so, _ = run(path)
        self.assertEqual(rc, 0)
        self.assertIn("bundle 6.0 · 2 entries · id AbCdEf123456", so)
        self.assertIn("App.dll · assembly · 20 · raw", so)
        self.assertRegex(so, r"App\.deps\.json · deps\.json · 600 · deflate \d+")

    def test_version_2_has_no_compressed_size_field(self):
        path = self.write(build([("a.dll", 1, b"abc", False), ("b.so", 2, b"xyz", False)], major=2, flags=1))
        rc, so, _ = run(path)
        self.assertEqual(rc, 0)
        self.assertIn("bundle 2.0 · 2 entries · id AbCdEf123456 · netcoreapp3 compat", so)
        self.assertIn("b.so · native · 3 · raw", so)

    def test_extract_raw_and_compressed_entries(self):
        path = self.write(build([("lib/a.dll", 1, b"hello", False), ("big.bin", 2, b"data" * 500, True)]))
        rc, so, _ = run(path, "--extract", "lib/a.dll", "--out", self.out)
        self.assertEqual(rc, 0, so)
        with open(os.path.join(self.out, "lib", "a.dll"), "rb") as f:
            self.assertEqual(f.read(), b"hello")
        rc, so, _ = run(path, "--extract", "big.bin", "--out", self.out)
        self.assertEqual(rc, 0, so)
        with open(os.path.join(self.out, "big.bin"), "rb") as f:
            self.assertEqual(f.read(), b"data" * 500)

    def test_extract_refuses_names_that_escape(self):
        names = ["../evil", "..\\evil", "/abs/evil", "C:/evil", "a/../../evil"]
        path = self.write(build([(n, 1, b"bad", False) for n in names]))
        for n in names:
            rc, _, se = run(path, "--extract", n, "--out", self.out)
            self.assertEqual(rc, 2, n)
            self.assertIn("escape", se)
        self.assertFalse(os.path.exists(os.path.join(self.tmp.name, "evil")))

    def test_inflate_stops_at_stated_size(self):
        path = self.write(build([("bomb.bin", 2, bytes(1_000_000), True, 10)]))
        rc, _, se = run(path, "--extract", "bomb.bin", "--out", self.out)
        self.assertEqual(rc, 2)
        self.assertIn("past its stated size", se)
        self.assertFalse(os.path.exists(os.path.join(self.out, "bomb.bin")))

    def test_claimed_size_above_ceiling_is_refused(self):
        for claimed in (1 << 40, (1 << 63) - 1):
            path = self.write(build([("huge.bin", 2, bytes(1000), True, claimed)]))
            rc, _, se = run(path, "--extract", "huge.bin", "--out", self.out)
            self.assertEqual(rc, 2, se)
            self.assertIn("above the 256 MiB ceiling", se)
            self.assertNotIn("Traceback", se)
            self.assertFalse(os.path.exists(os.path.join(self.out, "huge.bin")))

    def test_max_mib_raises_the_ceiling(self):
        path = self.write(build([("a.bin", 2, b"x" * 5000, True)]))
        rc, so, se = run(path, "--extract", "a.bin", "--out", self.out, "--max-mib", "1")
        self.assertEqual(rc, 0, se)

    def test_unknown_entry_name(self):
        rc, _, se = run(self.write(build([("a.dll", 1, b"x", False)])), "--extract", "nope", "--out", self.out)
        self.assertEqual((rc, "no entry named" in se), (2, True))

    def test_row_cap(self):
        path = self.write(build([("e%d" % i, 1, b"a", False) for i in range(205)]))
        _, so, _ = run(path)
        self.assertIn("5 more entries hidden", so)
        self.assertEqual(len(so.splitlines()), 202)

    def test_bad_inputs_exit_2(self):
        cases = {
            "not a bundle": b"MZ" + bytes(200),
            "plain apphost (offset 0)": build([("a", 1, b"x", False)], header_offset=0),
            "offset outside file": build([("a", 1, b"x", False)], header_offset=10 ** 9),
            "version 3.0": build([("a", 1, b"x", False)], major=3),
            "cut short": build([("a", 1, b"x", False)])[:-3],
            "empty": b"",
        }
        for label, data in cases.items():
            rc, _, se = run(self.write(data))
            self.assertEqual(rc, 2, label)
            self.assertIn("error:", se, label)

    def test_bad_arguments(self):
        self.assertEqual(run()[0], 2)
        self.assertEqual(run(self.write(build([("a", 1, b"x", False)])), "--extract", "a")[0], 2)


if __name__ == "__main__":
    unittest.main()
