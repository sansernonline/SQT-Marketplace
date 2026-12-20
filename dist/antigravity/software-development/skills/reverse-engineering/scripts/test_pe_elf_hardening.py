"""Tests for the --hardening report of pe_elf_info.py, using byte fixtures built here.
Run: python -I scripts/test_pe_elf_hardening.py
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


def build_pe(flags, plus=True, ndirs=16, sign_size=0):
    b = bytearray(0x400)
    b[0:2], b[0x3C:0x40] = b"MZ", struct.pack("<I", 0x40)
    b[0x40:0x44] = b"PE\0\0"
    struct.pack_into("<HHIIIHH", b, 0x44, 0x8664, 0, 0, 0, 0, 240 if plus else 224, 0x22)
    opt = 0x58
    struct.pack_into("<H", b, opt, 0x20B if plus else 0x10B)
    struct.pack_into("<H", b, opt + 70, flags)
    ddir = opt + (112 if plus else 96)
    struct.pack_into("<I", b, ddir - 4, ndirs)
    if ndirs > 4:
        struct.pack_into("<II", b, ddir + 32, 0x300 if sign_size else 0, sign_size)
    return bytes(b)


def build_elf(etype=3, phdrs=(), dynamic=(), imports=(), symtab=False):
    """dynamic: None = no PT_DYNAMIC; else (tag, int | bytes) pairs, bytes go to the string table."""
    has_dyn = dynamic is not None
    ph = [(1, 5)] + ([(2, 6)] if has_dyn else []) + list(phdrs)
    dynstr = bytearray(b"\0")

    def add(s):
        dynstr.extend(s + b"\0")
        return len(dynstr) - len(s) - 1

    parts = []                                                        # name, type, data, link, entsize
    if has_dyn:
        entries = [(t, add(v) if isinstance(v, bytes) else v) for t, v in dynamic]
        syms = bytes(24) + b"".join(struct.pack("<IBBHQQ", add(n.encode()), 0x12, 0, 0, 0, 0) for n in imports)
        base = 64 + 56 * len(ph)
        entries.append((5, base))                                     # DT_STRTAB; vaddr == file offset
        dyn = b"".join(struct.pack("<qQ", t, v) for t, v in entries) + bytes(16)
        parts = [(".dynstr", 3, bytes(dynstr), 0, 0), (".dynsym", 11, syms, 1, 24), (".dynamic", 6, dyn, 1, 16)]
    if symtab:
        parts.append((".symtab", 2, bytes(24), 0, 24))
    parts.append((".shstrtab", 3, b"", 0, 0))
    shstr = b"\0" + b"".join(p[0].encode() + b"\0" for p in parts)
    parts[-1] = (".shstrtab", 3, shstr, 0, 0)
    pos, body, secs = 64 + 56 * len(ph), b"", []
    for name, typ, data, link, ent in parts:
        secs.append((shstr.index(name.encode()), typ, pos + len(body), len(data), link, ent))
        body += data + bytes(-len(data) % 8)
    shoff = pos + len(body)
    dyn_off, dyn_size = next(((s[2], s[3]) for s, p in zip(secs, parts) if p[0] == ".dynamic"), (0, 0))
    phbytes = b""
    for typ, flags in ph:
        off, size = (dyn_off, dyn_size) if typ == 2 else (0, shoff) if typ == 1 else (0, 0)
        phbytes += struct.pack("<IIQQQQQQ", typ, flags, off, off, off, size, size, 8)
    sh = bytes(64) + b"".join(struct.pack("<IIQQQQIIQQ", n, t, 0, 0, o, sz, lk, 0, 8, en)
                              for n, t, o, sz, lk, en in secs)
    head = b"\x7fELF\x02\x01\x01" + bytes(9) + struct.pack("<HHIQQQIHHHHHH", etype, 62, 1, 0, 64, shoff, 0,
                                                           64, 56, len(ph), 64, len(secs) + 1, len(secs))
    return head + phbytes + body + sh


GNU_STACK, GNU_RELRO, INTERP = 0x6474E551, 0x6474E552, 3


def hard(data):
    return tool.hardening(data)


class PeTests(unittest.TestCase):
    def test_all_on(self):
        h = hard(build_pe(0x40 | 0x20 | 0x100 | 0x4000 | 0x400, sign_size=64))
        self.assertEqual(h.pop("Authenticode"), "embedded")
        self.assertEqual(set(h.values()), {"enabled"})
        self.assertEqual(list(h) + ["Authenticode"], ["DYNAMIC_BASE", "HIGH_ENTROPY_VA", "NX_COMPAT", "GUARD_CF", "NO_SEH", "Authenticode"])

    def test_all_off(self):
        h = hard(build_pe(0))
        self.assertTrue(h.pop("Authenticode").startswith("not embedded"))
        self.assertEqual(set(h.values()), {"disabled"})

    def test_one_bit_each(self):
        for bit, key in ((0x40, "DYNAMIC_BASE"), (0x20, "HIGH_ENTROPY_VA"), (0x100, "NX_COMPAT"),
                         (0x4000, "GUARD_CF"), (0x400, "NO_SEH")):
            h = hard(build_pe(bit))
            self.assertEqual([k for k, v in h.items() if v == "enabled"], [key])

    def test_pe32_without_security_directory(self):
        h = hard(build_pe(0x140, plus=False, ndirs=2))
        self.assertEqual(h["NX_COMPAT"], "enabled")
        self.assertTrue(h["Authenticode"].startswith("not embedded"))

    def test_bad_magic(self):
        b = bytearray(build_pe(0))
        struct.pack_into("<H", b, 0x58, 0x1234)
        with self.assertRaises(ValueError):
            hard(bytes(b))


class ElfTests(unittest.TestCase):
    def test_hardened(self):
        h = hard(build_elf(3, [(INTERP, 4), (GNU_STACK, 6), (GNU_RELRO, 4)],
                           [(30, 8)], ["__stack_chk_fail", "__memcpy_chk", "puts"]))
        self.assertEqual(h["PIE"], "enabled")
        self.assertEqual(h["NX"], "enabled")
        self.assertEqual(h["RELRO"], "enabled (full)")
        self.assertEqual((h["stack canary"], h["FORTIFY"]), ("enabled", "enabled"))
        self.assertEqual(h["RPATH/RUNPATH set"], "disabled")
        self.assertEqual(h["symtab stripped"], "enabled")

    def test_weak(self):
        h = hard(build_elf(2, [(GNU_STACK, 7)], [], ["puts"], symtab=True))
        self.assertEqual((h["PIE"], h["NX"], h["RELRO"]), ("disabled", "disabled", "disabled"))
        self.assertEqual((h["stack canary"], h["FORTIFY"], h["symtab stripped"]), ("disabled",) * 3)

    def test_partial_relro_and_flags_1(self):
        self.assertEqual(hard(build_elf(3, [(GNU_RELRO, 4)], []))["RELRO"], "enabled (partial)")
        self.assertEqual(hard(build_elf(3, [(GNU_RELRO, 4)], [(0x6FFFFFFB, 1)]))["RELRO"], "enabled (full)")
        self.assertEqual(hard(build_elf(3, [(GNU_RELRO, 4)], [(24, 0)]))["RELRO"], "enabled (full)")

    def test_unknowns(self):
        h = hard(build_elf(3, [], None))
        self.assertTrue(all(h[k].startswith("unknown") for k in
                            ("PIE", "NX", "stack canary", "FORTIFY", "RPATH/RUNPATH set")))
        h = hard(build_elf(3, [(GNU_RELRO, 4)], None))
        self.assertTrue(h["RELRO"].startswith("unknown"))

    def test_runpath_and_rpath(self):
        h = hard(build_elf(3, [], [(29, b"$ORIGIN/lib")]))
        self.assertEqual(h["RPATH/RUNPATH set"], "enabled (RUNPATH=$ORIGIN/lib)")
        h = hard(build_elf(3, [], [(15, b"/opt/x")]))
        self.assertEqual(h["RPATH/RUNPATH set"], "enabled (RPATH=/opt/x)")

    def test_truncated_elf(self):
        with self.assertRaises(ValueError):
            hard(build_elf(3, [(INTERP, 4)], [])[:100])


class CliTests(unittest.TestCase):
    def run_cli(self, data, *extra):
        with tempfile.TemporaryDirectory() as tmp:
            f = Path(tmp, "x.bin")
            f.write_bytes(data)
            return subprocess.run([sys.executable, "-I", str(HERE / "pe_elf_info.py"), str(f), "--hardening", *extra],
                                  capture_output=True, text=True)

    def test_text_output(self):
        p = self.run_cli(build_pe(0x40))
        self.assertEqual(p.returncode, 0)
        self.assertIn("  DYNAMIC_BASE: enabled", p.stdout)
        self.assertIn("  GUARD_CF: disabled", p.stdout)

    def test_macho_not_supported(self):
        p = self.run_cli(b"\xcf\xfa\xed\xfe" + bytes(60))
        self.assertEqual(p.returncode, 0)
        self.assertIn("not supported yet", p.stdout)

    def test_malformed_exit_2(self):
        p = self.run_cli(b"MZ" + b"\xff" * 10)
        self.assertEqual(p.returncode, 2)
        self.assertTrue(p.stderr.startswith("error:"))


if __name__ == "__main__":
    unittest.main()
