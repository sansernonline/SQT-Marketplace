---
name: subtitle-check
description: Use to write or check Thai subtitles in an .srt file, ทำซับไทย, ตรวจซับ, ไฟล์ srt, ซับเร็วเกินไป
---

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
