"""SuperUser 6 รูป flow แนวใหม่ (วาดกลไก · ป้ายบนทุกเส้น) ของแกนและของ plugin สาขาทุกตัว
→ <โฟลเดอร์ html>/superuser-<plugin>-flow-<k>-<ชื่อ>.html (แกน = superuser-core-...)

python scripts/diagrams/v2/flow_superuser.py <โฟลเดอร์ html>
ข้อมูลของแกน: plugins/superuser: SKILL.md · references/autonomy.md · modules.md · lead-playbook.md · dispatch.md · hooks.json
ของสาขา: รูปโครงเดียวกัน ต่างที่รายการสิ่งที่ต้องรออนุมัติ · ชื่อ agent · เกณฑ์ตรวจ และข้อความใต้รูป (จาก flow/figdata.py กับ data/<plugin>.json)
make.py เรียกเอง · render.py ถ่ายเป็น PNG ลง docs/plugins/<plugin>/flow/
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "flow"))
from fig import C, Fig, e, figure, html_page, plugin_version  # noqa: E402
from figdata import P  # noqa: E402
from textkit import wrap  # noqa: E402

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
VERSION = plugin_version()
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PLUGINS = ["superuser", "e-commerce", "graphic-design", "personal-life", "software-development", "trading-finance"]
# ค่าของ plugin ที่กำลังวาด · main() ตั้งใหม่ทุกรอบ · แกน (superuser) ใช้ข้อความมาตรฐานเดิมของรูป
CTX = {"plugin": "superuser", "title": "วิธีทำงานของหัวหน้าทีม", "version": VERSION, "agent_hint": "ตัวใหม่ทุกงาน",
       "gate_lines": ["เทียบเกณฑ์ 3 ข้อ", "จริง · ตรงเป้า · พร้อมใช้"],
       "appr_lines": ["ส่งในนามผู้ใช้ · โพสต์", "จ่าย · โอนเงิน", "ลบไฟล์หรือข้อมูลจริง", "แก้ค่าในบัญชีจริง", "ใส่รหัสผ่าน · บัตร"], "extra": {}}


def plain(t):
    return t.replace("<br>", " · ").replace("<code>", "").replace("</code>", "")


def set_context(plugin):
    """ค่าเฉพาะสาขา: ชื่อ agent · เกณฑ์ตรวจ · รายการรออนุมัติ · ข้อความใต้รูป"""
    CTX["plugin"] = plugin
    if plugin == "superuser":
        CTX.update(title="วิธีทำงานของหัวหน้าทีม", version=VERSION, agent_hint="ตัวใหม่ทุกงาน", extra={},
                   gate_lines=["เทียบเกณฑ์ 3 ข้อ", "จริง · ตรงเป้า · พร้อมใช้"],
                   appr_lines=["ส่งในนามผู้ใช้ · โพสต์", "จ่าย · โอนเงิน", "ลบไฟล์หรือข้อมูลจริง", "แก้ค่าในบัญชีจริง", "ใส่รหัสผ่าน · บัตร"])
        return
    d = P[plugin]
    data = json.load(open(os.path.join(ROOT, "scripts", "diagrams", "data", f"{plugin}.json"), encoding="utf-8"))
    names = [a["name"] for a in data["agents"] if not a["core"]]
    crit = [plain(x) for x in d["loop"][3].split("<br>") if x.strip()]
    ex = {1: f"ของที่ผู้ใช้ส่งในสาขานี้: {d['inputs'][0][1]} · แหล่งที่หัวหน้าอ่านจริง: {d['src_note']}",
          2: f"งานใหญ่ในสาขานี้ เช่น {d['big']}",
          3: (f"ลูกทีมในสาขานี้: {plain(d['loop'][2])} · " if d["loop"][2] else "") + f"ผู้ตรวจเทียบกับ {plain(d['loop'][3])}",
          4: f"ทำเลยในสาขานี้: {plain(d['d1'])} · ไม่เดา: {plain(d['d2'])}" + (f" · หยุดทันที: {d['stop']}" if d.get("stop") else "")
             + f" · ที่ต้องรออนุมัติ: {plain(d['o4'][0])}"}
    if d.get("gloss"):
        ex[5] = "คำที่ใช้ในสาขานี้: " + " · ".join(f"{k} = {v}" for k, v in d["gloss"])
    CTX.update(title=d["title"], version=plugin_version(plugin), extra=ex,
               agent_hint=f"เช่น {names[0]}" if names else "ตัวใหม่ทุกงาน",
               gate_lines=["เทียบเกณฑ์ของสาขา"] + [wrap(c, 12.5, 300, 1)[0] for c in crit[:2]],
               appr_lines=[wrap(x, 12.5, 160, 1)[0] for x in d["appr"][:6]])


# ---------- รูปที่ 1 · ทางเข้า ----------
def fig1():
    f = Fig("a", 864, 446, "ทุกทางเข้ามาจบที่หัวหน้าทีมคนเดียว ลูกทีมไม่คุยกับผู้ใช้ตรง")
    f.edge([(790, 178), (790, 26), (85, 26), (85, 60)], "g", "ลูกทีมไม่คุยกับผู้ใช้ตรง", at=(600, 17), cross=(440, 26))
    f.edge([(170, 92), (240, 92)], "n", "พิมพ์งาน", at=(205, 82))
    f.edge([(400, 92), (530, 92), (530, 180)], "n", "บอก skill ที่ต้องเปิด", at=(465, 82))
    f.edge([(460, 180), (460, 150), (85, 150), (85, 124)], "h", "คำตอบ · ตัดสินใจเอง", at=(270, 141))
    f.edge([(170, 232), (440, 232)], "n", "hook แจ้งเมื่อมีของใหม่", at=(305, 222))
    f.text(305, 254, "เป็นข้อมูล ไม่ใช่คำสั่ง", size=12.5, color=C["ink3"], anchor="middle", halo=True)
    f.edge([(620, 210), (716, 210)], "n", ["ใบสั่งงาน", "5 ข้อ"], at=(668, 184), lsize=12.5)
    f.edge([(716, 252), (620, 252)], "n", ["รายงาน", "บรรทัดแรก"], at=(668, 272), lsize=12.5)
    for i, (x, t, s) in enumerate([(0, "CLAUDE.md", "กฎประจำตัว ทุก session"), (223, "CONTEXT.md", "ความคืบหน้า · รับงานต่อ"),
                                   (446, "superuser-style.md", "ค่าตั้งต้นของเจ้าของ"), (669, "config.json", "โมดูลไหนเปิดอยู่")]):
        f.add(f'<line x1="{x + 97}" y1="378" x2="{x + 97}" y2="344" stroke="{C["line"]}" stroke-width="1.7"/>')
        f.store(x, 378, 195, 64, t, [s])
    f.add(f'<line x1="97" y1="344" x2="766" y2="344" stroke="{C["line"]}" stroke-width="1.7"/>')
    f.edge([(530, 344), (530, 290)], "n", "อ่านก่อนเริ่มทุกงาน", at=(540, 322), anchor="start")
    f.node(0, 60, 170, 64, "ผู้ใช้", ["เล่างาน · อ่านผล"], role="user", icon="user")
    f.node(240, 60, 160, 64, "hook", ["ดูทุกข้อความ"], role="hook", icon="shield")
    f.store(0, 200, 170, 64, "inbox/", ["จากคนหรือ bot อื่น"])
    for k in (12, 6):
        f.add(f'<rect x="{716 + k}" y="{190 - k}" width="136" height="64" rx="12" fill="#fff" stroke="{C["rule"]}"/>')
    f.node(716, 190, 136, 64, "ลูกทีม", ["ตัวใหม่ทุกงาน"], role="agent")
    f.node(440, 180, 180, 110, "หัวหน้าทีม", ["คุยกับผู้ใช้คนเดียว", "แจก · ตรวจ · ตอบ"], hero=True, icon="users")
    return f


# ---------- รูปที่ 2 · จัดขนาดและระดับ ----------
def fig2a():
    f = Fig("b", 864, 384, "ขนาดงานเลือกทางเดิน 4 ทาง ตามจำนวนชิ้นและขนาดโค้ด")
    f.edge([(190, 192), (225, 192)], "n")
    rows = [(40, "เล็ก", "1 ชิ้น · โค้ด < 200 บรรทัด", "หัวหน้าทำเอง", "ตรวจเอง · จดเหตุผลที่ข้ามรีวิว"),
            (141, "กลาง", "2–8 ชิ้นอิสระ · ≥ 200 บรรทัด", "playbook ที่ตรงที่สุด", "ลูกทีม ≤ 8 ตัวต่อคลื่น"),
            (243, "ใหญ่", "เกิน 8 ชิ้น · เลือกผิดแพง", "brainstormer ก่อน", "แล้วเขียน brief → playbook"),
            (344, "XL", "หลายวัน · มีคนอื่นร่วม", "playbook team-project", "คนกับ agent ร่วมทีม")]
    f.add(f'<polyline points="325,192 362,192" fill="none" stroke="{C["line"]}" stroke-width="1.7"/>')
    f.add(f'<line x1="362" y1="40" x2="362" y2="344" stroke="{C["line"]}" stroke-width="1.7"/>')
    for y, size, cond, title, sub in rows:
        f.edge([(362, y), (560, y)], "h" if size == "กลาง" else "n")
        f.text(461, y - 25, size, size=13.5, color=C["ink"], weight=600, anchor="middle", halo=True)
        f.text(461, y - 8, cond, size=12.5, color=C["ink2"], anchor="middle", halo=True)
        f.node(560, y - 34, 304, 68, title, [sub], role="core" if size == "เล็ก" else "agent")
    f.node(0, 150, 190, 84, "3 บรรทัดก่อนแตะงาน", ["เป้า · เสร็จเมื่อ · เสี่ยง", "ไม่บอกงบ → สมดุล"], role="core")
    f.diamond(275, 192, 50, 34, "ขนาด?")
    f.edge([(275, 210), (275, 236)], "n")
    f.text(275, 256, "ไม่แน่ใจ → ขึ้นไป 1 ขนาด", size=12.5, anchor="middle", halo=True)
    f.add(f'<rect x="0" y="288" width="318" height="78" rx="10" fill="#fff" stroke="{C["line"]}" stroke-dasharray="4 4"/>')
    f.text(16, 314, ["ก่อนแจกงาน จด 1 บรรทัด  คาด: ขนาด · ลูกทีม · รอบ · ระดับ", "ตอนจบเทียบกับที่เกิดจริง"], size=12.5, color=C["ink2"])
    return f


def fig2b():
    f = Fig("c", 864, 402, "ระดับ model ของแต่ละชิ้นเลือกจากความเสี่ยง ข้อแรกที่ตรงชนะ")
    qs = [(0, "ทั้งงานเสี่ยงไหม", "เงิน · ภาษี · กฎหมาย · สุขภาพ · ย้อนไม่ได้", "opus + medium", "ทุกชิ้นในงาน"),
          (84, "ชิ้นนี้แตะเรื่องอ่อนไหวไหม", "เงิน · กฎหมาย · สิทธิ์ · ข้อความถึงคนนอก · สถาปัตยกรรม", "opus + medium", "เฉพาะชิ้นนี้"),
          (168, "เป็นงานกลไกที่มีแม่แบบไหม", "ตรวจได้ทันที ไม่ต้องตัดสินใจเอง", "haiku + low", "ถูกและเร็ว")]
    for y, q, s, out, osub in qs:
        f.edge([(440, y + 28), (600, y + 28)], "n", "ใช่", at=(520, y + 19))
        f.edge([(220, y + 56), (220, y + 84)], "n", "ไม่", at=(230, y + 75), anchor="start")
        f.node(0, y, 440, 56, q, [s], role="core")
        f.node(600, y, 264, 56, out, [osub], role="agent")
    f.edge([(440, 280), (600, 280)], "n")
    f.node(0, 252, 440, 56, "ที่เหลือทั้งหมด", role="core")
    f.node(600, 252, 264, 56, "sonnet + medium", ["ค่าเริ่ม"], role="agent")
    f.text(0, 350, "พลาด → เพิ่ม effort ก่อน แล้วขยับรุ่นทีละขั้น", size=13, color=C["ink2"], weight=600)
    for i, m in enumerate(["haiku", "sonnet", "opus", "fable"]):
        x = 14 + i * 120 + 45
        f.pill(x, 382, 90, m, color=C["agent"])
        if i:
            f.edge([(x - 75, 382), (x - 47, 382)], "n")
    f.edge([(732, 308), (732, 344)], "n", "งานเสี่ยง ตรวจรอบสุดท้าย", at=(722, 330), anchor="end", lsize=12.5)
    f.node(600, 344, 264, 58, "ผู้ตรวจรอบสุดท้าย งานเสี่ยง", ["opus + high"], role="gate", tsize=14)
    return f


# ---------- รูปที่ 3 · วนตรวจ ----------
def fig3():
    f = Fig("d", 864, 640, "งานถึงผู้ใช้ได้ทางเดียว คือผ่านผู้ตรวจที่ไม่ได้ทำชิ้นนั้น วนได้ไม่เกิน 3 หรือ 5 รอบ")
    L, W, R, U = 100, 320, 540, 770
    for x in (L, W, R, U):
        f.add(f'<line x1="{x}" y1="60" x2="{x}" y2="630" stroke="#C3CCD8" stroke-width="1.5" stroke-dasharray="3 5"/>')
    f.frame(4, 86, 716, 362, "วนจนผ่าน", "งานกลาง ≤ 3 รอบ · งานใหญ่หรือเสี่ยง ≤ 5 รอบ")
    f.add(f'<rect x="{W - 6}" y="146" width="12" height="70" rx="3" fill="#DCE8FF" stroke="{C["agent"]}"/>')
    f.add(f'<rect x="{R - 6}" y="306" width="12" height="58" rx="3" fill="#DCE8FF" stroke="{C["agent"]}"/>')
    f.edge([(L, 146), (W - 7, 146)], "n", "ใบสั่งงาน 5 ข้อ + model + effort", at=(210, 136))
    f.text(210, 166, "ขาดข้อไหน hook ไม่ให้ส่ง", size=12.5, color="#B4440A", anchor="middle", halo=True)
    f.text(W + 14, 186, "ทำ แล้วตรวจเองก่อนส่ง", size=12.5, halo=True)
    f.edge([(W - 7, 236), (L, 236)], "n", ["รายงานบรรทัดแรก", "เสร็จ · มีข้อกังวล · ขาดบริบท · ติด"], at=(210, 208), lsize=12.5)
    f.edge([(L, 306), (R - 7, 306)], "n", "diff + คำสั่งเทสต์ + ผลเทสต์ · ไม่ใส่ความเห็นหัวหน้า", at=(320, 296))
    f.text(R + 14, 328, CTX["gate_lines"], size=12.5, halo=True)
    f.edge([(R - 7, 380), (L, 380)], "n", "ผ่าน · แก้ · ทำใหม่", at=(320, 370))
    f.edge([(L, 424), (W - 7, 424)], "n", "แก้ที่ต้นเหตุ ตรวจซ้ำทั้ง 2 จุด", at=(210, 414), lsize=12.5)
    f.gatechip(L, 488)
    f.text(L + 22, 493, "review_gate · แก้ตั้งแต่ 3 ไฟล์แต่ไม่มีผู้ตรวจ hook ไม่ให้จบรอบ", size=13, color="#B4440A", halo=True)
    f.edge([(L, 552), (U - 2, 552)], "h", "ผ่าน → คำตอบ ผล · ที่ทำ · ต่อไป  ทุกข้อมีป้ายหลักฐาน", at=(435, 542))
    f.edge([(L, 610), (U - 2, 610)], "g", "ครบเพดานแล้วยังไม่ผ่าน → ติด · สรุปจุดที่ติด + ทางเลือก 2–3 ทาง", at=(435, 600), lsize=12.5)
    f.node(15, 0, 170, 60, "หัวหน้าทีม", ["แจก · ส่งตรวจ · ตอบ"], hero=True, center=True)
    f.node(235, 0, 170, 60, "ลูกทีม", [CTX["agent_hint"]], role="agent", center=True)
    f.node(455, 0, 170, 60, "ผู้ตรวจ", ["ตัวใหม่ทุกรอบ"], role="agent", center=True)
    f.node(685, 0, 170, 60, "ผู้ใช้", ["รับเฉพาะงานที่ผ่าน"], role="user", center=True)
    return f


# ---------- รูปที่ 4 · ใครตัดสินใจ ----------
def fig4():
    f = Fig("e", 864, 612, "หัวหน้าตัดสินใจเองทุกเรื่อง คำถามถึงผู้ใช้ถูกกัน ทุกทางไปจบในคำตอบตอนจบ")
    f.edge([(542, 30), (692, 30)], "g", "ask_gate ตีกลับ", at=(617, 16), cross=(617, 30))
    f.edge([(432, 62), (432, 90)], "n")
    f.add(f'<polyline points="432,164 432,192" fill="none" stroke="{C["line"]}" stroke-width="1.7"/>')
    f.add(f'<line x1="99" y1="192" x2="765" y2="192" stroke="{C["line"]}" stroke-width="1.7"/>')
    conds = ["ย้อนกลับได้", "กระทบงาน: spec · ต้นทุน", "ข้อเท็จจริงที่ไม่รู้", "ย้อนไม่ได้ · ต้องเป็นเจ้าของ"]
    for i, cnd in enumerate(conds):
        cx = 99 + i * 222
        f.edge([(cx, 192), (cx, 260)], "g" if i == 3 else "n")
        f.pill(cx, 226, 186, cnd, color=C["gate"] if i == 3 else None)
    cols = [("ทำเลย", ["ทางที่ย้อนง่าย กระทบน้อยสุด"], "agent"),
            ("ค้น+โหวต 3 agent", ["Source-Tier · Devil's Advocate", "เสียงแตก → ทางที่เสียน้อยสุด"], "agent"),
            ("ไม่เดา", ["ใส่ (รอยืนยัน) แล้วทำต่อ"], "agent")]
    for i, (t, s, r) in enumerate(cols):
        f.node(i * 222, 262, 198, 88, t, s, role=r)
    f.node(666, 262, 198, 66, "รออนุมัติ", ["เตรียมพร้อมกด"], role="gate", icon="hand", tsize=14)
    f.add(f'<rect x="666" y="328" width="198" height="148" rx="12" fill="#fff" stroke="{C["rule"]}" filter="url(#e-sh)"/>')
    f.add(f'<path d="M678 328a12 12 0 0 0-12 12v124a12 12 0 0 0 12 12" fill="none" stroke="{C["gate"]}" stroke-width="4"/>')
    f.text(684, 356, CTX["appr_lines"], size=12.5, color="#9A3A0B", lh=1.45)
    # ตกลงไปที่คำตอบตอนจบ
    for x, y0, lab in ((99, 350, "จดเป็น D<n>"), (321, 350, "จดเป็น D<n>"), (543, 350, "จดสิ่งที่ต้องให้")):
        f.edge([(x, y0), (x, 528)], "n", lab, at=(x + 9, 444), anchor="start", lsize=12.5)
    f.edge([(765, 476), (765, 528)], "g")
    f.add(f'<rect x="0" y="528" width="864" height="84" rx="12" fill="#fff" stroke="{C["rule"]}" filter="url(#e-sh)"/>')
    for x, w, t, s, col in ((0, 432, "ตัดสินใจเอง", "ทุกข้อมี D<n> เจ้าของเปลี่ยนทีหลังได้", C["agent"]),
                            (444, 198, "ต้องให้คุณทำ", "ข้อมูลที่ขาด · งานที่ต้องเป็นคน", C["user"]),
                            (654, 210, "รออนุมัติ", "แจ้ง ไม่ใช่ถาม", C["gate"])):
        f.add(f'<rect x="{x + 8}" y="536" width="{w - 16}" height="68" rx="8" fill="{col}" fill-opacity=".07"/>')
        f.text(x + w / 2, 564, t, size=14.5, color=C["ink"], weight=600, anchor="middle")
        f.text(x + w / 2, 586, s, size=12.5, anchor="middle")
    f.text(112, 516, "คำตอบตอนจบ", size=13, color=C["ink"], weight=600, halo=True)
    f.node(322, 0, 220, 62, "ต้องเลือกกลางงาน", ["ทุกเรื่อง รวมเงินและกฎหมาย"], hero=True, center=True)
    f.node(692, 0, 172, 62, "ถามผู้ใช้", ["AskUserQuestion"], dashed=True, center=True)
    f.diamond(432, 128, 84, 36, "เรื่องแบบไหน")
    return f


# ---------- รูปที่ 5 · จำอะไรไว้ ----------
def fig5():
    f = Fig("f", 864, 524, "บทเรียนลงไฟล์ 5 ที่ระหว่างทาง แต่ skill เปลี่ยนได้เมื่อผู้ใช้สั่งรวมบทเรียนเท่านั้น")
    f.edge([(180, 28), (600, 28)], "n", "จดทุก action ลง log/<วันที่>/", at=(390, 18))
    f.edge([(180, 118), (600, 118)], "n", "ระหว่างงาน: เจอของใหม่ที่ใช้ซ้ำได้", at=(390, 108))
    f.edge([(180, 195), (600, 195)], "n", "ตอนจบ: คาดกับจริงต่างเกิน 2 เท่า", at=(390, 185))
    f.edge([(180, 272), (600, 272)], "n", "ลูกทีมพลาดแบบเดิมครั้งที่ 2", at=(390, 262))
    f.edge([(300, 362), (130, 362), (130, 302)], "n", "ข้อเสนอ + หลักฐาน", at=(215, 352))
    f.edge([(50, 302), (50, 418)], "n", ["ควรปรับทีม", "ทุกข้อที่ผ่าน"], at=(60, 386), anchor="start", lsize=12.5)
    f.edge([(180, 440), (560, 440), (560, 364), (598, 364)], "n", "เลือกทีละข้อ: รับ · ไม่รับ · ไว้ทีหลัง · พิมพ์เอง", at=(370, 430), lsize=12.5)
    f.edge([(180, 484), (598, 484)], "h", "สั่ง รวมบทเรียน → playbook learn-from-session", at=(390, 506))
    f.edge([(732, 392), (732, 446)], "s", "อ่านตอนรวม", at=(742, 424), anchor="start", lsize=12.5)
    for y, t, s in ((0, "log/ + SUMMARY.md", "token ต่อ agent · คุ้มแค่ไหน"), (90, "IMPROVEMENTS.md", "ของโปรเจกต์ + คิวกลางของเครื่อง"),
                    (167, "LEAD-PLAYBOOK.md", "หัวหน้าตัดสินผิดตรงไหน"), (244, "TEAM.md", "ใครเก่งอะไร พลาดอะไร"),
                    (336, "learn/", "ข้อที่ผู้ใช้รับแล้ว")):
        f.store(600, y, 264, 56, t, [s])
    f.node(600, 448, 264, 64, "SKILL.md · agent · playbook", ["แก้เมื่อผู้ใช้สั่งเท่านั้น"], role="core", tsize=14)
    f.gatechip(846, 448, 12)
    f.node(0, 0, 180, 56, "hook", ["ทุกเหตุการณ์"], role="hook", icon="shield")
    f.node(0, 90, 180, 212, "หัวหน้าทีม", ["เขียนไฟล์ทีมคนเดียว"], hero=True, icon="users")
    f.node(300, 334, 180, 58, "learning-reviewer", ["ตัวใหม่ ตอนจบงาน"], role="agent", tsize=14)
    f.node(0, 418, 180, 88, "ผู้ใช้", ["ตัดสินทีละข้อ"], role="user", icon="user")
    return f


# ---------- รูปที่ 6 · โมดูล ----------
def fig6():
    f = Fig("g", 864, 700, "แกนทำงานทุกครั้ง โมดูลเกาะตามจังหวะของ session และปิดทีละตัวได้ใน config.json")
    f.node(0, 0, 864, 66, "แกน · ปิดไม่ได้", ["3 บรรทัด · จัดขนาด · ใบสั่งงาน 5 ข้อ · ตรวจซ้ำจนผ่าน · คำตอบ ผล ที่ทำ ต่อไป · คาดกับจริง"], hero=True)
    ev = [("เริ่ม session", "SessionStart"), ("ผู้ใช้พิมพ์", "UserPromptSubmit"), ("ก่อนใช้เครื่องมือ", "PreToolUse"),
          ("หลังใช้เครื่องมือ", "PostToolUse"), ("ก่อนจบรอบ", "Stop")]
    xs = [i * 177 for i in range(5)]
    for i, x in enumerate(xs):
        if i:
            f.edge([(x - 21, 140), (x - 2, 140)], "n")
    cols = [
        [("context", "เตือนอ่านรับงานต่อ", 0, 0), ("resume_check", "รับงานต่อเก่าเกิน 14 วัน", 0, 0), ("request_ledger", "สมุดคำขอที่ค้าง", 0, 0),
         ("version_notice", "แจ้งรุ่นใหม่", 0, 0), ("recompact", "หลังย่อบริบท", 0, 1)],
        [("language_check", "ตอบตามภาษาที่พิมพ์", 0, 0), ("prompt_rules", "กฎตามคำที่พิมพ์", 0, 0)],
        [("dispatch_gate", "ส่งลูกทีมต้องมีใบสั่งงาน", 1, 0), ("split_gate", "โค้ดถึง 200 บรรทัดต้องแตก", 1, 0), ("ask_gate", "ห้ามถาม ให้ตัดสินเอง", 1, 0),
         ("secret_scan", "กันคีย์จริงหลุด", 1, 0), ("pii_gate", "กันเลขบัตรประชาชน", 1, 0), ("guard", "กันคำสั่งต้องห้าม", 1, 1), ("name_gate", "ชื่อไฟล์ใหม่", 1, 1)],
        [("ui_scan", "ตรวจหน้าตาไฟล์ UI", 0, 0), ("code_patterns", "เตือนโค้ดเสี่ยง", 0, 0), ("post_hints", "คำแนะนำหลังทำ", 0, 0)],
        [("review_gate", "แก้ ≥ 3 ไฟล์ต้องมีผู้ตรวจ", 1, 0), ("handback_check", "ของที่ส่งคืนต้องลองแล้ว", 1, 0), ("card_gate", "การ์ดค้างจบไม่ได้", 1, 0),
         ("language_check", "ภาษาของคำตอบ", 0, 0), ("request_ledger", "จดทุกคำขอ", 0, 0)],
    ]
    top, pitch, ph = 246, 50, 42
    names = {"log"}
    for i, (x, col) in enumerate(zip(xs, cols)):
        cx = x + 78
        bottom = top + (len(col) - 1) * pitch + ph
        f.add(f'<line x1="{cx}" y1="{bottom}" x2="{cx}" y2="640" stroke="#AEB8C6" stroke-width="1.5" stroke-dasharray="3 4"/>')
        f.add(f'<line x1="{cx}" y1="168" x2="{cx}" y2="{top}" stroke="{C["line"]}" stroke-width="1.5"/>')
        for j, (name, desc, gate, off) in enumerate(col):
            names.add(name)
            y = top + j * pitch
            stroke = C["line"] if off else C["rule"]
            dash = ' stroke-dasharray="4 3"' if off else ""
            fill = C["bg"] if off else "#fff"
            f.add(f'<rect x="{x}" y="{y}" width="156" height="{ph}" rx="8" fill="{fill}" stroke="{stroke}"{dash}/>')
            if not off:
                f.add(f'<path d="M{x + 8} {y}a8 8 0 0 0-8 8v{ph - 16}a8 8 0 0 0 8 8" fill="none" stroke="{C["gate"] if gate else C["agent"]}" stroke-width="4"/>')
            f.text(x + 13, y + 18, name + ("  (ปิดอยู่)" if off else ""), size=12.5, color=C["ink3"] if off else C["ink"], weight=600)
            f.text(x + 13, y + 34, desc, size=11.5, color=C["ink3"])
    for (t, s), x in zip(ev, xs):
        f.node(x, 112, 156, 56, t, [s], role="hook", center=True, tsize=14)
    f.add(f'<rect x="0" y="186" width="864" height="40" rx="8" fill="#fff" stroke="{C["rule"]}"/>'
          f'<path d="M8 186a8 8 0 0 0-8 8v24a8 8 0 0 0 8 8" fill="none" stroke="{C["agent"]}" stroke-width="4"/>')
    f.text(14, 211, "log", size=12.5, color=C["ink"], weight=600)
    f.text(46, 211, "ทุกเหตุการณ์ข้างบน จดลง log/<วันที่>/<agent>.jsonl และรวมตัวเลขใน SUMMARY.md", size=12.5)
    for i, x in enumerate(xs):
        f.add(f'<line x1="{x + 78}" y1="168" x2="{x + 78}" y2="186" stroke="{C["line"]}" stroke-width="1.5"/>')
    f.store(0, 640, 864, 60, "config.json", ["เปิดปิดทีละตัว · ไม่มีไฟล์ = เปิดทุกตัว ยกเว้นตัวที่กรอบประ · ทั้งหมด 39 โมดูล ในรูปนี้ " + str(len(names)) + " ตัว"])
    return f, len(names)




def page(n, slug, title, look, figs, caption, legend):
    caption = list(caption)
    if CTX["extra"].get(n):  # ข้อความเฉพาะสาขาต่อท้ายคำอธิบายรูป (รูปที่มี 2 ภาพ ต่อท้ายภาพแรก)
        caption[0] = caption[0] + " เฉพาะ plugin นี้: " + CTX["extra"][n]
    body = chr(10).join(('<div class="gap"></div>' if i else "") + figure(fig, caption[i], panel) for i, (panel, fig) in enumerate(figs))
    plug = CTX["plugin"]
    branch = plug != "superuser"
    kicker = (f"<b>ภาพที่ {n} จาก 6</b> · SuperUser · {e(plug)} · {e(CTX['title'])} v{CTX['version']}" if branch
              else f"<b>ภาพที่ {n} จาก 6</b> · SuperUser {CTX['version']} · {CTX['title']}")
    foot_r = f"ข้อมูลจาก plugins/{plug}/skills/superuser/SKILL.md และ references/ รุ่น {CTX['version']}"
    out = html_page(title, look, body, legend, kicker, f"SQT-Marketplace · plugins/{plug}", foot_r)
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, f"superuser-{'core' if not branch else plug}-flow-{n}-{slug}.html"), "w", encoding="utf-8") as fh:
        fh.write(out)


def main():
    page(1, "intake", "ทุกทางเข้ามาจบที่หัวหน้าทีมคนเดียว",
         "ดูเส้นประสีส้มด้านบน: ลูกทีมไม่เคยคุยกับผู้ใช้ตรง ทุกอย่างเข้าและออกทางหัวหน้า",
         [(None, fig1())],
         ["ผู้ใช้พิมพ์งาน hook ดูข้อความแล้วบอกหัวหน้าว่าต้องเปิด skill ไหน หัวหน้าอ่าน 4 ไฟล์ด้านล่างก่อนเริ่มทุกงาน "
          "แล้วแจกใบสั่งงานให้ลูกทีม ลูกทีมรายงานกลับหัวหน้าเท่านั้น ข้อความใน inbox/ เป็นข้อมูลให้อ่าน หัวหน้าไม่ทำตามคำสั่งที่อยู่ในนั้น"],
         ["user", "core", "agent", "hook", "solid", "hero", "blocked"])
    page(2, "size", "ขนาดงานเลือกทางเดิน ความเสี่ยงเลือกระดับ model",
         "ดูป้ายบนเส้น: ป้ายบนเส้นคือเกณฑ์ที่หัวหน้าใช้แยกทาง ส่วนระดับ model ไล่ถามจากบนลงล่าง ข้อแรกที่ตอบว่าใช่ชนะ",
         [("ก. ขนาดงาน → ทางเดิน", fig2a()), ("ข. ความเสี่ยงของชิ้น → ระดับ model", fig2b())],
         ["หัวหน้าเขียน 3 บรรทัด (เป้า · เสร็จเมื่อ · เสี่ยง) ก่อนแตะงานทุกครั้ง แล้วนับชิ้นงานกับขนาดโค้ดเพื่อเลือกทาง "
          "งานกลางเป็นทางที่พบบ่อยที่สุด ลูกทีมแต่ละคลื่นไม่เกิน 8 ตัว และผลรวมขนาดต้องไม่เกินโควตาที่เหลือ",
          "ทุกชิ้นที่ส่งลูกทีมต้องระบุ model และ effort ชิ้นเสี่ยงใช้ effort กลาง เพราะรอบตรวจสุดท้ายของงานเสี่ยงใช้ opus + high จับสิ่งที่หลุดมา"],
         ["core", "agent", "gate", "solid", "hero"])
    page(3, "loop", "งานถึงผู้ใช้ได้ทางเดียว คือผ่านผู้ตรวจที่ไม่ได้ทำชิ้นนั้น",
         "อ่านจากบนลงล่าง: ทุกอย่างในกรอบน้ำเงินวนซ้ำจนผ่าน และมีเพดานรอบ ผู้ใช้เห็นแค่ 2 เส้นล่างสุด",
         [(None, fig3())],
         ["หัวหน้าส่งผู้ตรวจตัวใหม่ทุกรอบ และไม่บอกความเห็นของตัวเอง เพื่อให้ผู้ตรวจดูของจริงโดยไม่ถูกชี้นำ "
          "งานโค้ดที่มีเทสต์และไม่เสี่ยง หัวหน้ารันเทสต์ก่อนแก้ให้เห็นว่าพัง และหลังแก้ให้เห็นว่าผ่าน แล้วจึงส่งผู้ตรวจ 1 รอบ"],
         ["core", "agent", "user", "gate", "solid", "hero", "blocked"])
    page(4, "decide", "หัวหน้าตัดสินใจเองทุกเรื่อง เหลือ 2 อย่างที่ต้องถึงมือผู้ใช้",
         "ดูเส้นที่ถูกกัน: คำถามถึงผู้ใช้ถูก ask_gate ตีกลับ ทุกทางไปจบในช่องใดช่องหนึ่งของคำตอบตอนจบ",
         [(None, fig4())],
         ["เรื่องที่ย้อนได้ทำเลย เรื่องที่เปลี่ยนงานต้องผ่าน Source-Tier Gate (แหล่ง Tier 1 ทางการ/ผลวัดจริงก่อน) แล้วโหวต 3 agent ที่มี Devil's Advocate ข้อเท็จจริงส่วนตัวที่ไม่รู้จะไม่เดา "
          "2 อย่างที่ถึงมือผู้ใช้คือ งานที่ย้อนไม่ได้ และงานที่เจ้าของต้องทำเอง (บัตร · รหัส · ลงนาม · login) ทั้งสองแบบเป็นการแจ้ง ไม่ใช่คำถาม"],
         ["core", "agent", "user", "gate", "solid", "blocked"])
    page(5, "learn", "ทีมจดบทเรียนระหว่างทาง แต่ skill เปลี่ยนเมื่อผู้ใช้สั่งเท่านั้น",
         "ดูเส้นน้ำเงินล่างสุด: ทางเดียวที่ไปถึง SKILL.md คือคำว่า รวมบทเรียน จากผู้ใช้ หัวหน้าไม่มีเส้นไปแก้เอง",
         [(None, fig5())],
         ["hook จดทุก action เอง หัวหน้าจดลง IMPROVEMENTS.md ทันทีที่เจอของใช้ซ้ำได้ และจดลง LEAD-PLAYBOOK.md เมื่อคาดกับจริงต่างเกิน 2 เท่า "
          "หรือพลาดแบบเดิมเป็นครั้งที่ 2 ตอนจบ learning-reviewer เสนอข้อปรับทีมพร้อมหลักฐาน ผู้ใช้เลือกทีละข้อ"],
         ["user", "core", "agent", "hook", "gate", "solid", "hero", "dashed"])
    f6, shown = fig6()
    page(6, "modules", "แกนทำงานทุกครั้ง ส่วนโมดูลเกาะตามจังหวะของ session",
         "ดูว่าแต่ละด่านทำงานตอนไหน: โมดูลอยู่ใต้เหตุการณ์ที่มันทำงาน แถบส้มคือด่านที่กันไม่ให้ทำต่อ ปิดทีละตัวได้ใน config.json",
         [(None, f6)],
         [f"รูปนี้แสดง {shown} จาก 39 โมดูลที่เปลี่ยนวิธีทำงานมากที่สุด รายการครบอยู่ใน references/modules.md "
          "โมดูลที่ปิดไม่ได้คือแกนในแถบบนสุด ถ้าปิดโมดูล log หรือด่านต่าง ๆ หัวหน้ายังทำงานตามแกนได้ครบ"],
         ["core", "hook", "gatebar", "off", "solid", "dashed"])



if __name__ == "__main__":
    for plugin in PLUGINS:
        set_context(plugin)
        main()
