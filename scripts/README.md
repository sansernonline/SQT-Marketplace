# scripts/

สคริปต์ให้คนรันเอง และกฎประจำตัวระดับเครื่อง — ไม่ใช่ส่วนหนึ่งของ plugin · Claude ไม่ได้โหลดไฟล์ในโฟลเดอร์นี้

**โฟลเดอร์ประจำใน `.workspace/`** ที่สคริปต์เขียนเองโดยไม่ต้องสร้างโฟลเดอร์งาน (ข้อยกเว้นตามกฎ temp-file-discipline ข้อ 4): `.workspace/bench/` ผลวัดความเร็วของ `evals/speed/` · `.workspace/diagrams/` ไฟล์กลางทางของ `diagrams/make.py` · `.workspace/labels/` ป้ายของ `evals/judge/sample.mjs` · `.workspace/docker-eval/` ผล eval จาก `evals/docker/run-shell-case.sh`

```
scripts/
├─ build-dist.cmd      ← ตัวที่รันบ่อยสุดก่อน commit: ตรวจ → sync → build ในคลิกเดียว
├─ update-plugins.cmd  ← อัปเดตปลั๊กอินในเครื่องทุกปลายทางในคลิกเดียว
├─ check/              ตรวจว่าของในรีโปถูกต้อง
├─ sync/               ทำให้ไฟล์ที่ต้องเหมือนกันตรงกัน
├─ build/              สร้าง dist/ สำหรับเครื่องมืออื่น
├─ publish/            ส่ง dist/hermes ขึ้น AnyMemory
├─ diagrams/           สร้างรูปใน docs/plugins/ จากไฟล์จริง
├─ mcp/                ต้นแบบ MCP server ที่เขียนเอง (เช่น set-data-mcp)
└─ install/            ติดตั้งลงเครื่อง
```

