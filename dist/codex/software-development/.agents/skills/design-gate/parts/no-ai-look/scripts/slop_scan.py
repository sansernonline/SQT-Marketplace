"""Scan UI source (HTML · CSS · JSX/TSX · Vue · Svelte) for AI-slop tells and basic quality problems.

  python slop_scan.py mockup/                 # folder or files · prints a table
  python slop_scan.py src/ --json             # machine-readable
  python slop_scan.py src/ --min P2           # show only P0..P2
  python slop_scan.py --url https://example.com   # live page + its stylesheets (up to 10)
  python slop_scan.py --self-test             # prove every rule still fires

Levels: P0 broken / unusable · P1 hard to read · P2 strong AI tell · P3 look again (may be intentional)
Exit code 1 when any P0 or P1 is found (use as a gate) · 0 otherwise.

A finding is a reason to look, not an order to change. Keep an intentional choice by writing
  /* slop-ok: <rule-id> <reason> */   in CSS   or   <!-- slop-ok: <rule-id> <reason> -->   in HTML
anywhere in the same file. The reason is shown in the report so reviewers can see it.
No dependencies beyond the Python standard library.
"""
import argparse, ipaddress, json, pathlib, re, socket, sys, tempfile, urllib.parse, urllib.request
from html.parser import HTMLParser

EXTS = {'.html', '.htm', '.css', '.scss', '.less', '.jsx', '.tsx', '.vue', '.svelte', '.astro'}
SKIP_DIRS = {'node_modules', 'dist', 'build', '.git', '.workspace', '_to_delete', '.next', 'out', 'vendor', 'coverage'}
LEVELS = ['P0', 'P1', 'P2', 'P3']

HINT = {
    'gradient-text':     ('P2', 'gradient-coloured text → use one solid colour; stress with size or weight instead'),
    'ai-palette':        ('P2', 'purple-blue-cyan gradient → build the palette from the project brand colour'),
    'radial-halo':       ('P2', 'round glow behind the content → remove it; guide the eye with spacing and headings'),
    'glassmorphism':     ('P3', 'frosted glass → use only for things that float over real content (menu · a top bar that scrolls over)'),
    'neon-glow':         ('P2', 'coloured glow shadow → remove the glow, or use a faint black shadow only on floating things'),
    'side-tab':          ('P2', 'thick coloured bar beside a rounded card → remove unless it signals status/warning · use a solid fill or a badge instead'),
    'hairline-shadow':   ('P2', '1px border + wide shadow on one box → pick one'),
    'huge-radius':       ('P3', 'corner radius too large for the box → reduce to fit the size (ordinary cards 8–16px)'),
    'grid-bg':           ('P2', 'decorative grid background → use a plain background; keep grids for canvas/maps'),
    'stripes':           ('P2', 'repeating stripes → use a plain background'),
    'overused-font':     ('P3', 'Inter/Geist as the first font → choose a font that fits the app personality (keep it if it is the brand font)'),
    'italic-serif-display': ('P2', 'large italic serif headline → choose a typeface that fits the product personality'),
    'crushed-tracking':  ('P2', 'letter spacing squeezed too hard → loosen to no lower than -0.03em'),
    'wide-body-tracking': ('P1', 'wide letter spacing in body text → keep it for short uppercase labels only'),
    'all-caps-body':     ('P1', 'whole paragraph in uppercase → use sentence case'),
    'justified':         ('P1', 'justified alignment → align left (Thai gets gaps when justified)'),
    'tight-leading':     ('P1', 'body line spacing too tight → start at 1.5 (Thai +0.1)'),
    'tiny-text':         ('P1', 'text smaller than 11px → minimum 11 · main content 13–16'),
    'pulsing-dot':       ('P2', 'dot that blinks endlessly → keep it still; move only when the status really changes'),
    'blinking-cursor':   ('P2', 'blinking cursor in static text → remove; keep it in fields that can be typed in'),
    'marquee':           ('P2', 'text/logos that scroll on their own → keep still, or add a pause button'),
    'bounce-easing':     ('P2', 'bouncy easing that overshoots the target → plain ease-out 150–250ms'),
    'layout-animation':  ('P3', 'animating size/spacing → use transform/opacity · avoid transition: all'),
    'hover-zoom-image':  ('P3', 'image zooms/rotates on hover → keep still unless it signals clickable'),
    'em-dash-overuse':   ('P2', 'frequent long dashes in screen text → split into sentences with full stops'),
    'buzzword':          ('P2', 'broad ad words → say what the user can do and what gets better'),
    'forced-contrast':   ('P2', 'punchy "not X but Y" sentence → explain it directly'),
    'theater':           ('P3', 'calling things "theater" → say what does not work and why'),
    'eyebrow-badge':     ('P2', 'small badge above the main heading → remove, or move the useful words into the heading'),
    'icon-tile':         ('P2', 'icon in a rounded box above a card heading → put the icon beside the heading, or drop the box'),
    'numbered-labels':   ('P3', 'numbers 01/02/03 before headings → use only when there is a real order'),
    'nested-cards':      ('P2', 'card inside a card → use spacing, type or dividers instead'),
    'skipped-heading':   ('P1', 'skipped heading level → h1 → h2 → h3 following the page structure'),
    'broken-image':      ('P0', 'image with no src or a fake image → add a real image, or remove it'),
    'lorem':             ('P0', 'Lorem/sample text → use realistic content'),
    'placeholder-label': ('P0', 'input has only a placeholder and no label → add a visible label'),
    'low-contrast':      ('P1', 'text and background differ by less than 4.5:1 → darken/lighten until it passes'),
    'cream-palette':     ('P3', 'cream/beige background → fine to keep if it is the brand, not out of habit'),
    'image-overlay':     ('P3', 'nearly opaque solid colour over an image → reduce the opacity, or remove the image'),
    'emoji-heading':     ('P2', 'emoji in a heading or in place of an icon → use one SVG icon set, or none'),
    'bold-first-bullets': ('P3', 'every list item starts with bold → write prose, or a plain list'),
    'framework-default': ('P3', 'framework default colour (Tailwind/shadcn indigo/violet) → set your own brand colour tokens'),
    'stock-opener':      ('P2', 'stock opening sentence → open with what only this product can do, with a number'),
}

