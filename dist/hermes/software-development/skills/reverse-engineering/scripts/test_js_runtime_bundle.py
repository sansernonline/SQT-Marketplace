"""Tests for js_runtime_bundle.py. Run: python -I scripts/test_js_runtime_bundle.py

The Node and Deno layouts were also checked on real binaries (node v22 SEA, deno 2.9.9 compile).
The Bun layout is tested only on files built here from the source layout: Bun was not installed.
"""

import json
import os
import struct
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import js_runtime_bundle as jb  # noqa: E402

JUNK = b"MZ" + b"\x90" * 64


def lp(data, size=8):
    return len(data).to_bytes(size, "little") + data


def sea_blob(main=b"console.log(1)", assets=None, flags=0, with_format=True):
    assets = assets or {}
    flags |= jb.SEA_ASSETS if assets else 0
    head = jb.SEA_MAGIC + struct.pack("<IB", flags, 1) + (b"\x01" if with_format else b"")
    out = head + lp(b"main.js") + lp(main)
    if assets:
        out += len(assets).to_bytes(8, "little") + b"".join(lp(k.encode()) + lp(v) for k, v in assets.items())
    return out


def sea_exe(blob, fuse=b"1"):
    return JUNK + jb.SEA_MAGIC + b"code" + jb.SEA_FUSE + fuse + b"\0" * 8 + JUNK + blob


def deno_section(vfs, data, entry="main.ts", remote=struct.pack("<I", 0), specs=b"\0\0\0\0", meta=None):
    meta = json.dumps(meta or {"entrypoint_key": entry, "app_version": "1.2.3"}).encode()
    return (jb.DENO_MAGIC + lp(meta) + lp(b"") + specs + struct.pack("<I", 0) + remote
            + lp(json.dumps(vfs).encode()) + lp(data) + jb.DENO_MAGIC)


def deno_file(name, off, n, transpiled=None):
    f = {"n": name, "o": [off, n]}
    if transpiled:
        f["m"] = list(transpiled)
    return {"File": f}


def bun_graph(files, entry=0, table_extra=b""):
    """files = [(name, content bytes, encoding)] → section bytes laid out like the Bun source."""
    body, ptrs = b"", []
    for name, content, enc in files:
        n_off = len(body); body += name.encode() + b"\0"
        c_off = len(body); body += content + b"\0"
        ptrs.append((n_off, len(name.encode()), c_off, len(content), enc))
    table = b"".join(struct.pack("<12I4B", n, nl, c, cl, 0, 0, 0, 0, 0, 0, 0, 0, enc, 0, 0, 0)
                     for n, nl, c, cl, enc in ptrs) + table_extra
    byte_count = len(body) + len(table)
    offsets = jb.BUN_OFFSETS.pack(byte_count, len(body), len(table), entry, 0, 0, 0)
    return body + table + offsets + jb.BUN_TRAILER


def run_cli(blob, *args):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "app.exe")
        with open(p, "wb") as f:
            f.write(blob)
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "js_runtime_bundle.py"), p, *args],
                           capture_output=True, text=True)
    return r


def detect(fn, blob):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "app.exe")
        with open(p, "wb") as f:
            f.write(blob)
        with open(p, "rb") as f, jb.mmap.mmap(f.fileno(), 0, access=jb.mmap.ACCESS_READ) as mm:
            found = fn(mm)
            if found:
                found["modules"] = [(m.path, m.size, m.read()) for m in found["modules"]]
            return found


class NodeSea(unittest.TestCase):
    def test_lists_main_and_script_assets(self):
        found = detect(jb.detect_node_sea, sea_exe(sea_blob(assets={"util.js": b"x=1", "logo.png": b"\x89PNG"})))
        self.assertEqual(found["runtime"], "Node SEA")
        self.assertEqual(found["entry"], "main.js")
        self.assertEqual(found["format"], "ES module")
        self.assertEqual(found["modules"], [("main.js", 14, b"console.log(1)"), ("util.js", 3, b"x=1")])
        self.assertIn("1 non-script assets not listed", found["notes"])

    def test_node22_header_without_format_byte(self):
        found = detect(jb.detect_node_sea, sea_exe(sea_blob(with_format=False)))
        self.assertEqual(found["modules"], [("main.js", 14, b"console.log(1)")])
        self.assertIsNone(found["format"])

    def test_snapshot_main_is_not_listed(self):
        found = detect(jb.detect_node_sea, sea_exe(sea_blob(flags=jb.SEA_SNAPSHOT)))
        self.assertEqual(found["modules"], [])
        self.assertIn("main is a V8 startup snapshot, not JavaScript", found["notes"])

    def test_plain_node_is_not_a_sea(self):
        blob = JUNK + jb.SEA_MAGIC + b"code" + jb.SEA_FUSE + b"0" + JUNK
        self.assertIsNone(detect(jb.detect_node_sea, blob))

    def test_fuse_on_but_blob_does_not_fit_says_layout_unknown(self):
        found = detect(jb.detect_node_sea, JUNK + jb.SEA_FUSE + b"1" + JUNK)
        self.assertIn(jb.LAYOUT_UNKNOWN, found["notes"])


