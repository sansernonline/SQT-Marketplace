# skill: design-principles

Use for a logo, banner or video, or to set type size, spacing, colours

# design-principles — what good looks like, per medium

> **One rule:** read the principle of the medium before you make anything, and judge the finished piece against it. A principle says what good looks like and why. It has no step order and no "who does it": steps live in the playbook, how-to lives in the skills.

The same 3 layers apply to every plugin; the shared table and the principles for every job are in `superuser:work-principles`.

## 3 layers, one job each

| Layer | Answers | Who reads it | Where |
|---|---|---|---|
| **หลักคิด** (principles) | What is good, and why? | everyone, maker and critic | general: superuser `design-gate/parts/design-method/guide.md` (12 steps) · per medium: the table below |
| **skill** | How do I make this piece right? (rules, numbers, scripts) | the agent doing the piece | the skill named in the table |
| **playbook** | In what order, who does each step, when is it done? | the team lead | `superuser/references/playbook-*.md` of this plugin |

How to tell which layer a sentence belongs to:
- a line with `ใคร:` → playbook only;
- a line with a number or a working rule (24 px · 4.5:1 · 3 seconds) → skill, unless the number is the principle itself and cites its source;
- a line that says why something is good → principle.

A playbook never repeats how-to; it links to the skill. A skill never says who does it; it may end with 1 line "whole job → playbook `<name>`".

## Medium → principle → skills → playbook

| Medium | Principle file | Main skills | Playbook |
|---|---|---|---|
| Logo · wordmark · brand mark | [`design-by-type/references/logo.md`](../design-by-type/references/logo.md) (Beauty rules) + [`meaning-first.md`](../design-by-type/references/meaning-first.md) | `design-by-type` · `brand-kit` · `icon-design` | `design` · `brand-setup` |
| Poster · flyer · key visual | [`design-by-type/references/poster.md`](../design-by-type/references/poster.md) | `design-by-type` · `print-ready-files` | `design` |
| Banner · social post · ad | [`design-by-type/references/banner.md`](../design-by-type/references/banner.md) | `design-by-type` · `campaign-set` · `copy-claims-check` | `design` · `campaign` |
| Word/PDF cover · slide deck | [`document-cover.md`](../design-by-type/references/document-cover.md) · [`slides.md`](../design-by-type/references/slides.md) | `design-by-type` · `brand-kit` | `design` |
| Icons · favicon · app icon | [`references/icon.md`](references/icon.md) | `icon-design` | `design` |
| Short video · Reels · TikTok · ads | [`references/video.md`](references/video.md) | `video-script` · `video-editing` · `video-editing` part `narration-th`| `video` |
| Long video (tutorial · review · interview · narrated presentation) | [`references/long-video.md`](references/long-video.md) | `video-script` · `video-editing` · `video-editing` part `narration-th` | `video` |
| Audio (sonic logo · jingle · voice-over · podcast) | [`references/audio.md`](references/audio.md) | `video-editing` part `narration-th` · `video-script` · `video-editing` · `brand-kit` | `video` · `brand-setup` |
| Motion graphics · animated logo | [`video-editing/references/motion-twelve-principles.md`](../video-editing/references/motion-twelve-principles.md) | `video-editing` | `video` |
| YouTube thumbnail | [`references/thumbnail.md`](references/thumbnail.md) | `design-by-type` | `image-series` |
| Product images (Shopee · Lazada · TikTok Shop) | [`references/product-images.md`](references/product-images.md) | `marketplace-product-images` · `image-generation` | `image-series` |
| LINE stickers · rich menu | [`references/line.md`](references/line.md) | `line-design`| `image-series` |
| A set of AI images | general method steps 5, 7, 8 | `image-generation` · `brand-kit`| `image-series` |
| A brand kit · tidying brand files | general method + logo principle | `brand-kit` (`references/file-organize.md` for files) | `brand-setup` · `asset-cleanup` |

Every static visual also sits on the craft basics in the part [`design-fundamentals`](parts/design-fundamentals/guide.md): content ladder, grid, type scale, colour roles, and the named flaw list the critic uses.

Every medium also follows the general method (`design-method`): the 7-field `เนื้อหา:` brief first, live references, 3 directions that differ, one language per piece, real-use test, a fresh critic. Before any piece ships, the critic checks it with `design-review` against the medium's principle file.

## Adding a medium

1. Write `references/<medium>.md` in the format of the existing files: `งานดีคืออะไร` (6–8 principles, each with why + how to check by eye) · `พลาดบ่อย` · `ใช้คู่กับ` · sources.
2. Each principle needs at least 3 reliable sources that agree; drop it otherwise.
3. Add 1 row to the table above.

## Check before done

- The principle file of the medium was opened before making, and the critic judged against it
- A critique of a static visual names each flaw by its code and name from [`flaw-taxonomy.md`](parts/design-fundamentals/references/flaw-taxonomy.md) (for example `A1 No focal point`), so the next round can check the same items
- No step order or `ใคร:` was added to a principle file; no how-to was copied into a playbook


## reference: audio.md

# หลักคิด · Audio (เสียงของแบรนด์และคอนเทนต์: โลโก้เสียง จิงเกิล เสียงเล่า พอดแคสต์)
> ให้ผู้ฟังจำแบรนด์ได้จากเสียง ฟังคำพูดชัด ระดับเสียงสม่ำเสมอ และไม่เสี่ยงเรื่องลิขสิทธิ์

## งานดีคืออะไร
1. **เสียงแบรนด์ต้องจำได้และไม่เหมือนใคร** — เสียงที่เป็นเอกลักษณ์บอกความเป็นแบรนด์ได้แม้ไม่ต้องมองจอ ในงานวิจัยโฆษณา 2,000 ชิ้นของ Ipsos เสียงแบรนด์ดึงความสนใจได้ดีกว่าโลโก้ สโลแกน และมาสคอต · ตรวจด้วยตา: เปิดเสียงเปล่า ไม่มีภาพ ให้คนนอกทีมฟัง ทายได้ไหมว่าแบรนด์ไหน และเสียงตรงกับบุคลิกที่ตั้งไว้ (S1, S2, S3)
2. **ใช้เสียงชุดเดียวกันทุกจุดสัมผัส** — ความสม่ำเสมอข้ามช่องทางตัดสินว่าเสียงแบรนด์สำเร็จหรือไม่ ปรับจังหวะหรือพลังงานตามช่องทางได้ แต่ต้องมีรากดนตรีเดียวกัน · ตรวจด้วยตา: เรียงเสียงจากคลิป โฆษณา สายรอ พอดแคสต์ เปิดต่อกัน ต้องฟังเป็นแบรนด์เดียว (S1, S3, S2)
3. **เสียงพูดชัดมาก่อนดนตรี** — ดนตรี/เสียงพื้นหลังต้องเบากว่าเสียงพูดชัดเจน (ดูตัวเลขใน skill `video-editing`) และเสียงที่ฟังยากทำให้ผู้พูดดูน่าเชื่อถือน้อยลง · ตรวจด้วยตา: ฟังด้วยลำโพงโทรศัพท์ในที่มีเสียงรบกวน จับคำพูดได้ครบโดยไม่ต้องเร่งเสียง (S4, S5, S6)
4. **วัดความดังที่คนได้ยินเป็นหน่วย Loudness Units relative to Full Scale (LUFS) ไม่ใช่ยอดคลื่น และปรับให้ตรงเป้าที่แพลตฟอร์มแต่ละแห่งประกาศไว้** — ตัวเลขเป้าอยู่ใน `video-editing` · ตรวจด้วยตา: อ่านค่ารวมทั้งตอนจากมิเตอร์ แล้วเทียบกับเป้าที่ประกาศของช่องที่จะลง (S7, S8, S9, S10)
5. **เว้นที่ว่างกันเสียงแตก และให้ทุกตอนดังใกล้กัน** — ยอดสัญญาณจริง (true peak) ไม่เกิน −1 เดซิเบลทรูพีก (dBTP) และเสียงทุกตอน รวมโฆษณาที่แทรก ควรดังใกล้กัน ผู้ฟังจะไม่ต้องคอยปรับเสียง · ตรวจด้วยตา: เปิดสองตอนติดกัน แล้วเปิดโฆษณาแทรก ไม่มีตอนไหนดังหรือเบากว่ากันชัดเจน (S7, S8, S9, S10)
6. **ใช้เฉพาะเพลงและเสียงที่ได้สิทธิ์ถูกต้อง** — เพลงที่ไม่มีสิทธิ์ทำให้คลิปถูกเคลมหรือปิดเสียง และกฎหมายลิขสิทธิ์ไทยคุ้มครองงานดนตรี (เฉพาะประเทศไทย) · ตรวจด้วยตา: ทุกแทร็กในคลิปมีหลักฐานสิทธิ์ (ไลเซนส์หรือคลังฟรี) ติดกับไฟล์งาน (S11, S12, S13, S14)