PURPLE = re.compile(r'#(7c3aed|8b5cf6|a855f7|6366f1|9333ea|a78bfa|c084fc|4f46e5|7e22ce|6d28d9)\b|\b(purple|violet|indigo|fuchsia)\b', re.I)
BLUECYAN = re.compile(r'#(22d3ee|06b6d4|3b82f6|0ea5e9|60a5fa|38bdf8|2563eb|67e8f9|ec4899|db2777)\b|\b(cyan|blue|aqua|pink)\b', re.I)
BUZZ = re.compile(r'\b(supercharge\w*|world[- ]class|next[- ]gen(eration)?|enterprise[- ]grade|game[- ]chang\w+|cutting[- ]edge|revolutioni[sz]\w*|unleash\w*|seamless(ly)?|effortless(ly)?|elevate your|unlock the power|best[- ]in[- ]class)\b|ยกระดับ|ครบจบในที่เดียว|ล้ำสมัย|ปฏิวัติวงการ|ไร้รอยต่อ', re.I)
FORCED = re.compile(r'\bnot (just )?(a|an) [^.<>]{1,40}\.\s*(it\'s )?(a|an) [^.<>]{1,40}\.|ไม่ใช่แค่[^<>]{1,40}\s*แต่(คือ|เป็น)', re.I)
LOREM = re.compile(r'lorem ipsum|dolor sit amet|ข้อความตัวอย่าง', re.I)
PLACEHOLDER_IMG = re.compile(r'placeholder\.com|placehold\.co|placehold\.it|dummyimage|via\.placeholder|picsum\.photos', re.I)
EYEBROW = re.compile(r'class="[^"]*\b(eyebrow|kicker|overline|badge|pill|chip|tag-line)\b[^"]*"[^>]*>[^<]{0,40}</[a-z]+>\s*(<[^>]+>\s*){0,3}<h1\b', re.I | re.S)
ICON_TILE = re.compile(r'class="[^"]*\b(icon-(tile|box|wrap|bg|badge|circle)|feature-icon)\b[^"]*"[^>]*>.{0,300}?</(div|span)>\s*<h[2-4]\b', re.I | re.S)
NUMLABEL = re.compile(r'>\s*0[1-9]\s*<')
OPENER = re.compile(r"in today's (fast[- ]paced|digital|ever[- ]changing)|it'?s (important|worth) (to note|noting)|look no further|whether you'?re a|ในยุคดิจิทัล(ที่|ปัจจุบัน)|ในโลกที่เปลี่ยนแปลง(อย่าง)?รวดเร็ว", re.I)
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50\u2B06\u2934\u2935]')
TW = [(re.compile(r'\bbg-clip-text\b[^"\']*\btext-transparent\b|\btext-transparent\b[^"\']*\bbg-clip-text\b'), 'gradient-text'),
      (re.compile(r'\bfrom-(purple|violet|indigo|fuchsia)-\d+\b[^"\']*\bto-(blue|cyan|sky|pink)-\d+'), 'ai-palette'),
      (re.compile(r'\bbackdrop-blur(-\w+)?\b'), 'glassmorphism'),
      (re.compile(r'\banimate-ping\b'), 'pulsing-dot'),
      (re.compile(r'\banimate-bounce\b'), 'bounce-easing'),
      (re.compile(r'\b(bg|text|border|ring)-(indigo|violet)-(500|600)\b'), 'framework-default'),
      (re.compile(r'#6366f1\b', re.I), 'framework-default')]

