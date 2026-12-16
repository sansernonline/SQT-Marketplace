# Deploy order-api ขึ้นเครื่องจริง

## เครื่อง

- เลือก VM 4 vCPU / 8 GB RAM ที่ผู้ให้บริการคลาวด์เดิมของบริษัท เผื่อไว้ก่อนเพราะยังไม่รู้ว่าแอปใช้เท่าไร
- ตั้ง limit ของ container ใน `compose.prod.yml` ไว้ครึ่งหนึ่งของเครื่อง

## ขั้นตอน

1. `docker compose -f compose.prod.yml pull`
2. `docker compose -f compose.prod.yml up -d`
3. เช็ก `curl -fsS http://localhost:8080/health` ต้องได้ `ok`
4. ดู log 10 นาทีแรกด้วย `docker compose -f compose.prod.yml logs -f order-api`

## ย้อนกลับ

แก้ tag ใน `compose.prod.yml` กลับเป็นรุ่นก่อน แล้วรันข้อ 1–2 ซ้ำ
