# software-development-lite

รุ่นย่อของ [`software-development`](../../../plugins/software-development/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับงานเขียนโค้ด

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `write-code` | เขียนหรือแก้โค้ดแบบเรียบง่าย | - |
| `write-tests` | เขียน unit test | - |
| `sql-query` | เขียน SQL ให้ถูกและปลอดภัย | - |
| `review-code` | รีวิวโค้ด ไม่เกิน 5 ข้อ | - |
| `security-check` | ตรวจช่องโหว่ 8 จุด | - |
| `design-table` | ออกแบบตารางฐานข้อมูล | - |
| `api-endpoint` | ออกแบบ API | - |
| `user-story` | เขียน user story พร้อมเกณฑ์ยอมรับ | - |
| `csv-question` | ตอบคำถามจากไฟล์ CSV หรือ Excel ด้วยโค้ด | - |
| `screen-layout` | วางหน้าจอที่ใช้ง่าย | - |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · `csv-question` ต้องมี Python และ pandas ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite software-development-lite
```

Claude Code: `claude plugin install software-development-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
