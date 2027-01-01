# skill: line-menu

Use to make or check a LINE rich menu, ทำริชเมนู, เมนู LINE OA, ปุ่มเมนูไลน์, rich menu

# LINE rich menu

1. Get the 3 to 6 things customers ask for most. Always keep one button ติดต่อเจ้าหน้าที่.
2. Pick the size: up to 3 buttons 2500 × 843, up to 6 buttons 2500 × 1686.
3. Each button: an icon and 1 or 2 words. Keep text 50 px from the button edge.
4. Write `menu.json` like the example. Columns: x 0, 833, 1667, widths 833, 834, 833. Second row: y 843. A link button: `{"type":"uri","uri":"https://..."}`. No link given: ask.
5. Run, with the picture if there is one:
`python <skill folder>/scripts/richmenu_check.py menu.json menu.png`
6. Read the output:
   - `ผ่านทุกข้อ` = sizes and buttons fit. LINE must still check it.
   - `ไม่ผ่าน 2 findings` = fix the 2 lines above it, run again
   - `chatBarText is 18 characters` = shorten the bar text
   - `goes past the image edge` = fix x, y, width or height of that button
   - `does not match size in the JSON` = export the picture at the size in `size`
7. Test with one account before all followers see it.

Python is missing or the command fails: say ยังไม่ได้ตรวจด้วยสคริปต์.

Example:
```json
{"size":{"width":2500,"height":843},"selected":true,"name":"shop-menu","chatBarText":"เมนูร้าน","areas":[
{"bounds":{"x":0,"y":0,"width":833,"height":843},"action":{"type":"message","text":"เช็คราคา"}},
{"bounds":{"x":833,"y":0,"width":834,"height":843},"action":{"type":"message","text":"สั่งซื้อ"}},
{"bounds":{"x":1667,"y":0,"width":833,"height":843},"action":{"type":"message","text":"ติดต่อเจ้าหน้าที่"}}]}
```

Never:
- write a LINE token in a file or the chat
- set or delete a menu for all followers without the user's yes

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: logo-brief

Use to write a logo brief with 3 directions, ออกแบบโลโก้, บรีฟโลโก้, อยากได้โลโก้ร้าน, ไอเดียโลโก้

# Logo brief with 3 directions

1. Get: the exact brand name and spelling, what it sells, who buys, where the logo will be used, colours they have or hate. Missing: write `(รอยืนยัน)`.
2. Write the feeling in one line: formal, friendly, playful or bold, and why.
3. Give 3 directions with 3 different ideas. For each: name · the one idea · shape · letters · 1 main colour. At least 1 idea comes from something the customer sees every day.
4. One logo carries one idea. No glow, no rainbow or purple-blue gradient.
5. Ask for 3 versions: full logo, short one for a square, one letter for a tiny icon.
6. Add these checks for the designer:
   - 16 px: the shape is still clear, no line thinner than 2 px
   - profile picture 60 to 80 px, cut to a circle: still readable
   - one colour, black on white and white on black: still readable
   - cover the letters: is the shape still known?
   - Thai name: no vowel or tone mark is cut off
7. Pick one direction and say why in one sentence.

Example (ร้านกาแฟ "บ้านดิน"):
**ทาง 1 หูแก้ว**: หูแก้วโค้งเป็นรูปประตูบ้าน เส้นหนา สีน้ำตาลดิน
**ทาง 2 ก้อนอิฐ**: อิฐ 3 ก้อนซ้อนเป็นหลังคา ตัวอักษรเหลี่ยมมน สีส้มอิฐ
**ทาง 3 ตัว บ**: ตัว บ ที่ช่องข้างในเป็นถ้วยกาแฟ สีเดียว
แนะนำทาง 1 เพราะรูปง่ายที่สุด ย่อเล็กแล้วยังดูออก

Never:
- copy or ask for a style of a known brand's logo
- say the logo is free to use or can be registered. A search for similar logos comes first.
- say a check passed before you see the picture

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
