
# The shape of an answer — pick prose, table, list or figure from the content

> **One rule:** whatever structure the content has, the answer uses that shape. Comparison → table · connections → figure · one thing → sentences.

## Use when
- Deciding how to lay out an answer: prose, table, list or figure.
- The question compares options, asks what connects to what, or you are blocked and must ask for something.

## Steps
1. Pick the shape from the signal in the question (quoted signals are Thai phrasings; English in brackets):

   | Signal | Shape |
   |---|---|
   | "แบบไหนดีกว่า" · "ต่างกันยังไง" · "มีทางเลือกอะไรบ้าง" (which is better · how they differ · what options) | **Comparison table** |
   | "อะไรต่อกับอะไร" · "ข้อมูลไหลยังไง" · "ลำดับเป็นยังไง" (what connects to what · how data flows · the sequence) | **Figure** |
   | "มีอะไรบ้าง" (what are there) when the items are not compared · any answer with 2 or more points | **Numbered list** |
   | "ทำไม" · "แปลว่าอะไร" (why · what does it mean) · one thing with no branches | **Plain sentences** |
   | Several numbers that must be seen together | **Table** |
   | Steps that must be done in order | **Numbered list** |
   | Cannot continue · must wait for something from the user | **Short list: what is blocking → what is needed** |

   Having 2 or more "things being compared" is the strongest signal for a table, because in a paragraph the reader must hold the first one in their head while reading the second.
2. **If you use a table:** the first column is the thing compared, the next columns the aspects · 3–5 columns, at most 8 rows in chat · every cell has content (no data → "ไม่มี"; a table where every cell says "it depends" has no content either) · at most 1 line per cell, longer goes below the table · rows ordered by weight (recommended or most used first, not alphabetical) · column headings are the reader's questions (`เร็วแค่ไหน` · `ต้องดูแลมากไหม`, not `ประสิทธิภาพ` · `ความซับซ้อน`) · always close with a 1-line conclusion.
   - A table starts at the left margin with a blank line before it, never indented under a list item. Claude Code draws a top-level table with joined border lines, but a table inside a list item goes through the plain-text formatter and comes out as loose `|` and `---` text whose right edges drift on Thai rows (read in the Claude Code 2.1.337 renderer, 2026-12-06). To attach a table to one item, end the list, write a 1-line lead-in, then the table. Owner 2026-12-06: "ทำไมทำเป็นตารางแบบนี้ ไม่ทำเป็นตารางที่เส้นเป็นเส้นเดียวกัน".
   - A table of items the reader may act on or point at (pending work · options · findings · files) starts with a `#` column numbered 1, 2, 3, so the reader can answer by number ("ข้อ 2 ปิดได้"). The `#` column does not count toward the 3–5. When the same list comes back in a later answer, keep each item's number. Owner 2026-12-04: "ที่ใส่ตารางแบบนี้ใส่เลขลำดับด้วยก็ดีนะ จะได้บอกถูก".
3. **If the relationship is the answer** (what connects to what, what sits inside what, a sequence with forks or loops, one thing in several states), draw a figure. In chat a small ASCII figure or a short Mermaid is enough (`กล้อง ──DICOM──▶ Orthanc ──▶ API ──▶ รายงาน`). A figure that must be a real file for a document or slides uses that plugin's figure-drawing skill, if there is one.
4. **If the answer is shorter than 3 lines, is yes/no plus 1 sentence of reason, or the reason matters more than the options, use sentences.** A 1–2 row table, or a figure that draws what one sentence can say, is the wrong shape.
5. **If you cannot continue,** list only 2 things: what is blocking, and what you need from the user. 1 line per item, at most 4 items. Do not tell the cause at length, answer side topics or plan ahead. If the user must choose among paths, 1 item per path, easiest first. Example:
   ```
   ติดอยู่ 1 เรื่อง:
      - มองไม่เห็นไฟล์ — โฟลเดอร์ที่เชื่อมไว้ว่าง
      ต้องการ 1 อย่าง:
      - แนบ Mockup.html มา หรือบอก path ใหม่
   ```
