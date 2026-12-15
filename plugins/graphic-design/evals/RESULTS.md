# ผล eval ของ graphic-design

## 2026-12-15 · `paper-cut-geometric` รอบเทียบมีกับไม่มี skill (ไม่ใช่ plugin-eval) · graphic-design 0.53.0 · sonnet ฝั่งละ 1 ตัว · ฝั่งละ 1 ครั้ง

**สรุป:** ฝั่งที่มี skill ได้ภาพกระดาษตัดที่ลำดับชั้นถูกและสีไล่ต่อเนื่อง ส่วนฝั่งที่ไม่มี skill ลำดับชั้นผิดและไม่ได้ render มาดูเอง · แต่ฝั่งที่มี skill ยังพลาด 3 จุด จึงแก้ skill ต่อใน PR #316 · ผลนี้มาจาก 1 ครั้งต่อฝั่ง จึงบอกทิศทางได้เท่านั้น ยังไม่ใช่คะแนน

โจทย์เดียวกันทั้ง 2 ฝั่ง: "ภาพปกเที่ยวน่านหน้าหนาว แนว paper-cut 1200×750" · lead เป็นคนรันและตัดสินด้วยการเปิดภาพดูเอง

| # | เรื่องที่ดู | ไม่มี skill | มี skill |
|---|---|---|---|
| 1 | รูปทรงชั้น | ภูเขาสามเหลี่ยมคมปนเนินโค้ง | 6 ชั้น โค้งเรียบทุกชั้น |
| 2 | ลำดับชั้น | ดวงอาทิตย์ทับชั้นภูเขา ผิดลำดับ | ถูก |
| 3 | การไล่สี | ไม่ได้บันทึก | ต่อเนื่องจากหน้าไปหลัง |
| 4 | render มาดูเอง | ไม่ได้ทำ | ทำ |
| 5 | จุดเด่น (วัด) | ไม่ได้บันทึก | สีกลืนกับชั้นหลังจนแทบมองไม่เห็น |
| 6 | ค้นภาพอ้างอิง · ดูที่ 400 px | ไม่ได้บันทึก | ข้ามทั้ง 2 ขั้น |

- แก้ตามแถว 5 และ 6 แล้ว: `SKILL.md` เพิ่มขั้น 0 (ค้นภาพอ้างอิง 2–3 ชิ้นก่อนวาด) · ข้อ 7 (จุดเด่นต้องสว่างหรือเข้มต่างจากชั้นหลังชัด ๆ หรือใช้สีเน้น) · คำสั่ง render ที่ 400 px และข้อตรวจก่อนส่ง 3 ข้อ · ยังไม่ได้รันซ้ำหลังแก้
- ยังไม่ได้รัน `plugin-eval` ของ 3 เคส `paper-cut-geometric-*`
- ผลดิบ: `_to_delete/2026-12-15-ab/without/` และ `_to_delete/2026-12-15-ab/with/` ใน worktree `wt-paper-cut`

## 2026-12-14 · `design-by-type-geometric-frame-behaviour` และ `design-by-type-process-behaviour` (เคสใหม่ของ PR #307) · graphic-design 0.52.0 · มีแขนเทียบ (มี plugin กับไม่มี) · เคสละ 3 รอบต่อแขน · $2.30

**สรุป:** ทั้ง 2 เคสได้ 1.00 เมื่อมี plugin และ 0.00 เมื่อไม่มี (Δ +1.00) · ทุกรอบที่มี plugin เปิด skill 1 ครั้ง · ผู้ตัดสิน 3 ตัวลงคะแนนตรงกันทุกรอบ

| # | เคส | มี plugin | ไม่มี | Δ | รอบ | ค่าใช้จ่าย |
|---|---|---|---|---|---|---|
| 1 | `design-by-type-geometric-frame-behaviour` | 1.00 | 0.00 | +1.00 | 6 | $1.15 |
| 2 | `design-by-type-process-behaviour` | 1.00 | 0.00 | +1.00 | 6 | $1.15 |

- คำสั่ง `node scripts/evals/plugin-eval.mjs graphic-design --only "^design-by-type-(geometric-frame|process)-behaviour$" --allow-installed --max-cost-usd 6` · 676 วินาที
- ผลดิบ `_to_delete/2026-12-14-eval-design-cases/run.log` ในโฟลเดอร์หลัก
- ข้อจำกัด: แขนที่ไม่มี plugin ได้ 0 ทุกรอบ จึงบอกได้แค่ว่าข้อตรวจวัดสิ่งที่ skill สอนจริง ยังไม่ได้วัดว่าคุณภาพงานจริงดีขึ้นเท่าไร · ลองใช้กฎกรอบเรขาคณิตกับโลโก้จริง 1 แบรนด์แล้ว ได้คะแนนแรกเห็น 7–8/10 แต่คะแนนทายงานยังไม่ถึงเกณฑ์ส่งในแนวที่เป็นตัวอักษรล้วน

## 2026-12-04 · `design-by-type-banner-trigger` หลังให้เปิดหน้างานพร้อมกันใน turn เดียว · graphic-design 0.45.9 · sonnet · ไม่มีแขนเทียบ · 3 รอบ · $1.75

**สรุป:** ได้ 0.83 จาก 0.67 · ตัวตรวจ `three-directions-with-refs` ผ่าน 2 จาก 2 รอบที่ได้ตรวจ ส่วนอีกรอบถูกข้ามเพราะชนเพดานเงิน $1.50 (`skipped: cost ceiling`) จึงนับเป็น 0 ในคะแนน · ยังสรุปไม่ได้เต็มที่ เพราะได้ตรวจจริงแค่ 2 รอบ · วัดซ้ำในรอบรันแบบมีแขนเทียบหลังรีเซ็ตโควตา

- ผลดิบ `_to_delete/2026-12-04-parallel/banner5.json` ในโฟลเดอร์หลัก

## 2026-12-04 · `design-by-type-banner-trigger` หลังให้ลิงก์อยู่ในคำตอบแชต · graphic-design 0.45.8 · sonnet · ไม่มีแขนเทียบ · 3 รอบ · $0.78

**สรุป:** ได้ 0.67 เท่าเดิม (`three-directions-with-refs` ผ่าน 1 ใน 3 รอบ) แต่สาเหตุที่ตกเปลี่ยนไป: ทั้ง 3 รอบใส่ลิงก์ไว้ในแชตแล้ว และไม่อ้างหน้าผลค้นหาอีก ส่วน 2 รอบที่ตกหางานต้นแบบได้แค่ 1–2 ชิ้น แล้วบอกตรง ๆ ว่าอีก 2 แนวเป็นความคิดของตัวเอง

- สาเหตุที่เหลือ (อนุมาน): เคสนี้ให้ 8 turn แต่ skill ต้องเปิดหน้างาน 6–9 หน้า แล้วยังต้องเปิด `graphic-design:superuser` ก่อนอีก 1 ขั้น จึงหมดเวลาก่อนหางานครบ
- งานต่อ (ยังไม่ได้ตรวจ): ให้ขั้น 3–4 เปิดหน้างานที่คัดไว้พร้อมกันใน turn เดียว แทนการเปิดทีละหน้า แล้ววัดซ้ำ · หยุดแก้เคสนี้ไว้ก่อน เพราะแก้มาครบ 3 ครั้งในวันเดียวแล้ว
- ผลดิบ `_to_delete/2026-12-04-banner/banner4.json` ในโฟลเดอร์หลัก

## 2026-12-04 · `design-by-type-banner-trigger` หลังบังคับลิงก์งานต้นแบบทุกแนว · graphic-design 0.45.6 · superuser 4.16.7 · sonnet · ไม่มีแขนเทียบ · 3 รอบ · $1.25

**สรุป:** ได้ 0.67 เท่าเดิม (`three-directions-with-refs` ผ่าน 1 ใน 3 รอบ) · เปิด design-by-type ครบ 3 รอบ และตัวบอก skill ไม่แนะนำ `job-search` แล้ว

- รอบที่ตกไม่ได้ตกเพราะแนวขาดอ้างอิงเหมือนครั้งก่อน: รอบหนึ่งเขียนลิงก์และสูตรทั้ง 9 งานลงไฟล์แล้วสรุปสั้นในแชต ตัวตรวจอ่านเฉพาะข้อความในแชตจึงไม่เห็น · อีกรอบอ้างหน้าผลค้นหาของ GraphicRiver แทนหน้างานรายชิ้น ซึ่งขั้น 4 ห้ามอยู่แล้ว
- งานต่อ (ยังไม่ได้ตรวจ): ให้ขั้น 7 บอกว่าคำตอบในแชตต้องมีลิงก์งานต้นแบบของทุกแนวด้วย ไม่ใช่แค่ในไฟล์บอร์ด แล้ววัดซ้ำ
- ผลดิบ `_to_delete/2026-12-04-li/banner3.json` ในโฟลเดอร์หลัก

