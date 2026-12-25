# เริ่มใช้ใน 5 นาที

ติดตั้ง 1 ครั้ง แล้วพิมพ์งานเป็นภาษาคนได้เลย Claude เลือก skill ให้เอง ไม่ต้องจำคำสั่ง

## 1 · ติดตั้ง

พิมพ์ในช่องแชตของ Claude Code ทีละบรรทัด:

```
/plugin marketplace add sansernonline/SQT-Marketplace
/plugin install software-development@sqt-marketplace
/reload-plugins
```

plugin `superuser` ซึ่งเป็นแกนกลางติดตั้งตามมาให้เอง · อยากได้สายงานอื่น ให้เปลี่ยนชื่อหน้า `@` เป็น `e-commerce` `graphic-design` `personal-life` หรือ `trading-finance`

## 2 · ลองงานแรก

เลือก 1 ประโยคที่ตรงกับ plugin ที่ติดตั้ง แล้วพิมพ์ลงแชต:

| plugin | พิมพ์แบบนี้ |
|---|---|
| `software-development` | ช่วยเขียน user story สำหรับหน้าลืมรหัสผ่าน |
| `e-commerce` | คิดราคาขายเสื้อทุน 120 บาทบน Shopee ให้เหลือกำไร 30% |
| `graphic-design` | ออกแบบแบนเนอร์ลดราคาสำหรับ LINE OA |
| `personal-life` | ช่วยเตรียมตัวสัมภาษณ์งานตำแหน่ง project manager |
| `trading-finance` | จัดงบรายเดือน เงินเดือน 45,000 บาท มีหนี้บัตร 2 ใบ |

## 3 · คำสั่งที่ควรรู้

| พิมพ์ | ได้อะไร |
|---|---|
| `/superuser:help` | ตารางคำสั่งทั้งหมด |
| `/superuser:help ภาษี` | ค้นว่าเรื่องนั้นมี skill ตัวไหนช่วยได้ เปลี่ยนคำว่า ภาษี เป็นเรื่องที่อยากรู้ |
| `ใช้ superuser` แล้วตามด้วยงาน | งานใหญ่หรือเสี่ยง หัวหน้าทีมวางแผน แบ่งงาน และตรวจซ้ำก่อนส่ง |
| `/pending` | รายการงานค้าง และข้อไหนรอใคร |
| `/go` หรือ `/go 1 3` | ทำงานค้างต่อจนจบ หรือเลือกเฉพาะข้อ 1 กับ 3 |
| `ปิด superuser` | เลิกใช้วิธีทำงานแบบหัวหน้าทีมในแชตนี้ |

## 4 · เลือก skill หรือ agent เอง

ใช้เมื่อ Claude เลือกไม่ตรงใจ:

- **skill** พิมพ์ `/ชื่อ plugin:ชื่อ skill` แล้วตามด้วยงาน เช่น `/software-development:git-and-review src/auth/login.ts`
- **agent** พิมพ์เป็นประโยค เช่น `ให้ qa-tester เขียน test case หน้า login`

## 5 · เมื่อใช้ไม่ได้

| อาการ | ทำอย่างไร |
|---|---|
| ไม่เห็น skill หลังติดตั้ง | พิมพ์ `/reload-plugins` ถ้ายังไม่เห็นให้ปิดแล้วเปิด Claude Code ใหม่ |
| ไม่แน่ใจว่าติดตั้งตัวไหนไว้ | พิมพ์ `/plugin` |
| อยากได้รุ่นใหม่ | ทำตามหัวข้ออัปเดตใน [INSTALL.md](INSTALL.md#การอัปเดตปลั๊กอินทุกเครื่องมือในคำสั่งเดียว) |

## อ่านต่อ

- [USAGE.md](USAGE.md): วิธีใช้แยกตามงาน และคำสั่งของแต่ละอุตสาหกรรม
- [INSTALL.md](INSTALL.md): ติดตั้งบน claude.ai, Codex, Gemini CLI, Antigravity, Kimi, Hermes และ ChatGPT
- [PLUGINS.md](PLUGINS.md): รายละเอียดของทั้ง 6 plugin
