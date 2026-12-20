"""Find reference designs from the sites best at each type of work, then extract colours from the chosen work · no colours or images are kept on the machine

  python find_refs.py links web "ร้านกาแฟ specialty"         search-page links of every site of that type (see data/sites.csv)
  python find_refs.py icons "coffee" [-n 12]                 live search of Iconify: single icons whose licence allows commercial use
  python find_refs.py openverse "paper craft" [-n 10]         live search of Openverse: CC images allowed for commercial use
  python find_refs.py palette-from <URL or image file> [--out <folder>]   screenshot the page and extract the 6 main colours
  python find_refs.py board web "ร้านกาแฟ" [--ref <URL or image> ...] --out <file.html>
  python find_refs.py fallback "coffee warm" [-n 8]           backup library of 2,360 sets with 8 roles · use only when live search is unavailable
  python find_refs.py --self-test

Types: web · app · dashboard · slide · document · icon · logo · social · illustration · color · font · motion
Work from inspiration sites (Pinterest · Dribbble · Behance etc.) is a reference only · never put its images into the deliverable
"""
import argparse
import csv
import html
import ipaddress
import json
import socket
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

SITES = Path(__file__).resolve().parent.parent / "data" / "sites.csv"
UA = {"User-Agent": "sqt-marketplace design-references (claude code skill)"}
BLOCKED = ("you have been blocked", "access denied", "just a moment", "verify you are human", "attention required", "captcha")
LICENSE_OK = {"MIT", "Apache-2.0", "ISC", "CC0-1.0", "OFL-1.1", "CC-BY-4.0", "CC-BY-3.0", "Unlicense", "BSD-3-Clause"}
# Thai words common in briefs → the English words design sites search with (vocabulary, not design data)
TH = {
    "ร้านกาแฟ": "coffee shop", "กาแฟ": "coffee", "ร้านอาหาร": "restaurant", "อาหาร": "food", "ขนม": "bakery dessert",
    "คลินิก": "clinic", "ทันตกรรม": "dental", "โรงพยาบาล": "hospital", "สุขภาพ": "health", "ความงาม": "beauty",
    "สปา": "spa", "โรงแรม": "hotel", "ท่องเที่ยว": "travel", "อสังหา": "real estate", "คอนโด": "condo", "บ้าน": "home",
    "การเงิน": "finance", "ธนาคาร": "bank", "ลงทุน": "investment", "หุ้น": "stock trading", "ประกัน": "insurance",
    "การศึกษา": "education", "โรงเรียน": "school", "คอร์ส": "online course", "ร้านค้า": "shop", "ขายของ": "ecommerce",
    "แฟชั่น": "fashion", "เสื้อผ้า": "clothing", "ทอง": "gold jewelry", "เครื่องประดับ": "jewelry", "รถ": "car automotive",
    "โลจิสติกส์": "logistics", "ก่อสร้าง": "construction", "กฎหมาย": "law firm", "บัญชี": "accounting", "ราชการ": "government",
    "เทคโนโลยี": "technology", "ซอฟต์แวร์": "software saas", "แอป": "app", "เกม": "game", "เด็ก": "kids", "สัตว์เลี้ยง": "pet",
    "ฟิตเนส": "fitness gym", "กีฬา": "sport", "ดนตรี": "music", "งานแต่ง": "wedding", "ไทย": "thai", "ญี่ปุ่น": "japanese",
    "มินิมอล": "minimal", "หรู": "luxury", "วินเทจ": "vintage", "อบอุ่น": "warm", "สดใส": "vibrant", "ธรรมชาติ": "natural organic",
    "รายงาน": "report", "ใบเสนอราคา": "proposal", "นำเสนอ": "pitch deck", "แดชบอร์ด": "dashboard", "โปสเตอร์": "poster",
    "จองคิว": "booking appointment", "นัดหมาย": "appointment", "ขอทุน": "fundraising pitch", "ระดมทุน": "fundraising",
    "สตาร์ทอัพ": "startup", "สตาร์ทอัป": "startup", "ร้านตัดผม": "barber", "ร้านเสริมสวย": "beauty salon", "ส่งของ": "delivery",
    "ตลาด": "marketplace", "ชุมชน": "community", "องค์กร": "corporate", "โรงงาน": "manufacturing", "เกษตร": "agriculture",
    "พลังงาน": "energy", "ประชุม": "conference event", "สัมมนา": "seminar event", "เว็บบินาร์": "webinar", "แบนเนอร์": "banner", "งานวิ่ง": "running event", "คอนเสิร์ต": "concert",
    "เมนู": "menu", "ป้ายร้าน": "signage", "นามบัตร": "business card", "หน้าปก": "cover", "โบรชัวร์": "brochure", "แคตตาล็อก": "catalog",
}


