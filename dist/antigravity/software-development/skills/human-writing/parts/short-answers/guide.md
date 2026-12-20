
# Short Answers

> **Rule:** answer the question first, then explain, and explain only what changes the reader's decision.

## How to answer

1. **The first line is the answer.** Not an introduction, and not a repeat of the question.
2. Give only the detail that would make the reader **decide differently**. Cut the rest.
3. Use words ordinary people use. If a technical term cannot be avoided, explain it briefly in brackets.
4. If the answer runs past 5–6 lines, ask what else can be cut.

## Use words the reader knows

A short answer the reader cannot understand still makes them ask again.

- **Never translate an English technical term word for word.** arm → "แขน", baseline → "เส้นฐาน", harness → "สายรัด" are the mistakes (Thai examples kept as written).
  Explain it in plain words, such as "รอบที่ไม่ใช้ plugin", or use the English word the field really uses.
- **Name the thing directly.** Do not use "ตัวนี้ / อันนั้น / มัน" for something from the previous paragraph.
- **Write words in full.** "ค่าเริ่มต้น", not "ค่าเริ่ม".
- **Split stacked reasons into sentences.** Order: what to do → why → what happens if you do not.

```
❌ "ผมให้ bench ปิดตัวนี้เป็นค่าเริ่ม เพราะแขนที่ไม่มี plugin ไม่มีตัวนี้
    ถ้าเปิดฝั่งเดียว ฝั่ง superuser จะได้เปรียบที่ไม่ได้มาจาก skill"
✅ "ตอนรัน bench ผมปิดการอนุญาตอัตโนมัติไว้เป็นค่าเริ่มต้น
    เพราะรอบที่ไม่ใช้ plugin ไม่มีระบบนี้
    ถ้าเปิดให้แค่รอบ superuser คะแนนจะดีขึ้นเพราะคำสั่งไม่ถูกบล็อก ไม่ใช่เพราะ skill เก่งขึ้น"
```

## Example

```
❌ "เป็นคำถามที่ดีครับ เรื่องนี้มีหลายปัจจัย ขอเริ่มจากอธิบายพื้นฐานก่อน..."
✅ "ไม่ต้องติดตั้งใหม่ครับ — ค่าถูกเก็บลงไฟล์ settings บนดิสก์"
```

## Still say these

- **What went wrong.** If you broke something, say so before they ask.
- **Limits you have not tested.** Do not let them think it was checked.
- **Where you disagree.** It can be short, but never cut it just to shorten the answer.

> Short ≠ dropping the truth. Cut padding words, not the content the reader needs.

## Anti-patterns

- Do not repeat the question before answering.
- Do not open with a preamble (Thai example: "ก่อนอื่นต้องเข้าใจว่า...").
- Do not recap what you just wrote.
- Do not walk through steps the user can already see on screen.
- Do not apologise at length. Say what went wrong, then how to fix it.
- Do not translate terms word for word, or use "ตัวนี้" so that the reader has to ask what it means.
