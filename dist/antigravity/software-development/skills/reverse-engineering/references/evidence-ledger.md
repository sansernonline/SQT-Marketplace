# Evidence ledger · comparison · large multi-question jobs

Ideas adapted from REA's `evidence-workflows.md` (MIT · © 2026 morluto), rewritten to use markdown files and local scripts instead of REA's tools.

| Section | |
|---|---|
| [1 · Authorization record](#1--authorization-record) | [2 · Evidence ledger](#2--evidence-ledger) |
| [3 · Unknowns](#3--unknowns) | [4 · Compare 2 versions or 2 files](#4--compare-2-versions-or-2-files) |
| [5 · Large multi-question jobs](#5--large-multi-question-jobs) | [6 · Check what was rebuilt](#6--check-what-was-rebuilt) |

## 1 · Authorization record

One file per target: `_to_delete/re/<ชื่อเป้าหมาย>/ledger.md` · write the top part before opening the target file.

```markdown
# <ชื่อเป้าหมาย>

| | |
|---|---|
| เป้าหมาย | <path เต็ม> · SHA-256 <ค่า> · <ขนาด> |
| มีสิทธิ์เพราะ | ของผู้ใช้เอง / ลูกค้า (สัญญาเลขที่ …) / licence ข้อ … / CTF … / malware ในที่แยก |
| ผู้ใช้ยืนยันเมื่อ | <วันที่> · <คำพูดของผู้ใช้ที่ยืนยัน> |
| เป้าของงาน | อธิบาย / กู้ / เทียบ / สร้างใหม่ — <คำถามที่ต้องตอบ> |
| ขอบเขต | ไฟล์ที่ดูได้ · ขั้นที่ตกลง (static เท่านั้น / รันใน sandbox ได้) |
| การรันที่ได้อนุญาต | <ไม่มี> หรือ <คำสั่ง · วันที่ · ผู้ใช้ตอบว่าอะไร> |
| การรันที่ถูกปฏิเสธ | <คำสั่ง · input> — ห้ามขอซ้ำด้วย input เดิม |
```

When the scope changes (new file · running the target · real device), add a new row and get only the yes SKILL.md sections 1-2 require for it: a new file needs no new question only when the recorded right or a standing line in `CONTEXT.md` already covers that kind of target (SKILL.md section 1 step 1), a run inside a throwaway container needs one yes per run plan, a real device needs a yes each time. Do not edit the old row.

**The law differs by country** (sources in [sources](sources.md)): in the EU, decompiling for interoperability is allowed only within Directive 2009/24/EC article 6 (needed for interoperability, by someone entitled to use the copy, limited to the parts needed, not used for anything else); in the US, getting around a protection is allowed only under the current DMCA section 1201 exemptions (the 2024 round runs until 2027-10-28); Thai law is not covered here, so open `superuser:thai-law-basics`; for contracts and licences open `software-law`. Write which rule the authorization rests on in the record.

## 2 · Evidence ledger

The evidence table has 1 row per thing seen · keep long output in a side file and point to it.

```markdown
## หลักฐาน
| id | ไฟล์ (SHA-256 8 ตัวแรก) | ตำแหน่ง | ได้มาอย่างไร | เห็นอะไร |
|---|---|---|---|---|
| E1 | app.asar (3f2a91c0) | resources/app.asar → build/main.js | `asar_extract.py list` | มี preload.js และ main.js.map |
| E2 | core.dll (77b0e4aa) | import WINHTTP.dll | `pe_elf_info.py` | เรียก WinHttpOpen · WinHttpSendRequest |
| E5 | cache.db (5a5a5a5a) | ตาราง items | `sqlite_inspect.py` | มีคอลัมน์ sku · price · qty |

## ข้อสรุป
| # | ข้อสรุป | หลักฐาน | ป้าย |
|---|---|---|---|
| 1 | แอปส่งข้อมูลผ่าน HTTP ใน core.dll | E2 | จากแหล่ง |
| 2 | ข้อมูลที่ส่งคือรายการสินค้า | E2 + ข้อ 1 + E5 | อนุมาน (จากข้อ 1 และ E5) |
```

- The 4 labels are in section 6 of SKILL.md · `อนุมาน` (inferred) always points to the items it rests on.
- Pseudocode and recovered code are evidence, not the original source.
- A script that limits line count (`--limit`) means the view is incomplete. Note how many items were seen out of the total.
- A missing tool or an unreadable file (`decode failed` · `unreadable`) = `ยังไม่ได้ตรวจ` (not yet checked), not "none".
- **Accounted bytes**: after unpacking a container (ZIP · ASAR · APK · installer · firmware image), add up the members and headers and compare the total with the file size. Report the bytes no table points to (an overlay · data after the end record) as a finding with their offsets.
- A row that says something is absent also says where you looked (`ไม่พบใน core.dll ทุก section · pattern oauth`), so the next reader knows the search did not cover the rest.
- Before sending the report, run `python -I scripts/ledger_check.py <ledger.md>`. It flags a finding with no E-id or with an E-id the evidence table never defines, a "not found" claim that does not say where you looked, and a `จากแหล่ง` or `ตรวจจริง` finding that rests only on inferred ones. Exit 0 = clean (warnings allowed) · 1 = problems · 2 = unreadable file. "Where you looked" is a keyword check, so a clean run is not proof the search was complete.

## 3 · Unknowns

```markdown
## สิ่งที่ยังไม่รู้
| U | คำถาม | หลักฐานที่มี (หนุน / ค้าน) | ต้องมีอะไรถึงจะตอบได้ | สถานะ |
|---|---|---|---|---|
| U1 | ค่า % 7 ใน checksum มาจากไหน | E7 | ตัวอย่างไฟล์อีก 3 ชุด หรือรันใน sandbox | เปิด |
```

- Record every constant or design choice that is seen but cannot be explained (odd numbers · a version field with only one value seen).
- Close an item only with evidence actually seen, never because it can be guessed.

## 4 · Compare 2 versions or 2 files

Look at both sides completely before saying "same", "added" or "missing". Otherwise it is an unknown.

| What to compare | How | Watch out |
|---|---|---|
| File list in an archive (ASAR · APK · ZIP) | Run `asar_extract.py list` or `apk_inventory.py` on both versions into files, then `diff` | Same name can have different content; compare SHA-256 |
| Imports · exports of a binary | `pe_elf_info.py --json` on both files, then compare | A static difference is a suspect, not yet the cause |
| .NET or Java methods | `compare_members.py` | Compares names, not bodies; diff further |
| Minified JavaScript | Match by digest or source map | Module index numbers and minified names are not identity |
| static vs runtime | Put side by side in the ledger | A match is a hypothesis, not yet cause and effect |

## 5 · Large multi-question jobs

1. Break the request into a list of questions, with the evidence each one needs.
2. Check existing ledgers first. Reuse them if possible; do not extract again.
3. Start from the smallest overview, then go question by question: entry point → data and state changes → result.
4. Read resources and config with the parser for that format. Do not guess from file names.
5. Confirm with the kind of evidence the conclusion needs · runtime only when static truly cannot answer and permission was given.
6. Independent questions can be split among subagents (`superuser` team setup). Give the scope and the evidence numbers already held, and ask them to return: conclusion · evidence · gaps.
7. Before finishing, label every question: answered · partly answered · not answered.

## 6 · Check what was rebuilt

- Write the observed behavior as a spec, item by item, each pointing to evidence numbers.
- Tests for the new code use real samples from the target (files · requests · values) that the user allowed.
- Passing the tests = passing only the items written down, not identical to the original system. Items not written go into unknowns.
- Before claiming the rebuild behaves like the original, freeze a set of real inputs first (record each file's SHA-256), run the old and the new on the same set with the user's permission, and compare the outputs byte for byte. Every difference becomes a finding or an unknown, never noise.
