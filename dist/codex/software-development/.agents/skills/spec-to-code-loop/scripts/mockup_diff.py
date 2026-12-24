"""Capture a mockup screen and the real app screen at the same size and verify 3-layer UI parity:
1) DOM computed-style & bounding-box diff (font, colour, radius, padding, position/size, clipped text)
2) Deterministic per-zone & full-screen pixel diff (waits for document.fonts.ready, freezes animations)
3) Three-panel image (mockup | app | red diff) + Markdown report (<out_stem>.report.md) for a fresh visual reviewer.

Usage (one screen per call):
  python mockup_diff.py --mockup mockup/App-mockup.html#screen=home --mockup-selector .frame \
      --app http://localhost:3000/#view=home --width 1360 --height 826 \
      --mask ".clock;video;iframe" --out _to_delete/check/home.png [--limit 12.5] [--zone-limit 20] [--dom-limit 0]
  python mockup_diff.py --self-test
A program that is not a web page (Windows, Flutter, terminal): pass a screenshot, --app shot.png (pixel layers only, no DOM layer).

Exit code: 0 within all given limits (OK), or no limits given (MEASURED) · 1 WORSE than --limit / --zone-limit / --dom-limit · 2 could not run.
Needs: pip install playwright pillow  (and `playwright install chromium`, or Chrome via --channel chrome).
"""
import argparse
from dataclasses import dataclass
import io
import pathlib
import re
import sys

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp"}
UI_CRAFT_SCALE = {0, 4, 8, 12, 16, 24, 32, 48, 64}
PX_RE = re.compile(r"^\s*(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)px\b")

PCT_RE = re.compile(r"^\s*(\d+(?:\.\d+)?)%")

FREEZE_MOTION_CSS = (
    "*, *::before, *::after {"
    " animation-duration: 0s !important; animation-delay: 0s !important;"
    " transition-duration: 0s !important; transition-delay: 0s !important;"
    " scroll-behavior: auto !important; caret-color: transparent !important; }"
)

RECTS_JS = (
    "(sels) => sels.flatMap(s => [...document.querySelectorAll(s)]).map(e => e.getBoundingClientRect())"
    ".filter(r => r.width && r.height).map(r => [r.x, r.y, r.right, r.bottom])"
)

DOM_EXTRACT_JS = """(arg) => {
  const { rootSel, clip, zoneSels, maskSels } = arg;
  const root = (rootSel && document.querySelector(rootSel)) || document.body;
  if (!root) return { nodes: [], zones: [] };
  const canvas = document.createElement('canvas');
  canvas.width = 1; canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const toRgba = (cssColor) => {
    if (!cssColor || cssColor === 'transparent' || !ctx) return 'rgba(0, 0, 0, 0)';
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillStyle = cssColor;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${(d[3] / 255).toFixed(3)})`;
  };

  const query = 'header,nav,aside,main,footer,h1,h2,h3,th,label,button,[role="button"],input,select,textarea,table,[data-ui-id],[data-testid]';
  const STRUCTURAL = new Set(['header', 'nav', 'aside', 'main', 'footer', 'table']);
  const CLIP_CHECK = new Set(['button', 'h1', 'h2', 'h3', 'th', 'label', 'input']);
  const seenKeyCount = {};
  const nodes = [];

  for (const el of root.querySelectorAll(query)) {
    if (nodes.length >= 80) break;
    if (maskSels.some((sel) => el.closest(sel))) continue;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    const rx = r.x - clip.x, ry = r.y - clip.y;
    if (rx + r.width <= 0 || ry + r.height <= 0 || rx >= clip.width || ry >= clip.height) continue;

    const tag = el.tagName.toLowerCase();
    const role = el.getAttribute('role') === 'button' ? 'button' : tag;
    const explicitId = el.getAttribute('data-ui-id') || el.getAttribute('data-testid');
    const safeVal = (tag === 'input' && (el.type || '').toLowerCase() === 'password') ? '' : (el.value || '');
    const rawLabel = (el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.innerText || safeVal)
      .replace(/\\s+/g, ' ').trim().slice(0, 36);

    let baseKey = '';
    if (explicitId) baseKey = `id:${explicitId}`;
    else if (STRUCTURAL.has(role)) baseKey = `landmark:${role}`;
    else if (rawLabel) baseKey = `${role}:${rawLabel}`;
    else continue;

    const seq = seenKeyCount[baseKey] || 0;
    seenKeyCount[baseKey] = seq + 1;
    const key = seq === 0 ? baseKey : `${baseKey}#${seq}`;

    const clipped = CLIP_CHECK.has(role) && el.clientWidth > 0 && (el.scrollWidth > el.clientWidth + 3) &&
      (cs.overflowX !== 'visible' || cs.whiteSpace === 'nowrap');

    nodes.push({
      key,
      role,
      box: [Math.round(rx), Math.round(ry), Math.round(r.width), Math.round(r.height)],
      styles: {
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        fontFamily: (cs.fontFamily || '').split(',')[0].replace(/["']/g, '').trim(),
        color: toRgba(cs.color),
        backgroundColor: toRgba(cs.backgroundColor),
        borderRadius: cs.borderRadius,
        padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft],
        gap: cs.gap,
      },
      clipped,
    });
  }

  const zones = [];
  const zList = zoneSels.length ? zoneSels : ['header', 'nav', 'aside', 'main', 'footer', '[data-zone]'];
  const usedNames = {};
  for (const sel of zList) {
    for (const el of root.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      const x1 = Math.max(0, Math.round(r.x - clip.x));
      const y1 = Math.max(0, Math.round(r.y - clip.y));
      const x2 = Math.min(clip.width, Math.round(r.right - clip.x));
      const y2 = Math.min(clip.height, Math.round(r.bottom - clip.y));
      if (x2 - x1 < 20 || y2 - y1 < 20) continue;
      const base = el.getAttribute('data-zone') || el.tagName.toLowerCase();
      const idx = usedNames[base] || 0;
      usedNames[base] = idx + 1;
      zones.push({ name: idx ? `${base}-${idx + 1}` : base, rect: [x1, y1, x2, y2] });
    }
  }
  return { nodes, zones };
}"""