def keywords(query):
    """Turn Thai words into English (including Thai words written together) · English words stay."""
    out = []
    for w in query.split():
        if w in TH:
            out.append(TH[w])
            continue
        rest, hit = w, False
        for th in sorted(TH, key=len, reverse=True):
            if th in rest:
                out.append(TH[th])
                rest = rest.replace(th, " ")
                hit = True
        if not hit or rest.strip():
            out.append(rest.strip() if hit else w)
    return " ".join(dict.fromkeys(x for x in out if x))


def sites(kind=None):
    with SITES.open(encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    return [r for r in rows if not kind or r["type"] == kind]


def search_link(row, q):
    """For a site flagged search=no (its search link does not filter or blocks bots), give the home page link instead and build no search link."""
    if row["search"] == "no":
        parts = urllib.parse.urlparse(row["search_url"])
        return f"{parts.scheme}://{parts.netloc}/"
    return row["search_url"].replace("{q}", q)


def links(kind, query):
    q = urllib.parse.quote(keywords(query))
    return [{"site": r["site"], "good_for": r["good_for"], "use": r["use"], "url": search_link(r, q)}
            for r in sites(kind)]


def get_json(url):
    req = urllib.request.Request(url, headers=UA)
    for i in range(2):
        try:
            with urllib.request.urlopen(req, timeout=45) as r:
                return json.load(r)
        except OSError:
            if i:
                raise


def icons(query, n=12):
    """Search one word at a time (the Iconify API finds results when sent one word) · at most 2 per set so several styles show."""
    out, per_set = [], {}
    for word in keywords(query).split() or [query]:
        res = get_json("https://api.iconify.design/search?" + urllib.parse.urlencode({"query": word, "limit": 64}))
        lic = {p: (c.get("license") or {}).get("spdx", "") for p, c in (res.get("collections") or {}).items()}
        for full in res.get("icons", []):
            p, name = full.split(":", 1)
            if lic.get(p) in LICENSE_OK and per_set.get(p, 0) < 2 and len(out) < n:
                per_set[p] = per_set.get(p, 0) + 1
                out.append({"icon": full, "license": lic[p], "svg": f"https://api.iconify.design/{p}/{name}.svg"})
    return out


def openverse(query, n=10):
    q = urllib.parse.urlencode({"q": keywords(query), "license_type": "commercial", "page_size": n})
    res = get_json(f"https://api.openverse.org/v1/images/?{q}")
    return [{"title": r.get("title"), "creator": r.get("creator"),
             "license": f"{r.get('license')} {r.get('license_version') or ''}".strip(), "page": r.get("foreign_landing_url")}
            for r in res.get("results", [])]


def public_url(url):
    """Accept only http(s) pointing at a public host, so LAN machines are never screenshotted."""
    u = urllib.parse.urlparse(url)
    if u.scheme not in ("http", "https") or not u.hostname:
        return False
    try:
        return all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(u.hostname, None))
    except (socket.gaierror, ValueError):
        return False


