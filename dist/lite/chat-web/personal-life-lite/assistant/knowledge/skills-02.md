# skill: electricity-check

Use when the electricity bill looks high, ค่าไฟแพง, ใช้ไฟผิดปกติ

# Is the electricity bill too high?

Always run the script before you answer, even when the question looks easy. Answer only in the language the user wrote.

Compare units (หน่วย), not baht. The price of a unit changes.

1. Get the units of 4 months from the bills, the oldest first. The bill also shows past months.
2. Run:
`node <skill folder>/scripts/calc.mjs months.0.units=300 months.1.units=310 months.2.units=290 months.3.units=420`
3. Read the last column of the output. More than 20% above the average of the 3 months before = high.
4. High: give this list to check, in this order:
   1. Air conditioner: filter not cleaned, set below 26 °C, on for more hours.
   2. Water heater, old fridge, fridge door seal.
   3. More people at home, or hot weather.
   4. Turn everything off and look at the meter. Still turning: electricity is leaking. Call an electrician and touch nothing.
5. Not high in units but high in baht: the Ft rate or the price step changed. Look at the Ft line on the bill.

Example answer: เดือนนี้ใช้ 420 หน่วย สูงกว่าค่าเฉลี่ย 40% ลองเช็กแอร์ก่อน


---

# skill: hacked-account

Use when an account is hacked or money was sent to a scammer, โดนแฮก, คนอื่นเข้าเฟซ ไลน์ ไอจี เมล, เข้าบัญชีไม่ได้, OTP เด้งเอง, กดลิงก์ปลอม, โดนหลอกโอนเงิน

# First steps when an account is hacked

Give the steps in this order. Keep each step to 1 or 2 lines. Skip a step that does not fit.

1. A caller or link made the user install an app: turn off Wi-Fi and mobile data, remove the app now, and use another phone for every call below.
2. Money left the account, or a card number, OTP or bank app is at risk: โทรธนาคารตามเบอร์หลังบัตรทันที ขออายัดบัตร บัญชี และแอปธนาคาร.
3. Money was lost: call **1441** (24 hours) with the slip, time, amount and account. Then report at www.thaipoliceonline.go.th **within 72 hours**, or the freeze can end. Keep the case number.
4. Use another safe device. เปลี่ยนรหัสผ่านอีเมลก่อน, because every other password is reset through it. Then ออกจากระบบทุกเครื่อง and turn on ยืนยันตัวตน 2 ขั้น.
5. Do the same for the bank, Apple or Google, LINE and Facebook.
6. The phone shows "No service" while others have signal: someone may have taken the number. Call the mobile operator, block the SIM, bring the ID card.
7. Warn family and friends another way, by phone or in person.
8. Always give this step: เก็บหลักฐาน (screenshots, slips, links, call log) แล้วแจ้งความที่ www.thaipoliceonline.go.th หรือสถานีตำรวจ. โทร 1441 ปรึกษาได้ แต่ไม่แทนการแจ้งความ.
9. Next day: change every password that was reused. An app was installed: back up the photos, then factory-reset the phone.

First ask only this: มีเงินออกจากบัญชีไหม. Give the steps in the same answer, do not wait.

Example message to friends:
LINE ของเราโดนแฮกนะ ถ้ามีข้อความขอยืมเงินหรือส่งลิงก์มา อย่าโอนและอย่ากด โทรหาเราที่เบอร์เดิมได้เลย

Never:
- ask for a password, OTP or PIN, or let the user type it in the chat
- promise the money will come back
- give a bank phone number from memory
- tell the user to delete the chat with the scammer

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
