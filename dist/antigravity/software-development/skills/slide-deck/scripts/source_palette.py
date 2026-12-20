"""source_palette.py — extracts colours from the work a deck is made from, then reports the values to put into build_deck.py / StageDeck / pptx_to_html.py

    python source_palette.py <file or folder> [another file ...]
    python source_palette.py --self-test

Readable: .pptx .docx .xlsx (colours actually used in the content + theme colours) · .html .css .svg (written colours · variables --primary --brand --accent)
· .png .jpg .webp (dominant colours in the image · needs Pillow) · .pdf (needs Poppler's pdftoppm · renders the first 3 pages and reads them as images)
Grey, white and black do not count as the main colour · the default Office theme does not count (not the work's colour) · the secondary colour must be ≥ 40 degrees from the main colour
"""
from __future__ import annotations

import colorsys
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from collections import Counter
from pathlib import Path

# accent1–6 of the Office 2007–2010 theme (python-pptx's default) · 2013–2022 · 2023 and later · finding them means the author did not choose the colours
OFFICE_DEFAULTS = {"4F81BD", "C0504D", "9BBB59", "8064A2", "4BACC6", "F79646",
                   "4472C4", "ED7D31", "A5A5A5", "FFC000", "5B9BD5", "70AD47",
                   "156082", "E97132", "196B24", "0F9ED5", "A02B93", "4EA72E"}
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp"}
TEXT_EXT = {".html", ".htm", ".css", ".svg"}
OOXML_EXT = {".pptx", ".docx", ".xlsx"}
MIN_HUE_GAP = 40
SAME_HUE = 15          # colours whose hue differs by no more than this are the same colour at different lightness (shadow · gradient · border) and are counted together
MIN_SUPPORT_SHARE = .1  # the secondary colour must be used at least 10% as much as the main colour · a status colour that appears once is not the work's colour
BRAND_VAR_WEIGHT = 50  # variables named primary/brand/accent are colours someone chose on purpose, so they count more than colours that appear in the body


def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def hls(h): return colorsys.rgb_to_hls(*(c / 255 for c in rgb(h)))


def lum(h):
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    r, g, b = (f(c / 255) for c in rgb(h))
    return .2126 * r + .7152 * g + .0722 * b


def contrast(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)


def fit(color, bg, target=4.5):
    """Shift the lightness of a colour until it reads on the background bg · used as an accent text colour"""
    h, l, s = hls(color)
    step = -.02 if lum(bg) > .18 else .02
    out = color
    while contrast(out, bg) < target and .03 < l < .97:
        l += step
        out = "{:02X}{:02X}{:02X}".format(*(round(c * 255) for c in colorsys.hls_to_rgb(h, l, s)))
    return out


def is_colourful(h):
    _, l, s = hls(h)
    return s >= .25 and .12 <= l <= .9


def norm(h):
    h = h.lstrip("#").upper()
    return "".join(c * 2 for c in h) if len(h) == 3 else h


