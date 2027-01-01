# personal-life-lite

รุ่นย่อของ [`personal-life`](../../../plugins/personal-life/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับเรื่องส่วนตัวและในบ้าน

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `document-expiry` | เอกสารไหนต้องต่อเมื่อไร | ✓ |
| `medicine-refill` | ยาหมดวันไหน | ✓ |
| `electricity-check` | ค่าไฟสูงผิดปกติไหม | ✓ |
| `meeting-summary` | สรุปประชุม | - |
| `weekly-plan` | วางแผนสัปดาห์ | - |
| `trip-prep` | เช็กลิสต์ก่อนเดินทาง | - |
| `job-application` | CV และอีเมลสมัครงาน | - |
| `hacked-account` | ขั้นแรกเมื่อโดนแฮกหรือโดนหลอกโอนเงิน | - |
| `doctor-visit` | ใบสรุปอาการไปให้หมอ | - |
| `hard-talk` | เตรียมต่อรองหรือคุยเรื่องยาก | - |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · skill ที่มีสคริปต์ต้องมี Node.js ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite personal-life-lite
```

Claude Code: `claude plugin install personal-life-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
