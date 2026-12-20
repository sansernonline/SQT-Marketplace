#!/usr/bin/env python3
"""List the Authenticode certificates embedded in a PE file. View only: signatures are NOT verified.
Never runs the target. Pure stdlib.

Path: PE data directory 4 (security; its offset is a FILE offset, not an RVA) -> WIN_CERTIFICATE
entries -> PKCS#7 SignedData -> certificates, signer digest algorithm, countersignature.
Certificates inside a timestamp token are not listed. A field that cannot be parsed prints
"unreadable" and the rest continues.

Usage:
  python -I authenticode_certs.py <pe-file> [--json]
Exit 0 = listed, or no signature · 2 = not a PE file / cannot open / bad usage.
"""

import argparse
import json
import struct
import sys
from datetime import datetime

UNREADABLE = "unreadable"
SECURITY_DIR = 4
CERT_TYPE_PKCS7 = 2
SAFE_ERRORS = (ValueError, IndexError, UnicodeDecodeError)

OID_NAMES = {"2.5.4.3": "CN", "2.5.4.10": "O"}
DIGESTS = {
    "1.2.840.113549.2.5": "md5",
    "1.3.14.3.2.26": "sha1",
    "2.16.840.1.101.3.4.2.1": "sha256",
    "2.16.840.1.101.3.4.2.2": "sha384",
    "2.16.840.1.101.3.4.2.3": "sha512",
}
TIMESTAMP_OIDS = {
    "1.2.840.113549.1.9.6": "countersignature (PKCS#9)",
    "1.3.6.1.4.1.311.3.3.1": "timestamp (Microsoft)",
    "1.2.840.113549.1.9.16.2.14": "timestamp (RFC 3161)",
}


def parse(data):
    """Split concatenated DER elements into [(tag, content)]. Raises ValueError if truncated."""
    out, off = [], 0
    while off < len(data) and data[off] != 0:    # tag 0 is the 8-byte alignment padding
        if off + 2 > len(data):
            raise ValueError("truncated")
        tag, n = data[off], data[off + 1]
        off += 2
        if n & 0x80:
            k = n & 0x7F
            if not 0 < k <= 4 or off + k > len(data):
                raise ValueError("bad length")
            n = int.from_bytes(data[off:off + k], "big")
            off += k
        if off + n > len(data):
            raise ValueError("truncated")
        out.append((tag, data[off:off + n]))
        off += n
    return out