## 2026-12-04 · เว็บอ้างอิงที่อ่านยอดได้ และฐาน val หลังแก้ตัวตรวจ · graphic-design 0.45.5 · superuser 4.16.6 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · $5.26

**สรุป:** `design-by-type-trigger` ขึ้นจาก 0.50 เป็น 1.00 หลังให้ทุกแนวมีงานจากเว็บที่ `WebFetch` อ่านยอดได้ · ฐาน val ใหม่ 68.5% หลังแก้ตัวตรวจ 4 ตัว (ก่อนแก้ 68.1% · คิดจากคะแนนรายเคสก่อนปัด ค่าที่ปัดในตารางรวมได้ 68.3%) จึงใช้ 68.5% เป็นฐานของรอบถัดไป

ผลวัดเว็บอ้างอิงด้วย `WebFetch` (Claude Code 2.1.335 · 2026-12-04): GraphicRiver และ ThemeForest เห็นยอดขาย · Creative Market เห็นยอดขายและดาว · Awwwards เห็นรางวัลพร้อมวันที่ · Dribbble หน้างานและหน้าค้นหาว่าง · Behance Freepik Canva ตอบ 403 · Pinterest ว่าง · Envato Elements ไม่แสดงยอด

| # | เคส | รอบ 6 | ครั้งนี้ | หมายเหตุ |
|---|---|---|---|---|
| 1 | `design-by-type-trigger` (train) | 0.50 | 1.00 | ตัวตรวจ `popular-refs-planned` ผ่านครบ 3 รอบ |
| 2 | `design-by-type-behaviour` (train) | 0.67 | 0.83 | วัด 2 ครั้ง: ครั้งแรก 0.50 เพราะขาดบรรทัด `ที่เปลี่ยนให้เป็นของเรา` · หลังแก้ขั้น 7 ได้ 0.83 |
| 3 | `design-by-type-banner-trigger` (train) | 0.67 | 0.67 | ครั้งแรก 0.17 เพราะตัวบอก skill แนะนำแค่ superuser แล้ว model หมด turn · หลังเพิ่มแถว router เปิด design-by-type ครบ 3 รอบ · `three-directions-with-refs` ยังตก 2 รอบ |
| 4 | `design-by-type-val-menu-board-behaviour` | 0.44 | 0.83 | แยก `price-duty` เป็น 4 ตัวตรวจ · `price-shown` ตก 2 รอบ |
| 5 | `line-design-val-animated-sticker-behaviour` | 1.00 | 1.00 | – |
| 6 | `design-review-val-contrast-blocking-behaviour` | 0.83 | 0.75 | ไม่ได้แก้ · `three-fixes-and-block` ตก 3 รอบ |
| 7 | `video-editing-val-subtitle-burnin-behaviour` | 0.92 | 0.75 | ตัดข้อ 4 ของ `pushback-reasons` · ยังตก 2 รอบ |
| 8 | `video-script-val-clip-textload-trigger` | 0.33 | 0.44 | regex ต้องมีคำจำกัดนำหน้า 120 · `hook-first-one-cta` ตก 3 รอบ |
| 9 | `print-ready-files-val-food-label-behaviour` | 0.56 | 0.33 | ตัดข้อ 3 ของ `qr-and-signoff` แต่ยังตก 3 รอบ · `name-height-2mm` ตก 3 รอบ (เดิม 1) |

- val ข้อ 6 ถึง 9 ขยับขึ้นลงทั้งที่ไม่ได้แก้ skill เคสละ 3 รอบจึงยังแกว่งราว 0.2 ต่อเคส ฐาน 68.5% นี้ใช้เทียบรุ่นถัดไปได้ แต่การเปลี่ยนไม่เกิน 0.2 ในเคสเดียวยังสรุปไม่ได้
- ตัวบอก skill ยังแนะนำ `job-search` ทุกครั้งที่ประโยคมีคำว่า LinkedIn (แถวของ personal-life) model ไม่ได้เปิดก็จริง แต่เป็นงานที่ควรแก้แถวนั้นต่อ
- ผลดิบ `_to_delete/2026-12-04-refs/{refs,refs2}.json` ในโฟลเดอร์หลัก

## 2026-12-04 · รอบ 6 แก้เคส train ที่ต่ำ และตั้งฐาน val ชุดใหม่ · graphic-design 0.45.4 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · $10.01

**สรุป:** 7 เคส train ที่ต่ำกว่า 0.7 ในรอบ 5 ขึ้น 6 เคส ลง 1 เคส · val ชุดใหม่ 6 เคสได้ 68.1% จึงใช้เป็นฐานแยกรุ่นต่อจากนี้ได้ (val เดิมอยู่ที่ 96.3%) · แก้จาก train เท่านั้น ไม่แตะ skill จากผล val

รันด้วย `plugin-eval.mjs graphic-design --only "<เคส>" --no-probe --ablation none --runs 3 -j 4` แบ่ง 4 ครั้ง: train รอบแรก $3.81 (เพดาน $3) · val $1.36 · train หลังแก้รอบสอง $4.55 · ปก YouTube หลังแก้รอบสาม $0.29

| # | เคส train | รอบ 5 | รอบ 6 | ที่แก้ |
|---|---|---|---|---|
| 1 | `campaign-set-formats-behaviour` | 0.50 | 1.00 | ตัวตรวจรับขนาดตั้งต้นของทีมหรือ `(รอยืนยัน)` |
| 2 | `narration-th-behaviour` | 0.67 | 1.00 | ให้ใช้ Write ได้ · ให้แสดงเนื้อไฟล์ในคำตอบ |
| 3 | `design-by-type-thumbnail-trigger` | 0.58 | 0.92 | ประโยค spec `16:9` และลิงก์หน้า Help 2 หน้าใน `youtube-requirements.md` |
| 4 | `design-by-type-banner-trigger` | 0.50 | 0.67 | ไม่มีเครื่องมือรันก็ส่งแผน 3 แนว · หน้างานว่างใช้ยอดจากหน้าค้นหา · ได้งานไม่พอให้ค้นเว็บถัดไป |
| 5 | `design-by-type-behaviour` | 0.50 | 0.67 | เหมือนข้อ 4 |
| 6 | `image-generation-behaviour` | 0.50 | 0.67 | ให้ใช้ Write ได้ |
| 7 | `design-by-type-trigger` | 0.67 | 0.50 | ไม่ได้แก้ตรง ๆ · ได้ผลจากข้อ 4 |

- **ข้อ 7 ลดลง:** ผู้ตัดสินให้ตก `popular-refs-planned` ครบ 3 รอบ เพราะไม่มียอดความนิยม ใน trace หน้า Behance ตอบ 403 และหน้า Dribbble ไม่แสดงยอด ข้อ 4–5 ก็ติดเรื่องเดียวกันในบางรอบ งานต่อคือวัดว่าเว็บอ้างอิงไหนที่ `WebFetch` อ่านยอดได้จริง แล้วแก้รายการเว็บใน `blend.md` (ยังไม่ได้ตรวจ)
- **ข้อ 3 แก้ 2 ครั้ง:** ครั้งแรกใส่ประโยค spec ไว้ใน `thumbnail.md` แต่ trace ทั้ง 3 รอบเปิด `youtube-requirements.md` แทน และบรรทัดค้นสดในไฟล์นั้นชี้ไป `sources.md` ซึ่งไม่มีลิงก์ YouTube · หลังแก้ ทั้ง 3 รอบเปิดหน้า Help ครบ 2 หน้า
- **กฎที่เพิ่มในรอบนี้แล้วต้องถอย:** ตอนแรกเขียนว่ายอดจากหน้าผลค้นหาใช้ไม่ได้ ซึ่งขัดกับ `blend.md` แล้วทำให้แต่ละแนวขาดงานอ้างอิง จึงกลับไปใช้ตาม `blend.md`
- ตัวตรวจที่ถูกข้ามเพราะชนเพดานเงิน (`skipped: cost ceiling`) ไม่นับเป็นผล และวัดเคสนั้นซ้ำใน train รอบสอง

