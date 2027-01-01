# skill: shop-photo

Use for product photos on Shopee, Lazada or TikTok Shop, ถ่ายรูปสินค้า, รูปปกสินค้า, รูปโดนปฏิเสธ, รูปลงร้าน

# Product photos for an online shop

1. Get: the product, its colours and sizes, which shop sites, phone or camera.
2. Give the set-up: soft light from a window at the side, ceiling lamp off, white paper curved behind the product, lens wiped.
   Clothes: iron first, hang flat or wear, show front, back and the size label.
3. Give a shot list:
   - cover: one real product, straight on, all of it in the picture, plain background, filling most of the frame
   - back, side, top or inside
   - close-up of the material
   - size: in a hand or next to a known object
   - in use
   - each colour, same angle as the cover
4. Export: square 1:1, 1000 × 1000 px or larger, JPG. Keep the originals with no text.
5. Check every picture, not only the cover:
   - no phone number, LINE, QR code, link or other shop site's logo
   - no frame, sticker or watermark over the product
   - the colour matches the real item
   - your own photo, not another shop's
6. File size, number of pictures and cover rules change. Say: ดูหน้าอัปโหลดของแต่ละแพลตฟอร์มก่อนลงจริง

Example (แก้วเซรามิก 3 สี):
1. ปก: แก้วขาว 1 ใบ เต็มใบ พื้นขาว ไม่มีข้อความ
2. หูแก้วระยะใกล้
3. ถือในมือให้เห็นขนาด
4. แก้ว 3 สีวางเรียงกัน
5. ใช้จริงบนโต๊ะ
ต้องแก้: รูปที่ 2 มี QR ของ LINE ที่มุม ให้ลบออก

Never:
- edit the product until it looks different from what is sent
- give a limit of a shop site from memory. Write `(รอยืนยัน)`.
- say a picture will surely pass

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: subtitle-check

Use to write or check Thai subtitles in an .srt file, ทำซับไทย, ตรวจซับ, ไฟล์ srt, ซับเร็วเกินไป

# Write or check a Thai .srt

1. Get the finished clip's text with times, or the `.srt` file. No times: ask, never make them up.
2. Write each subtitle like the example. Number from 1, one empty line between, save as UTF-8.
   - at most 2 lines, 35 letters a line, not counting vowels above or below and tone marks, break between words
   - on screen 1 to 7 seconds, not over the one before
   - no full stop, `?` or dash. Use `…`, not `...`
3. Run:
`python <skill folder>/scripts/srt_check.py ep01.srt`
4. Read the output:
   - `ep01.srt: ผ่าน` = the form is right
   - `found 6 findings` = 6 things to fix, one per line above it, with the subtitle number
   - `shorter than` = keep it on screen longer · `longer than` = split it
   - `reads 42.0 characters per second, over 17` = too fast: split it or cut repeated words
   - `starts before the previous subtitle ends` = fix the times
   - `not UTF-8` = save the file again as UTF-8
5. Fix, then run again until it says `ผ่าน`.
6. Ask the user to check names, prices and numbers by ear. The script cannot hear.

No script here: say ยังไม่ได้ตรวจด้วยสคริปต์, never `ผ่าน`. Compare by eye: does one start before the last one ends (ซ้อนกัน)? Is it under 1 second (เร็วเกินไป)? Over 35 letters a line, counted as in step 2?

Example file:
```
1
00:00:00,500 --> 00:00:02,800
สวัสดีค่ะ วันนี้มาชงกาแฟกัน

2
00:00:03,000 --> 00:00:06,500
ใช้กาแฟบด 15 กรัม
กับน้ำร้อน 1 แก้ว
```
Example answer: ตรวจแล้วผ่าน 2 ซับ ช่วยฟังเทียบตัวเลข 15 กรัมอีกครั้งนะคะ

Never:
- say it passed without running the script
- change the meaning to make a line shorter

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