def capture(url, out_png):
    """Screenshot a web page · every request, including redirects and sub-files, must go to a public host or it is dropped (reduces the Server-Side Request Forgery (SSRF) and DNS rebinding gap)."""
    from playwright.sync_api import sync_playwright
    def guard(route):
        # check every request and do not cache the result per host name · if cached, a host that later changes its DNS to point inside (DNS rebinding) slips through · still not fully closed because Chromium resolves again itself
        if route.request.url.startswith("data:"):
            return route.continue_()
        return route.continue_() if public_url(route.request.url) else route.abort()

    with sync_playwright() as pw:
        b = pw.chromium.launch()
        t = b.new_page(viewport={"width": 1440, "height": 900})
        t.route("**/*", guard)
        try:
            t.goto(url, timeout=45000, wait_until="load")
        except Exception as e:  # site down, timed out, or redirected to an internal address and cut off
            b.close()
            raise ValueError(f"Cannot open {url} ({str(e).splitlines()[0][:120]}) · if the site leads to an address inside the machine it is cut off on purpose")
        if not public_url(t.url):
            b.close()
            raise ValueError(f"{url} leads to an address that is not a public site ({t.url}) so it is not screenshotted")
        try:  # sites drawn by JavaScript (Dribbble · Are.na) give a blank image if we wait only for load · tested 2026-11-06
            t.wait_for_load_state("networkidle", timeout=8000)
        except Exception:  # a site that never stops sending data · wait at most 8 seconds
            pass
        t.wait_for_timeout(1500)
        text = (t.inner_text("body") or "")[:3000].lower()
        t.screenshot(path=str(out_png), full_page=True)
        b.close()
    if any(s in text for s in BLOCKED):
        raise ValueError(f"{url} blocks bots and returned a block page instead of the real site · ask the user to screenshot the page themselves and pass the image file to palette-from")


def lum(hex_):
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(a, b):
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


# same order as --palette of design-direction-lookup (8 colours without names)
ROLES = ["bg", "surface", "text", "text_muted", "primary", "secondary", "accent", "border"]
ROLE_TH = {"bg": "พื้น", "surface": "พื้นรอง", "border": "เส้นขอบ", "text": "ตัวหนังสือ", "text_muted": "ตัวหนังสือรอง",
           "primary": "สีหลัก", "secondary": "สีรอง", "accent": "สีเน้น"}


def rgb(h):
    return [int(h[i:i + 2], 16) for i in (1, 3, 5)]


def mix(a, b, t):
    """Mix colour a with b at ratio t (0 = pure a)."""
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(rgb(a), rgb(b)))


def sat(h):
    c = rgb(h)
    return max(c) - min(c)


def hue(h):
    r, g, b = (x / 255 for x in rgb(h))
    mx, mn = max(r, g, b), min(r, g, b)
    if mx == mn:
        return 0
    d = mx - mn
    return 60 * (((g - b) / d) % 6 if mx == r else (b - r) / d + 2 if mx == g else (r - g) / d + 4)


MIN_BRAND_AREA = 0.005  # the primary colour must come from a colour family covering ≥ 0.5% of the image
MIN_SHADE_AREA = 0.0005  # a shade in a family smaller than this is a text edge, not a work colour


def hue_gap(a, b):
    return min(abs(hue(a) - hue(b)), 360 - abs(hue(a) - hue(b)))


def brand_color(items):
    """Primary colour of the work = the most saturated shade in a colour family (shades within 25 degrees) whose total area is ≥ 0.5%.
    Not the colour with the largest area, because most web pages are mostly grey or white · items = [(hex, share)] before small colours are dropped."""
    families = []  # [seed colour, total area, [members]]
    for h, a in sorted((x for x in items if sat(x[0]) > 40), key=lambda x: x[1], reverse=True):
        fam = next((f for f in families if hue_gap(f[0], h) <= 25), None)
        if fam:
            fam[1] += a
            fam[2].append((h, a))
        else:
            families.append([h, a, [(h, a)]])
    shades = [m for f in families if f[1] >= MIN_BRAND_AREA for m in f[2] if m[1] >= MIN_SHADE_AREA]
    return max(shades, key=lambda m: sat(m[0]))[0] if shades else None


