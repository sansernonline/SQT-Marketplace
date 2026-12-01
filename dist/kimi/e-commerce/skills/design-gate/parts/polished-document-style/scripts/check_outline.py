"""Check that a Markdown document follows the skill template file

    python check_outline.py <template.md> <document.md>
    python check_outline.py --self-test

Four checks:
  1. Headings (#) are all present and in the template order
  2. Bold fields (**Name:**) are all present
  3. Table headers match the template
  4. No field left unfilled — <text in angle brackets> · YYYY-MM-DD · XXXX · ... · a value copied straight from the template

In the template, put <!-- optional --> at the end of a heading or field to make it optional (this covers what sits under it up to the next heading or field).
If the template's first heading appears in the document several times (e.g. several test cases in one file), each block is checked on its own.
Write (รอยืนยัน) in a field whose value is not yet known — the checker counts it and does not treat it as a fault.

exit 0 = pass · 1 = faults found · 2 = wrong usage or the template has nothing to check
"""
import re
import sys
from pathlib import Path

OPTIONAL = "<!-- optional -->"
HTML_TAGS = {"a", "b", "i", "u", "p", "br", "hr", "img", "sub", "sup", "kbd", "div", "span",
             "details", "summary", "table", "tr", "td", "th", "svg", "code", "pre", "em", "strong"}
HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*$")
FIELD = re.compile(r"^\*\*([^*]+?):?\*\*:?\s*(.*)$")
TOKEN = re.compile(r"\b(?:XXXX?|NNN|YYYY)\b")
PLACEHOLDER = re.compile(r"<([^<>\n]{1,80})>")


def strip_code(text):
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    return re.sub(r"`[^`\n]*`", "", text)


def clean(s):
    return re.sub(r"<!--.*?-->", "", s).strip()


def parse(text):
    """Return a list of (kind, value, line, optional, field value) in file order."""
    items, optional, lines = [], False, strip_code(text).splitlines()
    for n, line in enumerate(lines, 1):
        opt = OPTIONAL in line
        if m := HEADING.match(line):
            optional = opt
            items.append(("heading", (len(m[1]), clean(m[2])), n, opt, ""))
        elif m := FIELD.match(line.strip()):
            optional = opt
            items.append(("field", clean(m[1]), n, opt, clean(m[2])))
        elif line.lstrip().startswith("|") and n < len(lines) and re.match(r"^\s*\|[\s:|-]+\|\s*$", lines[n]):
            cells = tuple(c.strip().lower() for c in clean(line).strip().strip("|").split("|"))
            items.append(("table", cells, n, optional, ""))
    return items


def heading_pattern(text):
    parts = re.split(r"(<[^<>]+>|\b(?:XXXX?|NNN|YYYY)\b)", text)
    body = "".join(".+?" if p.startswith("<") else "[A-Za-z0-9]+" if TOKEN.fullmatch(p) else re.escape(p)
                   for p in parts if p)
    return re.compile(rf"^{body}$")


def matches(t, d):
    if t[0] != d[0]:
        return False
    if t[0] == "heading":
        return t[1][0] == d[1][0] and bool(heading_pattern(t[1][1]).match(d[1][1]))
    return t[1] == d[1]


def label(item):
    kind, value = item[0], item[1]
    if kind == "heading":
        return f"heading '{'#' * value[0]} {value[1]}'"
    if kind == "field":
        return f"field '**{value}:**'"
    return f"table '| {' | '.join(value)} |'"


def check_structure(template, doc, offset=0):
    errors, pos = [], 0
    for t in template:
        found = next((i for i in range(pos, len(doc)) if matches(t, doc[i])), None)
        if found is not None:
            d = doc[found]
            if t[0] == "field" and t[4] and d[4] == t[4] and (PLACEHOLDER.search(t[4]) or "|" in t[4] or TOKEN.search(t[4])):
                errors.append(f"line {d[2] + offset}: {label(t)} still holds the template value '{t[4]}' — pick one value or write (รอยืนยัน)")
            pos = found + 1
        elif not t[3]:
            earlier = any(matches(t, d) for d in doc[:pos])
            errors.append(f"{label(t)} {'out of order — must come after the previous heading as in the template' if earlier else 'missing'}")
    return errors


