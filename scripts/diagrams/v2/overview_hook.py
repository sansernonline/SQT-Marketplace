"""ภาพรวม marketplace และ hook แนวใหม่ → <โฟลเดอร์ html>/marketplace-overview.html · hook-lifecycle.html

python scripts/diagrams/v2/overview_hook.py <โฟลเดอร์ html>
ภาพรวม: 6 plugin ใช้แกน superuser เดียวกันอย่างไร (ตัวเลขอ่านจาก data/*.json)
hook: เหตุการณ์ 1 ครั้งผ่านจุดตัดสินใจไหนบ้างจนถึงข้อความที่ Claude ได้รับ (ลำดับตรงกับ plugins/superuser/hooks/superuser-hook.mjs)
"""
import glob
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.dirname(HERE))
from fig import C, Fig, e, figure, html_page  # noqa: E402
from textkit import wrap  # noqa: E402

try:
    from palette import COLOR, emblem, icon_uri  # noqa: E402
except Exception:
    COLOR, emblem, icon_uri = {}, None, None

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
W = 864
RING = ["e-commerce", "personal-life", "graphic-design", "software-development", "trading-finance"]


def load(plugin):
    return json.load(open(os.path.join(ROOT, "scripts", "diagrams", "data", f"{plugin}.json"), encoding="utf-8"))


def centered(f, cx, y, lines, size=13, color=None, weight=400):
    f.text(cx, y, lines, size=size, color=color or C["ink3"], weight=weight, anchor="middle", lh=1.4)


def overview():
    D = {p: load(p) for p in RING + ["superuser"]}
    su = D["superuser"]
    n_core_agents = len([a for a in su["agents"] if a["core"]])
    f = Fig("o", W, 100, f"{len(RING)} plugin ใช้แกน superuser เดียวกัน แต่ละสาขาเติมของสาขาตัวเอง")
    hero_w = 460
    hx = (W - hero_w) / 2
    f.card(hx, 0, hero_w, 92, "superuser · แกนกลาง", [f"hook · skill กลาง {len(su['core_skills'])} · agent กลาง {n_core_agents}", "ทุก plugin ใช้ร่วมกัน"],
           role="core", hero=True, tsize=16)
    cw, gap = 160, 16
    bus_y = 160
    f.add(f'<line x1="{cw / 2}" y1="{bus_y}" x2="{W - cw / 2}" y2="{bus_y}" stroke="{C["agent"]}" stroke-width="2.2"/>')
    f.edge([(W / 2, 92), (W / 2, bus_y)], "h", "เปิดแกนก่อน แล้วค่อยเติมของสาขา", at=(W / 2 + 12, 132), anchor="start")
    top = 196
    for i, p in enumerate(RING):
        d = D[p]
        x = i * (cw + gap)
        cx = x + cw / 2
        C[p] = COLOR.get(p, "#1E3A8A")
        f.edge([(cx, bus_y), (cx, top)], "h")
        f.node(x, top, cw, 168, "", (), role=p)
        if icon_uri:
            f.image(icon_uri(p), cx - 24, top + 16, 48, 48)
        centered(f, cx, top + 86, wrap(p, 14, cw - 36, 2), size=14, color=C["ink"], weight=600)
        n_ag = len([a for a in d["agents"] if not a["core"]])
        n_pb = sum(not q["shared"] for q in d["playbooks"])
        centered(f, cx, top + 134, [f"agent {n_ag} · skill {len(d['skills'])}", f"playbook {n_pb}"], size=12.5)
    f.h = top + 168 + 4
    cross = sum(len({frozenset((a, b)) for b in D[a]["cross"] if b in RING}) for a in RING)
    kicker = (emblem("superuser", 22).replace("<img ", '<img style="vertical-align:-6px;margin-right:6px" ') if emblem else "") \
        + f'<b style="color:{COLOR.get("superuser", "#1E3A8A")}">SQT-Marketplace</b> · {len(D)} plugin · skill กลาง {len(su["core_skills"])} · agent กลาง {n_core_agents} · ส่งงานหากัน {cross} คู่'
    cap = "ตัวเลขในการ์ดไม่นับของกลาง · สีแถบซ้ายคือสีประจำ plugin ที่ใช้ในทุกรูปของ plugin นั้น · ส่งงานข้ามสาขาดูที่หัวข้อ ส่งงานต่อให้ ในแผนผังของแต่ละ plugin"
    return html_page("SQT-Marketplace", f"{len(D)} plugin ใช้แกนกลางเดียวกัน แต่ละสาขาเติมของสาขาตัวเอง", figure(f, cap), ["core", "solid", "hero"], kicker,
                     "SQT-Marketplace · scripts/diagrams/v2/overview_hook.py", "ข้อมูลจาก plugins/*/.claude-plugin/plugin.json")