| กลุ่ม | ไฟล์ | ทำอะไร | รันเมื่อไหร่ |
|---|---|---|---|
| — | `build-dist.cmd` | รัน validate → `claude plugin validate --strict` (ตัวตรวจทางการ ข้ามถ้าเครื่องไม่มี Claude Code) → sync-docs → sync-file-map → build-targets → publish-amem (ข้ามถ้าไม่ได้ตั้งค่า AMEM) ต่อกัน หยุดทันทีถ้าขั้นไหนล้ม (ดับเบิลคลิกได้) | **ก่อน commit** แทนการรันทีละคำสั่ง |
| — | `update-plugins.cmd` | ตรวจว่า `dist/` ตรงกับ `plugins/` (ถ้าเก่าจะสร้างใหม่ให้ก่อน) แล้วเรียก `install/update-all-plugins.mjs` อัปเดตปลั๊กอินทุกเครื่องมือในเครื่องนี้ (ดับเบิลคลิกได้) | **หลังดึงรุ่นใหม่** หรือหลังแก้ `plugins/` |
| **check** | `check/validate-marketplace.mjs` | ตรวจ frontmatter / ชื่อ / ความยาว ของทุก skill · agent · plugin | **ก่อน commit ทุกครั้ง** |
| check | `check/validate-manifests.mjs` | ตรวจ manifest ของทุกเครื่องมือในคำสั่งเดียว: `marketplace.json` · `plugin.json` · `hooks.json` (ไฟล์ที่ hook เรียกต้องมี) · `dist/gemini-cli` · `dist/kimi` · `dist/codex/*.toml` · zip ของ claude.ai · รุ่นใน dist ต้องตรง `plugin.json` · `--source-only` ข้าม dist · `--fail-code=2` สำหรับ hook ที่ต้องล้มแบบปิดประตู · `--self-test` | **pre-commit hook เรียกคำสั่งนี้** · และใน CI |
| check | `check/content-checks.mjs` + `check/internal-terms.json` | ตัวตรวจเนื้อหา 3 ข้อ: ไฟล์ `CREATION-LOG.md` · `pressure-test*.md` · `test-*.md` ที่รากโฟลเดอร์ skill (agent อ่านเป็นคำสั่งจริง) · คำภายใน (`Phase N` · `Criterion N` · `UAT`) ในโค้ด เทสต์ README ราก และข้อความ commit · อักขระล่องหนใน markdown นอกบล็อกโค้ด (bidi · U+2028 · BOM กลางไฟล์ = error · zero-width · NBSP = warning) · `--commit-msg <ไฟล์>` ตรวจข้อความ commit | `validate-marketplace` เรียกให้ · hook commit เรียก `--commit-msg` ได้ |
| check | `check/facts.json` | ข้อเท็จจริงไทยที่หลายไฟล์อ้างถึง (ฐานประกันสังคม · ลาคลอด · เกณฑ์ VAT · คุ้มครองเงินฝาก · 1441 · ภาษีขั้นสูงสุด) — `validate-marketplace` ตรวจว่าทุกไฟล์ในรายการยังมีค่าปัจจุบัน | **อัตราเปลี่ยน** → แก้ `value` ที่นี่ แล้วรันตรวจ จะได้รายชื่อไฟล์ที่ต้องตามแก้ |
| check | `check/audit-plugin-prompt.md` | prompt ให้ Claude Code ตรวจ plugin ในเรื่องที่สคริปต์ตรวจไม่ได้ เลือกได้ 12 หัวข้อ: ยาวเกิน · กระชับได้ · ทำงานซ้อน · เช็กลิสต์ Anthropic · ความปลอดภัย · การส่งมอบ · วัดผลจริง · ประหยัด token (หัวข้อนี้แก้ให้ด้วย) · ความเร็ว · ความเสถียร · รับมือเมื่อพลาด · ผลข้างเคียง | หลังเพิ่ม skill หลายตัว · ก่อนขึ้นเลขรุ่น · ทุกไตรมาส |
| **sync** | `sync/sync-docs.mjs` | เขียนตัวเลขนับและรายการ skill ในเอกสารจากของจริงใน `plugins/` | **หลังเพิ่มหรือลบ skill / agent / command** |
| sync | `sync/sync-superuser.mjs` | คัดลอกไฟล์กลางของ skill `superuser` (reference · บล็อก `superuser:begin`) ไปทุก plugin · คัดลอก `install/CLAUDE.global.md` เป็น `plugins/superuser/hooks/core-rules.md` (มีหัวเก็บ hash · สำเนาที่ถูกแก้มือ sync ไม่เขียนทับ ให้แก้ที่ต้นฉบับ) · ตรวจว่า skill · agent · hook กลางอยู่ใน `superuser` ที่เดียว และทุก plugin ประกาศ `dependencies` · ตรวจชื่อ skill ใน `skill-router.json` · `--check` ตรวจอย่างเดียว | **หลังแก้อะไรใน `plugins/superuser` หรือ `CLAUDE.global.md`** |
| sync | `sync/sync-lite.mjs` | คัดลอกสคริปต์จากตัวเต็มไปปลั๊กอินรุ่น lite ใน `plugins-lite/` ตามรายการใน `sync/lite.json` · `--check` ตรวจว่าสำเนาตรง การ์ดไม่ยาวเกิน และเตือนเมื่อ skill ต้นทางเปลี่ยน · `--reviewed <skill>` จดว่าอ่านต้นทางแล้ว การ์ดยังตรง | **หลังแก้สคริปต์หรือ skill ที่รุ่น lite ใช้** |
| sync | `sync/sync-file-map.mjs` + `sync/file-map-th.json` | เขียน `docs/FILE-MAP.md` แผนผังไฟล์ของทุก plugin พร้อมคำอธิบายไทย · skill หรือ agent ใหม่ที่ยังไม่มีคำอธิบายใน `file-map-th.json` → แจ้งชื่อแล้ว exit 1 · `--check` ตรวจอย่างเดียว | **หลังเพิ่มหรือลบ skill / agent / playbook** (`build-dist.cmd` รันให้แล้ว) |
| sync | `sync/sync-prompt-rules.mjs` | เขียนบล็อกกฎร่วม `<!-- rules:begin/end -->` ในทุกไฟล์ `prompt/<plugin>/*-prompt.md` ทั้ง 6 โฟลเดอร์ให้ตรงกับ `RULES_BY_PLUGIN` ในสคริปต์ (ต้นฉบับที่เดียว · กฎเฉพาะไฟล์วางใต้ `rules:end`) · `--bootstrap` ครอบ marker ให้ไฟล์ใหม่ · `--check` ตรวจอย่างเดียว · `validate-marketplace` ตรวจให้ด้วย | **หลังแก้กฎร่วมของ prompt** — แก้ `RULES_BY_PLUGIN` แล้วรัน |
| sync | `sync/sync-includes.mjs` | ไฟล์แม่แบบ (README · prompt · เอกสาร) ดึงหัวข้อจาก skill ด้วย marker ต้นบรรทัด `<!-- include: <path>#<หัวข้อ> -->` … `<!-- /include -->` · สคริปต์เขียนเนื้อหัวข้อทับระหว่าง marker · `--check` ล้มเมื่อไม่ตรงหรือหาหัวข้อไม่เจอ · ให้ skill เป็นต้นฉบับเดียว | **หลังแก้หัวข้อ skill ที่มีไฟล์อื่นดึงไป** |
| sync | `sync/sync-principles.mjs` | เขียน `docs/PRINCIPLES.md` รวมหลักคิดของทุก plugin และ playbook ที่ใช้ จาก `plugins/*/principles/` กับบรรทัด `Main principles:` · มี `--check` และ `--self-test` | **หลังแก้หลักคิดหรือบรรทัด Main principles** |
| sync | `sync/update-skills.mjs` + `sync/prior-names.json` | อัปเดตสำเนา skill ที่ผู้ใช้คัดลอกไปในโปรเจกต์ (`--from dist/codex/<plugin>/.agents/skills --to <ปลายทาง>`) ด้วย manifest แฮชรายไฟล์ · เขียนทับเฉพาะไฟล์ที่ผู้ใช้ไม่ได้แก้ · แปลงชื่อเก่า (`prior-names.json`) · ลบของเลิกใช้ · `--dry-run` · `--self-test` | เมื่อผู้ใช้ขออัปเดตสำเนา · เพิ่มแถวใน `prior-names.json` เมื่อเปลี่ยนชื่อ skill |
| **build** | `build/build-targets.mjs` | สร้าง `dist/` สำหรับ claude.ai (zip), Codex CLI, Gemini CLI และหน้าเว็บ ChatGPT / Gemini จาก `plugins/` | **หลังแก้อะไรก็ได้ใน `plugins/`** แล้ว commit `dist/` ไปด้วย |
| **publish** | `publish/publish-amem.mjs` | ส่ง `dist/hermes/<plugin>/skills` ขึ้น AnyMemory เป็น agent `hermes-<plugin>` 1 ตัวต่อ plugin · `SKILL.md` ที่ไม่มี `version` ได้รุ่นของ plugin ในสำเนาที่ส่ง (ไม่แก้ `dist/`) · ตรวจเพดานของ server ก่อนส่ง (ไฟล์ละ 16 MiB · 3,000 ไฟล์ · คำขอ 64 MiB) แล้วเทียบรุ่นที่ AMEM เก็บกับที่ส่ง · ใช้ `AMEM_URL` และ `AMEM_PUBLISH_KEY` (key แบบ publish จากหน้าเว็บ AMEM) · `--plugin=<ชื่อ>` · `--dry-run` · `--self-test` | `build-dist.cmd` รันให้หลัง merge · เครื่อง client ดึงด้วย `amem-skill sync --agent hermes-<plugin>` |
| **diagrams** | `diagrams/make.py` | สร้างรูปราว 125 รูปและหน้า README ใน `docs/plugins/` จากไฟล์จริง (ดู [หัวข้อ 6](#6--diagrams)) | **หลังเพิ่มหรือแก้ agent · skill · playbook** |
| **mcp** | `mcp/set-data-mcp/server.py` | MCP server ข้อมูลตลาดหลักทรัพย์ไทยแบบอ่านอย่างเดียวบน SQLite (`stdio`) สำหรับต่อยอดเข้า Settrade Open API (ดู `mcp/set-data-mcp/README.md` และ `docs/MCP.md`) | เมื่อต้องการต่อ MCP ข้อมูลหุ้นไทยเข้า Claude Code หรือ Codex CLI |
| **install** | `install/update-all-plugins.mjs` + `.ps1` / `.sh` | อัปเดตปลั๊กอินทั้งหมดในคำสั่งเดียวให้ Claude CLI (`~/.claude/plugins` + `CLAUDE.md` + `statusline`), Claude Desktop (แท็บ Code + คัดแยกชุด `.zip` สำหรับ Cowork/เว็บ), Google Antigravity (`agy` ถอนก่อนลงซ้ำ), Gemini (CLI + เว็บ), Kimi (CLI + desktop), Codex, Hermes และ ChatGPT · รองรับ `--dry-run` · `--targets` · `--install-missing` · `--sync-dir` · `--self-test` | **หลังดึงรุ่นใหม่จาก git** หรือหลังรัน `build-dist.cmd` |
| install | `install/install-marketplace.ps1` | ติดตั้ง marketplace นี้จากโฟลเดอร์ในเครื่อง | ครั้งแรก และเมื่อเพิ่ม plugin ใหม่ |
| install | `install/install-global-rules.ps1` / `.sh` | ติดตั้ง `CLAUDE.global.md` เป็น `~/.claude/CLAUDE.md` (สำรองไฟล์เดิมก่อน) แล้วเรียก `install-statusline.mjs` ต่อ | ครั้งแรกบนเครื่องใหม่ และหลังแก้กฎ |
| install | `install/install-statusline.mjs` | ติดตั้งแถบล่างของ superuser: คัดลอกตัวเรียกไป `~/.claude/superuser/` และตั้ง `statusLine` ใน `settings.json` (สำรองก่อน · ไม่ทับ status line ของคนอื่น เว้นแต่ `--force`) | ครั้งแรกบนเครื่องใหม่ (install-global-rules เรียกให้เอง) |
| install | `install/install-keybindings.mjs` | ปิดปุ่ม Esc ในช่องแชตไม่ให้หยุดงาน (ใช้ Ctrl+C แทน) โดยใส่ `"escape": null` ในบล็อก `Chat` ของ `keybindings.json` (สำรองก่อน · ไม่ทับปุ่มที่ตั้งเอง) · **ไม่ได้ผูกกับ install-global-rules** เพราะเปลี่ยนการใช้ปุ่มของเจ้าของเครื่อง ต้องรันเองเมื่ออยากได้ · ย้อนกลับ: ลบบรรทัด `"escape": null` ออก | เมื่อเจ้าของอยากปิด Esc |
| install | `install/CLAUDE.global.md` | ต้นฉบับกฎประจำตัวระดับเครื่อง — ไม่ใช่สคริปต์ แต่เป็นไฟล์ที่ `install-global-rules` ติดตั้ง | แก้ที่นี่ที่เดียว |

---

## 1 · validate-marketplace.mjs

```bash
node scripts/check/validate-marketplace.mjs --self-test   # พิสูจน์ว่าตัวตรวจยังจับบั๊กได้
node scripts/check/validate-marketplace.mjs               # แล้วค่อยตรวจจริง
```

ออก exit code 1 เมื่อเจอ error — ใช้เป็นประตูใน continuous integration (CI) ได้ · ไม่ใช้ dependency ภายนอก

**รัน `--self-test` ก่อนเสมอ** ไม่งั้นตัวตรวจที่พังจะรายงานว่าทุกอย่างเรียบร้อย

### ตรวจอะไร

| ระดับ | รายการ |
|---|---|
| error | frontmatter หาย/ปิดไม่ครบ · **ค่าที่มี `": "` โดยไม่ครอบเครื่องหมายคำพูด** · `name` ไม่ตรงชื่อโฟลเดอร์ · `name` ผิดรูปแบบหรือมีคำว่า claude/anthropic · ไม่มี `description` เกิน 1024 หรือมีแท็ก `< >` · เนื้อหาเกิน 500 บรรทัด · agent ใช้ `allowed-tools:` แทน `tools:` · `plugin.json` หาย/พัง/`version` ผิดรูป · plugin ที่มีจริงแต่ไม่ได้ประกาศใน `marketplace.json` · คู่มือผู้ใช้สอนคำสั่ง `/ชื่อ` ที่ไม่มีจริง · ไฟล์ใน `facts.json` ไม่มีค่าปัจจุบัน · ของกลาง SuperUser ไม่ตรง (`sync-superuser`) · บล็อกกฎร่วมของ prompt ไม่ตรง (`sync-prompt-rules`) · `.mcp.json` ของ plugin พัง · ใช้ `@latest` หรือ npx ที่ไม่ล็อกรุ่น · launcher ที่ `.mcp.json` เรียกหายไปหรือใช้รุ่นลอย · เอกสารใน plugin อ้างรุ่นของแพ็กเกจไม่ตรงกับที่ server ล็อก · **เนื้อ plugin เปลี่ยนจาก `origin/main` แต่ `version` ไม่ขยับ** (รวมไฟล์ที่ยังไม่ commit · ไม่มี `origin/main` ให้เทียบจะข้าม CI จึงดึงประวัติเต็ม) |
| warning | `description` ยาวเกิน 250 ตัว (โหลดเข้า context ทุก session) · `description` สั้นกว่า 60 ตัว หรือไม่บอกว่าใช้เมื่อไหร่ · เนื้อหาเกิน 400 บรรทัด · ไฟล์ใน `references/` เกิน 100 บรรทัดแต่ไม่มีสารบัญ · README ไม่พูดถึง plugin บางตัว · `description` ของ skill ไม่ขึ้นต้นด้วย `Use when` `for` `to` `before` หรือ `ใช้เมื่อ` · รายการ skill ทุก plugin รวมเกินราว 4,000 token (Claude Code จะตัดคำอธิบายของตัวที่ใช้น้อยก่อน) |

### กับดักหลักที่มันมีไว้จับ

```yaml
description: ... as a working system: a token contract ...
                                    ^^ ตรงนี้
```

`": "` ในค่าที่ไม่ได้ครอบเครื่องหมายคำพูด ทำให้ YAML **parse ทั้งบล็อกไม่ผ่าน** →
loader ทิ้ง field ทุกตัว → **skill ไม่เคยถูกเรียก และไม่มี error ให้เห็น**
เจอมาแล้ว 3 ตัวในรีโปนี้ · แก้โดยเปลี่ยน `: ` เป็น ` — ` หรือครอบด้วย `"..."`

### สองกฎที่ฝังอยู่ในสคริปต์

- **ตรวจศูนย์รายการ = พัง ไม่ใช่ผ่าน** — path ผิดแล้วขึ้นเขียวคือบั๊กที่อยู่ได้เป็นเดือน
- **`--self-test` พิสูจน์ว่ากฎยังยิงโดนเป้า** — ป้อนไฟล์พังจริง 4 แบบแล้วยืนยันว่าจับได้ครบ

---

## 2 · install-marketplace.ps1

```powershell
.\scripts\install\install-marketplace.ps1
.\scripts\install\install-marketplace.ps1 -WhatIf     # ดูก่อนว่าจะทำอะไร
```

เพิ่ม marketplace ด้วย **path ของโฟลเดอร์นี้** (ไม่ใช่ชื่อรีโปบน GitHub) แล้วติดตั้งทุก plugin
ที่ประกาศไว้ใน `marketplace.json` · รัน validator ก่อนเสมอ · รันซ้ำได้

**ผลของการเพิ่มด้วย path:** Claude Code อ่านจากโฟลเดอร์นี้โดยตรง —
แก้ `SKILL.md` แล้ว `/reload-plugins` เห็นผลทันที ไม่ต้อง commit

ถ้าจะให้คนอื่นติดตั้ง ใช้ `sansernonline/SQT-Marketplace` แทน (ดู [README หลัก](../README.md))

> วิธีนี้ติดตั้งให้ Claude Code เท่านั้น Cowork ไม่เห็น เพราะ Desktop โหลดเฉพาะ plugin ที่อัปโหลดเป็น zip เข้าบัญชี (ตรวจจริง 2026-12-05)
> ถ้าจะใช้ใน Cowork ให้อัปโหลด `dist/claude-web/<plugin>.zip` ตาม [`docs/INSTALL.md`](../docs/INSTALL.md#claudeai--อัปโหลด-zip-ของแต่ละ-plugin)

---

## รันสคริปต์ไม่ได้

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\<ชื่อไฟล์>.ps1
```

## CI

`.github/workflows/check.yml` รันทุก push เข้า `main` และทุก PR บน Ubuntu และ Windows: self-test ของตัวตรวจ · ตรวจทั้ง repo · ของกลาง superuser · แผนผังไฟล์ · กฎร่วมของ prompt · hook self-test · และ `build-targets.mjs --check` สร้าง `dist/` ใหม่ในโฟลเดอร์ชั่วคราวเทียบกับที่ commit ไว้ (ต่างกัน = ลืมรัน `build-dist.cmd` หลังแก้ต้นฉบับ · รันเองก่อน commit ได้ด้วย) · ใช้แค่ Node ไม่ติดตั้งอะไรเพิ่ม

**เพิ่มรอบ 2026-11-10:** ตรวจ manifest ทุกเครื่องมือ · self-test ของตัวตรวจใหม่ · `sync-docs` และ `sync-includes` `--check` · `node --test` ระบุไฟล์ผ่าน glob (`scripts/evals/ab` · `scripts/evals/judge` · `plugins/superuser/skills/*/scripts`) · ทุกขั้นที่ล้มเพราะไฟล์ที่สร้างจากต้นฉบับไม่ตรง จะพิมพ์คำสั่งแก้ที่ต้องรัน (annotation `::error`) · **CI ไม่ commit ไฟล์ที่สร้างใหม่แทนคน** เพราะ push ด้วย `GITHUB_TOKEN` ไม่ทำให้ check รอบใหม่รัน (PR ค้างที่ผลเก่า) และ `AGENTS.md` ห้าม commit โดยไม่ได้สั่ง · ช่องทางเผยแพร่และคำสั่งที่ต้องรันซ้ำหลังแก้แต่ละอย่าง → [docs/DISTRIBUTION.md](../docs/DISTRIBUTION.md)

---

## สถานะการทดสอบ

| ไฟล์ | สถานะ |
|---|---|
| `validate-marketplace.mjs` | รันจริงกับทั้งรีโป + `--self-test` ผ่าน 26/26 (2026-10-25) |
| `install-marketplace.ps1` | ทดสอบบน PowerShell 7.4 ครบทุกเส้นทาง |

---

## 3 · sync-docs.mjs

```bash
node scripts/sync/sync-docs.mjs --check   # ตรวจว่าเอกสารตรงกับของจริงไหม (CI)
node scripts/sync/sync-docs.mjs           # เขียนทับให้ตรง
```

**แหล่งความจริงคือโฟลเดอร์ `plugins/` เท่านั้น** เอกสารทุกไฟล์เป็นผลลัพธ์ที่สร้างจากที่นั่น

| ไฟล์ที่ถูกเขียน | เขียนอะไร |
|---|---|
| `README.md` | บรรทัดยอดรวม และตัวเลขสามคอลัมน์ในตาราง plugin ทุกแถว |
| `docs/PLUGINS.md` | จำนวน plugin · ตัวเลขของแต่ละ plugin · บล็อก Marketplace Total |
| `docs/REFERENCE.md` | เลขในหัวข้อ Agents/Skills/Commands · บล็อก skill ทั้งหมด พร้อมเลขลำดับและบรรทัด `**ใช้กับ:**` |
| `docs/INSTALL.md` (หัวข้อ claude.ai) | บรรทัด "ในไฟล์:" พร้อมเลขเวอร์ชันจาก `plugin.json` |

**บรรทัดคำอธิบายที่เขียนมือใน `docs/REFERENCE.md` ไม่หาย** — สคริปต์เก็บทุกบรรทัดที่ขึ้นต้นด้วย `**`
(เช่น `**Includes:**` `**Anti-patterns ที่กันไว้:**`) แล้วย้ายตามไปให้เอง
มีแต่ `**ใช้กับ:**` ที่ถูกเขียนใหม่ เพราะหาได้จากการที่ agent อ้างชื่อ skill นั้นจริง ๆ

skill ใหม่ที่ยังไม่มีบล็อกใน `REFERENCE.md` จะถูกต่อท้ายพร้อม `description` จาก frontmatter
เขียนคำอธิบายมือเพิ่มทีหลังได้ รันซ้ำแล้วไม่หาย

`validate-marketplace.mjs` เรียก `--check` ให้อัตโนมัติ ถ้าไม่ตรงจะขึ้นคำเตือนและ exit code 1

---

## 4 · build-targets.mjs

```bash
node scripts/build/build-targets.mjs              # สร้าง dist/ ใหม่
node scripts/build/build-targets.mjs --check      # สร้างในโฟลเดอร์ชั่วคราวแล้วเทียบกับ dist/ · ต่าง → exit 1 (ก่อน commit · CI)
node scripts/build/build-targets.mjs --self-test  # พิสูจน์ว่าตัวเทียบจับ dist เก่าได้
```

ลบ `dist/` แล้วสร้างใหม่จาก `plugins/` ทุกครั้ง · ไม่ใช้ dependency ภายนอก · วิธีติดตั้งฝั่งปลายทางอยู่ใน [docs/OTHER-LLMS.md](../docs/INSTALL.md#ใช้ชุดนี้กับ-llm-ตัวอื่น)

| ปลายทาง | skill | agent | command |
|---|---|---|---|
| `dist/claude-web/` | `software-development.zip` — plugin หลักทั้งโฟลเดอร์ตามเดิม ([วิธีอัปโหลด](../docs/INSTALL.md#claudeai--อัปโหลด-software-developmentzip)) | ← | ← |
| `dist/codex/` | คัดลอกไป `.agents/skills/` | `.codex/agents/<name>.toml` | แปลงเป็น skill (Codex เลิกใช้ custom prompt) · `$ARGUMENTS` → ข้อความบอกให้ใช้สิ่งที่ผู้ใช้ระบุ |
| `dist/gemini-cli/` | คัดลอกไป `skills/` | `agents/<name>.md` ตัด `tools:` `model:` ทิ้ง | `commands/<name>.toml` · `$ARGUMENTS` → `{{args}}` |
| `dist/antigravity/` | คัดลอกไป `skills/` · `superuser` ของสาขาที่เนื้อเกิน 24,000 ไบต์แยกส่วนสาขาไป `BRANCH.md` | `agents/<name>.md` ตัด `tools:` `model:` ทิ้ง | แปลงเป็น skill ที่ตั้ง `disable-model-invocation: true` · `$ARGUMENTS` → ข้อความบอกให้ใช้สิ่งที่ผู้ใช้ระบุ |
| `dist/kimi/` | คัดลอกไป `skills/` | `agents/<name>.md` ตัด `tools:` `model:` ทิ้ง · ขึ้นต้นด้วย `${base_prompt}` | แปลงเป็น skill ที่ตั้ง `disableModelInvocation: true` · `$ARGUMENTS` คงไว้ |
| `dist/hermes/` | คัดลอกไป `skills/` | แปลงเป็น skill `role-<name>` | แปลงเป็น skill · `$ARGUMENTS` → ข้อความบอกให้ใช้สิ่งที่ผู้ใช้ระบุ |
| `dist/chat-web/` | รวมเป็นไฟล์ความรู้ไม่เกิน 10 ไฟล์ต่อบทบาท | `instructions.md` · ถ้าเกิน 8000 ตัวอักษรย้ายไป `knowledge/00-role.md` | ไม่มี (หน้าเว็บไม่มี slash command) |

skill ที่บทบาทหนึ่งได้รับคือชื่อ skill ที่เขียนใน backtick ในไฟล์ agent นั้น

คำสั่ง (slash command) คือ skill ที่ตั้ง `disable-model-invocation: true` — สคริปต์แยกออกมาแปลงเป็นคำสั่งของแต่ละปลายทาง


---

## 5 · กฎประจำตัว — CLAUDE.global.md + install-global-rules

ปลั๊กอินตามบัญชีไปเอง แต่ `~/.claude/CLAUDE.md` เป็นไฟล์บนเครื่อง ต้องติดตั้งใหม่ทุกครั้งที่ย้ายเครื่อง

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install/install-global-rules.ps1   # Windows
bash scripts/install/install-global-rules.sh                                         # macOS / Linux
```

สคริปต์สำรองไฟล์เดิมไว้เป็น `CLAUDE.md.bak-<วันเวลา>` ก่อนเขียนทับ

หลัง merge งานที่แก้ `CLAUDE.global.md` ให้ agent รันคำสั่ง Windows ข้างบนเองจากรากของ repo และพิมพ์ตามนี้ทุกตัวอักษร เพราะรูปนี้ตรงกับกฎ `permissions.allow` ใน `~/.claude/settings.json` ถ้าห่อด้วย `cd … &&` หรือ `| tail` หรือเติม flag อย่าง `-NoProfile` คำสั่งจะไม่ตรงกฎ แล้ว auto mode จะปฏิเสธ (เกิดจริง 2026-12-02) จึงไม่ต้องส่งคำสั่งนี้ให้ผู้ใช้รัน ส่วน path ใช้ `/` เพราะ `!` ใน Claude Code รันผ่าน Git Bash ซึ่งตัด `\` ทิ้ง

Claude Code บนเครื่องที่ยังไม่ได้ติดตั้งไฟล์นี้ก็ยังได้กฎชุดเดียวกัน เพราะ hook ของ plugin `superuser` ส่ง `core-rules.md` (สำเนาที่ `sync-superuser` สร้าง) เข้า context ตอนเริ่มทุก session · ติดตั้งแล้ว hook เห็นบรรทัด `<!-- sqt-core-rules -->` ใน `~/.claude/CLAUDE.md` จึงไม่ส่งซ้ำ · subagent ได้เฉพาะหัวข้อ "Open skills before you start"

Cowork ไม่ได้กฎทางนี้ เพราะ hook ของ plugin ไม่ทำงานใน Cowork (อนุมาน 2026-12-04 · เหตุผลอยู่ใน [`docs/SKILL-LEVELS.md`](../docs/SKILL-LEVELS.md) ใต้ตารางเทียบ 4 ระดับ) ให้วางเนื้อหา `CLAUDE.global.md` ลงช่อง Instructions for Claude ของบัญชีแทน ตามขั้นใน [`docs/INSTALL.md`](../docs/INSTALL.md#ให้-cowork-ได้กฎชุดเดียวกับ-claude-code)

### อะไรควรอยู่ไฟล์ไหน

| อยู่ใน `CLAUDE.global.md` | อยู่ใน skill |
|---|---|
| กฎสั้น ๆ ที่ต้องเห็นตลอดเวลา | ตาราง เกณฑ์ ตัวอย่าง รายละเอียด |
| อยู่ใน context ทุกเซสชัน = มีต้นทุน | โหลดเมื่อตรงงานเท่านั้น = ฟรีจนกว่าจะใช้ |

**เกณฑ์:** ถ้ากฎนั้นต้องเตือนตอนที่โมเดลกำลังจะพลาด ให้อยู่ที่นี่ · ถ้าเป็นความรู้ที่ไปเปิดอ่านได้ทัน ให้อยู่ใน skill

ไฟล์นี้ยาวได้ไม่เกิน **9,500 ตัวอักษร** (hook ส่งได้ไม่เกิน 10,000 ต่อครั้ง · `sync-superuser` ตรวจ) — ทุกบรรทัดจ่ายต้นทุนทุกเซสชันของทุกโปรเจกต์

**หัวข้อ "Open skills before you start"** คือตาราง งาน → skill ที่ต้องเปิด · ทำงานคู่กับ `plugins/superuser/hooks/skill-router.json` ที่ hook ใช้จับคำในข้อความผู้ใช้แล้วบอกชื่อ skill · เพิ่มแถวในตารางแล้วเพิ่ม pattern ใน router ด้วย · วัดผลด้วย [`scripts/evals/triggers`](evals/triggers/README.md)

---

## 6 · diagrams

```bash
python scripts/diagrams/make.py            # ทุกรูป → docs/plugins/
python scripts/diagrams/make.py trading-finance   # เฉพาะ plugin เดียว (ภาพรวมกับ hook สร้างใหม่ด้วย)
```

ต้องมี `pip install playwright` และ `playwright install chromium` · ไฟล์กลางทางอยู่ใน `.workspace/diagrams/` · รายการรูปอยู่ใน [docs/plugins/README.md](../docs/plugins/README.md)

| ไฟล์ | หน้าที่ |
|---|---|
| `make.py` | รันทุกขั้นข้างล่างต่อกัน แล้ววางรูปลง `docs/plugins/<plugin>/` (`map.png` · `flow/<k>-<ชื่อ>.png` · `playbooks/<playbook>.png`) |
| `extract.py` | อ่าน agent · skill · คำสั่ง · ขั้นของ playbook (ใครทำ · skill ที่อ้าง · ขั้นที่รอผู้ใช้) จากไฟล์จริง ไม่เดา → `data/` |
| `labels/<plugin>.json` | คำสั้นในกล่อง: หน้าที่ของ agent · ชื่อสั้นและกลุ่มของ playbook · ป้ายของแต่ละขั้น · `software-development` มีกลุ่ม agent และกลุ่ม skill เพิ่ม — **คนหรือ agent เขียน** |
| `kit/` | ชิ้นส่วนกลางของทุกรูป แนววงกลมไล่สีกับการ์ดขาวบนลายจุด อ่านจากบนลงล่าง (ผู้ใช้เลือก 2026-10-28: เส้นตั้งหรือนอนเท่านั้น · มีชื่อและคำอธิบายทุกขั้น): `kit.css` สีบทบาท ขนาด การ์ด · `kit.js` วาดเส้นหักมุมฉากด้วย D3 · `kit.py` ชิ้น HTML · `icons/` ไอคอน Lucide 0.460.0 (ISC) · `vendor/` D3 7.9.0 (ISC) ฝังในหน้า ไม่โหลดจากเน็ต — เปลี่ยนหน้าตาแก้ที่นี่ที่เดียว ไม่วาดไอคอนเอง |
| `palette.py` | สีและตราประจำ plugin — ที่เดียว ทุกตัวสร้างใช้ร่วมกัน |
| `v2/map_auto.py` | `map.png` ของทุก plugin (ทางเข้า → หัวหน้าทีม → agent → skill) จาก `data/` + `labels/` · plugin ที่มี `agent_groups` แสดงเป็นกลุ่ม |
| `v2/overview_hook.py` | ภาพรวม marketplace กับรูป hook (จุดตัดสินใจและทางออก) |
| `v2/fig.py` | ตัววาดแนวใหม่ (SVG เขียนด้วยมือ · เลน · กรอบช่วง · ป้ายบนทุกเส้น) ใช้ร่วมกันทุกตัวใน `v2/` |
| `v2/pb_auto.py` | playbook ของ plugin ทุกตัว ใบละ 1 รูป สร้างอัตโนมัติจาก `data/` + `labels/` (เลนตามผู้ลงมือ · ขั้นรออนุมัติเป็นกล่องส้ม) · ขั้นที่ labels ไม่มีหรือจำนวนไม่ตรง → ใช้ข้อความจริงตัดสั้น แล้วพิมพ์ `เตือน:` |
| `v2/pb_superuser.py` | playbook 7 ใบของ superuser วาดเองทีละใบ (ชื่อใน `HAND_DRAWN`) · `pb_auto.py` ข้ามชื่อเหล่านี้ · เพิ่มหรือเปลี่ยนขั้นของใบเหล่านี้ต้องแก้ภาพด้วยมือ |
| `v2/flow_superuser.py` | flow 6 รูปของทุก plugin (ทางเข้า · ขนาด · วนตรวจ · ตัดสินใจ · จำ · โมดูล) โครงเดียวกัน แกนใช้ข้อความมาตรฐาน สาขาใส่รายการรออนุมัติ ชื่อ agent และข้อความใต้รูปของตัวเอง → `docs/plugins/<plugin>/flow/` |
| `flow/figdata.py` | คำสั้นเฉพาะสาขา (รายการรออนุมัติ · งานใหญ่ · คำศัพท์) ที่ `v2/flow_superuser.py` ใส่ลงรูปและข้อความใต้รูป |
| `compare/build_compare.py` | รูปตารางเทียบ 1 รูปต่อ `compare/<ชื่อ>.json` → `docs/<ชื่อ>.png` (ตอนนี้มี `superuser-vs-pstack`) · แก้เนื้อหาที่ไฟล์ json |
| `render.py` | HTML → PNG กว้าง 1920 px |
| `pages.py` | เขียน `docs/plugins/README.md` และ README ของแต่ละ plugin — อย่าแก้หน้าพวกนั้นด้วยมือ |

**แก้ playbook แล้ว build พิมพ์ `เตือน:`** → แก้ `steps` ใน `labels/<plugin>.json` ให้จำนวนเท่ากับขั้นในไฟล์จริง แล้วรันใหม่

---

## 7 · update-all-plugins.mjs

```bash
scripts\update-plugins.cmd --dry-run                                                  # ดูก่อนว่าจะอัปเดตตัวไหนบ้าง
scripts\update-plugins.cmd                                                            # อัปเดตทุกเครื่องมือในเครื่องนี้
node scripts/install/update-all-plugins.mjs --targets=claude-cli,antigravity,gemini   # เลือกเฉพาะบางเครื่องมือ
node scripts/install/update-all-plugins.mjs --sync-dir="G:/My Drive/SQT" --mark-web-synced
node scripts/install/update-all-plugins.mjs --self-test                               # ทดสอบตัวเองในโฟลเดอร์ชั่วคราว
```

สคริปต์อ่านรายชื่อปลั๊กอินและเลขรุ่นล่าสุดจาก `.claude-plugin/marketplace.json` และ `plugins/<plugin>/.claude-plugin/plugin.json` แล้วจัดการแต่ละปลายทางตามวิธีของเครื่องมือนั้น:

| ปลายทาง (`--targets`) | สิ่งที่สคริปต์ทำ |
|---|---|
| `claude-cli` | รัน `claude plugin marketplace update sqt-marketplace` ตามด้วย `claude plugin update <plugin>@sqt-marketplace -y` เฉพาะตัวที่รุ่นเก่ากว่า และซิงก์ `CLAUDE.global.md` ลง `~/.claude/CLAUDE.md` พร้อม `statusline.mjs` |
| `claude-desktop` | แท็บ Code ใช้ชุดเดียวกับ `claude-cli` · ส่วน Cowork และแชทบน `claude.ai` จะเทียบแฮช SHA-256 ของ `dist/claude-web/<plugin>.zip` กับรอบที่บันทึกซิงก์ไว้ เพื่อบอกเฉพาะไฟล์ `.zip` ที่ต้องอัปโหลดใหม่ |
| `antigravity` | ลบโฟลเดอร์ค้าง `.install-*` ใน `~/.gemini/config/plugins/` แล้วรัน `agy plugin uninstall sqt-<plugin>` ก่อน `agy plugin install ./dist/antigravity/<plugin>` (ป้องกัน `Access is denied` บน Windows ตอนเปิดโปรแกรม Antigravity ค้างไว้) และคืนสถานะ `disable` ถ้าเดิมผู้ใช้ปิดไว้ |
| `gemini` (`gemini-cli` + `gemini-web`) | ฝั่ง CLI อัปเดต `~/.gemini/extensions/sqt-<plugin>` จาก `dist/gemini-cli/<plugin>` พร้อมรักษาค่าใน `extension-enablement.json` · ฝั่งเว็บตรวจชุด `dist/chat-web/` และซิงก์เข้าโฟลเดอร์ Google Drive เมื่อระบุ `--sync-dir` |
| `kimi` (`kimi-cli` + `kimi-desktop`) | **desktop** (Windows) ลงด้วยตัวติดตั้งที่มากับแอป ต้องปิดแอปก่อน · **CLI** ถ้ามีคำสั่ง `kimi` ใน `PATH` จะรัน `kimi plugin install ./dist/kimi/<plugin>` ให้ตัวที่ติดตั้งไว้แล้ว (หรือลงเพิ่มเมื่อใส่ `--install-missing`) · ถ้ายังไม่ได้ติดตั้ง Kimi CLI ในเครื่องจะข้ามและแสดงคำสั่ง `/plugins install` สำหรับวางในหน้าจอ Kimi |
| `codex` | อ่านรุ่นที่ลงไว้จาก `~/.codex` แล้วรัน `codex plugin marketplace upgrade` (ลองซ้ำไม่เกิน 5 ครั้งเมื่อหมดเวลา 30 วินาทีของ Codex) ตามด้วย `codex plugin add` เฉพาะตัวที่รุ่นเก่า · ข้ามตัวที่ปิดไว้ เพราะ `plugin add` จะเปิดกลับมาเอง |
| `hermes` | ใช้ `install-hermes.mjs` รวม skill จาก `dist/hermes/` ลง `<บ้านของ Hermes>/skills/sqt-marketplace` เมื่อมีตัวรุ่นเก่า · โฟลเดอร์นี้ถูกแทนทั้งชุด จึงลงตัวที่มีอยู่แล้วซ้ำด้วยแม้เลือกแค่บางตัวใน `--plugins` |
| `chatgpt` | ตรวจเพดานของ `dist/chat-web/<plugin>/<role>/` (`instructions.md` ไม่เกิน 8,000 ตัวอักษร และรวมไม่เกิน 10 ไฟล์ต่อบทบาท) แล้วเทียบแฮชรายบทบาทเพื่อแจ้งเฉพาะบทบาทที่เนื้อหาเปลี่ยน |