def from_ooxml(path, counts, bgs):
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        theme = {}
        for n in names:
            if re.match(r"(ppt|word|xl)/theme/theme\d+\.xml$", n):
                xml = z.read(n).decode("utf-8", "ignore")
                for slot, val in re.findall(r"<a:(accent\d|dk\d|lt\d)>\s*<a:(?:srgbClr val|sysClr [^>]*?lastClr)=\"([0-9A-Fa-f]{6})\"", xml):
                    theme.setdefault(slot, val.upper())
                break
        # theme colour names the content cites · bg/tx are aliases of lt/dk · .xlsx cites them by index (0 lt1 · 1 dk1 · 2 lt2 · 3 dk2 · 4–9 accent1–6)
        alias = {"bg1": "lt1", "tx1": "dk1", "bg2": "lt2", "tx2": "dk2", "light1": "lt1", "dark1": "dk1",
                 "light2": "lt2", "dark2": "dk2", "background1": "lt1", "text1": "dk1"}
        xl_order = ["lt1", "dk1", "lt2", "dk2"] + [f"accent{i}" for i in range(1, 7)]
        scheme = lambda name: theme.get(alias.get(name, name))
        for n in names:
            if not re.match(r"(ppt/(slides|slideLayouts|slideMasters)|word|xl/(worksheets|charts|drawings)|xl)/[^/]+\.xml$", n):
                continue
            xml = z.read(n).decode("utf-8", "ignore")
            if n in ("word/styles.xml", "word/stylesWithEffects.xml"):  # Word embeds dozens of built-in table styles · count only the styles the content actually uses
                body = "".join(z.read(x).decode("utf-8", "ignore") for x in names
                               if re.match(r"word/(document|header\d*|footer\d*)\.xml$", x))
                used = set(re.findall(r"w:(?:pStyle|rStyle|tblStyle) w:val=\"([^\"]+)\"", body))
                xml = "".join(b for b in re.findall(r"<w:style\b.*?</w:style>", xml, re.S)
                              if re.search(r"w:styleId=\"([^\"]+)\"", b) and re.search(r"w:styleId=\"([^\"]+)\"", b).group(1) in used)
            for val in re.findall(r"srgbClr val=\"([0-9A-Fa-f]{6})\"", xml):  # PowerPoint and shapes in every file
                counts[val.upper()] += 1
            for val in re.findall(r"w:(?:color w:val|fill)=\"([0-9A-Fa-f]{6})\"", xml):  # Word text colour and cell fill
                counts[val.upper()] += 1
            for val in re.findall(r"\brgb=\"[0-9A-Fa-f]{2}([0-9A-Fa-f]{6})\"", xml):  # Excel stores ARGB
                counts[val.upper()] += 1
            for name in re.findall(r"(?:schemeClr val|w:themeColor|w:themeFill)=\"(\w+)\"", xml):
                if (name.startswith("accent") or name in ("dk2", "tx2")) and scheme(name):
                    counts[scheme(name)] += 1
            for i in re.findall(r"<(?:color|fgColor|bgColor) theme=\"(\d)\"", xml):
                if int(i) >= 4 and theme.get(xl_order[int(i)]):
                    counts[theme[xl_order[int(i)]]] += 1
            m = re.search(r"<p:bg>(.*?)</p:bg>", xml, re.S)  # the master's or each slide's background · stop at the closing tag
            if m:
                c = re.search(r"srgbClr val=\"([0-9A-Fa-f]{6})\"", m.group(1))
                s = re.search(r"schemeClr val=\"(\w+)\"", m.group(1))
                value = c.group(1).upper() if c else (scheme(s.group(1)) or ("FFFFFF" if s.group(1) in ("bg1", "lt1") else None)) if s else None
                if value:
                    bgs[value] += 1
        office = [v for k, v in theme.items() if k.startswith("accent") and v in OFFICE_DEFAULTS]
        if len(office) >= 4:
            for v in office:
                counts.pop(v, None)
            print(f"  {path.name}: the theme is the Office default, theme colours are not counted")


def from_text(path, counts, bgs):
    text = path.read_text(encoding="utf-8", errors="ignore")
    for val in re.findall(r"(?<!&)#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b", text):  # (?<!&) skips HTML entities such as &#160;
        counts[norm(val)] += 1
    for val in re.findall(r"--[\w-]*(?:primary|brand|accent)[\w-]*\s*:\s*#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b", text):
        counts[norm(val)] += BRAND_VAR_WEIGHT
    for val in re.findall(r"--(?:bg|background)\s*:\s*#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b", text):
        bgs[norm(val)] += BRAND_VAR_WEIGHT
    for val in re.findall(r"(?:body|:root|html)\s*\{[^}]*?background(?:-color)?\s*:\s*#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b", text):
        bgs[norm(val)] += 1


def from_image(path, counts, bgs):
    try:
        from PIL import Image
    except ImportError:
        raise SystemExit("reading images needs Pillow: pip install pillow")
    im = Image.open(path).convert("RGBA")
    white = Image.new("RGBA", im.size, "white")
    im = Image.alpha_composite(white, im).convert("RGB")  # a logo with a transparent background is read on white
    im.thumbnail((240, 240))
    for n, c in im.quantize(colors=16).convert("RGB").getcolors(240 * 240):
        bgs["{:02X}{:02X}{:02X}".format(*c)] += n  # the colour covering the most area in the image is the background
    # brand colours in an image usually cover little area (bars · buttons · numbers), so group the coloured pixels separately so the background does not swallow them
    # stricter threshold than for documents, because shadows and gradient backgrounds in images give many dull colours
    pixels = im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata()
    vivid = [c for c in pixels if (lambda _h, l, s: s >= .5 and .3 <= l <= .8)(*colorsys.rgb_to_hls(*(v / 255 for v in c)))]
    if vivid:
        strip = Image.new("RGB", (len(vivid), 1))
        strip.putdata(vivid)
        for n, c in strip.quantize(colors=8).convert("RGB").getcolors(len(vivid)):
            counts["{:02X}{:02X}{:02X}".format(*c)] += n