def strip_comments(css):
    return re.sub(r'/\*.*?\*/', lambda m: '\n' * m.group(0).count('\n'), css, flags=re.S)

def blocks(css):
    """Yield (selector, body, line) for innermost rule blocks."""
    for m in re.finditer(r'([^{};]+)\{([^{}]*)\}', css):
        yield m.group(1).strip(), m.group(2), css.count('\n', 0, m.start(2)) + 1

def px(v):
    m = re.match(r'\s*(-?\d*\.?\d+)\s*(px|rem|em)?', v)
    if not m: return None
    n = float(m.group(1)); u = m.group(2) or 'px'
    return n * 16 if u in ('rem', 'em') else n

def prop(body, name):
    m = re.findall(r'(?:^|;|\s)' + re.escape(name) + r'\s*:\s*([^;]+)', body, re.I)
    return m[-1].strip() if m else None

def hex_rgb(h):
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(c * 2 for c in h)
    if len(h) != 6: return None
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def lum(rgb):
    def ch(c):
        c /= 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

TEXT_SEL = re.compile(r'(^|[\s,>])(body|p|li|article|main|\.(text|body|content|prose|desc\w*|copy|lead))\b', re.I)

def scan_css(css, out):
    css = strip_comments(css)
    for m in re.finditer(r'(-webkit-)?background-clip\s*:\s*text', css, re.I):
        out('gradient-text', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'repeating-(linear|radial)-gradient', css, re.I):
        out('stripes', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'@keyframes\s+([\w-]*(pulse|ping|glow|breath)[\w-]*)', css, re.I):
        if re.search(re.escape(m.group(1)) + r'[^;]*infinite', css): out('pulsing-dot', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'@keyframes\s+([\w-]*(blink|caret|cursor)[\w-]*)', css, re.I):
        out('blinking-cursor', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'@keyframes\s+([\w-]*(marquee|ticker|scroll-x|logos?-scroll)[\w-]*)', css, re.I):
        out('marquee', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)', css):
        if float(m.group(2)) > 1 or float(m.group(4)) > 1 or float(m.group(2)) < 0 or float(m.group(4)) < 0:
            out('bounce-easing', css.count('\n', 0, m.start()) + 1)
    for m in re.finditer(r'@keyframes\s+[\w-]*(bounce|elastic|wobble|jello|rubber)', css, re.I):
        out('bounce-easing', css.count('\n', 0, m.start()) + 1)
    for sel, body, line in blocks(css):
        low = body.lower()
        bg = (prop(body, 'background') or '') + ' ' + (prop(body, 'background-image') or '')
        if 'linear-gradient' in bg and PURPLE.search(bg) and BLUECYAN.search(bg): out('ai-palette', line)
        if re.search(r'radial-gradient\([^;]*transparent', bg, re.I) and not re.search(r'\b(button|btn|input|icon)\b', sel, re.I):
            out('radial-halo', line)
        if re.search(r'backdrop-filter\s*:\s*[^;]*blur', low): out('glassmorphism', line)
        for sh in filter(None, [prop(body, 'box-shadow'), prop(body, 'text-shadow')]):
            g = re.search(r'\b0(px)?\s+0(px)?\s+(\d+)px(\s+\d+px)?\s+(#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|var\(--[\w-]*(accent|glow|neon|primary|brand)[\w-]*\))', sh, re.I)
            if g and int(g.group(3)) >= 12 and not re.search(r'rgba?\(\s*0\s*,\s*0\s*,\s*0', g.group(5)) and g.group(5).lower() not in ('#000', '#000000'):
                out('neon-glow', line)
        side = re.search(r'border-(left|inline-start)\s*:\s*(\d+)px\s+solid', low) or re.search(r'border-(left|inline-start)-width\s*:\s*(\d+)px', low)
        rad = prop(body, 'border-radius')
        if side and int(side.group(2)) >= 3 and rad and (px(rad) or 0) > 0: out('side-tab', line)
        bd = prop(body, 'border'); sh = prop(body, 'box-shadow') or ''
        blur = [int(x) for x in re.findall(r'\b\d+px\s+(\d+)px', sh)]
        if bd and re.match(r'\s*1px', bd) and blur and max(blur) >= 24: out('hairline-shadow', line)
        if rad and '%' not in rad:
            r = px(rad)
            if r and 28 <= r < 900 and not re.search(r'pill|chip|avatar|badge|btn|button|tag|toggle|switch|dot', sel, re.I): out('huge-radius', line)
        if bg.count('linear-gradient') >= 2 and re.search(r'1px', bg) and prop(body, 'background-size'): out('grid-bg', line)
        ff = prop(body, 'font-family')
        if ff and re.match(r'\s*["\']?(Inter|Geist)\b', ff, re.I): out('overused-font', line)
        fs = prop(body, 'font-size'); size = px(fs) if fs and 'clamp' not in fs and 'var(' not in fs else None
        if fs and 'clamp(' in fs:
            nums = [px(x) for x in re.findall(r'[\d.]+(?:px|rem)', fs)]
            size = max(n for n in nums if n) if any(nums) else None
        if prop(body, 'font-style') == 'italic' and ff and re.search(r'serif|playfair|instrument|fraunces|dm serif|cormorant|garamond', ff, re.I) and not re.search(r'sans', ff, re.I) and size and size >= 40:
            out('italic-serif-display', line)
        ls = prop(body, 'letter-spacing')
        if ls:
            v = re.match(r'\s*(-?[\d.]+)\s*(em|px|rem)?', ls)
            if v:
                n = float(v.group(1)); u = v.group(2) or 'px'
                em = n if u == 'em' else n / (size or 16)
                if em <= -0.04: out('crushed-tracking', line)
                if em >= 0.08 and 'uppercase' not in low and TEXT_SEL.search(sel): out('wide-body-tracking', line)
        if 'text-transform' in low and 'uppercase' in low and TEXT_SEL.search(sel) and not re.search(r'label|eyebrow|caption|tag|badge|th\b|nav', sel, re.I):
            out('all-caps-body', line)
        if re.search(r'text-align\s*:\s*justify', low): out('justified', line)
        lh = prop(body, 'line-height')
        if lh and TEXT_SEL.search(sel) and re.fullmatch(r'\s*[\d.]+\s*', lh) and float(lh) < 1.3: out('tight-leading', line)
        if size is not None and 0 < size < 11 and not re.search(r'sr-only|visually-hidden', sel, re.I): out('tiny-text', line)
        if re.search(r'transition\s*:\s*[^;]*\b(width|height|margin|padding|top|left|all)\b', low): out('layout-animation', line)
        if ':hover' in sel and re.search(r'\bimg\b|image|photo|thumb', sel, re.I) and re.search(r'transform\s*:\s*[^;]*(scale|rotate)', low):
            out('hover-zoom-image', line)
        col = prop(body, 'color'); bgc = prop(body, 'background-color') or (bg.strip() if re.fullmatch(r'\s*#[0-9a-fA-F]{3,6}\s*', bg) else None)
        if col and bgc:
            a, b = re.fullmatch(r'\s*(#[0-9a-fA-F]{3,6})\s*', col), re.fullmatch(r'\s*(#[0-9a-fA-F]{3,6})\s*', bgc)
            if a and b:
                ra, rb = hex_rgb(a.group(1)), hex_rgb(b.group(1))
                if ra and rb and contrast(ra, rb) < 4.5 and not (size and size >= 19): out('low-contrast', line)
        if bgc or re.search(r'(^|[\s,])(body|html|:root|main)\b', sel):
            for h in re.findall(r'#[0-9a-fA-F]{6}\b', (bgc or '') + ' ' + bg):
                r, g, b = hex_rgb(h)
                if r >= 0xF0 and g >= 0xE6 and 0xD0 <= b <= 0xEE and r - b >= 10 and re.search(r'(^|[\s,])(body|html|:root|main)\b', sel):
                    out('cream-palette', line); break
        if 'url(' in bg and re.search(r'gradient\([^;]*rgba\([^)]*,\s*0?\.(8[5-9]|9\d?)\s*\)', bg): out('image-overlay', line)

