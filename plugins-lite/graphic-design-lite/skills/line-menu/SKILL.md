---
name: line-menu
description: Use to make or check a LINE rich menu, ทำริชเมนู, เมนู LINE OA, ปุ่มเมนูไลน์, rich menu
---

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
