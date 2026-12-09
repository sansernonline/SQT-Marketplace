# Who owns the code — employees, freelancers and client projects (Thailand)

Use when: "who owns this code?" · a client wants all rights · we want to reuse a module for the next client · hiring a freelancer · an employee leaves.

General Thai copyright (what is protected, how long, fair use) is in `superuser:thai-law-basics`. This file applies it to software work.

## 1 · What the Act says

| Rule | Law | Status |
|---|---|---|
| A computer program is protected; the Act defines it as instructions or a set of instructions used with a computer to make it work or produce a result, in any language | Copyright Act B.E. 2537 ม.4 (definition) | ใช้แล้ว · [WIPO Lex, Thai Copyright Act](https://www.wipo.int/wipolex/en/text/129762) · ตรวจ 2026-12-09 |
| Work made **by an employee** in the course of employment belongs to **the employee**, unless agreed otherwise **in writing**; the employer may still communicate it to the public for the purpose of the employment | ม.9 | ใช้แล้ว · same link · ตรวจ 2026-12-09 |
| Work made **on commission** (จ้างทำของ) belongs to **the commissioner** (the client), unless the author and the client agreed otherwise | ม.10 | ใช้แล้ว · same link · ตรวจ 2026-12-09 |

WIPO Lex hosts an English translation; for a contract, quote the Thai text from the Office of the Council of State (สำนักงานคณะกรรมการกฤษฎีกา) `(รอยืนยัน · open the Thai text at krisdika.go.th · ลองเปิดทั้งจาก cloud และ built-in browser https://www.krisdika.go.th/ 2026-12-09 ไม่ได้: ใบรับรองไม่ผ่าน; https://www.ocs.go.th/ ลองจาก cloud เท่านั้น)`.

Note the two defaults run opposite ways: our employees own what they write unless their employment contract says otherwise in writing, while a client who commissions us owns what we write unless our contract says otherwise.

## 2 · What to do

| Situation | Action |
|---|---|
| Our employees | Employment contract assigns copyright in work made for the company to the company, in writing (ม.9). Check every developer's contract once. |
| A freelancer we hire | Their work is commissioned by us, so we own it by default (ม.10), but write the assignment anyway and ask for their third-party list. |
| A client commissions us | By default the client owns the delivered code (ม.10). To keep our reusable parts, the contract must say so (see below). |
| Our own libraries, templates and shared core reused across clients | List them as "pre-existing materials" that stay ours; the client gets a perpetual, non-exclusive licence to use them inside the delivered system. |
| Open-source parts | Stay under their own licences; see [`open-source-in-products.md`](open-source-in-products.md). |
| Code written with AI help | Who owns AI-generated parts in Thailand is not settled; keep human authorship and review records `(รอยืนยัน · no official Thai ruling found 2026-12-09)`. |

Sample IP clause `(ตัวอย่าง)`:
> ลิขสิทธิ์ในงานที่ผู้รับจ้างสร้างขึ้นเฉพาะสำหรับโครงการนี้ตกเป็นของผู้ว่าจ้างเมื่อชำระค่าจ้างครบถ้วน ยกเว้นทรัพย์สินทางปัญญาที่มีอยู่ก่อนตามภาคผนวก ข ซึ่งยังเป็นของผู้รับจ้าง โดยผู้ว่าจ้างได้รับอนุญาตให้ใช้แบบไม่จำกัดเวลาและไม่ผูกขาดภายในระบบที่ส่งมอบ

Tie the transfer to full payment, so ownership does not pass before the last invoice is paid.
