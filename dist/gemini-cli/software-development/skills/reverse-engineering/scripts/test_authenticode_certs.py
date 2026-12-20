"""Tests for authenticode_certs.py. Run: python -I scripts/test_authenticode_certs.py"""

import json
import os
import struct
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import authenticode_certs as ac  # noqa: E402


def der(tag, content):
    n = len(content)
    length = bytes([n]) if n < 0x80 else b"\x82" + n.to_bytes(2, "big")
    return bytes([tag]) + length + content


def oid(text):
    a = [int(x) for x in text.split(".")]
    out = bytes([a[0] * 40 + a[1]])
    for v in a[2:]:
        chunk = [v & 0x7F]
        v >>= 7
        while v:
            chunk.insert(0, v & 0x7F | 0x80)
            v >>= 7
        out += bytes(chunk)
    return der(6, out)


def name(cn, org):
    rdn = lambda o, s: der(0x31, der(0x30, oid(o) + der(12, s.encode())))  # noqa: E731
    return der(0x30, rdn("2.5.4.10", org) + rdn("2.5.4.3", cn))


def cert(cn, org, issuer_cn, issuer_org, serial=0x1234):
    validity = der(0x30, der(23, b"250101000000Z") + der(24, b"20351231235959Z"))
    tbs = der(0x30, der(0xA0, der(2, b"\x02")) + der(2, serial.to_bytes(2, "big")) + der(0x30, oid("1.2.3"))
              + name(issuer_cn, issuer_org) + validity + name(cn, org) + der(0x30, b""))
    return der(0x30, tbs + der(0x30, oid("1.2.3")) + der(3, b"\0"))


def signed_data(certs, digest="2.16.840.1.101.3.4.2.1", stamp_oid=None):
    unsigned = der(0xA1, der(0x30, oid(stamp_oid) + der(0x31, b""))) if stamp_oid else b""
    signer = der(0x30, der(2, b"\x01") + der(0x30, name("i", "i") + der(2, b"\x01"))
                 + der(0x30, oid(digest)) + der(0x30, oid("1.2.3")) + der(4, b"sig") + unsigned)
    body = der(0x30, der(2, b"\x01") + der(0x31, b"") + der(0x30, oid("1.2.3"))
               + der(0xA0, b"".join(certs)) + der(0x31, signer))
    return der(0x30, oid("1.2.840.113549.1.7.2") + der(0xA0, body))


def pe(cert_blob=None, magic=0x20B, security=True):
    """Tiny PE: MZ, PE header, optional header with 16 data directories, security table at the end."""
    opt_size = (112 if magic == 0x20B else 96) + 8 * 16
    head = bytearray(0x40 + 24 + opt_size)
    head[:2] = b"MZ"
    struct.pack_into("<I", head, 0x3C, 0x40)
    head[0x40:0x44] = b"PE\0\0"
    opt = 0x40 + 24
    struct.pack_into("<H", head, opt, magic)
    table = b""
    if cert_blob is not None:
        table = struct.pack("<IHH", 8 + len(cert_blob), 0x200, 2) + cert_blob
        table += b"\0" * (-len(table) % 8)
    if security:
        dirs = opt + (112 if magic == 0x20B else 96)
        struct.pack_into("<II", head, dirs + 8 * 4, len(head), len(table))
    return bytes(head) + table


def run_cli(blob, *flags):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "app.exe")
        with open(p, "wb") as f:
            f.write(blob)
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "authenticode_certs.py"), p, *flags],
                           capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr


CHAIN = [cert("Acme Code Signing", "Acme Ltd", "Acme Root CA", "Acme Trust"),
         cert("Acme Root CA", "Acme Trust", "Acme Root CA", "Acme Trust", serial=0x0001)]


class Certs(unittest.TestCase):
    def test_lists_publisher_chain(self):
        code, out, _ = run_cli(pe(signed_data(CHAIN, stamp_oid="1.2.840.113549.1.9.6")))
        self.assertEqual(code, 0)
        self.assertIn("subject: CN=Acme Code Signing O=Acme Ltd", out)
        self.assertIn("issuer: CN=Acme Root CA O=Acme Trust", out)
        self.assertIn("serial: 1234  valid: 2025-01-01 00:00:00Z .. 2035-12-31 23:59:59Z", out)
        self.assertIn("digest sha256, timestamp countersignature (PKCS#9)", out)

    def test_no_timestamp(self):
        _, out, _ = run_cli(pe(signed_data(CHAIN)))
        self.assertIn("timestamp none", out)

    def test_pe32_layout(self):
        code, out, _ = run_cli(pe(signed_data(CHAIN, digest="1.3.14.3.2.26"), magic=0x10B))
        self.assertEqual(code, 0)
        self.assertIn("digest sha1", out)

    def test_json(self):
        _, out, _ = run_cli(pe(signed_data(CHAIN, stamp_oid="1.2.840.113549.1.9.16.2.14")), "--json")
        sig = json.loads(out)["signatures"][0]
        self.assertEqual(sig["timestamp"], "timestamp (RFC 3161)")
        self.assertEqual(len(sig["certificates"]), 2)
        self.assertEqual(sig["certificates"][1]["serial"], "01")

    def test_unsigned_pe(self):
        code, out, _ = run_cli(pe(security=False))
        self.assertEqual(code, 0)
        self.assertIn("no Authenticode signature", out)

    def test_not_pe(self):
        code, _, err = run_cli(b"hello world" * 20)
        self.assertEqual(code, 2)
        self.assertIn("not a PE file", err)

    def test_missing_file(self):
        r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "authenticode_certs.py"), "nope.exe"],
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 2)
        self.assertIn("cannot read", r.stderr)

    def test_garbage_pkcs7_does_not_crash(self):
        code, out, _ = run_cli(pe(b"\x30\x84\xff\xff\xff\xff junk"))
        self.assertEqual(code, 0)
        self.assertIn("digest unreadable", out)

    def test_bad_cert_fields_are_unreadable(self):
        broken = der(0x30, der(0x30, der(2, b"\x05")))      # TBS has a serial only
        _, out, _ = run_cli(pe(signed_data([broken] + CHAIN)))
        self.assertIn("subject: CN=unreadable O=unreadable", out)
        self.assertIn("subject: CN=Acme Code Signing", out)

    def test_padding_after_der_is_ignored(self):
        self.assertEqual(ac.parse(der(2, b"\x01") + b"\0" * 5), [(2, b"\x01")])

    def test_name_string_types(self):
        n = der(0x30, der(0x31, der(0x30, oid("2.5.4.3") + der(30, "Ünï".encode("utf-16-be")))))
        self.assertEqual(ac.name_parts(ac.parse(n)[0][1]), {"CN": "Ünï"})


if __name__ == "__main__":
    unittest.main()
