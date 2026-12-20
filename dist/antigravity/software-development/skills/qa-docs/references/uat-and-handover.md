# UAT and handover — get the customer's sign-off, then hand the system over

Use when: "customer acceptance test" · "UAT" · "acceptance criteria sign-off" · "handover document" · "train the users" · "go-live checklist" · a contract says the customer must accept the work before final payment

## 1 · What UAT is, and who runs it

User acceptance testing (UAT) is acceptance testing carried out by future users in a (simulated) operational environment, focusing on user requirements and needs (ISTQB glossary). The customer's people run it, not our testers. Our job is to prepare the script, the data and the environment, and to record the result.

Run UAT after our own system tests pass (`test-evidence.md`) and `security-gate` is clear. UAT is not where we find basic bugs.

## 2 · Build the UAT script from the acceptance criteria

1. Take each acceptance criterion from the spec or the signed contract. One criterion gives one or more rows. Do not invent new criteria here.
2. Write each row in the customer's own words and in the order a user works through a day, not in the order of our modules.
3. Use the columns below. The test-case template (`test-case-template.md`) is for our own cases; this sheet is shorter and readable by non-technical staff.

| Column | Meaning |
|---|---|
| รหัส (ID) | `UAT-01`, linked to the criterion number in the spec |
| ขั้นตอน (steps) | What the user does, as numbered short sentences |
| ผลที่คาดหวัง (expected) | What the user should see |
| ผู้ทดสอบ · วันที่ | Customer staff name and date |
| ผล | `ผ่าน` · `ไม่ผ่าน` · `ไม่ได้ทดสอบ` |
| หมายเหตุ · หลักฐาน | Screenshot file or comment |

4. Prepare test data that looks real but holds no real personal data, unless the contract and `pdpa-compliance` allow it.
5. Name the UAT environment and freeze it during the test (no deploys without telling the customer).

## 3 · Acceptance rules — agree these before the test starts

Write them in the sign-off sheet so nobody argues later. Suggested default (adjust to the contract):

| Item | Default wording |
|---|---|
| Pass | Every row marked `ผ่าน`, or the `ไม่ผ่าน` rows are only low-impact and listed with a fix date |
| Blocking defect | Anything that stops a main task, loses data or gives a wrong number: fix and retest before sign-off |
| Non-blocking defect | Cosmetic or a workaround exists: goes on a punch list with an owner and a date |
| Retest | Only failed rows plus anything the fix touched (`code-craft/references/blast-radius.md`) |
| Silence | State in the contract how many working days without a reply count as accepted (รอยืนยัน · ผู้ใช้/ทนาย: the number of days agreed with the customer, never assume) |
| Changes | A new wish during UAT is a change request, not a defect (`product-planning/references/estimate-and-quote.md`) |

Other forms of acceptance exist (operational acceptance of backup and failover, contract or regulatory acceptance, alpha and beta testing). Ask which the contract names; do not add forms it does not ask for.

## 4 · Sign-off sheet (one page, template text stays Thai)

```markdown
# ใบรับมอบงาน — <ชื่อระบบ> เวอร์ชัน <x.y.z>
- ลูกค้า: <ชื่อ> · ผู้รับมอบ: <ชื่อ ตำแหน่ง> · วันที่ทดสอบ: <วัน> ถึง <วัน>
- ผลสรุป: ผ่าน <n> จาก <m> แถว · ไม่ผ่าน <k> แถว (ดูรายการค้างแก้)
- รายการค้างแก้ (punch list): ข้อ · ผลกระทบ · ผู้รับผิดชอบ · กำหนดแก้
- สิ่งที่ส่งมอบ: <รายการตามหัวข้อ 5>
- ลงนามรับมอบ: ........ วันที่ ........   ลงนามผู้ส่งมอบ: ........ วันที่ ........
```

Keep the filled script and the signed sheet under `qa/uat/<YYYY-MM-DD>/`. Do not sign for the customer; signing waits for a named person (`รออนุมัติ`).

## 5 · Handover pack — check each item has a file or a link

| Item | Where it comes from |
|---|---|
| Source code or repository access, tagged at the delivered version | `git-and-review` |
| Install or cutover steps, tried once on a clean machine | `cicd-and-release` |
| Environment list, accounts, who holds which secret (names only, never the values) | `security-gate` |
| User guide and admin guide | `project-docs/references/project-doc-set.md` |
| Runbook, backup and restore steps | `incidents-and-monitoring/references/runbook-template.md` · `backup-and-restore.md` |
| Known issues and the punch list | UAT sheet |
| Licence list and third-party notices | `security-gate/references/license-check.md` |
| Support terms: channel, hours, response time, when support starts | The contract (do not invent hours) |

## 6 · Cutover checklist (go-live day)

1. Backup of the old system taken and a restore proven.
2. Rollback decision point and its owner written down before the change starts.
3. Data migration rehearsed at least once with the same steps.
4. Smoke test after cutover: the 3 to 5 most important UAT rows run on production.
5. Customer told when it is live and whom to call.

## 7 · User training outline

Make it by role, short, on the real system with training data.

1. Who attends (role list) and what each role does in the system.
2. Walk through the daily tasks in UAT order: 1 task = 1 demo + the user does it once.
3. What to do when something goes wrong: where to report, what to attach (screenshot, time).
4. Hand out the one-page quick guide and the user guide; record the session if the customer allows.
5. Attendance list and a short check (each person finishes one task unaided).

## Sources

- [ISTQB Glossary — user acceptance testing](https://glossary.istqb.org/en_US/term/user-acceptance-testing-4) · definition read through the mirror [istqb-glossary.page](https://istqb-glossary.page/user-acceptance-testing/), because the official page loads by script · viewed 2026-11-29
- Sign-off wording, the silence period and support hours are our defaults, not from a standard (รอยืนยัน · ผู้ใช้: check against the real contract and a lawyer)