def roles(cols, brand=None):
    """Arrange the extracted colours (sorted by area) into 8 roles · a role with no matching colour is made by mixing the colours we have.
    bg = the colour covering the most area · text = highest contrast with bg · primary, secondary, accent = the 3 most saturated colours with different hues."""
    hexes = [h for h, _ in cols]
    bg = hexes[0]
    text = max(hexes, key=lambda h: contrast(h, bg))
    if contrast(text, bg) < 7:  # no dark or light colour is enough · use black or white tinted with the background
        text = mix(bg, max(("#111111", "#fafafa"), key=lambda e: contrast(e, bg)), 0.92)
    vivid = sorted((h for h in hexes if h not in (bg, text) and sat(h) > 40), key=sat, reverse=True)
    if brand:
        vivid = [brand] + [h for h in vivid if hue_gap(h, brand) > 25]
    picks = []
    for h in vivid:
        if all(min(abs(hue(h) - hue(p)), 360 - abs(hue(h) - hue(p))) > 25 for p in picks):
            picks.append(h)
    # the primary colour is used for buttons and needs at least 3:1 contrast with bg (WCAG 1.4.11) · if none reaches it, darken the most vivid colour toward the text colour until it does
    strong = [h for h in picks if contrast(h, bg) >= 3]
    if strong:
        primary = strong[0]
        picks = [primary] + [h for h in picks if h != primary]
    elif picks:
        primary = next((mix(picks[0], text, t / 10) for t in range(11) if contrast(mix(picks[0], text, t / 10), bg) >= 3), text)
        picks = [primary] + picks
    else:
        primary = mix(text, bg, 0.25)
    secondary = picks[1] if len(picks) > 1 else mix(primary, bg, 0.45)
    accent = picks[2] if len(picks) > 2 else (vivid[1] if len(vivid) > 1 and vivid[1] != secondary else mix(primary, text, 0.35))
    surface = mix(bg, text, 0.05)
    # muted text must be readable at 4.5:1 on both bg and surface · start from the faintest that still passes
    muted = next((mix(text, bg, t / 100) for t in range(40, -1, -2)
                  if min(contrast(mix(text, bg, t / 100), bg), contrast(mix(text, bg, t / 100), surface)) >= 4.5), text)
    out = {"bg": bg, "surface": surface, "text": text, "text_muted": muted,
           "primary": primary, "secondary": secondary, "accent": accent, "border": mix(bg, text, 0.18)}
    return {k: out[k] for k in ROLES}


def on_primary(primary, bg):
    """Text on a primary-colour button needs 4.5:1 · use the bg colour if it passes, otherwise white or black, whichever has higher contrast."""
    if contrast(bg, primary) >= 4.5:
        return bg
    return max(("#ffffff", "#000000"), key=lambda c: contrast(c, primary))


