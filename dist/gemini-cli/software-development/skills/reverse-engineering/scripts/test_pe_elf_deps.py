"""Tests for the --deps report of pe_elf_info.py, using byte fixtures built here.
Run: python -I scripts/test_pe_elf_deps.py
"""
import importlib.util
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("pe_elf_info", HERE / "pe_elf_info.py")
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)

LOAD_SHIFT = 0x400000  # virtual address = file offset + this, so the address translation is tested


def build_elf(is64=True, little=True, interp=b"/lib64/ld-linux-x86-64.so.2", needed=("libc.so.6", "libm.so.6"),
              soname="libfix.so.1", rpath=None, runpath="$ORIGIN/lib",
              verneed=(("libc.so.6", ("GLIBC_2.2.5", "GLIBC_2.34")), ("libm.so.6", ("GLIBC_2.29",))), dynamic=True):
    e = "<" if little else ">"
    strings, dynstr = {}, b"\0"
    every = list(needed) + [soname, rpath, runpath] + [f for f, _ in verneed] + [v for _, vs in verneed for v in vs]
    for s in every:
        if s and s not in strings:
            strings[s] = len(dynstr)
            dynstr += s.encode() + b"\0"
    vn = b""
    for i, (lib, versions) in enumerate(verneed):
        nxt = 16 + 16 * len(versions) if i < len(verneed) - 1 else 0
        vn += struct.pack(e + "HHIII", 1, len(versions), strings[lib], 16, nxt)
        for j, v in enumerate(versions):
            vn += struct.pack(e + "IHHII", 0, 0, 10 + j, strings[v], 16 if j < len(versions) - 1 else 0)
    ehsize, phsize = (64, 56) if is64 else (52, 32)
    nph = 3 if dynamic else 2
    pos = ehsize + phsize * nph
    interp_off = pos
    pos += len(interp) + 1
    str_off = pos
    pos += len(dynstr)
    pos += -pos % 8
    vn_off = pos
    pos += len(vn)
    pos += -pos % 8
    dyn_off = pos
    tags = [(1, strings[n]) for n in needed]
    tags += [(t, strings[v]) for t, v in ((14, soname), (15, rpath), (29, runpath)) if v]
    tags += [(5, LOAD_SHIFT + str_off), (0x6FFFFFFE, LOAD_SHIFT + vn_off), (0x6FFFFFFF, len(verneed)), (0, 0)]
    dyn = b"".join(struct.pack(e + ("qQ" if is64 else "iI"), t, v) for t, v in tags)
    total = dyn_off + len(dyn)
    phdrs = []
    for t, off, size, flags in ((3, interp_off, len(interp) + 1, 4), (1, 0, total, 5), (2, dyn_off, len(dyn), 6))[:nph]:
        if is64:
            phdrs.append(struct.pack(e + "IIQQQQQQ", t, flags, off, LOAD_SHIFT + off, 0, size, size, 1))
        else:
            phdrs.append(struct.pack(e + "IIIIIIII", t, off, LOAD_SHIFT + off, 0, size, size, flags, 1))
    if is64:
        head = struct.pack(e + "HHIQQQIHHHHHH", 3, 62, 1, 0, ehsize, 0, 0, ehsize, phsize, nph, 64, 0, 0)
    else:
        head = struct.pack(e + "HHIIIIIHHHHHH", 3, 3, 1, 0, ehsize, 0, 0, ehsize, phsize, nph, 40, 0, 0)
    ident = b"\x7fELF" + bytes([2 if is64 else 1, 1 if little else 2, 1]) + bytes(9)
    body = bytearray(total)
    body[:ehsize] = ident + head
    body[ehsize:ehsize + phsize * nph] = b"".join(phdrs)
    body[interp_off:interp_off + len(interp)] = interp
    body[str_off:str_off + len(dynstr)] = dynstr
    body[vn_off:vn_off + len(vn)] = vn
    body[dyn_off:] = dyn
    return bytes(body)


class DepsTest(unittest.TestCase):
    def test_elf64_little_endian_full_report(self):
        d = tool.deps(build_elf())
        self.assertEqual(d["interp"], "/lib64/ld-linux-x86-64.so.2")
        self.assertEqual(d["needed"], ["libc.so.6", "libm.so.6"])
        self.assertEqual(d["soname"], "libfix.so.1")
        self.assertEqual(d["runpath"], "$ORIGIN/lib")
        self.assertIsNone(d["rpath"])
        self.assertEqual(d["version_needs"], {"libc.so.6": ["GLIBC_2.2.5", "GLIBC_2.34"], "libm.so.6": ["GLIBC_2.29"]})

    def test_elf32_big_endian_with_rpath(self):
        d = tool.deps(build_elf(is64=False, little=False, runpath=None, rpath="/opt/lib"))
        self.assertEqual(d["rpath"], "/opt/lib")
        self.assertIsNone(d["runpath"])
        self.assertEqual(d["version_needs"]["libm.so.6"], ["GLIBC_2.29"])

    def test_no_dynamic_segment_gives_empty_lists(self):
        d = tool.deps(build_elf(dynamic=False))
        self.assertEqual(d["interp"], "/lib64/ld-linux-x86-64.so.2")
        self.assertEqual((d["needed"], d["version_needs"]), ([], {}))

    def test_not_elf_is_an_error(self):
        with self.assertRaises(ValueError):
            tool.deps(b"MZ" + bytes(100))

    def test_cut_short_file_is_an_error(self):
        with self.assertRaises((ValueError, struct.error)):
            tool.deps(build_elf()[:200])

    def test_command_line_prints_report_and_exit_2_on_bad_input(self):
        with tempfile.TemporaryDirectory() as tmp:
            good, bad = Path(tmp, "good.so"), Path(tmp, "bad.bin")
            good.write_bytes(build_elf())
            bad.write_bytes(b"MZ" + bytes(100))
            script = str(HERE / "pe_elf_info.py")
            ok = subprocess.run([sys.executable, "-I", script, str(good), "--deps"], capture_output=True, text=True)
            self.assertEqual(ok.returncode, 0, ok.stderr)
            self.assertIn("  libc.so.6: GLIBC_2.2.5 GLIBC_2.34", ok.stdout)
            self.assertIn("runpath: $ORIGIN/lib", ok.stdout)
            no = subprocess.run([sys.executable, "-I", script, str(bad), "--deps"], capture_output=True, text=True)
            self.assertEqual(no.returncode, 2)
            self.assertIn("error:", no.stderr)


if __name__ == "__main__":
    unittest.main()