def from_pdf(path, counts, bgs):
    exe = shutil.which("pdftoppm")
    if not exe:
        raise SystemExit("reading .pdf needs pdftoppm (Poppler) · or capture the page as .png and pass the image instead")
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([exe, "-png", "-r", "40", "-l", "3", str(path), str(Path(tmp) / "p")], check=True)
        for png in Path(tmp).glob("*.png"):
            from_image(png, counts, bgs)


def collect(paths):
    counts, bgs = Counter(), Counter()
    for p in paths:
        files = [f for f in p.rglob("*") if f.is_file()] if p.is_dir() else [p]
        for f in files:
            ext = f.suffix.lower()
            if ext in OOXML_EXT: from_ooxml(f, counts, bgs)
            elif ext in TEXT_EXT: from_text(f, counts, bgs)
            elif ext in IMAGE_EXT: from_image(f, counts, bgs)
            elif ext == ".pdf": from_pdf(f, counts, bgs)
    return counts, bgs


def hue_gap(a, b):
    x, y = hls(a)[0] * 360, hls(b)[0] * 360
    return min(abs(x - y), 360 - abs(x - y))


def vividness(h):
    _, l, s = hls(h)
    return s * (1 - abs(l - .5) * 2)


def groups(counts):
    """Group colours of the same hue · the group's representative is the most saturated colour (shadows and gradients are duller than the real brand colour)"""
    out = []  # [total, members]
    for c, n in counts.most_common():
        if not is_colourful(c):
            continue
        g = next((g for g in out if hue_gap(g[1][0], c) <= SAME_HUE), None)
        if g:
            g[0] += n
            g[1].append(c)
        else:
            out.append([n, [c]])
    out.sort(key=lambda g: -g[0])
    return [(n, max(members, key=vividness)) for n, members in out]


def pick(counts, bgs):
    ranked = groups(counts)
    if not ranked:
        return None
    (main_n, main), rest = ranked[0], []
    for n, c in ranked[1:]:
        if n < max(3, main_n * MIN_SUPPORT_SHARE):  # a status colour appearing 1–2 times is not the work's secondary colour
            break
        if all(hue_gap(c, x) >= MIN_HUE_GAP for x in [main] + rest):
            rest.append(c)
        if len(rest) == 2:
            break
    bg = bgs.most_common(1)[0][0] if bgs else "FFFFFF"
    return {"main": main, "support": rest, "bg": bg, "dark": lum(bg) < .18}


def report(paths):
    counts, bgs = collect(paths)
    top = [f"#{c} {n}" for c, n in counts.most_common(12) if is_colourful(c)][:6]
    print("colours actually used (count):", " · ".join(top) or "no non-grey colour found")
    p = pick(counts, bgs)
    if not p:
        print("no colour of the work found → use the next option in presentation-design item 1 step 0")
        return 1
    theme = "dark" if p["dark"] else "bright"
    hi = fit(p["main"], "09090A" if p["dark"] else "FFFFFF")
    brand = ",".join([p["main"], hi] + p["support"][:1])
    print(f"main colour #{p['main']} · secondary {' '.join('#' + c for c in p['support']) or 'none (use the main colour only)'}"
          f" · source background #{p['bg']} ({'dark' if p['dark'] else 'light'})")
    print(f"html-slide-deck : --theme {theme} --brand {brand}")
    stage_bg = 'bg="09090A"' if p["dark"] else 'bg="FFFFFF", block=True'
    print(f"StageDeck       : StageDeck(accent=\"{p['main']}\", {stage_bg})")
    print(f"pptx-to-html    : --accent {p['main']}")
    return 0


