# e-commerce-lite

รุ่นย่อของ [`e-commerce`](../../../plugins/e-commerce/README.md) สำหรับโมเดลเล็กในเครื่อง (ราว 4B–9B) ใช้กับงานร้านค้าออนไลน์และหลังร้าน

ใช้แทนตัวเต็ม ไม่ใช้พร้อมกัน เพราะ skill จะซ้ำและโมเดลเล็กเลือกผิดง่ายขึ้น ถ้าใช้ Claude หรือโมเดลใหญ่ ให้ใช้ตัวเต็ม

| Skill | ทำอะไร | คำนวณหรือตรวจด้วยสคริปต์ |
|---|---|---|
| `selling-price` | ราคาขายหลังหักค่าธรรมเนียม | ✓ |
| `import-cost` | ต้นทุนต่อชิ้นของสินค้านำเข้าจากจีน | ✓ |
| `stock-reorder` | จุดสั่งซื้อและจำนวนที่ควรสั่ง | ✓ |
| `document-total` | ยอดใบเสนอราคา VAT หัก ณ ที่จ่าย และจำนวนเงินตัวหนังสือ | ✓ |
| `net-salary` | เงินเดือนสุทธิ ประกันสังคม และภาษี | ✓ |
| `buyer-reply` | ตอบแชทลูกค้า | - |
| `product-listing` | ชื่อและรายละเอียดสินค้า | - |
| `seller-tax` | ภาษีเงินได้ของคนขายออนไลน์ หักเหมาเทียบหักตามจริง | ✓ |
| `promptpay-qr` | ข้อความ QR พร้อมเพย์พร้อมยอดเงิน | ✓ |
| `broadcast-message` | ข้อความ LINE หาลูกค้าเก่า | - |

ไม่มี agent, hook และด่านตรวจของตัวเต็ม · skill ที่มีสคริปต์ต้องมี Node.js ในเครื่อง

## ติดตั้ง

Hermes: สร้าง profile แยกไว้ให้โมเดลเล็ก แล้วลงจากรากของรีโป

```bash
hermes profile create small --no-skills
node scripts/install/install-hermes.mjs --profile small superuser-lite e-commerce-lite
```

Claude Code: `claude plugin install e-commerce-lite@sqt-marketplace`

วิธีเลือกและผลวัด: [docs/INSTALL.md](../../../docs/INSTALL.md#รุ่น-lite-สำหรับโมเดลเล็ก)
