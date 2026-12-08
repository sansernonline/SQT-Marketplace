# คลิปสั้นต้องมีอะไรบ้าง และ skill วิดีโอของ graphic-design ขาดอะไร

ตรวจเมื่อ 2026-12-08 · เทียบกับ plugin `graphic-design` 0.47.7 · คลิปทดลองที่ทำตามข้อเสนอนี้อยู่ที่ `Lite Viewer - Light Weight Remote Desktop/assets/video/teaser-10s/`

## สรุป

skill ปัจจุบันครอบคลุมเรื่องบทกับการตัดต่อไว้ดีแล้ว ส่วนที่ยังขาดมี 4 จุด ได้แก่ ตัวละครในวิดีโอ ช่องเสียงประกอบใน shot list ระดับเพลงเทียบกับเสียงพูดที่ลิงก์ไปหาแต่ไม่มีอยู่จริง และเครื่องมือทำคลิปจากหน้าจอ HTML ข้อเสนอด้านล่างยังไม่ได้แก้ลง skill ต้องให้เจ้าของดูก่อน

## องค์ประกอบของคลิปสั้น เทียบกับ skill

| องค์ประกอบ | ที่แหล่งข้อมูลบอก | skill ตอนนี้ | ช่องว่าง |
|---|---|---|---|
| ข้อความเดียว + CTA เดียว | ปิดด้วย CTA ที่ชัด [3] | `video-script` ข้อ 1, 4 | ไม่มี |
| Hook | TikTok ให้บอกคุณค่าใน 3 วินาทีแรก [1] ส่วนเอกสารอีกชุดของ TikTok ใช้ 6 วินาที [2] | `clip-script.md` ข้อ 3 ใช้ 3 วินาที | ไม่มี |
| บทและ beat sheet | คลิปต่ำกว่า 5 นาทีใช้บท 1–2 หน้า [4] · คลิปสาธิตซอฟต์แวร์ให้เริ่มจากผลลัพธ์ ไม่ใช่พาทัวร์หน้าจอ [5] | `video-script` ครบ | ยังไม่มีแบบสำหรับคลิปสาธิตแอป (เริ่มจากผลลัพธ์ · ซูมเข้าปุ่มที่กด) |
| ตัวละคร | ทำแผ่นอ้างอิงก่อนสร้างภาพ: มุมหน้า 3/4 ข้าง · สีหน้า · รายการสิ่งที่ห้ามเปลี่ยน [6][7] | มีแค่ `brand-kit/style-lock` ซึ่งเขียนไว้สำหรับภาพนิ่ง · `video-script` ไม่ได้ลิงก์ไปหา | **ขาด** แผ่นตัวละครสำหรับวิดีโอ: บทบาทในเรื่อง · หน้าตา · เสียงพากย์ของตัวละคร · รายการห้าม |
| Storyboard | ใส่จังหวะเสียงพูด เสียงประกอบ และเพลงลงใน storyboard [8] | มี thumbnail storyboard | storyboard ยังไม่มีช่องสำหรับจังหวะเสียง |
| เสียงพากย์ | — | `narration-th` ละเอียดมาก | ไม่มี |
| เพลงและเสียงประกอบ (SFX) | การทำเสียงประกอบเป็นส่วนหนึ่งของการตัดต่อ [4] · เพลงต่ำกว่าเสียงพูดราว 15–20 dB [9] | shot list รวมไว้ในช่องเดียวว่า "Voice-over / sound" · `principles/.../audio.md` ข้อ 3 บอกว่า "ตัวเลขอยู่ใน video-editing" แต่ใน `video-editing` ไม่มีตัวเลขนี้ (ค้นด้วย grep แล้ว ไม่พบ) | **ขาด** ช่อง SFX กับจังหวะเพลงใน shot list · **ลิงก์เสีย** ตัวเลขระดับเพลงใต้เสียงพูดและการลดเสียงเพลงขณะมีเสียงพูด (ducking) |
| เปิดเสียงหรือปิดเสียง | TikTok บอกว่าเป็นแพลตฟอร์มที่คนดูเปิดเสียง [2] · ข้อความบนจอ 5–10 คำต่อวินาที [1] | skill เน้นให้ดูรู้เรื่องแม้ปิดเสียง | ควรเขียนให้ชัดว่าต้องได้ทั้งสองแบบ ทำบทให้ดูรู้เรื่องตอนปิดเสียง และใช้เสียงเสริมตอนเปิดเสียง |
| ซับไทย · ความดัง · export | — | `video-editing` ครบ มีสคริปต์ตรวจ | ไม่มี |
| เครื่องมือทำคลิปจากหน้าจอแอปหรือ mockup | บันทึกภาพให้ถูกสัดส่วนตั้งแต่ต้น [10] | `production-tools.md` บอกให้ใช้ HyperFrames หรือ Remotion แต่ไม่มีสคริปต์ให้ใช้ | **ขาด** วิธีทำ: หน้า HTML ที่มีฟังก์ชัน `seek(t)` → Playwright จับภาพทีละเฟรม → ffmpeg ไม่ต้องติดตั้งอะไรเพิ่ม คลิป Lite Viewer ทำด้วยวิธีนี้ |