def self_test():
    ok = []
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        deck = t / "src.pptx"
        with zipfile.ZipFile(deck, "w") as z:
            z.writestr("ppt/theme/theme1.xml", '<a:accent1><a:srgbClr val="0E8F86"/></a:accent1>'
                                               '<a:accent2><a:srgbClr val="F2A33A"/></a:accent2>')
            z.writestr("ppt/slides/slide1.xml", '<a:schemeClr val="accent1"/>' * 5 + '<a:srgbClr val="F2A33A"/>' * 3
                                                + '<a:srgbClr val="333333"/>' * 9 + '<a:srgbClr val="96660D"/>' * 2)
            z.writestr("ppt/slideMasters/slideMaster1.xml", '<p:bg><p:bgRef><a:schemeClr val="bg1"/></p:bgRef></p:bg>'
                                                            '<a:srgbClr val="1B2A4A"/>')
        p = pick(*collect([deck]))
        ok.append(("pptx: the main colour is the most-used accent1, not grey", p and p["main"] == "0E8F86"))
        ok.append(("pptx: a secondary colour far enough away is chosen · a colour appearing twice does not count", p and p["support"] == ["F2A33A"]))
        ok.append(("pptx: the master's bg1 is a light background, and a shape colour after </p:bg> is not picked", p and not p["dark"]))
        word = t / "report.docx"
        with zipfile.ZipFile(word, "w") as z:
            z.writestr("word/document.xml", '<w:color w:val="2A4C86"/>' * 6 + '<w:shd w:fill="2A4C86"/>' * 2
                                            + '<w:color w:val="auto"/><w:color w:val="333333"/><w:pStyle w:val="Heading1"/>')
            z.writestr("word/styles.xml", '<w:style w:styleId="Heading1"><w:color w:val="E4572E"/></w:style>' * 1
                                          + '<w:style w:styleId="GridTable4-Accent2"><w:shd w:fill="A63A34"/></w:style>' * 9)
        p = pick(*collect([word]))
        ok.append(("docx: reads Word text colour and cell fill", p and p["main"] == "2A4C86"))
        ok.append(("docx: an unused table style is not counted", "A63A34" not in collect([word])[0]))
        ok.append(("docx: a heading style actually used is counted", collect([word])[0]["E4572E"] == 1))
        book = t / "sheet.xlsx"
        with zipfile.ZipFile(book, "w") as z:
            z.writestr("xl/styles.xml", '<fgColor rgb="FF0E8F86"/>' * 4)
        p = pick(*collect([book]))
        ok.append(("xlsx: reads ARGB colours in styles.xml", p and p["main"] == "0E8F86"))
        page = t / "entity.html"
        page.write_text("<p>a&#160;b&#039;c</p>", "utf-8")
        ok.append(("html: an HTML entity is not counted as a colour", pick(*collect([page])) is None))
        office = t / "office.pptx"
        with zipfile.ZipFile(office, "w") as z:
            z.writestr("ppt/theme/theme1.xml", "".join(f'<a:accent{i}><a:srgbClr val="{v}"/></a:accent{i}>'
                                                       for i, v in enumerate(["4472C4", "ED7D31", "A5A5A5", "FFC000"], 1)))
            z.writestr("ppt/slides/slide1.xml", '<a:schemeClr val="accent1"/>' * 9 + '<a:srgbClr val="C8102E"/>')
        p = pick(*collect([office]))
        ok.append(("pptx: the default Office theme does not count, leaving the colour the author chose", p and p["main"] == "C8102E"))
        css = t / "site.css"
        css.write_text("body{background:#101014}:root{--brand-primary:#E4572E}.x{color:#3B82F6}.y{color:#3B82F6}", "utf-8")
        p = pick(*collect([css]))
        ok.append(("css: the --brand variable beats a frequent colour", p and p["main"] == "E4572E"))
        ok.append(("css: a dark body background is detected as dark", p and p["dark"]))
        try:
            from PIL import Image
            img = Image.new("RGB", (200, 100), (9, 9, 10))
            img.paste((110, 20, 26), (0, 0, 120, 40))   # a dull red gradient background covers a lot
            img.paste((225, 6, 19), (150, 60, 190, 90))  # the real brand colour, a small piece
            img.save(t / "shot.png")
            p = pick(*collect([t / "shot.png"]))
            ok.append(("image: dark background, and the red group representative is the vivid brand colour", p and p["dark"] and p["main"] == "E10613"))
        except ImportError:
            print("skip image: Pillow is missing")
        ok.append(("fit: a light colour on white is darkened until 4.5:1", contrast(fit("FFD166", "FFFFFF"), "FFFFFF") >= 4.5))
        ok.append(("pure grey gets no main colour", pick(Counter({"888888": 9, "FFFFFF": 9}), Counter()) is None))
    for name, good in ok:
        print("ok  " if good else "FAIL", name)
    print(f"self-test {sum(g for _, g in ok)}/{len(ok)}")
    return 0 if all(g for _, g in ok) else 1


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    sys.exit(report([Path(a) for a in sys.argv[1:]]))
