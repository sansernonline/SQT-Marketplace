# superuser-lite

รุ่นย่อของ [`superuser`](../../../plugins/superuser/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับงานทั่วไป

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `big-task` | แบ่งงานหลายขั้นเป็นข้อ ทำทีละข้อแล้วตรวจ | - |
| `fix-bug` | แก้บั๊กที่ต้นเหตุ แล้วรันซ้ำให้เห็นว่าผ่าน | - |
| `file-name` | ตั้งชื่อไฟล์เอกสาร | ✓ |
| `commit-message` | เขียนข้อความ commit | ✓ |
| `plain-writing` | เขียนหรือเกลาข้อความให้อ่านง่าย | - |
| `find-facts` | หาข้อมูลพร้อมแหล่งที่เปิดดูจริง | - |
| `choose-option` | เทียบตัวเลือกด้วยคะแนนและน้ำหนัก | ✓ |
| `handoff-note` | จดงานไว้ให้แชทใหม่ทำต่อ | - |
| `read-long-file` | อ่านไฟล์ใหญ่หรือ log ทีละส่วน | - |
| `final-check` | ตรวจงานเทียบคำสั่งก่อนส่ง | - |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · skill ที่มีสคริปต์ต้องมี Node.js ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite
```

Claude Code: `claude plugin install superuser-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
