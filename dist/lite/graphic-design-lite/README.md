# graphic-design-lite

รุ่นย่อของ [`graphic-design`](../../../plugins/graphic-design/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับงานออกแบบ

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `image-prompt` | เขียน prompt ภาพ AI | - |
| `post-sizes` | ขนาดภาพของแต่ละช่องทาง | - |
| `design-check` | ตรวจงานออกแบบ 8 ข้อ | - |
| `ad-words-check` | ตรวจคำโฆษณาเกินจริง | - |
| `clip-script` | สคริปต์คลิปสั้น | - |
| `logo-brief` | บรีฟโลโก้ 3 ทาง | - |
| `shop-photo` | รายการรูปสินค้าสำหรับร้านออนไลน์ | - |
| `subtitle-check` | ทำและตรวจซับไทย .srt | ✓ |
| `line-menu` | ริชเมนู LINE | ✓ |
| `print-file` | ความคมของภาพและหมึกก่อนส่งโรงพิมพ์ | ✓ |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · skill ที่มีสคริปต์ต้องมี Python ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite graphic-design-lite
```

Claude Code: `claude plugin install graphic-design-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