@dataclass(frozen=True)
class ShootConfig:
    width: int
    height: int
    masks: list
    zone_sels: list
    wait_ms: int = 1000
    freeze_motion: bool = True


@dataclass(frozen=True)
class TargetSpec:
    target: str
    selector: str = ""
    init_js: str = ""


def parse_px(value):
    if value is None:
        return 0.0
    m = PX_RE.match(str(value))
    return float(m.group(1)) if m else 0.0


def effective_radius(raw_radius, box_w, box_h):
    half_short = max(0.0, min(box_w, box_h) / 2.0)
    pct = PCT_RE.match(str(raw_radius or ""))
    px_val = 2 * half_short * float(pct.group(1)) / 100 if pct else max(0.0, parse_px(raw_radius))
    return min(px_val, half_short) if half_short > 0 else px_val


def parse_weight(value):
    text = str(value or "400").strip().lower()
    if text == "normal":
        return 400
    if text == "bold":
        return 700
    m = re.match(r"^\d+", text)
    return int(m.group(0)) if m else 400


def parse_rgba(value):
    nums = [float(x) for x in re.findall(r"\d+(?:\.\d+)?", str(value or ""))]
    if len(nums) >= 4:
        return nums[0], nums[1], nums[2], nums[3]
    if len(nums) == 3:
        return nums[0], nums[1], nums[2], 1.0
    return 0.0, 0.0, 0.0, 0.0


def color_differs(c1, c2, ignore_transparent_pair=False):
    r1, g1, b1, a1 = parse_rgba(c1)
    r2, g2, b2, a2 = parse_rgba(c2)
    if ignore_transparent_pair and a1 < 0.1 and a2 < 0.1:
        return False
    if abs(a1 - a2) > 0.25:
        return True
    return max(abs(r1 - r2), abs(g1 - g2), abs(b1 - b2)) > 28


def compare_box_and_radius(key, m_node, a_node):
    issues = []
    ms, as_ = m_node["styles"], a_node["styles"]
    mx, my, mw, mh = m_node["box"]
    ax, ay, aw, ah = a_node["box"]
    m_rad = effective_radius(ms.get("borderRadius"), mw, mh)
    a_rad = effective_radius(as_.get("borderRadius"), aw, ah)
    if abs(m_rad - a_rad) > 3.0:
        issues.append((key, "border-radius", ms.get("borderRadius"), as_.get("borderRadius")))

    pos_shift = abs(mx - ax) > 28 or abs(my - ay) > 28
    size_shift = abs(mw - aw) > max(16, 0.2 * mw) or abs(mh - ah) > max(12, 0.25 * mh)
    if pos_shift or size_shift:
        issues.append((key, "bounding-box", f"({mx},{my} {mw}x{mh})", f"({ax},{ay} {aw}x{ah})"))
    return issues