## พลาดบ่อย
- ใช้เพลงดังจากเน็ต "แค่ท่อนสั้นๆ" → ถูก Content ID เคลม คลิปถูกปิดเสียง บล็อก หรือหารายได้ไม่ได้ (S11, S12, S14)
- เพลงประกอบดังเท่าเสียงพูด → กลบเนื้อหา ผู้ฟังหูไม่ดีตามไม่ได้ (S4, S5)
- ทำให้ดังที่สุดเพื่อ "ชนะ" ช่องอื่น → แพลตฟอร์มลดเสียงลงเอง เหลือแค่เสียงแบนและแตก (S7, S9, S10)
- ใช้เป้าความดังของโทรทัศน์กับพอดแคสต์มือถือ → เสียงเบาไป ฟังยากในที่ที่มีเสียงรบกวน (S10, S8)
- แต่ละแผนกเลือกเสียงเองไม่ดูแนวเดียวกัน → เสียงแบรนด์กระจัดกระจาย จำไม่ได้ (S3, S1)
- โลโก้เสียงยาวหรือซับซ้อนจนต้องฟังจบถึงรู้ว่าแบรนด์ไหน → ไม่ทันในฟีดและโฆษณาสั้น (S3)

## ใช้คู่กับ
skills: `video-editing` part `narration-th` · `video-script` · `video-editing` · `brand-kit` · playbook: `brand-setup` · `video` · `campaign`

## Sources (checked 2026-11-27)
- S1 · How sonic branding builds a deeper connection, Kantar · https://www.kantar.com/Inspiration/Brands/How-sonic-branding-builds-a-deeper-connection-with-your-audience · หลัก ความสม่ำเสมอข้ามบริบท จิงเกิล เสียงเล่า มีส่วนต่อการจำ
- S2 · Invest in sonic branding to boost consumer recall, YouGov · https://yougov.com/articles/40973-invest-sonic-branding-boost-consumer-recall-and-re · หลัก Ipsos พบเสียงแบรนด์ทรงพลังกว่าสัญลักษณ์ภาพ 8.53 เท่า
- S3 · The incredible invisible power of sound, The Marketing Society · https://marketingsociety.com/think-piece/incredible-invisible-power-sound · หลัก Ipsos 2,000 โฆษณา, ความสม่ำเสมอข้ามจุดสัมผัส, โลโก้เสียงสื่อได้ในไม่ถึง 3 วินาที
- S4 · Understanding SC 1.4.7 Low or No Background Audio, W3C · https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio · หลัก เสียงพื้นหลังต้องเบากว่าเสียงพูดชัดเจน
- S5 · Good Sound, Good Research (Newman and Schwarz), USC · https://today.usc.edu/why-we-believe-something-audio-sound-quality · หลัก เสียงแย่ลดความน่าเชื่อถือ
- S6 · Auphonic, loudness targets for mobile audio, podcasts, radio, TV · https://us.auphonic.com/blog/2013/01/07/loudness-targets-mobile-audio-podcasts-radio-tv/ · หลัก ความดังต่ำเกินทำให้ฟังคำพูดยากในที่เสียงรบกวน
- S7 · EBU R 128, Wikipedia (สรุปมาตรฐาน EBU) · https://en.wikipedia.org/wiki/EBU_R_128 · หลัก เป้าความดังและเพดานยอดสัญญาณของ EBU
- S8 · EBU R 128 s2 (streaming), European Broadcasting Union · https://knowledgehub.ebu.ch/files/live/sites/tech/files/shared/r/r128s2.pdf · หลัก สตรีมตามเป้าความดังและใส่ข้อมูลความดังที่ถูกต้อง อุปกรณ์มือถือมีเสียงรบกวนมากกว่า
- S9 · LUFS and LKFS FAQ for podcasters, Podnews · https://podnews.net/article/lufs-lkfs-for-podcasters · หลัก เป้าความดังของ Apple/YouTube/Spotify และ true peak (บทความปี 2018 เช็กเป้าปัจจุบันก่อนใช้)
- S10 · Mastering for streaming platforms, iZotope · https://www.izotope.com/en/learn/mastering-for-streaming-platforms.html · หลัก ปรับเสียงให้ตรงเป้าของแต่ละแพลตฟอร์ม
- S11 · Learn about copyright claims, YouTube Help · https://support.google.com/youtube/answer/6013276 · หลัก Content ID, ปิดเสียง/ตัด/เปลี่ยนด้วย Audio Library
- S12 · Restrictions on claimed music, YouTube Help · https://support.google.com/youtube/answer/6364458 · หลัก monetize/block ตามเจ้าของสิทธิ์ ต้องขออนุญาตก่อนใช้
- S13 · Copyright brochure (กรมทรัพย์สินทางปัญญา), มหาวิทยาลัยนเรศวร · https://www.dtt.nu.ac.th/documents/patent/subtype3/Copyright_brochure.pdf · หลัก งานดนตรีกรรมคุ้มครองอัตโนมัติ ต้องขออนุญาต พ.ร.บ.ลิขสิทธิ์ พ.ศ. 2537
- S14 · Audio copyright claims, Adobe Stock · https://stock.adobe.com/uk/audio-copyright-claims · หลัก แม้เพลงสต็อกก็อาจถูก Content ID เคลม ต้องเก็บรหัสไลเซนส์


## reference: icon.md

# หลักคิด · Icons
> ไอคอนต้องทำให้คนเข้าใจความหมายและจำแอปได้ในพริบตา ทุกขนาด ทุกธีม ทุกที่ที่แสดง