6. **Lists.** In a chat answer, number every list of 2 or more points, ordered or not, so the owner can read by item and order by number (owner 2026-12-23: "ให้ตอบเป็นข้อๆ หรือลำดับ จะได้อ่านง่าย และสั่งงานง่าย"). The numbers run on through the whole answer and never restart under a new heading, so one number means one item. Order by weight when there is no natural order. In documents, number only what has an order and use bullets for items of the same level. Put one lead-in line before a list that says what it is (`ที่ยังค้างมี 3 อย่าง:`). In a list of different subjects, bold the first few words of each item and put the detail after them (`1. **รหัส API:** ยังไม่มี ต้องขอจากคุณ`), so a reader scanning the left edge gets the gist; bold nothing else in that list. Keep each block to one idea and at most 7 lines, with a blank line between blocks, because long Thai lines wrap with no clear break.
7. **Do every next step that serves the user's goal before you answer, instead of offering it** (owner 2026-12-05: "หัวข้อทำต่อได้ ทำไมไม่ทำให้เลย หยุดรอทำไม อยากให้ทำให้จบ ให้หมด tasks โดยไม่หยุดถาม"). The step you would recommend, a fix for what you just found, a rerun, a check, the next item of the plan: do it in this turn, choosing between paths per `superuser` `references/autonomy.md`. A "คำสั่งแนะนำ" block (English: "Recommended commands"; called "ทำต่อได้" before 2026-12-23) after **ต้องให้คุณทำ** tells the owner what to order next (owner 2026-12-23: "อยากให้มีคำสั่งแนะนำมาให้เลยว่าต้องทำอะไร"). It keeps only steps you must not take alone, each marked on its line with why: `(นอกงาน)` new work beyond the request · `(เสียเงิน)` spends money past the set budget · `(ย้อนไม่ได้)` cannot be undone · `(รอคุณ)` waits on an owner step above. English markers: `(out of scope)` · `(costs money)` · `(irreversible)` · `(waits on you)`. The marker ends the option's own line, as plain text in round brackets, so it does not read as part of the command (owner 2026-12-28: "อะไรที่ต้องการเน้นควรมีวงเล็บ"); any other short label at the end of a line gets brackets too, such as (ตรวจจริง) or (อนุมาน). The Stop hook blocks options without a marker, and under "คำสั่งแนะนำ" also a marker without brackets. A marker is needed whatever the heading says: "ผมทำต่อได้เอง", "ข้อที่ agent ทำต่อได้เอง" or "work I can do next" is the same block, so do those items instead of listing them (owner 2026-12-14: "มีโผล่มาอีกแล้ว สิ่งที่ agent ทำได้แต่ไม่ยอมทำให้จบ"). `รอคุณ` and `ย้อนไม่ได้` never sit on a choice or on reversible work: approving a change request, picking an option or deciding whether to rename is settled by research and a 3-agent vote, and code or documents on a branch can be undone, so do that part now and log the call under **ตัดสินใจเอง**. The marker stays only on the step that is truly the owner's: an owner-only action (card · key · signature · login) or the irreversible release itself (send to outsiders · delete real data · pay · deploy · merge). The Stop hook blocks a marked line that holds a choice or reversible work and names neither (owner 2026-12-14: "ทำไมให้ research ไม่ได้เหรอ โดยไม่ต้องถาม ที่จริงควร research + vote ให้เลยนะ").
   - 1–3 lines, **every one starting with its number, even when there is only one** (owner 2026-12-24: "คำสั่งแนะนำไม่มีเลขด้านหน้า บางอันก็มีนะ ผมว่าควรมี ใช้งานง่าย"; the Stop hook blocks a bullet or a bare command here), the recommended one first and marked `แนะนำ`. Each line: the command in a code span, exactly as the owner can type it and complete enough to work in a new chat (verb + what + where) → the result in a few words → the marker. It offers, never asks.
   - Only commands worth ordering: a real gap or risk seen in this work, never a filler. With none, write one line instead of the block: `ไม่มีอะไรต้องสั่งต่อ` (English: `Nothing left to order`).
   - Close with one line that says how to reply: a digit, or several in the order to do them.
   - The heading is reserved for this block. When the question itself asks for commands (how to restart Docker), name that list by its content.
   ```
   1. **บั๊กยอดรวม:** แก้แล้วใน `cart.py` test ผ่าน 42 ข้อ
   2. **ยังไม่ได้ตรวจ:** หน้าใบเสร็จ เพราะอยู่นอกงานนี้

   **คำสั่งแนะนำ**
   3. `ตรวจยอดรวมในหน้าใบเสร็จ แล้วแก้ให้ตรงกับตะกร้า` → ยอดตรงกันทุกหน้า (แนะนำ · นอกงาน)
   4. `รัน eval ทั้ง 6 plugin ใหม่` → รู้ว่ามี skill ไหนถอย (เสียเงิน: ราว $40 เกินงบ $15 ที่ตั้งไว้)
   พิมพ์เลข หรือหลายเลขตามลำดับที่อยากให้ทำ เช่น `3,4`
   ```
8. **A reply that is only digits** (`2` · `1,3` · `3 1`) picks the items with those numbers in your answer just before it, in that order; "ข้อ 2" with words after it does too. A number under "คำสั่งแนะนำ" → run that command without asking again. A number on any other item → act on that item: fix or finish what it says is open, or explain it further when nothing is open. With no numbers in that answer, the digits are an ordinary message.
9. **Text the user must type or paste** goes in a code span or a code block, apart from the sentence (พิมพ์ `/reload-plugins`): copying a hard-wrapped terminal line by mouse breaks it (Claude Code interactive mode docs, 2026-12-02). Which other words get a code span, bold, brackets or quotes: the emphasis-marks table in `human-writing` section 2.

Sources for 6–9, all opened 2026-12-02: NN/g [How users read on the web](https://www.nngroup.com/articles/how-users-read-on-the-web/), [Less chat, more answer](https://www.nngroup.com/articles/less-chat-more-answer), [Prompt suggestions](https://www.nngroup.com/articles/prompt-suggestions/) · Google [Suggestion chips](https://developers.google.com/assistant/conversation-design/chips) · Microsoft [Lists](https://learn.microsoft.com/en-us/style-guide/scannable-content/lists), [Suggested actions](https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/suggested-actions) · [GOV.UK A to Z](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/) · Claude Code [interactive mode](https://code.claude.com/docs/en/interactive-mode). The 2–4 count and the digit reply adapt GUI chips to a terminal (อนุมาน); no source tested them in Thai.

## Check before done
- [ ] The shape matches the content's structure (not a table for one thing, not a paragraph for a comparison).
- [ ] Every table has content in every cell and ends with a 1-line conclusion.
- [ ] A blocked answer lists only what is blocking and what is needed.
- [ ] 2 or more points are numbered, the numbers run on across headings, a lead-in line stands before a list that needs one, text to type is in a code span.
- [ ] Every in-scope next step is done; "คำสั่งแนะนำ" holds 1–3 ready-to-type commands marked `(นอกงาน)` · `(เสียเงิน)` · `(ย้อนไม่ได้)` · `(รอคุณ)`, no question, with a line on how to reply, or the one line `ไม่มีอะไรต้องสั่งต่อ`.