## ข้อเสนอแก้ skill (ยังไม่ได้แก้)

| # | แก้ที่ | ทำอะไร |
|---|---|---|
| 1 | `video-script/references/` ไฟล์ใหม่ `characters.md` + ลิงก์จาก `clip-script.md` | แผ่นตัวละคร: ชื่อและบทบาท · หน้าตา (ภาพอ้างอิงที่อนุมัติแล้ว 1 ภาพ) · เสียงพากย์ (engine · voice · rate) · รายการห้าม · ตรวจทุก shot ว่าตรงแผ่น |
| 2 | `video-script/references/shot-list-template.md` | แยกช่อง "Voice-over" กับ "SFX / music cue" และให้ storyboard ระบุจังหวะเสียง |
| 3 | `video-editing` ข้อ 5 หรือ `references/loudness-and-slides.md` | ใส่ตัวเลขระดับเพลงใต้เสียงพูดและ ducking พร้อมแหล่งที่มา แล้วตรวจว่าลิงก์จาก `audio.md` ข้อ 3 ไปถึง |
| 4 | `video-editing/scripts/` สคริปต์ใหม่ `html_to_video.py` | ยกมาจาก `teaser-10s/src/render.py` ให้ใช้ได้ทั่วไป: รับไฟล์ HTML ความยาว และ fps แล้วออกเป็น MP4 พร้อม storyboard |
| 0 | `video-script/SKILL.md` + `clip-script.md` ส่วน "Look like real use" | **แก้แล้ว 2026-12-08 ตามที่เจ้าของสั่ง:** ภาพต้องเหมือนการใช้งานจริง ใช้หน้าจอจริงหรือสถานะจริงของแอป ห้ามแต่งการ์ดขึ้นเอง และชื่อหรือป้ายโผล่ในภาพได้ครั้งเดียวต่อเฟรม |
| 5 | `clip-script.md` | เพิ่มรูปแบบคลิปสาธิตแอป: เริ่มจากผลลัพธ์ · 1 shot = 1 การกระทำ · ซูมเข้าจุดที่กด · ใช้ข้อมูลตัวอย่าง ไม่ใช้ข้อมูลจริงของลูกค้า |

## แหล่งที่มา (ดูเมื่อ 2026-12-08)

1. [TikTok Ads — Creative best practices for performance ads](https://ads.tiktok.com/help/article/creative-best-practices) · ทางการ
2. [TikTok — Creative Codes](https://ads.tiktok.com/business/library/Creative_Codes_ENG.pdf) และ [Auction Ads Creative Tips](https://ads.tiktok.com/business/library/Auction_Ads_Creative_Tips.pdf) · ทางการ
3. [ClickUp — Marketing video production](https://clickup.com/blog/?p=461211)
4. [Descript — How to plan a video production](https://descript.com/blog/article/how-to-plan-a-video-production)
5. [Descript — Software demo videos](https://www.descript.com/blog/article/software-demo-videos)
6. [Renderforest — Character consistency in AI videos](https://www.renderforest.com/blog/maintain-character-consistency-ai-videos)
7. [SSW Rules — Consistent AI-generated characters](https://www.ssw.com.au/rules/consistent-ai-generated-characters)
8. [Celtx Blog — Storyboard](https://blog.celtx.com/?p=13552)
9. [Viva Media — Create a short video (2026)](https://vivamedia.ca/blog/create-a-short-video)
10. [Process Street — Product demo video](https://www.process.st/product-demo-video/)

ป้ายหลักฐาน: แถวที่อ้างแหล่ง 1–2 เป็น `จากแหล่ง` (TikTok ทางการ) · ตัวเลข 15–20 dB และเรื่องตัวละครมาจากบล็อกของผู้ขายเครื่องมือ ยังไม่ถึง 3 แหล่งอิสระ จึงเป็น `(รอยืนยัน · agent: หาแหล่งมาตรฐานด้านเสียง เช่น EBU หรือ Netflix sound mix spec)` · ช่องว่างใน skill เป็น `ตรวจจริง` (อ่านไฟล์และ grep ใน repo วันนี้)