## งานดีคืออะไร
1. **หนึ่งไอคอน หนึ่งความคิด ใช้รูปทรงน้อยที่สุด** — รายละเอียดมากทำให้สับสนและอ่านไม่ออกเมื่อเล็ก · ตรวจด้วยตา: ย่อเหลือครึ่งหนึ่งแล้วยังบอกได้ทันทีว่าคืออะไร (S1, S2, S3, S8, S9)
2. **ทั้งชุดต้องดูเป็นฝีมือเดียวกัน** — เส้นหนา มุม ระดับรายละเอียด และมุมมองที่เท่ากันทำให้ชุดดูเป็นระบบ · ตรวจด้วยตา: วางทุกตัวเรียงแถว หรี่ตา ต้องไม่มีตัวไหนหนัก เบา หรือโค้งมนผิดพวก (S1, S3, S8, S9)
3. **ใช้สัญลักษณ์ที่คนรู้จักแล้ว อย่าประดิษฐ์ใหม่** — ไอคอนส่วนใหญ่ไม่มีความหมายมาตรฐาน คนตีความจากประสบการณ์เดิม · ตรวจด้วยตา: ซ่อนชื่อ ให้คนนอกทีมเดา ถ้าเดาผิดหรือไม่กล้ากด ให้เปลี่ยนรูป (S1, S3, S4, S5, S8)
4. **ใส่ป้ายข้อความกำกับ ยกเว้นไอคอนที่รู้กันทั่วโลก** — ไอคอนส่วนใหญ่ไม่มีความหมายที่ทุกคนเข้าใจตรงกัน ป้ายข้อความทำให้คนเข้าใจถูกมากขึ้นชัดเจนในการทดสอบ · ตรวจด้วยตา: ป้ายต้องเห็นตลอด ไม่ซ่อนไว้ใต้เมาส์ (S4, S5, S6, S8)
5. **ขนาดและน้ำหนักเส้นต้องเข้ากับตัวหนังสือข้างเคียง และจัดกึ่งกลางด้วยสายตา** — ไอคอนที่หนักด้านเดียวดูเอียงถ้าจัดกึ่งกลางตามตัวเลข · ตรวจด้วยตา: วางข้างข้อความ เส้นหนาเท่ากัน อยู่กลางบรรทัด และไม่ดูตกหรือลอย (S1, S3, S7, S8)
6. **เล็กแล้วยังชัด และทำเวอร์ชันเล็กแยกเมื่อจำเป็น** — ขีดบางและรายละเอียดจะหายตอนย่อ ขนาดเล็กควรตัดรายละเอียดออก · ตรวจด้วยตา: ดูที่ขนาดจริงที่เล็กที่สุด (เช่นแท็บ 16 px) โดยไม่ซูม ช่องว่างระหว่างเส้นต้องยังเห็น (S2, S3, S8, S12)
7. **ใช้งานได้ทุกคน คือคอนทราสต์ พื้นที่กด และคำอธิบายสำหรับโปรแกรมอ่านหน้าจอ** — ไอคอนที่มีความหมายต้องตัดกับพื้นอย่างน้อย 3:1 (WCAG 2.2 ข้อ 1.4.11) ส่วนตัวหนังสือในไอคอนใช้เกณฑ์ตัวหนังสือ 4.5:1 · ไอคอนที่กดได้ควรมีพื้นที่กดราว 44×44 pt (Apple) หรือ 48×48 dp (Android) และไม่ต่ำกว่า 24×24 px (WCAG 2.2 ข้อ 2.5.8) · ตรวจด้วยตา: ดูบนพื้นหลังทั้งสว่างและมืด และดูว่าปุ่มไอคอนมีที่ว่างรอบตัวพอให้นิ้วกด (S1, S3, S7, S8, S14, S15)
8. **ไอคอนแอปและ favicon ต้องรอดการครอบรูป การเปลี่ยนธีม และการย่อ** — ระบบจะครอบรูปเอง ใน Android ตรงกลาง 66 จาก 108 dp เท่านั้นที่เห็นเสมอ และโหมดมืดหรือสีเดียวต้องยังจำได้ว่าเป็นแอปเดียวกัน · ตรวจด้วยตา: ลองครอบเป็นวงกลม สี่เหลี่ยมมน และดูแบบสว่าง มืด สีเดียว ต้องจุดเด่นอยู่กลางและยังเป็นตัวเดิม (S2, S10, S11, S12, S13)

## พลาดบ่อย
- ใส่ข้อความ คำสั่ง หรือคำว่า "ใหม่" ลงในไอคอนแอป → แปลและอ่านยากเมื่อเล็ก ดูรกและล้าสมัยเร็ว (S2)
- ใช้ภาพถ่าย ภาพหน้าจอ หรือจำลองปุ่ม UI (user interface) มาทำไอคอนแอป → รายละเอียดหายตอนเล็ก และแยกชั้นหรือเปลี่ยนธีมไม่ได้ (S2)
- ซ่อนป้ายไว้ใต้เมาส์ หรือพึ่งไอคอนเฉพาะแอปอย่างเดียว → คนไม่เข้าใจ ฟังก์ชันถูกมองข้าม และใช้บนจอสัมผัสไม่ได้ (S4, S5)
- ผสมชุดไอคอนหลายแหล่งที่เส้นหนาและมุมไม่เท่ากัน → หน้าจอดูไม่เป็นระบบ น้ำหนักสายตากระจาย (S1, S8, S9)
- ใส่ภาพที่ถูกครอบเป็นรูปทรงเสร็จแล้ว หรือใส่เงาและเอฟเฟกต์ในตัวไอคอนแอป → ขอบหยัก ซ้ำซ้อนกับเอฟเฟกต์ของระบบ (S2, S10)
- ใช้ไฟล์ favicon เดียวสีเดียวกับทุกธีมและยัดรายละเอียดเต็มโลโก้ → จมหายบนแท็บโหมดมืด และเลอะที่ 16 px (S12, S13)

## ใช้คู่กับ
skills: `icon-design` · `brand-kit` · playbook: `design` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · Icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/icons · หลัก 1, 2, 3, 5, 7
- S2 · App icons, Apple Human Interface Guidelines · https://developer.apple.com/design/human-interface-guidelines/app-icons · หลัก 1, 6, 8 และพลาดบ่อย
- S3 · Fluent 2 Iconography, Microsoft · https://fluent2.microsoft.design/iconography · หลัก 1 (clarity), 2, 5, 6, 7
- S4 · Icon Usability, Nielsen Norman Group · https://www.nngroup.com/articles/icon-usability/ · หลัก 3, 4
- S5 · Yes, Icons Need Text Labels, Nielsen Norman Group · https://www.nngroup.com/videos/icon-text-labels/ · หลัก 3, 4
- S6 · How to Conduct Icon Usability Testing, CXL (อ้างผลทดสอบของ UserTesting) · https://cxl.com/blog/icon-usability-testing/ · หลัก 4 (88/60/34%)
- S7 · Icons usage, IBM Carbon Design System · https://carbondesignsystem.com/elements/icons/usage/ · หลัก 5, 7
- S8 · Iconography, Singapore Government Design System · https://designsystem.tech.gov.sg/foundations/iconography · หลัก 1, 2, 3, 4, 5, 6, 7
- S9 · Iconography design, Morningstar Design System · https://design.morningstar.com/foundations/iconography?tab=Design · หลัก 1, 2, 3
- S10 · Adaptive icons, Android Developers (Google) · https://developer.android.com/develop/ui/views/launch/icon_design_adaptive · หลัก 8
- S11 · Icon design specifications, Google Play Console Help (Android Developers) · https://developer.android.com/distribute/google-play/resources/icon-design-specifications · หลัก 8
- S12 · How to Favicon in 2023: six files, Evil Martians · https://evilmartians.com/chronicles/how-to-favicon-in-six-files-that-fit-most-needs · หลัก 6, 8
- S13 · Building an adaptive favicon, web.dev (Google) · https://web.dev/articles/building/an-adaptive-favicon · หลัก 8
- S14 · WCAG 2.2: 1.4.11 Non-text Contrast and 2.5.8 Target Size (Minimum), W3C · https://www.w3.org/TR/WCAG22/ · หลัก 7
- S15 · Accessibility: touch targets, Material Design / Android Developers · https://developer.android.com/guide/topics/ui/accessibility/apps#large-controls · หลัก 7