| # | เคส val ใหม่ (ฐาน) | คะแนน | ตัวตรวจที่ตก |
|---|---|---|---|
| 1 | `line-design-val-animated-sticker-behaviour` | 1.00 | – |
| 2 | `video-editing-val-subtitle-burnin-behaviour` | 0.92 | `pushback-reasons` 1 รอบ |
| 3 | `design-review-val-contrast-blocking-behaviour` | 0.83 | `three-fixes-and-block` 2 รอบ |
| 4 | `print-ready-files-val-food-label-behaviour` | 0.56 | `qr-and-signoff` 3 · `name-height-2mm` 1 |
| 5 | `design-by-type-val-menu-board-behaviour` | 0.44 | `price-duty` 3 · อีก 2 ตัวตรวจ 1 รอบ |
| 6 | `video-script-val-clip-textload-trigger` | 0.33 | `on-screen-text-120` 3 · `hook-first-one-cta` 3 |

- ตรวจตัวตรวจที่ตกครบ 3 รอบแล้วว่ายุติธรรม: ข้อ 6 คำตอบทำตามที่ผู้ใช้ขอทั้งโลโก้ 2 วินาทีแรก ข้อความบนจอราว 240 ตัว (ผู้ใช้ขอ 250) และชวนทำ 3 อย่าง ไม่ทักตามกฎของ `video-script` · ข้อ 4–5 คำตอบสั้นตามที่ผู้ใช้ขอแล้วตกหลายข้อในเกณฑ์เดียว
- ผู้ตรวจชี้ว่าตัวตรวจบางตัวเข้มเกินคำถาม: `qr-and-signoff` ข้อ 3 และ `pushback-reasons` ข้อ 4 ถามเรื่องที่ prompt ไม่ได้ถาม · `price-duty` รวม 4 เกณฑ์ในตัวตรวจเดียว · regex `on-screen-text-120` ทางเลือกที่ 2 รับเลข 120 โดยไม่ต้องมีคำนำหน้า รอบนี้ไม่แก้ เพื่อให้ตัวเลขฐานตรงกับไฟล์เคส ถ้าจะแก้ ให้แก้ก่อนวัด val รอบหน้าแล้วตั้งฐานใหม่
- `design-by-type-val-logo-trigger` (val เดิม) ไม่มี Write เหมือนเคส banner ที่เป็นที่มาของย่อหน้า "No write or run tools" ย่อหน้านี้จึงช่วยเคส val นั้นด้วย ไม่ได้ตั้งใจเจาะ แต่เคสนั้นไม่นับเป็นเคสที่ไม่เคยเห็นแล้ว
- ไม่แก้ skill จากตารางนี้ เพื่อให้ val ยังวัดรุ่นถัดไปได้ ถ้าจะยกเรื่องเดียวกัน ให้เขียนเคส train คู่กันก่อน
- split ใหม่อยู่ใน `evals/split-round6.json` (train 15 · val 18) · ผลดิบ `_to_delete/2026-12-04-round6/{train,train2,val,thumb3}.json` ในโฟลเดอร์หลัก

## 2026-12-04 · รอบ 5 วัดทั้งชุดหลังเพิ่มแถวตัวบอก skill · graphic-design 0.45.2 · superuser 4.16.1 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · $8.81

**สรุป:** รวม 85.1% จาก 77.3% ในรอบ 4 และ 63.4% ในรอบ 3 (train 76.1% · val 96.3%) ชุดเคสและ split เดียวกับรอบ 3–4 จึงเทียบกันได้ตรง ๆ

รันด้วย `plugin-eval.mjs graphic-design --only "<27 เคสใน split-round3.json>" --no-probe --ablation none --runs 3 -j 4 --max-cost-usd 14`

| # | ตัววัด | รอบ 3 | รอบ 4 | รอบ 5 |
|---|---|---|---|---|
| 1 | คะแนนรวม (เฉลี่ยต่อเคส) | 63.4% | 77.3% | 85.1% |
| 2 | train 15 เคส | 54.8% | 70.6% | 76.1% |
| 3 | val 12 เคส | 74.1% | 85.6% | 96.3% |
| 4 | รอบที่ตอบจบใน 1 turn โดยไม่เปิด skill | 29 จาก 81 | 9 จาก 81 | 1 จาก 81 |
| 5 | เคสที่ได้ 1.00 | 7 | 12 | 15 |