class Html(HTMLParser):
    def __init__(self, out):
        super().__init__(convert_charrefs=True)
        self.out = out; self.cards = []; self.stack = []; self.last_h = 0
        self.labels_for = set(); self.in_label = 0; self.inputs = []; self.text = []; self.skip = 0
        self.in_h = 0; self.lists = []; self.li_first = None
    def line(self): return self.getpos()[0]
    def handle_starttag(self, tag, attrs):
        a = dict(attrs); cls = a.get('class') or a.get('classname') or ''
        if tag in ('script', 'style'): self.skip += 1
        is_card = bool(re.search(r'(^|\s)([\w-]*card)(\s|$)', cls)) and not re.search(r'card-(body|header|footer|title|text|img|content|actions|meta)', cls)
        if tag not in ('img', 'input', 'br', 'hr', 'meta', 'link', 'source'):
            if is_card and any(self.cards): self.out('nested-cards', self.line())
            self.stack.append(tag); self.cards.append(is_card)
        if tag in ('ul', 'ol'): self.lists.append([0, 0, self.line()])
        if tag == 'li' and self.lists: self.lists[-1][0] += 1; self.li_first = 'li'
        elif self.li_first == 'li':
            if tag in ('strong', 'b') and self.lists: self.lists[-1][1] += 1
            self.li_first = None
        if re.fullmatch(r'h[1-6]', tag):
            self.in_h += 1
            n = int(tag[1])
            if self.last_h and n > self.last_h + 1: self.out('skipped-heading', self.line())
            self.last_h = n
        if tag == 'img':
            src = (a.get('src') or '').strip()
            if (not src or src == '#' or PLACEHOLDER_IMG.search(src)) and not a.get('data-src') and not a.get('srcset'):
                self.out('broken-image', self.line())
        if tag == 'label':
            self.in_label += 1
            if a.get('for'): self.labels_for.add(a['for'])
        if tag in ('input', 'textarea') and (a.get('type') or 'text') not in ('hidden', 'submit', 'button', 'checkbox', 'radio', 'search', 'image', 'reset'):
            if a.get('placeholder') and not self.in_label and not a.get('aria-label') and not a.get('aria-labelledby'):
                self.inputs.append((a.get('id'), self.line()))
        if tag == 'marquee': self.out('marquee', self.line())
    def handle_endtag(self, tag):
        if tag in ('script', 'style'): self.skip = max(0, self.skip - 1)
        if tag == 'label': self.in_label = max(0, self.in_label - 1)
        if re.fullmatch(r'h[1-6]', tag): self.in_h = max(0, self.in_h - 1)
        if tag in ('ul', 'ol') and self.lists:
            n, b, ln = self.lists.pop()
            if n >= 3 and b == n: self.out('bold-first-bullets', ln)
        if tag in self.stack:
            while self.stack:
                t = self.stack.pop(); self.cards.pop()
                if t == tag: break
    def handle_data(self, d):
        if d.strip(): self.li_first = None
        if not self.skip and d.strip():
            self.text.append((d, self.line()))
            if self.in_h and EMOJI.search(d): self.out('emoji-heading', self.line())
    def finish(self):
        for i, ln in self.inputs:
            if not i or i not in self.labels_for: self.out('placeholder-label', ln)
        for d, ln in self.text:
            if d.count('—') >= 2 or (d.count('—') >= 1 and len(d) < 60 and d.strip().count(' ') < 12 and d.count('—') * 80 > len(d)):
                if d.count('—') >= 2: self.out('em-dash-overuse', ln)
            if BUZZ.search(d): self.out('buzzword', ln)
            if FORCED.search(d): self.out('forced-contrast', ln)
            if re.search(r'\btheat(er|re)\b', d, re.I): self.out('theater', ln)
            if LOREM.search(d): self.out('lorem', ln)
            if OPENER.search(d): self.out('stock-opener', ln)