## reference: line.md

# หลักคิด · LINE stickers and rich menu
> สติกเกอร์ต้องอ่านอารมณ์ออกในพริบตาในแชทเล็ก ๆ; rich menu ต้องให้ลูกค้าเจอและกดสิ่งที่ต้องการได้ทันที.

## งานดีคืออะไร
### Stickers
1. **อารมณ์ชัดในภาพเดียว** — สติกเกอร์ใช้แทนคำตอบ ถ้าต้องคิดก่อนแชทจะสะดุด [S1,S2,S4,S5] · ตรวจด้วยตา: ย่อเหลือขนาดในแชท แล้วยังบอกได้ทันทีว่า "ดีใจ/เหนื่อย/ขอบคุณ".
2. **ข้อความสั้น ตัวใหญ่ มีขอบ** — ตัวเล็กหรือไม่มีขอบจะอ่านไม่ออกเมื่อย่อ [S1,S3,S4,S5] · ตรวจด้วยตา: ย่อรูปแล้วอ่านคำได้ครบ ตัวอักษรไม่ชนขอบภาพ ไม่กลืนกับตัวการ์ตูน.
3. **ขอบสะอาด อ่านได้ทั้งพื้นสว่างและมืด** — พื้นหลังแชทเปลี่ยนตามธีมผู้ใช้ [S3,S4,S6] · ตรวจด้วยตา: ดูตัวอย่างโหมด Light และ Dark แล้วไม่มีขอบขาว รอยตัดหยาบ หรือส่วนที่หายไป.
4. **แต่ละรูปใช้ในสถานการณ์ต่างกัน** — ชุดที่ซ้ำหรือไม่หลากหลายถูกตีตกและไม่มีใครใช้ [S2,S3,S4] · ตรวจด้วยตา: เรียงทั้งชุด 1 หน้า ทุกรูปตอบคนละอารมณ์/คนละจังหวะแชท ไม่ใช่แค่เปลี่ยนสี.

### Rich menu
1. **ปุ่มไม่เกิน 6** — เกินนี้คนหาไม่เจอ ถ้ามีมากให้จัดกลุ่มแล้วเปิดเมนูย่อย [R1,R2,R3,R4] · ตรวจด้วยตา: นับปุ่ม; ปิดตา 3 วินาทีแล้วเปิดดู ต้องบอกได้ว่ามีอะไรบ้าง.
2. **มีปุ่มสำคัญหนึ่งปุ่มที่เด่นสุด** — ถ้าเด่นทุกปุ่มก็ไม่มีปุ่มไหนเด่น [R1,R2,R3] · ตรวจด้วยตา: หรี่ตามอง สายตาต้องไปที่ปุ่มหลักก่อน (เช่น สั่งซื้อ/จอง).
3. **ป้ายสั้น บอกว่ากดแล้วได้อะไร** — คำกว้างอย่าง "แนะนำ" ไม่บอกอะไร [R1,R2,R3,R5] · ตรวจด้วยตา: ทุกป้ายเป็นคำกริยา/ประโยชน์ไม่เกินไม่กี่คำ ภาษาที่ลูกค้าอ่านออก และชื่อ action ตรงกับป้าย.
4. **พื้นที่กดใหญ่พอและไม่ชิดกัน** — เป้าเล็กกดพลาดและช้า [A1,A2,A3] · ตรวจด้วยตา: บนมือถือจริง แต่ละช่องกว้างอย่างน้อยราว 1 ซม. (44–48 หน่วยของระบบ) และมีช่องว่างคั่น.
5. **ดูออกว่ากดได้ เรียบ ตัดกันชัด** — พื้นรกหรือสีเยอะทำให้ตัวหนังสือจม [R1,R2,R4,A2] · ตรวจด้วยตา: ฟอนต์ไม่เกิน 2 แบบ สีหลัก 1–2 สี ตัวหนังสือตัดกับพื้นชัด และดูตัวอย่างแล้วไม่เพี้ยนบนแต่ละเครื่อง.
6. **สดและตรงบริบท ไม่ใช่โฆษณาล้วน** — เมนูเก่าหรือขายอย่างเดียวทำให้คนเมินหรือบล็อก [R2,R3,R5,R6,R7] · ตรวจด้วยตา: มีทั้งปุ่มโปรโมชันและปุ่มช่วยลูกค้า (ติดต่อ/เวลาเปิด) และช่วงแสดงผลไม่หมดอายุ.

## พลาดบ่อย
- ใส่ปุ่ม 7+ หรือเน้นทุกปุ่มเท่ากัน → หาไม่เจอ กดผิด ไม่รู้ว่าอะไรสำคัญ.
- ใช้รูปถ่ายรกเป็นพื้นแล้ววางตัวหนังสือทับ → ป้ายอ่านไม่ออก ปุ่มดูไม่กดได้.
- ป้ายคลุมเครือหรือเป็นอังกฤษล้วน → ลูกค้าไม่รู้ว่ากดแล้วได้อะไร ไม่กด.
- ข้อความสติกเกอร์ยาว ตัวเล็ก ไม่มีขอบ → ย่อในแชทแล้วอ่านไม่ออก.
- ภาพชิดขอบ ตัดหยาบ ไม่ลองพื้นมืด → ขอบขาด/หายในบางธีม ไม่ผ่านรีวิว.
- ทั้งชุดท่าเดียวเปลี่ยนแค่สีหรือคำ → ใช้ซ้ำจนเบื่อ และถูกมองว่าขาดความหลากหลาย.