def palette_from_image(path, k=8):
    """Split colours into 32 fine groups first, then merge close groups (a small vivid colour is not swallowed by the background).
    Keep k truly different colours sorted by area, then arrange them into 8 roles with contrast values."""
    from PIL import Image
    img = Image.open(path)
    if img.mode in ("RGBA", "LA", "P"):  # a transparent image goes on white first, or we would get colours hidden under the transparent part
        rgba = img.convert("RGBA")
        img = Image.alpha_composite(Image.new("RGBA", rgba.size, "#ffffff"), rgba)
    img = img.convert("RGB")
    img.thumbnail((400, 400))
    q = img.quantize(colors=32, method=Image.Quantize.MAXCOVERAGE)
    pal, counts = q.getpalette(), sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)
    merged = []  # [hex, share]
    for c, i in counts:
        h = "#%02x%02x%02x" % tuple(pal[i * 3:i * 3 + 3])
        near = next((m for m in merged if sum((x - y) ** 2 for x, y in zip(rgb(m[0]), rgb(h))) < 28 ** 2), None)
        if near:
            near[1] += c / total
        else:
            merged.append([h, c / total])
    merged.sort(key=lambda m: m[1], reverse=True)
    cols = [(h, a) for h, a in merged if a >= 0.003][:k]
    brand = brand_color([("#%02x%02x%02x" % tuple(pal[i * 3:i * 3 + 3]), c / total) for c, i in counts])
    r = roles(cols, brand)
    on = on_primary(r["primary"], r["bg"])
    if len(cols) < 2:
        warning = "The image has a single colour; all other colours are made by mixing, not extracted from the real work · use an image of work with several colours"
    elif not brand and sum(a for h, a in cols if sat(h) <= 30) >= 0.97:
        # a bot-blocked page is caught in capture() from the page text, not from the image colours · this case is a really grey image
        warning = ("The image is almost all grey or white, with no saturated colour covering ≥ 0.5% · the work may really be black and white, "
                   "or a cookie banner covers it, or the page has not finished loading · open the image and look before using it")
    else:
        warning = ""
    return {"colors": cols, "roles": r, "on_primary": on, "on_primary_contrast": round(contrast(on, r["primary"]), 1), "warning": warning, "text_contrast": round(contrast(r["text"], r["bg"]), 1),
            "muted_contrast": round(contrast(r["text_muted"], r["bg"]), 1),
            "primary_contrast": round(contrast(r["primary"], r["bg"]), 1)}


def palette_from(src, out_dir=None):
    path = Path(src)
    if not path.is_file():
        if not public_url(src):
            raise ValueError("Must be an image file or an http(s) URL of a public site")
        out = Path(out_dir or tempfile.mkdtemp())
        out.mkdir(parents=True, exist_ok=True)
        path = out / (urllib.parse.urlparse(src).hostname.replace(".", "-") + ".png")
        capture(src, path)
    return {"source": src, "shot": str(path), **palette_from_image(path)}