def scan_text(path, src, kind=None):
    found = []; ok = {}
    for m in re.finditer(r'slop-ok:\s*([\w-]+)\s*([^*>]*)', src):
        ok[m.group(1)] = m.group(2).strip(' -') or '(no reason given)'
    def out(rule, line):
        found.append({'file': str(path), 'line': line, 'rule': rule, 'level': HINT[rule][0], 'hint': HINT[rule][1], 'kept': ok.get(rule)})
    ext = kind or pathlib.Path(path).suffix.lower()
    if ext in ('.css', '.scss', '.less'):
        scan_css(src, out)
    else:
        for m in re.finditer(r'(<style[^>]*>)(.*?)</style>', src, re.S | re.I):
            off = src.count('\n', 0, m.start(2))
            scan_css(m.group(2), lambda r, l, off=off: out(r, l + off))
        for m in re.finditer(r'style="([^"]*)"', src):
            ln = src.count('\n', 0, m.start()) + 1
            scan_css('x{' + m.group(1) + '}', lambda r, l, ln=ln: out(r, ln))
        for pat, rule in ((EYEBROW, 'eyebrow-badge'), (ICON_TILE, 'icon-tile')):
            for m in pat.finditer(src): out(rule, src.count('\n', 0, m.start()) + 1)
        for pat, rule in TW:
            for m in pat.finditer(src): out(rule, src.count('\n', 0, m.start()) + 1)
        nums = list(NUMLABEL.finditer(src))
        if len(nums) >= 3: out('numbered-labels', src.count('\n', 0, nums[0].start()) + 1)
        p = Html(out)
        try:
            p.feed(re.sub(r'\{[^{}]*\}', ' ', src) if ext in ('.jsx', '.tsx') else src); p.close(); p.finish()
        except Exception:
            pass
        if re.search(r'fonts\.googleapis\.com/css2?\?family=(Inter|Geist)\b', src): out('overused-font', 1)
    seen = set(); uniq = []
    for f in found:
        k = (f['line'], f['rule'])
        if k not in seen: seen.add(k); uniq.append(f)
    return uniq