## ใช้คู่กับ
skills: `line-design` · `brand-kit` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- S1 · How LINE Stickers Are Loved Across Asia, LINE Corporation · https://www.linecorp.com/pr/news/global/20260715/ · ข้อ 1, 2
- S2 · Sticker Review Guidelines, LINE Creators Market · https://creator.line.me/en/review_guideline/ · ข้อ 1 (ใช้ในแชทจริง), 4 (ความหลากหลาย)
- S3 · How to Make Custom Stickers (Thai), LINE Creators Market · https://creator.line.me/th/guideline/customsticker/detail/ · ข้อ 2, 3, 4(สลับแนวนอน/แนวตั้ง)
- S4 · LINE sticker drawing tips, Clip Studio Art Rocket · https://www.clipstudio.net/drawing-tips/archives/175184 · ข้อ 1, 2, 3, 4
- S5 · LINE sticker tips, pixivision · https://www.pixivision.net/en/a/5256 · ข้อ 1, 2, 4
- S6 · LINE Creators help (Thai), LINE Corporation · https://help2.line.me/creators/web/categoryId/20002311/3/pc?lang=th · ข้อ 3 (Light/Normal/Dark preview)
- R1 · Rich menu design (2024), Lステップ · https://linestep.jp/2024/01/10/lstep-richmenu-design/ · ข้อ 1, 2, 3, 5
- R2 · LINE OA rich menu (2022), Lステップ · https://linestep.jp/2022/05/17/line-official-account-richmenu/ · ข้อ 1, 2, 3, 6
- R3 · LINE Rich Menu blog, Cipher (Thailand) · https://www.cipher.co.th/en/blogs/line-rich-menu/ · ข้อ 1, 2, 3, 6
- R4 · LINE Rich Menu templates, Canva · https://www.canva.com/ja_jp/create/line-rich-menu/ · ข้อ 1, 3, 5
- R5 · Rich menus manual, LINE Official Account Manager · https://linebiz.com/jp-en/manual/OfficialAccountManager/rich-menus · ข้อ 3, 5, 6
- R6 · Rich menus overview, LINE Developers · https://developers.line.biz/en/docs/messaging-api/rich-menus-overview/ · ข้อ 6 (เมนูตามผู้ใช้)
- R7 · Improve UX with rich menus (archived 2018), Microsoft · https://learn.microsoft.com/cs-cz/archive/blogs/kenakamu/improve-ux-with-rich-menus-for-your-line-bot · ข้อ 6
- A1 · Touch Target Size, Nielsen Norman Group (NN/g) · https://www.nngroup.com/articles/touch-target-size/ · ข้อ 4
- A2 · Accessibility, Human Interface Guidelines (HIG), Apple · https://developer.apple.com/design/human-interface-guidelines/accessibility · ข้อ 4, 5 (44 pt, ช่องว่าง, ความต่างสี)
- A3 · Touch target size, Android Accessibility Help, Google · https://support.google.com/accessibility/android/answer/7101858 · ข้อ 4 (48 dp, ห่าง 8 dp)


## reference: long-video.md

# หลักคิด · Long-form video (วิดีโอยาว: สอนใช้งาน รีวิว สัมภาษณ์ พรีเซนต์พร้อมเสียงเล่า)
> ให้คนดูรู้ตั้งแต่ต้นว่าจะได้อะไร ฟังชัด ตามเรื่องทัน และได้ตามที่ปกกับชื่อสัญญาไว้จริง

## งานดีคืออะไร
1. **สัญญาตั้งแต่ต้น แล้วทำตามนั้น** — ผู้ชมทยอยออกตลอดคลิป จึงต้องเข้าแก่นเรื่องเร็ว และช่วง 30 วินาทีแรกต้องตรงกับที่ชื่อกับปกบอกไว้ · ตรวจด้วยตา: ดูแค่ 30 วินาทีแรก ตอบได้ไหมว่าคลิปนี้ให้อะไร และตรงกับปกกับชื่อไหม (S1, S2, S3)
2. **ชื่อและภาพปกต้องซื่อตรง** — ชื่อหรือปกที่สัญญาเกินจริงทำให้คนรู้สึกถูกหลอก และแพลตฟอร์มถือเป็นข้อห้าม · ตรวจด้วยตา: วางชื่อ+ปกคู่กับคลิปที่ตัดต่อเสร็จ ทุกคำสัญญาต้องมีในคลิปจริง (S3, S4, S1)
3. **แบ่งเป็นตอนสั้นๆ ที่ข้ามและย้อนดูได้** — ตอนที่มีชื่อช่วยให้คนหาส่วนที่ต้องการ และผู้เรียนรับได้ดีเมื่อเนื้อหาแบ่งเป็นช่วง · ตรวจด้วยตา: อ่านรายการบท ทายได้ไหมว่าแต่ละบทพูดเรื่องอะไร และแต่ละบทจบในตัว (S5, S6, S7)
4. **ตัดสิ่งที่ไม่รับใช้เรื่องออก และไม่ยืดเวลาเกินจำเป็น** — ภาพ เสียง คำพูดที่ไม่เกี่ยวทำให้เรียนรู้แย่ลง และงานวิจัยวิดีโอสอนพบว่าคลิปสั้นกว่าดึงคนไว้ได้ดีกว่า (ผู้ชมกลุ่มใหญ่ดูไม่จบคลิปยาว) · ตรวจด้วยตา: ไล่ทีละช่วงถามว่า "ถ้าตัดตอนนี้ออก คนดูเสียอะไร" ถ้าไม่เสียอะไรให้ตัด (S6, S7, S2)
5. **เสียงชัดมาก่อนภาพสวย** — เสียงแย่ทำให้ผู้พูดและเนื้อหาดูน่าเชื่อถือน้อยลง และเสียงพื้นหลังต้องเบากว่าเสียงพูดชัดเจน (ดูตัวเลขใน skill `video-editing`) · ตรวจด้วยตา: ฟังด้วยหูฟังและลำโพงโทรศัพท์ จับคำพูดได้ครบโดยไม่ต้องเร่งเสียง (S8, S9, S6)
6. **ข้อความบนจอและคำบรรยายช่วยตามเรื่อง ไม่ใช่อ่านซ้ำทุกคำ** — คำบรรยายช่วยคนหูไม่ดี คนฟังภาษาอื่น และคนปิดเสียง ส่วนตัวหนังสือบนจอควรเน้นคำสำคัญ ไม่ซ้ำเสียงเล่าทั้งประโยค · ตรวจด้วยตา: ดูโดยปิดเสียง ตามเรื่องทันไหม และจอไม่แน่นด้วยตัวหนังสือ (S10, S11, S6)

## พลาดบ่อย
- เปิดด้วยโลโก้ ยาวๆ ทักทาย หรือประวัติช่อง ก่อนถึงเนื้อหา → ผู้ชมออกก่อนได้คำตอบ (S1, S2)
- ปกหรือชื่อโอเวอร์ ไม่มีในคลิป → ถูกลดการเผยแพร่หรือถอดคลิป และเสียความเชื่อใจ (S3, S4)
- เพลงประกอบดังจนกลบเสียงพูด → ฟังไม่ออก โดยเฉพาะคนหูไม่ดี (S9, S8)
- นำคลิปบรรยายหรือสไลด์เดิมมาลงโดยไม่ตัดต่อใหม่ → คนดูหลุดเร็วกว่าคลิปที่วางแผนมาเพื่อออนไลน์ (S7)
- วางตัวหนังสือซ้ำทุกคำที่พูด แล้วยัดข้อความเต็มจอ → ภาระการประมวลผลของสมองสูง จำได้น้อยลง (S6)
- ไม่มีคำบรรยายเลย หรือใช้คำบรรยายอัตโนมัติโดยไม่ตรวจ → คนปิดเสียงและคนหูไม่ดีตามไม่ได้ (S10, S11)

## ใช้คู่กับ
skills: `video-script` · `video-editing` · `video-editing` part `narration-th` · `design-by-type` · `brand-kit` · playbook: `video` (เสียง/เพลง/ระดับเสียงดู `audio.md` ในโฟลเดอร์เดียวกัน)