def fallback(query, n=8):
    """Backup library with 8 roles · use only when live search is unavailable."""
    words = keywords(query).lower().split()
    with (SITES.parent / "palettes-fallback.csv").open(encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    tokens = lambda s: set(s.lower().replace("·", " ").split())  # count whole words, not words hidden inside other words
    scored = sorted(((len(set(words) & tokens(r["keywords"])), r) for r in rows), key=lambda x: x[0], reverse=True)
    return [r for s, r in scored[:n] if s]


def shot_src(shot, out):
    """A screenshot under the board page folder uses a short path · a local image elsewhere uses file: instead."""
    shot, base = Path(shot).resolve(), Path(out).resolve().parent
    return shot.relative_to(base).as_posix() if shot.is_relative_to(base) else shot.as_uri()


def board(kind, query, refs, out):
    pals, errs = [], []
    for r in refs:
        try:
            pals.append(palette_from(r, Path(out).parent / "ref-shots"))
        except Exception as e:  # site blocks bots or fails to load · report it and carry on
            errs.append(f"{r}: {e}")
    sw = "".join(f'<div class="p"><a href="{html.escape(p["source"])}"><b>{i}.</b> {html.escape(p["source"][:60])}</a>'
                 f'<img src="{html.escape(shot_src(p["shot"], out))}" alt="">'
                 + "".join(f'<span><i style="background:{c}"></i>{ROLE_TH[k]}<br>{c}</span>' for k, c in p["roles"].items())
                 + f'<small>ตัวหนังสือ {p["text_contrast"]}:1 · ตัวหนังสือรอง {p["muted_contrast"]}:1 · สีหลัก {p["primary_contrast"]}:1 (เทียบพื้น)</small></div>'
                 for i, p in enumerate(pals, 1))
    ln = "".join(f'<li><a href="{html.escape(l["url"])}" target="_blank">{html.escape(l["site"])}</a> · {html.escape(l["good_for"])} · <em>{html.escape(l["use"])}</em></li>'
                 for l in links(kind, query))
    er = "".join(f"<li>{html.escape(e)}</li>" for e in errs)
    page = f"""<!doctype html><meta charset="utf-8"><title>ต้นแบบ · {html.escape(query)}</title><style>
body{{font:14px system-ui,sans-serif;margin:24px;max-width:1000px;background:#f6f5f2;color:#1b1a22}}
div.p{{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 22px}}div.p a,div.p small,div.p img{{flex-basis:100%}}div.p img{{max-height:440px;object-fit:cover;object-position:top;border-radius:8px;box-shadow:0 1px 4px #0002}}div.p small{{opacity:.7}}
div.p span{{width:96px;font-size:11px;opacity:.85}}div.p i{{display:block;height:44px;border-radius:6px;box-shadow:inset 0 0 0 1px #0001}}</style>
<h1>ต้นแบบ {html.escape(kind)}: {html.escape(query)}</h1><p>คำค้น: {html.escape(keywords(query))} · ไม่มีอะไรบันทึกถาวร หน้าเว็บเปิดจากต้นทาง</p>
<h2>สีที่ถอดจากงานที่เลือก ({len(pals)})</h2>{sw or '<p>ยังไม่ได้ใส่ --ref ให้เปิดลิงก์ด้านล่าง เลือกงาน แล้วรันใหม่พร้อม --ref</p>'}{f'<ul>{er}</ul>' if er else ''}
<h2>ค้นในเว็บที่เก่งงานประเภทนี้</h2><ul>{ln}</ul>"""
    Path(out).write_text(page, encoding="utf-8")
    return len(pals), len(errs)


def self_test():
    ok = [("Thai words written together turn into English", keywords("ร้านกาแฟมินิมอล") == "coffee shop minimal"),
          ("English words stay", keywords("specialty ร้านกาแฟ") == "specialty coffee shop"),
          ("every type has at least 2 sites", all(len(sites(k)) >= 2 for k in
                                            "web app dashboard slide document icon logo social illustration color font motion".split())),
          ("links contain the search words", all("coffee" in l["url"] or "{q}" not in r["search_url"]
                                   for l, r in zip(links("web", "กาแฟ"), sites("web")) if r["search"] == "yes")),
          ("a site flagged search=no has no search link", all("?" not in l["url"] and "{q}" not in l["url"]
                                               for l, r in zip(links("web", "กาแฟ"), sites("web")) if r["search"] == "no")),
          ("some site is flagged search=no", any(r["search"] == "no" for r in sites())),
          ("internal URLs are refused", not public_url("http://127.0.0.1/") and not public_url("file:///c:/x.png"))]
    with tempfile.TemporaryDirectory() as d:
        from PIL import Image
        img = Image.new("RGB", (100, 100), "#f5efe6")
        for x in range(20):
            for y in range(100):
                img.putpixel((x, y), (30, 20, 15))
        for x in range(20, 30):
            for y in range(100):
                img.putpixel((x, y), (200, 70, 30))
        img.save(Path(d) / "t.png")
        p = palette_from_image(Path(d) / "t.png")
        r = p["roles"]
        ok.append(("extracted colours give all 8 roles", list(r) == ROLES and all(len(c) == 7 for c in r.values())))
        # a 98% grey page has only 0.6% dark blue across several shades · the primary must be the blue, not the bluish grey with more area
        web = Image.new("RGB", (200, 200), "#eceff2")
        for x in range(200):
            for y in range(2):
                web.putpixel((x, y), (19, 72, 222))
        web.save(Path(d) / "w.png")
        w = palette_from_image(Path(d) / "w.png")
        ok.append(("grey page: the primary is the small saturated blue", w["roles"]["primary"] == "#1348de" and not w["warning"]))
        ok.append(("on_primary passes 4.5:1", all(contrast(on_primary(c, "#ffffff"), c) >= 4.5
                                                  for c in ("#7484ad", "#808080", "#1348de", "#ffcc00"))))
        ok.append(("light bg, dark text, primary is the orange that was added", r["bg"].startswith("#f") and p["text_contrast"] > 10 and sat(r["primary"]) > 100))
    for name, passed in ok:
        print(f"  {'ผ่าน' if passed else 'ไม่ผ่าน'} {name}")
    n = sum(p for _, p in ok)
    print(f"\nself-test {n}/{len(ok)} ผ่าน")
    return n == len(ok)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("cmd", nargs="?", choices=["links", "icons", "openverse", "palette-from", "board", "fallback"])
    ap.add_argument("args", nargs="*")
    ap.add_argument("-n", type=int, default=10)
    ap.add_argument("--ref", action="append", default=[])
    ap.add_argument("--out")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(0 if self_test() else 1)
    kinds = sorted({r["type"] for r in sites()})
    need = {"links": 2, "board": 2, "icons": 1, "openverse": 1, "palette-from": 1, "fallback": 1}
    if not a.cmd or len(a.args) < need[a.cmd]:
        ap.error("see the usage above · types: " + " · ".join(kinds))
    if a.cmd in ("links", "board") and a.args[0] not in kinds:
        ap.error("type must be one of: " + " · ".join(kinds))
    try:
        if a.cmd == "links":
            for l in links(a.args[0], " ".join(a.args[1:])):
                print(f'{l["site"]:22} {l["url"]}\n{"":22} {l["good_for"]} · {l["use"]}')
        elif a.cmd == "icons":
            for i in icons(" ".join(a.args), a.n):
                print(f'{i["icon"]:40} {i["license"]:12} {i["svg"]}')
        elif a.cmd == "openverse":
            for r in openverse(" ".join(a.args), a.n):
                print(" · ".join(str(v) for v in r.values()))
        elif a.cmd == "palette-from":
            p = palette_from(a.args[0], a.out)
            if p["warning"]:
                print("Warning: " + p["warning"])
            print("Extracted colours (share of area): " + " · ".join(f"{c} {x:.0%}" for c, x in p["colors"]))
            for k, c in p["roles"].items():
                print(f"  {k:11} {c}  {ROLE_TH[k]}")
            print(f'Text on the primary colour (on_primary) {p["on_primary"]} · {p["on_primary_contrast"]}:1 (must be ≥ 4.5)')
            print(f'contrast against bg: text {p["text_contrast"]}:1 · muted text {p["muted_contrast"]}:1 · primary {p["primary_contrast"]}:1 · image {p["shot"]}')
            print("Pass to design_draft.py: --palette \"<name>:" + ",".join(f"{k}={c}" for k, c in p["roles"].items()) + '"')
        elif a.cmd == "fallback":
            print("Backup library (use when live search is unavailable · trends may be out of date) · wada = MIT · sd = CC BY 4.0 huggingface-projects/color-palettes-sd")
            for r in fallback(" ".join(a.args), a.n):
                print(f'{r["id"]:10} ' + " ".join(r[k] for k in ROLES) + f'  {r["keywords"][:40]}')
        else:
            n, e = board(a.args[0], " ".join(a.args[1:]), a.ref, a.out or "references-board.html")
            print(f"Wrote {a.out or 'references-board.html'} · colours extracted from {n} works · failed {e} · open it in a browser")
    except ValueError as e:
        sys.exit(str(e))
    except OSError as e:
        sys.exit(f"Cannot search or open the web ({e}) · use the links command and open them yourself")


if __name__ == "__main__":
    main()
