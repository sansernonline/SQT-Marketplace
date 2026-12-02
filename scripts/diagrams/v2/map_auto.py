"""แผนผัง plugin แนวใหม่ (map.png) ของทุก plugin → <โฟลเดอร์ html>/<plugin>-map.html

python scripts/diagrams/v2/map_auto.py <โฟลเดอร์ html>
1 รูป = 1 คำถาม: คำขอของผู้ใช้เข้ามาทางไหน ไปถึง agent ตัวไหน และ agent เปิด skill ตัวไหน
อ่านจาก data/<plugin>.json + labels/<plugin>.json · plugin ที่มี agent_groups ใน labels แสดงเป็นกลุ่ม (เช่น software-development 37 agent)
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(HERE))
from fig import C, Fig, e, figure, html_page  # noqa: E402
from textkit import tw, wrap  # noqa: E402

try:
    from palette import COLOR, emblem  # noqa: E402
except Exception:
    COLOR, emblem = {}, None

W = 864
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
warnings = []


def load(plugin):
    data = json.load(open(os.path.join(ROOT, "scripts", "diagrams", "data", f"{plugin}.json"), encoding="utf-8"))
    lp = os.path.join(ROOT, "scripts", "diagrams", "labels", f"{plugin}.json")
    labels = json.load(open(lp, encoding="utf-8")) if os.path.exists(lp) else {}
    return data, labels


def own_skills(a, core_skills):
    return [s for s in a["skills"] if s not in core_skills]


def names_lines(names, maxw, maxlines):
    """รายชื่อ agent ทีละชื่อเต็ม ๆ ไม่ตัดกลางชื่อ · เกินบรรทัดที่ให้ → ท้ายเขียน +N แทนการตัดชื่อ"""
    lines, cur, i = [], "", 0
    while i < len(names):
        cand = names[i] if not cur else cur + " · " + names[i]
        if tw(cand, 12.5) <= maxw or not cur:
            cur = cand
            i += 1
        elif len(lines) < maxlines - 1:
            lines.append(cur + " ·")
            cur = ""
        else:
            break
    lines.append(cur)
    if i < len(names):
        more = f" +{len(names) - i}"
        while tw(lines[-1] + more, 12.5) > maxw and " · " in lines[-1]:
            lines[-1] = lines[-1].rsplit(" · ", 1)[0]
            i -= 1
            more = f" +{len(names) - i}"
        lines[-1] += more
    return lines


def build(plugin):
    data, labels = load(plugin)
    is_su = plugin == "superuser"
    jobs = labels.get("agents", {})
    core_skills = set(load("superuser")[0]["core_skills"])
    su_agents = [a for a in load("superuser")[0]["agents"] if a["core"]]
    agents = data["agents"] if is_su else [a for a in data["agents"] if not a["core"]]
    n_pb = sum(not p["shared"] for p in data["playbooks"])
    n_shared = len(data["playbooks"]) - n_pb
    n_cmd = len(data["commands"])
    own = data["core_skills"] if is_su else data["skills"]
    f = Fig("m", W, 100, f"{plugin}: คำขอเข้าทางไหน ไปถึง agent ไหน และ agent เปิด skill ไหน")

    # --- แถวทางเข้า ---
    ents = [("พิมพ์ขอตรง ๆ", "เล่างานได้เลย", "พิมพ์งาน")]
    if n_cmd:
        ents.append(("สั่งด้วยคำสั่ง", f"มี {n_cmd} คำสั่ง (พิมพ์ / นำหน้า)", "สั่งคำสั่ง"))
    ents.append(("เรียก agent ตรง", "พูดชื่อ agent ได้เลย", "พูดชื่อ agent"))
    ew, eg = 200, 24
    ex0 = (W - (len(ents) * ew + (len(ents) - 1) * eg)) / 2
    lead_x, lead_w, lead_y = 172, 520, 130
    for i, (t, s, lab) in enumerate(ents):
        x = ex0 + i * (ew + eg)
        f.card(x, 0, ew, 62, t, [s], role="user")
        cx = x + ew / 2
        f.edge([(cx, 62), (cx, lead_y)], "n", lab, at=(cx + 8, 100), anchor="start", lsize=12.5)
    # --- หัวหน้าทีม ---
    desc = f"รับงาน เลือกจาก {n_pb} playbook" + (f" (+{n_shared} ของกลาง)" if n_shared else "") + " แล้วส่งงานให้ agent ตัวใหม่ทีละขั้น"
    lead_sub = wrap(desc, 12.5, lead_w - 36, 2)
    if data["cross"]:
        lead_sub.append("ส่งงานต่อให้ " + " · ".join(data["cross"]))
    lead_h = 22 + 21 + len(lead_sub) * 18 + 14
    f.card(lead_x, lead_y, lead_w, lead_h, f"{plugin} · หัวหน้าทีม", lead_sub, role="core", hero=True, tsize=15.5)
    y = lead_y + lead_h
    # --- agent ---
    groups = labels.get("agent_groups")
    cells = []
    if groups:
        have = {a["name"] for a in agents}
        for g, names in groups.items():
            names = [n for n in names if n in have]
            if names:
                cells.append((g, names_lines(names, 165, 3), f"{len(names)} agent", C["agent"]))
        unit = "กลุ่ม"
    else:
        for a in agents:
            sk = own_skills(a, core_skills)
            cells.append((a["name"], wrap(jobs.get(a["name"], ""), 12.5, 165, 2), f"{len(sk)} skill" if sk else "ใช้ skill กลาง", C["skill"]))
        unit = "ตัว"
    cols = 4 if len(cells) > 4 else max(len(cells), 1)
    pad, gap = 12, 12
    cw = (W - 2 * pad - (cols - 1) * gap) / cols
    ch = 22 + 21 + max((len(c[1]) for c in cells), default=1) * 17 + 24
    rows = -(-len(cells) // cols)
    fr_y = y + 44
    fr_h = 34 + rows * ch + (rows - 1) * gap + pad
    f.edge([(lead_x + lead_w / 2, y), (lead_x + lead_w / 2, fr_y)], "h", "ส่งใบสั่งงานทีละขั้น", at=(lead_x + lead_w / 2 + 10, y + 28), anchor="start")
    f.frame(0, fr_y, W, fr_h, f"agent {len(cells)} {unit}", "ตัวใหม่ทุกงาน · ไม่คุยกับผู้ใช้ตรง")
    for i, (t, sub, tail, tcolor) in enumerate(cells):
        r, c = divmod(i, cols)
        # แถวสุดท้ายไม่เต็มให้จัดกลาง
        inrow = cols if r < rows - 1 else len(cells) - r * cols
        x = pad + (cols - inrow) * (cw + gap) / 2 + c * (cw + gap)
        yy = fr_y + 34 + r * (ch + gap)
        tl = wrap(t, 14.5, cw - 36, 1)
        f.card(x, yy, cw, ch, tl, sub, role="agent")
        f.text(x + 18, yy + ch - 12, tail, size=12.5, color=tcolor, weight=600)
    y = fr_y + fr_h
    # --- skill ---
    gsk = labels.get("skill_groups")
    if gsk:
        ownset = set(own)
        parts = [f"{g} {len(set(x for x in ss if x in ownset))}" for g, ss in gsk.items() if any(x in ownset for x in ss)]
        placed = {x for ss in gsk.values() for x in ss}
        rest = len([x for x in own if x not in placed])
        if rest:
            warnings.append(f"{plugin}: skill {rest} ตัวยังไม่อยู่ใน skill_groups ของ labels/{plugin}.json")
            parts.append(f"ยังไม่จัดกลุ่ม {rest}")
        sk_sub = ["แบ่งตามหน้าที่ · skill ตัวเดียวอยู่ได้หลายกลุ่ม"] + wrap(" · ".join(parts), 12.5, (W if is_su else 528) - 62, 4)
    else:
        sk_sub = ["agent เปิดอ่านเมื่อถึงงานนั้น"]
    sk_w = W if is_su else 528
    sk_h = 22 + 21 + len(sk_sub) * 18 + 16
    sy = y + 56
    f.edge([(W / 2 if is_su else sk_w / 2, y), (W / 2 if is_su else sk_w / 2, sy)], "n", "เปิด skill ก่อนลงมือ", at=((W / 2 if is_su else sk_w / 2) + 10, y + 34), anchor="start")
    f.store(0, sy, sk_w, sk_h, f"skill {'กลางของทุก plugin' if is_su else 'ของ plugin นี้'} {len(own)} ตัว", sk_sub)
    if not is_su:
        cs = [f"skill {len(data['core_skills'])} · agent {len(su_agents)}", "ใช้ร่วมทุก plugin"]
        f.store(584, sy, 280, sk_h, "ของกลางจาก superuser", cs)
        f.edge([(sk_w, sy + sk_h / 2), (584, sy + sk_h / 2)], "s", "ใช้ด้วย", at=((sk_w + 584) / 2, sy + sk_h / 2 - 8), lsize=12)
    f.h = sy + sk_h + 4
    stats = [f"agent {len(agents)}", f"skill {len(own)}"] + ([f"skill กลาง {len(data['core_skills'])}"] if not is_su else []) \
        + ([f"คำสั่ง {n_cmd}"] if n_cmd else []) + [f"playbook {n_pb}" + (f" (+{n_shared} ของกลาง)" if n_shared else "")]
    color = COLOR.get(plugin, "#1E3A8A")
    icon = emblem(plugin, 22).replace('<img ', '<img style="vertical-align:-6px;margin-right:6px" ') if emblem else ""
    kicker = f'{icon}<b style="color:{color}">{e(plugin)}</b> · ' + e(" · ".join(stats)) + f" · v{e(data['version'])}"
    look = labels.get("tagline", "")
    return html_page(plugin, look, figure(f), ["user", "core", "agent", "skill", "solid"], kicker,
                     "SQT-Marketplace · scripts/diagrams/v2/map_auto.py", f"ข้อมูลจาก plugins/{plugin}/")


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    n = 0
    for fp in sorted(glob.glob(os.path.join(ROOT, "scripts", "diagrams", "data", "*.json"))):
        plugin = os.path.basename(fp)[:-5]
        open(os.path.join(out, f"{plugin}-map.html"), "w", encoding="utf-8").write(build(plugin))
        n += 1
    print(n, "html →", out)
    for w in warnings:
        print("เตือน:", w)