def hook():
    f = Fig("k", W, 100, "hook รับเหตุการณ์ 1 ครั้ง ผ่านจุดตัดสินใจ 4 จุด แล้วจดบันทึกและส่งข้อความกลับ Claude")
    sx, sw = 80, 380            # กล่องแนวกลาง
    cx = sx + sw / 2
    ex, ew = 520, 344           # กล่องทางออกฝั่งขวา
    y = 0

    def spine(y0, y1, label="", kind="n"):
        f.edge([(cx, y0), (cx, y1)], kind, label, at=(cx + 10, (y0 + y1) / 2 + 4), anchor="start", lsize=12.5) if label else f.edge([(cx, y0), (cx, y1)], kind)

    def leave(cy, label, text):
        f.edge([(sx + sw, cy), (ex, cy)], "s", label, at=((sx + sw + ex) / 2, cy - 8), lsize=12.5)
        f.card(ex, cy - 28, ew, 56, "ออก", wrap(text, 12.5, ew - 36, 1), role="hook", dashed=True)

    f.card(sx, y, sw, 84, "4 เหตุการณ์เรียก hook", ["SessionStart · UserPromptSubmit", "PostToolUse · PostToolUseFailure"], role="user")
    y += 84
    spine(y, y + 44, "ข้อมูลเหตุการณ์ทาง stdin")
    y += 44
    f.card(sx, y, sw, 64, "รัน superuser-hook.mjs", ["ตั้งเวลาไว้ 10 วินาที"], role="core", hero=True, tsize=15.5)
    y += 64
    spine(y, y + 36)
    y += 36
    for q, out_label, out_text, down in (
            (".claude/superuser/ มีไหม", "ไม่มี", "hook ไม่สร้างโฟลเดอร์ทีมเอง", "มี · ไล่หาขึ้นไปทีละชั้น ไม่เกิน 25 ชั้น"),
            ("plugin อื่นจดเหตุการณ์นี้แล้วหรือยัง", "จดแล้ว", "ติดตั้งหลาย plugin ก็ไม่จดซ้ำ (เทียบ hash ใน 3 วินาที)", "ยังไม่มีใครจด")):
        cy = y + 40
        f.diamond(cx, cy, sw / 2, 40, q)
        leave(cy, out_label, out_text)
        spine(y + 80, y + 80 + 44, down)
        y += 80 + 44
    f.card(sx, y, sw, 104, "สร้างบันทึก 1 บรรทัด", wrap("เวลา · session · agent · โมเดล · เครื่องมือ · เป้าหมาย · สำเร็จไหม", 12.5, sw - 36, 2)
           + ["ตัดค่าลับ (คีย์ token รหัสผ่าน) ออกก่อน"], role="agent")
    f.card(ex, y + 24, ew, 56, "ข้อความที่ผู้ใช้แก้งาน", wrap("มีคำอย่าง ไม่ใช่ · ผิด · ทำใหม่ → ติดธง correction: true", 12.5, ew - 36, 2), role="hook", dashed=True)
    f.edge([(sx + sw, y + 52), (ex, y + 52)], "s", "ติดธง", at=((sx + sw + ex) / 2, y + 44), lsize=12.5)
    y += 104
    spine(y, y + 40, "ต่อท้ายไฟล์")
    y += 40
    f.store(sx, y, sw, 68, "log/<วันที่>/<agent>.jsonl", ["1 ไฟล์ต่อ agent ต่อวัน · อัปเดต state.json"])
    f.card(ex, y + 6, ew, 56, "ใช้ต่อ", wrap("learning-reviewer อ่านบรรทัดที่ติดธงตอนจบงาน", 12.5, ew - 36, 2), role="hook", dashed=True)
    f.edge([(sx + sw, y + 34), (ex, y + 34)], "s")
    y += 68
    spine(y, y + 36)
    y += 36
    cy = y + 40
    f.diamond(cx, cy, sw / 2, 40, "เป็นหัวหน้าทีม และมีเรื่องต้องบอกไหม")
    leave(cy, "ไม่ใช่", "subagent ไม่ได้รับข้อความนี้")
    spine(y + 80, y + 80 + 56)
    f.text(cx + 12, y + 80 + 22, ["ใช่ · เปิด session → ชี้ให้อ่านหัวข้อ รับงานต่อ ใน CONTEXT.md",
                                 "มีไฟล์ใหม่ใน inbox/ → บอกจำนวนและชื่อ"], size=12.5, color=C["ink2"], halo=True)
    y += 80 + 56
    f.card(sx, y, sw, 92, "ส่งข้อความกลับเข้า context ของ Claude",
           ["ผ่าน hookSpecificOutput.additionalContext"] + wrap("error ทุกอย่างถูกจับแล้วออกด้วย 0 งานหลักไม่ล้มเพราะ hook", 12.5, sw - 36, 1), role="user")
    f.h = y + 92 + 4
    kicker = (emblem("superuser", 22).replace("<img ", '<img style="vertical-align:-6px;margin-right:6px" ') if emblem else "") \
        + f'<b style="color:{COLOR.get("superuser", "#1E3A8A")}">SuperUser hook</b> · plugins/*/hooks/hooks.json · superuser-hook.mjs'
    return html_page("SuperUser hook", "เหตุการณ์ 1 ครั้งผ่านอะไรบ้าง ตั้งแต่ hook เริ่มจนถึงข้อความที่ Claude ได้รับ",
                     figure(f, "ทุกอย่างอยู่ในเครื่องผู้ใช้ ไม่ส่งออกนอกเครื่อง · ทางออกทั้งหมดคือไม่ทำอะไรต่อ ไม่ใช่ error"),
                     ["user", "core", "agent", "solid", "exit"], kicker, "SQT-Marketplace · scripts/diagrams/v2/overview_hook.py",
                     "ข้อมูลจาก plugins/superuser/hooks/")


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for name, fn in (("marketplace-overview", overview), ("hook-lifecycle", hook)):
        open(os.path.join(out, f"{name}.html"), "w", encoding="utf-8").write(fn())
    print("2 html →", out)