## Sources (checked 2026-11-27)
- S1 · Measure key moments for audience retention, YouTube Help · https://support.google.com/youtube/answer/1715160 · หลัก ดูส่วน intro (ผู้ชมที่ยังอยู่หลัง 30 วินาที) และให้ชื่อ/ปกตรงเนื้อหา
- S2 · About the ABCDs of effective video ads, Google Ads Help · https://support.google.com/google-ads/answer/14783551 · หลัก "Jump in" เข้าแก่นเรื่องเร็ว
- S3 · Strengthening enforcement against egregious clickbait, Google (blog) · https://blog.google/intl/en-in/products/platforms/strengthening-enforcement-against-egregious-clickbait-on-youtube/ · หลัก ชื่อ/ปกที่ไม่ตรงคลิปทำให้ผู้ชมรู้สึกถูกหลอก
- S4 · Spam, deceptive practices and scams policies, YouTube Help · https://support.google.com/youtube/answer/2801973 · หลัก malicious clickbait ในชื่อ ปก คำอธิบาย
- S5 · Use video chapters, YouTube Help · https://support.google.com/youtube/answer/9884579 · หลัก แต่ละบทมีชื่อและตัวอย่าง ย้อนดูได้
- S6 · Research-based principles for designing multimedia instruction, Mayer (UNH) · https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf · หลัก coherence d 0.86, signaling 0.70, segmenting 0.67, redundancy 0.10, voice 0.74
- S7 · How video production affects student engagement, Guo, Kim, Rubin (ACM L@S 2014) · https://www.cs.rochester.edu/hci/pubs/pdfs/edX-MOOC-video-production-and-engagement_LAS-2014.pdf · หลัก 6.9 ล้านเซสชัน คลิปสั้นกว่าดึงดูดกว่า (ผลสัมพันธ์ ไม่ใช่เหตุ-ผล)
- S8 · Good Sound, Good Research (Newman and Schwarz), USC summary · https://today.usc.edu/why-we-believe-something-audio-sound-quality · หลัก เสียงแย่ทำให้ผู้พูดและงานวิจัยดูน่าเชื่อถือน้อยลง
- S9 · Understanding SC 1.4.7 Low or No Background Audio, W3C · https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio · หลัก เสียงพื้นหลังต้องเบากว่าเสียงพูดชัดเจน
- S10 · Add subtitles and captions, YouTube Help · https://support.google.com/youtube/answer/2734796 · หลัก ขยายผู้ชม คนหูไม่ดี คนต่างภาษา
- S11 · Understanding SC 1.2.2 Captions (Prerecorded), W3C · https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html · หลัก คำบรรยายรวมผู้พูดและเสียงสำคัญ


## reference: product-images.md

# หลักคิด · Product images
> รูปสินค้าต้องตอบคำถามผู้ซื้อให้ได้ก่อนเขาถาม: นี่คืออะไร ขนาดเท่าไร หน้าตาจริงเป็นอย่างไร และจะได้รับของแบบนี้จริงหรือไม่

## งานดีคืออะไร
1. **รูปปกเห็นตัวสินค้าชัดอย่างเดียว บนพื้นเรียบ (ขาวดีที่สุด) และสินค้าเต็มเฟรม** — คนดูรูปก่อนอ่านชื่อ และรูปที่ไม่มีอะไรรกให้สัญญาณชัดที่สุด; สินค้าต้องกินพื้นที่ส่วนใหญ่ของเฟรม (สัดส่วนที่แต่ละแพลตฟอร์มกำหนดอยู่ใน skill `marketplace-product-images`) · ตรวจด้วยตา: ย่อรูปให้เล็กเท่าภาพหน้ารายการ ยังบอกได้ทันทีว่าขายอะไร
2. **รูปปกไม่มีข้อความ โลโก้ ลายน้ำ กรอบ หรือสติกเกอร์โปรโมชัน** — กฎของแพลตฟอร์มห้ามไว้ และอาจถูกปฏิเสธรูปหรือตกคะแนนคุณภาพ · ตรวจด้วยตา: มองรูปปก ไม่มีอะไรทับตัวสินค้าหรืออยู่ในกรอบนอกจากสินค้า (ข้อความและกราฟิกไปอยู่รูปที่ 2 เป็นต้นไป)
3. **ภาพคมและใหญ่พอให้ซูมดูรายละเอียด** — ผู้ซื้อซูมเป็นปกติ ภาพแตกทำให้เสียความเชื่อถือทั้งร้าน และภาพขยายคือสิ่งที่ผู้ซื้อต้องการ · ตรวจด้วยตา: ซูมเต็มจอบนมือถือ ขอบ ตะเข็บ และตัวอักษรบนสินค้ายังอ่านออก ไม่เป็นเม็ด
4. **มีหลายมุมและหลายระยะ ไม่ใช่มุมเดียวซ้ำ** — ภาพเดียวตอบคำถามผู้ซื้อไม่พอ ผู้ซื้อดูภาพใกล้เพื่อตัดสินคุณภาพก่อนอ่านข้อความ · ตรวจด้วยตา: เรียงทุกรูปแล้วถามว่า "รูปนี้ให้ข้อมูลใหม่อะไร" ถ้าตอบไม่ได้ให้เปลี่ยน
5. **ให้เห็นขนาดและการใช้งานจริง (มือ คน ของที่คุ้นตา ฉากใช้งาน)** — ภาพตัดพื้นหลังทำให้ของดูใหญ่หรือเล็กเกินจริง ผู้ซื้อประเมินขนาดผิดแล้วทิ้งสินค้า · ตรวจด้วยตา: ปิดคำบรรยายขนาด ยังเดาขนาดจากรูปได้ใกล้เคียง
6. **รูปตรงกับของที่ผู้ซื้อจะได้รับจริง** — แพลตฟอร์มกำหนดให้เป็นสินค้าจริงและไม่ทำให้เข้าใจผิด; เกินจริงคือรีวิวแย่และคืนของ · ตรวจด้วยตา: วางรูปข้างของจริง สี ทรง ชิ้นส่วน และของแถมต้องตรงกัน ไม่มีของที่ไม่ได้ส่งให้ติดในรูปปก
7. **ทุกตัวเลือก (สี ลาย ขนาด) มีรูปของมันเอง** — ผู้ซื้อเลือกสีแล้วต้องเห็นสีนั้น ไม่ใช่เดาจากข้อความ · ตรวจด้วยตา: กดไล่ทุกตัวเลือก รูปเปลี่ยนตรงตามชื่อตัวเลือกทุกอัน

## พลาดบ่อย
- ใส่ข้อความโปรโมชันหรือโลโก้บนรูปปก → รูปถูกปฏิเสธหรือรายการตกระดับคุณภาพ
- สินค้าเล็กลอยกลางภาพ ขอบขาวเยอะ → ในหน้ารายการดูเล็กกว่าร้านอื่นและถูกข้าม
- ใช้รูปความละเอียดต่ำหรือขยายจากรูปเล็ก → ซูมแล้วแตก ผู้ซื้อสงสัยทั้งสินค้าและร้าน
- รูปเดียวกันหลายมุมซ้ำ หรือทำภาพรวมหลายรูปในช่องเดียว (collage) → ผู้ซื้อไม่ได้ข้อมูลเพิ่ม และบางแพลตฟอร์มไม่รับ
- แต่งสี ฟิลเตอร์ หรือทำเอฟเฟกต์จนไม่เหมือนของจริง → ของไม่ตรงปก ถูกคืนและรีวิวต่ำ
- ไม่มีอะไรให้เทียบขนาด → ผู้ซื้อเดาขนาดผิดและถามแชตซ้ำ ๆ