def compare_padding_values(key, ms, as_):
    mpad = [parse_px(x) for x in ms.get("padding", [])]
    apad = [parse_px(x) for x in as_.get("padding", [])]
    if len(mpad) == 4 and len(apad) == 4 and max(abs(x - y) for x, y in zip(mpad, apad)) > 4.0:
        return [(key, "padding", " ".join(ms["padding"]), " ".join(as_["padding"]))]
    return []


def compare_single_node_pair(key, m_node, a_node):
    issues = []
    ms, as_ = m_node["styles"], a_node["styles"]
    if abs(parse_px(ms.get("fontSize")) - parse_px(as_.get("fontSize"))) > 1.5:
        issues.append((key, "font-size", ms.get("fontSize"), as_.get("fontSize")))
    if abs(parse_weight(ms.get("fontWeight")) - parse_weight(as_.get("fontWeight"))) >= 200:
        issues.append((key, "font-weight", str(ms.get("fontWeight")), str(as_.get("fontWeight"))))
    if color_differs(ms.get("color"), as_.get("color")):
        issues.append((key, "color", ms.get("color"), as_.get("color")))
    if color_differs(ms.get("backgroundColor"), as_.get("backgroundColor"), ignore_transparent_pair=True):
        issues.append((key, "background-color", ms.get("backgroundColor"), as_.get("backgroundColor")))

    issues.extend(compare_padding_values(key, ms, as_))
    issues.extend(compare_box_and_radius(key, m_node, a_node))
    return issues


def check_standalone_app_dom(app_nodes):
    issues = []
    sizes = {round(parse_px(n["styles"].get("fontSize")), 1) for n in app_nodes if parse_px(n["styles"].get("fontSize")) > 0}
    if len(sizes) > 5:
        issues.append(("screen", "font-size-scale", "<= 5 sizes (ui-craft)", f"{len(sizes)} sizes"))
    off_scale = set()
    for node in app_nodes:
        for raw in node["styles"].get("padding", []):
            val = round(parse_px(raw))
            if val > 2 and all(abs(val - s) > 1 for s in UI_CRAFT_SCALE):
                off_scale.add(f"{val}px")
    if off_scale:
        issues.append(("screen", "spacing-scale", "4/8/12/16/24/32/48/64", ", ".join(sorted(off_scale)[:6])))
    return issues


def compare_dom_landmarks(mock_nodes, app_nodes):
    issues = [
        (n["key"], "text-overflow", "readable", "clipped (scrollWidth > clientWidth)")
        for n in app_nodes if n.get("clipped")
    ]
    if not mock_nodes:
        issues.extend(check_standalone_app_dom(app_nodes))
        return issues

    app_by_key = {n["key"]: n for n in app_nodes}
    for m_node in mock_nodes:
        key = m_node["key"]
        a_node = app_by_key.get(key)
        if not a_node:
            issues.append((key, "presence", "present in mockup", "missing in app"))
        else:
            issues.extend(compare_single_node_pair(key, m_node, a_node))
    return issues


def fallback_band_zones(w, h):
    b1, b2 = h // 3, (2 * h) // 3
    return [
        {"name": "top-band", "rect": [0, 0, w, b1]},
        {"name": "middle-band", "rect": [0, b1, w, b2]},
        {"name": "bottom-band", "rect": [0, b2, w, h]},
    ]


def compute_zone_diffs(hit_mask, zones, size):
    w, h = size
    active_zones = zones if zones else fallback_band_zones(w, h)
    results = []
    for z in active_zones:
        x1, y1, x2, y2 = z["rect"]
        x1, y1 = max(0, x1), max(0, y1)
        x2, y2 = min(w, x2), min(h, y2)
        if x2 <= x1 or y2 <= y1:
            continue
        sub = hit_mask.crop((x1, y1, x2, y2))
        pct = 100.0 * sub.histogram()[255] / ((x2 - x1) * (y2 - y1))
        results.append({"name": z["name"], "rect": [x1, y1, x2, y2], "pct": pct})
    return results


def to_url(target):
    if "://" in target:
        return target
    path, _, frag = target.partition("#")
    resolved = pathlib.Path(path).resolve()
    if not resolved.exists():
        raise FileNotFoundError(f"target file not found: {path}")
    return resolved.as_uri() + ("#" + frag if frag else "")


