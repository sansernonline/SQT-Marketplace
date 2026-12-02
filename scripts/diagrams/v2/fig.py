"""ตัววาดรูปแบบใหม่ (SVG เขียนด้วยมือ · 1 รูป 1 ข้อสรุป · ทุกเส้นมีป้าย) ใช้ร่วมกันโดย flow_superuser · pb_superuser · pb_auto

Fig = ผืนวาด (node · store · edge · diamond · frame · pill) · html_page = หน้า HTML 960 px ที่ render.py ถ่ายเป็น PNG
สีและฟอนต์ตามชุดรูปของ repo (Anuphan · Bai Jamjuree · ลายจุด) · วงเล็บสีตามผู้ลงมือ: ผู้ใช้ม่วง · หัวหน้าทีมกรมท่า · agent ฟ้า · ด่านส้ม
"""
import html
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
C = dict(bg="#F6F8FA", ink="#1A2233", ink2="#425066", ink3="#5F6B7E", line="#7C8AA0", rule="#D5DCE5",
         user="#8B5CF6", agent="#2B7FFF", core="#1E3A8A", gate="#EA580C", hook="#475569", skill="#0E8F80")
ICONS = {
    "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "bot": '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    "file": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "hand": '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
}
FONT = "Anuphan, 'Noto Sans Thai', sans-serif"


def e(s):
    return html.escape(str(s), quote=True)


