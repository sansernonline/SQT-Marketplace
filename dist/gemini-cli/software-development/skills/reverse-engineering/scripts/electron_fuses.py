#!/usr/bin/env python3
"""Read Electron fuse states from an Electron main binary. Never runs the target. Pure stdlib.

Wire layout: sentinel string, 1 version byte, 1 length byte, then one byte per fuse
('0' disabled, '1' enabled, 'r' removed). Fuse names and order come from the official
source, viewed 2026-12-17:
  https://github.com/electron/fuses  (src/constants.ts, src/config.ts, src/index.ts)
The file is read in chunks, so a 150 MB exe is never loaded whole.

Usage:
  python -I electron_fuses.py <electron-binary>   # exe, or Electron Framework on macOS
Exit 0 = fuse wire found · 1 = no fuse wire.
"""

import sys

SENTINEL = b"dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX"
NAMES = (
    "RunAsNode",
    "EnableCookieEncryption",
    "EnableNodeOptionsEnvironmentVariable",
    "EnableNodeCliInspectArguments",
    "EnableEmbeddedAsarIntegrityValidation",
    "OnlyLoadAppFromAsar",
    "LoadBrowserProcessSpecificV8Snapshot",
    "GrantFileProtocolExtraPrivileges",
    "WasmTrapHandlers",
)
STATES = {0x30: "disabled", 0x31: "enabled", 0x72: "removed"}
CHUNK = 4 * 1024 * 1024
HEADER = 2          # version byte + length byte


def find_wire(f, chunk=CHUNK):
    """Return (version, state bytes) after the first sentinel, or None."""
    keep = len(SENTINEL) - 1 + HEADER + 255      # tail kept so a match can span chunks
    buf = b""
    while True:
        data = f.read(chunk)
        if not data:
            return None
        buf += data
        i = buf.find(SENTINEL)
        if i >= 0:
            need = i + len(SENTINEL) + HEADER
            while len(buf) < need + 255:
                more = f.read(chunk)
                if not more:
                    break
                buf += more
            head = buf[i + len(SENTINEL):need]
            if len(head) < HEADER:
                return None
            return head[0], buf[need:need + head[1]]
        buf = buf[-keep:]


def main(argv):
    if len(argv) != 2:
        print(__doc__)
        return 2
    with open(argv[1], "rb") as f:
        wire = find_wire(f)
    if wire is None:
        print("no fuse wire found (not Electron, or Electron < 12)")
        return 1
    version, states = wire
    print(f"fuse wire v{version}, {len(states)} fuses")
    for n, b in enumerate(states):
        name = NAMES[n] if n < len(NAMES) else f"fuse#{n}"
        print(f"{name}: {STATES.get(b, f'unknown(0x{b:02x})')}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
