# skill: net-salary

Use for the monthly pay of an employee after social security and tax, เงินเดือนสุทธิ, หักประกันสังคม, สลิปเงินเดือน

# Net salary of an employee in Thailand

Always run the script before you answer, even when the question looks easy. Do not calculate yourself and do not use rates from memory. The script has them. Answer only in the language the user wrote.

1. Get `gross` = salary per month in baht. Daily pay: × the days worked in the month.
2. Run: `node <skill folder>/scripts/calc.mjs employees.0.name=A employees.0.gross=50000`
3. The user gave only the salary: add nothing. Add only what the user said:
   - the user wrote กองทุนสำรองเลี้ยงชีพ, provident fund or PVD: `employees.0.pvd_employee_pct=` and their % as a number, no % sign
   - husband or wife with no income: `employees.0.spouse=true`
   - children: `employees.0.children=1` · parents supported: `employees.0.parents=2`
   "ประกันสังคม 5%" is not PVD: add nothing, the script already takes it off.
   - 10 or more people in the firm and no provident fund, pay from January 2027 on: `employees.0.welfare_fund_pct=0.25` (กองทุนสงเคราะห์ลูกจ้าง). Say the rate should be checked with 1506. Under 10 people: leave it out. Number of people not said: leave it out, and say that such a firm must also take off 0.25%
4. Second person: use `employees.1.`
5. Answer from the output: social security, tax per month, net pay. Say the date the rates were checked, as printed.

The result does not include bonus, overtime, or someone who starts in the middle of the year. Say this.

Example answer: รับสุทธิ 47,420.83 บาท (หักประกันสังคม 875 และภาษี 1,704.17)


---

# skill: product-listing

Use to write a product title and description, เขียนรายละเอียดสินค้า, ตั้งชื่อสินค้า, ลงขาย Shopee Lazada TikTok

# Write a product listing

1. Get the facts: product, brand, size, colour, material, price, who it is for. Missing: write `(รอยืนยัน)`.
2. Write the title in this order:
   - Shopee: brand + main search word + model + size + 1 strong point
   - Lazada: brand + product name + model + size or colour
   - TikTok Shop: main search word + strong point + size + brand
3. Put the main search word in the first 40 characters.
4. Write the description: 1 line on who it is for, then 4 to 6 bullets. One fact with a number in each bullet. Then size, what is in the box, how to care for it.
   Use only facts the user gave, and give the price. The user asks you to write a claim from step 6: leave it out, and say which one and why under the listing.
5. Food, supplement or cosmetic: ask for the อย. or จดแจ้ง number. No number: write `(รอยืนยัน)`.
6. Read it again and delete:
   - health and body: รักษา (โรค สิว) · หายขาด · ป้องกันโรค · ลดเบาหวาน · ลดความดัน · ต้านมะเร็ง · ลดน้ำหนัก · ผิวขาว · ขาวใน 7 วัน · ลบฝ้า · ล้างสารพิษ
   - sure results: ปลอดภัย 100% · ไม่มีผลข้างเคียง · เห็นผลทันที · การันตีผล · อย. รับรอง · แพทย์แนะนำ
   - อันดับ 1 · ถูกที่สุด · ดีที่สุด · ของแท้ 100% · ส่งฟรี in the title · emoji.

Example title (Shopee): ร้านผ้าไทย กระเป๋าผ้าแคนวาส รุ่น Tote ใบใหญ่ 40x35 ซม. ใส่โน้ตบุ๊ก 14 นิ้วได้

Example bullet: ผ้าแคนวาสหนา 12 ออนซ์ รับน้ำหนักได้ 8 กก.
(Not: กระเป๋าคุณภาพดี สวยมาก)

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