class Fig:
    """SVG ที่วาดด้วยมือ · ทุก id ขึ้นต้นด้วย pid เพื่อไม่ชนกันเมื่อหน้าเดียวมีหลายรูป"""

    def __init__(self, pid, w, h, aria):
        self.p, self.w, self.h, self.aria, self.out = pid, w, h, aria, []

    def add(self, s):
        self.out.append(s)

    def text(self, x, y, lines, size=13, color=None, weight=400, anchor="start", halo=False, lh=1.5):
        if isinstance(lines, str):
            lines = [lines]
        h = f' paint-order="stroke" stroke="{C["bg"]}" stroke-width="6" stroke-linejoin="round"' if halo else ""
        spans = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else size * lh:.1f}">{e(t)}</tspan>' for i, t in enumerate(lines))
        self.add(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color or C["ink3"]}" font-weight="{weight}" text-anchor="{anchor}"{h}>{spans}</text>')

    def node(self, x, y, w, h, title, sub=(), role="agent", icon=None, hero=False, dashed=False, center=False, tsize=15):
        p = self.p
        fill = f"url(#{p}-hero)" if hero else ("none" if dashed else "#fff")
        stroke = "none" if hero else (C["line"] if dashed else C["rule"])
        dash = ' stroke-dasharray="5 4"' if dashed else ""
        shadow = "" if dashed else f' filter="url(#{p}-{"shh" if hero else "sh"})"'
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}" stroke="{stroke}"{dash}{shadow}/>')
        if not hero and not dashed:
            self.add(f'<path d="M{x + 12} {y}h-0a12 12 0 0 0-12 12v{h - 24}a12 12 0 0 0 12 12" fill="none" stroke="{C[role]}" stroke-width="4"/>')
        tx = x + 18
        if icon:
            cy = y + h / 2
            chip = "rgba(255,255,255,.18)" if hero else C[role]
            self.add(f'<circle cx="{x + 34}" cy="{cy}" r="17" fill="{chip}"/>')
            self.add(f'<use href="#{p}-i-{icon}" x="{x + 24}" y="{cy - 10}" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')
            tx = x + 62
        anchor = "start"
        if center:
            tx, anchor = x + w / 2, "middle"
        block = tsize * 1.4 + len(sub) * 13 * 1.5
        ty = y + (h - block) / 2 + tsize * 1.02
        tc = "#fff" if hero else (C["ink3"] if dashed else C["ink"])
        sc = "rgba(255,255,255,.82)" if hero else C["ink3"]
        self.text(tx, round(ty, 1), title, size=tsize, color=tc, weight=600, anchor=anchor)
        if sub:
            self.text(tx, round(ty + tsize * 1.4 + 1, 1), list(sub), size=13, color=sc, anchor=anchor)

    def card(self, x, y, w, h, title, subs=(), role="agent", hero=False, dashed=False, tsize=14.5, pad=18, sub_color=None):
        """กล่องที่ข้อความจัดมาแล้ว (title · subs เป็นรายการบรรทัด) · ผู้เรียกตัดคำและคำนวณ h เอง"""
        self.node(x, y, w, h, "", (), role=role, hero=hero, dashed=dashed)
        tc = "#fff" if hero else (C["ink3"] if dashed else C["ink"])
        sc = "rgba(255,255,255,.85)" if hero else (sub_color or C["ink3"])
        self.text(x + pad, y + 8 + tsize * 1.1, title, size=tsize, color=tc, weight=600, lh=1.4)
        n = len(title) if isinstance(title, list) else 1
        if subs:
            self.text(x + pad, y + 8 + tsize * 1.1 + tsize * 1.4 * (n - 1) + 20, list(subs), size=12.5, color=sc, lh=1.4)

    def image(self, href, x, y, w, h):
        self.add(f'<image href="{href}" x="{x}" y="{y}" width="{w}" height="{h}"/>')

    def store(self, x, y, w, h, title, sub=(), role="hook"):
        """ไฟล์ · มุมพับขวาบน"""
        f = 14
        self.add(f'<path d="M{x + 10} {y}H{x + w - f}L{x + w} {y + f}V{y + h - 10}a10 10 0 0 1-10 10H{x + 10}a10 10 0 0 1-10-10V{y + 10}a10 10 0 0 1 10-10Z" fill="#fff" stroke="{C["rule"]}" filter="url(#{self.p}-sh)"/>')
        self.add(f'<path d="M{x + w - f} {y}V{y + f}H{x + w}" fill="#EEF2F6" stroke="{C["rule"]}"/>')
        self.add(f'<use href="#{self.p}-i-file" x="{x + 14}" y="{y + h / 2 - 9}" width="18" height="18" fill="none" stroke="{C[role]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')
        block = 15 * 1.4 + len(sub) * 13 * 1.5
        ty = y + (h - block) / 2 + 15.3
        self.text(x + 42, round(ty, 1), title, size=14.5, color=C["ink"], weight=600)
        if sub:
            self.text(x + 42, round(ty + 22, 1), list(sub), size=13)

    def edge(self, pts, kind="n", label=None, at=None, anchor="middle", lsize=13, lcolor=None, cross=None, head=True):
        col = {"n": C["line"], "h": C["agent"], "g": C["gate"], "s": "#AEB8C6"}[kind]
        dash = ' stroke-dasharray="6 5"' if kind in ("g", "s") else ""
        mk = f' marker-end="url(#{self.p}-m{kind})"' if head else ""
        wdt = 2.2 if kind == "h" else 1.7
        pl = " ".join(f"{a},{b}" for a, b in pts)
        self.add(f'<polyline points="{pl}" fill="none" stroke="{col}" stroke-width="{wdt}" stroke-linejoin="round"{dash}{mk}/>')
        if cross:
            cx, cy = cross
            self.add(f'<circle cx="{cx}" cy="{cy}" r="10" fill="#fff" stroke="{C["gate"]}" stroke-width="1.7"/>'
                     f'<path d="M{cx - 4} {cy - 4}l8 8M{cx + 4} {cy - 4}l-8 8" stroke="{C["gate"]}" stroke-width="2" stroke-linecap="round"/>')
        if label:
            lc = lcolor or {"h": C["core"], "g": "#B4440A"}.get(kind, C["ink2"])
            self.text(at[0], at[1], label, size=lsize, color=lc, anchor=anchor, halo=True)

    def pill(self, cx, cy, w, label, color=None, h=26, size=12.5):
        self.add(f'<rect x="{cx - w / 2}" y="{cy - h / 2}" width="{w}" height="{h}" rx="{h / 2}" fill="#fff" stroke="{color or C["line"]}"/>')
        self.text(cx, cy + size * 0.36, label, size=size, color=C["ink2"], anchor="middle")

    def diamond(self, cx, cy, hw, hh, label):
        self.add(f'<path d="M{cx} {cy - hh}L{cx + hw} {cy}L{cx} {cy + hh}L{cx - hw} {cy}Z" fill="#fff" stroke="{C["core"]}" stroke-width="1.6" filter="url(#{self.p}-sh)"/>')
        self.text(cx, cy + 5, label, size=14, color=C["ink"], weight=600, anchor="middle")

    def frame(self, x, y, w, h, tab, note=""):
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="rgba(43,127,255,.035)" stroke="{C["agent"]}" stroke-opacity=".55" stroke-dasharray="4 4"/>')
        tw = 14 + len(tab) * 7.2
        self.add(f'<path d="M{x} {y + 10}a10 10 0 0 1 10-10H{x + tw}v18a6 6 0 0 1-6 6H{x}Z" fill="{C["agent"]}"/>')
        self.text(x + 10, y + 17, tab, size=12.5, color="#fff", weight=600)
        if note:
            self.text(x + tw + 10, y + 17, note, size=12.5, color=C["core"])

    def gatechip(self, cx, cy, r=13):
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{C["gate"]}"/>'
                 f'<use href="#{self.p}-i-shield" x="{cx - 8}" y="{cy - 8}" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>')

    def svg(self):
        p = self.p
        marks = "".join(
            f'<marker id="{p}-m{k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" fill="{col}"/></marker>'
            for k, col in (("n", C["line"]), ("h", C["agent"]), ("g", C["gate"]), ("s", "#AEB8C6")))
        icons = "".join(f'<symbol id="{p}-i-{k}" viewBox="0 0 24 24">{v}</symbol>' for k, v in ICONS.items())
        defs = (f'<defs>{marks}{icons}'
                f'<linearGradient id="{p}-hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B6FE0"/><stop offset="1" stop-color="#1E3A8A"/></linearGradient>'
                f'<filter id="{p}-sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0F172A" flood-opacity=".09"/></filter>'
                f'<filter id="{p}-shh" x="-10%" y="-20%" width="120%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#1E3A8A" flood-opacity=".28"/></filter>'
                f'</defs>')
        return (f'<svg viewBox="0 0 {self.w} {self.h}" role="img" aria-label="{e(self.aria)}" font-family="{FONT}" xmlns="http://www.w3.org/2000/svg">'
                + defs + "".join(self.out) + "</svg>")



