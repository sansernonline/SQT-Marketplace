"""โฟลเดอร์ทีม .claude/superuser/ → <โฟลเดอร์ html>/team-folder.html

python scripts/diagrams/v2/team_folder.py <โฟลเดอร์ html>
1 รูป 1 ข้อสรุป: ไฟล์ไหนมีทุกโปรเจกต์ · ไฟล์ไหนเกิดเมื่อใช้งานบางแบบ · ไฟล์ไหนมีแค่ใน repo นี้ · ไฟล์ไหนอยู่ระดับเครื่อง
ต้นทางของข้อมูล: plugins/superuser/skills/superuser/references/team-files.md · references/modules.md · skills/handoff/references/team-memory.md
และโฟลเดอร์ .claude/superuser/ จริงของ repo นี้ (cards/ · digest.md · plans/ · research/ ฯลฯ ที่ 3 ไฟล์นั้นไม่ได้เขียนถึง)
แก้รายการไฟล์ที่ GROUPS ด้านล่าง เมื่อไฟล์เหล่านั้นเปลี่ยน
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(HERE))
from fig import C, SW, Fig, figure, html_page  # noqa: E402
from textkit import wrap  # noqa: E402

try:
    from palette import COLOR, emblem  # noqa: E402
except Exception:
    COLOR, emblem = {}, None

W = 864
GIT, NOGIT = "commit ได้", "ไม่ commit"
SW["commit"] = ("dot", C["skill"], "ป้ายเขียว = เก็บใน git ได้ · ป้ายเทา = ไม่ commit")

# (ชื่อไฟล์ · ทำอะไร · ใครเขียน → สีแถบซ้าย · ป้าย git หรือ None)
GROUPS = [
    ("ทุกโปรเจกต์", "สร้างตอนเปิด superuser ครั้งแรก · ไม่มีโฟลเดอร์นี้ hook ไม่จดอะไรเลย", 3, [
        ("CONTEXT.md", "ไฟล์กลางที่ทุกคนอ่านก่อน → งานคืออะไร · ความคืบหน้า · กติกา · การตัดสินใจ · รับงานต่อ · ไม่เกิน 150 บรรทัด", "core", GIT),
        ("HISTORY.md", "งานที่เสร็จแล้วย้ายมาเหลือ 1 บรรทัด · การตัดสินใจที่เกิน 20 แถว · เพิ่มบนสุด ไม่ลบของเก่า", "core", GIT),
        ("IMPROVEMENTS.md", "ความรู้ใหม่ที่ใช้กับงานอื่นได้ รอรวมเข้า skill → ส่งต่อเข้าคิวกลางของเครื่องด้วย", "core", GIT),
        ("log/", "hook จดทุกการกระทำ → <วันที่>/<agent>.jsonl · runs · tokens · SUMMARY.md สรุปให้คนอ่าน", "hook", NOGIT),
        ("state.json", "สถานะล่าสุดของทีมที่ hook อัปเดตทุกเหตุการณ์ · statusline อ่านจากที่นี่", "hook", NOGIT),
        ("inbox/", "คิวข้อความถึงทีม คนหรือบอทวางไฟล์ไว้ → หัวหน้าทีมอ่าน ตอบ แล้วย้ายเข้า inbox/done/", "user", NOGIT),
        ("learn/", "บทเรียนตอนจบงานจาก learning-reviewer รอผู้ใช้ตัดสินว่าจะแก้ skill ไหม", "agent", NOGIT),
        ("handoff/", "ใบสั่งงาน + ใบส่งงาน 1 ชิ้นต่อ 1 ไฟล์ · หัวหน้าทีมสั่ง ลูกทีมเขียนส่งงานต่อท้าย", "core", NOGIT),
        ("config.json", "สวิตช์เปิดปิดโมดูลและด่านตรวจ (log · inbox · handoff ฯลฯ) · ไม่มีไฟล์ = ใช้ค่าตั้งต้น", "core", None),
    ]),
    ("เกิดเมื่อใช้งานบางแบบ", "งานใหญ่ที่มีแผน · งานที่ต้องพิสูจน์ว่าใช้ได้ · งานที่ทำตอนไม่มีคนเฝ้า", 3, [
        ("notes/<แผน>.md", "สมุดของแผน → คำตอบที่ได้แล้ว · ผลแต่ละขั้น · ทางตันที่ไม่ต้องลองซ้ำ", "core", NOGIT),
        ("ledger/<แผน>.md", "บัญชีของแผน → Task N: complete · กลับมาทำต่อโดยเช็กของจริง", "core", NOGIT),
        ("out-of-scope/", "ไอเดียที่ตัดทิ้งแล้ว 1 เรื่องต่อ 1 ไฟล์ · กันไม่ให้เสนอซ้ำ", "core", NOGIT),
        ("learn/drop/", "บทเรียนที่วางไว้ระหว่างทาง ยังไม่ต้องตัดสิน", "core", NOGIT),
        ("outbound/", "ร่างข้อความถึงคนนอก รอผู้ใช้กดส่งเอง", "core", NOGIT),
        ("cards/ · evidence/", "การ์ดงาน + หลักฐานว่าใช้ได้จริง (คำสั่ง · ผลรัน · ผลรีวิว) เขียนด้วย card.mjs", "agent", NOGIT),
        ("digest.md", "ย่อ log เหลือ 1 หน้าให้ session ใหม่อ่าน · สร้างด้วย digest.mjs", "hook", NOGIT),
    ]),
    ("แค่ใน SQT-Marketplace", "ไม่มี skill ไหนสร้าง · เกิดจากงานพัฒนา superuser เอง · โปรเจกต์อื่นไม่มี", 3, [
        ("plans/", "แผนงานใหญ่ของ repo นี้ เช่น รวม skill · รวม design", "core", None),
        ("research/", "ผลค้นคว้าที่ใช้ตัดสินใจแก้ skill (kien-thai · design · เทียบ skill)", "core", None),
        ("reviews/", "บันทึกรีวิวรอบใหญ่ที่เก็บไว้ดูย้อนหลัง", "agent", None),
        ("learn/done/", "บทเรียนที่ผู้ใช้ตัดสินแล้วและรวมเข้า skill แล้ว ย้ายออกจาก learn/", "core", None),
        ("classify-set.jsonl · classify-holdout.jsonl", "ชุดโจทย์ทดสอบการจัดขนาดงาน (เล็ก · กลาง · ใหญ่) · set ใช้ปรับ · holdout เก็บไว้วัดผลจริง", "core", None),
        ("CONTEXT-archive.md", "CONTEXT.md ส่วนเก่าที่ย้ายออกมา เพราะไฟล์หลักยาวเกิน", "core", None),
    ]),
    ("ระดับเครื่อง ~/.claude/superuser/", "ใช้ร่วมทุกโปรเจกต์ในเครื่องนี้ · ไม่อยู่ใน repo ไหน", 2, [
        ("IMPROVEMENTS.md (คิวกลาง)", "ข้อเสนอแก้ skill จากทุกโปรเจกต์ → พิมพ์ รวมบทเรียน ใน SQT-Marketplace แล้วรวมจากคิวนี้", "core", None),
        ("TEAM.md · LEAD-PLAYBOOK.md", "คะแนนและโปรไฟล์ลูกทีม · บทเรียนการตัดสินใจของหัวหน้าทีม (จัดขนาด · แจกงาน)", "core", None),
        ("accounts.json · quota/", "บัญชี LLM หลายบัญชีและโควตาที่เหลือ ใช้เมื่อกระจายงานข้ามบัญชี", "user", None),
        ("log/ (สำรอง)", "statusline จดที่นี่เมื่อโปรเจกต์ไม่มี .claude/superuser/", "hook", None),
    ]),
]
WHO = {"core": "หัวหน้าทีม", "hook": "hook", "agent": "agent", "user": "คนหรือบอท"}


def group(f, y, tab, note, cols, items):
    pad, gap = 16, 14
    cw = (W - 2 * pad - (cols - 1) * gap) / cols
    inner = cw - 46
    cards = []
    for name, what, role, tag in items:
        title = wrap(name, 14.5, inner - (86 if tag else 0), 2)
        subs = wrap(what, 12.5, inner, 4)
        h = 8 + 14.5 * 1.1 + 14.5 * 1.4 * (len(title) - 1) + 20 + 17.5 * (len(subs) - 1) + 14 + 24
        cards.append((title, subs, role, tag, h))
    rows = [cards[i:i + cols] for i in range(0, len(cards), cols)]
    cy = y + 40
    for row in rows:
        rh = max(c[4] for c in row)
        for i, (title, subs, role, tag, _) in enumerate(row):
            x = pad + i * (cw + gap)
            f.card(x, cy, cw, rh, title, subs, role=role)
            f.text(x + 18, cy + rh - 14, f"เขียน: {WHO[role]}", size=12, color=C[role] if role != "hook" else C["ink3"], weight=600)
            if tag:
                f.pill(x + cw - 48, cy + 21, 76, tag, C["skill"] if tag == GIT else C["line"], h=22, size=11.5)
        cy += rh + gap
    return cy - gap + pad - y


def build():
    f = Fig("t", W, 100, ".claude/superuser/ แบ่งเป็น 4 กลุ่ม: มีทุกโปรเจกต์ · เกิดเมื่อใช้บางแบบ · แค่ใน SQT-Marketplace · ระดับเครื่อง")
    y = 0
    for tab, note, cols, items in GROUPS:
        start = len(f.out)
        h = group(f, y, tab, note, cols, items)
        # กรอบวาดก่อนการ์ด ให้การ์ดทับกรอบ
        box = Fig("t", W, 1, "")
        box.frame(0, y, W, h, tab, note)
        f.out[start:start] = box.out
        y += h + 28
    f.h = y - 28 + 4
    kicker = (emblem("superuser", 22).replace("<img ", '<img style="vertical-align:-6px;margin-right:6px" ') if emblem else "") \
        + f'<b style="color:{COLOR.get("superuser", "#1E3A8A")}">SuperUser</b> · โฟลเดอร์ทีม · .claude/superuser/'
    cap = ("hook จดเฉพาะโปรเจกต์ที่มี .claude/superuser/ และไม่สร้างโฟลเดอร์นี้เอง · ป้ายเทาไม่ commit เพราะ log เก็บชื่อไฟล์ คำสั่ง "
           "และข้อความที่ผู้ใช้พิมพ์ · รายละเอียดใน skill superuser → references/team-files.md และ handoff → references/team-memory.md")
    return html_page("โฟลเดอร์ทีม .claude/superuser/", "ไฟล์ไหนมีทุกโปรเจกต์ ไฟล์ไหนเกิดเมื่อใช้งานบางแบบ ไฟล์ไหนมีแค่ใน repo นี้ และไฟล์ไหนอยู่ระดับเครื่อง",
                     figure(f, cap), ["core", "agent", "hook", "user", "commit"], kicker,
                     "SQT-Marketplace · scripts/diagrams/v2/team_folder.py", "ข้อมูลจาก team-files.md · modules.md · team-memory.md · โฟลเดอร์จริง")


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, "team-folder.html"), "w", encoding="utf-8").write(build())
    print("1 html →", out)
