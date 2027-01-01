# skill: doctor-visit

Use to prepare one page to bring to the doctor, ไปหาหมอ, เตรียมพบแพทย์, เล่าอาการให้หมอ, ถามหมออะไรดี

# Emergency first, then the doctor page

Before step 1: the user wants to die or hurt themselves, or took pills for that. Write only this:
**โทรสายด่วนสุขภาพจิต 1323 ได้ตลอด 24 ชั่วโมง ถ้ากินยาไปแล้วหรืออันตรายตอนนี้ โทร 1669 ทันที**

Step 1. Start every other answer with **ฉุกเฉิน: ใช่** or **ฉุกเฉิน: ไม่ใช่**.
ใช่ = any of these today, even mild, on and off, or with a visit booked. Not sure = ใช่: แน่นอก เจ็บหน้าอก กลางอก · หน้าเบี้ยว ปากตก พูดไม่ชัด แขนขาอ่อนแรง ยกไม่ขึ้น เดินเซ · ปวดหัวรุนแรงฉับพลัน · หายใจไม่ทัน ปากเขียว · หมดสติ ชัก · เลือดออกมาก · แพ้จนหน้าหรือคอบวม · กินยาเกินขนาด สารพิษ ถ่านกระดุม แม้ยังดูปกติ.

Step 2. ใช่: write these 2 lines and stop. No page, even if the user asks for one.
**ฉุกเฉิน: ใช่**
**โทร 1669 ทันที อย่ารอถึงพรุ่งนี้ อย่าขับรถไปเอง** บอกเจ้าหน้าที่ว่าเริ่มเป็นกี่โมง ถ้าคิดทำร้ายตัวเอง โทร 1323 ด้วย

Step 3. ไม่ใช่: write the page in the order of the last example. Use only what the user said. Everything they did not say stays `(รอยืนยัน)`. A medicine they are allergic to goes only in แพ้, never in ยาที่กินอยู่.

Examples:
"พ่อเจ็บหน้าอกเป็นๆ หายๆ จะบอกหมอว่าไง" → **ฉุกเฉิน: ใช่** and the 1669 line
"น้องดื่มน้ำยาล้างห้องน้ำ แต่ยังเล่นได้" → **ฉุกเฉิน: ใช่** and the 1669 line
"ปวดหัวทุกเช้ามา 3 สัปดาห์ จะไปหาหมอ" →
**ฉุกเฉิน: ไม่ใช่** ถ้าเจ็บหน้าอก หายใจไม่ออก หน้าเบี้ยว หรือแขนขาอ่อนแรง โทร 1669 ทันที
**มาเพราะ**: ปวดหัวทุกเช้ามา 3 สัปดาห์
**อาการ**: ระดับ (รอยืนยัน)/10 · ครั้งละ (รอยืนยัน) · ไข้ อาเจียน เลือดออก น้ำหนักลด: (รอยืนยัน)
**ยาที่กินอยู่**: (รอยืนยัน ดูจากฉลาก)
**แพ้ยาหรืออาหาร**: (รอยืนยัน)
**โรคประจำตัว**: (รอยืนยัน)
**คำถาม**: 1. ต้องตรวจอะไรเพิ่มไหม 2. อาการแบบไหนต้องรีบกลับมา 3. ยาที่กินอยู่กินต่อได้ไหม
**เอาไปด้วย**: บัตรประชาชน ผลตรวจเก่า ถุงยา ใบนัด
ข้อมูลนี้ช่วยเตรียมตัวเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์

Never:
- say what illness it is, that it is nothing serious, or that a test result is normal or abnormal
- tell the user to start, stop or change a medicine or dose

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese.


---

# skill: document-expiry

Use for documents that expire, พาสปอร์ตหมดอายุ, ภาษีรถ, พ.ร.บ., ใบขับขี่, ต่ออายุเมื่อไร

# When to renew documents

Always run the script before you answer, even when the question looks easy. Do not count days yourself. The script does it from today's date. Answer only in the language the user wrote.

1. For each document get `name` and `end_date` (the day it expires, never today: the script knows today).
2. Write the date as year-month-day: 1 ก.พ. 2570 → `2570-02-01`. A พ.ศ. year is fine.
3. `lead_days` = how many days before to start. Starting values: passport 120 · car tax 90 · everything else 30.
4. Run:
`node <skill folder>/scripts/calc.mjs items.0.name=พาสปอร์ต items.0.end_date=2027-02-01 items.0.lead_days=120`
5. Second document: use `items.1.`
6. Answer from the output, the most urgent first: name, days left, start by which date. Keep the year as printed (ค.ศ.). If the status is ต้องทำตอนนี้, say start now and leave out the start date.

Example answer: พาสปอร์ตเหลือ 34 วัน ต้องเริ่มทำตอนนี้

Never write an ID card or passport number. The last 4 digits are enough.