PAGE = """<!doctype html><html lang="th"><head><meta charset="utf-8"><title>{title}</title><style>
body{{margin:0;background:#fff;font-family:Anuphan,"Noto Sans Thai",sans-serif;color:#1A2233;-webkit-font-smoothing:antialiased}}
#sheet{{width:960px;box-sizing:border-box;padding:44px 48px 34px;background-color:#F6F8FA;background-image:radial-gradient(#D3DAE3 1px,transparent 1.3px);background-size:22px 22px}}
.kicker{{font-size:14px;color:#5F6B7E}} .kicker b{{color:#1E3A8A;font-weight:600}}
h1{{font-family:"Bai Jamjuree",Anuphan,sans-serif;font-size:34px;line-height:1.35;font-weight:600;margin:6px 0 10px;letter-spacing:-.005em}}
.look{{font-size:16px;color:#425066;line-height:1.65;margin:0 0 30px;padding:2px 0 2px 14px;border-left:3px solid #2B7FFF}}
figure{{margin:0}} figure svg{{display:block;width:100%;height:auto;overflow:visible}}
figcaption{{margin-top:24px;font-size:15px;line-height:1.75;color:#425066}}
.panel{{font-family:"Bai Jamjuree",Anuphan,sans-serif;font-weight:600;font-size:19px;margin:0 0 16px;color:#1A2233}}
.gap{{height:40px}}
.legend{{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:22px;padding-top:16px;border-top:1px solid #E1E6EC;font-size:13.5px;color:#5F6B7E}}
.legend span{{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}} .legend svg{{flex:none}}
.foot{{display:flex;justify-content:space-between;margin-top:12px;font-size:12.5px;color:#8792A3}}
</style></head><body><div id="sheet">
<div class="kicker">{kicker}</div>
<h1>{title}</h1>
<p class="look">{look}</p>
{body}
<div class="legend">{legend}</div>
<div class="foot"><span>{foot_l}</span><span>{foot_r}</span></div>
</div></body></html>"""

SW = {
    "user": ("dot", C["user"], "ผู้ใช้"), "core": ("dot", C["core"], "หัวหน้าทีม"), "agent": ("dot", C["agent"], "ลูกทีม · agent"),
    "hook": ("dot", C["hook"], "hook · ไฟล์"), "gate": ("dot", C["gate"], "ด่าน · รออนุมัติ"),
    "solid": ("line", C["line"], "เส้นทึบ = ส่งของจริง ป้ายบนเส้นบอกว่าส่งอะไร"), "hero": ("line", C["agent"], "เส้นน้ำเงิน = ทางหลักของรูป"),
    "blocked": ("block", C["gate"], "เส้นประส้มมีกากบาท = ทางที่ถูกกันหรือไม่มีอยู่จริง"),
    "dashed": ("dash", "#AEB8C6", "เส้นประเทา = อ่านหรือวนซ้ำ ไม่ได้ส่งของใหม่"),
    "gated": ("dash", C["gate"], "เส้นประส้มไม่มีกากบาท = ทางที่รอผู้ใช้หรือถูกกัน"),
    "skill": ("dot", C["skill"], "จำนวน skill ที่ agent เปิดใช้"),
    "exit": ("dash", "#AEB8C6", "เส้นประเทา = ทางออก hook ไม่ทำอะไรต่อ"),
    "mate": ("dot", C["hook"], "ผู้ร่วมทีม (คน)"),
    "off": ("off", C["line"], "กรอบประ = ปิดอยู่ตั้งต้น"), "gatebar": ("bar", C["gate"], "แถบส้ม = ด่านที่กันไม่ให้ทำต่อ"),
}