## ใช้คู่กับ
skills: `marketplace-product-images` · `image-generation` · `copy-claims-check` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
ตัวเลขขนาดภาพและกฎแยกตามแพลตฟอร์มอยู่ใน skill `marketplace-product-images` ไฟล์นี้ใช้เฉพาะหลักที่ตรงกันอย่างน้อย 3 แหล่ง
- Product detail page: Image guidelines & requirements, Walmart Marketplace Learn — https://marketplacelearn.walmart.com/guides/Item%20setup/Item%20content%2C%20imagery%2C%20and%20media/Product-detail-page:-Image-guidelines-&-requirements — หลัก 1, 2, 3, 6, 7
- Product Titles, Descriptions, Images & Videos, TikTok Shop Seller University (TH) — https://seller-th.tiktok.com/university/essay?knowledge_id=7066060516738833&lang=en — หลัก 1, 3, 4, 6
- Product Detail Pages & Listing Quality Guidelines, TikTok Shop Seller University (US) — https://seller-us.tiktok.com/university/essay?knowledge_id=481891871868714&lang=en — หลัก 1, 2, 3, 4, 6
- Tips foto produk berkelas, Shopee Indonesia — https://shopee.co.id/inspirasi-shopee/shopee-sellers-tips-foto-produk-berkelas/ — หลัก 1, 2, 3, 4, 5, 7
- Inappropriate and Misleading Content Policy, Lazada Philippines Community — https://community.lazada.com.ph/article/inappropriate-and-misleading-content-policy-970200-hc — หลัก 2, 6
- Amazon Image Requirements 2026 (สรุปกฎ Amazon โดย SellerLabs, ไม่ได้อ้างหน้า Amazon โดยตรง) — https://www.sellerlabs.com/blog/amazon-product-image-requirements-2026/ — หลัก 1, 2, 3
- Ensure Sufficient Image Resolution and Zoom, Baymard Institute — https://baymard.com/blog/ensure-sufficient-image-resolution-and-zoom — หลัก 3
- In Scale Product Images, Baymard Institute — https://baymard.com/blog/in-scale-product-images — หลัก 5
- Product Image Categories, Baymard Institute — https://baymard.com/blog/ux-product-image-categories — หลัก 1, 4, 5
- Human Model images, Baymard Institute — https://baymard.com/blog/human-model — หลัก 5
- UX Guidelines for Ecommerce Product Pages, Nielsen Norman Group — https://www.nngroup.com/articles/ecommerce-product-pages/ — หลัก 3, 4, 5, 6
- Product Photos on Listing Pages: 6 Tips, Nielsen Norman Group — https://www.nngroup.com/articles/product-photos-listing-pages/ — หลัก 3, 5, 7


## reference: thumbnail.md

# หลักคิด · YouTube thumbnail
> thumbnail ต้องทำให้คนที่เลื่อนผ่านฟีดบนมือถือ เข้าใจและอยากดูภายในเสี้ยววินาที โดยไม่สัญญาเกินกว่าที่วิดีโอให้

## งานดีคืออะไร
1. **จุดเด่นเดียว** — ภาพที่มีหลายอย่างแย่งกันจะกลายเป็นเสียงรบกวน ภาพที่มีหัวข้อเดียวจะถูกจำได้ทันที · ตรวจด้วยตา: หรี่ตาแล้วบอกได้ไหมว่าอะไรคือสิ่งเดียวที่เห็นก่อน
2. **อ่านออกตอนเล็กสุด** — thumbnail โชว์เล็กบนมือถือ และมือถือคือที่ดูส่วนใหญ่ ถ้าเล็กแล้วดูไม่ออก ก็เท่ากับไม่มีภาพ · ตรวจด้วยตา: ย่อเท่าขนาดในฟีด แล้วดูว่าตัวหลักและข้อความยังชัด ไม่ติดขอบที่ถูกตัด
3. **คอนทราสต์สูง แยกตัวเด่นจากพื้น** — สีสดและความต่างของแสงทำให้ตาหยุด และข้อความอ่านง่ายขึ้น · ตรวจด้วยตา: แปลงเป็นขาวดำ ตัวเด่นยังแยกจากพื้นหลังได้ไหม (เลี่ยงสีหลักเป็นแดง ขาว ดำ เพราะกลืนกับหน้า YouTube)
4. **ข้อความสั้น และเสริมชื่อคลิป ไม่ซ้ำ** — ชื่อคลิปอยู่ใกล้ภาพแล้ว ข้อความบนภาพควรเพิ่มตะขอที่ชื่อไม่ได้บอก ยิ่งยาวยิ่งอ่านไม่ทันตอนเล็ก · ตรวจด้วยตา: อ่านชื่อคลิปกับข้อความบนภาพคู่กัน ถ้าซ้ำกันคือเสียที่; ถ้าภาพเล่าเรื่องได้เองให้ตัดข้อความออก
5. **ใบหน้าจริง อารมณ์จริง** — ใบหน้าดึงสายตาเร็วกว่าวัตถุ แต่ข้อมูลชี้ว่าหน้าที่ดูจริงใจ แสงดี สำคัญกว่าหน้าที่แสดงเกินจริง · ตรวจด้วยตา: เห็นตาและสีหน้าชัดตอนเล็กไหม และอารมณ์ตรงกับเนื้อหาคลิปไหม (ถ้าไม่มีคนในคลิป ข้ามข้อนี้)
6. **ภาพสัญญาแค่สิ่งที่วิดีโอให้** — thumbnail ที่ล่อเกินจริงทำให้คนออกกลางคัน ลดเวลาดูและความเชื่อถือของช่อง และผิดนโยบายได้ · ตรวจด้วยตา: ชี้ฉากหรือผลลัพธ์ในภาพได้จริงในคลิปไหม
7. **หน้าตาเป็นตระกูลเดียวกันในซีรีส์ แต่ผ่านการทดสอบก่อน** — สี ตัวอักษร และโครงเดิมช่วยให้คนจำช่องได้ในฟีด แต่ความเหมือนต้องไม่แลกกับอัตราคลิก · ตรวจด้วยตา: วางภาพสามสี่ใบเรียงกัน ดูออกว่าเป็นช่องเดียวกัน และยังแยกออกว่าเป็นคนละตอน
8. **ตัดสินจากผลที่คนดูจริง ไม่ใช่แค่คนคลิก** — คลิกสูงแต่คนทิ้งเร็วแปลว่าภาพสัญญาเกิน เกณฑ์ของ YouTube คือส่วนแบ่งเวลาดู · ตรวจด้วยตา: เทียบผลหลังคลิก (เวลาดู คนออกกลางคัน) ไม่ใช่ดูตัวเลขคลิกอย่างเดียว

## พลาดบ่อย
- ใส่ข้อความยาวหรือหลายก้อน → ตอนเล็กอ่านไม่ออก ทั้งภาพกลายเป็นก้อนเทา
- ภาพรกหลายองค์ประกอบ แย่งกันเด่น → ตาไม่รู้ว่าต้องมองตรงไหน จึงเลื่อนผ่าน
- ทำหน้าตกใจเกินจริงหรือฉากที่ไม่มีในคลิป → คนคลิกแล้วผิดหวัง ออกเร็ว ช่องเสียความเชื่อถือ
- ตัวเด่นกับพื้นสีใกล้กัน หรือใช้แดง ขาว ดำเป็นหลัก → กลืนกับหน้าเว็บและกลืนกันเอง
- วางข้อความหรือหน้าไว้ริมขอบหรือมุมล่างขวา → ถูกตัดหรือถูกป้ายความยาววิดีโอทับ
- เปลี่ยนสไตล์ทุกคลิป หรือใช้แม่แบบเดียวซ้ำโดยไม่ทดสอบ → ช่องจำยาก หรือซ้ำจนคนเลื่อนผ่าน