def is_static_image_target(spec):
    if spec.selector or "://" in spec.target or "#" in spec.target:
        return False
    return pathlib.Path(spec.target).suffix.lower() in IMAGE_EXTS


def load_static_image(path_str, cfg, image_mod):
    img = image_mod.open(pathlib.Path(path_str)).convert("RGB")
    if img.size != (cfg.width, cfg.height):
        if abs(img.width / img.height - cfg.width / cfg.height) > 0.01 * cfg.width / cfg.height:
            print(f"WARNING: {path_str} is {img.width}x{img.height}, stretched to {cfg.width}x{cfg.height}; the diff is unreliable", file=sys.stderr)
        img = img.resize((cfg.width, cfg.height), image_mod.Resampling.LANCZOS)
    return img


def resolve_clip_rect(pg, spec, cfg):
    if not spec.selector:
        return {"x": 0, "y": 0, "width": cfg.width, "height": cfg.height}
    loc = pg.locator(spec.selector)
    box = loc.first.bounding_box() if loc.count() else None
    if not box:
        raise RuntimeError(f"selector not found or hidden: {spec.selector} on {spec.target}")
    inset = 1 if round(box["width"]) == cfg.width + 2 else 0
    return {"x": box["x"] + inset, "y": box["y"] + inset, "width": cfg.width, "height": cfg.height}


def shoot(browser, spec, cfg):
    from PIL import Image
    if is_static_image_target(spec):
        return load_static_image(spec.target, cfg, Image), [], [], []

    pad = 200 if spec.selector else 0
    pg = browser.new_page(viewport={"width": cfg.width + pad, "height": cfg.height + pad})
    try:
        if spec.init_js:
            pg.add_init_script(spec.init_js)
        pg.goto(to_url(spec.target))
        if cfg.freeze_motion:
            pg.add_style_tag(content=FREEZE_MOTION_CSS)
        pg.evaluate("() => document.fonts ? document.fonts.ready.then(() => true) : true")
        pg.wait_for_timeout(cfg.wait_ms)

        clip = resolve_clip_rect(pg, spec, cfg)
        rects = [[x - clip["x"], y - clip["y"], r - clip["x"], b - clip["y"]] for x, y, r, b in pg.evaluate(RECTS_JS, cfg.masks)]
        dom_info = pg.evaluate(DOM_EXTRACT_JS, {"rootSel": spec.selector, "clip": clip, "zoneSels": cfg.zone_sels, "maskSels": cfg.masks})
        anim_mode = "disabled" if cfg.freeze_motion else "allow"
        img = Image.open(io.BytesIO(pg.screenshot(clip=clip, animations=anim_mode))).convert("RGB").crop((0, 0, cfg.width, cfg.height))
        return img, rects, dom_info.get("nodes", []), dom_info.get("zones", [])
    finally:
        pg.close()


def diff_images(pair, rects, tolerance):
    from PIL import Image, ImageChops, ImageDraw
    mock_copy, app_copy = pair[0].copy(), pair[1].copy()
    for img in (mock_copy, app_copy):
        draw = ImageDraw.Draw(img)
        for x, y, r, b in rects:
            draw.rectangle([x, y, r, b], fill=(128, 128, 128))
    bands = [b.point(lambda v: 255 if v > tolerance else 0) for b in ImageChops.difference(mock_copy, app_copy).split()]
    hit = ImageChops.lighter(ImageChops.lighter(bands[0], bands[1]), bands[2])
    pct = 100.0 * hit.histogram()[255] / (hit.width * hit.height)
    over = Image.blend(app_copy, Image.new("RGB", app_copy.size, (0, 0, 0)), 0.6)
    over.paste(Image.new("RGB", app_copy.size, (255, 40, 40)), mask=hit)
    sheet = Image.new("RGB", (app_copy.width * 3 + 32, app_copy.height), (255, 255, 255))
    for i, im in enumerate((mock_copy, app_copy, over)):
        sheet.paste(im, (i * (app_copy.width + 16), 0))
    return pct, sheet, hit


def find_dom_issues(mock_nodes, app_nodes, app_is_image):
    # a screenshot has no DOM: comparing it would report every control as missing
    return [] if app_is_image else compare_dom_landmarks(mock_nodes, app_nodes)