def files(paths):
    for p in map(pathlib.Path, paths):
        if p.is_file(): yield p
        elif p.is_dir():
            for f in sorted(p.rglob('*')):
                inside = set(f.relative_to(p).parts)  # the folder the user pointed at, and anything above it, does not count
                if f.suffix.lower() in EXTS and not (inside & SKIP_DIRS) and '.min.' not in f.name: yield f

MAX_FETCH = 2_000_000
WEB_SCHEMES = ('http://', 'https://', 'file://')
SHEET = re.compile(r"<link\b[^>]*rel=[\"']?stylesheet[^>]*>", re.I)

def sheet_urls(base, html, limit=10):
    out = []
    for tag in SHEET.findall(html):
        m = re.search(r"href=[\"']?([^\"' >]+)", tag)
        if m: out.append(urllib.parse.urljoin(base, m.group(1)))
    # a web page must not lead us to read local files · file:// is allowed only when the page being checked is itself a local file
    allowed = WEB_SCHEMES if base.startswith('file://') else WEB_SCHEMES[:2]
    return [u for u in dict.fromkeys(out) if u.startswith(allowed)][:limit]

def as_url(arg):
    """Local file path (may contain spaces or a drive like C:) → file:///… · a URL stays as it is."""
    p = pathlib.Path(arg)
    return p.resolve().as_uri() if p.is_file() else arg

def public_host(url):
    """http(s) where every IP of the host is public · blocks requests into LAN machines or cloud metadata (Server-Side Request Forgery · SSRF)."""
    u = urllib.parse.urlparse(url)
    if u.scheme not in ('http', 'https') or not u.hostname: return False
    try: return all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(u.hostname, None))
    except (socket.gaierror, ValueError): return False

