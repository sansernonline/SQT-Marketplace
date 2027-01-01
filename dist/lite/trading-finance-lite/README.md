# trading-finance-lite

รุ่นย่อของ [`trading-finance`](../../../plugins/trading-finance/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับเรื่องเงินและการลงทุน

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `position-size` | จำนวนหุ้นที่ซื้อได้ตามจุดตัดขาดทุน | ✓ |
| `debt-payoff` | แผนปลดหนี้หลายก้อน | ✓ |
| `refinance` | เทียบรีไฟแนนซ์บ้าน | ✓ |
| `income-tax` | ภาษีเงินได้บุคคลธรรมดา | ✓ |
| `rebalance` | ปรับพอร์ตกลับเข้าสัดส่วน | ✓ |
| `scam-check` | เช็กก่อนโอน และสิ่งที่ต้องทำเมื่อโอนไปแล้ว | - |
| `retirement-plan` | ต้องออมเดือนละเท่าไรเพื่อเกษียณ | ✓ |
| `stock-ratios` | P/E ROE และ D/E ของหุ้นไทย | ✓ |
| `fund-fee` | ค่าธรรมเนียมกองทุนกินเงินไปเท่าไร | ✓ |
| `trade-review` | อัตราชนะและผลเฉลี่ยจากรายการที่ปิดแล้ว | ✓ |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · skill ที่มีสคริปต์ต้องมี Node.js ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite trading-finance-lite
```

Claude Code: `claude plugin install trading-finance-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