def format_markdown_report(out_png, summary):
    pct, zone_results, dom_issues, worse = summary["pct"], summary["zones"], summary["dom"], summary["worse"]
    lines = [
        "# UI-to-Mockup 3-Layer Parity Report",
        "",
        f"- **Three-panel image:** `{out_png}`",
        f"- **Overall pixel diff:** `{pct:.2f}%`",
        f"- **DOM & CSS issues:** `{len(dom_issues)}`",
        f"- **Status:** `{'WORSE' if worse else 'OK'}`",
        "",
        "## Layer 1 — DOM Computed-Style & Bounding-Box Diff",
        "",
    ]
    if summary["app_is_image"]:
        lines.append("Skipped: the app side is a screenshot. Check words, sizes and missing controls by eye in Layer 3.")
    elif not dom_issues:
        lines.append("No DOM computed-style, bounding-box, or text-clipping mismatches detected.")
    else:
        lines.extend(["| Element | Property | Mockup / Rule | App |", "|---|---|---|---|"])
        for elem, prop, expected, actual in dom_issues:
            lines.append(f"| `{elem}` | `{prop}` | `{expected}` | `{actual}` |")

    lines.extend(["", "## Layer 2 — Per-Zone Pixel Diff", ""])
    if not zone_results:
        lines.append("Zone diff skipped.")
    else:
        lines.extend(["| Zone | Box (x1,y1,x2,y2) | Diff % |", "|---|---|---|"])
        for z in zone_results:
            r = z["rect"]
            lines.append(f"| `{z['name']}` | `{r[0]},{r[1]},{r[2]},{r[3]}` | `{z['pct']:.2f}%` |")

    lines.extend([
        "",
        "## Layer 3 — Fresh Visual Reviewer Checklist (5 items)",
        "",
        "- [ ] Element order, grouping, and visual hierarchy match the mockup",
        "- [ ] Every DOM style/box delta above and every high-diff zone is resolved or justified in `decision-log`",
        "- [ ] Empty, Loading, and Error states shown in the mockup are present",
        "- [ ] Text matches the mockup's labels and fixture data rather than invented copy",
        "- [ ] Thai vowels, tone marks, and button/table line wraps render without clipping",
        "",
    ])
    return "\n".join(lines)


def build_self_test_fixture():
    m_nodes = [
        {
            "key": "landmark:header",
            "role": "header",
            "box": [0, 0, 1200, 64],
            "styles": {
                "fontSize": "16px",
                "fontWeight": "600",
                "color": "rgba(17, 24, 39, 1.000)",
                "backgroundColor": "rgba(255, 255, 255, 1.000)",
                "borderRadius": "999px",
                "padding": ["0px", "24px", "0px", "24px"],
            },
            "clipped": False,
        },
        {
            "key": "button:บันทึก",
            "role": "button",
            "box": [1040, 12, 120, 40],
            "styles": {
                "fontSize": "16px",
                "fontWeight": "600",
                "color": "rgba(255, 255, 255, 1.000)",
                "backgroundColor": "rgba(15, 118, 110, 1.000)",
                "borderRadius": "12px",
                "padding": ["8px", "16px", "8px", "16px"],
            },
            "clipped": False,
        },
        {
            "key": "button:ส่งออก",
            "role": "button",
            "box": [900, 12, 120, 40],
            "styles": {
                "fontSize": "14px",
                "fontWeight": "500",
                "color": "rgba(17, 24, 39, 1.000)",
                "backgroundColor": "rgba(0, 0, 0, 0)",
                "borderRadius": "8px",
                "padding": ["8px", "16px", "8px", "16px"],
            },
            "clipped": False,
        },
    ]
    pill_header = {**m_nodes[0], "styles": {**m_nodes[0]["styles"], "borderRadius": "3.35544e+07px"}}
    a_nodes = [
        pill_header,
        {
            "key": "button:บันทึก",
            "role": "button",
            "box": [1040, 12, 120, 40],
            "styles": {
                "fontSize": "13px",
                "fontWeight": "400",
                "color": "rgba(255, 255, 255, 1.000)",
                "backgroundColor": "rgba(37, 99, 235, 1.000)",
                "borderRadius": "4px",
                "padding": ["4px", "8px", "4px", "8px"],
            },
            "clipped": True,
        },
    ]
    return m_nodes, a_nodes


