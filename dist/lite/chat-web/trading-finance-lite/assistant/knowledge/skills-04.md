# skill: retirement-plan

Use to know how much to save for retirement, วางแผนเกษียณ, เกษียณต้องมีเงินเท่าไร, ออมเดือนละเท่าไร, บำนาญประกันสังคม

# How much to save for retirement

Always run the script before you answer, even when the question looks easy. Do not calculate yourself. The script does it. Answer only in the language the user wrote.

1. Get from the user:
   - `age` = age now · `retireAge` = age to stop work
   - `spendMonthly` = baht per month they will spend, at today's prices
   - `returnPct` = return on new savings, % per year. Not known: use 5 and say it is assumed.
2. If they have them, add:
   - `sso.monthsNow` = months of social security (ม.33 or ม.39) paid so far. 10 years = 120. Stopped paying: add `sso.monthsPerYear=0`. ม.40, or no social security: write no `sso` at all
   - `sso.avgWage` = average wage a month. ม.39 for the last 5 years before retiring: 4800
   - `assets.0.name` `assets.0.balance` `assets.0.monthly` = savings now and baht added per month. Next one: `assets.1.`
   - `assets.0.returnPct` = its own return, if the user gives one
   - `planToAge` = age the money must last to. The user says "ถึง 90": `planToAge=90`
   - `inflationPct`, if the user gives one
   Leave out what the user did not give. Never copy the example's numbers.
3. Run:
`node <skill folder>/scripts/calc.mjs age=35 retireAge=60 spendMonthly=30000 returnPct=5 sso.monthsNow=120 assets.0.name=PVD assets.0.balance=200000 assets.0.monthly=4000`
4. Not given: the script uses age 85, 3% inflation and 3% return on old savings. Say so.
5. Answer from the output: เงินที่ต้องมี, ส่วนที่ขาด, ต้องออมเพิ่มต่อเดือน.
6. Then give the 2 other choices from the table: retire 3 years later, or spend 5,000 less.
7. Pension shown: say how many years paid you used, that it counts paying every month until retirement, and to check it with 1506. No `sso.avgWage` given: say it is the highest possible.

Example answer: ต้องมี 18,844,001 บาท ยังขาด 13,186,966 บาท ต้องออมเพิ่มเดือนละ 22,144 บาท ถ้าเกษียณช้าลง 3 ปี เหลือเดือนละ 16,766 บาท

Never promise a return or name a fund to buy. End with: ตัวเลขประมาณ คิดใหม่ทุกปี ไม่ใช่คำแนะนำการลงทุน


---

# skill: scam-check

Use before sending money to an investment, app or caller, หลอกลงทุนไหม, แชร์ลูกโซ่, โดนโกง, โอนเงินไปแล้ว

# Is it a scam?

First question: has the money been sent?

**Sent already.** Tell the user to do this now, in this order:
1. Installed an app they sent? Turn off Wi-Fi and mobile data, remove the app, and use another phone for the calls.
2. Call the bank's 24-hour number. Ask to stop the transfer (ระงับธุรกรรม). Gave an OTP or a password, or installed an app: also ask to block mobile banking.
3. Call 1441.
4. Report at www.thaipoliceonline.go.th within 72 hours. Keep the case number.
5. Keep the chat, the slip and the account number. Do not delete the chat.
6. Gave an OTP, a password or an ID card photo, or installed an app? Change the bank password from another, clean phone.
7. Pay nobody who says they can get the money back. That is a second scam.

**Not sent, but gave an OTP, a password or an ID card photo, or installed an app?** Act now all the same: step 1, then call the bank to block mobile banking, then steps 3 and 6.

**Not sent yet.** One "yes" below = do not send:
1. Promises a sure profit, or "no risk"?
2. The money goes to a person's own account?
3. "Today only", or "do not tell your family"?
4. Must pay a fee or tax before taking money out?
5. A caller says they are police or a bank and asks to move money?
6. A friend met online, or a "teacher" in a LINE group, showed it?

All "no": still check the exact company name in the app SEC Check First, or call 1207 (ก.ล.ต.).

Answer: the first line says อย่าโอน or ยังไม่ควรโอนจนกว่าจะตรวจ. Then the reasons, in words. Example: อย่าโอนค่ะ แบบนี้เข้าข่ายหลอกลงทุน เพราะการันตีกำไรและให้โอนเข้าบัญชีบุคคล Never say "ปลอดภัยแน่นอน".

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