class Deno(unittest.TestCase):
    def test_lists_vfs_scripts_and_transpiled(self):
        vfs = [deno_file("main.ts", 0, 5, transpiled=(5, 3)), deno_file("data.bin", 8, 2)]
        found = detect(jb.detect_deno, JUNK + deno_section(vfs, b"TS!!!js!XX"))
        self.assertEqual(found["runtime"], "Deno compile")
        self.assertEqual(found["entry"], "main.ts")
        self.assertEqual(found["version"], "1.2.3")
        self.assertEqual(found["modules"], [("main.ts", 5, b"TS!!!"), ("main.ts.transpiled.js", 3, b"js!")])

    def test_nested_dirs_and_remote_module(self):
        vfs = [{"Dir": {"n": "src", "e": [deno_file("a.js", 0, 2)]}}, {"Symlink": {"n": "l", "p": [], "d": False}}]
        specs = struct.pack("<I", 1) + lp(b"https://x.test/m.ts", 4) + struct.pack("<I", 7)
        remote = struct.pack("<I", 1) + struct.pack("<I", 7) + b"\x04" + lp(b"export{}", 4) + b"\x01" + lp(b"js", 4)
        found = detect(jb.detect_deno, deno_section(vfs, b"ab", remote=remote, specs=specs))
        self.assertEqual(found["modules"], [("x.test/m.ts", 8, b"export{}"), ("x.test/m.ts.transpiled.js", 2, b"js"),
                                            ("src/a.js", 2, b"ab")])

    def test_metadata_ok_rest_broken_says_layout_unknown(self):
        broken = deno_section([], b"")[:-20]
        found = detect(jb.detect_deno, JUNK + broken)
        self.assertIn(jb.LAYOUT_UNKNOWN, found["notes"])

    def test_vfs_offset_outside_data_is_refused(self):
        found = detect(jb.detect_deno, deno_section([deno_file("a.js", 0, 99)], b"ab"))
        self.assertIn(jb.LAYOUT_UNKNOWN, found["notes"])

    def test_magic_without_metadata_is_not_deno(self):
        self.assertIsNone(detect(jb.detect_deno, JUNK + jb.DENO_MAGIC + b"\x05" * 40))


class Bun(unittest.TestCase):
    def test_lists_files_entry_and_decodes_utf16(self):
        text = "console.log('สวัสดี')".encode("utf-16-le")
        blob = JUNK + bun_graph([("/$bunfs/root/a.js", b"1+1", 1), ("/$bunfs/root/b.js", text, 2)], entry=1)
        found = detect(jb.detect_bun, blob)
        self.assertEqual(found["runtime"], "Bun compile")
        self.assertEqual(found["entry"], "/$bunfs/root/b.js")
        self.assertEqual(found["modules"][0], ("/$bunfs/root/a.js", 3, b"1+1"))
        self.assertEqual(found["modules"][1][2], "console.log('สวัสดี')".encode("utf-8"))

    def test_bare_trailer_in_runtime_is_ignored(self):
        self.assertIsNone(detect(jb.detect_bun, JUNK + jb.BUN_TRAILER))

    def test_table_not_fitting_52_byte_records_says_layout_unknown(self):
        found = detect(jb.detect_bun, bun_graph([("a.js", b"1", 1)], table_extra=b"\0" * 4))
        self.assertIn(jb.LAYOUT_UNKNOWN, found["notes"])

    def test_entry_outside_table_says_layout_unknown(self):
        found = detect(jb.detect_bun, bun_graph([("a.js", b"1", 1)], entry=5))
        self.assertIn(jb.LAYOUT_UNKNOWN, found["notes"])


class Cli(unittest.TestCase):
    def test_text_output(self):
        r = run_cli(sea_exe(sea_blob()))
        self.assertEqual(r.returncode, 0)
        self.assertIn("runtime: Node SEA", r.stdout)
        self.assertIn("main.js", r.stdout)

    def test_json_output(self):
        r = run_cli(bun_graph([("a.js", b"1", 1)]), "--json")
        data = json.loads(r.stdout)
        self.assertEqual(data[0]["modules"], [{"path": "a.js", "size": 1}])

    def test_nothing_found_exits_1(self):
        r = run_cli(JUNK)
        self.assertEqual(r.returncode, 1)

    def test_empty_file_is_refused(self):
        self.assertEqual(run_cli(b"").returncode, 2)

    def test_missing_file_is_refused(self):
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "js_runtime_bundle.py"), "nope.exe"],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 2)

    def test_extract_writes_files(self):
        with tempfile.TemporaryDirectory() as out:
            blob = bun_graph([("B:/~BUN/root/app.js", b"hi", 1)])
            r = run_cli(blob, "--extract", out)
            self.assertEqual(r.returncode, 0)
            with open(os.path.join(out, "B_", "~BUN", "root", "app.js"), "rb") as f:
                self.assertEqual(f.read(), b"hi")

    def test_extract_refuses_dotdot_and_writes_nothing_outside(self):
        with tempfile.TemporaryDirectory() as root:
            out = os.path.join(root, "out")
            r = run_cli(bun_graph([("/a/../../evil.js", b"x", 1)]), "--extract", out)
            self.assertEqual(r.returncode, 1)
            self.assertIn("unsafe path", r.stderr)
            self.assertFalse(os.path.exists(os.path.join(root, "evil.js")))


class SafePath(unittest.TestCase):
    def test_drive_and_leading_slash_become_plain_folders(self):
        self.assertEqual(str(jb.safe_rel("C:\\a\\b.js")), os.path.join("C_", "a", "b.js"))
        self.assertEqual(str(jb.safe_rel("/x/./y.js")), os.path.join("x", "y.js"))

    def test_dotdot_is_refused(self):
        with self.assertRaises(ValueError):
            jb.safe_rel("a/../b")


if __name__ == "__main__":
    unittest.main()
