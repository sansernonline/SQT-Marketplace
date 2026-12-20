"""outguard.py — stop the scripts in this folder from overwriting an existing output file (shared by silences · loudnorm2 · slides_to_video)

Overwriting is allowed only when the user passes --force · without it → exit and suggest a new name (name-v02.mp4)
"""
from __future__ import annotations

import sys
from pathlib import Path


def next_free(out: Path) -> Path:
    n = 2
    while (cand := out.with_name(f"{out.stem}-v{n:02d}{out.suffix}")).exists():
        n += 1
    return cand


def refuse_overwrite(out: Path | None, force: bool) -> None:
    if out is not None and out.exists() and not force:
        sys.exit(f"{out} already exists, not overwriting · use a new name such as {next_free(out)} or pass --force if you mean to overwrite")


def expect_refusal(script: Path, args: list[str], out: Path) -> bool:
    """Used in self-test: create a fake output file, then run the script; it must be refused and the existing file left untouched"""
    import subprocess
    out.write_bytes(b"keep")
    r = subprocess.run([sys.executable, str(script), *args], capture_output=True, text=True,
                       encoding="utf-8", errors="replace")
    return r.returncode != 0 and "--force" in r.stderr and out.read_bytes() == b"keep"


if __name__ == "__main__":
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        o = Path(d) / "a.mp4"
        refuse_overwrite(o, False)  # no file yet, must pass
        o.write_bytes(b"x")
        (Path(d) / "a-v02.mp4").write_bytes(b"x")
        ok = next_free(o).name == "a-v03.mp4"
        try:
            refuse_overwrite(o, False)
            ok = False
        except SystemExit:
            pass
        refuse_overwrite(o, True)
        print("self-test", "ผ่าน" if ok else "ไม่ผ่าน")
        sys.exit(0 if ok else 1)