def check_pillow_zone_diff():
    try:
        from PIL import Image, ImageDraw
        im1 = Image.new("RGB", (200, 300), (255, 255, 255))
        im2 = im1.copy()
        ImageDraw.Draw(im2).rectangle([0, 0, 199, 39], fill=(20, 40, 200))
        pct, _, hit = diff_images((im1, im2), [], 40)
        zones = [{"name": "header", "rect": [0, 0, 200, 50]}, {"name": "main", "rect": [0, 50, 200, 300]}]
        zres = compute_zone_diffs(hit, zones, (200, 300))
        return [("zone diff isolates high header error even when overall pct is low", pct < 15 and zres[0]["pct"] > 75 and zres[1]["pct"] == 0)]
    except ImportError:
        return []


def run_self_test():
    m_nodes, a_nodes = build_self_test_fixture()
    issues = compare_dom_landmarks(m_nodes, a_nodes)
    props = {(k, p) for k, p, _, _ in issues}
    keys = {k for k, _, _, _ in issues}
    off_sample = [{"key": "button:x", "box": [0, 0, 80, 32], "styles": {"fontSize": "16px", "padding": ["7px", "19px", "7px", "19px"]}, "clipped": False}]
    off_props = {p for _, p, _, _ in compare_dom_landmarks([], off_sample)}
    checks = [
        ("catches clipped text on live app", ("button:บันทึก", "text-overflow") in props),
        ("catches font-size and font-weight drift", {("button:บันทึก", "font-size"), ("button:บันทึก", "font-weight")} <= props),
        ("catches background-color and border-radius drift", {("button:บันทึก", "background-color"), ("button:บันทึก", "border-radius")} <= props),
        ("catches padding drift and missing button", {("button:บันทึก", "padding"), ("button:ส่งออก", "presence")} <= props),
        ("clamps pill border-radius 3.35544e+07px vs 999px with 0 false alarms", "landmark:header" not in keys),
        ("reads 50% border-radius as a full pill, not as 0", effective_radius("50%", 40, 40) == effective_radius("999px", 40, 40) == 20.0),
        ("reports no missing controls when the app is a screenshot", find_dom_issues(m_nodes, [], True) == [] and find_dom_issues(m_nodes, [], False) != []),
        ("a limit that checks nothing is refused", limits_check_nothing(argparse.Namespace(dom_limit=0, limit=None, zone_limit=5), True, False) and not limits_check_nothing(argparse.Namespace(dom_limit=0, limit=12, zone_limit=None), True, False)),
        ("detects off-scale spacing when mockup is PNG-only", "spacing-scale" in off_props),
    ]
    checks.extend(check_pillow_zone_diff())

    passed = sum(1 for _, ok in checks if ok)
    for label, ok in checks:
        print(f"  {'PASS' if ok else 'FAIL'} {label}")
    print(f"self-test {passed}/{len(checks)}")
    return 0 if passed == len(checks) else 1


def build_arg_parser():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--self-test", action="store_true", help="run built-in unit checks and exit")
    ap.add_argument("--mockup", help="mockup HTML file/URL or static PNG/JPG/WebP path")
    ap.add_argument("--mockup-selector", default="")
    ap.add_argument("--app", help="live app URL, HTML path, or a PNG/JPG/WebP screenshot")
    ap.add_argument("--app-selector", default="")
    ap.add_argument("--width", type=int)
    ap.add_argument("--height", type=int)
    ap.add_argument("--app-init", default="")
    ap.add_argument("--mask", default="")
    ap.add_argument("--zones", default="auto", help="'auto' (default), 'none', or ';' separated CSS selectors")
    ap.add_argument("--tolerance", type=int, default=40)
    ap.add_argument("--limit", type=float, help="fail when overall differing pixels exceed this %%")
    ap.add_argument("--zone-limit", type=float, help="fail when any single zone exceeds this %%")
    ap.add_argument("--dom-limit", type=int, help="fail when DOM style/box/clipping issues exceed this count")
    ap.add_argument("--report", default="", help="Markdown report path (default: <out_stem>.report.md)")
    ap.add_argument("--allow-animations", action="store_true", help="do not freeze CSS animations/transitions")
    ap.add_argument("--wait", type=int, default=1000, help="ms to wait after fonts ready (raise for slow pages)")
    ap.add_argument("--channel", default="", help="browser channel, e.g. chrome")
    ap.add_argument("--out", help="output 3-panel PNG path")
    return ap