def check_unfilled(text):
    errors = []
    for n, line in enumerate(strip_code(text).splitlines(), 1):
        for m in PLACEHOLDER.finditer(line):
            inner = m[1]
            word = re.match(r"/?([A-Za-z]+)", inner)
            if inner.startswith(("!--", "http")) or (word and word[1].lower() in HTML_TAGS):
                continue
            errors.append(f"line {n}: not filled in '<{inner}>'")
        if TOKEN.search(line):
            errors.append(f"line {n}: not filled in '{TOKEN.search(line)[0]}'")
        if re.search(r"(^\s*(?:[-*]|\d+\.)\s*\.\.\.\s*$)|(\|\s*\.\.\.\s*\|)|(:\s*\.\.\.\s*$)", line):
            errors.append(f"line {n}: not filled in '...'")
    return errors


def check(template_text, doc_text):
    template, doc = parse(template_text), parse(doc_text)
    if not template:
        raise ValueError("the template has no headings, fields or tables to check — wrong path or broken template")
    first = template[0]
    starts = [i for i, d in enumerate(doc) if matches(first, d)]
    if len(starts) > 1:
        errors = []
        for k, s in enumerate(starts):
            block = doc[s:starts[k + 1] if k + 1 < len(starts) else len(doc)]
            errors += [f"block {k + 1} (line {doc[s][2]}): {e}" for e in check_structure(template, block)]
    else:
        errors = check_structure(template, doc)
    return errors + check_unfilled(doc_text), len(starts) or 1


def self_test():
    tpl = "# ADR-XXXX: <title>\n\n**Status:** Proposed | Accepted\n\n## Context\n\n## Options <!-- optional -->\n\n| a | b |\n|---|---|\n\n## Decision\n"
    good = "# ADR-0007: Use Postgres\n\n**Status:** Accepted\n\n## Context\nเหตุผล\n\n## Decision\nใช้ Postgres (รอยืนยัน)\n"
    cases = [
        ("valid file", good, 0, None),
        ("missing heading", good.replace("## Decision", "## Choice"), 1, "missing"),
        ("out of order", "# ADR-0007: X\n\n**Status:** Accepted\n\n## Decision\n\n## Context\n", 1, "out of order"),
        ("field copied from template", good.replace("**Status:** Accepted", "**Status:** Proposed | Accepted"), 1, "template value"),
        ("not filled in", good.replace("เหตุผล", "<why>\n- ..."), 2, "not filled in"),
        ("several blocks", good + "\n" + good.replace("## Context", "## Background"), 1, "block 2"),
    ]
    failed = 0
    for name, doc, want, needle in cases:
        errors, _ = check(tpl, doc)
        ok = len(errors) == want and (needle is None or any(needle in e for e in errors))
        failed += not ok
        print(f"{'ผ่าน' if ok else 'พัง'} · {name} · found {len(errors)} (expected {want})" + ("" if ok else f" → {errors}"))
    try:
        check("no headings", good)
        print("พัง · an empty template must be rejected"); failed += 1
    except ValueError:
        print("ผ่าน · an empty template is rejected")
    return 1 if failed else 0


def main(argv):
    if argv == ["--self-test"]:
        return self_test()
    if len(argv) != 2:
        print(__doc__)
        return 2
    template_path, doc_path = map(Path, argv)
    try:
        doc_text = doc_path.read_text(encoding="utf-8")
        errors, blocks = check(template_path.read_text(encoding="utf-8"), doc_text)
    except (OSError, ValueError) as e:
        print(f"Cannot check: {e}")
        return 2
    pending = doc_text.count("(รอยืนยัน)")
    for e in errors:
        print(f"✗ {e}")
    print(f"{doc_path.name}: {'ผ่าน' if not errors else f'ไม่ผ่าน {len(errors)} faults'} · {blocks} blocks checked · (รอยืนยัน) {pending} places")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
