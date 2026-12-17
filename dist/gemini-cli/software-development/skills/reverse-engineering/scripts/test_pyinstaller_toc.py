"""Run: python -I scripts/test_pyinstaller_toc.py   (builds tiny fixtures; runs nothing from them)"""
import os
import struct
import subprocess
import sys
import tempfile
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "pyinstaller_toc.py")
MAGIC = b"MEI\x0c\x0b\x0a\x0b\x0e"


def build(entries, pyver=312):
    """entries: list of (name, typecode, bytes, compressed[, stated size]). Returns fake exe bytes."""
    body, toc = b"", b""
    for name, code, data, comp, *stated in entries:
        stored = zlib.compress(data) if comp else data
        nm = name.encode() + b"\0"
        nm += b"\0" * (-(18 + len(nm)) % 16)
        toc += struct.pack("!IIIIBc", 18 + len(nm), len(body), len(stored), stated[0] if stated else len(data), int(comp), code.encode()) + nm
        body += stored
    toc_off = len(body)
    pkg_len = len(body) + len(toc) + 88
    cookie = struct.pack("!8sIIII64s", MAGIC, pkg_len, toc_off, len(toc), pyver, b"python3.12.dll")
    return b"MZ" + b"\0" * 30 + body + toc + cookie


def run(*args):
    p = subprocess.run([sys.executable, "-I", SCRIPT, *args], capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def check(cond, msg):
    if not cond:
        raise SystemExit("FAIL: " + msg)


def main():
    d = tempfile.mkdtemp()
    pyc = struct.pack("<H", 3531) + b"\r\n" + struct.pack("<I", 0) + struct.pack("<II", 1700000000, 42) + b"codeobj"
    exe = os.path.join(d, "app.exe")
    with open(exe, "wb") as f:
        f.write(build([("main", "s", b"print(1)", False), ("data.txt", "x", b"hello" * 50, True),
                       ("mod.pyc", "m", pyc, True), ("../evil", "x", b"bad", False)]))
    out = os.path.join(d, "out")

    rc, so, _ = run(exe)
    check(rc == 0 and "python 3.12 · 4 entries" in so, "list header: " + so)
    check("data.txt · x(data) · zlib · " in so and "· 250" in so, "list row: " + so)

    rc, so, _ = run(exe, "--extract", "data.txt", "--out", out)
    check(rc == 0 and open(os.path.join(out, "data.txt"), "rb").read() == b"hello" * 50, "extract compressed")

    rc, so, _ = run(exe, "--extract", "mod.pyc", "--out", out)
    check(rc == 0 and "magic 3531 -> Python 3.12" in so and "timestamp-based, mtime=1700000000, source_size=42" in so, "pyc entry: " + so)

    rc, so, se = run(exe, "--extract", "../evil", "--out", out)
    check(rc == 2 and "escape" in se and not os.path.exists(os.path.join(d, "evil")), "traversal refused: " + se)

    pf = os.path.join(d, "x.pyc")
    with open(pf, "wb") as f:
        f.write(struct.pack("<H", 3571) + b"\r\n" + struct.pack("<I", 3) + b"\x01" * 8)
    rc, so, _ = run(pf)
    check(rc == 0 and "Python 3.13" in so and "hash-based, check_source=1" in so, "pyc file: " + so)

    many = os.path.join(d, "many.exe")
    with open(many, "wb") as f:
        f.write(build([("e%d" % i, "x", b"a", False) for i in range(205)], pyver=38))
    rc, so, _ = run(many)
    check("python 3.8 · 205 entries" in so and "5 more entries hidden" in so and len(so.splitlines()) == 202, "cap: " + so)

    junk = os.path.join(d, "junk.bin")
    with open(junk, "wb") as f:
        f.write(b"not an archive")
    rc, _, se = run(junk)
    check(rc == 2 and "no PyInstaller cookie" in se, "junk: " + se)
    rc, _, _ = run()
    check(rc == 2, "no args")

    bomb = os.path.join(d, "bomb.exe")
    with open(bomb, "wb") as f:
        f.write(build([("big", "x", b"\0" * 1_000_000, True, 10)]))
    rc, _, se = run(bomb, "--extract", "big", "--out", out)
    check(rc == 2 and "past its stated size" in se and not os.path.exists(os.path.join(out, "big")), "inflate cap: " + se)
    huge = os.path.join(d, "huge.exe")
    with open(huge, "wb") as f:
        f.write(build([("h", "x", b"\0" * 1000, True, (1 << 32) - 1)]))
    rc, _, se = run(huge, "--extract", "h", "--out", out)
    check(rc == 2 and "above the 256 MiB ceiling" in se and "Traceback" not in se, "size ceiling: " + se)
    print("all 9 checks passed")


main()
