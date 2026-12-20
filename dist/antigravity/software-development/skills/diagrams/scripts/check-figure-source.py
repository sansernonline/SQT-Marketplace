"""check-figure-source.py — a figure's source file must start from a diagram-figures template

Usage:
  python check-figure-source.py docs/figures/src            scans every .html in the folder
  python check-figure-source.py docs/figures/src/fig1.html
  python check-figure-source.py --self-test

Passes when the file has either of these:
  <!-- from diagram-figures/assets/<template>.html -->      (a line the figure author adds)
  the comment header "โครงที่ N · ... — ของ skill `diagrams`" (template no. N, from the diagrams skill) that comes with every template

exit 0 = pass · exit 1 = a file did not start from a template, or no .html file was found
"""
import re
import sys
from pathlib import Path

MARKER = re.compile(r"<!--\s*from\s+diagram-figures/assets/figure-[\w-]+\.html\s*-->"
                    r"|โครงที่\s*\d+\s*·.*ของ skill `diagrams`")


def check(text: str) -> bool:
    """True when the file states that it started from a diagram-figures template"""
    return bool(MARKER.search(text))


def self_test() -> None:
    cases = [
        ("a from line passes", check("<!-- from diagram-figures/assets/figure-flow.html -->\n<div>")),
        ("a template comment header passes", check("<!--\n  โครงที่ 4 · Flow — ของ skill `diagrams`\n-->")),
        ("no source is caught", not check("<html><body>own kit</body></html>")),
        ("a from pointing at another file is caught", not check("<!-- from my-kit/figure.html -->")),
    ]
    for name, ok in cases:
        print(("✓ " if ok else "✗ ") + name)
    fail = sum(not ok for _, ok in cases)
    print(f"✗ self-test FAIL {fail}/{len(cases)}" if fail else f"✓ self-test PASS {len(cases)}/{len(cases)}")
    sys.exit(1 if fail else 0)


def main(args: list[str]) -> None:
    if args[:1] == ["--self-test"]:
        self_test()
    if not args:
        print(__doc__)
        sys.exit(1)
    files = [f for a in args for f in (sorted(Path(a).rglob("*.html")) if Path(a).is_dir() else [Path(a)])]
    if not files:  # checking zero files = a wrong path, not a pass
        print("✗ no .html file found — is the path right?")
        sys.exit(1)
    bad = [f for f in files if not check(f.read_text(encoding="utf-8"))]
    for f in bad:
        print(f"✗ {f} did not start from a diagram-figures template — copy assets/figure-*.html "
              "and add <!-- from diagram-figures/assets/<template>.html -->")
    print(f"✗ FAIL {len(bad)}/{len(files)} files" if bad else f"✓ PASS — {len(files)} files start from a diagram-figures template")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main(sys.argv[1:])
