# NDA (non-disclosure agreement)

Use when: a client sends an NDA to sign · we need one before showing a prototype or source code · a freelancer will see client data.

## 1 · Law behind it

| Rule | Law | Status |
|---|---|---|
| Information that has commercial value because it is secret, and whose owner takes reasonable steps to keep it secret, is protected as a trade secret | Trade Secrets Act B.E. 2545 (พ.ร.บ.ความลับทางการค้า) | ใช้แล้ว · [Department of Intellectual Property](https://www.ipthailand.go.th/) · definition section number `(รอยืนยัน)` · ตรวจ 2026-12-09 |
| An NDA is an ordinary contract; an unfair term (too broad, forever, a huge penalty) can be reduced by a court | Unfair Contract Terms Act B.E. 2540 · Civil and Commercial Code on penalties `(รอยืนยัน · section numbers · ลองเปิดทั้งจาก cloud และ built-in browser https://www.krisdika.go.th/ 2026-12-09 ไม่ได้: ใบรับรองไม่ผ่าน; https://www.ocs.go.th/ ลองจาก cloud เท่านั้น)` | ใช้แล้ว · [Office of the Council of State](https://www.krisdika.go.th/) · ตรวจ 2026-12-09 |

The NDA is one of the "reasonable steps" the Trade Secrets Act looks for, so sign one before sharing anything we would not post publicly.

## 2 · Review checklist for an NDA we receive

| Check | Want |
|---|---|
| One-way or mutual | Mutual if we also show our code or methods |
| Definition of confidential information | Marked or clearly confidential, not "everything we ever say" |
| Exclusions | Already public · already known to us · independently developed · received from a third party lawfully · required by law or court |
| Purpose | Limited to evaluating or doing this project |
| Term | A fixed number of years after disclosure `(ตัวอย่าง: 2–5 ปี · business choice)` |
| Residuals and our general know-how | We stay free to use general skills and our pre-existing code ([`code-ownership.md`](code-ownership.md)) |
| Non-solicit or non-compete hidden inside | Flag to the owner; it is not part of confidentiality (`รออนุมัติ`) |
| Penalty amount | Flag if fixed and large |
| Return or destroy | On request, with backups handled by normal expiry |
| Law and court | Thai law if the client is Thai |

## 3 · Practice inside the team
- Keep client material in the client's own folder or repo; never paste it into a public tool or a shared prompt library.
- Sending client code or data to an AI API counts as disclosure to a third party; check the NDA and the DPA ([`pdpa-and-dpa.md`](pdpa-and-dpa.md)) first.