def oid_text(content):
    first = content[0]
    arcs = [min(first // 40, 2), first - 40 * min(first // 40, 2)]
    value = 0
    for b in content[1:]:
        value = value << 7 | b & 0x7F
        if not b & 0x80:
            arcs.append(value)
            value = 0
    return ".".join(map(str, arcs))


def string_text(tag, content):
    if tag == 30:                       # BMPString
        return content.decode("utf-16-be")
    if tag == 20:                       # T61String, treated as latin-1
        return content.decode("latin-1")
    return content.decode("utf-8")


def name_parts(content):
    """Return {'CN': ..., 'O': ...} from a DER Name; first value of each wins."""
    found = {}
    for _, rdn in parse(content):
        for _, atv in parse(rdn):
            (_, oid), (tag, value) = parse(atv)[:2]
            key = OID_NAMES.get(oid_text(oid))
            if key and key not in found:
                found[key] = string_text(tag, value)
    return found


def time_text(tag, content):
    text = content.decode("ascii")
    if tag == 23:                       # UTCTime: two-digit year, 50+ means 19xx (RFC 5280)
        yy = int(text[:2])
        year, rest = (2000 + yy if yy < 50 else 1900 + yy), text[2:]
    else:                               # GeneralizedTime
        year, rest = int(text[:4]), text[4:]
    t = datetime(year, int(rest[0:2]), int(rest[2:4]), int(rest[4:6]), int(rest[6:8]), int(rest[8:10]))
    return t.strftime("%Y-%m-%d %H:%M:%SZ")


def safe(fn, *args):
    try:
        return fn(*args)
    except SAFE_ERRORS:
        return UNREADABLE


def read_certificate(content):
    """content = body of the Certificate SEQUENCE. Returns a dict; bad fields say 'unreadable'."""
    try:
        fields = parse(parse(content)[0][1])
        i = 1 if fields[0][0] == 0xA0 else 0     # skip optional [0] version
        serial, issuer, validity, subject = fields[i][1], fields[i + 2][1], fields[i + 3][1], fields[i + 4][1]
    except SAFE_ERRORS:
        serial = issuer = validity = subject = None
    parts = lambda c: safe(name_parts, c) if c is not None else UNREADABLE  # noqa: E731
    subj, iss = parts(subject), parts(issuer)
    times = safe(parse, validity) if validity is not None else UNREADABLE

    def pick(names, key):
        return names.get(key, "-") if isinstance(names, dict) else UNREADABLE

    def when(n):
        return safe(lambda: time_text(*times[n])) if isinstance(times, list) else UNREADABLE

    return {
        "subject_cn": pick(subj, "CN"), "subject_o": pick(subj, "O"),
        "issuer_cn": pick(iss, "CN"), "issuer_o": pick(iss, "O"),
        "serial": serial.lstrip(b"\0").hex() if serial is not None else UNREADABLE,
        "not_before": when(0), "not_after": when(1),
    }


def read_signed_data(blob):
    """blob = PKCS#7 ContentInfo. Returns dict with certificates, digest, timestamp."""
    info = {"digest_algorithm": UNREADABLE, "timestamp": UNREADABLE, "certificates": []}
    try:
        content_info = parse(parse(blob)[0][1])
        signed = parse(parse(content_info[1][1])[0][1])      # [0] EXPLICIT -> SignedData SEQ
    except SAFE_ERRORS:
        return info
    # SignedData: version, digestAlgorithms, encapContentInfo, [0] certs, [1] crls?, signerInfos
    for tag, content in signed:
        if tag == 0xA0:
            info["certificates"] = safe(lambda c=content: [read_certificate(b) for t, b in parse(c) if t == 0x30])
    info["digest_algorithm"], info["timestamp"] = safe(read_signer, signed[-1][1]) \
        if signed and signed[-1][0] == 0x31 else (UNREADABLE, UNREADABLE)
    return info


def read_signer(signer_infos):
    """Return (digest algorithm, timestamp kind or 'none') of the first SignerInfo."""
    fields = parse(parse(signer_infos)[0][1])    # version, sid, digestAlg, [0] signedAttrs?, ...
    digest_oid = oid_text(parse(fields[2][1])[0][1])
    stamp = "none"
    for tag, content in fields:
        if tag == 0xA1:                          # [1] unsignedAttrs
            for _, attr in parse(content):
                kind = TIMESTAMP_OIDS.get(oid_text(parse(attr)[0][1]))
                stamp = kind or stamp
    return DIGESTS.get(digest_oid, digest_oid), stamp


def security_directory(head):
    """Return (file offset, size) of the security directory, or None if not a PE."""
    if head[:2] != b"MZ" or len(head) < 0x40:
        return None
    pe = struct.unpack_from("<I", head, 0x3C)[0]
    if head[pe:pe + 4] != b"PE\0\0":
        return None
    opt = pe + 24
    magic = struct.unpack_from("<H", head, opt)[0]
    dirs = opt + {0x10B: 96, 0x20B: 112}.get(magic, -1)
    if dirs < opt or dirs + 8 * (SECURITY_DIR + 1) > len(head):
        return None
    return struct.unpack_from("<II", head, dirs + 8 * SECURITY_DIR)


def read_signatures(f):
    """Return (list of signature dicts, or None when the file is not a PE)."""
    head = f.read(0x40)
    if len(head) >= 0x40 and head[:2] == b"MZ":
        f.seek(0)
        head = f.read(struct.unpack_from("<I", head, 0x3C)[0] + 24 + 112 + 8 * 16)
    entry = security_directory(head)
    if entry is None:
        return None
    offset, size = entry
    f.seek(offset)
    table = f.read(size) if size else b""
    sigs, pos = [], 0
    while pos + 8 <= len(table):
        length, revision, kind = struct.unpack_from("<IHH", table, pos)
        if length < 8:
            break
        body = table[pos + 8:pos + length]
        sig = {"revision": hex(revision), "type": kind}
        if kind == CERT_TYPE_PKCS7:
            sig.update(read_signed_data(body))
        sigs.append(sig)
        pos += (length + 7) & ~7                 # entries are 8-byte aligned
    return sigs


def show(sigs):
    for n, sig in enumerate(sigs, 1):
        print(f"signature {n}: type {sig['type']}, digest {sig.get('digest_algorithm', '-')}, "
              f"timestamp {sig.get('timestamp', '-')}")
        for c in sig.get("certificates", []):
            print(f"  subject: CN={c['subject_cn']} O={c['subject_o']}")
            print(f"    issuer: CN={c['issuer_cn']} O={c['issuer_o']}")
            print(f"    serial: {c['serial']}  valid: {c['not_before']} .. {c['not_after']}")


def main(argv):
    ap = argparse.ArgumentParser(description="List Authenticode certificates in a PE file (no verification).")
    ap.add_argument("path", help="PE file (exe, dll, sys)")
    ap.add_argument("--json", action="store_true", help="print JSON instead of text")
    args = ap.parse_args(argv[1:])
    try:
        with open(args.path, "rb") as f:
            sigs = read_signatures(f)
    except OSError as e:
        print(f"cannot read {args.path}: {e.strerror}", file=sys.stderr)
        return 2
    if sigs is None:
        print(f"not a PE file: {args.path} (needs an MZ header and a PE signature)", file=sys.stderr)
        return 2
    if args.json:
        print(json.dumps({"signatures": sigs}, indent=2))
    elif not sigs:
        print("no Authenticode signature")
    else:
        show(sigs)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
