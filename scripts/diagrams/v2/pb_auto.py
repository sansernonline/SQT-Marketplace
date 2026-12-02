"""รูป playbook แนวใหม่ของทุก plugin (สร้างอัตโนมัติจาก data/ + labels/) → <โฟลเดอร์ html>/<plugin>-pb-<playbook>.html

python scripts/diagrams/v2/pb_auto.py <โฟลเดอร์ html>
จัดหน้า: เลนตามผู้ลงมือ (หัวหน้าทีม · agent · ผู้ใช้ มีเท่าที่ playbook ใช้) · 1 ขั้น 1 กล่อง เรียงบนลงล่าง ·
ย้ายเลนมีป้ายบนเส้น (สั่งงาน · รายงานกลับ · ผู้ใช้ตอบ) · ขั้นรออนุมัติเป็นกล่องประส้มกับเส้นประ · ช่วง (phase) เป็นกรอบน้ำเงิน ·
ปลายทาง = กล่องเกณฑ์จบ · playbook ที่วาดเองใน pb_superuser.py ข้าม · playbook shared (ใช้ของ superuser) ข้าม
ช่อง when · done · steps · phases ใน labels (ภาษาไทย) ใช้ก่อน ไม่มีจึงถอยไปใช้ข้อความในไฟล์
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(HERE))
from fig import C, Fig, e, figure, html_page, plugin_version  # noqa: E402
from pb_superuser import HAND_DRAWN  # noqa: E402

try:
    from palette import COLOR  # noqa: E402
except Exception:  # สีประจำ plugin ใช้แค่ตัวเลขในป้ายหัว · ไม่มีก็ไม่เสียรูป
    COLOR = {}

W = 864
GAP = 36          # ช่องว่างแนวตั้งระหว่างกล่อง · ไว้ป้ายบนเส้น
LANE_GAP = 24
LEAD = "ผู้ลงมือ"
LANE_NAME = {"core": ("หัวหน้าทีม", "สั่ง · ตรวจ · ตอบ"), "agent": ("ลูกทีม", "agent ตัวใหม่ต่อชิ้น"), "user": ("ผู้ใช้", "ตัดสิน · อนุมัติ")}
LANE_ICON = {"core": "users", "agent": "bot", "user": "user"}
HANDOFF = {("core", "agent"): "สั่งงาน", ("agent", "core"): "รายงานกลับ", ("core", "user"): "ขอให้ผู้ใช้ตอบ", ("user", "core"): "ผู้ใช้ตอบ",
           ("agent", "user"): "ส่งให้ผู้ใช้", ("user", "agent"): "ส่งต่อ"}
warnings = []

COMBINING = set(range(0x0E30, 0x0E3B)) | {0x0E45} | set(range(0x0E47, 0x0E4F))
LEADING = set(range(0x0E40, 0x0E45))


def tw(s, size):
    """ความกว้างโดยประมาณ (px) · สระบน-ล่างและวรรณยุกต์ไม่กินที่"""
    n = sum(0 if ord(ch) in COMBINING and ord(ch) not in (0x0E30, 0x0E32, 0x0E33, 0x0E45) else (1.0 if ord(ch) > 0x2000 or ch.isalpha() and ord(ch) > 0x0E00 else 0.58) for ch in s)
    return n * size * 0.56


def cut_at(s, size, maxw):
    """ตำแหน่งตัดที่ไม่เกิน maxw · ชอบช่องว่าง · ไม่ตัดกลางสระ"""
    i = 0
    while i < len(s) and tw(s[:i + 1], size) <= maxw:
        i += 1
    if i >= len(s):
        return len(s)
    sp = s.rfind(" ", 0, i + 1)
    if sp > i * 0.45:
        return sp
    while i > 1 and (ord(s[i]) in COMBINING or ord(s[i - 1]) in LEADING):
        i -= 1
    return max(i, 1)


def wrap(s, size, maxw, maxlines):
    lines = []
    s = s.strip()
    while s and len(lines) < maxlines:
        k = cut_at(s, size, maxw)
        lines.append(s[:k].rstrip())
        s = s[k:].lstrip()
    if s:  # ยังเหลือ → ตัดท้ายบรรทัดสุดท้ายแล้วใส่ …
        last = lines[-1]
        while last and tw(last + "…", size) > maxw:
            last = last[:-1]
        lines[-1] = last.rstrip(" ·—,") + "…"
    return lines


def clean(text):
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"(?:^|\s)-{3,}(?=\s|$)", " ", text)
    return re.sub(r"\s+", " ", re.sub(r"`|\*\*", "", text)).strip()


def done_text(raw):
    """เกณฑ์จบจากไฟล์: ย่อหน้าแรก · แม่แบบที่เว้นช่องกรอกเปลี่ยนเป็นชื่อช่อง"""
    raw = re.split(r"\n\s*(?:---|\n)", raw.strip())[0]
    text = clean(raw)
    labels = re.findall(r"([^\s·:]+):\s*(?:…|<)", text)
    return f"รายงาน {len(labels)} บรรทัด: " + " · ".join(labels) if labels else text


def lane_of(s):
    who = s["who"] or {}
    if s["approval"]:
        return "user"
    if who.get("agents"):
        return "agent"
    if who.get("user") and not who.get("lead"):
        return "user"
    return "core"


def step_title(s):
    return clean(s["text"].rpartition(" · ใคร:")[0] or s["text"])


def sub_line(s):
    who = s["who"] or {}
    if s["playbooks"]:
        return "ต่อ → " + " · ".join(s["playbooks"])
    if who.get("agents"):
        return " · ".join(who["agents"])
    if s["skills"]:
        return "skill: " + " · ".join(s["skills"])
    return ""


def build(plugin, p, lab, version):
    steps = p["steps"]
    titles = lab.get("steps") or []
    if len(titles) != len(steps):
        warnings.append(f"{plugin}/{p['name']}: labels มี {len(titles)} ขั้น แต่ไฟล์จริงมี {len(steps)} — ใช้ข้อความจริงตัดสั้น")
        titles = [step_title(s) for s in steps]
    lanes = [k for k in ("core", "agent", "user") if any(lane_of(s) == k for s in steps)] or ["core"]
    if len(lanes) == 1:
        lane_w, x0 = 520, (W - 520) / 2
        xs = {lanes[0]: x0}
    else:
        lane_w = (W - LANE_GAP * (len(lanes) - 1)) / len(lanes)
        xs = {k: i * (lane_w + LANE_GAP) for i, k in enumerate(lanes)}
    tmax = lane_w - 44  # กว้างข้อความในกล่อง (เว้นแถบสีกับเลขขั้น)
    f = Fig("p", W, 100, f"{p['title']}: {len(steps)} ขั้น")
    # --- จัดตำแหน่ง ---
    y = 100
    pos = []
    last_phase = None
    frames = []
    for i, (s, t) in enumerate(zip(steps, titles)):
        ph = s.get("phase") or None
        if ph != last_phase:
            if frames and frames[-1][3] is None:
                frames[-1][3] = y - GAP / 2 + 6
                y += 10
            if ph:
                y += 14
                frames.append([ph, y - 34, None, None])
        last_phase = ph
        tl = wrap(t, 14.5, tmax, 2)
        sb = wrap(sub_line(s), 12, tmax, 1)
        h = 22 + 21 * len(tl) + (18 * len(sb)) + 8
        pos.append((y, h, tl, sb))
        y += h + GAP
    if frames and frames[-1][3] is None:
        frames[-1][3] = y - GAP + 14
        y += 12
    done = wrap(clean(lab.get("done") or "") or done_text(p["done"]), 13, W - 60, 3)
    done_h = 26 + 22 + 20 * len(done) + 6
    total = y + done_h
    f.h = total + 4
    # --- วาด: หัวเลน → กรอบช่วง → เส้นเลน → เส้นเชื่อม → กล่อง → ปลายทาง ---
    agent_names = sorted({a for s in steps for a in (s["who"] or {}).get("agents", [])})
    for k in lanes:
        title, sub = LANE_NAME[k]
        if k == "agent" and agent_names:
            sub = " · ".join(agent_names[:2]) + (f" +{len(agent_names) - 2}" if len(agent_names) > 2 else "")
        f.node(xs[k], 0, lane_w, 60, title, [sub], role=k, hero=(k == "core"), center=True)
        f.add(f'<line x1="{xs[k] + lane_w / 2}" y1="60" x2="{xs[k] + lane_w / 2}" y2="{total - done_h}" stroke="#C3CCD8" stroke-width="1.5" stroke-dasharray="3 5"/>')
    for ph, top, _, bot in frames:
        f.frame(0, top, W, bot - top, "ช่วง", clean(lab.get("phases", {}).get(ph, ph)))
    cx = lambda k: xs[k] + lane_w / 2
    for i in range(len(steps) - 1):
        a, b = steps[i], steps[i + 1]
        ya, yb = pos[i][0] + pos[i][1], pos[i + 1][0]
        ka, kb = lane_of(a), lane_of(b)
        kind = "g" if b["approval"] else "n"
        if ka == kb:
            f.edge([(cx(ka), ya), (cx(kb), yb)], kind)
        else:
            mid = ya + (yb - ya) / 2
            label = "รอผู้ใช้อนุมัติ" if b["approval"] else HANDOFF.get((ka, kb), "")
            f.edge([(cx(ka), ya), (cx(ka), mid), (cx(kb), mid), (cx(kb), yb)], kind, label,
                   at=((cx(ka) + cx(kb)) / 2, mid - 5))
    for i, (s, (y0, h, tl, sb)) in enumerate(zip(steps, pos)):
        k = lane_of(s)
        gate = s["approval"]
        x = xs[k]
        f.node(x, y0, lane_w, h, "", (), role="gate" if gate else k)
        f.text(x + 18, y0 + 26, tl, size=14.5, color=C["ink"], weight=600, lh=1.45)
        if sb:
            f.text(x + 18, y0 + 26 + 21 * (len(tl) - 1) + 20, sb, size=12, color=C["ink3"])
        f.add(f'<circle cx="{x + 4}" cy="{y0 + 4}" r="11" fill="#fff" stroke="{C["gate"] if gate else C[k]}" stroke-width="1.6"/>')
        f.text(x + 4, y0 + 8.5, str(s["n"]), size=12, color=C["ink"], weight=600, anchor="middle")
        if gate:
            f.gatechip(x + lane_w - 16, y0 + 16, 11)
    # ปลายทาง
    dy = total - done_h
    lastk = lane_of(steps[-1])
    f.edge([(cx(lastk), pos[-1][0] + pos[-1][1]), (cx(lastk), dy)], "h")
    f.add(f'<rect x="0" y="{dy}" width="{W}" height="{done_h}" rx="12" fill="url(#p-hero)" filter="url(#p-shh)"/>')
    f.text(24, dy + 28, "จบเมื่อ", size=15, color="#fff", weight=600)
    f.text(24, dy + 28 + 22, done, size=13, color="rgba(255,255,255,.9)", lh=1.55)
    # --- หน้า ---
    gates = sum(1 for s in steps if s["approval"])
    roles = list(lanes) + (["gate"] if gates else [])
    legend = roles + ["solid"]
    skills = []
    for s in steps:
        skills += [k for k in s["skills"] if k not in skills]
    cap = f"{len(steps)} ขั้น" + (f" · รอผู้ใช้อนุมัติ {gates} ขั้น" if gates else "") + (f" · skill ที่ใช้: {' · '.join(skills)}" if skills else "")
    when = clean(lab.get("when") or p["when"])
    title = lab.get("short") or p["title"]
    color = COLOR.get(plugin)
    kicker = (f'<b{" style=color:" + color if color else ""}>{e(plugin)}</b> · playbook {e(p["name"])}')
    look = "ใช้เมื่อ: " + (when if len(when) <= 150 else when[:cut_at(when, 16, 780)].rstrip(" ·,") + "…")
    return html_page(title, look,
                     figure(f, cap), legend, kicker, f"SQT-Marketplace · plugins/{plugin}",
                     f"ข้อมูลจาก references/playbook-{p['name']}.md รุ่น {version}")


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    root = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
    count = {}
    for fpath in sorted(glob.glob(os.path.join(root, "scripts", "diagrams", "data", "*.json"))):
        plugin = os.path.basename(fpath)[:-5]
        data = json.load(open(fpath, encoding="utf-8"))
        lp = os.path.join(root, "scripts", "diagrams", "labels", f"{plugin}.json")
        labels = json.load(open(lp, encoding="utf-8")) if os.path.exists(lp) else {}
        version = plugin_version(plugin)
        for p in data["playbooks"]:
            if p["shared"] or (plugin == "superuser" and p["name"] in HAND_DRAWN):
                continue
            html = build(plugin, p, labels.get("playbooks", {}).get(p["name"], {}), version)
            open(os.path.join(out, f"{plugin}-pb-{p['name']}.html"), "w", encoding="utf-8").write(html)
            count[plugin] = count.get(plugin, 0) + 1
    print(sum(count.values()), "html →", out, count)
    for w in warnings:
        print("เตือน:", w)