## ใช้คู่กับ
skills: `design-by-type` · `image-generation` · playbook: `image-series` · general method: superuser `design-gate/parts/design-method/guide.md`

หมายเหตุ: ไม่พบแหล่งที่เชื่อถือได้ที่พูดเฉพาะผู้ชมไทย จึงไม่ใส่ข้อเฉพาะไทย

## Sources (checked 2026-11-27)
- Thumbnail & title tips — YouTube Help — https://support.google.com/youtube/answer/12340300 — ข้อ 1, 3, 4, 7, 8
- Thumbnails: Your video's billboard on YouTube — YouTube Official Blog — https://blog.youtube/news-and-events/thumbnails-your-videos-billboard-on/ — ข้อ 2, 3, 5, 6
- Thumbnails policy — YouTube Help — https://support.google.com/youtube/answer/9229980 — ข้อ 6
- YouTube Thumbnail Design Tips: Best Practices for 2026 — vidIQ (ข้อมูล 500 thumbnail) — https://vidiq.com/blog/post/youtube-thumbnail-design-tips/ — ข้อ 1, 2, 3, 4, 5, 7, 8
- YouTube Thumbnail Tester: How to A/B Test Thumbnails — vidIQ — https://vidiq.com/blog/post/youtube-launches-new-thumbnail-testing-tool — ข้อ 8
- YouTube Thumbnail Ideas: Find the Right Style — vidIQ — https://vidiq.com/blog/post/choose-thumbnail-style-youtube/ — ข้อ 7
- Thumbnail guide — Toptal Creator — https://www.toptal.com/creator/post/thumbnail-for-youtube-guide — ข้อ 1, 2, 3, 4, 5, 6
- YouTube Thumbnail guide — Backlinko (Semrush) — https://backlinko.com/hub/youtube/thumbnail — ข้อ 2, 3, 4, 5, 6, 7
- Scroll-stopping YouTube Thumbnails — Buffer — https://buffer.com/resources/youtube-thumbnails/ — ข้อ 3, 4, 5, 7
- 5 tips for a click-worthy thumbnail — Descript — https://www.descript.com/blog/article/5-tips-for-creating-a-click-worthy-youtube-thumbnail — ข้อ 4, 6, 8
- Mobile list thumbnails — Nielsen Norman Group — https://www.nngroup.com/articles/mobile-list-thumbnail/ — ข้อ 1, 2


## reference: video.md

# หลักคิด · Short-form video
> Win the first two seconds, make sense with or without sound, and leave the viewer one clear thing to do or feel.

## งานดีคืออะไร
1. **Open with the hook, not the intro** — viewers swipe fast, and most of an ad's effect lands in the first seconds, so the core message must start in the first 2–3 seconds · ตรวจด้วยตา: watch only the first 3 seconds with no context; can you say what this is about and why to keep watching?
2. **Sound carries the message, text backs it up** — most viewers on TikTok and Reels watch with sound, and ads without it get skipped more, but some viewers are muted and captions add view time · ตรวจด้วยตา: watch once with sound off; the point must still land through picture and on-screen text, and once with sound on, voice or music must add something.
3. **Fill the vertical frame and keep key items clear of the app buttons** — Reels, TikTok and Shorts are full-screen 9:16, and the platform interface covers the edges and the lower part · ตรวจด้วยตา: put a safe-zone overlay on the preview; faces, captions and the call to action (CTA) must sit inside it.
4. **Look native and human, not like a TV ad** — platforms report that casual, creator-style, real-people content blends into the feed and holds watch time better than polished commercials · ตรวจด้วยตา: scroll past it between normal posts; if it looks like an ad at a glance, it is too slick.
5. **One simple message, short and lively** — tight framing, quick scene changes and a single idea keep attention, and longer ads shrink the audience that stays · ตรวจด้วยตา: write the message in one sentence; cut every shot that does not serve it, and flag any shot that holds still with nothing new.
6. **End on a clear next step or a strong feeling** — viewers who know what to do or feel next act more, and a clear CTA plus an emotional ending lifts results · ตรวจด้วยตา: look at the last 3 seconds; is there one CTA or one emotional peak, readable and not hidden by the interface?

## พลาดบ่อย
- Logo, slow intro or "hello, today I will..." first → the viewer swipes before the hook arrives.
- Message only in the voice-over → muted viewers get nothing.
- Text or CTA in the bottom strip or the right edge → hidden by caption, buttons and username.
- Horizontal footage dropped into a vertical frame → small picture, blurred bars, looks like a repost.
- Polished TV spot reused as is → feels like an interruption, gets skipped.
- Three ideas in one clip, no ending action → viewer remembers nothing and does nothing.

## ใช้คู่กับ
skills: `video-script` · `video-editing` · `video-editing` part `narration-th` · playbook: `video` · general method: superuser `design-gate/parts/design-method/guide.md`

## Sources (checked 2026-11-27)
- Creative best practices for performance ads, TikTok for Business — https://ads.tiktok.com/help/article/creative-best-practices?lang=en — 1, 2, 3, 4, 5, 6
- Creative best practices for top performing ads, TikTok for Business — https://ads.tiktok.com/business/en-US/blog/creative-best-practices-top-performing-ads — 1, 2, 3, 5
- 5 creative tips, TikTok Creative Center (Thai page) — https://ads.tiktok.com/business/creativecenter/quicktok/online/5_creative_tips/pc/th — 2, 4
- Reels ads (creative guidance), Meta for Developers — https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads — 2, 3
- Unlock the power of Reels ads, Meta for Developers — https://developers.facebook.com/blog/post/2024/11/07/unlock-the-power-of-reel-ads/ — 2, 3, 6
- Meta Reels tips for marketers, Social Media Today — https://www.socialmediatoday.com/news/meta-shares-reels-tips-for-marketers/806808/ — 1, 2
- Decoding Digital Video Environments, Meta and Realeyes via IAB — https://www.iab.com/wp-content/uploads/2023/08/Meta-Realeyes-Decoding-Digital-Video-Environments.pdf — 1
- Facebook captions study (12% more view time), 3Play Media — https://www.3playmedia.com/blog/captions-increase-viewership-for-facebook-video-ads/ — 2
- Your guide to YouTube Shorts ads, Google Ads Help — https://support.google.com/google-ads/answer/16041697?hl=en — 2, 3, 4, 5, 6
- Short-form video advertising tips, Think with Google — https://business.google.com/th/think/search-and-video/short-form-video-advertising-tips/ — 1, 4, 6
- About the ABCDs of effective video ads, Google Ads Help — https://support.google.com/google-ads/answer/14783551 — 1, 5, 6
- TikTok key insights for ad effectiveness, TechEdt — https://www.techedt.com/tiktok-reveals-key-insights-for-maximising-ad-effectiveness — 1, 4, 5
- Nielsen TikTok case study (Indonesia and Thailand), Nielsen — https://www.nielsen.com/th/insights/2024/tiktok-case-study — 4
- Front-loaded branding and emotional endings (Billion Dollar Boy), eMarketer — https://www.emarketer.com/content/front-loaded-branding-drives-viewers-scroll-away-on-social-feeds — 1, 6
