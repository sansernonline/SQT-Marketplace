# ผล eval ของ software-development

## 2026-12-01 · ระยะ 4 รายงานตรวจ plugin (แยก SKILL.md ที่ยาว) · ก่อน = main `6cc1de7` · หลัง = branch `claude/audit-phase4` · sonnet · แขนเดียว (`--ablation none`)

รันด้วย `plugin-eval.mjs software-development --ablation none --runs 2` ทั้ง 2 ฝั่ง · ก่อน $1.74 · หลัง $1.75 · ฝั่งหลังรัน cicd behaviour เพิ่มอีก 4 รอบ $0.29

| เคส | ก่อน (คะแนน · ผ่าน) | หลัง | ข้อที่ตก (หลัง) |
|---|---|---|---|
| `cicd-and-release-jenkins-pipeline-behaviour` | 0.90 · 1/2 | 0.80 · 0/2 และ 0.80 · 0/4 | `production-input-with-submitter` · กฎ submitter อยู่ใน `references/jenkins-pipeline.md` ทั้งก่อนและหลัง ไม่ได้ถูกย้าย |
| `cicd-and-release-jenkins-pipeline-regression` | 0.25 · 0/2 | 0.25 · 0/2 | `approver-restricted` `not-build-number-tag` `same-image-and-safe-build` ตกทั้ง 2 ฝั่ง |
| `pdpa-compliance-behaviour` | 1.00 · 2/2 | 0.88 · 1/2 | `retention-per-type` 1 รอบ |
| `pdpa-compliance-regression` | 1.00 | 1.00 | – |
| `project-bootstrap-readme-behaviour` | 0.60 · 0/2 | 0.60 · 0/2 | `checked-official-docs` ต้องใช้ WebSearch ที่เคสไม่ได้ให้ · `fits-cli` |
| `security-audit-regression` | 1.00 | 1.00 | – |
| `ui-craft-behaviour` | 0.50 · 0/2 | 0.50 · 0/2 | `spacing-scale` `type-scale-limit` ตกทั้ง 2 ฝั่ง |
| `ui-craft-guard` | 1.00 | 1.00 | – |

อ่านผล: 2 รอบต่อเคสแกว่งได้มาก ไม่มีเคสไหนตกเพราะเนื้อที่ย้ายออก (ตรวจที่มาของข้อที่ตกแล้ว) · หลังผู้ตรวจรอบ 1 ได้ดึงกฎหลักของ ui-craft ข้อ 1–8 กลับเข้า SKILL.md ข้อละบรรทัด ซึ่งยังไม่ได้วัดซ้ำ

## 2026-11-18 · backblaze-b2-r2 (เดิม cloudflare-r2 รวมเข้า backblaze-b2) · behaviour 3 รอบ · trigger 5 รอบ

รันด้วย `plugin-eval.mjs` · 2 แขน (มี · ไม่มี plugin) · รวม $3.62

| เคส | มี skill | ไม่มี skill | Δ | ผล |
|---|---|---|---|---|
| `backblaze-b2-r2-behaviour` | 1.00 | 1.00 | +0.00 | ผ่าน |
| `backblaze-b2-r2-trigger` | 1.00 | 1.00 | +0.00 | ผ่าน |
| `backblaze-b2-r2-trigger-negative` | 1.00 | 1.00 | +0.00 | ผ่าน |

ไม่มี skill ก็ได้ 1.00 ทุกเคส แปลว่าเคสชุดนี้ยังวัดไม่ได้ว่า skill ช่วยอะไร

## 2026-11-12 · security-audit และ design-direction-lookup · เคสละ 3 รอบ (trigger 5 รอบ)

รันด้วย `scripts/evals/plugin-eval.mjs` บนสำเนาที่ลบ `dependencies` · รอบแรกตัวให้คะแนนหลายตัว error เพราะเขียน `(?i)` ในตัว regex (JavaScript ไม่รับ) จึงแก้แล้วรันซ้ำ

| เคส | รอบแรก มี · ไม่มี skill | หลังแก้ มี · ไม่มี skill | อ่านผล |
|---|---|---|---|
| `design-direction-lookup-behaviour` | 0.67 · 0.67 | 1.00 · 0.89 | รอบแรก grader `contrast-checked` error |
| `design-direction-lookup-regression` | 0.50 · 0.50 | 0.67 · 0.83 | รอบแรก grader error · รอบ 2 หมดเวลา 400 วินาที ขยายเป็น 700 · รอบ 3 ตก `font-licence-stated` 1 รอบ |
| `design-direction-lookup-trigger` | 0.00 · 0.00 | 1.00 · 1.00 | เดิม `count:6` นับเท่ากันพอดี คำตอบมีสี 36 ค่าจึงตก · เปลี่ยนเป็นอย่างน้อย 6 |
| `security-audit-regression` | 0.50 · 0.50 | 1.00 · 1.00 | รอบแรก grader error |
| `security-audit-trigger` | 0.80 · 0.00 | 1.00 · 0.00 | skill ช่วยชัด |
| `security-audit-behaviour` | 0.00 · 0.00 | 0.00 · 0.00 | ไม่ได้ให้ Write · หาโฟลเดอร์ `resources/shop-api` ไม่เจอเพราะ `add_dirs` ไม่คัดลอกเข้าโฟลเดอร์ที่รัน · เพิ่ม `fixture.sh` แล้ว **ยังไม่ได้รันยืนยัน** (รอบที่ 4 ถูกหยุดเพราะหน่วยความจำเครื่องไม่พอ) |

ค่าใช้จ่ายรวมของ plugin นี้ในวันนั้นราว $22 (รอยืนยัน) · เคส `-existing` 10 เคสที่วาง `add_dirs` ไว้ใต้ `execution:` ถูกย้ายไปใต้ `context:` และได้ `fixture.sh` · ยังไม่ได้รันยืนยัน
