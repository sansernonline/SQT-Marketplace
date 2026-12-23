# Label pairs: Thai and English

The skills write answer labels in their Thai form. Reply in the language of the user's latest message (any Thai word they typed means Thai), and in an English reply use the English column, so no Thai word appears in English text. Hooks accept both forms of the two skip lines.

| Thai form | English reply |
|---|---|
| **ผล** · **ที่ทำ** · **ต่อไป** · **ถัดไป** | **Result** · **Done** · **Next** · **Next** |
| **ภาพรวม** · **ข้อเสนอ** · **ยังไม่รู้** | **Overview** · **Proposals** · **Not known yet** |
| **รออนุมัติ** · **ค้างอยู่** (as headings) · **รอผู้ใช้** | **Awaiting approval** · **Pending** · **Waiting on you** |
| `เป้า:` · `เสร็จเมื่อ:` · `เสี่ยง:` | `Goal:` · `Done when:` · `Risk:` |
| `คาด … → จริง …` | `Expected … → Actual …` |
| **ต้องให้คุณทำ** | **What you need to do** |
| **คำสั่งแนะนำ** · `ไม่มีอะไรต้องสั่งต่อ` | **Recommended commands** · `Nothing left to order` |
| **ทำต่อได้** (old name of คำสั่งแนะนำ) · `แนะนำ` · `พิมพ์เลข หรือหลายเลขตามลำดับ` | **Next options** · `recommended` · `Reply with a number, or several in order` |
| **ตัดสินใจเอง** | **Decided on my own** |
| **ควรปรับทีม** | **Team changes to consider** |
| `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ได้ตรวจ` | `verified` · `from source` · `inferred` · `not yet checked` |
| `เสร็จ` · `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่` | `done` · `in progress` · `blocked` · `awaiting approval` · `pending` |
| `ผ่าน` · `ไม่ผ่าน` | `pass` · `fail` |
| `วิกฤต` · `สูง` · `กลาง` · `ต่ำ` | `critical` · `high` · `medium` · `low` |
| `(รอยืนยัน · ผู้ใช้: …)` · `agent:` · `ภายนอก:` | `(to confirm · user: …)` · `agent:` · `outside:` |
| `รับ` · `ไม่รับ` · `ไว้ทีหลัง` · `ทำเลย` | `accept` · `decline` · `later` · `do now` |
| `ข้ามรีวิว: <เหตุผล>` | `Review skipped: <reason>` |
| `ข้ามรับงานต่อ: <เหตุผล>` | `Pickup skipped: <reason>` |
| `ทำเองไม่ได้: <เหตุผล>` (คำเดิม `ข้ามลองก่อน:` เลิกใช้แล้ว hook บล็อกให้เขียนใหม่) | `Handback skipped: <reason>` |
| `คำขอ: R12 เสร็จ · R13 ทำอยู่` | `Requests: R12 done · R13 doing` |
| `เสร็จ` · `ทำอยู่` · `ติด` · `รออนุมัติ` · `ค้างอยู่` (status words) | `done` · `doing` · `blocked` · `awaiting approval` · `pending` |

A rule, hook notice or skill names the Thai form only to identify the label. When the user wrote in English, never copy the Thai form into the reply: write the English column, headings included (`What you need to do`, `Recommended commands`, `Decided on my own`). The Stop hook (`language_check`) blocks an English request answered with Thai words outside code spans and quotes.

A Thai label not in this table: translate it by meaning, the way the rows above do.

Files the team keeps (`CONTEXT.md`, the improvements queue, `learn/`) keep the Thai form whatever language the chat is in, because hooks and scripts read those words.