class PublicRedirect(urllib.request.HTTPRedirectHandler):
    """Follow a redirect only to a public host · a page that forwards to 127.0.0.1 or 169.254.x is cut off."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not public_host(newurl): raise ValueError(f'Not following a redirect to a non-public host: {newurl}')
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def fetch(url):
    if not url.startswith(WEB_SCHEMES): raise ValueError('Only http:// https:// file:// or a local file path is allowed')
    if url.startswith('file://'):
        return pathlib.Path(urllib.request.url2pathname(urllib.parse.urlparse(url).path)).read_bytes()[:MAX_FETCH].decode('utf-8', 'replace')
    if not public_host(url): raise ValueError(f'Not checking a LAN host or one that does not resolve: {url} · save a local page as a file and check the file instead')
    req = urllib.request.Request(url, headers={'User-Agent': 'slop-scan/1 (+no-ai-look)'})
    with urllib.request.build_opener(PublicRedirect).open(req, timeout=10) as r:
        return r.read(MAX_FETCH).decode(r.headers.get_content_charset() or 'utf-8', 'replace')

def scan_url(url):
    """Check a live web page: the HTML the server sends + the stylesheets the page links · does not run JavaScript.
    A page drawn entirely by JavaScript (SPA) shows only its shell → check the source code, or save the page from a browser and check the file."""
    url = as_url(url); html = fetch(url); found = scan_text(url, html, '.html'); n = 1
    for u in sheet_urls(url, html):
        try: found += scan_text(u, fetch(u), '.css'); n += 1
        except Exception as e: print(f'Cannot load {u}: {e}', file=sys.stderr)
    return found, n

def report(found, as_json, min_level):
    found = [f for f in found if LEVELS.index(f['level']) <= LEVELS.index(min_level)]
    found.sort(key=lambda f: (LEVELS.index(f['level']), f['file'], f['line']))
    if as_json:
        print(json.dumps(found, ensure_ascii=False, indent=2)); return found
    if not found:
        print('No AI-slop signal or basic problem found · 0 findings from the script is not a pass · continue with the eye check (ด่านตา, SKILL.md item 3.2)'); return found
    print('| level | file:line | rule | how to fix |\n|---|---|---|---|')
    for f in found:
        hint = f['hint'] + (f" · **intentional:** {f['kept']}" if f['kept'] else '')
        print(f"| {f['level']} | {f['file']}:{f['line']} | `{f['rule']}` | {hint} |")
    c = {l: sum(1 for f in found if f['level'] == l and not f['kept']) for l in LEVELS}
    print(f"\nTotal P0 {c['P0']} · P1 {c['P1']} · P2 {c['P2']} · P3 {c['P3']} (not counting findings marked intentional)")
    return found

BAD = {
    'bad.css': '''
.title{background:linear-gradient(90deg,#7c3aed,#22d3ee);-webkit-background-clip:text;color:transparent}
.hero{background:radial-gradient(60% 60% at 50% 0,rgba(124,58,237,.4),transparent 70%)}
.glass{backdrop-filter:blur(12px)}
.neon{box-shadow:0 0 24px #22d3ee}
.card{border-left:4px solid #7c3aed;border-radius:12px}
.ghost{border:1px solid #eee;box-shadow:0 12px 48px rgba(0,0,0,.08)}
.blob{border-radius:44px}
.grid{background-image:linear-gradient(#eee 1px,transparent 1px),linear-gradient(90deg,#eee 1px,transparent 1px);background-size:24px 24px}
.st{background:repeating-linear-gradient(45deg,#eee 0 2px,transparent 2px 8px)}
body{font-family:Inter,sans-serif;background:#faf6ee}
.display{font-family:"Playfair Display",serif;font-style:italic;font-size:72px}
.tight{letter-spacing:-0.06em}
p{letter-spacing:.12em;line-height:1.1;text-align:justify}
.text{text-transform:uppercase}
.fine{font-size:9px}
@keyframes pulse{50%{opacity:.4}} .dot{animation:pulse 2s infinite}
@keyframes blink{50%{opacity:0}}
@keyframes marquee{to{transform:translateX(-50%)}}
.modal{transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.grow{transition:width .3s}
.thumb img:hover{transform:scale(1.1)}
.muted{color:#aaaaaa;background-color:#ffffff}
.photo{background:linear-gradient(rgba(0,0,0,.94),rgba(0,0,0,.94)),url(a.jpg)}
''',
    'bad.html': '''<html><body>
<span class="eyebrow">Introducing</span>
<h1>Supercharge your workflow</h1>
<h3>Skipped</h3>
<div class="feature"><div class="icon-tile">✦</div><h3>Automate</h3></div>
<span>01</span><span>02</span><span>03</span>
<div class="card"><div class="card">inner</div></div>
<img src="">
<img src="https://via.placeholder.com/300">
<input placeholder="Email">
<p>It works — really well — for teams.</p>
<p>Not a feature. A platform.</p>
<p>We killed the growth theater.</p>
<p>Lorem ipsum dolor sit amet</p>
<h2>🚀 Features</h2>
<ul><li><strong>Fast</strong> loads</li><li><strong>Safe</strong> data</li><li><strong>Easy</strong> setup</li></ul>
<p>In today's fast-paced world, teams need more.</p>
<button class="bg-indigo-600 text-white">Go</button>
</body></html>''',
}
GOOD = {
    'good.css': '''
body{font-family:"IBM Plex Sans Thai",sans-serif;color:#1a1a1a;background-color:#ffffff;line-height:1.6}
.card{border:1px solid #e5e5e5;border-radius:8px;padding:16px}
.btn{transition:background-color .15s ease-out;border-radius:999px}
.label{font-size:12px;letter-spacing:.06em;text-transform:uppercase}
h1{font-size:32px;letter-spacing:-0.02em}
''',
    'good.html': '''<html><body><h1>ส่งใบเสนอราคาภายใน 2 นาที</h1><h2>ขั้นตอน</h2>
<label for="e">อีเมล</label><input id="e" placeholder="name@company.co.th">
<label>ชื่อ <input placeholder="สมชาย"></label>
<img src="hero.webp" alt="ทีมงาน"><p>กรอกชื่อลูกค้า เลือกสินค้า แล้วกดส่ง</p></body></html>''',
    'kept.css': '/* slop-ok: glassmorphism แถบบนเลื่อนทับเนื้อหาจริง */\n.topbar{backdrop-filter:blur(8px)}',
}

def self_test():
    got = set()
    for name, src in BAD.items(): got |= {f['rule'] for f in scan_text(name, src)}
    missing = sorted(set(HINT) - got)
    false = [f for n, s in GOOD.items() if n != 'kept.css' for f in scan_text(n, s)]
    kept = scan_text('kept.css', GOOD['kept.css'])
    ok = not missing and not false and kept and all(f['kept'] for f in kept)
    print(f"rules in total {len(HINT)} · caught {len(got & set(HINT))}")
    if missing: print('not fired:', ', '.join(missing))
    for f in false: print('false alarm (good file):', f['file'], f['line'], f['rule'])
    if not (kept and all(f['kept'] for f in kept)): print('slop-ok does not work')
    urls = sheet_urls('https://a.co/p/', '<link rel="stylesheet" href="s.css"><link href="/t.css" rel=stylesheet><link rel="icon" href="i.png">')
    if urls != ['https://a.co/p/s.css', 'https://a.co/t.css']: print('sheet_urls wrong:', urls); ok = False
    with tempfile.TemporaryDirectory(prefix='slop dir ') as d:  # a space in the path must work
        page = pathlib.Path(d) / 'a b.html'
        page.write_text('<link rel="stylesheet" href="s.css"><p>x</p>', encoding='utf-8')
        (pathlib.Path(d) / 's.css').write_text('p{text-align:justify}', encoding='utf-8')
        for arg in (page.resolve().as_uri(), str(page)):
            f, n = scan_url(arg)
            if n != 2 or 'justified' not in {x['rule'] for x in f}: print('file:// does not work:', arg, n); ok = False
    with tempfile.TemporaryDirectory() as d:  # a folder the user points at must not be skipped, even if its name is in SKIP_DIRS
        root = pathlib.Path(d); (root / '.workspace' / 'trial').mkdir(parents=True); (root / 'node_modules').mkdir()
        (root / '.workspace' / 'trial' / 'a.html').write_text('<p>x</p>', encoding='utf-8')
        (root / 'node_modules' / 'b.html').write_text('<p>x</p>', encoding='utf-8')
        (root / 'c.html').write_text('<p>x</p>', encoding='utf-8')
        if len(list(files([root / '.workspace' / 'trial']))) != 1: print('pointing straight at .workspace but nothing was checked'); ok = False
        if len(list(files([root]))) != 1: print('scanning from the root must skip .workspace and node_modules'); ok = False
    for bad in ('http://127.0.0.1/', 'http://169.254.169.254/latest/', 'http://localhost:8080/', 'http://10.0.0.5/'):
        try: fetch(bad); print('internal host was reachable:', bad); ok = False
        except ValueError: pass
    try: PublicRedirect().redirect_request(None, None, 302, 'Found', {}, 'http://169.254.169.254/'); print('followed a redirect to an internal host'); ok = False
    except ValueError: pass
    print('self-test PASS' if ok else 'self-test FAIL')
    return 0 if ok else 1

def main():
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description='Scan UI source for AI-slop tells')
    ap.add_argument('paths', nargs='*'); ap.add_argument('--json', action='store_true')
    ap.add_argument('--min', default='P3', choices=LEVELS); ap.add_argument('--self-test', action='store_true')
    ap.add_argument('--url', action='append', default=[], help='web page to check (may repeat)')
    a = ap.parse_args()
    if a.self_test: return self_test()
    if not a.paths and not a.url: ap.error('give a file or folder path, or --url')
    found = []; n_url = 0
    for u in a.url:
        try: f, n = scan_url(u); found += f; n_url += n
        except Exception as e: print(f'Cannot load {u}: {e}'); return 2
    fl = list(files(a.paths))
    if not fl and not n_url:
        print('No UI files found to check (0 files checked = an error, not a pass) · check the path again'); return 2
    for f in fl:
        found += scan_text(f, f.read_text(encoding='utf-8', errors='replace'))
    shown = report(found, a.json, a.min)
    if not a.json: print(f'Checked {len(fl) + n_url} files')
    return 1 if any(f['level'] in ('P0', 'P1') and not f['kept'] for f in shown) else 0

if __name__ == '__main__':
    sys.exit(main())
