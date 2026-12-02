"""รูปตารางเทียบ (เช่น pstack กับ SuperUser) แนวเดียวกับรูปชุดใหม่ใน docs/plugins (หน้า v2/fig.py)

python scripts/diagrams/compare/build_compare.py <โฟลเดอร์ html>
ได้ <ชื่อ>.html ต่อ 1 ไฟล์ .json ข้างสคริปต์นี้ · ในข้อความ `x` = ป้ายชื่อ skill หรือไฟล์ · **x** = ตัวหนา
สีหัวคอลัมน์: pstack = เทาเข้ม (hook) · SuperUser = น้ำเงิน (agent) · คอลัมน์อื่น = หมึก
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "v2"))
from fig import C, PAGE, e, plugin_version  # noqa: E402

CSS = """
.card{background:#fff;border:1px solid #D5DCE5;border-radius:14px;box-shadow:0 2px 6px rgba(15,23,42,.06)}
.core{display:flex;gap:18px;align-items:baseline;padding:16px 20px}
.core p{margin:0;font-size:15.5px;line-height:1.7;color:#425066}
.pill{flex:none;padding:3px 12px;border-radius:999px;background:#1E3A8A;color:#fff;font-size:13.5px;font-weight:600}
.sec{display:flex;gap:14px;align-items:center;margin:40px 0 14px}
.sec .n{flex:none;width:34px;height:34px;border-radius:50%;background:#1E3A8A;color:#fff;font:600 17px/34px "Bai Jamjuree",sans-serif;text-align:center}
.sec h2{margin:0;font-family:"Bai Jamjuree",Anuphan,sans-serif;font-weight:600;font-size:22px}
.tbl{overflow:hidden}
.tr{display:grid;column-gap:22px;padding:11px 20px;border-top:1px solid #E1E6EC;font-size:14.5px;line-height:1.65;color:#425066}
.tr.th{border-top:0;font-weight:600;font-size:14px;color:#5F6B7E}
.tr.th div{border-bottom:3px solid #8792A3;padding-bottom:6px}
.tr.th .c-pstack{border-color:#475569;color:#475569}
.tr.th .c-su{border-color:#2B7FFF;color:#1D5FD0}
.tr.th+.tr{border-top:0}
.tr .k{font-weight:600;color:#1A2233}
.tr b{color:#1A2233;font-weight:600}
.chip{display:inline-block;padding:0 7px;border-radius:6px;background:#E6F4F2;color:#0B6B60;white-space:nowrap}
.src{margin:22px 0 0;font-size:13px;line-height:1.7;color:#5F6B7E;word-break:break-word}
.tr .c-pstack .chip{background:#EDF0F4;color:#334155}
"""
COLS = {2: "250px 1fr", 3: "230px 1fr 1fr"}


def md(s):
    s = e(s)
    return re.sub(r"`([^`]+)`", r'<span class="chip">\1</span>', re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s))


def col_class(name, i):
    if name.startswith("pstack"):
        return "c-pstack"
    if name.startswith("SuperUser"):
        return "c-su"
    return "c-k" if i == 0 else ""


def table(sec):
    cols = f'style="grid-template-columns:{COLS[len(sec["cols"])]}"'
    cls = [col_class(c, i) for i, c in enumerate(sec["cols"])]
    th = f'<div class="tr th" {cols}>' + "".join(f'<div class="{k}">{e(c)}</div>' for c, k in zip(sec["cols"], cls)) + "</div>"
    rows = "".join(f'<div class="tr" {cols}><div class="k">{md(r[0])}</div>'
                   + "".join(f'<div class="{k}">{md(c)}</div>' for c, k in zip(r[1:], cls[1:])) + "</div>" for r in sec["rows"])
    return f'<div class="card tbl">{th}{rows}</div>'


def build(d):
    body = f'<div class="card core"><span class="pill">หลักคิดเดียวกัน</span><p>{md(d["core"])}</p></div>'
    for n, sec in enumerate(d["sections"], 1):
        body += f'<div class="sec"><span class="n">{n}</span><h2>{e(sec["title"])}</h2></div>{table(sec)}'
    body += f'<p class="src">แหล่งข้อมูล: {e(d["src"])}</p>'
    nrows = sum(len(s["rows"]) for s in d["sections"])
    html = PAGE.format(title=e(d["title"]), look=e(d["sub"]), body=body, legend="",
                       kicker=f'<b>SuperUser</b> {plugin_version("superuser")} · เทียบ {nrows} เรื่อง ใน {len(d["sections"])} หมวด',
                       foot_l="SQT-Marketplace · scripts/diagrams/compare/build_compare.py", foot_r="")
    return html.replace('<div class="legend"></div>', "").replace("</style>", CSS + "</style>", 1)


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(HERE, "*.json")):
        name = os.path.basename(f)[:-5]
        with open(os.path.join(out, f"{name}.html"), "w", encoding="utf-8") as fh:
            fh.write(build(json.load(open(f, encoding="utf-8"))))
        print(name)
