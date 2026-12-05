# Owner feedback → design change · design-references

Open this the moment the owner reacts to a piece in their own words ("จืด", "ไม่สื่อ", "ยังไม่ใช่"). Short words carry a precise wish the owner has not spelled out; turning them into a concrete change is the designer's job, not the owner's. On 2026-12-05 "ให้ดูสื่อกว่านี้" about the Quanton sub-project logos took 3 rounds because each round guessed one meaning and changed many things at once.

Sources (viewed 2026-12-05): the designer's job is to draw clear feedback out of the client (Rasmussen, quoting Holub) · designers who hear vague notes tend to over-revise and change parts the client liked (ManyPixels design-feedback framework) · ask what the client liked or disliked in the original to find the issue underneath (Dribbble, decoding client feedback).

## Steps

1. **Quote the words exactly**, with the date, in the version note (step 5) and in the project's design profile (`ต้องการ` or `ไม่เอา`, `content-to-theme.md` section 2b).
2. **Freeze what works.** List what the owner praised or did not mention on this piece and on approved pieces (`ชิ้นที่อนุมัติ`). These stay as they are in the next round; changing them is the most common way a fix round goes backwards. "As they are" means the same value: a praised colour keeps its exact hex (no shade tweak, no "refine", no shift to stand apart from competitors), a praised font keeps its family and weight. In the depth version the base fill stays that hex; light and shadow come from a white or black overlay on top, never from new tints of the praised colour. This wins over the tinted-shadow and hue-shift guidance in `depth-and-light.md`, `ref-to-design.md` and design-by-type `slides.md`, which is for colours we pick. Write the frozen values in the version note. On 2026-12-05 the skill eval saw 2 of 3 runs answer "สีส้มโอเค" with "keep orange, adjust the shade"; that undoes the one thing the owner liked.
3. **Read the words through the table below.** Pick the 1–2 likely meanings. Evidence first: the choice log (`บันทึกการเลือก`) and earlier versions show what the owner liked before, so a meaning that matches a past pick wins.
4. **Show options, not a question.** Make 2–3 variants, each changing only the levers of one meaning, at the same size and next to the old version. The owner picks by eye (the Ask gate refuses questions; this is the same move in pictures).
5. **Write a version note** under each round: `v<n> → v<n+1> · คำของเจ้าของ "<…>" · แปลว่า <meaning> · เปลี่ยน <levers> · คงไว้ <frozen list>`. Keep it in the work folder beside the files, so the next round (or another agent) does not undo a fix.
6. **Two rounds on the same words with no hit** → the meaning is wrong, not the execution. Go back to the references: search 4–8 live pieces that show the opposite of what the owner rejected, put them on a board, and let the owner's pick decide the meaning (`references/owner-pick.md`).

## Common words and what to change

| Owner's words | Likely meanings (pick 1–2) | Levers to change |
|---|---|---|
| จืด · แบน · ธรรมดา | no depth · no focal point · safe colour | `depth-and-light.md` · one hero element larger · raise contrast between main and accent · add 1 flourish with meaning |
| ไม่สื่อ · ดูไม่ออกว่าทำอะไร | abstract shape · the idea needs explaining | show the job's own object (graphic-design `meaning-first.md` section 0) in **every** variant: the service, not only the product (a repair shop shows a wrench or a tyre lever, not only a bicycle) · run the guess-the-job test |
| ไม่ใช่เรา · ไม่ใช่แบรนด์ | mood or theme off the profile · copied a reference's colours | re-read the profile's อารมณ์ and ธีม · shift hue to the brief's tone · borrow structure, not look |
| ดูถูก · ไม่พรีเมียม | too many colours · tight spacing · cheap effects | fewer colours · more white space · one weight of line · drop glow and heavy gradients · finer type |
| แน่น · รก | too many elements · no hierarchy | cut to 1 message · group by distance · one size step per level |
| โล่ง · ว่างไป | weak hero · small type | enlarge the hero · crop tighter · bigger headline, not more items |
| ดูเป็น AI · ดูแข็ง | stock glyphs · even spacing · glossy defaults | `no-ai-look` section 2 and `stiffness.md` · build from real letterforms or real photos |
| เด็กไป · การ์ตูนไป | round shapes · bright saturated colours · playful type | straighter geometry · deeper tones · a calmer type family |
| เชย · แก่ไป | dated type · bevel or drop shadow · busy borders | a current type family · flat planes with one soft light · remove frames |
| อ่านยาก · ตัวเล็ก | size · contrast · Thai tone marks clipped | bigger type at real viewing distance · contrast 4.5:1 · line height for Thai marks |
| ไม่สวย (no detail) | unknown | show 3 variants that differ in one lever each (colour · composition · type) and let the pick tell the meaning |

Words not in the table: write your reading as one line, mark it `(เดา)`, and still answer with variants.