def sw(key):
    kind, col, label = SW[key]
    g = {"dot": f'<circle cx="7" cy="7" r="6" fill="{col}"/>',
         "line": f'<line x1="0" y1="7" x2="26" y2="7" stroke="{col}" stroke-width="2.2"/>',
         "block": f'<line x1="0" y1="7" x2="26" y2="7" stroke="{col}" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="13" cy="7" r="5.5" fill="#fff" stroke="{col}"/>',
         "dash": f'<line x1="0" y1="7" x2="26" y2="7" stroke="{col}" stroke-width="1.8" stroke-dasharray="5 4"/>',
         "off": f'<rect x="1" y="1" width="24" height="12" rx="4" fill="none" stroke="{col}" stroke-dasharray="3 2"/>',
         "bar": f'<rect x="1" y="1" width="24" height="12" rx="3" fill="#fff" stroke="#D5DCE5"/><rect x="1" y="1" width="4" height="12" fill="{col}"/>'}[kind]
    w = 14 if kind == "dot" else 26
    return f'<span><svg width="{w}" height="14" viewBox="0 0 {w} 14" aria-hidden="true">{g}</svg>{e(label)}</span>'




def plugin_version(plugin="superuser"):
    path = os.path.join(ROOT, "plugins", plugin, ".claude-plugin", "plugin.json")
    return json.load(open(path, encoding="utf-8"))["version"]


def used_keys(body, legend):
    """คำอธิบายสีเอาเฉพาะที่ปรากฏในรูปจริง (ไม่นับ <defs>) · เส้นประส้มไม่มีกากบาทใช้ป้าย gated แทน blocked"""
    shown = re.sub(r"<defs>.*?</defs>", "", body, flags=re.S)
    cross = "l8 8M" in shown
    dashed_gate = 'stroke="%s"' % C["gate"] in shown and 'stroke-dasharray="6 5"' in shown
    out = []
    for k in legend:
        if k in ("user", "core", "agent", "gate", "hook", "skill") and C[k] not in shown:
            continue
        if k == "solid" and C["line"] not in shown:
            continue
        if k == "hero" and 'stroke="%s" stroke-width="2.2"' % C["agent"] not in shown:
            continue
        if k in ("dashed", "exit") and "#AEB8C6" not in shown:
            continue
        if k in ("blocked", "gated"):
            continue
        out.append(k)
    n_dash = len(re.findall(r'<[^>]*stroke="%s"[^>]*stroke-dasharray="6 5"' % C["gate"], shown))         + len(re.findall(r'<[^>]*stroke-dasharray="6 5"[^>]*stroke="%s"' % C["gate"], shown))
    n_cross = shown.count("l8 8M")
    if cross:
        out.append("blocked")
    if dashed_gate and (not cross or n_dash > n_cross):
        out.append("gated")
    return out


def html_page(title, look, body, legend, kicker, foot_l, foot_r):
    """หน้า HTML เต็มหน้า · body = ส่วน <figure> ที่ประกอบแล้ว · legend = รายการกุญแจของ SW"""
    return PAGE.format(title=e(title), look=e(look), body=body, legend="".join(sw(k) for k in used_keys(body, legend)),
                       kicker=kicker, foot_l=e(foot_l), foot_r=e(foot_r))


def nobreak(s):
    """ชื่อภาษาอังกฤษที่มีขีด (live-seller) ไม่ให้ขึ้นบรรทัดใหม่กลางชื่อ"""
    return re.sub(r"[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)+", lambda m: f'<span style="white-space:nowrap">{m.group(0)}</span>', s)


def figure(fig, caption="", panel=""):
    return ("<figure>" + (f'<div class="panel">{e(panel)}</div>' if panel else "") + fig.svg()
            + (f"<figcaption>{nobreak(e(caption))}</figcaption>" if caption else "") + "</figure>")