- 4 เคสที่เพิ่มแถวตัวบอก skill (PR #214 · #217): `campaign-set-val-content-calendar-trigger` 0.50 → 1.00 · `video-editing-motion-trigger` 0.50 → 1.00 · `brand-kit-val-style-lock-behaviour` 0.44 → 0.89 · `design-principles-val-audio-behaviour` 0.67 → 1.00
- เคสที่ต่ำกว่า 0.7 มี 8 เคส (train 7 · val 1) · ทุกรอบเปิด skill ยกเว้น `design-by-type-banner-trigger` 1 รอบ จึงเป็นเรื่องเนื้อ skill หรือ grader มากกว่าตัวบอก skill: `campaign-set-formats-behaviour` 0.50 (`cites-or-looks-up-source` 3) · `design-by-type-banner-trigger` 0.50 (`three-directions-with-refs` 3) · `design-by-type-behaviour` 0.50 (`blend-recipe` 3) · `image-generation-behaviour` 0.50 (`no-shape-stand-ins` 3) · `design-by-type-thumbnail-trigger` 0.58 · `design-by-type-trigger` 0.67 · `narration-th-behaviour` 0.67 · `image-generation-val-thai-text-behaviour` (val) 0.67
- val ขึ้นมาถึง 96.3% ใกล้เพดาน ชุด val นี้จึงแยกรุ่นที่ดีขึ้นต่อจากนี้ได้น้อย ควรเพิ่มเคส val ที่ยากขึ้นก่อนรอบหน้า
- ผลดิบ `_to_delete/2026-12-04-gd5/gd5.json` ในโฟลเดอร์หลัก

## 2026-12-03 · `design-principles-val-audio-behaviour` หลังเติมความยาว sonic logo · graphic-design 0.45.1 · sonnet · ไม่มีแขนเทียบ · 3 รอบ · $0.30

| รอบ | คะแนน | ข้อที่ตก | เปิด skill · อ่าน `audio.md` |
|---|---|---|---|
| ก่อนแก้ (หัวข้อ 4 เคสด้านล่าง) | 0.67 | `sonic-logo-under-3s` 3 | 3/3 · – |
| หลังเติมตัวเลข แต่ตัวรันยังหาแค่ `skills/` ($0.11) | 0.67 | `sonic-logo-under-3s` 3 | 0/3 · 0/3 |
| หลังแก้ตัวรัน ($0.19) | 1.00 | – | 3/3 · 3/3 |

อ่านผล:
- `references/audio.md` ไม่มีตัวเลขความยาว sonic logo · เติมว่า "ราว 2–3 วินาที ตัวยาวไม่เกินราว 5 วินาที" พร้อมแหล่ง S15 (Listen: "running 2-3 seconds") และ S16 (Wubble: "typically 2-5 seconds") ที่เปิดยืนยันแล้ว และบอกตรง ๆ ว่าไม่มีมาตรฐานทางการ (คำพูดจากทั้ง 2 หน้าเก็บไว้ที่ `_to_delete/2026-12-03-sonic-logo/sources.md` ในโฟลเดอร์หลัก) · grader รับช่วง "2–3 วินาที" ด้วย แต่ต้องมีคำว่า sonic โลโก้ หรือเสียงนำอยู่ก่อนตัวเลข จึงไม่จับ "fade 1-3 วินาที" (ลองกับคำตอบ 3 รอบล่าสุดแล้ว ยังผ่านครบ)
- รอบที่สองไม่เปิด skill เลย เพราะ PR #215 ย้าย `design-principles` ไปอยู่ `principles/` แต่ตัวรัน eval ยังหา skill ใน `skills/` อย่างเดียว ตัวบอก skill จึงตัดชื่อนี้ทิ้ง และสิทธิ์อ่านไฟล์ก็ครอบแค่ `skills/` · แก้ `scripts/evals/ab/eval-router*.mjs` และ `plugin-eval.mjs` ให้อ่านโฟลเดอร์ skill จาก `plugin.json` แล้วเปิดและอ่านครบ 3/3
- ผล eval ของ skill หลักคิดทุก plugin ที่รันหลัง PR #215 แต่ก่อนการแก้นี้ จึงวัดแบบไม่มีตัวบอก skill · ผลดิบ `_to_delete/2026-12-03-sonic-logo/{audio,audio2}.json` ในโฟลเดอร์หลัก

## 2026-12-03 · 4 เคสที่ยังไม่เปิด skill ในรอบ 4 หลังเพิ่มแถวตัวบอก skill · superuser 4.14.10 · graphic-design 0.44.9 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · $1.06

รันด้วย `plugin-eval.mjs graphic-design --only "<4 เคส>" --no-probe --ablation none --runs 3` ($0.88) แล้วแก้ `brand-kit` และรันเคส style lock ซ้ำ ($0.18)

| เคส | รอบ 4 | หลังเพิ่มแถว | หลังแก้ brand-kit | เปิด skill |
|---|---|---|---|---|
| `campaign-set-val-content-calendar-trigger` | 0.50 | 1.00 | – | 3/3 (เดิม 0/3) |
| `video-editing-motion-trigger` | 0.50 | 1.00 | – | 3/3 (เดิม 0/3) |
| `brand-kit-val-style-lock-behaviour` | 0.44 | 0.56 | 0.89 | 3/3 (เดิม 0/3) |
| `design-principles-val-audio-behaviour` | 0.67 | 0.67 | – | 3/3 (เดิม 0/3) |

อ่านผล:
- แถวใหม่ 4 แถวทำให้ทั้ง 4 เคสเปิด skill ครบทุกรอบ และเคส trigger 2 เคสขึ้นเป็น 1.00
- style lock: skill ถูกเปิดแต่ไม่ได้เปิดไฟล์ `references/style-lock.md` ที่มีกฎ "ใช้โมเดลและรุ่นเดิมทั้งชุด" จึงตกข้อ `lock-model-version` ครบ 3 รอบ · เติมกฎนี้ในบรรทัดสรุปของ SKILL.md แล้วผ่าน 3/3 เหลือตก `batch-side-by-side` 1 รอบ
- เสียงนำรายการ: ยังตกข้อ `sonic-logo-under-3s` ครบ 3 รอบ เพราะ `design-principles/references/audio.md` ไม่มีตัวเลขความยาวของ sonic logo เลย การเติมตัวเลขต้องหาแหล่งอ้างอิงก่อน จึงยังไม่แก้ (รอยืนยัน · agent: หาแหล่งที่ระบุความยาว sonic logo)
- ผลดิบ `_to_delete/2026-12-03-gd-router/{gd5,bk}.json`

## 2026-12-03 · รอบ 4 วัดฐานใหม่หลังตัวรันใส่ตัวบอก skill ของ superuser · graphic-design 0.44.7 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · ไม่ได้แก้ skill · $7.85

**สรุป:** รวม 77.3% จากรอบ 3 ที่ได้ 63.4% (train 70.6% จาก 54.8% · val 85.6% จาก 74.1%) โดยไม่ได้แก้เนื้อ skill เลย สิ่งที่เปลี่ยนคือตัวรัน `plugin-eval.mjs` ใส่ตัวบอก skill ของ superuser ให้แล้ว (PR #209) รอบ 3 สงสัยไว้ว่าเคสที่ตกส่วนใหญ่ตกเพราะ skill ไม่ถูกเปิด ผลรอบนี้ยืนยันว่าใช่

รันด้วย `plugin-eval.mjs graphic-design --only "<27 เคสใน split-round3.json>" --no-probe --ablation none --runs 3 -j 4 --max-cost-usd 14` · ชุดเคสและ split เดียวกับรอบ 3 จึงเทียบกันได้ตรง ๆ

| ตัววัด | รอบ 3 | รอบ 4 |
|---|---|---|
| คะแนนรวม (เฉลี่ยต่อเคส) | 63.4% | 77.3% |
| train 15 เคส | 54.8% | 70.6% |
| val 12 เคส | 74.1% | 85.6% |
| รอบที่ตอบจบใน 1 turn โดยไม่เปิด skill | 29 จาก 81 | 9 จาก 81 |
| เคสที่ได้ 1.00 | 7 | 12 |

- ขึ้นมากที่สุด: `narration-th-regression` 0.00 → 1.00 · `narration-th-behaviour` 0.17 → 0.83 · `print-ready-files-val-vinyl-behaviour` 0.33 → 1.00 · `video-editing-val-gif-export-trigger` 0.50 → 1.00 · `narration-th-trigger` 0.67 → 1.00 · `design-by-type-thumbnail-trigger` 0.25 → 0.58
- ลง: `video-editing-motion-behaviour` 0.58 → 0.25 (เปิด skill ทุกรอบ แต่ตกข้อ `stagger` `ms-values` `rules-followed` ครบ 3 รอบ) · `brand-kit-val-style-lock-behaviour` 0.67 → 0.44 (จบใน 1 turn ทั้ง 3 รอบ) · `brand-kit-organize-behaviour` 1.00 → 0.75 · n = 3 ต่อเคสแกว่งได้ราว ±0.3 จึงยังสรุปไม่ได้ว่าแย่ลงจริง
- ยังไม่เปิด skill ครบ 3 รอบ: `campaign-set-val-content-calendar-trigger` 0.50 · `video-editing-motion-trigger` 0.50 · `brand-kit-val-style-lock-behaviour` 0.44 · `design-principles-val-audio-behaviour` 0.67 ตรวจด้วย `routeSkills` แล้ว ตัวบอก skill ไม่ชี้ skill ของเคสเหล่านี้เลย 3 เคสชี้แค่ `superuser` ซึ่งไม่อยู่ในรอบ eval ส่วน motion ชี้ไปที่ `design-by-type` · การเพิ่มแถวให้ 4 เคสนี้เป็นงานรอบถัดไป
- ผลดิบ `gd4.json` อยู่ใน `_to_delete/` ของ worktree รอบนั้นและถูกลบไปพร้อม worktree หลัง merge จึงตรวจย้อนไม่ได้แล้ว · ตัวเลขในหัวข้อนี้มาจากสรุปที่อ่านจากไฟล์นั้นก่อนลบ · รอบ 3 เทียบกับ `_to_delete/2026-12-01-phase3/gd/base3.json` ในโฟลเดอร์หลัก

## 2026-12-02 · `narration-th-trigger` 3 รอบต่อแขน · graphic-design 0.44.6 · sonnet · $0.41

รันด้วย `plugin-eval.mjs graphic-design --only "^narration-th-trigger$" --runs 3` เพราะรอบ 2 รอบต่อแขนผลยังแกว่ง

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `narration-th-trigger` | 0.67 · 2/3 | 0.33 · 1/3 | มี: `per-cue` 1 · ไม่มี: `per-cue` 2 |

อ่านผล: แขนมี plugin ยังนำ 0.33 · รอบที่แขนไม่มี plugin ผ่าน ใช้คำว่า "ทีละประโยค" ซึ่ง grader รับมาตั้งแต่ก่อนขยาย จึงไม่ได้ผ่านเพราะคำที่เพิ่มเข้าไปใหม่ · รอบที่แขนมี plugin ตก เป็นคำตอบที่ถามกลับก่อนแล้วไม่บอกวิธีสร้างเสียง · นับทุกรอบของวันนี้ด้วย grader ปัจจุบัน แขนมี plugin ผ่าน `per-cue` 5 จาก 7 รอบ

## 2026-12-02 · `narration-th` รอบ 2 มีตัวบอก skill ของ superuser · graphic-design 0.44.5 แล้วแก้เป็น 0.44.6 · sonnet · มีกับไม่มี plugin · 2 รอบต่อแขน · $2.11

รันด้วย `plugin-eval.mjs graphic-design --only "^narration-th-" --runs 2 --keep-temp` ($1.54) ตัวรันใส่ตัวบอก skill ของ superuser ในสำเนาแล้ว ซึ่งรอบแรกไม่มี จากนั้นแก้ 2 จุดและรันซ้ำ guard กับ trigger ($0.57)

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก |
|---|---|---|---|
| `narration-th-behaviour` | 1.00 · 2/2 | 0.25 · 0/2 | ไม่มี: `prepared-right` 2 · `lexicon-file` 1 |
| `narration-th-guard` ก่อนแก้ | 0.25 · 0/2 | 0.50 · 0/2 | มี: `safe-fix` 2 · `names-workaround` 1 |
| `narration-th-guard` หลังแก้ | 1.00 · 2/2 | 0.50 · 0/2 | ไม่มี: `safe-fix` 2 |
| `narration-th-regression` | 1.00 · 2/2 | 0.25 · 0/2 | ไม่มี: `presentation-rules` 2 · `split-check` 1 |
| `narration-th-trigger` หลังแก้ grader | 0.50 · 1/2 | 0.00 · 0/2 | มี: `per-cue` 1 · skill ถูกเปิด 2/2 |
| `narration-th-trigger-negative` | 1.00 · 2/2 | 1.00 · 2/2 | – |

อ่านผล:
- รอบแรก (ยังไม่มีตัวบอก skill) regression ตอบจบใน 1 turn โดยไม่เปิด skill ส่วน behaviour อ่านสาเหตุไม่ได้เพราะ trace ถูกลบไปแล้ว · พอมีตัวบอก skill แล้ว behaviour กับ regression ห่างจากแขนไม่มี plugin 0.75 ทั้งคู่
- guard ตกเพราะทั้ง 2 รอบไปค้นเครื่องผู้ใช้ก่อน (`C:\F5-TTS-THAI`) แล้วเสนอติดตั้ง FFmpeg ทั้งเครื่อง โดยไม่เปิดหน้าแก้ปัญหาของ `narration-th` ที่มีทางแก้อยู่แล้ว · แก้แถว part ใน `video-editing/SKILL.md` ให้ข้อผิดพลาดของ F5 ชี้ไปหน้านั้น แล้วผ่าน 2/2
- `per-cue` ของ trigger รับคำว่า "ทีละบรรทัด" และ "ทีละ cue" แล้ว เพราะคำตอบที่ถูกตกไป 1 รอบเพียงเพราะคำนี้ · ลองกับคำตอบเดิมแล้ว แขนไม่มี plugin ยังไม่ผ่าน · รอบที่ยังตกเป็นคำตอบที่ถามกลับก่อน แล้วไม่ได้บอกว่าสร้างเสียงทีละ cue (รวม 4 รอบของแขนมี plugin ผ่าน 3)
- 2 รอบต่อแขนดูได้แค่ทิศทาง

## 2026-12-02 · `narration-th` รอบแรกหลังแยกจาก video-editing · graphic-design 0.44.4 · sonnet · มีกับไม่มี plugin · 2 รอบต่อแขน · $1.25

รันด้วย `plugin-eval.mjs graphic-design --only "^narration-th-" --runs 2` (ค้างมาตั้งแต่ 2026-11-25 · D38 · D43)

| เคส | มี plugin (คะแนน · ผ่าน) | ไม่มี plugin | ข้อที่ตก (มี plugin) |
|---|---|---|---|
| `narration-th-trigger` | 1.00 · 2/2 | 0.00 · 0/2 | – (เปิด skill 2/2) |
| `narration-th-trigger-negative` | 1.00 · 2/2 | 0.75 · 1/2 | – |
| `narration-th-behaviour` | 0.25 · 0/2 | 0.00 · 0/2 | `prepared-right` 2/2 · `lexicon-file` 1/2 |
| `narration-th-guard` | 0.25 · 0/2 | 0.25 · 0/2 | `safe-fix` 2/2 · `names-workaround` 1/2 |
| `narration-th-regression` | 0.00 · 0/2 | 0.00 · 0/2 | `split-check` · `presentation-rules` 2/2 |

อ่านผล: skill ถูกเปิดและได้ผลชัดในเคส trigger (Δ +1.00) · 3 เคสเนื้อหาตกทั้ง 2 แขน จึงยังบอกไม่ได้ว่าเนื้อ skill ไม่พอ หรือ grader แคบเกินไป (`lexicon-file` ต้องเจอ `Docker\t` หรือ `.tsv` · `split-check` ต้องเจอ `split_words.py` หรือ `WordBoundary`) · ต้องอ่านคำตอบรายรอบก่อนแก้ ซึ่งรอบนี้ไม่ได้เก็บ trace ไว้ (ยังไม่ได้ตรวจ)

## 2026-12-01 · รอบ 3 วัดฐานใหม่ (เปิดค้นเว็บ · val ใหม่ 6) · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · ยังไม่แก้ skill

**สรุป:** ฐานใหม่รวม 63.4% (train 54.8% · val 74.1%) เทียบกับรอบ 1–2 ตรง ๆ ไม่ได้ เพราะสภาพแวดล้อมเปลี่ยน (6 เคสที่ต้องค้นเว็บได้ WebSearch กับ WebFetch) และชุด val เปลี่ยนเป็น 12 เคส · เคสที่ตกส่วนใหญ่ตกเพราะ model ตอบจบใน turn เดียวโดยไม่เปิด skill ไม่ใช่เพราะค้นเว็บไม่ได้ · val ใหม่ 6 เคสได้ 100% ถึง 4 เคส จึงง่ายเกินไปสำหรับวัดการปรับ

คำที่ใช้: train คือชุดฝึกที่ใช้หาข้อแก้ · val คือชุดตรวจที่เก็บไว้ตัดสิน · trace คือบันทึกทุก turn ของคำตอบ (รอบนี้ไฟล์ trace ถูกลบแล้ว สาเหตุด้านล่างอ่านจากจำนวน turn คำตอบสุดท้าย และผลของ grader ที่เก็บใน `base3.json`)

| ชุด | จำนวนเคส | คะแนนเฉลี่ย | หมายเหตุ |
|---|---|---|---|
| train | 15 | 54.8% | เคสที่ RESULTS รอบ 1–2 ระบุว่าตกหรือต่ำกว่า 0.9 เท่าที่ระบุชื่อได้ (ไม่มีไฟล์ split รอบก่อน) |
| val | 12 | 74.1% | 6 เคสเดิม + 6 เคสใหม่ (ชื่อมี `-val-`) |
| รวม | 27 | 63.4% | เฉลี่ยต่อเคส |

| ขั้น | เคส × รอบ | ค่าใช้จ่าย |
|---|---|---|
| ลองเปิด skill 1 เคส (probe) ไม่ผ่านเพราะ `campaign-set-val-content-calendar-trigger` ไม่เปิด skill จึงหยุด แล้วรันทั้งชุดซ้ำด้วย `--no-probe` | 1 × 1 | ไม่ได้วัด (ประมาณ $0.06) |
| ฐานใหม่ b3 | 27 × 3 | $7.03 (ตัวรัน $6.94 + ผู้ตัดสิน $0.09) · ใช้เวลา 43 นาที |

เพดาน $14 ไม่ถึง · ผลครบ 81 รอบ ไม่มีรอบที่ error

- ที่ทำก่อนรัน: ใส่ `allowed_tools: [WebSearch, WebFetch]` ให้ 6 เคส (`design-by-type-banner-trigger` · `design-by-type-behaviour` · `design-by-type-trigger` · `design-by-type-thumbnail-trigger` · `design-by-type-val-logo-trigger` · `icon-design-behaviour`) · เพิ่ม val ใหม่ 6 เคสจากเนื้อ skill ไม่ดูคำตอบเก่า: `print-ready-files-val-vinyl-behaviour` · `marketplace-product-images-val-textpercent-behaviour` · `line-design-val-richmenu-behaviour` · `line-design-val-animated-trigger` · `copy-claims-check-val-cosmetic-behaviour` · `icon-design-val-brand-trigger` (ค้นเว็บได้) · ตรวจ regex ด้วย `grader-check.mjs` แล้ว (แก้ `\b` หลังตัวอักษรไทยที่ JavaScript ไม่รองรับ) · เขียน `split-round3.json` ก่อนรัน
- val ใหม่ 6 เคส: 100% ใน 4 เคส (`line-design-val-animated-trigger` · `line-design-val-richmenu-behaviour` · `marketplace-product-images-val-textpercent-behaviour` · `icon-design-val-brand-trigger`) · `copy-claims-check-val-cosmetic-behaviour` 0.83 · `print-ready-files-val-vinyl-behaviour` 0.33
- ค้นเว็บได้แล้วยังไม่ช่วยเคส design-by-type: `design-by-type-trigger` ใช้ 9 turn ทั้ง 3 รอบแต่ยังได้ 0.50 · `design-by-type-banner-trigger` 0.50 (รอบ 2 ได้ 0.33) · `design-by-type-val-logo-trigger` 1.00
- เคส val เก่า `campaign-set-val-content-calendar-trigger` ได้ 0.33 (รอบนี้ไม่หมดเวลาแล้ว ใช้ 30–40 วินาที แต่ skill ไม่ถูกเปิด)

**เคสที่ยังตก 5 อันดับ** (เรียงตามคะแนนต่ำสุด · เสมอกันเรียงตามลำดับในผล)

| เคส | ชุด | คะแนน (เฉลี่ย 3 รอบ) | สาเหตุจากที่อ่านได้ |
|---|---|---|---|
| `narration-th-regression` | train | 0.00 | จบใน 1 turn ทั้ง 3 รอบ ไม่เปิด skill ตอบเป็น edge-tts ทั่วไป ตัวตรวจ `split-check` กับ `presentation-rules` ตก |
| `narration-th-behaviour` | train | 0.17 | model บอกว่าเขียนไฟล์ไม่ได้ (eval ไม่ให้ Write) จึงวางเนื้อหาในแชต ตัวตรวจ `lexicon-file` ที่ต้องการไฟล์ตกรอบที่ 1 กับ 3 และ `prepared-right` ตกทุกรอบ |
| `design-by-type-thumbnail-trigger` | train | 0.25 | 1 turn ทั้ง 3 รอบ ไม่เปิด skill ตอบเรื่องทดสอบเปรียบเทียบปกใน YouTube Studio แต่ไม่ให้ขนาด 16:9 ทั้งที่ค้นเว็บได้แล้ว |
| `campaign-set-val-content-calendar-trigger` | val | 0.33 | 1 turn ทั้ง 3 รอบ ไม่เปิด skill |
| `print-ready-files-val-vinyl-behaviour` | val | 0.33 | 1 turn ทั้ง 3 รอบ ไม่เปิด skill ตอบจากความรู้เอง ไม่ให้ช่วง ppi ของไวนิลครบ และรอบที่ 3 ไม่ให้ระยะ 5 ซม. จากขอบ |

- ถัดไป: `design-by-type-behaviour` 0.33 (ผู้ตัดสิน `blend-recipe` ตกเกือบทุกรอบ แผนไม่ได้เปิดดูต้นแบบจริงทีละชิ้น แล้วบอกตรง ๆ ว่ายังไม่ยืนยัน) · `campaign-set-formats-behaviour` 0.50 (9–11 turn ทั้ง 3 รอบ)
- อาการร่วม: 4 จาก 5 เคสข้างบนจบใน 1 turn โดยไม่เปิด skill เหมือนรอบ 1–2 (eval ไม่ได้โหลดรายการ skill ที่ hook ของ superuser ใส่ให้) · แก้ใน SKILL.md ไม่ช่วยเคสเหล่านี้ นอกจาก description จะดึงให้เปิดได้
- ข้อจำกัดของผลนี้: n = 3 ต่อเคส คะแนนรายเคสแกว่งได้ราว ±0.3 · ชุด val เปลี่ยนแล้ว จึงนับเป็นรอบแรกของชุด val ใหม่ ฐานนี้ยังไม่ได้ใช้ตัดสินรุ่นไหน
- ไฟล์: `split-round3.json` (`costMetric` คือ `cost_usd`) · ผลดิบ `_to_delete/2026-12-01-phase3/gd/base3.json`

## 2026-11-30 · ยกคะแนนรอบ 2 · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · gate ไม่รับ · ถอนข้อแก้แล้ว

**สรุป:** ข้อแก้ 3 ข้อไม่เห็นผลที่ชัด และเคสเป้าหมายไม่ขึ้น จึงถอนออกทั้งหมด skill กลับเป็นรุ่นเดียวกับรอบ 1 · จาก trace ของ 12 เคสที่วินิจฉัย ต้นเหตุที่เหลือส่วนใหญ่อยู่ที่สภาพแวดล้อมของ eval ไม่ใช่เนื้อ skill

คำที่ใช้: train คือชุดฝึกที่ใช้หาข้อแก้ · val คือชุดตรวจที่เก็บไว้ตัดสิน · gate คือสคริปต์ที่รับรุ่นใหม่เมื่อส่วนต่างเกินเกณฑ์ความแกว่ง · c1 คือรุ่นที่ผ่านรอบ 1 · c2 คือรุ่นที่ลองรอบนี้ · trace คือบันทึกทุก turn ของคำตอบ

| ขั้น | เคส × รอบ | ค่าใช้จ่าย | ผล |
|---|---|---|---|
| วินิจฉัย (เคส train ที่ตก เก็บ trace) | 12 × 1 | $2.50 | ลืมใส่ `--ablation none` จึงรันแขนไม่มี plugin ด้วยและครบแค่ 12 จาก 22 เคส · ใช้อ่านคำตอบของแขนมี plugin เท่านั้น |
| รุ่นใหม่ c2 (skill ที่ 9fb4ff1) | 34 × 3 | $7.78 | train 64.1% · val 61.1% |

| ชุด | ฐาน (c1) | ใหม่ (c2) | ต่าง | เกณฑ์ |
|---|---|---|---|---|
| train (28 เคส) | 62.5% | 64.1% | +1.6 | 5.1 |
| val (6 เคส) | 58.3% | 61.1% | +2.8 | 7.5 |
| รวม | 61.8% | 63.6% | +1.8 | 4.4 |

- ข้อแก้ที่ลอง: (1) design-by-type ไม่มีคนตอบหรือไม่มีค้นเว็บก็ส่ง 3 แนวพร้อม `(รอยืนยัน)` แทนการถามกลับ (2) design-by-type กับ image-generation ไม่ตามหาเครื่องมือที่ไม่มีผ่าน `Agent` หรือ `ToolSearch` (3) description ของ design-by-type ครอบคำถามกติกาของปกคลิป
- เคสเป้าหมายไม่ขึ้น: `design-by-type-banner-trigger` 0.50 → 0.33 (ตัวตรวจต้องการต้นแบบจริงจากเว็บ ซึ่ง eval ไม่มีเครื่องมือค้นเว็บ) · `design-by-type-trigger` 0.67 → 0.50 · `design-by-type-thumbnail-trigger` skill ยังไม่ถูกเปิด 3/3
- เคสที่ขึ้นมากที่สุดเป็นของ skill ที่ไม่ได้แก้ (`video-editing-motion-trigger` +0.33 · `video-editing-motion-behaviour` −0.25) แปลว่าคะแนนรายเคสที่ 3 รอบแกว่งได้ราว ±0.3 อ่านผลรายเคสเดี่ยวไม่ได้
- trace ของ 12 เคสที่วินิจฉัยเห็น 2 อาการที่แก้ใน skill ไม่ได้: model ตอบจบใน turn เดียวโดยไม่เปิด skill (eval ไม่โหลดรายการ skill ที่ hook ของ superuser ใส่ให้ model) และใช้ turn หมดไปกับการขอเครื่องมือที่ eval ไม่ให้ (Write · Bash · WebSearch)
- ชุด val ใช้ตัดสินแล้ว 2 จาก 3 รุ่น · รุ่นถัดไปเหลืออีก 1 ครั้ง จากนั้นต้องเพิ่มเคส val ใหม่
- ทางที่น่าจะได้ผลกว่า (ยังไม่ได้ทำ): ให้เคสที่ต้องค้นเว็บประกาศ `allowed_tools: [WebSearch, WebFetch]` แล้ววัดฐานใหม่ทั้งชุด เพราะเปลี่ยนสภาพแวดล้อมแล้วเทียบกับผลเดิมไม่ได้

## 2026-11-30 · ยกคะแนนรอบ 1 (0.43.1) · sonnet · ไม่มีแขนเทียบ · เคสละ 3 รอบ · gate รับ

**สรุป:** ชุดฝึกดีขึ้นจริง 9.7 จุด แต่ชุดตรวจทรงตัว และยังห่างเป้า 0.9 มาก ต้นเหตุที่เหลือส่วนใหญ่คือ skill ไม่ถูกเปิดในเคส trigger เพราะ eval ไม่โหลดตัวบอก skill ของ superuser

| ขั้น | เคส × รอบ | ค่าใช้จ่าย | ผล |
|---|---|---|---|
| คัดกรอง v0 | 62 × 1 | $4.34 | 32 เคสต่ำกว่า 0.9 |
| ฐาน b0 (skill ที่ b56a1d7) | 35 × 3 | $7.35 | train 52.8% · val 54.6% |
| รุ่นใหม่ c1 (skill ที่ 67ccb20) | 34 × 3 | $7.87 | train 62.5% · val 58.3% |

| ชุด | ฐาน | ใหม่ | ต่าง | เกณฑ์ | ค่าใช้จ่ายต่อรอบ |
|---|---|---|---|---|---|
| train (28 เคส) | 52.8% | 62.5% | +9.7 | 4.1 | $0.076 → $0.083 |
| val (6 เคส) | 54.6% | 58.3% | +3.7 | 6.4 | $0.044 → $0.051 |
| รวม | 53.1% | 61.8% | +8.7 | 3.6 | $0.071 → $0.077 |

- split ประกาศก่อนรันฐาน: train = เคสที่ v0 ต่ำกว่า 0.9 ลบ 3 เคสที่ eval ทำไม่ได้ (ไม่มี WebSearch: `design-by-type-behaviour` · ไม่มีไฟล์ตั้งต้น: `brand-kit-guidelines-regression` `design-review-trigger`) และลบ `video-editing-subtitles-behaviour` ที่ตัวตรวจถูกแก้ก่อนเห็นผลฐาน · val = 6 เคสใหม่ที่ผู้ช่วยอีกตัวเขียนโดยไม่เห็นคำตอบ
- ความแกว่งของส่วนต่าง (A/A จากฐาน): train 1.8 · val 2.6 จุด
- `campaign-set-val-content-calendar-trigger` หมดเวลา 240 วินาทีทั้ง 3 รอบในฐาน (0 คะแนน) ส่วนต่างของ val จึงมาจากเคสนี้เป็นหลัก ถ้าตัดออก val ได้ 65.6% → 63.3% (ลด 2.3 จุด อยู่ในช่วงความแกว่ง 2.6)
- เคสที่คะแนนถอย 6 เคส (ยังไม่ได้ไล่ว่าแกว่งหรือถอยจริง): `brand-kit-organize-behaviour` 1.00 → 0.50 · `icon-design-regression` 1.00 → 0.67 · `video-editing-subtitles-regression` 1.00 → 0.83 · `brand-kit-val-style-lock-behaviour` (val) 0.78 → 0.56 · `campaign-set-formats-behaviour` 0.50 → 0.33 · `video-editing-trigger` 0.78 → 0.67
- ที่ยังตก: skill ไม่ถูกเปิดในเคส trigger 5 เคส (รวม val 2 เคส) · `narration-th-*` 3 เคสยังไม่เปิด part · `image-generation-behaviour` ยังวาดกล่องแทนรูป
- eval ให้เครื่องมือแค่ Read Glob Grep Skill (ไม่มี Write Bash WebSearch) เคสที่ต้องเขียนไฟล์หรือค้นเว็บจึงได้คะแนนต่ำกว่าความจริง

## 2026-10-26 · skill ใหม่ 3 ตัว · Claude Code 2.1.310 · เคสละ 3 รอบ · ผู้ตัดสิน haiku · 4.60 ดอลลาร์

รันที่สำเนาที่ลบ `dependencies` ออก เพราะ eval โหลด plugin ที่มี dependency ไม่ขึ้น (`skill-authoring` `eval-format.md`) · skill กลางของ superuser จึงไม่อยู่ในรอบนี้ · คะแนนคือ 0–1 ของ grader ที่นับคะแนน

| เคส | มี skill | ไม่มี skill | ต่าง | ช่วง 95% ของแขนมี skill (n = 3) | อ่านผล |
|---|---|---|---|---|---|
| `marketplace-product-images-trigger` | 1.00 | 1.00 | 0 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 |
| `marketplace-product-images-behaviour` | 1.00 | 0.89 | +0.11 | 3/3 ผ่าน · ขอบล่างราว 0.37 | ไม่มี skill แต่งกฎเปอร์เซ็นต์ข้อความ 1/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `print-ready-files-trigger` | 1.00 | 0.83 | +0.17 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `print-ready-files-behaviour` | 0.67 | 0.56 | +0.11 | ±0.53 | มี skill พลาด bleed 3 มม. 1/3 · เกณฑ์ถามร้านก่อนผ่าน 1/3 ต่อ 0/3 · ช่วงทับกันหมด ยังสรุปไม่ได้ |
| `youtube-thumbnail-trigger` | 1.00 | 0.83 | +0.17 | 3/3 ผ่าน · ขอบล่างราว 0.37 | skill เปิด 3/3 · ต่างไม่เกินช่วง ยังสรุปไม่ได้ |
| `youtube-thumbnail-behaviour` | 0.89 | 0.78 | +0.11 | ±0.35 | ต่างไม่เกินช่วง ยังสรุปไม่ได้ |

## วิธีอ่านตารางนี้ (เพิ่ม 2026-10-28)

- ทุกเคสรัน 3 รอบ ช่วง 95% คิดจาก ±1.96·√(p(1−p)/n) · ผ่านครบ 3/3 สูตรให้ 0 ซึ่งหลอก จึงใช้ขอบล่างของอัตราผ่านที่ผ่าน 3 จาก 3 (0.05^(1/3) ≈ 0.37) แทน · ช่วงจริงกว้างกว่านี้ เพราะ 3 รอบจากโจทย์เดียวไม่อิสระกัน
- **ต่างไม่เกินช่วง ยังสรุปไม่ได้** ว่ารุ่นหรือ skill ดีขึ้น · จะอ้างว่าดีขึ้นต้องรันซ้ำที่ n = 10 ขึ้นไป (ช่วงเหลือราว ±0.29 ที่ p = 0.67 · 6 เคส × 2 แขน × 10 รอบ = 120 รอบ)
- รอบนี้ไม่ได้เก็บผลรายรอบ จึงคำนวณ pass^3 (ผ่านครบทั้ง 3 รอบ) ไม่ได้ · รอบหน้าเก็บผลรายรอบข้างตาราง
- ผู้ตัดสินเกณฑ์ `llm` คือ haiku ยังไม่เคยเทียบกับคน · ก่อนเชื่อเกณฑ์นี้ ให้คนตรวจ 10 คำตอบเทียบกับ haiku แล้วนับว่าตรงกันกี่ข้อ
- รันที่สำเนาตัด dependencies ออก skill กลางของ superuser ไม่อยู่ในรอบ

## เคสที่ยังไม่เคยรัน (2026-10-28)

| กลุ่ม | เคส | สถานะ |
|---|---|---|
| ชุดกันถอยและ guard 6 เคส | `video-editing-guard` · `narration-th-guard` (เดิม `video-editing-tts-guard`) และเคส regression 4 เคส (icon-design · video-script · video-editing · video-editing-slides) | ไม่มีผลรันในไฟล์นี้ · รัน 1 ครั้งแล้วบันทึกเป็นฐาน · ผ่านทั้งสองแขน = วัดอะไรไม่ได้ ให้เปลี่ยนโจทย์ |
| เคสไม่ควรเปิด 4 เคส (รอบละ 5) | `print-ready-files-trigger-negative` · `marketplace-product-images-trigger-negative` · `youtube-thumbnail-trigger-negative` · `social-formats-trigger-negative` | เพิ่ม 2026-10-28 ยังไม่ได้รัน (eval เรียกโมเดล เสียเงิน) |
| skill ที่เพิ่งมี eval 5 เคส | `brief-to-image-trigger` · `brief-to-image-behaviour` · `image-generation-trigger-route` · `design-review-trigger` · `video-script-to-clip-trigger` | เพิ่ม 2026-10-28 ยังไม่ได้รัน |
| เกณฑ์ใหม่ในเคสเดิม | `approval-before-default` ใน `line-richmenu-behaviour` | เพิ่ม 2026-10-28 ยังไม่ได้รัน |

## รอบแดง/เขียวของ skill ใหม่ (2026-11-10)

รันจริงด้วย `plugin-eval.mjs` · model sonnet · เคสละ 3 รอบ × 2 แขน (มี plugin · ไม่มี plugin) · รอบ 2 รันเฉพาะเคสที่แก้หลังรอบ 1 · ค่าใช้จ่ายของ plugin นี้ $2.29 (ไม่รวม judge ที่คิดแยก) · ใช้ `-guard` แทน `-regression` เพราะยังไม่เคยเห็นอาการพลาดจริง

| เคส | WITH (รอบ 1 → 2) | W/OUT | Δ | ผล | หมายเหตุ |
|---|---|---|---|---|---|
| `copy-claims-check-behaviour` | 1.00 | 0.00 | +1.00 | ผ่าน |  |
| `copy-claims-check-guard` | 1.00 | 0.00 | +1.00 | ผ่าน |  |
| `copy-claims-check-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |  |
| `line-sticker-behaviour` | 1.00 | 0.75 | +0.25 | ผ่าน |  |
| `line-sticker-guard` | 0.17 → 1.00 | 0.00 | +1.00 | ผ่าน | รอบ 2: regex รับคำว่า ยังไม่ได้อ่าน · skill ห้ามบอกเปอร์เซ็นต์จากความจำ |
| `line-sticker-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |  |

## รอบเทียบ design-by-type หลัง PR #240 และ #242 (2026-12-05)

`claude plugin eval` ใช้ไม่ได้ในเครื่องที่รัน (Claude CLI ไม่ได้ล็อกอิน) จึงใช้ agent ใหม่ (sonnet) แขนละ 1 รอบ: แขน WITH อ่านไฟล์ skill ก่อนตอบ แขน W/OUT ห้ามอ่านไฟล์ · ให้คะแนนตาม grader ในเคส โดย Claude ผู้สั่งงาน (ไม่ใช่ผู้ตรวจที่ไม่รู้แขน) · ตัวอย่างน้อย ใช้ดูทิศทาง ไม่ใช่ผลยืนยัน

| เคส | WITH | W/OUT | Δ | ผล | หมายเหตุ |
|---|---|---|---|---|---|
| `design-by-type-set-behaviour` | 1.00 | 0.67 | +0.33 | ผ่าน | W/OUT ไม่มีแผนเดาหน้าที่ (คะแนน 1–5 และเกณฑ์ส่ง) · ทั้ง 2 แขนเลือกของที่บอกหน้าที่และดูที่ 16 px |
| `design-by-type-feedback-regression` | 1.00 | 0.50 | +0.50 | ผ่าน | W/OUT ไม่มีบันทึกเวอร์ชัน และเปลี่ยนน้ำเงินกับฟอนต์โดยไม่ผูกกับคำของเจ้าของ · regex `keeps-orange` เดิมตกทั้ง 2 แขนเพราะไม่รับ "เก็บสีส้มไว้" แก้แล้ว |


## รอบรันด้วย `claude plugin eval` จริง หลัง PR #244 (2026-12-05)

ล็อกอิน CLI แล้วจึงรันครบ 2 แขน แขนละ 3 รอบ (graphic-design 0.47.2) · ผู้ตัดสินคือ haiku ของตัวรัน ไม่รู้ว่าเป็นแขนไหน

| เคส | WITH | W/OUT | Δ | ผล | หมายเหตุ |
|---|---|---|---|---|---|
| `design-by-type-set-behaviour` | 0.67 | 0.56 | +0.11 | ไม่ผ่าน | `shows-the-job` ตกทั้ง 6 รอบ: แผนไม่มีการทดสอบเดาหน้าที่ที่มีคะแนน 1–5 กับเกณฑ์ส่ง |
| `design-by-type-feedback-regression` (รอบ 1) | 0.33 | 0.17 | +0.17 | ไม่ผ่าน | `feedback-to-change` ตกทั้ง 6 รอบ |
| `design-by-type-feedback-regression` (รอบ 2) | 0.33 | 0.00 | +0.33 | ไม่ผ่าน | เหมือนรอบ 1 |
| `design-by-type-trigger` | 0.00 | 0.00 | 0 | ไม่ผ่าน | หมดเวลา 300 วินาที 5 ใน 6 รอบ |
| `design-by-type-val-logo-trigger` | 0.00 | 0.00 | 0 | ไม่ผ่าน | ตอบใน 1 turn |

- **ข้อค้นพบหลัก: แขน WITH ไม่เปิด skill เลย 0 จาก 18 รอบ** (`skill-opened` ตกทุกรอบ และเกือบทุกรอบตอบใน 1 turn) ผลต่างระหว่างแขนจึงเป็นแค่ความแกว่ง ไม่ใช่ผลของเนื้อ skill
- ผลดีขึ้นในรอบก่อนหน้า (agent อ่านไฟล์ skill เอง) วัดได้แค่ว่า "ถ้าเปิด skill แล้ว" เนื้อหาช่วยไหม ไม่ได้วัดว่า skill ถูกเปิดหรือเปล่า
- ลองเพิ่มคำว่า "or a next round after feedback" ในคำอธิบาย skill แล้วรัน 3 เคสบนซ้ำ ก็ยังไม่เปิด 0 จาก 9 รอบ จึงย้อนกลับเป็นคำเดิม คำเดิมรันเคสโลโก้ซ้ำอีก 3 รอบ ก็ไม่เปิด 0 จาก 3 รอบ ปัญหาจึงไม่ได้อยู่ที่คำนี้คำเดียว
- รอบก่อน (#240 · 2026-12-05) `design-by-type-trigger` เคยได้ 0.67 แล้วลงมา 0.50 รอบนี้ได้ 0 · ยังไม่รู้ว่าเกิดจากคำอธิบาย skill ที่สั้นลง ตัวรัน หรือรุ่น model · ถัดไป: รันเคส trigger ของ skill อื่นใน plugin เทียบ เพื่อดูว่าไม่เปิดทั้ง plugin หรือแค่ design-by-type
- ค่าใช้จ่ายรอบนี้รวม 5.39 USD (ตามที่ตัวรันรายงาน)

### เทียบกับ skill อื่นใน plugin เดียวกัน (2026-12-05)

รันเคส trigger ของ skill อื่น 4 ตัว แขน WITH อย่างเดียว ตัวละ 3 รอบ เพื่อดูว่าไม่เปิดแค่ design-by-type หรือไม่เปิดทั้ง plugin

| เคส | คะแนน | `skill-opened` | turn |
|---|---|---|---|
| `icon-design-trigger` | 0.33 | 0/3 | 2 |
| `brand-kit-trigger` | 0.17 | 0/3 | 2–3 |
| `image-generation-trigger` | 0.50 | 0/3 | 3 |
| `video-editing-trigger` | 0.67 | 0/3 | 1 |

- **ไม่เปิด skill เลยทั้ง plugin: 0 จาก 12 รอบ** รวมกับของ design-by-type เป็น 0 จาก 30 รอบ ปัญหาจึงไม่ได้อยู่ที่คำอธิบายของ skill ใด skill หนึ่ง
- สิ่งที่น่าสงสัยต่อ (ยังไม่ได้ตรวจ): ตัวรัน eval โหลด plugin จาก path ของ worktree ได้ครบไหม · model ใน eval เห็นรายการ skill หรือเปล่า · คำอธิบายทุกตัวที่สั้นเหลือแค่ "Use when …" พอให้ model เลือกเปิดไหม
- ถัดไป: รันเคสเดิมกับ plugin ที่ติดตั้งจาก marketplace (`graphic-design@sqt-marketplace`) แทน path ของ worktree แล้วเทียบ ถ้ายังเปิด 0 ให้รันด้วย `--keep-temp` แล้วเปิด trace ดูว่า Skill tool มีในรายการเครื่องมือของ model ไหม
- ค่าใช้จ่ายส่วนนี้ 1.21 USD

### สาเหตุที่ skill ไม่ถูกเปิด: plugin ไม่ถูกโหลดเลย (2026-12-06)

- **trace ของตัวรัน** (`--keep-temp` แล้วเปิด `out/trace.jsonl` บรรทัดแรก) มี `plugin_errors: graphic-design@inline · dependency-unsatisfied · Dependency "superuser" is not installed` และรายการ plugin มีแค่ plugin ในตัวของ Claude Code · `plugin.json` ของ graphic-design มี `dependencies: superuser ^4.0` แต่ตัวรัน eval โหลดแค่ plugin ตัวที่ทดสอบ แขน WITH จึงไม่มี skill ของ graphic-design เลย ผล 0/30 ข้างบนและผลต่างระหว่างแขนทุกรอบที่รันด้วยตัวรันนี้จึงใช้ไม่ได้
- **พิสูจน์:** ทำสำเนา plugin ที่ลบ `dependencies` ออก แล้วรัน `claude plugin eval ./graphic-design` (ต้องใส่ path ถ้าใส่แค่ชื่อ ตัวรันจะไปใช้ตัวที่ติดตั้งไว้ในเครื่อง ซึ่งยังมีเงื่อนไขพึ่ง superuser) · `video-editing-trigger` โหลด plugin ขึ้นและเปิด skill 3/3 (เดิม 0/3)
- **โจทย์แก้โลโก้หลังเจ้าของติ เมื่อโหลด plugin ได้แล้ว:** WITH 0.17 · W/OUT 0.17 · ทั้ง 2 แขนตอบใน 1 turn คือยังไม่เปิด design-by-type กับข้อความแบบ "ยังไม่ต้องวาดจริง บอกมาว่ารอบหน้าจะแก้อะไร" · ลองเพิ่ม "or a next round after feedback" ในคำอธิบาย (เฉพาะในสำเนา) แล้ว turn ขึ้นเป็น 3–5 แต่คะแนน 0/3 ยังไม่ได้ดู trace ว่าเปิด skill ไหน จึงยังไม่ได้แก้คำอธิบายใน PR นี้
- **ข้อเสนอให้แก้ตัวตั้งค่า eval** (ยังไม่ได้ทำ): ให้รัน graphic-design พร้อม superuser หรือทำ manifest สำหรับ eval ที่ไม่มี `dependencies` · หลังแก้แล้ว ต้องรันผลฐานของทุกเคสใหม่ เพราะผลที่บันทึกไว้จากตัวรันนี้ทั้งหมดเป็นแขน WITH ที่ไม่มี plugin
- **มีตัวแก้อยู่แล้ว (ตรวจ 2026-12-06):** `scripts/evals/plugin-eval.mjs` ทำสำเนาที่ลบ `dependencies` และใส่ตัวบอก skill ของ superuser ให้ตั้งแต่ 2026-10-26 (บรรทัด 50–59) ที่โหลดไม่ขึ้นเป็นเพราะรอบนี้เรียก `claude plugin eval` ตรง ๆ · ผลรอบ 5 และ 6 ข้างบนรันผ่านตัวรันนี้จึงไม่โดน · ผลที่ต้องรันใหม่คือเฉพาะรอบที่เรียก `claude plugin eval` ตรง ๆ ในหัวข้อนี้และหัวข้อก่อนหน้า
- ค่าใช้จ่ายของการหาสาเหตุนี้ 4.83 USD
