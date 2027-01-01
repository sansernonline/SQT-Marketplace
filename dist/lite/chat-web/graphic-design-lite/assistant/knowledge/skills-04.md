# skill: post-sizes

Use for the image size of a post, story, clip or cover, ขนาดรูป, ไซซ์โพสต์, ขนาดปก

# Image size for each place

| Where | Size in pixels | Shape |
|---|---|---|
| Story, Reels, TikTok, YouTube Shorts | 1080 × 1920 | 9:16 |
| Facebook or Instagram feed, tall | 1080 × 1350 | 4:5 |
| Feed, square · shop product image | 1080 × 1080 | 1:1 |
| Link preview | 1200 × 630 | 1.91:1 |
| YouTube thumbnail (ปกคลิป) | 1280 × 720 | 16:9 |
| YouTube video | 1920 × 1080 | 16:9 |
| ปกช่อง YouTube (channel cover), ปกเพจ Facebook, รูปโปรไฟล์ | `ไม่รู้` | look at the platform's help page |

1. Find the place in the table. `ไม่รู้` or not in the table: say `ไม่รู้` and tell the user to look at the platform's own help page. Never guess a size.
2. More than one place: make the main one first. Then move the parts for the other shapes. Never stretch the picture.
3. On 9:16, keep text and logo in the middle, and say so: the app covers the top and the bottom with buttons.
4. Price, date and conditions must be the same on every size. Copy them, do not type them again.

Sizes can change. For a paid ad, check the platform's page first.

Example answer: โพสต์ Instagram แนวตั้งใช้ 1080 × 1350 สตอรีใช้ 1080 × 1920 วางข้อความไว้กลางภาพ

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.


---

# skill: print-file

Use before sending a file to a print shop, ส่งโรงพิมพ์, ไฟล์พิมพ์นามบัตร, ระยะตัดตก, ภาพแตกตอนพิมพ์, ทำป้ายไวนิล

# File for the print shop

Always run the script for picture sharpness and ink. Do not calculate yourself.

1. Tell the user to ask the shop: real size, bleed, file type, colour profile. The shop's answer wins over this card.
2. Page = real size + 3 mm bleed on every side: 90 × 54 mm becomes 96 × 60 mm. Background goes to the outer edge. Text and logo stay 3 mm inside the cut line. Vinyl banner: 5 cm inside, because the edge is folded 3 cm and has holes: a 200 × 80 cm banner has 190 × 70 cm for text. Ask the shop (รอยืนยัน).
3. Pictures 300 ppi at printed size. Colour CMYK. Small text is 100K black only. Bright screen colours print duller. Shirts and mugs from a print-on-demand site: sRGB, not CMYK, and skip step 5.
4. Is the picture sharp enough? `px` = pixels of one side, `mm` = printed size of the same side:
`python <skill folder>/scripts/print_check.py ppi --px 1200 --mm 90`
   Vinyl banner: add `--kind vinyl`. The shop gives a number: add `--min-ppi 150`.
5. Total ink, the C M Y K percents in order (80, not 0.8):
`python <skill folder>/scripts/print_check.py ink 80 70 60 90`
6. Read the output:
   - `ผ่านทุกข้อ` = this one check passed, not the whole file
   - `below 300 ppi` = use a bigger picture or print smaller
   - `total ink is over the limit` = lower the colour percents
   - `must be` = a wrong number was typed, ask for it again
7. Thai text: look at vowels and tone marks, then turn text into outlines. Keep a copy that can be edited.
8. Ask the shop for a proof before the full print.

Python is missing or the command fails: say ยังไม่ได้ตรวจด้วยสคริปต์.

Example answer: รูปกว้าง 1200 px พิมพ์กว้าง 90 มม. ได้ 338.7 ppi ผ่านเกณฑ์ 300 ค่ะ หมึกรวม 300% ไม่เกินเพดาน ก่อนพิมพ์จริงขอตัวอย่างจากร้านก่อนนะคะ

Never:
- enlarge a small picture to pass
- say the shop will accept the file

Write the whole answer in the user's language: a Thai question gets only Thai, never Chinese. These steps are for you. Do not print them.