def capture_both_sides(args, cfg):
    from playwright.sync_api import sync_playwright
    launch_opts = {"channel": args.channel} if args.channel else {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(**launch_opts)
        try:
            mock = shoot(browser, TargetSpec(args.mockup, args.mockup_selector), cfg)
            app = shoot(browser, TargetSpec(args.app, args.app_selector, args.app_init), cfg)
            return mock, app
        finally:
            browser.close()


def evaluate_limits(args, metrics):
    pct, zone_results, dom_issues = metrics
    max_zone = max(zone_results, key=lambda z: z["pct"]) if zone_results else None
    worse_overall = args.limit is not None and pct > args.limit
    worse_zone = args.zone_limit is not None and max_zone is not None and max_zone["pct"] > args.zone_limit
    worse_dom = args.dom_limit is not None and len(dom_issues) > args.dom_limit
    return max_zone, (worse_overall or worse_zone or worse_dom)


def split_selectors(raw):
    return [s.strip() for s in (raw or "").split(";") if s.strip()]


def print_result_line(out, args, summary):
    limit_txt = f" limit {args.limit:.2f}%" if args.limit is not None else ""
    max_zone = summary["max_zone"]
    zone_txt = f" max-zone {max_zone['name']} {max_zone['pct']:.2f}%" if max_zone else ""
    status = "WORSE" if summary["worse"] else "OK" if has_any_limit(args) else "MEASURED"
    dom_txt = "skipped" if summary["app_is_image"] else len(summary["dom"])
    print(f"{out} differs {summary['pct']:.2f}%{limit_txt}{zone_txt} dom-issues {dom_txt} {status}")


def has_any_limit(args):
    return any(limit is not None for limit in (args.limit, args.zone_limit, args.dom_limit))


def limits_check_nothing(args, app_is_image, has_zones):
    # a screenshot has no DOM and --zones none has no zones: such a limit alone would pass any picture
    works = args.limit is not None or (args.zone_limit is not None and has_zones) or (args.dom_limit is not None and not app_is_image)
    return has_any_limit(args) and not works


def execute_comparison(args):
    app_is_image = is_static_image_target(TargetSpec(args.app, args.app_selector))
    masks = split_selectors(args.mask)
    zone_sels = [] if args.zones in ("auto", "none", "") else split_selectors(args.zones)
    cfg = ShootConfig(args.width, args.height, masks, zone_sels, args.wait, not args.allow_animations)

    (mock_img, m_rects, m_nodes, m_zones), (app_img, a_rects, a_nodes, a_zones) = capture_both_sides(args, cfg)
    pct, sheet, hit = diff_images((mock_img, app_img), m_rects + a_rects, args.tolerance)
    dom_issues = find_dom_issues(m_nodes, a_nodes, app_is_image)
    zone_results = [] if args.zones == "none" else compute_zone_diffs(hit, m_zones or a_zones, (args.width, args.height))
    if limits_check_nothing(args, app_is_image, bool(zone_results)):
        raise ValueError("the given limits check nothing here (a screenshot has no DOM, or there are no zones): add --limit")
    max_zone, worse = evaluate_limits(args, (pct, zone_results, dom_issues))

    out = pathlib.Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)

    report_path = pathlib.Path(args.report) if args.report else out.with_suffix(".report.md")
    report_path.parent.mkdir(parents=True, exist_ok=True)
    summary = {"pct": pct, "zones": zone_results, "dom": dom_issues, "max_zone": max_zone, "worse": worse, "app_is_image": app_is_image}
    report_path.write_text(format_markdown_report(out, summary), encoding="utf-8")

    print_result_line(out, args, summary)
    return 1 if worse else 0


def main():
    ap = build_arg_parser()
    args = ap.parse_args()
    if args.self_test:
        sys.exit(run_self_test())

    required = (("--mockup", args.mockup), ("--app", args.app), ("--width", args.width), ("--height", args.height), ("--out", args.out))
    missing = [flag for flag, val in required if not val]
    if missing:
        ap.error(f"required arguments missing: {', '.join(missing)}")

    try:
        import PIL  # noqa: F401
        import playwright  # noqa: F401
    except ImportError as err:
        print(f"missing {err.name}: run  pip install playwright pillow  then  playwright install chromium", file=sys.stderr)
        sys.exit(2)

    try:
        sys.exit(execute_comparison(args))
    except Exception as err:
        print(f"mockup_diff could not run: {err}", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
