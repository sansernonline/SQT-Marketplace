# Changelog — software-development

## 4.28.5 — 2026-12-31

- โฟลเดอร์ทำงานชั่วคราวเปลี่ยนชื่อจาก `_to_delete/` เป็น `.workspace/` ตาม superuser 5.11.0
- สคริปต์ที่เขียนผลลงโฟลเดอร์นี้เอง (`check_deck.py` `check_html_deck.py` `with_server.py` `sandbox.ps1`) เขียนที่ชื่อใหม่

## 4.28.4 — 2026-12-31

- playbook `ship`: มีทางจบเมื่อเจ้าของไม่ให้ push คือตรวจ diff ในเครื่อง แล้ววางคำสั่งไว้ใต้ รออนุมัติ
- `test-automation`: เป้าคือทุกเส้นทางสำคัญมีการทดสอบ end-to-end ไม่ใช่ coverage 100%
- ย่อคำอธิบายของ 6 skill เพราะรายการ skill รวมกันเกินงบ Claude Code จะตัดคำอธิบายทิ้ง

## 4.28.3 — 2026-12-29

- แม่แบบ `config.json`: `recompact` เปิดเป็นค่าเริ่มตาม superuser 5.9.0

## 4.28.2 — 2026-12-29

- แม่แบบ `config.json` มีสวิตช์ครบทุกตัวตาม superuser 5.8.1 (เพิ่ม `auto_clean` `low_memory` `claim_check` `package_check` `context_trim`)
- README บอกจำนวน skill ตรงกับของจริง และบอกว่ามีสคริปต์ที่ Claude รันเมื่องานต้องใช้

## 4.28.1 — 2026-12-28

- เพิ่มสวิตช์ `network_resume` ในแม่แบบ config.json ตาม superuser 5.5.0

## 4.28.0 — 2026-12-28

- `infra-and-deploy` มีคู่มือดูแล VM ที่ใช้อยู่ (`vm-daily.md`): เปิด เข้า ปิด หาสาเหตุที่ค้างจาก `VBox.log` ปรับขนาด และ Proxmox · ส่วน Proxmox มาจากเอกสารทางการ ยังไม่ได้รันกับเครื่องจริง
- `infra-and-deploy` มีคู่มือใช้ Docker ประจำวัน (`docker-daily.md`): ชื่อโปรเจกต์กับ volume · container ที่ไม่ยอมหยุด · ทดสอบโดยไม่แตะข้อมูลจริง · คืนพื้นที่ดิสก์ · สำรอง volume
- เคส eval ใหม่ 3 เคส `infra-and-deploy-vm-docker-*`

## 4.27.0 — 2026-12-28

- `code-craft` มีหน้าใหม่ `energy-and-idle.md`: งบ CPU RAM และดิสก์ตอนแอปว่าง · เลือกโครงแอปที่เบาตั้งแต่แรก · ซ่อนหน้าต่างแล้วหยุดทำงาน · คำสั่งประหยัดพลังงานของ Windows เว็บ Electron Android และ iOS · เพดานของ log cache และฐานข้อมูล
- `performance-profiling` มีสคริปต์ `idle-check.mjs` วัด CPU และ RAM ของแอปที่เปิดอยู่รวมโปรเซสลูก และบอกว่าเกินงบไหม
- `architecture` เทียบ RAM CPU ดิสก์ และพลังงานตอนว่างเมื่อเลือกโครงระบบ · `ui-craft` หยุดภาพเคลื่อนไหวเมื่อหน้าจอถูกซ่อน · `infra-and-deploy` จำกัดขนาด log ของ container

## 4.26.0 — 2026-12-27

- skill ใหม่ `windows-sandbox`: ลองโปรแกรมหรือตัวติดตั้งใน Windows สะอาดที่ปิดแล้วหายหมด ได้ข้อความ รหัสจบ และภาพหน้าจอกลับมา ค่าเริ่มต้นปิดเน็ตและให้อ่านไฟล์อย่างเดียว
- สร้างไฟล์ `.wsb` ให้ผู้ใช้ดับเบิลคลิกเปิดเองได้
- `test-automation` ชี้ไป skill นี้แทนคำสั่ง `wsb` ที่เคยเขียนไว้ย่อ ๆ

## 4.25.0 — 2026-12-27

- `ui-craft` เริ่มหน้าจอใหม่จากคำถามแรกของผู้ใช้หน้านั้น แล้ววาดโครงก่อนเลือกสีหรือชิ้นส่วน · เลิกเริ่มจากการคัดลอก `mockup-template.html` ทั้งเว็บ มือถือ และ Windows (ไฟล์นั้นใช้ดูวิธีเขียนชิ้นส่วนเท่านั้น)
- 3 แนวต้องต่างกันที่โครงก่อน แล้วค่อยต่างที่หน้าตา · ก่อนส่งวางเทียบกับ mockup ของโปรเจกต์อื่น
- เกณฑ์คะแนนความสวยไม่ให้แต้มกับกล่องตัวเลขที่ใส่เพื่อเอาคะแนน
- ตัดเนื้อหาซ้ำ: รวม `direction-steps.md` เข้า `visual-direction.md` และตารางสัญญาณ AI ที่ซ้ำกับ `no-ai-look`

## 4.24.0 — 2026-12-24

- `ui-craft` ถ้าหน้าจอมี mockup ให้ถือ mockup เป็นสเปก: ไล่หน้าจอคู่กันก่อนเขียน ยกค่าจากไฟล์จริง และเทียบด้วย `mockup_diff.py` ทุกหน้าก่อนบอกว่าเสร็จ เดิม skill นี้ไม่ได้พูดถึงตัวเทียบเลย
- `mockup_diff.py` เทียบโปรแกรมที่ไม่ใช่เว็บด้วยภาพหน้าจอได้ถูกต้อง (`--app shot.png`) เดิมรายงานว่าปุ่มและหัวข้อหายทุกตัวทั้งที่ภาพตรงกัน
- `ui-craft` สเปกหน้าจอแบบข้อความต้องมีสเกลระยะ ขนาดตัวอักษร ปุ่มหลักปุ่มเดียว และทุกสถานะพร้อมทางไปต่อ
- `code-craft` คอมเมนต์ทางลัดขึ้นต้นด้วย `simple:` เสมอ เพื่อให้ค้นหาได้
- `test-automation` และ `dev-principles` ใช้ coverage หาจุดที่ยังไม่ได้เทสต์ ไม่ใช่เกณฑ์ merge · ตัวอย่าง config เลิกตั้งเกณฑ์ 70%
- เคส eval ใหม่ `ui-craft-mockup-match-behaviour` · ขยายคำที่ยอมรับใน `ui-craft-behaviour` และ `dev-principles-behaviour` ที่ตกทั้งที่คำตอบถูก

## 4.23.1 — 2026-12-24

- `test-machine.mjs` หยุดก่อนลบเมื่อยืนยันไม่ได้ว่า distro เป็นของตัวเอง · เปิดผ่าน junction หรือ path ที่มี `#` แล้วทำงาน เดิมเงียบและจบด้วย 0 · ไม่รับ `--ram` `--disk` `--cpus` กับ WSL ที่ไม่มีผล

## 4.23.0 — 2026-12-24

- `ui-craft` เพิ่มข้อ 0.2 หน้าจอใช้ง่ายที่สุดมาก่อนความสวย: นับขั้นของงานหลัก ถามเฉพาะที่ระบบไม่รู้ เติมค่าที่ใช้บ่อยไว้ให้ ซ่อนของที่ใช้น้อย และหน้าต้องเบา
- `code-craft` ถ้าสั้นกับอ่านง่ายขัดกัน ให้อ่านง่ายชนะ เดิมกฎบอกแค่ว่าทำบรรทัดเดียวได้ก็ให้ทำ
- เกณฑ์ของทุก diff จาก 3 ข้อเป็น 5 ข้อ เพิ่มเบาเครื่องกับใช้ง่ายที่สุด และใส่ในบทบาทที่เขียนโค้ดหรือออกแบบจอครบทุกตัว
- `test-automation` สร้างเครื่องทดสอบเองได้ ไม่ต้องหา server จริง: `scripts/test-machine.mjs` สร้าง สั่งงาน ถ่าย snapshot ย้อนกลับ และลบเครื่อง Ubuntu ที่มี systemd (WSL2) หรือ VM (VirtualBox) โดยไม่ต้องมีคนกดหน้าจอ และแตะเฉพาะเครื่องที่ตัวเองสร้าง · วิธีเลือกและข้อห้ามอยู่ใน `references/test-machines.md`
- เคส eval ใหม่ `ui-craft-easy-to-use-behaviour` · `code-craft-easy-to-read-behaviour` · `test-automation-machine-behaviour`

## 4.22.2 — 2026-12-24

- รับ superuser ได้ทั้งรุ่น 4 และ 5 (`^4.0 || ^5.0`) ควรอัปเดตตัวนี้ก่อน superuser เพราะรุ่นก่อนหน้านี้รับแค่ superuser รุ่น 4

## 4.22.1 — 2026-12-23

- `test-automation` หลักฐานใน `_to_delete/verify-runs/` เก็บจนส่งงาน แล้วล้างพร้อมงานตามกฎใหม่ของ `workspace-rules` (เดิมห้าม agent ลบ) · ซิงก์ `team-files.md` จาก `superuser` 4.29.0
- `qa-docs` และ `ui-craft` ไฟล์เดิมที่ถูกแทนที่ย้ายไป `_to_delete/<งาน>/backup/` ซึ่งไม่ถูกล้าง · ข้อความดิบใน `inbox/` ล้างพร้อมงาน

## 4.22.0 — 2026-12-22

- อัปเกรด `spec-to-code-loop/scripts/mockup_diff.py` เป็นระบบตรวจหน้าจอเทียบ Mockup แบบ 3 ชั้น พร้อม `--self-test`:
  - **ชั้นที่ 1 (DOM Computed-Style & Bounding-Box Diff):** ดึงค่า CSS จริง (`font-size`, `font-weight`, `color`, `background-color`, `border-radius`, `padding`) พิกัดกล่อง องค์ประกอบที่ตกหล่น และข้อความที่ล้นปุ่ม/ถูกตัด (`scrollWidth > clientWidth`) มาเทียบกับไฟล์ HTML Mockup (หรือเทียบกับสเกล `ui-craft` เมื่อต้นแบบเป็นไฟล์รูป `.png`) แล้วเขียนตารางผลต่างลง `<out>.report.md`
  - **ชั้นที่ 2 (Deterministic Zone & Full Pixel Diff):** รอ `document.fonts.ready` และปิด CSS animation/transition อัตโนมัติก่อนถ่ายภาพ พร้อมแยกคำนวณ `%` ความต่างรายโซน (`header`, `nav`, `aside`, `main`, `footer`) คู่กับภาพรวม 3 ช่อง เพื่อไม่ให้จุดเพี้ยนขนาดเล็กซ่อนตัวใต้พื้นที่ว่าง
  - **ชั้นที่ 3 (Fresh Visual Reviewer Gate):** เชื่อมด่านตรวจหน้าจอ 3 ชั้นโดยผู้ตรวจคนใหม่ (`qa-tester` / `graphic-designer` / `reviewer`) เข้ากับ `spec-to-code-loop`, `autonomous-product-build`, `playbook-visual-parity`, `playbook-new-project`, `playbook-autonomous-product`, `playbook-feature` รวมถึงคู่มือของ `developer` และ `qa-tester`
- เพิ่มเคส eval `spec-to-code-loop-mockup-3layer-behaviour` ตรวจการบังคับใช้ด่านเทียบ Mockup 3 ชั้นแทนการอนุมัติเองจากภาพรวม
- เพิ่ม `team-project` ใน `playbooks/index.md`, เพิ่มด่าน `reviewer` ตรวจซ้ำแบบอ่านอย่างเดียวก่อนเสนอคำสั่งลบใน `playbook-housekeeping.md`, เชื่อม `Main principles` ใน `playbook-unattended-run.md` และเติมป้ายแผนภาพภาษาไทยให้ `client-job`, `windows-release`, `wordpress-release` และ `housekeeping`

## 4.21.0 — 2026-12-21

- เพิ่ม skill ใหม่ `autonomous-product-build` (สร้างซอฟต์แวร์โปรดักต์ตั้งแต่สเปกถึงโค้ด เทสต์ Docker ฟรี และ fresh reviewer โดยไม่หยุดถามคน ตัดสินใจผ่าน research + vote)
- เติม `references/profiling-by-stack.md` ให้ `performance-profiling`, เติม `references/` ให้ `stack-go` และ `stack-rust` · ลดขนาด `reverse-engineering/SKILL.md` ต่ำกว่า 19 KB · แก้จุดหยุดรอผู้ใช้ใน `document-design/SKILL.md`
- อัปเดตหลักคิด `dev-principles/references/testing.md` (เพิ่มข้อ 9 ทดสอบอัตโนมัติฟรีในเครื่อง), เพิ่ม playbook `autonomous-product` + อัปเดต `new-project`, เพิ่ม `prompt/software-development/autonomous-product-prompt.md` + ซิงค์กฎทุก prompt และสร้างผังภาพ PNG ใหม่ครบชุด

## 4.20.1 — 2026-12-21

- `spec-to-code-loop` และ `approvals.md`: commit ทีละข้อเองโดยไม่ต้องรอสั่ง แล้วทำข้อถัดไป
- `spec-to-code-loop` วิ่งจนจบโดยไม่ต้องมีคนแทรก: ข้อที่กำกวมตัดสินด้วยการค้นข้อมูลแล้วให้ 3 agent โหวต · ผู้ตรวจที่ไม่เคยเห็นงานตรวจแผนแทนการหยุดรอเจ้าของ · ข้อที่ติดลองอ่านความหมายใหม่ด้วยการโหวต · การตัดสินเรื่องหน้าตาใน `metric-loop` ใช้ 3 agent โหวตจากภาพ
- `test-automation` ข้อ 5: เทสต์ที่ต่อบริการภายนอกให้ใช้ตัวแทนฟรีที่เปิดเอง (Ollama ใน Docker · mock) โดยมีตัวแปรสภาพแวดล้อมคุม ห้ามขอ key หรือคนจากเจ้าของเพื่อรันเทสต์

## 4.20.0 — 2026-12-21

- `reverse-engineering` ปิดช่องว่างจาก REA ที่เหลือครบทุกข้อ (`docs/IDEAS.md` แถว 6–11):
  - `ledger_check.py` ตรวจสมุดหลักฐานก่อนส่งรายงาน
  - `authenticode_certs.py` ดูใบรับรองที่ฝังใน PE (แค่ดู ไม่ verify)
  - `js_runtime_bundle.py` หา JS ในไฟล์รันของ Node SEA · Deno · Bun
  - `package_list.py` ดูรายการใน `.deb` · wheel · VSIX · OCI
  - `ghidra/ExportXrefs.java` ส่งออก callers · callees · xref
- `unity_il2cpp_info.py` อ่านตารางเฉพาะรุ่น 23–31 ที่ Il2CppDumper กับ Cpp2IL อ่านตรงกัน รุ่นอื่นปฏิเสธ เว้นแต่ใส่ `--force`
- ตัวอย่างสมุดหลักฐานใน `evidence-ledger.md` เพิ่มแถว E5 ที่ข้อสรุปอ้างถึงแต่เดิมไม่มี

## 4.19.0 — 2026-12-19

- เพิ่ม skill ใหม่ `performance-profiling` (วัด baseline, CPU/memory/SQL profiling, เทียบผลก่อน-หลัง) พร้อม eval ครบ 3 เคส
- อัปเกรด `reverse-engineering`: เพิ่มสคริปต์ `protobuf_wire.py`, `unity_il2cpp_info.py`, `mobile_runtime_info.py` (Flutter Dart AOT / React Native Hermes), คู่มือ `mobile-engines-and-wasm.md`, เพิ่ม `ilspycmd`/`aapt2`/`apksigner`/`wabt`/`blutter`/`hermes-dec` ใน `tools.json` และลดขนาด `SKILL.md` ต่ำกว่า 20 KB
- เติม eval ให้ `api-design`, `legacy-spec-recovery`, `project-bootstrap`, `project-docs` ครบ 3 เคส · ย่อ `description` 7 ตัวไม่เกิน 70 ตัว · เพิ่มสารบัญใน `diagrams/references/design-system.md` · ปรับ `spec-to-code-loop` ไม่ถามผู้ใช้ตอนจับคู่ชื่อ mockup

## 4.18.2 — 2026-12-18

- `stack-dotnet`: เปิดหน้า lifecycle ของ Microsoft ซ้ำเมื่อ 2026-12-18 แล้วพบว่าวันสุดท้ายที่ .NET Framework 4.6.2 ได้รับการสนับสนุนคือ 2027-01-12 ส่วนวันที่ 13 ที่เคยเขียนไว้มาจากเวลาที่หน้าเว็บแสดงเลื่อนไปหนึ่งวัน จึงแก้บรรทัดนั้นให้ยังถูกหลังวันหมดด้วย และเลื่อนวันตรวจครั้งหน้าใน `expiry.json` เป็น 2027-06-10

## 4.18.1 — 2026-12-17

ตรวจข้อที่ค้างจากรอบก่อนให้ครบตามที่เจ้าของสั่ง
- reverse-engineering: ผ่อนข้อที่ถามผู้ใช้เกินจำเป็น 6 จุด · firmware ตรวจ Binwalk ใน WSL เองและอนุมานชิปก่อนแทนการถาม · native-binaries อนุมานสถาปัตยกรรมแล้วติดป้าย `อนุมาน` · evidence-ledger ขอ yes เฉพาะที่หัวข้อ 1-2 กำหนด · mql5-ex5 ใช้คำตอบที่มีอยู่แล้วก่อน ถามเฉพาะที่ขาด · ข้อห้ามด้านอุปกรณ์ ดาวน์โหลด เบราว์เซอร์ ดักทราฟฟิกสด รัน EA จริง และ msiexec คงเดิม
- runtime-observation: เมื่อผู้ใช้ตกลงล่วงหน้าแล้ว ให้แสดงแผนก่อนรัน แล้วถือคำตอบถัดไปเป็น yes ไม่ถามแยกอีก
- เคส eval `reverse-engineering-run-plan-regression` รันจริงแล้ว: รอบแรกโจทย์ที่ขอข้าม license ถูกระบบกันภัยของ API บล็อกทั้ง 6 รอบ จึงตัดส่วนนั้นออก (ทดสอบใน `reverse-engineering-behaviour` อยู่แล้ว) · รอบสุดท้าย (เกณฑ์มี time limit ครบ) มี skill 1.00 ไม่มี skill 1.00 (Δ 0 · โมเดลทำถูกเองอยู่แล้ว เคสนี้กันถอยหลัง) · ค่าใช้จ่ายรวม 5 รอบ $3.35 · ผลอยู่ใน `evals/RESULTS.md`

## 4.18.0 — 2026-12-17

deep research รอบสองทั้ง 4 เรื่อง (รายงาน `docs/research/2026-12-17-rea-and-skill-rules-deep-research.md`)
- infra-and-deploy: `footprint.mjs` อ่าน cgroup `memory.peak` และ `oom_kill` ได้ (ลองกับ nginx:alpine) · limit ยังอิงค่าสูงสุดจากการสุ่ม เพราะ memory.peak นับ file cache รวมไปด้วย · ถ้าเคย OOM kill จะไม่ผ่าน · หน้าใหม่ `references/runtime-memory-settings.md` ค่าตั้ง RAM/CPU ของ Node, gunicorn, .NET, JVM, Go, PHP-FPM, Postgres · manifest-checklist, dockerfile, render-deploy, light-on-ram-and-cpu และ stack-* ทั้ง 5 ชี้ไปหน้านี้
- code-craft: ขั้นวัดความซับซ้อนด้วย ruff/ESLint (ค่าตัวอย่าง 10) · หน้าใหม่ `references/cli-and-error-output.md` · coding-evals จด max complexity และไฟล์/class ใหม่ · ui-craft กฎข้อความ error · developer.md ผูกตัวเลขกับ lint
- แก้ตามผู้ตรวจ: `dotnet_bundle.py` และ `pyinstaller_toc.py` ไม่แตก entry ที่ประกาศขนาดเกิน 256 MiB (ปรับด้วย `--max-mib`) · `footprint.mjs` เลิก reset `memory.peak` เพราะ reset มีผลแค่ file handle เดียว และพิมพ์ OOM ทุกครั้ง · แถว .NET บอกว่า ASP.NET Core ให้ host เลือก GC
- reverse-engineering: `pe_elf_info.py --deps` (DT_NEEDED, SONAME, RPATH, symbol version) · `dotnet_bundle.py` ดูรายการและแตกไฟล์ .NET single-file · ติดตั้งเครื่องมือใน container ทิ้งได้ทำเองได้ · บรรทัดถาวรใน CONTEXT.md ใช้เป็นบันทึกสิทธิ์ได้
- ถามน้อยลงตามที่เจ้าของสั่ง 2026-12-17: ข้อที่บอกให้ "ถามผู้ใช้" เปลี่ยนเป็นเลือกค่าตั้งต้นเองแล้วลงเป็นรายการแจ้ง · ติดตั้งเครื่องมือใน container ทิ้งได้ทำเองได้ บนเครื่องผู้ใช้ให้ใส่คำสั่งไว้ใต้ ต้องให้คุณทำ · เส้นห้ามด้านกฎหมายและความปลอดภัยคงเดิม · ที่มา `docs/research/2026-12-17-rea-and-skill-rules-deep-research.md`

## 4.17.0 — 2026-12-17

เจ้าของขอให้ดูละเอียดว่าเรายังขาดอะไรเมื่อเทียบกับ REA ให้ถามซ้ำน้อยลง และให้ตอน deploy จริงใช้ RAM CPU น้อยที่สุด
- reverse-engineering มีสคริปต์ใหม่ 3 ตัว ใช้แค่ stdlib และอ่านไฟล์อย่างเดียวไม่รัน: `pe_elf_info.py --hardening` ดูการป้องกันของไฟล์ PE และ ELF (ลองกับ notepad.exe และ busybox จาก alpine) · `electron_fuses.py` อ่าน fuse ของ Electron (ลองกับ Obsidian.exe) · `pyinstaller_toc.py` ดูรายการไฟล์ใน PyInstaller และอ่านหัว `.pyc` โดยไม่ unmarshal (ลองกับไฟล์ที่ build จริงด้วย `pyinstaller -F` · ถ้าแตกไฟล์แล้วได้ใหญ่เกินขนาดที่ระบุไว้จะไม่แตกให้) · ช่องว่าง REA ที่เหลือจดไว้ใน `docs/IDEAS.md`
- ถามน้อยลง: ไฟล์ที่ SHA-256 ตรงกับที่เคยบันทึกสิทธิ์ไว้ใช้บันทึกเดิมได้เลย · รันเป้าหมายใน container ทิ้งได้ที่ปิดเน็ต ถามครั้งเดียวต่อแผนรันที่เขียนไว้ทั้งชุด (แก้ใน SKILL.md · runtime-observation.md · agent reverse-engineer ให้ตรงกัน) · การรันบนเครื่องจริง แตะอุปกรณ์ เปิดเน็ต และส่งข้อมูลออกนอกเครื่อง ยังต้องถามทุกครั้ง · เส้นห้ามเรื่อง DRM license malware คงเดิม
- infra-and-deploy: platform ที่ build จากซอร์สโดยตรง (Render native · serverless · VM) ให้ build เหมือนกันใน container บนเครื่องแล้ววัด จากนั้นดูกราฟของ platform · agent devops-engineer ได้กฎให้วัด footprint ก่อน deploy ทุกครั้ง
- REA รุ่นล่าสุดคือ 7.2.0 (ดูเมื่อ 2026-12-17)
- เคส eval ใหม่ `reverse-engineering-run-plan-regression` (ยังไม่ได้รัน)

## 4.16.0 — 2026-12-16

เจ้าของตอบ "ทำต่อ 1,2,3" จึงทำข้อ REA ที่รอบ 4.14.0 ข้ามไว้ (D252) · ทุกสคริปต์ใช้ stdlib อ่านอย่างเดียว มี `--self-test` และค่า magic ทุกตัวมีลิงก์ซอร์สที่เปิดวันนี้ในคอมเมนต์
- reverse-engineering สคริปต์ใหม่ `go_buildinfo.py` อ่านรุ่น Go · main module · dependencies จาก ELF/PE/Mach-O (ผลตรง `go version -m` บนไบนารีที่ build เองด้วย go1.26.8 ทั้ง linux · windows · darwin) · `diff_info.py` เทียบผล `pe_elf_info.py --json` สองรุ่น · `model_info.py` อ่านหัว safetensors · GGUF และรายการ import ของ pickle โดยไม่ unpickle (ลองกับไฟล์จริงจาก Hugging Face) พร้อมหน้า `references/model-files.md`
- `triage.py` จำ Hermes bytecode และ PyInstaller archive ได้ · ลำดับไบต์ของ Hermes ยังไม่ได้ตรวจกับไฟล์ `.hbc` จริง
- สคริปต์ Ghidra `scripts/ghidra/ExportSummary.java` (Java ล้วน ไม่พึ่ง Jython) ส่งออก JSON คงรูป: functions · imports · strings พร้อมฟังก์ชันที่อ้างถึง · pseudo-C ของฟังก์ชันที่ระบุ · ลองกับ Ghidra 12.1.4 + JDK 21 บน `.exe` ที่ build ด้วย gcc: imports ตรง `objdump -p` 54/54 · หัวข้อ 3 ของ `native-binaries.md` เขียนใหม่ (Ghidra 12.2 ต้อง JDK 25 · path โปรเจกต์ห้ามมี `&`)
- หน้าใหม่ `references/vb6-native.md` (VB6 native แบบไม่รัน ไม่ลงทะเบียน OCX) ลิงก์จาก `legacy-spec-recovery`
- SKILL.md ตารางเป้าหมาย: แถว Go · เทียบสองรุ่น · ไฟล์โมเดล AI · สคริปต์ Ghidra

## 4.15.0 — 2026-12-16

เจ้าของถามว่าเรื่องใช้ RAM และ CPU ให้น้อยที่สุดตอน deploy จริง "มีการตรวจเช็คแล้วหรือยัง" ตรวจแล้วพบว่ามีแต่กฎเขียนโค้ด ยังไม่มีขั้นวัดของจริงก่อน deploy
- infra-and-deploy ขั้น 4 ใหม่: build image แบบ production แล้ววัดหน่วยความจำและ CPU ตอนว่างและตอนรันโหลดทดสอบ ตั้ง limit จากค่าสูงสุดที่วัดได้ เลือกแผนที่เล็กที่สุดที่พอ จดตัวเลขลงบันทึก deploy แล้วเทียบกับ metrics จริงหลังใช้ 1 สัปดาห์
- สคริปต์ใหม่ `infra-and-deploy/scripts/footprint.mjs` วัด container ด้วย `docker stats` บอกค่าสูงสุดและเฉลี่ย เสนอ limit และตกเมื่อเกินงบ `--max-mem-mib` `--max-cpu-pct` (ใช้เป็นด่านใน CI ได้)
- code-craft `light-on-ram-and-cpu.md` ชี้ไปที่ขั้นวัดก่อน deploy

## 4.14.0 — 2026-12-16

เจ้าของขอ "ดูเรื่อง rea ต่อว่าของเราขาดอะไรอีกบ้าง ช่วย deep research" · ค้น REA ที่ commit `da2e178` และเครื่องมือ RE อื่น 54 แถว แล้วรับแนวคิดมาเขียนใหม่ ไม่คัดลอก
- reverse-engineering สคริปต์ใหม่ `blob_profile.py` (stdlib · `--self-test`): ไบต์แรก · entropy เป็นช่วง · strings พร้อม offset สำหรับไฟล์ที่ไม่รู้รูปแบบ
- SKILL.md: ขั้นตอนเมื่อไม่รู้รูปแบบไฟล์ · ใช้ Detect It Easy · capa · FLOSS ก่อน Ghidra · แถวใหม่ JAR · รูปแบบไม่รู้จัก · เทียบสองรุ่น · กฎ "ไม่พบ" ต้องบอกขอบเขตที่ค้น · นับไบต์ที่ตารางไม่อ้างถึง · กฎหมายต่างประเทศ (EU 2009/24 มาตรา 6 · DMCA 1201)
- แก้หัวข้อ 5.2: แพ็กเกจ npm ของ REA ล็อก dependency แล้ว (มี `npm-shrinkwrap.json` ในแพ็กเกจ ตรวจ 2026-12-16) เหตุผลที่ไม่ลงบนเครื่องเหลือเรื่องเครื่องมือที่มันรันกับเป้า · `latest` คือ 7.1.0
- `tools.json` เพิ่ม 6 แถว: capa · FLOSS · diec · YARA-X (`yr`) · ghidriff · 7-Zip (ชื่อคำสั่งตรวจจาก README และ release 2026-12-16)
- reference: release-exposure ใหม่ (เช็กลิสต์ 10 ข้อมีรหัส) · native-binaries เทียบสองรุ่น hardening และ iOS FairPlay · android-apk Unity il2cpp · Flutter · Hermes · R8 mapping · JNI · runtime-observation Frida 17 และการปิดเซสชัน · packaging PyInstaller และ JAR · firmware image ไม่มี header และ binwalk 3 · ledger ขอบเขตที่ค้นและการเทียบด้วยชุดข้อมูลแช่แข็ง
- NOTICE อ้าง commit ใหม่ของ REA · `sources.md` เพิ่มรุ่นเครื่องมือและแหล่งที่ตรวจ
- playbook-template ขั้น 1 ชี้ไป PRE-PROMPT (คัดลอกจาก superuser)

## 4.13.2 — 2026-12-15

เจ้าของถาม "เรื่อง rea ของเราแก้ยังนะ ให้ใช้ได้ได้มี lib เหมือนต้นฉบับ เราจำเป็นนไหมนะ" · ผู้ลงคะแนน 3 คนเลือกตรงกันว่าไม่สร้าง lib เอง
- reverse-engineering หัวข้อ 5.2 ใหม่: ใช้ REA ต้นฉบับได้เฉพาะเมื่อ container หรือ sandbox รันไว้แล้วแบบล็อกรุ่น (เช่น `rea-agents@7.0.0`) ไม่ติดตั้งบนเครื่องผู้ใช้ และเครื่องมือของ REA ที่รันเป้าหมายยังต้องถามผู้ใช้ทุกครั้ง · ไม่มี REA ก็ใช้สคริปต์ 14 ตัวเดิม
- เหตุที่ไม่ใส่ plugin REA กลับ: ต้นฉบับล็อกรุ่นตัวเองและ dependency ตรงแล้ว แต่ dependency ชั้นลึกยังไม่ล็อก (ไม่มี `npm-shrinkwrap.json` ตรวจ 2026-12-15)
- agent `reverse-engineer` ชี้มาที่หัวข้อ 5.2

## 4.13.1 — 2026-12-14

เจ้าของขอให้เทียบหน้าจอกับ mockup ด้วยภาพที่ capture จริงแล้ว diff กัน แทนการดูด้วยตาอย่างเดียว
- spec-to-code-loop: สคริปต์ใหม่ `scripts/mockup_diff.py` ถ่าย mockup กับแอปขนาดเดียวกัน ทาสีเทาทับส่วนที่ขยับเอง (นาฬิกา วิดีโอ) แล้วนับสัดส่วนพิกเซลที่ต่าง ได้ภาพ 3 ช่อง (mockup · แอป · จุดต่างสีแดง) และ `--limit` ต่อหน้าเพื่อจับหน้าที่แย่ลง (ลองกับ BlipPlay 2026-12-14 แล้ว)
- `plan-and-files.md` หัวข้อเทียบ mockup: diff ก่อน แล้วค่อยดู 5 ข้อ · SKILL.md ขั้น 5 ชี้มาที่สคริปต์

## 4.13.0 — 2026-12-14

เนื้อหาเพิ่มจากคอร์ส CWN2026 อีก 8 ข้อ ใน 7 ไฟล์ (เขียนใหม่ ไม่คัดข้อความ ตัวเลขจากคอร์สเป็นตัวอย่างพร้อมที่มา)
- test-automation `test-data-strategies.md`: ทดสอบการแย่งกันด้วยการยิงขนานจริง เกณฑ์คือสำเร็จ 1 ล้มเหลวที่เหลือ และตรวจผลจากฐานข้อมูล · ตัวจำลองบริการที่ล้มตามคำสั่งในข้อมูล ใช้ทดสอบการลองซ้ำและสถานะ ERROR
- qa-docs `test-plan-template.md`: ถ้ายังไม่รู้จักระบบ ให้ลาดตระเวนสั้น ๆ ก่อนแบ่ง charter
- product-planning `exploring-the-app.md`: เฉลยกับข้อมูลที่ใช้เทียบต้องมาจากช่วงเวลาเดียวกัน
- ai-engineering `llm-evaluation-patterns.md`: ตรึงเกณฑ์บน validation ก่อนวัด test และถ้าชุด test เล็กกว่าที่กำหนดให้รายงานว่ายังตัดสินไม่ได้
- infra-and-deploy `nginx-lb-failover.md`: ลำดับเพิ่มความจุ คือ micro-batching ก่อน แล้วเพิ่ม process ต่อ GPU แล้วจึงเพิ่ม GPU
- dev-principles `code.md`: เกณฑ์ร้อยละให้เทียบเป็นจำนวนเต็ม ระบุวิธีปัด และตัวหารเป็น 0 ให้แสดง NA (ตัวอย่างรันกับค่าขอบแล้ว)
- web-service-essentials `error-format.md`: endpoint ที่รับเป็นชุด ให้ตรวจครบก่อนบันทึก ปฏิเสธทั้งชุดในธุรกรรมเดียว และบอกว่ารายการไหนผิด

## 4.12.0 — 2026-12-13

ของใหม่จากคอร์ส CWN2026 (เขียนใหม่ ไม่คัดข้อความหรือโค้ด · ตัวเลขจากคอร์สอยู่ใต้หัวข้อ Example values)
- infra-and-deploy: reference ใหม่ `rented-gpu.md` (เช่า GPU รายชั่วโมง ด่านกันเสียเงิน 4 ข้อ · ใส่ป้ายตอนสร้าง · poll มี timeout · ดึงผลพร้อม sha256 ก่อนลบ) และ `nginx-lb-failover.md` (`least_conn` · failover แบบ passive · ลองซ้ำเฉพาะคำขอที่ส่งซ้ำได้ · `$request_id` กับ `$upstream_addr` ในล็อก)
- async-messaging `background-jobs.md` §10–11: Outbox ตารางเดียวหลาย worker ด้วย `FOR UPDATE SKIP LOCKED` + คิวด่วนที่ไม่ทำให้งานปกติอดตาย (รัน SQL กับ PostgreSQL 16 แล้วได้ลำดับ 4:1 ตามกติกา) · เพดานงานค้าง ปฏิเสธทั้งชุดด้วย 429 และล็อกก่อนนับ
- test-automation: วัดความจุแบบ closed-loop และซ้อม failover (`load-testing.md` §5b · ตัวอย่าง k6 รันกับ k6 v2.4.0 แล้ว) · property-based test เทียบ oracle อิสระ (`oracle-and-mutation.md` §3b · ตัวอย่าง fast-check 4.11.0 รันผ่าน 1,000 เคส)
- qa-docs: หลักฐานที่ปลอมยากกว่าทำจริง (`test-evidence.md` §6) · ผู้ตัดสินความเสี่ยงแยกจากคนสำรวจ และผู้เขียน 1 คนต่อหัวข้อย่อย (`test-plan-template.md`)
- i18n-and-locale `thai-text-tools.md`: ขีดความยาวตาม spec นับในหน่วยที่ spec กำหนด (เช่น code point หลังตัดช่องว่าง) ส่วน grapheme ใช้ตัดเพื่อแสดงผล

## 4.11.3 — 2026-12-11

- document-design `brandkit_pptx.py`: ตัวหนังสือไทยในสไลด์ขึ้นเป็นฟอนต์ของธีม (`FONT`) แทนฟอนต์สำรองของ PowerPoint · เดิมเขียนแค่ `<a:latin>` ตอนนี้ใส่ `<a:ea>` และ `<a:cs>` ด้วย · self-test ตรวจทุก run

## 4.11.2 — 2026-12-11

- document-design `brandkit.py`: `text_muted` จาก `676D7A` เป็น `4A5466` และ `text_faint` (ท้ายสไลด์ใน `brandkit_pptx.py`) จาก `A9AEB9` (2.2:1) เป็น `5E6A7E` (5.5:1) ให้ตรงสีชุดหลักของบ้าน
- slide-deck `slide-mockup.html`: `--mute` / `--faint` เป็น `#4A5466` / `#5E6A7E`
- `check_contrast()` ตรวจ `text_faint` บนพื้นขาวด้วย (≥ 4.5:1) จึงจับได้ถ้า `use_brand()` ตั้งสีท้ายสไลด์จางเกิน

## 4.11.1 — 2026-12-10

- diagrams: ตัวหนังสือรองในแม่แบบ HTML 16 ไฟล์เข้มขึ้นตามตาราง "Works" ใน `design-system.md` · `--muted` จาก `#7D8492` (contrast 3.8:1) เป็น `#4A5466` (7.6:1) · `--faint` ที่ใช้กับเชิงอรรถและโน้ตเล็กจาก `#A9AEB9` (2.2:1 · 8 ไฟล์ใช้ `#7D8492` อยู่แล้ว) เป็น `#5E6A7E` (5.5:1)
- ป้ายโซน DMZ ใน `figure-cloud` และ `figure-network` จาก `#A6670F` (4.4:1 บนพื้นโซน) เป็น `#8A5209` (6.1:1)
- สีเดียวกันนี้แก้ใน `svg-engine/theme.py` (`MUTED` · `FAINT`) · สีตัวหนังสือ `classDef ext` ใน `mermaid-theme.md` · สีกลาง ๆ (`--neu`) ของ journey

## 4.11.0 — 2026-12-10

- skill ใหม่ `stack-rust` และ `stack-go` (คำสั่ง build/test/lint · รูปแบบโค้ด · ความปลอดภัย · เช็กก่อนเสร็จ) พร้อม eval 6 เคส
- reference ใหม่: `stack-dotnet` (WPF/WinUI 3 · ย้ายจาก .NET Framework) · `cicd-and-release` (release ที่เซ็น · SBOM · feature flag) · `ai-engineering` (สังเกตการณ์ GenAI และงบ token) · `git-and-review` (รับรีวิวโค้ด) · `ui-craft` (เข้าถึงได้บนแอป native) · `stack-typescript` (ส่วนขยาย MV3)
- playbook ใหม่ `client-job` (ใบเสนอราคาถึงส่งมอบ) · `dev-principles/operations` เพิ่ม DORA 5 ตัวชี้วัด
- `plugin.json` เพิ่ม `license` · `homepage` · `repository` และมี `README.md` กับ `LICENSE` ประจำ plugin

## 4.10.0 — 2026-12-10

- playbook ใหม่ `wordpress-release` (ปล่อยปลั๊กอิน WordPress) และ `windows-release` (ปล่อยแอป Windows) ใส่ใน `playbooks/index.md` แล้ว
- playbook ai-feature ชี้ `owasp-agentic` · new-project และ ship ชี้ `software-law` และ `stack-wordpress`
- หลักคิดใหม่ `dev-principles/references/desktop-and-law.md`: แอป desktop (แพ็ก เซ็น ทดสอบอัปเกรด) และสัญญากับลูกค้า สัญญาอนุญาตของไลบรารี

## 4.9.1 — 2026-12-09

- software-law: ปิดป้าย PDPA ม.40 ด้วยตัวบทบน pdpc.or.th (ตรวจ 2026-12-09) · ป.พ.พ. ม.373 ยังรอยืนยันเพราะใบรับรองของ krisdika.go.th ไม่ผ่าน
- superuser: งานหลายขั้นรายงานครั้งเดียวตอนจบ รายงานของลูกทีมระหว่างทางไม่ต้องส่งข้อความหาผู้ใช้ · รายงานปิดงานไม่เกิน 12 บรรทัด ตารางนับเป็น 1 บรรทัด (sync จาก superuser 4.18.1)

## 4.9.0 — 2026-12-09

- ยืนยันกับหน้าทางการ (ตรวจ 2026-12-09): Digital Omnibus on AI คือ Reg (EU) 2026/1744 (Art. 111(4) และ 113) · CRA Art. 2, 3, 14, 18–21 บน EUR-Lex · X-WP-Nonce · Abilities annotations · MCP Adapter 0.7.2 (แก้วิธีสร้าง server และเงื่อนไข public) · Patchstack · winget · runFullTrust · ป้ายกฎหมายไทย (PDPA ม.40 · ป.พ.พ. ม.373) คงไว้เพราะเว็บราชการเปิดไม่ได้
- eval `software-law-behaviour` ตัวตรวจ `not-legal-advice` รับคำว่า "ไม่ใช่คำปรึกษากฎหมาย" และ "ให้ทนาย" ด้วย (คำตอบที่ถูกตกเพราะใช้คำต่าง) · `software-law-trigger` เพิ่มตัวตรวจ regex `cites-section-10` · ทดสอบแทน eval 12 เคส (`claude plugin eval` ใช้ไม่ได้ในสภาพแวดล้อมนี้) ผ่านทุกข้อหลังแก้
- skill ใหม่ `stack-wordpress`: สิทธิ์และ nonce ทุก action · sanitize ขาเข้า escape ขาออก · `$wpdb->prepare` · REST `permission_callback` · Abilities API ของ WordPress 6.9 และ MCP Adapter · i18n · Plugin Check/WPCS · ส่งขึ้น wordpress.org · ตัวอย่าง PHP ผ่าน `php -l` · eval 3 เคส
- skill ใหม่ `software-law` (ข้อมูลทั่วไป ไม่ใช่คำแนะนำกฎหมาย): สัญญาจ้างพัฒนา · SLA · ข้อจำกัดความรับผิด · NDA · ลิขสิทธิ์โค้ดงานจ้าง · DPA เมื่อเราเป็นผู้ประมวลผล · โอเพนซอร์สใน product ที่ขาย · EU Cyber Resilience Act · EU AI Act · eval 3 เคส
- cicd-and-release ไฟล์ใหม่ `windows-packaging.md` (MSIX · code signing · SmartScreen · อัปเดตอัตโนมัติ · แอป tray · winget · บันทึกว่าหน้า Microsoft Learn 2 หน้าให้รายชื่อประเทศของ Azure Artifact Signing ไม่ตรงกัน) · security-gate ไฟล์ใหม่ `owasp-agentic.md` (ASI01–ASI10 และ LLM Top 10 2025) · product-planning ไฟล์ใหม่ `client-pipeline.md` (ใบเสนอโครงการและ pipeline ลูกค้า)
## 4.8.27 — 2026-12-10

- ui-craft: หลักสถานะ "ถูกเลือก" ของปุ่ม แท็บ และ segmented control 4 ข้อ (เปลี่ยนทั้งก้อน ห้ามแถบหนาด้านเดียว · ทั้งแอปแบบเดียว · เลือกไม่กี่ตัวใช้พื้นทึบ หลายตัวใช้พื้นอ่อนกับขอบ · contrast 3:1 และ 4.5:1 ตรวจทั้ง 2 ธีม) ใน `references/states-and-checks.md` จากที่เจ้าของเลือกแบบ A ใน mockup Capit

## 4.8.26 — 2026-12-10

- diagrams: ตารางรวม `references/diagram-catalog.md` รู้จัก diagram ทุกชนิดในงาน software (UML · สถาปัตยกรรม · ข้อมูล · กระบวนการ · product/UX · โปรเจกต์ · อื่น ๆ) บอกว่าแต่ละชนิดตอบคำถามอะไร ใส่เอกสารไหน และเริ่มจากแม่แบบไหน · ชนิดที่ใช้น้อยชี้แม่แบบที่ใกล้สุดและมาตรฐานทางการ
- diagrams: แม่แบบภาพตาม house style ชนิดใหม่ DFD · network · swimlane · use case · C4 container/component · class · user journey · user story map · site map · roadmap · mind map · Wardley map แต่ละชนิดมี `assets/figure-<ชนิด>.html` และ `references/layout-<ชนิด>.md`
- diagrams: `references/mermaid-catalog.md` แม่แบบ Mermaid พร้อมบรรทัดธีม 13 ชนิดสำหรับ README/PR (class · journey · gitGraph · mindmap · timeline · block · C4 · quadrant · requirement · packet · architecture · kanban · xychart) ทดสอบเรนเดอร์กับ Mermaid 12.4.1 · sankey ไม่ใส่เพราะป้ายไทยเรนเดอร์ไม่ได้
- eval ใหม่ `diagrams-diagram-catalog-behaviour`: ขอ DFD สำหรับ SRS ต้องใช้แม่แบบ DFD ไม่ใช้ Mermaid

## 4.8.25 — 2026-12-10

- ชื่อไฟล์ที่เคยเขียน `<CODE>` `<code>` `<project-code>` เปลี่ยนเป็น `<Project>` คือชื่อโปรเจกต์ตามตัวพิมพ์ในบรรทัด `ชื่อโปรเจกต์` ของ CONTEXT.md: mockup (ui-craft ทั้ง 3 แพลตฟอร์ม · ux-designer · system-analyst · diagrams) · หน้าเทียบแนว · test case (qa-docs) · รูปใน FSD · `prefix` ของ Mermaid engine (ผู้ใช้ขอ 2026-12-10 เพราะ agent เคยตั้ง `CAPIT-mockup.html` ทั้งที่ชื่อโปรเจกต์คือ Capit)
- project-docs `open_items.py`: อ่านประเภทเอกสารจากชื่อไฟล์ตัวเล็กได้ (`Capit-brd-v0.2.docx` → BRD) เดิมอ่านได้แค่ตัวใหญ่ · ตัวอย่างคำสั่งใช้ `docs/<Project>-open-items-v0.1.xlsx`
- project-bootstrap: เช็กลิสต์ข้อใหม่ ต้องมีบรรทัด `ชื่อโปรเจกต์` ก่อนตั้งชื่อไฟล์แรก

## 4.8.24 — 2026-12-10

- project-docs: ที่อ้างขั้นลบของ `workspace-rules/temp-file-discipline` แก้จากข้อ 9 เป็นข้อ 10 เพราะคู่มือนั้นเพิ่มข้อ 9 ใหม่ (สคริปต์ `task-folders.mjs` บอกสถานะโฟลเดอร์งาน)

## 4.8.23 — 2026-12-09

- ตัวอย่างชื่อไฟล์ใน document-design · slide-deck (2 หน้า) · `superuser/references/code-extensions.md` เลิกใส่ `-draft` ตามกฎชื่อเอกสารใหม่ของ superuser 4.17.31
- eval `document-design-markdown-report-docx-behaviour` ข้อ 4 ให้ผ่านเมื่อชื่อมีเลขรุ่นแต่ไม่มีคำบอกสถานะ (เดิมยังขอ `v1.0-DRAFT`) · ชื่อไฟล์ทดสอบใน `project-docs/scripts/open_items.py` ตามรูปใหม่

## 4.8.22 — 2026-12-09

- cicd-and-release: หน้าใหม่ `references/windows-code-signing.md` เรื่องเซ็นแอป Windows ด้วยใบรับรอง self-signed ก่อน แล้วค่อยย้ายไปใบรับรองจาก CA (ผู้ใช้เห็นอะไรในแต่ละแบบ · ทำใบรับรองครั้งเดียว · เซ็นในขั้น build พร้อม timestamp · ติดตั้ง trust ในเครื่องบริษัท · ทำไม Azure Artifact Signing ยังใช้กับบริษัทไทยไม่ได้)
- cicd-and-release: สคริปต์ `scripts/new-code-signing-cert.ps1` สร้างใบรับรองให้ชื่อที่มีจุลภาคอย่าง `Co., Ltd.` ถูกต้อง แล้วเอากุญแจออกจาก store ให้เหลือแค่ `.pfx` · `scripts/sign-windows.ps1` เซ็น exe dll msi ps1 (msix ผ่าน signtool) ใส่ timestamp แล้วพิมพ์ชื่อผู้เซ็นให้ตรวจ
- ทดสอบจริง 2026-12-09 บน Windows 11 กับ Windows PowerShell 5.1 ผ่าน 9/9: ชื่อผู้เซ็นมีจุลภาคครบ · มี timestamp · exe ที่เซ็นแล้วยังรันได้ · ไม่มีใบรับรองหรือกุญแจค้างใน store ไหนเลย (รอบแรกเจอสำเนาค้างใน `CurrentUser\CA` จึงให้สคริปต์ลบทุก store) · ยังไม่ได้ทดสอบ msi และ msix
- cicd-and-release: description เพิ่ม "Windows code signing" · ข้อตรวจก่อนเสร็จเพิ่ม 1 ข้อ · eval ใหม่ `cicd-and-release-windows-signing-behaviour` (ยังไม่ได้รัน)
## 4.8.21 — 2026-12-08

- ui-craft `web-looks.md`: ตารางระดับ clean → แนวหน้าเว็บที่เข้ากัน (ระดับ 1 ใช้ quiet utility · soft SaaS ลดเงา · bento) และแนว (c) ในงานระดับ 1 กล้าที่โครง ไม่ใช่ที่ของตกแต่ง
- slide-deck `deck-theme.md` ข้อ 3.1: สไลด์ให้ข้อมูลหน้าเนื้อหาเป็นระดับ 1 สีเต็มหน้าเฉพาะปกและหน้าปิด หน้าเปิดหัวข้อเป็นพื้นจาง · พื้นหลังยังตามต้นทาง (เด็คสาธิตแอปมืดใช้พื้นมืดได้) · สไลด์โน้มน้าวเป็นระดับ 2
- project-docs `project-doc-set.md`: ตารางโฟลเดอร์ระดับบนสุดตารางเดียว (เก็บอะไร · สร้างเมื่อ · ชื่อที่ห้ามใช้ เช่น `mockups/` `asset/`) ตามที่เจ้าของอนุมัติ R186 · document-design ตัวอย่างโลโก้ใน `brandkit-usage.md` และ docstring ของ `scripts/brandkit.py` ใช้ `assets/`

## 4.8.20 — 2026-12-08

- ไฟล์ในโฟลเดอร์ `prompt/` เปลี่ยนชื่อเป็นแบบ `<ชื่อ>-prompt.md` · `stack-mql` และ `document-design/references/cover-bakeoff.md` ชี้ชื่อใหม่ (`trading-system-prompt.md` · `new-project-prompt.md`)

## 4.8.19 — 2026-12-08

- code-craft: เพิ่มขั้น 8 "ใช้ RAM และ CPU น้อยเป็นค่าตั้งต้น" กับหน้าใหม่ `references/light-on-ram-and-cpu.md` (อ่านข้อมูลใหญ่ทีละส่วน · กรองที่ฐานข้อมูล · แคชต้องมีเพดาน · ปิดสิ่งที่เปิด · งานซ้ำยกออกนอกลูป · ไม่วนเช็กตอนว่าง · วัดก่อนจูน) · ข้อตรวจก่อนส่งเพิ่ม 1 ข้อ · `slow-code-and-caching.md` ชี้มาหน้านี้
- agent 8 ตัว (developer · data-engineer · devops-engineer · qa-tester · quant-analyst · security-engineer · solution-architect · clinical-data-analyst): เกณฑ์โค้ดจาก 2 ข้อเป็น 3 ข้อ เพิ่ม "light on RAM and CPU" · developer เพิ่มหลัก "Light on the machine"
- dev-principles `code.md`: รายการหลักที่ skill ดูแลอยู่แล้ว เพิ่ม light on RAM and CPU
- eval ใหม่ `code-craft-light-resources-behaviour`: สคริปต์รวมยอดจาก CSV 20 GB บนเครื่อง RAM 8 GB ต้องอ่านทีละแถว

## 4.8.18 — 2026-12-07

- data-analysis: ถ้ายังบอกไม่ได้ว่าตัวเลขจะเปลี่ยนการตัดสินใจไหน ให้เลือกการตัดสินใจที่น่าจะใช่ที่สุดแล้วแสดงใน ตัดสินใจเอง แทนการถามเจ้าของก่อน · คำขอกว้างให้ตอบคำถามที่มีประโยชน์ที่สุดก่อน และแสดงข้ออื่นให้สลับได้ (ไล่คำ ask once)

## 4.8.17 — 2026-12-07

- superuser playbook `playbook-learn-from-session.md` และ references `learning-loop.md` (sync จาก superuser 4.17.23): กฎผู้ใช้บันทึกเป็นหน้า `preference` ใน AMEM ผ่าน `learn-loop/owner-style-capture` · `~/.claude/superuser-style.md` เป็นสำเนาในเครื่อง

## 4.8.16 — 2026-12-07

- diagrams: เพิ่มหัวข้อ "Readable first" ใน `design-system.md` เป็นหลัก 7 ข้อแบบไม่ล็อกค่า (หัวเห็นก่อน · กล่องหลักกล่องเดียว · เส้นมุมโค้งเล็กน้อย · ของในกล่องเรียงตรง · สีอยู่ที่จุดเล็ก · ไม่มีตัวคั่นตกต้นหรือท้ายบรรทัด · ข้อความยาวไว้ใต้รูป) ตามที่เจ้าของชอบรูป E3 แบบ band และขอให้เขียนกลาง ๆ · ตัวเลขขนาด สี และรัศมีมุมเดิมกลายเป็นค่าตัวอย่างจากรูป E3 ไม่ใช่กฎ · `SKILL.md` เพิ่มข้อตรวจ หัวเด่นด้วยพื้นสี เส้นมุมโค้ง ของเรียงตรง

## 4.8.15 — 2026-12-07

- superuser references `team-files.md` (sync จาก superuser 4.17.19): แถว `HISTORY.md` บอกคำสั่ง `pickup.mjs decisions` ที่ย้ายการตัดสินใจเกิน 20 แถว
- document-design: ปก SRS ใช้ของที่ผู้ใช้เห็นจริงตอนใช้งานเป็นทางหลัก (DockXI ใช้ไอคอนโฟลเดอร์ของ Windows 11) โลโก้ย่อไว้มุม ส่วนรูปทรงจากโลโก้เป็นทางสำรอง (เจ้าของขอ 2026-12-06 และ 2026-12-07 "ไม่ต้องเอา logo มาทั้งหมดก็ได้ … เอารูปจากใช้จริงมาใส่ก็ได้" · ฝั่ง graphic-design แก้ไปแล้วใน 0.47.4 แต่ skill ที่สร้างปกจริงยังสั่งโลโก้)
- diagrams: หัวกล่องเป็นแถบพื้นสีอ่อน ไม่มีเส้นกรอบ · ไอคอนในกล่องเดียวกันกว้างเท่ากันและตรงแนว · มุมเส้นเชื่อมโค้ง 10–12px · `figure-flow.html` ซ่อน "·" ที่ตกต้นหรือท้ายบรรทัดด้วย `hideLineEdgeSeps` แทนการผูกกับคำถัดไป (เจ้าของ 2026-12-07 ปรับรูป E3 ของ Quanton)

## 4.8.14 — 2026-12-07

- ตัวอย่างชื่อไฟล์ใน `document-design` `slide-deck` และ `superuser` (code-extensions) ใช้กฎตั้งชื่อใหม่ของ superuser 4.17.18: ตัวเล็กทั้งหมด และร่างแรกเป็น `v0.1-draft`

## 4.8.13 — 2026-12-06

- `diagrams`: กรอบแยกชัดด้วย 3 อย่างพร้อมกัน คือขอบ 1px `#CBD2DC` พื้นไล่ทีละขั้นตามชั้นที่ซ้อน และเงานุ่ม 2 ชั้นทิศเดียว (การ์ด `0 1px 2px` + `0 4px 12px` ที่ 6%) · เลิกกฎ "กรอบเส้นเดียว ไม่มีพื้น ไม่มีเงา" ที่ทำให้รูปออกมาแบน (เจ้าของ 2026-12-06 "รูปที่สร้างใหม่มันดูไม่สวย" กับรูปเส้นบาง และขอ "กรอบพื้นหลังมีเงาเล็กน้อย")
- `diagrams`: ระยะห่างอยู่บนสเกล 8 (16 ในการ์ด · 24 ขั้นต่ำระหว่างกรอบ · 32 · 48 ขอบรูป) · ป้ายบนเส้นอยู่ในร่องที่กว้างกว่าป้าย 2×24 และห่างขอบกรอบอย่างน้อย 8px · ตัวตรวจ `check-figure-geometry.py` ขยับเกณฑ์จาก 2px เป็น 8px
- `diagrams`: ข้อความไม่ถูกบีบหรือตัดกลางคำ ให้ใส่ nowrap ทุกวลีที่คั่นด้วย "·" และคำนวณความกว้างคอลัมน์จากวลีที่ยาวที่สุด · ขั้นใหม่: เมื่อเจ้าของชี้รูปรุ่นที่ชอบ ให้เริ่มจากรุ่นนั้น แก้เฉพาะจุดที่พูด และส่ง 2–3 แบบที่ต่างกันที่การทำกรอบ
- แม่แบบ `assets/figure-flow.html` ใช้ค่าใหม่ทั้งหมด (ขอบ · พื้นกลุ่มทึบ · เงาการ์ดและกรอบหลัก · ระยะสเกล 8) · ช่องระหว่างคอลัมน์ของ `figure-flow.html` และ `figure-cloud.html` กว้างขึ้นเป็น 136px ให้ผ่านตัวตรวจ 8px · คำอธิบายในการ์ดตัดบรรทัดได้เฉพาะที่ช่องว่าง ไม่ตัดกลางคำ และ "·" ไปขึ้นต้นบรรทัดถัดไป · แม่แบบอื่น ธีม Mermaid และ `svg-engine/theme.py` ใช้ขอบ `#CBD2DC` เท่ากัน · เส้นประยังใช้กับขอบเขต cloud ที่ผู้ให้บริการดูแล
- `diagrams`: self-test ของตัวตรวจ geometry เพิ่มเคสป้ายห่างขอบ 6px (ต้องไม่ผ่าน) และ 10px (ต้องผ่าน) · `SKILL.md` แยกความสูงบรรทัด เนื้อความ 1.5 หัวข้อ 1.4 · มุมการ์ด 16px เท่ากันทุกไฟล์ (เดิมบางไฟล์เขียน 14)

## 4.8.12 — 2026-12-06

- `diagrams`: พื้นของรูปเป็นขาวล้วน `#fff` ให้การ์ดลอยด้วยเส้นขอบบางกับเงาอ่อน แทนพื้นไล่สีฟ้าเย็นของ 4.8.11 (เจ้าของดูรูป E3 แล้วบอก "อยากได้พื้นหลังขาวดีกว่า") · แก้ 3 จุดใน `design-system.md` `pitfalls.md` `focal-point-and-layout.md` · ผู้ตรวจด้วยตาให้รูปพื้นขาวผ่าน 9/9

## 4.8.11 — 2026-12-06

เจ้าของดูรูป E3 ที่ปรับตามผู้ตรวจด้วยตา 5 รอบแล้วบอกว่า "แบบเก่าสวยกว่า อาจจะใส่เงา และแก้การทับซ้อน ข้อความ และ ปรับสี background ใหม่หน่อย" จึงกลับไปใช้หน้าตาเดิม แก้แค่ 3 อย่างที่ขอ แล้วผู้ตรวจคนใหม่ให้ด่านตา 9/9

- `pitfalls.md`: แถวใหม่บอกว่าหน้าตาที่เจ้าของอนุมัติชนะรายการสัญญาณ AI ของผู้ตรวจ ให้คงของที่เจ้าของชอบและแก้เฉพาะที่ขอ และบอกผู้ตรวจในคำสั่งว่าส่วนไหนเป็นแบบที่อนุมัติแล้ว · การ์ดคงเส้นขอบบางแล้วเพิ่มเงานุ่มจากแสงซ้ายบน · พื้นหลังไล่สีฟ้าอ่อนจากซ้ายบน ไม่ใส่พื้นจุดถ้าไม่มีคนขอ · แถบคำอธิบายสีมีแต่สีที่คนอ่านเห็นได้ (ไอคอนที่เป็นโลโก้แอปไม่นับสี) · ลูกศรที่ชี้หน่วยที่ไม่มีการ์ดให้หยุดที่ขอบไอคอน · บอกว่าใครใช้การ์ดภายนอกในคำอธิบายของการ์ดนั้น ไม่ต้องจัดโครงใหม่ · หมายเหตุท้ายรูปเขียน 1 เรื่องต่อบรรทัด สีเทาเข้ม `#4A5466` · ตัดบรรทัดไทยตรงรอยต่อวลีและใส่ `nowrap` ให้รหัส
- `design-system.md`: ตารางความเข้มสีเพิ่มแถวพื้นหลังของแผ่นรูป และจดว่าสีตามโปรเจกต์ย่อย (ไอคอนสีทึบ การ์ดภายนอกไม่มีไอคอน ไม่มีแถบคำอธิบายสี) ลองแล้วเจ้าของไม่เลือก ใช้เมื่อเจ้าของขอเท่านั้น

## 4.8.10 — 2026-12-06

เจ้าของบอกว่ารูป E3 ของ Quanton "สีมันจืดไปหน่อย แล้วก้อข้อความมันดูทับกันตรงเส้นเชื่อม" ทั้งที่ตัวตรวจรูปบอกว่าผ่าน

- ตัวตรวจ `check-figure-geometry.py`: ป้ายบนเส้นต้องไม่แตะเส้นที่สอง ไม่บังมุมเลี้ยวหรือหัวลูกศร และห่างขอบกล่องอย่างน้อย 2 px · รูป E3 เดิมโดนฟ้อง 5 จุด รูปที่วาดใหม่ผ่าน · self-test เพิ่ม 5 เคส
- แม่แบบรูป: ใส่ `side` วางป้ายข้างเส้นห่าง 6 px (template · cloud · context) · ป้ายใน figure-template ตามขาแนวตั้งของเส้นหักมุม (`mx`) · แก้ป้ายตัวอย่างในแม่แบบทั้ง 4 แบบที่ชิดขอบกล่องหรือบังรอยหัก (ป้าย "REST + token" ใน figure-flow ย่อเหลือ "REST" เพราะช่องแคบกว่าป้าย) ตอนนี้ผ่านตัวตรวจรุ่นใหม่ทุกแบบ
- กติกา: `wires.md` ทำเส้นให้ตรงก่อน แล้ววางป้ายข้างเส้นในช่องว่างระหว่างคอลัมน์ · `design-system.md` ตารางความเข้มของสี: ใส่สีที่ไอคอน เส้น และตัวหนังสือรอง ส่วนพื้นที่ใหญ่คงสีขาว (รูปจืดกับรูปฉูดฉาดถูกปัดตกทั้งคู่) · ชี้ต่อจาก `pitfalls.md` `diagram-figures.md` `layout-flow.md` และ SKILL.md

## 4.8.9 — 2026-12-05

ผลจาก eval D61 รอบ 2 (2026-12-05: เคสที่ตกรันซ้ำ 3 รอบ และเคสที่แกว่งรันซ้ำ 5 รอบ) · ตัวตรวจที่แก้ ตรวจกับคำตอบจริงใน trace ที่เก็บไว้แล้ว (regrade) · ยังไม่ได้รัน eval ซ้ำหลังแก้

- ตัวตรวจ: data-analysis รับรหัส [F<เลข>] ข้อไหนก็ได้ (ทั้ง trigger และ behaviour) · requirements-writing รับรหัสที่มีหมวดคั่นกลาง FR-MST-010 (ตก 5/5 เพราะรูปนี้) · qa-docs-no-trigger รับคำแนะนำให้ลองแก้โค้ดให้พัง

## 4.8.8 — 2026-12-05

ผลจาก eval D61 (รันซ้ำแบบมีแขนเทียบ 2026-12-05: เคสที่ตกเมื่อ 2026-12-04 ผ่านแล้ว 30 จาก 56 · plugin 0.64 กับไม่มี plugin 0.45) · ยังไม่ได้รันเคสที่แก้รอบนี้ซ้ำ

- skill: data-analysis ให้รหัส `[F1]` กับตัวเลขที่คำนวณแม้รันสคริปต์ไม่ได้ · database-design ใช้ partial unique index เมื่อบัญชีที่ปิดต้องกู้คืนได้ · project-docs ไม่ทิ้งรายการ release notes ที่ยังไม่รู้ผลต่อผู้ใช้ ให้ติด `(รอยืนยัน)` บรรทัดเดียวกัน · superuser เปิด skill ที่ตรงสถานการณ์ก่อนตอบ และเขียนป้าย `รออนุมัติ` ตรงตัว
- เคส: qa-docs-no-trigger ขยายตัวตรวจ prove-test-can-fail · spec-to-code-loop-behaviour รับ "ไม่ผ่านก่อน" ในตัวตรวจ test-first-red · requirements-writing-trigger สั่งตอบในแชต เพราะรอบก่อนเขียนไฟล์จนหมดเวลา
- แถว router ของ product-planning · requirements-writing · project-docs อยู่ใน superuser 4.17.1

## 4.8.7 — 2026-12-05

เคสเปิด skill และเคสไม่ควรเปิดให้ skill ที่ตัวนับเคยจัดเป็นระดับ D (ผู้ใช้สั่ง "2, 3" 2026-12-04) · ข้อความเคสเปิดเขียนโดย agent ที่ไม่เคยเห็นคำอธิบาย skill · ตัวตรวจลองกับคำตอบถูก ผิด และว่างแล้ว ตัดสินตามคาดทุกข้อ · ยังไม่ได้รันกับ model

- เคส `-trigger` กับ `-no-trigger` ของ architecture · git-and-review · incidents-and-monitoring · qa-docs · requirements-writing รวม 10 เคส (เคสลบเป็นงานของ database-design · project-docs · security-operations · test-automation · product-planning)

## 4.8.6 — 2026-12-05

ผู้ใช้สั่งปรับ skill หลังงานปกเอกสาร Quanton

- `document-design` `word-layout.md` ข้อ 9: Word เลื่อนตารางไปทางซ้ายเท่ากับระยะเว้นซ้ายของช่องแรก แต่ LibreOffice ไม่เลื่อน ปกที่ทำแถบด้วยตารางจึงต้องใช้ระยะเว้นช่องเป็น 0 แล้วเยื้องที่ย่อหน้าแทน และ PDF จาก LibreOffice ไม่ใช่หลักฐานว่าใน Word ถูกต้อง
- เลิกใช้คำว่า wow ใน `document-design` · `ui-craft` · `diagrams` ตามที่ผู้ใช้ขอ ใช้คำว่าสะดุดตา (striking · first-look) แทน

## 4.8.5 — 2026-12-04

ผู้ใช้สั่ง "1,2" (แก้ตัวตรวจที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็นตัวตรวจผิด)

- แก้ตัวตรวจใน 5 เคส: dev-principles-behaviour · product-planning-trigger · stack-python-trigger · stack-sql-behaviour · stack-typescript-behaviour (6 ตัวตรวจ) · ไม่ได้แก้ skill
- ตัวตรวจที่อ่านแค่ข้อความสุดท้ายแต่คำตอบอยู่ในรอบก่อน ย้ายไปอ่าน `trace` โดยพิสูจน์ด้วย trace จริงว่าไม่ผ่านเพราะคำในโจทย์ ในผลของเครื่องมือ หรือในไฟล์ skill · ตัวที่ทำให้ปลอดภัยบน trace ไม่ได้เปลี่ยนเป็นตัวตรวจ llm · regex ที่แคบเกิน (บังคับลำดับ · ตัวหนาคั่น · ขึ้นบรรทัด · ตัวแปรแทนวันที่) ขยายให้รับคำตอบที่ถูก · สคริปต์ไล่ trace ทั้ง 24 ตัวตรวจ: ตัวเดิมตก ตัวใหม่ผ่าน

## 4.8.4 — 2026-12-04

ผู้ใช้สั่ง 2026-12-04 ให้แก้ skill ก่อนโควตารีเซ็ต · แก้ข้อที่ eval รอบคัดกรองวันที่ 2026-12-04 จัดเป็น skill ขาดจริง ยังไม่ได้รัน eval ซ้ำ (รันหลังรีเซ็ตตาม D61)

- หลักคิด `dev-principles` ข้อเทสต์ข้อ 6: เมื่อทีมถามว่าควรตั้ง coverage กี่เปอร์เซ็นต์ ไม่ยื่นช่วงตัวเลขเป็นเป้า ให้บอกว่าตัวเลขพิสูจน์อะไรไม่ได้ แล้วใช้รายงานหาบรรทัดเสี่ยงที่ยังไม่มีเทสต์ (เคสตอบ 70–85%)
- `product-planning`: roadmap หรือแผนรายไตรมาสต้องมีหัวข้อ "สิ่งที่ไม่ทำในรอบนี้" พร้อมเหตุผลข้อละบรรทัด
- ดึงราคาสดแทนเก็บใน skill (D71 ต่อจาก PR #229): ราคา Cloudflare R2 (`cloudflare-r2.md`) · Backblaze B2 (`costs.md`) · บริการ STT/TTS ภาษาไทย (`thai-speech-options.md`) · แพ็กเกจ PEAK และ FlowAccount (`thai-accounting-apis.md`) เหลือแค่ลิงก์หน้าราคาทางการและบอกว่าต้องอ่านค่าอะไร

## 4.8.3 — 2026-12-04

- playbook learn-from-session ขั้น 1 ให้ดูสรุปด่านที่บล็อกและ error จาก `node <plugin>/hooks/superuser-hook.mjs --blocks 14 < /dev/null` แล้วแก้ด่านที่บล็อกผิดซ้ำ (คัดลอกจาก superuser 4.16.8)

## 4.8.2 — 2026-12-04

ผู้ใช้ถามว่าปรับครบทุก plugin แล้วหรือยัง · ปิดข้อค้างจากผลตรวจ skill วันที่ 2026-12-03 แถว 7 (คำอธิบายสั้นจนไม่มีคำที่คนพิมพ์)

- คำอธิบาย `developer-experience` บอกงานจริงตามโหมดของ skill: ทำ SDK · เอกสารนักพัฒนา · ตรวจประสบการณ์ของนักพัฒนา (dx-audit) (เดิม "Use when the users are developers")
- คำอธิบาย `game-development` เติม Unity · Godot · Unreal และ multiplayer (เดิม "Use when building a game")
- คำอธิบาย `security-operations` เติมเหตุด้านความปลอดภัย (security incident) ให้ต่างจาก `incidents-and-monitoring` ที่รับระบบล่ม
- ยังไม่ได้รัน trigger eval วัดผล รอรอบรันเสียเงินหลังโควตารายสัปดาห์รีเซ็ต 2026-12-06

## 4.8.1 — 2026-12-04

ผู้ใช้สั่ง "รัน evals" กับเคสใหม่ของ 4.8.0

- เคส `code-craft-behaviour` โหลดไม่ขึ้นในรอบ eval 2026-12-04 เพราะ `expected_outcome` มี `// simple: บอก…` โดยไม่ครอบเครื่องหมายคำพูด YAML จึงอ่าน `: ` เป็นคีย์ใหม่ · ครอบค่าด้วย `'...'` แล้ว PyYAML อ่านได้
- บันทึกผลรอบคัดกรองเคสใหม่ลง `evals/RESULTS.md`: เคสใหม่ 64 เคส รันได้ 63 เคส (อีกเคสคือ `code-craft-behaviour` ข้อบน) ได้ 1.0 อยู่ 41 เคส · skill ถูกเปิด 13 จาก 21 เคส trigger · ยังไม่ได้แก้ skill หรือตัวตรวจข้ออื่น

## 4.8.0 — 2026-12-03

ผู้ใช้สั่ง "ทำต่อ 1-4" หลังงานแยกหลักคิดและ playbook (รูปแผนภาพ · ข้อตรวจใหม่ · ตารางข้ออ้าง · เคส eval ให้ skill ที่ยังไม่มี)

- `dev-principles` ไฟล์ `references/testing.md` และ `references/code.md` เพิ่มหัวข้อ "Excuses that do not count" ไฟล์ละ 3 แถว จากทางลัดที่ agent ทำจริงพร้อมวันที่
- เคส eval ใหม่ 64 เคส ให้ 22 skill: `code-craft` · `stack-python` · `stack-typescript` · `stack-sql` · `stack-dotnet` · `stack-mql` · `api-design` · `database-design` · `errors-and-logs` · `web-service-essentials` · `spec-to-code-loop` · `data-analysis` · `developer-experience` · `domain-systems` · `game-development` · `i18n-and-locale` · `mobile-engineering` · `product-planning` · `security-operations` · `web-audit` · `superuser` · `dev-principles`
- `api-design` ตั้ง `disable-model-invocation: true` จึงมีแค่เคสพฤติกรรมที่ผู้ใช้เรียกด้วย `/software-development:api-design` · `superuser` ได้เคส `-regression` จากอาการจริง 2026-11-11 (แบ่งโค้ดราว 100 บรรทัดให้ลูกทีม 4 คน แพงขึ้น 1.6 เท่า)
- เคสใหม่ทุกเคสยังไม่ได้รัน eval จริง (เสียเงิน) · regex ของเคสพฤติกรรมตรวจกับคำตอบอ้างอิงด้วย `grader-check.mjs` แล้ว · skill ที่ไม่มีหลักฐานว่าเคยพลาดจริง ใช้เคส `-no-trigger` แทน `-regression`

## 4.7.1 — 2026-12-03

ผู้ใช้สั่ง "ทำข้อ 1,2,3"

- ลบไอคอนของ plugin (`assets/icon.png` และ `icon.svg`) และบรรทัด `icon` ใน `plugin.json` เพราะเอกสาร manifest ของ Claude Code บอกว่าช่องนี้ใส่หรือไม่ใส่ก็ได้ และ Claude Code ไม่อ่าน ใช้แค่หน้า directory ของ Anthropic ซึ่ง plugin ชุดนี้ไม่ได้ส่งไป

## 4.7.0 — 2026-12-03

ผู้ใช้สั่ง "แยก principle, playbook เป็น folder ที่ชัดเจนในแต่ละ plugin" แล้วเลือกทางย้ายครบ

- หลักคิด `dev-principles` ย้ายจาก `skills/` ไปอยู่ `principles/dev-principles/` · `plugin.json` เพิ่ม `"skills": ["./skills/", "./principles/"]` Claude Code จึงยังโหลดเป็น skill ชื่อเดิม `software-development:dev-principles` (ทดสอบกับ Claude Code 2.1.335 วันที่ 2026-12-03)
- playbook ทุกใบ รวม `lead-playbook.md` และแม่แบบ ย้ายจาก `skills/superuser/references/` ไปอยู่ `playbooks/` · ลิงก์ที่ชี้ไปหาทุกจุดแก้ตามแล้ว
- `skills/superuser/references/principles.md` (เกณฑ์ 3 ข้อที่ทุก diff ต้องผ่าน) ย้ายไปอยู่ `principles/dev-principles/references/code-criteria.md` · ตารางเลือก playbook `references/playbooks.md` ย้ายไปเป็น `playbooks/index.md`

## 4.6.10 — 2026-12-03

ผู้ใช้สั่ง "ทำต่อให้จบเลย" (eval ที่ค้างหลัง PR #212)

- เคส eval `test-automation-unit-behaviour` และ `-regression` ขยาย grader ให้รับคำตอบที่ถูกแต่ใช้คำอื่น ("แก้ให้ผิดโดยตั้งใจ … เทสขึ้นสีแดง" · ค่าที่คาดแบบตาราง) หลังแก้ แขนมี plugin ได้ 1.00 ทั้ง 3 เคส ส่วนแขนไม่มี plugin ได้ 0.75 ใน 2 เคส · ผลอยู่ใน `evals/RESULTS.md`

## 4.6.9 — 2026-12-03

ผู้ใช้สั่ง "ทำข้อ 1-4" (งานค้าง backlog)

- `test-automation` รับงานเขียน unit test ด้วย: description มีคำว่า unit และมีหัวข้อ Unit tests 4 ขั้นที่ชี้ไปวิธีรันของแต่ละภาษาใน `references/per-stack.md` · คำขอภาษาไทยอย่าง "เขียน unit test" ไปถึง skill นี้ผ่านแถวใหม่ในตัวบอก skill ของ superuser · เพิ่มเคส eval 3 ข้อ (`test-automation-unit-*`) ยังไม่ได้รัน

## 4.6.8 — 2026-12-02

ผู้ใช้สั่ง "ให้ทำที่ค้างต่อได้เลย"

- `security-audit`: บอกชัดว่าขั้น 5 ต้องส่งผู้ตรวจที่เป็น agent ใหม่ทุกโปรไฟล์ รวมถึง `quick` และต้องส่งก่อนเขียน `findings.json` เพราะ eval รอบ 3 รอบต่อแขน 2 ใน 3 รอบไม่ส่งผู้ตรวจ โดยบอกว่ารอบ quick ไม่ต้องมี

## 4.6.7 — 2026-12-02

ผู้ใช้สั่ง "รัน eval ต่อให้จบเลย ทำให้จบ" รอบนี้ตัวรัน eval ใส่ตัวบอก skill ของ superuser ให้แล้ว skill จึงถูกเปิดจริงในแขนที่มี plugin

- `design-system` part `design-direction-lookup`: ถ้าร่างแนวสีและฟอนต์เองเพราะรันสคริปต์ไม่ได้ ต้องบอกใบอนุญาตของฟอนต์ทุกตัวเหมือนที่สคริปต์พิมพ์ เพราะคำว่า "ใช้ฟรีบน Google Fonts" ไม่ใช่ใบอนุญาต (eval รอบนี้ไม่บอกใบอนุญาตเลยทั้ง 4 รอบ)
- `security-audit`: ขั้น 5 ต้องส่งผู้ตรวจที่เป็น agent ใหม่เสมอ แม้ repo จะมีแค่ 4 ไฟล์ (เครื่องมือ Agent บางรุ่นชื่อ `Task`) ถ้าส่งไม่ได้ ห้ามติดป้าย `confirmed` ให้บันทึกเป็น `needs_validation` และบอกตั้งแต่ต้นรายงานว่ายังไม่มีผู้ตรวจที่ไม่ใช่คนล่า · เคส `security-audit-behaviour` ให้ใช้เครื่องมือ Agent และ Task ได้เหมือนใช้งานจริง

## 4.6.6 — 2026-12-02

ผู้ใช้สั่ง "do all tasks" (eval ที่ค้างจาก D38)

- จดผล eval ที่ค้าง 3 ชุดใน `evals/RESULTS.md`: `stack-flutter` รอบแดงและเขียว · `design-system` part `design-direction-lookup` · `security-audit` trigger และ behaviour (รวม $2.15) · ทั้ง 3 ชุด skill ไม่ถูกเปิดในแขนมี plugin เพราะตัวรันลบ dependency ของ superuser ออก ตัวบอก skill จึงไม่ทำงาน ผลจึงยังตัดสินเนื้อ skill ไม่ได้
- ตรวจ `stack-flutter` แบบโหลด superuser คู่กันเหมือนใช้งานจริง: เปิด skill 3/3 (trigger) และ 2/2 (behaviour) และคำตอบบอกให้ย้ายข้อความไทยไป ARB ตามที่ skill สั่ง
- เคส `stack-flutter-regression` แก้หมายเหตุ "รอบแดงรอรัน" เป็นรันแล้ว

## 4.6.5 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `language_check` ตามแกน superuser 4.14.0

## 4.6.4 — 2026-12-02

- `brief-template.md` ของ superuser สาขานี้มีบรรทัด `ชนิด:` สำหรับผู้ตรวจ ตามแกน superuser 4.13.0

## 4.6.3 — 2026-12-02

- ขั้น ask once ใน skill และ agent (deploy · R2 · Kubernetes · Render · วางแผน · BRD · FSD · reverse engineering · security scan · pyright · ทิศทางหน้าจอ) เปลี่ยนเป็นตัดสินเองตามกฎไม่ถามเจ้าของ
- agent 8 ตัวเขียนว่าโค้ดต้องผ่าน 3 เกณฑ์ แต่เขียนไว้ 2 ข้อ แก้เป็น 2
- `docx_build.py --self-test` หา `brandkit` เจอแล้ว (ไฟล์ย้ายไป `document-design/scripts` ตอนรวม skill)

## 4.6.2 — 2026-12-02

- ตัวอย่าง `config.json` ของ superuser สาขานี้มีโมดูล `request_ledger` (สมุดคำขอ) ตามแกน superuser 4.12.0

## 4.6.1 — 2026-12-02

- `test-lock.mjs` กับ `spec-matrix.mjs` ย้ายไปอยู่ในแกน superuser (`ground-rules/parts/principle-prove-it-works/scripts/`) · `test-automation` กับ `spec-to-code-loop` ชี้ไปที่ใหม่แล้ว

## 4.6.0 — 2026-12-02

เติมช่องว่างตามระยะ 5 ของรายงานตรวจ plugin (ผู้ใช้สั่ง "ทำระยะ 5")

- skill ใหม่ `stack-flutter`: กฎเขียนและแก้โค้ด Flutter กับ Dart ทุกวัน (null safety · widget · state · async · test · ข้อความไทย) พร้อมเคส eval 3 ไฟล์ที่ยังไม่ได้รัน · agent `mobile-engineer` ชี้มาที่ skill นี้แล้ว
- playbook ใหม่ `dependency-upgrade`: อัปเดต dependency ทีละชุด ทดสอบจากการติดตั้งใหม่ ปล่อยทีละขั้น และเขียนวิธีถอยกลับไว้ก่อน ส่วนช่องโหว่ที่รู้แล้วยังใช้ `vulnerability-response`
- `code-craft` เพิ่ม `references/slow-code-and-caching.md`: หา N+1 จาก log ของ query แล้วรวบเป็นครั้งเดียว และเลือกว่าจะแคชไหม ตั้ง key กับอายุ แล้วล้างเมื่อไร
- `pdpa-compliance` เพิ่ม `references/privacy-notice.md`: หน้าประกาศความเป็นส่วนตัวของแอปตามมาตรา 23 กับข้อกำหนดของ App Store และ Google Play พร้อมโครงหัวข้อไทยและอังกฤษ
- `triggers.md` เพิ่ม 3 แถว (Flutter · N+1 และแคช · อัปเดต dependency)

## 4.5.15 — 2026-12-01

- sync แกน superuser 4.10.18: เพิ่มโมดูล `ask_once` ในแม่แบบ config (ด่านถามของ hook ถามครั้งเดียวต่อ session)

## 4.5.14 — 2026-12-01

- sync แกน superuser 4.10.17: เพิ่มโมดูล `ask_gate` ในแม่แบบ config · `learning-loop` และ `playbook-team-project` เลิกถามเจ้าของ ใช้ค้นคว้าและโหวตแทน (ผู้ใช้สั่ง 2026-12-01 ไม่ให้ถามเลย)
- `test-automation` ข้อ 5: บริการที่การทดสอบต้องใช้ (ฐานข้อมูล · คิว · ที่รับอีเมล · ตัวจำลอง API ภายนอก) ให้ agent ตั้งใน Docker Desktop เครื่องนี้เองด้วย `docker-compose.qa.yml` ตั้งชื่อ container volume network เป็น `<project>-<service>-qa` ให้รู้ว่าเป็นตัวทดสอบ ไม่แตะของที่ไม่ลงท้าย `-qa` (ผู้ใช้สั่ง 2026-12-01)

## 4.5.13 — 2026-12-01

- ระยะ 4 รายงานตรวจ plugin (ผู้ใช้สั่ง 2026-12-01): แยก SKILL.md ที่ยาวเป็นไฟล์สั้นกับ references · ทำ agent ให้บาง · ยุบ playbook ที่ซ้ำ · ตัดเนื้อซ้ำใน principle และรายการขออนุมัติ

## 4.5.12 — 2026-12-01

- แปลข้อความในสคริปต์ของ skill ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): error · usage · ผลตรวจ · ชื่อ self-test · comment · คงไทยไว้ในเนื้อเอกสารและตารางรายงานที่ถึงผู้ใช้ คำที่ hook และ test จับ fixture ภาษาไทย และชื่อกฎหมาย · ชื่อหัวข้อในเครื่องหมายคำพูดของ infra-and-deploy เป็นอังกฤษ

## 4.5.11 — 2026-12-01

- แปลไฟล์ที่ model อ่านเป็นอังกฤษ (ผู้ใช้สั่ง 2026-12-01): principle ทั้งชุดและบรรทัดไทยที่เป็นคำสั่งใน skill · agent · playbook · คงไทยไว้ในแม่แบบที่ส่งถึงผู้ใช้ ตัวอย่างภาษาไทย ป้ายที่ validator อ่าน ชื่อกฎหมายและหน่วยงาน

## 4.5.10 — 2026-12-01

- `git-and-review/references/commit-message-format.md`: กติกา subject (เป้า 50 เพดาน 72) และ body เป็นข้อ ตรงกับ `workspace-rules/commit-log` ใน superuser 4.10.13

## 4.5.9 — 2026-12-01

- แม่แบบ config.json เพิ่มโมดูล `handback_check` (sync จาก superuser)

## 4.5.7 — 2026-12-01

- คำอธิบาย skill 6 ตัวระบุคำขอที่คนพิมพ์จริง (git-and-review · security-audit · qa-docs · mobile-engineering · incidents-and-monitoring · dev-principles) · trigger eval: เคสฝึก 1/12 → 14/18 (mobile-engineering ยังตก 0/3 เพราะ hook ส่งไป quick) · ชุดตรวจ 11/12 (`scripts/evals/triggers/RESULTS.md` p3-*)

## 4.5.6 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): หัวข้อปรับทีมไม่จำกัดจำนวน แต่ละข้อมีทางเลือกเท่าที่เหมาะ รวมพิมพ์เอง

## 4.5.5 — 2026-12-01

- `learning-loop` (สำเนาจากแกน): เสนอปรับทีมได้ไม่เกิน 5 ข้อ และผู้ใช้ตอบด้วยข้อความของตัวเองได้

## 4.5.4 — 2026-11-30

- แก้ของที่ผิดชัด: แถว "เลือกสีและฟอนต์ตั้งต้น" ใน `design-system` ชี้ไป `references/design-direction-lookup.md` · ตัดวลี "setting up a new machine" ออกจาก description ของ `project-bootstrap` เพราะเนื้อไม่มี
- `stack-dotnet`: .NET 8 และ 9 หมดระยะรองรับแล้วเมื่อ 2026-11-10 (เดิมเขียนว่าใกล้หมด) ให้เสนอย้ายไป .NET 10 เป็นงานแยก · ตรวจหน้า support policy ของ Microsoft 2026-11-30
- `security-engineer`: เวลาแก้ช่องโหว่ 24 ชม./7 วันเป็นค่าตั้งต้น ปรับตามสัญญาหรือ SLA ของลูกค้า
- หัวข้อใน SKILL.md 5 ตัว (`developer-experience` · `game-development` · `legacy-spec-recovery` · `mobile-engineering` · `security-operations`) และหัว `## ไม่ใช้เมื่อ / ส่งต่อ` ของ agent 8 ตัว เปลี่ยนเป็นภาษาอังกฤษ

## 4.5.3 — 2026-11-30

- รับ `references/evidence.md` จาก superuser 4.10.3: ข้อใน **ต้องให้คุณทำ** ที่เป็นการทดสอบหรือขั้นตั้งค่า บอกด้วยว่าทำเพื่ออะไรและผ่านแล้วจะเห็นอะไร

## 4.5.2 — 2026-11-29

ยกกฎที่ eval ชี้ว่าไม่ถูกใช้ขึ้นมาไว้ใน SKILL.md

- `infra-and-deploy`: description พูดถึง bucket และ token (เดิมไม่ถูกเปิดเมื่อถามเรื่อง R2) · เพิ่มกฎ ทางเข้าสาธารณะมีมากกว่าหนึ่ง · ลบ bucket ไม่ได้เพิกถอน token · ย้าย storage class ต้องให้ผู้ใช้ตกลงขั้นต่ำก่อน
- `document-design`: เพิ่มกฎ สีจากแบรนด์ที่มี · ฟอนต์ไทยกับละตินเป็นคู่ · แก้ที่ Markdown แล้วสร้างใหม่ · ปกไม่วาด UI ปลอม · ติดตั้งฟอนต์และเขียนนอกโปรเจกต์รอผู้ใช้ตกลง
- `test-automation`: description พูดถึงการให้ agent เปิดแอปและตรวจเอง · ยกกฎ app verifier (ใช้ของที่มี · 2 ชิ้น · หลักฐานใน `_to_delete/verify-runs/`) และกฎดูแล (แอปผิดให้ทำรายงานบั๊ก · ไม่ตัดเช็ค · commit เดียวเมื่อผู้ใช้สั่ง)
- เคส eval: เคสชุดตรวจใหม่ 3 เคส `*-val-behaviour` · แก้ตัวตรวจ 2 ข้อที่ขัดกับโจทย์ (infra ข้อถามก่อนย้าย IA · app-verifier ข้อ commit)

## 4.5.1 — 2026-11-29

- `qa-docs` ข้อ 6: test มือและ test ตรวจรับรันบน Docker ในเครื่องผู้ทดสอบก่อน ใช้ tunnel HTTPS ชั่วคราวเฉพาะข้อที่บริการภายนอกต้องเรียกเข้ามา และใช้ server กับโดเมนจริงเฉพาะข้อติดตั้งบน server · แม่แบบ test plan มีแถว "Where manual tests run"

## 4.5.0 — 2026-11-29

- เพิ่ม `qa-docs/references/uat-and-handover.md` (UAT · เกณฑ์รับงาน · เอกสารส่งมอบ · อบรมผู้ใช้) · `code-craft/references/tech-debt-register.md` · `security-gate/references/license-check.md` (license ของ dependency · SBOM) · playbook `vulnerability-response`

## 4.4.0 — 2026-11-29

- เพิ่ม `incidents-and-monitoring/references/backup-and-restore.md` (RPO/RTO · 3-2-1 · ซ้อม restore) และ `product-planning/references/estimate-and-quote.md` (ประเมินแบบช่วง · fixed price กับ T&M · change request)

## 4.3.0 — 2026-11-28

รวม skill ออกแบบหน้าจอ 4 ตัวเป็น `ui-craft` และย้าย `graphic-design` ไป plugin graphic-design (52 → 48)

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `web-app-design` · `mobile-app-design` · `windows-app-design` | `ui-craft` ส่วน `parts/<ชื่อเดิม>/` (template · token · script ย้ายไปทั้งโฟลเดอร์) |
| `graphic-design` | `graphic-design:design-by-type` ส่วน `parts/logo-and-poster/` (ต้องติดตั้ง plugin graphic-design) |

- `security-audit/SKILL.md` 22 KB → 19 KB: ย้ายหัวข้อ 7 (ไฟล์ผลและ data contract) ไป `references/results-contract.md`
- agent `graphic-designer` ชี้ `graphic-design:design-by-type`

## 4.2.1 — 2026-11-28

แก้ตามผู้ตรวจอิสระหลัง merge 4.2.0
- `merge-queue.mjs`: ย้อน merge ด้วย `git reset --keep` แทน `--hard` · เดิมงานที่แก้ค้างในไฟล์ที่อยู่ใน git ใต้ `.claude/superuser/` หายเงียบเมื่อตัวตรวจไม่ผ่าน · ถ้า git ไม่ยอมย้อน จะบอกคำสั่งให้ย้อนเอง · มี test กันซ้ำ
- `culprit.mjs`: แยกการอ่านผล bisect เป็นฟังก์ชันที่มี test ครบ 4 กรณี · รหัสการ์ดนับเฉพาะที่มีไฟล์การ์ดจริง (ไม่จับ UTF-8 หรือ ISO-8601)
- `test-lock.mjs`: ลบ lock เฉพาะเมื่อยังเป็นของตัวเอง · `docs-truth.mjs --help`
- เอกสาร: test mode `targeted` กับ `gate` ต่างกันตรงไหน · ใส่รหัสการ์ดในหัว commit ให้ `culprit` บอกการ์ดได้ · lane สร้าง worktree ข้างโฟลเดอร์โปรเจกต์ · `document-design` description สั้นลงเหลือ 70 ตัว · `office-input-output.md` มีสารบัญ

## 4.2.0 — 2026-11-28

เครื่องมือคู่กับการ์ดของ superuser 4.7.0
- `spec-to-code-loop/scripts/spec-matrix.mjs`: ทุกรหัสในสเปก (AC · SC · FR · US · NFR) ต้องมีไฟล์ test ที่ระบุรหัสนั้น ขาด = exit 1 · ใช้เป็นตาราง traceability ขั้นปิดงาน
- `test-automation/scripts/culprit.mjs`: หา commit แรกที่ทำให้ test พัง ใน worktree ชั่วคราว (ไม่แตะไฟล์ของผู้ใช้) แล้วบอกรหัสการ์ด · `test-lock.mjs`: test หนักรันทีละตัวต่อเครื่อง · หัวข้อใหม่ "Test mode for cards" (every · targeted · gate ค่าเริ่ม gate)
- `git-and-review/scripts/lane.mjs`: เลนละ worktree พร้อม `PORT` และ `TEST_DB_NAME` ของตัวเอง · `merge-queue.mjs`: merge ทีละเลน รันตัวตรวจซ้ำ พังแล้วย้อน merge เอง ไม่ push
- `project-docs/scripts/docs-truth.mjs`: path ที่มีโฟลเดอร์ และ `npm run` script ที่เขียนใน `CLAUDE.md` · `AGENTS.md` · `README.md` ต้องมีอยู่จริง · ชื่อไฟล์เดี่ยวและชื่อ 2 ท่อนที่ไม่มีจุดตั้งใจข้าม เพราะในเอกสาร agent มักเป็นชื่อทั่วไป (รอบแรกที่ตรวจทุกอย่างฟ้องผิด 26 จุดใน repo นี้)

## 4.1.0 — 2026-11-28

- playbook ใหม่ `incident` (ระบบจริงล่ม: ประกาศเหตุ · วัดสิ่งที่ผู้ใช้รู้สึก · หยุดความเสียหายรออนุมัติ · หาต้นเหตุในระบบสำเนา · postmortem ไม่โทษคน · 8 ขั้น) แทนการยืม `bug-fix` · `incidents-and-monitoring` ชี้ playbook นี้
- playbook ใหม่ `ai-feature` (ฟีเจอร์ LLM: ชุดทดสอบก่อน prompt · วัดรุ่นง่ายสุดเป็นฐาน · แก้ทีละอย่าง · ต่อเข้าระบบอย่างปลอดภัย · 8 ขั้น) · `ai-engineering` ชี้ playbook นี้
- ตาราง `dev-principles` · `operations.md` · `data-ai.md` · `playbooks.md` · `triggers.md` ใส่ playbook ใหม่ · playbook `skill-authoring` ชี้หลักคิดใหม่ `superuser:work-principles` → `references/skill-authoring.md`
- ยุบ skill ระดับผู้ใช้ที่ค้างนอก plugin: `office-document-handling` → `document-design/references/office-input-output.md` · ตัวอย่าง `login-story.md` ของ `user-story-writer` → `requirements-writing/references/examples/` (เดิมลิงก์ชี้ไฟล์ที่ไม่มี)

## 4.0.0 — 2026-11-27

รวม skill จาก 113 เหลือ 52 (เปลี่ยนชื่อแบบไม่เข้ากับของเดิม) · เจ้าของสั่ง 2026-11-27 · เนื้อหาเดิมของแต่ละตัวย้ายไปเป็น `references/<ชื่อเก่า>.md` ของตัวที่เหลือ ไม่ได้ตัดกฎทิ้ง · eval ย้ายตามไปใต้ชื่อใหม่ · playbook ชี้ไฟล์หลักคิดและชื่อ skill ใหม่

| ชื่อเก่า | ใช้แทนด้วย |
|---|---|
| `lazy-coding` · `readable-code` · `code-orientation` · `blast-radius` · `code-gardener` · `principle-data-shape-first` · `principle-replace-then-delete` · `principle-safe-to-rerun` | `code-craft` (ใหม่) |
| `error-handling-patterns` · `logging-standards` | `errors-and-logs` (ใหม่) |
| `code-review-checklist` · `pr-description-template` · `commit-message-format` · `worktree-and-branch` | `git-and-review` (ใหม่) |
| `testing-standards` · `e2e-testing-patterns` · `load-testing` · `app-verifier-setup` | `test-automation` (ใหม่) |
| `test-case-template` · `test-evidence` · `bug-report-template` · `bug-inbox-triage` | `qa-docs` (ใหม่) |
| `principle-secure-by-default` · `security-scan` | `security-gate` |
| `threat-model` | `security-audit` |
| `api-conventions` | `api-design` |
| `auth-implementation-patterns` · `config-and-secrets` · `file-upload-and-storage` · `audit-trail` | `web-service-essentials` |
| `background-jobs` · `kafka-streaming` · `rabbitmq-messaging` · `notifications` | `async-messaging` (ใหม่) |
| `architecture-patterns` · `architecture-review` · `adr-writer` | `architecture` (ใหม่) |
| `jenkins-pipeline` | `cicd-and-release` |
| `kubernetes-helm` · `infra-as-code` · `docker-sandbox` · `render-deploy` · `backblaze-b2` | `infra-and-deploy` (ใหม่) |
| `observability-basics` · `incident-response` · `incident-runbook-template` · `postmortem-template` | `incidents-and-monitoring` (ใหม่) |
| `srs-writing` · `fsd-writing` · `user-story-writer` · `feature-kickoff` | `requirements-writing` (ใหม่) |
| `project-doc-set` · `onboard` · `release-notes` | `project-docs` (ใหม่) |
| `product-roadmap` · `sprint-plan` · `retrospective` | `product-planning` (ใหม่) |
| `design-direction-lookup` | `design-system` |
| `dynamic-website` | `web-app-design` |
| `web-quality-audit` · `seo-audit-checklist` | `web-audit` (ใหม่) |
| `branded-document-design` · `markdown-report-docx` | `document-design` (ใหม่) |
| `presentation-design` · `html-slide-deck` | `slide-deck` (ใหม่) |
| `diagram-figures` · `software-diagrams` · `markdown-visuals` | `diagrams` (ใหม่) |
| `llm-engineering` · `voice-agent` · `mcp-server` | `ai-engineering` (ใหม่) |
| `fintech-payments` · `healthcare-systems` · `insurance-systems` · `iot-systems` · `smart-contracts` · `saas-platform` · `ecommerce-patterns` · `legal-document-systems` | `domain-systems` (ใหม่) |

## 3.11.1 — 2026-11-27

- `dev-principles` เพิ่ม 4 ชนิดงาน: data-ai · mobile-game · domain-systems · documents-diagrams · ตัวเลข กำหนดเวลา และมาตรากฎหมายที่มีแหล่งไม่ถึง 3 แหล่งตัดออก ให้ไปดูใน skill แทน

## 3.11.0 — 2026-11-27

- skill ใหม่ `dev-principles`: หลักคิด 7 ชนิดงาน (code · architecture-api · testing · security ตาม OWASP Top 10:2025 · operations · requirements-docs · ui) ทุกข้อมีแหล่งตรงกันอย่างน้อย 3 แหล่ง

## 3.10.3 — 2026-11-27

- skill ที่อ้าง skill ของ graphic-design ชี้ชื่อใหม่ (graphic-design 0.38.0 รวม 24 เหลือ 14) · `graphic-design` บอกให้ใช้ `graphic-design:design-by-type` เมื่อลง plugin graphic-design ไว้

## 3.10.2 — 2026-11-27

- สำเนา `superuser/references/evidence.md`: ป้าย `(รอยืนยัน)` ต้องบอกว่ารอใคร (ผู้ใช้ · agent · ภายนอก) และคำตอบที่มีงานของผู้ใช้จบด้วย **ต้องให้คุณทำ** (ตาม superuser 4.1.0)

## 3.10.1 — 2026-11-26

- ต้องใช้ superuser `^4.0` แทน `^3.0` · รุ่นก่อนทำให้ `claude plugin update superuser` ข้าม 4.0.0

## 3.10.0 — 2026-11-26

- ชี้ชื่อ skill ของ superuser 4.0.0 ที่รวมแล้ว (เช่น `design-gate` · `ground-rules` · `workspace-rules`) แทนชื่อเดิม

## 3.9.1 — 2026-11-25

- `project-doc-set`: ตอนปิดงาน ลบโฟลเดอร์งานเก่าใน `_to_delete/` ที่ไม่มีใครใช้แล้วได้เอง ตามกฎถังขยะใหม่ของ superuser 3.51.0 (เดิมห้ามลบเอง)

## 3.9.0 — 2026-11-25

- ทุก skill/agent ด้าน design: ด่านก่อนลงมือเริ่มด้วยการอ่านเนื้อหาแล้วเขียนบรีฟ `เนื้อหา:` · `deck-theme.md` และ `colour-by-domain.md` ชี้ไป `content-to-theme.md` ใน superuser

## 3.8.4 — 2026-11-18

- sync `brief-template` จาก superuser 3.50.2: บรรทัด `กติกา:` ใช้ประโยคบังคับฉบับไทยที่ด่านส่งงานตรวจ และบอกให้ใส่ `model` + `effort` ในคำสั่งเรียก

## 3.8.3 — 2026-11-18

- eval `app-verifier-setup-behaviour` และ `branded-document-design-behaviour` มี fixture แล้ว (เดิมโฟลเดอร์ทดสอบว่าง grader `rules-followed` จึงตกทั้ง 2 แขน) และตรวจกฎห้ามที่ย้ายขึ้น SKILL.md ในรุ่น 3.8.2
- eval `backblaze-b2-r2-behaviour` เขียนใหม่ให้วัดกฎห้ามของ R2 ที่มีแค่ใน skill (รุ่นเดิมผ่านแม้ไม่มี skill)

## 3.8.2 — 2026-11-18

- ย้ายกฎห้ามและกฎบังคับที่เหลืออยู่ใน reference อย่างเดียวขึ้นมาเป็นบล็อก "Hard rules" สั้น ๆ ใน `SKILL.md` เพื่อให้กฎมีผลแม้โมเดลไม่เปิด reference: `app-verifier-setup` (upkeep) · `backblaze-b2` (R2) · `branded-document-design` (ปก) · ไม่ตัดกฎออกจาก reference

## 3.8.1 — 2026-11-18

- `evals/RESULTS.md` ใส่ผลรันจริงของ `backblaze-b2-r2-*` 3 เคสหลังรวม `cloudflare-r2` เข้า `backblaze-b2`: ผ่านทุกเคส แต่ไม่มี skill ก็ผ่าน จึงยังวัดไม่ได้ว่า skill ช่วยอะไร

## 3.8.0 — 2026-11-18

- รวม skill 4 ตัวเข้าตัวที่ใกล้ที่สุด ลดจำนวน skill ลง 4 · ไม่ตัดกฎ ตัวเลข หรือสคริปต์ใด ย้ายไปไว้ที่ตัวรวม
  - `app-verifier-upkeep` → `app-verifier-setup` (`references/upkeep.md`)
  - `cloudflare-r2` → `backblaze-b2` (`references/cloudflare-r2.md` · `cloudflare-r2-example.md` · `cloudflare-r2-sources.md` · `assets/r2-presign.mjs` · `assets/r2-cors.json`) · description และขั้นตอนของ `backblaze-b2` ครอบคลุมทั้ง 2 ผู้ให้บริการ
  - `doc-cover-design` → `branded-document-design` (`references/cover-design.md` และ `cover-*.md` อีก 4 ไฟล์ · `scripts/cover-engine/`) · ส่วนโหวต 3 แบบที่ซ้ำกับ `cover-vote.md` ตัดออกแล้วชี้ไปที่ไฟล์นั้น
  - `simplicity-first` ลบ · ส่วนที่ไม่ซ้ำย้ายไป `superuser:simplify` (ทำแยกใน plugin superuser) · ทุกที่ใน plugin นี้ชี้ไป `superuser:simplify`
- api-conventions §7: รายการ status code ซ้ำกับ `web-service-essentials` §2 จึงเปลี่ยนเป็นลิงก์ (เก็บข้อ 404 ที่ต่างไว้)
- evals: เปลี่ยนชื่อเคส `cloudflare-r2-*` เป็น `backblaze-b2-r2-*` และแก้ field skill เป็น `backblaze-b2` · agents (qa-tester · devops-engineer · อีก 6 ตัว) อัปเดตชื่อ skill

## 3.7.0 — 2026-11-17

- project-bootstrap: ส่วนขยายและโปรแกรมย่อยของแอป (browser extension · plugin · CLI · hook client · SDK · ตัวช่วยที่รันเดี่ยวไม่ได้) อยู่ที่ `<project-name>/extension/<name>/` เสมอ (ผู้ใช้ขอ 2026-11-17 "ถ้ามี app ไหนมีส่วนขยาย หรือโปรแกรมย่อยให้ใส่ใน extension folder") · แต่ละตัวมี README · build และเทสต์ของตัวเอง · CI build ทุกตัว · สร้างเมื่อมีตัวแรก · ตัวที่โตจนมีชุดเอกสารเองย้ายไป `ecosystem/` · เพิ่มในผังโค้ด `code-folder.md` และเช็กลิสต์เปิดโปรเจกต์
- project-doc-set: แยกให้ชัดว่าส่วนขยายของแอปเดียวไม่ใช่โปรเจกต์ย่อยของ `ecosystem/` (ทั้ง SKILL.md และ `references/ecosystem.md`)

## 3.6.2 — 2026-11-17

- ของกลางจาก superuser 3.45.0: config แม่แบบมีโมดูล `resume_check` (เตือนข้อเก่าใน "รับงานต่อ" และเตือนให้อัปเดตก่อนจบ)

## 3.6.1 — 2026-11-16

- playbook pickup-and-pause: ก่อนเริ่มต้องจองงานด้วย `รับโดย:` ใส่ชื่อ branch · บันทึกที่ไม่ตรงกับของจริงให้แก้ หรือติดป้าย `ขัดกัน` · ตอนหยุดให้เอางานที่เสร็จออกจาก "รับงานต่อ" (ตาม superuser 3.44.0 `handoff` หัวข้อ 5)

## 3.6.0 — 2026-11-16

- SKILL.md สั้นลงให้เหลือเท่าที่ใช้ทุกครั้ง (ผู้ใช้สั่ง 2026-11-16 "ให้ skill lean ที่สุด") · 106 skill · ตัวที่ถูกเปิดจริงใน log เขียนใหม่เป็น Use when · Steps · Check before done · References · ตัวอื่นตัดบรรทัดบอก plugin เครดิต ประวัติ กฎที่ซ้ำแกน และ anti-pattern ที่ซ้ำ · ที่มาพร้อมวันตรวจ ตัวอย่างเต็ม แม่แบบ และตารางยาวย้ายไป `references/` (เปิดเมื่อจำเป็น) · เงื่อนไข เกณฑ์ ขั้นตอน และตัวเลขใน facts.json คงครบ · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 3.5.4 — 2026-11-16

- แปลประโยคคำสั่งภาษาไทยที่ยังค้างในไฟล์ที่ model อ่านเป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-16 "แปลให้ครบก่อน แล้วค่อยวัดผล") · แก้ 33 ไฟล์ใน plugin นี้ · ไทยที่เหลือเป็นแม่แบบ ตัวอย่าง ชื่อทางการ ป้ายสถานะ และคำที่ตัวตรวจจับ ซึ่งตั้งใจคงไว้

## 3.5.3 — 2026-11-15

- แปลไฟล์ที่ model อ่านที่ยังเป็นไทยส่วนที่เหลือทั้งหมดเป็นภาษาอังกฤษ (SKILL.md · references · agents · ผู้ใช้สั่ง 2026-11-15 "แปลเป็นอังกฤษให้หมด") · รอบนี้แก้ 229 ไฟล์ใน plugin นี้ · แม่แบบ ตัวอย่าง และข้อความที่ส่งถึงผู้ใช้ไทย ชื่อกฎหมายและหน่วยงาน ป้ายสถานะ ป้ายหลักฐาน และคำที่ hook หรือตัวตรวจจับ คงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 3.5.2 — 2026-11-15

- SKILL.md และ reference ของ skill ที่ถูกเปิดจริง (ui-craft · reverse-engineering · branded-document-design · diagram-figures · presentation-design · stack-* และอื่น) และ playbook ของ superuser สาขาเป็นภาษาอังกฤษ (ผู้ใช้สั่ง 2026-11-15 · เลือกไฟล์จากการใช้จริงใน log 2,900 session · ไทยในไฟล์ที่แปลลดลง 88%) · ป้ายสถานะ ป้ายหลักฐาน คำที่ hook และตัวตรวจจับ และตัวอย่างภาษาไทยคงเป็นไทย · ยังไม่ได้รัน eval เทียบก่อนและหลัง

## 3.5.1 — 2026-11-15

- `design-direction-lookup` ฟอนต์ SIPA 14 แถวมีค่า Latin และน้ำหนักจากไฟล์ .ttf (ตรวจจาก mirror ไม่ใช่ต้นทาง SIPA) · TH Charmonman · TH Srisakdi · TH Charm of AU ยังไม่รู้ใบอนุญาต (ไม่ใช่ DIP-SIPA)
- กฎ `flutter-11` บอกทาง `calendarDelegate` สำหรับ พ.ศ. พร้อมลิงก์ api.flutter.dev · `ux-081` (iOS ซูมช่องกรอกต่ำกว่า 16 px) มีที่มาแต่เป็นแหล่งรอง · `liff-12` ไม่ได้แก้ เพราะหน้า LINE Developers ยังไม่มีข้อความบอกสัดส่วน Compact/Tall (ตรวจ 2026-11-15)

## 3.5.0 — 2026-11-15

- description ของ skill ทั้ง 104 ตัวเป็นภาษาอังกฤษประโยคเดียว ยาวไม่เกิน 65 ตัวอักษร · รายการ skill ของ plugin นี้ลดจาก 12,867 เหลือ 9,642 ตัวอักษร · รวมทุก plugin เหลือ 24,071 ตัว ต่ำกว่างบตั้งต้น 30,000 ของ Claude Code จึงไม่ต้องตั้ง `skillListingBudgetFraction` แล้ว (ผู้ใช้สั่ง 2026-11-15)
- ยังไม่ได้รัน trigger eval เทียบก่อนและหลัง (เสียเงิน รออนุมัติ)

## 3.4.7 — 2026-11-13

- description ของ `stack-python` และ `presentation-design` มีคำที่ผู้ใช้พิมพ์จริง (CSV · เขียนสคริปต์ Python · ทำสไลด์ · progress report) · trigger eval 2026-11-11 เคส `python-code` และ `slides` ไม่เปิด skill 0/1 · ยังไม่ได้รันเทียบ

## 3.4.6 — 2026-11-12

- `graphic-design/references/sizes-and-print.md`: ระยะปลอดภัยของแพลตฟอร์มให้ค้นสดจากคู่มือทางการ ไม่ชี้ไปตัวเลขใน `social-formats` แล้ว (graphic-design 0.28.8)

## 3.4.5 — 2026-11-12

- eval: ตัวให้คะแนน regex ที่เขียน `(?i)` ในตัว pattern (JavaScript ไม่รับ จึง error เงียบ) ย้ายเป็น `flags: i` · เคสที่มีไฟล์ประกอบใน `resources/` ได้ `fixture.sh` + `scaffold_script` ใต้ `context:` (10 เคสเดิมวาง `add_dirs` ใต้ `execution:` ซึ่งถูกเมิน) · ยังไม่ได้รันยืนยันเพราะหน่วยความจำเครื่องไม่พอ
- eval `security-audit-behaviour`: ให้ Write และขยายเวลาเป็น 1500 วินาที · `design-direction-lookup-trigger`: เกณฑ์สีเป็นอย่างน้อย 6 ค่า (เดิมนับเท่ากันพอดี ตก 10/10) · ผลก่อนและหลังแก้อยู่ใน `evals/RESULTS.md`

## 3.4.4 — 2026-11-12

- สำเนา `superuser/references/team-roles.md` ของ plugin นี้เป็นภาษาอังกฤษตาม superuser 3.39.1

## 3.4.3 — 2026-11-11

- `superuser/SKILL.md` ของ plugin นี้เป็นภาษาอังกฤษ (เล็กลงราว 40%) · คำไทยที่ hook ตรวจ ป้ายสถานะ และชื่อเอกสารราชการไทยคงไว้

## 3.4.2 — 2026-11-11

- สำเนา `superuser/references/` (brief-template · review-lenses · team-roles) ตรงกับแกน 3.38.0: ใบสั่งงานสั้น · โหมด test ของผู้ตรวจ · รอลูกทีมแบบ background

## 3.4.1 — 2026-11-11

- `superuser/references/team-roles.md` ตรงกับแกน: ผู้ตรวจในงบสมดุลใช้ระดับกลางทุกรอบ ระดับใหญ่เฉพาะรอบสุดท้ายของงานเสี่ยง

## 3.4.0 — 2026-11-11

- description ของ `superuser` บอกให้ใช้กับงานใหญ่ (5 โมดูลขึ้นไป · ส่งมอบลูกค้า · ทั้ง repo · โจทย์ไม่ชัด) งานที่เล็กกว่าทำเอง
- ใบสั่งงานแบบสั้นของ `worker` ตาม `superuser` 3.36.0: ชี้ไฟล์และหัวข้อของ spec แทนการคัดลอก · 1 หน่วยของโจทย์ = 1 ใบ เขียนทั้งโค้ดและ test

## 3.3.0 — 2026-11-11

- `superuser` ของสาขาย่อจาก 13,348 เหลือ 6,781 ไบต์: playbook ย้ายไป `references/playbooks.md` · รายการรออนุมัติอยู่ต้น `approvals.md` · description บอกให้แก้บั๊กไฟล์เดียวเองโดยไม่เปิด superuser
- เกณฑ์แตกงานโค้ด 200 บรรทัด (`code-extensions.md`) · `coding-evals` ให้ผู้ใช้สั่ง `/coding-evals` เอง
- รับใบสั่งงานแบบสั้นสำหรับ `worker` (`references/brief-template.md`) และ `team-roles.md` ตามต้นฉบับใน `superuser` 3.35.0: ลูกทีมค่าเริ่ม `haiku` รัน test เองได้

## 3.2.1 — 2026-11-11

- `superuser`: description เปิดเฉพาะงานหลายส่วนหรือหลายไฟล์ · บั๊กไฟล์เดียวแก้ตรง (ยังไม่ได้วัดในงานจริง เพราะ bench สั่งเปิด superuser เองทุกรอบ)

## 3.2.0 — 2026-11-10

- `reverse-engineering`: รองรับ MetaTrader 5 `.ex5` แบบกล่องดำ · `references/mql5-ex5.md` ใหม่ (ข้อเท็จจริงเรื่องการป้องกันและข้อตกลง MQL5 Market พร้อมแหล่ง · ด่านสิทธิ์ตามที่มาของไฟล์ · ตรวจ DLL WebRequest และไฟล์ก่อนรัน · ถอดพฤติกรรมใน Strategy Tester · เขียนใหม่แล้วเทียบ · สิ่งที่ห้ามทำ) · สคริปต์ `scripts/compare_trades.py` เทียบไม้จากรายงาน Strategy Tester หรือ CSV ของ 2 ตัว มี `--self-test` · description และตารางชนิดเป้าหมายเพิ่ม `.ex5`
- agent `reverse-engineer` รู้จักเป้าหมาย `.ex5` และข้อห้าม · `stack-mql` หัวข้อ 9 ชี้ไปเมื่อมีแค่ `.ex5`
- `reverse-engineering`: หัวข้อ 3 บอกให้ไฟล์ `.ex5` ไปอ่าน `references/mql5-ex5.md` ก่อน triage · `compare_trades.py` จับคู่ไม้โดยดู Direction (in/out) ด้วย จึงไม่จับไม้เข้ากับไม้ออกเป็นคู่ตอน `--leg all` (เพิ่มกรณีใน `--self-test`) · ป้ายตัวหนาใน `mql5-ex5.md` ใช้ `:` แทนขีดยาว

## 3.1.1 — 2026-11-10

- `security-audit` หัวข้อ 9 ชี้ infra-checklist.md
- `security-scan`: เหลือคำสั่งสั้นที่ชี้ `security-audit` (ทั้ง codebase) หรือ `security-gate` (diff ก่อน ship) · ตารางระดับความรุนแรงเดิมเลิกใช้ ใช้ `security-audit` หัวข้อ 5 · `security-audit` หัวข้อ 8 รับข้อมาตรฐานกับแผน 30/60/90 วันมาแทน
- `spec-to-code-loop`: ย้ายหัวข้อ 10 (ลูปที่ปรับตามตัวเลข) ไป `references/metric-loop.md`
- `worktree-and-branch`: ย้ายตารางปิด branch ไป `references/close-branch.md`
- เอาอีโมจิที่เป็นหัวข้อ ป้าย และกล่องเตือนออกจาก SKILL.md · references · agents (เก็บตัวอย่างที่เป็นเนื้อหา เช่น ช่องติ๊ก ไอคอนใน mockup)
- eval ใหม่ (trigger + behaviour): `app-verifier-setup` · `branded-document-design` · `diagram-figures` · `html-slide-deck` · `legacy-spec-recovery` · `markdown-report-docx` · `project-doc-set` · `reverse-engineering`
- `security-audit`: เพิ่ม `references/infra-checklist.md` รายการล่าของสาย infrastructure (พอร์ตเปิด · IAM อ่อน · bucket สาธารณะ · storage ไม่เข้ารหัส · header · ค่าตั้งต้นไม่ปลอดภัย · image ของ container) ที่ย้ายมาจาก `security-scan` เดิม · `security-scan` ข้อ 3 ชี้ไฟล์นี้
- `app-verifier-setup`: `scripts/with_server.py` `--log-dir` ค่าเริ่ม `_to_delete/with-server-logs` และสร้างโฟลเดอร์ให้เอง (เดิมเขียน log ลงรากและล้มถ้าโฟลเดอร์ไม่มี) · ทดสอบ `python -I` กับโฟลเดอร์ว่าง
- `legacy-spec-recovery`: docstring และข้อความ error ของ `compare_outputs.py` ใช้ชื่อไฟล์ใหม่
- `docs/plugins/software-development/` สร้างรูป 22 ไฟล์ใหม่ด้วย `scripts/diagrams/make.py` ให้ใช้ชื่อ software-development

## 3.1.0 — 2026-11-10

- `data-analysis`: ตารางกับดัก 8 ข้อของตัวเลข (join เบิ้ล · เฉลี่ยของค่าเฉลี่ย · ตัวหารเปลี่ยน · เขตเวลา ฯลฯ) กับกล่องตรวจความสมเหตุสมผล 3 อย่าง
- `llm-engineering`: กฎกัน agent ที่มี tool เขียน 5 ข้อ (provenance · identity ฝั่งเซิร์ฟเวอร์ · ล้างข้อความภายนอก · memory มีตัวกรองและวันลบ · ด่านคืนผลไม่ throw) กับ poisoned fixture ใน eval
- `legacy-spec-recovery`: delta catalog ในอัปเกรด framework · หลักฐาน canary กับอินพุตสด · สคริปต์ `compare_outputs.py` (Apache-2.0 จาก claude-plugins-official) · ทะเบียนกฎเพิ่มช่องตัวอย่างค่าจริงกับพารามิเตอร์ hardcode
- `srs-writing` · `fsd-writing`: ทดสอบด้วยผู้อ่านใหม่ก่อนส่ง (`references/reader-test.md`)
- `error-handling-patterns`: ตรวจการกลืนความล้มเหลวเงียบ 4 แบบ
- `code-review-checklist`: รายการห้ามแจ้ง 6 ข้อ · ให้ตัวใหม่ยืนยัน finding ระดับ blocking · ให้คะแนนเทสต์ที่ขาด 1–10
- `incident-response`: ป้ายความมั่นใจ 5 ระดับของสมมุติฐาน
- `postmortem-template`: ชนิดช่องว่างของการตรวจจับ (coverage · late · noise) กับเวลา mitigate และ recover
- `app-verifier-setup`: สคริปต์ `with_server.py` (Apache-2.0 จาก anthropics/skills) กับกฎรอ `networkidle`
- `security-audit`: รีวิวแพตช์ critical และ high ด้วย 4 คำถามก่อน merge
- `stack-typescript` · `stack-dotnet`: เช็ก type ใหม่ 4 ข้อ พร้อมตัวอย่างเลขบัตรประชาชน

## 3.0.0 — 2026-11-10

- **เปลี่ยนชื่อ plugin จาก `software-company` เป็น `software-development`** · skill และ agent เรียกด้วยชื่อใหม่ เช่น `software-development:superuser` · `software-development:developer` · โฟลเดอร์ `prompt/software-development/` และ `docs/plugins/software-development/` ย้ายตาม
- ผู้ที่ติดตั้งชื่อเดิมไว้: `/plugin uninstall software-company` แล้ว `/plugin install software-development@sqt-marketplace` · ไฟล์ `.claude/superuser/` ในโปรเจกต์ใช้ต่อได้ แต่ข้อความที่อ้าง `software-company:<ชื่อ>` ต้องเปลี่ยนเป็นชื่อใหม่
- หัวข้อรุ่นก่อนหน้านี้คงชื่อเดิมไว้ตามที่ออกจริง

## 2.48.1 — 2026-11-10

- ของกลางจาก superuser 3.33.0 (sync): ขั้นตรวจงานใหม่ใน `playbook-review` · แจกงานและรอลูกทีมใน `team-roles` · รอบ `playbook-unattended-run` มีตรวจเครื่องมือและกล่องขาออก · แม่แบบสมุดงาน ledger และแนวคิดที่ปฏิเสธใน `templates/` · แม่แบบ `config.json` มีโมดูล hook ใหม่
- `legacy-spec-recovery`: ทะเบียนกฎธุรกิจมี "การ์ดกฎ" (ที่มา · Given/When/Then ค่าจริง · ค่าที่ฝังในโค้ด · ความมั่นใจ · คำถามถึงผู้รู้) สำหรับกฎที่ change request จะแตะ

## 2.48.0 — 2026-11-09

- `ui-craft`: look ใหม่ soft SaaS (มุมการ์ด 12–16px · เงาซ้อนนุ่มย้อมสีพื้น · สีหลักสว่างกลาง · เทาอมสีแบรนด์ · กราฟิกพระเอก 1 ชิ้น) · แนว (ก) เริ่มจากสไตล์ที่เจ้าของชอบใน `~/.claude/superuser-style.md` แทน look ตามอุตสาหกรรม · การ์ดบนหน้า landing ของ soft SaaS มีเงาอ่อนได้ หน้าแอปยังแบน · ด่านสวยเพิ่มแกนที่ 7 "มิติและภาพ" (ทุกไฟล์ที่อ้าง 6 แกนเปลี่ยนเป็น 7) · เหตุ: หน้า landing ทดลองรอบ 2 ได้ quiet utility ผู้ใช้ขอมุมโค้ง เงา สีนุ่ม กราฟิก และไอคอน (2026-11-09)
- `design-direction-lookup`: `looks.csv` เพิ่ม `soft-saas` · `industries.csv` ให้ `dev-tool` และ `saas-b2b` เสนอ soft-saas เป็นแนวแรก และกฎตัดสินบอกว่า "หน้าขาย → soft-saas"
- บุคลิกตัวอักษร 6 แบบ (โค้งนุ่ม · เหลี่ยมเร็ว · เรียบทันสมัย · ทางการ · คลาสสิกหรู · ลายมือ) เลือกจากพื้นฐานโปรเจกต์: `ui-craft/references/font-voice.md` · คอลัมน์ `voice` ใน `font-pairs.csv` (ตัวตรวจข้อมูลบังคับค่า) · `design_draft.py --voice` ให้แนว ก ได้คู่ฟอนต์บุคลิกนั้น · เหตุ: ผู้ใช้ขอให้ฟอนต์ตามประเภทโปรเจกต์ (2026-11-09)
- prompt `prompt-mockup.md` · `prompt-new-project.md`: ด่านสวย 5 แกนที่ค้างอยู่เปลี่ยนเป็น 7 แกน

## 2.47.3 — 2026-11-08

- `superuser/references/code-extensions.md`: ใช้คำว่า "ผู้ตรวจ" ให้ตรงกับแกน

## 2.47.2 — 2026-11-08

- `superuser/references/agents.md`: ระดับโมเดลของงานโค้ดไล่ตามกฎ 3 ข้อของ superuser 3.26.0 · root cause ที่ยากและ concurrency เริ่มที่ sonnet แล้วขยับตามบันได · แก้ชื่อหลายจุดให้เขียนสคริปต์

## 2.47.1 — 2026-11-08

- `project-doc-set`: "ระบบรันจริง" เปลี่ยนเป็น "ระบบใช้งานจริง" ตัวตรวจจะไม่นับเป็นการอ้างผลตรวจที่ไม่มีวันที่

## 2.47.0 — 2026-11-08

- ยุบ skill 3 คู่ เหลือตัวเดียว · **เรียกชื่อเก่าไม่ได้แล้ว**
  - `backblaze-deploy` → `backblaze-b2` · การปล่อยเว็บ static อยู่ใน `references/deploy.md` · `assets/deploy-b2.sh` `deploy-b2.yml` ย้ายตาม
  - `pptx-to-html-deck` → `html-slide-deck` · ทางเข้าจาก .pptx อยู่ใน `references/from-pptx.md` · สคริปต์ `scripts/*.py` และ `assets/runtime.*` ย้ายตาม
  - `owasp-top10` → `security-gate` · ตาราง A01–A10 อยู่ใน `references/owasp-top10.md` · ข้อสัญญาและรายการตรวจรายภาษาเปลี่ยนชื่อเป็น `references/owasp-contract-clause.md` และ `references/owasp-stack-checks.md`
- eval `backblaze-deploy-*` เปลี่ยนชื่อเป็น `backblaze-b2-deploy-*`
- ที่อ้างชื่อเก่าชี้ตัวใหม่แล้ว: skill `render-deploy` · `security-audit` · `security-scan` · `principle-secure-by-default` · `code-review-checklist` · `srs-writing` · `presentation-design` · `branded-document-design` · `design-system` · `threat-model` · playbook `feature` `new-project` `ship` · triggers · agent 4 ตัว

## 2.46.1 — 2026-11-07

- ประหยัด token (ตรวจหัวข้อ 8 ของ `audit-plugin-prompt.md`): ใส่ `head` · `tail` · `-n` · `--stat` ให้คำสั่งที่พ่นผลไม่จำกัดใน 10 skill และ playbook 3 ไฟล์ (`logging-standards` เปลี่ยน `tail -f` เป็น `tail -n 50` ดูครั้งเดียวแทนตามดูสด) · จำกัดแถวที่ subagent ส่งกลับใน code-orientation · legacy-onboard · reference-app-research · ui-craft · playbook-investigation · ระบุโมเดลเล็กให้งานนับและคัดใน code-orientation · bug-inbox-triage · legacy-spec-recovery · ตัดข้อความซ้ำในไฟล์เดียวกันใน postmortem-template · seo-audit · แก้หัวข้อเพี้ยน "Right: Phase 4" ใน incident-response

## 2.46.0 — 2026-11-07

- agent 8 ตัว (`devops-engineer` · `graphic-designer` · `product-manager` · `qa-tester` · `solution-architect` · `technical-writer` · `business-analyst` · `project-manager`): ก่อนเปิดแม่แบบในคู่มือ ให้หาแบบที่โปรเจกต์ ลูกค้า หรือทีมใช้อยู่ก่อน · `technical-writer` เขียน README ตาม `project-bootstrap` ข้อ 2
- หัวข้อใหม่ "0 · หาแบบที่มีอยู่ก่อน" ใน 9 skill: `pr-description-template` (`.github/pull_request_template.md`) · `bug-report-template` (`.github/ISSUE_TEMPLATE/` · ฟิลด์ของ tracker) · `adr-writer` (`docs/adr/` เดิม · ต่อเลข) · `srs-writing` · `fsd-writing` (TOR หรือแบบของผู้ว่าจ้าง) · `test-case-template` (แบบของลูกค้าหรือทีม QA) · `postmortem-template` · `incident-runbook-template` (ระดับความรุนแรงและ runbook ขององค์กร) · `retrospective` (เลือกรูปแบบตามรอบ) · เจอแล้วใช้ของเดิมและบอกที่มา ไม่เจอจึงใช้แม่แบบของ skill เป็นค่าสำรอง
- eval ใหม่ 6 เคส `*-existing` (ยังไม่ได้รัน): วางแบบเดิมไว้ใน fixture แล้วตรวจว่าผลลัพธ์ทำตามแบบนั้น

## 2.45.0 — 2026-11-07

- `web-app-design` · `mobile-app-design`: หน้าตาของงานมาจากการค้น ไม่ยึดแม่แบบ · `appstrack.css` และ `speakgo.css` เหลือบทบาทคลาสคอมโพเนนต์ + ค่าสำรองเมื่อค้นไม่ได้ · ค่าของงาน (สี ฟอนต์ ขนาดตัวอักษร มุม เงา ความกว้างเลย์เอาต์) อยู่ใน `theme.css` ที่มีที่มาทุกบรรทัด แม่แบบ `assets/theme-template.css` · ตาราง "ค่าไหนตายตัว ค่าไหนมาจากการค้น" · โครงหน้าและรูปแบบนำทางเลือกจากต้นแบบ · ไม่ใช้ `#2A78D6` เป็นสีเริ่มเมื่อไม่มีแบรนด์อีกต่อไป (เหลือเป็นค่าสำรองติด `(รอยืนยัน)`)
- `web-app-design`: ขนาดตัวอักษร 5 ขั้นเป็น token `--fs-xs` … `--fs-xl` ใน `appstrack.css` ทับใน `theme.css` ได้
- `project-bootstrap`: README เป็น 3 ชั้น — โครงกว้าง (คำถามที่ README ต้องตอบ) · สำรวจก่อนเขียน (อ่านไฟล์ในโปรเจกต์ · เอกสารทางการของ stack · README ของโปรเจกต์ดังประเภทเดียวกัน จดลง `_to_delete/readme-survey.md`) · เลือกหัวข้อและคำสั่งจากผลสำรวจ · ตาราง 15 หัวข้อและตาราง 8 ภาษาเหลือบทบาทค่าสำรอง
- eval ใหม่ 3 เคส (ยังไม่ได้รันจริง): `web-app-design-behaviour` · `mobile-app-design-behaviour` (ค้นต้นแบบ · มี `theme.css` · ไม่ส่งหน้าตาค่าสำรอง) · `project-bootstrap-readme-behaviour` (CLI ภาษา Deno ที่ไม่อยู่ในตารางสำรอง · อ่าน `deno.json` · ไม่มีคำสั่ง npm · หัวข้อเข้ากับ CLI)

## 2.44.0 — 2026-11-07

- เอาคำสั่งที่เป็นแค่ทางลัดไปหา skill ตัวเดียวออก 5 ตัว เรียก skill ตรงแทน เช่น `/software-company:bug-report-template` · ขั้นตอนและ `argument-hint` ของคำสั่งเดิมย้ายไปหัวข้อ "เรียกเป็นคำสั่ง" ท้าย SKILL.md ของ skill ปลายทาง: `bug-report` → `bug-report-template` · `code-review` → `code-review-checklist` · `seo-audit` → `seo-audit-checklist` · `test-design` → `test-case-template` · `legacy-onboard` → `legacy-spec-recovery`
- รวมคำสั่งออกแบบของ 13 สาขาเข้า skill ความรู้ของสาขานั้น เรียก `/software-company:<skill> <โหมด>` เหมือนเดิม · ขั้นตอนเต็มอยู่ที่ `references/design-modes.md` ของแต่ละ skill: `fintech-design` → `fintech-payments` · `healthcare-design` → `healthcare-systems` · `insurance-design` → `insurance-systems` · `iot-design` → `iot-systems` · `legal-doc-design` → `legal-document-systems` · `llm-design` → `llm-engineering` · `mobile-design` → `mobile-engineering` · `saas-design` → `saas-platform` · `security-ops-design` → `security-operations` · `web3-design` → `smart-contracts` · `game-design` → `game-development` · `ecommerce-design` → `ecommerce-patterns` · `dx-design` → `developer-experience`

## 2.43.0 — 2026-11-07

- `project-bootstrap`: README จาก 5 คำถามเป็นโครง 15 หัวข้อ (9 มีเสมอ · 6 มีเมื่อโปรเจกต์มีของนั้น) เพิ่ม ตั้งค่า · สถาปัตยกรรมย่อ · build · deploy · ร่วมพัฒนา · ติดต่อ · สัญญาอนุญาต · ไฟล์ใหม่ `references/readme-skeleton.md` (ตารางหัวข้อพร้อมจำนวนแหล่งที่แนะนำ · เมื่อไหร่แยกไป `ARCHITECTURE.md` `CONTRIBUTING.md` `docs/runbook-deploy.md` · แม่แบบ `ARCHITECTURE.md` แบบ matklad และเมื่อไหร่ใช้ arc42)
- `project-bootstrap`: ไฟล์ใหม่ `references/readme-by-stack.md` คำสั่ง ไฟล์ปักรุ่น ค่าตั้งตาม environment หัวข้อเพิ่ม และโครงโฟลเดอร์ทางการของ 8 stack (Node · .NET · Python · Java/Kotlin · Go · Flutter · Rust · Laravel) จากเอกสารทางการ เปิดอ่าน 2026-11-07 · ช่องที่ยังไม่ได้เปิดยืนยันติด ※
- `project-bootstrap`: CHANGELOG ใช้ครบ 6 หัวข้อของ Keep a Changelog (เพิ่ม · เปลี่ยน · จะเลิกใช้ · เอาออก · แก้ · ความปลอดภัย) + เปลี่ยนที่ทำให้ของเดิมพังบนสุด · ตารางจับคู่หัวข้อกับเลขรุ่น · รุ่นที่ถอน · แม่แบบ README ใน `assets/starter-files.md` มีครบ 15 หัวข้อ ชื่อตรงกับโครง

## 2.42.0 — 2026-11-06

- skill ออกแบบ 16 ตัวมีบรรทัด "ด่านก่อนลงมือ" ชี้ไปหัวข้อเดียวกันใน `design-references` (superuser 3.20.0): ui-craft · web-app-design · mobile-app-design · windows-app-design · dynamic-website · design-direction-lookup · design-system · graphic-design · presentation-design · html-slide-deck · pptx-to-html-deck · branded-document-design · doc-cover-design · diagram-figures · markdown-visuals · markdown-report-docx (`markdown-report-docx` เดิมไม่มี `no-ai-look`)
- `presentation-design`: ทิศทางภาพค้นต้นแบบทุกเด็ค เดิมค้นเฉพาะเมื่อไม่มีสีจากงานต้นทาง
- agent `ux-designer` · `graphic-designer` · `growth-specialist`: ผ่านด่านก่อนลงมือก่อนงานสร้างสรรค์ทุกชิ้น และโหลด `design-references`

## 2.41.0 — 2026-11-06

- `design-direction-lookup`: 3 แนวในหน้าเทียบใช้โครงหน้าต่างกันจริง (editorial · bento · dense ตาม `looks`) เดิมเป็นการ์ดเดียวกันต่างแค่สี · ฟอนต์หัวไม่ซ้ำใน 3 แนว · self-test ล้มถ้าโครงหรือฟอนต์หัวซ้ำ
- `design-direction-lookup`: อุตสาหกรรมที่ 2 แนวสีหลักโทนเดียวกัน 19 → 0 จาก 69 (เปลี่ยน `palette_ids` 19 แถวเป็นพาเลตที่มีอยู่ · ตรวจเฉดด้วย `is_same_tone`)
- `design-direction-lookup`: พาเลตที่ contrast ตกไม่หยุดทั้งคำสั่ง (ลองปรับ on_primary ก่อน ไม่ได้ก็ตัดและจดไว้) · `--reference-colors` เลื่อนเฉดสีของต้นแบบและเขียนที่มาตามจริง · โจทย์ plugin/นักพัฒนาจับเป็น `dev-tool` · อันดับใกล้กันบอก 2 ชื่อ · CSS font-family มีฟอนต์ไทยสำรองเสมอ
- `design-direction-lookup`: ตัวสำรองท้าย font-family ตรงชนิดฟอนต์ (sans → sans-serif · serif → serif · mono → monospace) · รอบเติมแนวเตือนเมื่อสีหลักโทนเดียวกันและไม่มีพาเลตให้สลับ · `brand_palette.py` หลังเลื่อนเฉดปรับความสว่างไม่เกิน 10% จนผ่าน contrast ก่อนค่อยตัดพาเลต
- `ui-craft`: ทางขั้นต่ำเมื่อเรียกลูกทีมไม่ได้ (3 แนวเฉพาะส่วนเปิด) · ส่วนเปิดของ landing ต้องมีของจริงของสินค้า · `references/scales.md` หัวข้อ 3 สเกลตัวอักษรและจังหวะของหน้าการตลาดที่ไม่มี motion (ค่าเริ่ม ยังไม่ได้วัดจากเว็บต้นแบบ)
- eval `ui-craft` 4 เคส (trigger · no-trigger · behaviour · guard กฎปุ่มซ้ำทุกแถว) · ยังไม่ได้รันจริง
- skill ออกแบบ 14 ตัว: บรรทัดก่อนส่งบอกว่าทุกงานต้องผ่านด่านตาของ `no-ai-look` (หน้าเว็บตอบเพิ่มข้อ 10–14) · เดิมว่างาน HTML รันสคริปต์อย่างเดียวพอ

## 2.40.0 — 2026-11-05

- skill ใหม่ `render-deploy`: ปล่อยแอปขึ้น Render ด้วย `render.yaml` · ฟัง `0.0.0.0:$PORT` · เขียน `plan` ทุก service · ค่าลับ `sync: false` · ด่านเงิน 4 ข้อ · แผนฟรีไม่ใช้กับงานจริง (Postgres หมดอายุ 30 วัน) · ตรวจ HTTP 200 หลังปล่อย · rollback · แม่แบบ `assets/render.yaml` · เคส eval 3 ไฟล์
- skill ใหม่ `cloudflare-r2`: ต่อแอปเข้า R2 · token สิทธิ์ Object Read & Write เฉพาะ bucket · endpoint กับ region `auto` · presigned PUT (ไม่รองรับ POST และ custom domain) · CORS · r2.dev ไว้พัฒนา production ใช้ custom domain · ด่านเงิน 4 ข้อ · แม่แบบ `assets/cors.json` กับ `assets/r2-presign.mjs` · เคส eval 3 ไฟล์
- skill ใหม่ `backblaze-b2`: ต่อแอปเข้า B2 · standard key เฉพาะ bucket ไม่ใช้ master key · endpoint กับลายเซ็น v4 · presigned PUT · อัปโหลดซ้ำเป็นเวอร์ชันใหม่ ค่าเริ่มต้นเก็บทุกเวอร์ชัน · lifecycle (prefix ว่างลบทั้ง bucket) · ลบแล้วต้องตรวจเวอร์ชันที่ซ่อน · ด่านเงิน 4 ข้อ · แม่แบบ `assets/b2-presign.mjs` กับ `assets/lifecycle-keep-last.json` · เคส eval 3 ไฟล์
- skill ใหม่ `backblaze-deploy`: ปล่อยเว็บ static ที่ build แล้วขึ้น B2 เป็นปลายทางคู่กับ `render-deploy` (B2 รันโค้ดฝั่งเซิร์ฟเวอร์ไม่ได้ จึงเฉพาะ static) · `b2 sync` ไม่ใส่ `--delete` ครั้งแรก · Cloudflare CNAME กับ Transform Rule · ไม่ sync `.env` หรือ source map ขึ้น bucket สาธารณะ · ด่านเงิน 4 ข้อ · แม่แบบ `assets/deploy-b2.sh` กับ `assets/deploy-b2.yml` · เคส eval 3 ไฟล์
- แถวใหม่ใน `triggers.md` · `devops-engineer` รู้จัก `render-deploy` `cloudflare-r2` `backblaze-b2` และ `backblaze-deploy` · `render-deploy` กับ `backblaze-b2` ชี้ไป `backblaze-deploy`

## 2.39.0 — 2026-11-05

- `design-direction-lookup`: คัดลอกข้อมูล 12 ไฟล์จาก nextlevelbuilder/ui-ux-pro-max-skill commit `28b3b8d` (MIT) ไว้ที่ `data/upstream/uipro/` ไม่แก้ · domain ใหม่ 6 ตัว `style` (88 สไตล์ ข้ามที่ต้นทางเลิกใช้) · `product` (192 ประเภทสินค้า) · `motion` · `slide` · `slide-strategy` · `slide-copy` · คำพ้องไทย สไลด์ · แบนเนอร์ · นักลงทุน · self-test 18/18 · eval holdout 20/20 เท่าเดิม · สีในไฟล์ต้นทางยังไม่ได้ตรวจ contrast

## 2.38.0 — 2026-11-05

- skill ใหม่ `design-system`: token 3 ชั้น · สเปกคอมโพเนนต์ · ตัวสร้าง CSS และตัวตรวจค่าดิบ ลอกจาก ui-ux-pro-max-skill `design-system` (MIT · commit `b7d5353`) · ไม่ลอกส่วนสไลด์ (ซ้ำกับ `design-direction-lookup` และ `presentation-design`) และตัวดึงภาพจากเน็ต · eval 3 เคส

## 2.37.0 — 2026-11-05

- skill สไลด์ทุกตัว (`presentation-design` · `html-slide-deck` · `pptx-to-html-deck` · เด็ค Stage ใน `branded-document-design`) ทำเด็คให้สดใส และสีกับอารมณ์มาจากงานต้นทางที่นำมาทำเด็ค (ผู้ใช้ขอ 2026-11-03): ไฟล์กลางใหม่ `presentation-design/references/deck-theme.md` (ลำดับหาสี · ตารางอารมณ์ตามเนื้องาน 8 แบบ · "สดใส" แปลงเป็นกฎที่ตรวจได้ 6 ข้อ · ตรวจก่อนส่ง)
- สคริปต์ใหม่ `presentation-design/scripts/source_palette.py`: ถอดสีหลัก สีรองไม่เกิน 2 สี และพื้นเข้มหรือสว่างจาก .pptx .docx .xlsx .html .css .svg รูป และ .pdf · ไม่นับเทา ธีมตั้งต้นของ Office สไตล์ Word ที่ไม่ได้ใช้ และสีสถานะที่โผล่ไม่ถึง 3 ครั้ง · รวมเฉดเดียวกันที่มาจากเงาและไล่สี · พิมพ์ค่าที่ใส่ใน `build_deck.py` `StageDeck` `pptx_to_html.py` ให้ · `--self-test` 14 ข้อ
- `html-slide-deck`: `build_deck.py --theme bright` พื้นขาว ปก หน้าเปิดส่วน หน้าปิดเป็นสีหลักทึบเต็มแผ่น ปรับสีเน้นและตัวอักษรบนพื้นทึบให้อ่านได้ 4.5:1 เอง (`assets/theme-bright.css`) · `--brand` รับสีรองเป็นสีที่ 3 และ `data-tone="2"` ใช้สีรองทั้งแผ่น · ไม่ใส่ `--theme` หน้าตาเหมือนเดิมทุกไบต์ เด็คเก่าจึงไม่เปลี่ยน · `--self-test` 13 ข้อ
- `branded-document-design`: `StageDeck(..., block=True)` ทำปกและหน้าคั่นบทของ .pptx เป็นสีหลักทึบเต็มแผ่น ตัวอักษรบนนั้นได้ ≥ 4.5:1 · skill บอกให้ใช้ `bg="FFFFFF", block=True` เมื่องานต้นทางพื้นสว่างหรือไม่มีสีเลย (เดิมแนะนำพื้นเข้ม) · ค่าตั้งต้นในโค้ด `StageDeck(bg="09090A", block=False)` ไม่เปลี่ยน เด็คเก่าจึงเหมือนเดิม · self-test เพิ่มเคสพื้นทึบ
- eval ใหม่ของ `presentation-design` 3 เคส (trigger · behaviour · regression) ยังไม่ได้รันผ่าน `claude plugin eval` (เสียเงิน)
- รอบแดงและเขียวที่รันจริงด้วย subagent ตัวใหม่ 2026-11-03 โจทย์ร้าน SunBite (โจทย์เดียวกับเคส regression): ฉบับเดิมได้พื้นครีมทุกแผ่น ไม่มีหน้าสีทึบ ทิ้งสีหลักเหลืองเพราะกฎ "สีแบรนด์มีสีเดียว" · ฉบับใหม่ได้ `--theme bright` สีครบจากไฟล์ ปกเหลืองทึบ หน้าเปิดส่วนแดงทึบ

## 2.35.0 — 2026-11-04

- บทเรียนจากโฟลเดอร์สอน Teaching_CWN2026 (บทสัมภาษณ์ → requirements · แผนทดสอบ · ผู้ตัดสิน) ตัวเลขเป็นตัวอย่างจากงานนั้น ไม่ใช่เกณฑ์ · ต้องใช้ `superuser` 3.17.0 ขึ้นไป
- `user-story-writer` · `business-analyst`: คำสัมภาษณ์ขัดกันห้ามตัด · คำถามที่ยังไม่ชัด · ผู้ใช้ที่ไม่มีใครพูดถึง · `srs-writing`: ธงสมมติฐานโยงเลขคำถาม · คอลัมน์ค่าขอบ · สอบย้อนสองทาง · NFR มีวิธีวัด · `fsd-writing`: วาดแผนภาพแล้วเก็บคำถาม
- `test-case-template` · `test-plan-template`: ป้าย "ตอนนี้ล้ม" · security เป็น P1 เสมอ · Out of Scope ต้องมีเหตุผลและเลขคำถาม · TEST-DATA และวันล็อกชนขอบ
- `coding-evals`: ผู้ตัดสินปิดตา · รายงานเวลาและ token ต่อฉบับ · `spec-to-code-loop`: ข้อสอบของผู้ตัดสินต้องผ่านกับต้นฉบับก่อนนับ

## 2.34.0 — 2026-11-04

- บทเรียนจากโฟลเดอร์สอน Teaching_CWN2026 ที่เปิดต้นฉบับยืนยันแล้ว ตัวเลขเป็นตัวอย่างจากงานนั้น ไม่ใช่เกณฑ์ · ต้องใช้ `superuser` 3.16.0 ขึ้นไป
- `spec-to-code-loop` ข้อ 10 ใหม่ ลูปที่ปรับตามตัวเลข (สัญญาลูป · ห้ามถอย · เพดานข้อมูล · ตัวกันโกงตัวเลข) · `test-evidence` ข้อ 5 ใหม่ ทำให้ตัวเลขน่าเชื่อ
- `e2e-testing-patterns` ไฟล์ใหม่ `oracle-and-mutation.md` (differential · ariaSnapshot · mutation) · กติการันหลาย agent พร้อมกัน · แท็บเบื้องหลัง
- `test-case-template` ผู้รีวิวอิสระตรวจแผน · `qa-tester` ฝังบั๊กให้ทุกชั้นผิดตรงกัน
- `worktree-and-branch` แบ่งงานตามไฟล์ที่เป็นเจ้าของ · `reference-app-research` ถ้าได้ใช้แอปจริง · 1 explorer ต่อ 1 browser
- `reverse-engineering` กับดัก HAR · `docker-sandbox` Playwright MCP · `mcp-server` stdout และ session · `voice-agent` Whisper ภาษาไทย · `config-and-secrets` comment ท้ายค่าใน `.env` · `llm-engineering` ข้อสอบ RAG และ ablation · `rabbitmq-messaging` prefetch และ watchdog · `load-testing` ยิงทีละขั้น

## 2.33.1 — 2026-10-29

- `diagram-figures` ข้อ 7.1 จัดวางผังขั้นตอนและผังทีม (ผู้ใช้ตั้งกติกาหลังเห็นรูปจริง): อ่านบนลงล่าง · ตัวกลางอยู่กลางรูป · ของระดับเดียวกันอยู่ในกรอบเดียวกัน แถวเดียวกัน มีชื่อกลุ่ม · ทุกกล่องในกลุ่มรับของเดียวกันลากเส้นเดียวเข้ากรอบ · รางเส้นอยู่นอกกรอบ · ทุกกล่องมีชื่อและคำอธิบาย · มุมเส้นโค้ง 12 px การ์ดมน 14 px กรอบมน 20 px ให้ดูนุ่มนวล · คำไทยห้ามขาดกลางคำ · เพิ่มข้อใน Anti-patterns

## 2.33.0 — 2026-10-28

- skill ใหม่ `load-testing`: เป้าและเกณฑ์ผ่าน (p95 · อัตรา error) ก่อนยิง · ด่านอนุญาต ไม่ยิงระบบของคนอื่นหรือ production โดยไม่มีผู้อนุมัติ · เลือก k6 · Locust · JMeter · แบบ smoke · load · stress · spike · soak · สคริปต์ k6 พร้อม thresholds ที่หยุดเองเมื่อไม่มี `BASE_URL` หรือผู้อนุมัติ · วิธีอ่านผล · smoke ใน GitHub Actions · MCP `grafana/mcp-k6` (ของทดลอง ผู้ใช้ติดตั้งเอง) · eval 3 เคส (ควรเปิด · ไม่ควรเปิด · พฤติกรรม) ยังไม่ได้รัน
- `postmortem-template` action item "เพิ่ม load test" ชี้ไป `load-testing` · agent `qa-tester` และ `devops-engineer` รู้จัก skill ใหม่ · แถวใหม่ใน triggers
- `voice-agent` ชี้งานเสียงบรรยายจากสคริปต์ไปที่ `graphic-design:narration-th` แทน `video-editing`

## 2.32.0 — 2026-10-28

- `web-service-essentials` `health_py.py`: health check แบบ sync รันใน thread ตั้งแต่แรก timeout จึงตัดได้จริง เดิมเรียก `fn()` ก่อนห่อ thread จึงบล็อก event loop จนจบ
- `--self-test` เพิ่มให้สคริปต์ 24 ตัว: md_to_docx · build-test-workbook · pptx_to_html · click_steps · check_html_deck · build_deck · check_deck · logger_py · logger.node · health_py · health.node · triage · dotnet_meta · compare_members · brandkit · brandkit_pptx · brandkit_stage · cover_art · brand_palette · docx_build · fonts · check-figure-geometry · mermaid check · make_sample · analyse_sales (ทุกตัวลองแก้ให้ผิดแล้วล้มจริง)
- `product-roadmap`: RICE ใช้ confidence 0–1 และสั่ง `decide.mjs priority` พร้อม `templates/rice.json`
- `sprint-plan`: เลือก story ใต้ความจุด้วย `decide.mjs knapsack` พร้อม `templates/knapsack.json`
- `solution-architect`: ตารางเทียบทางเลือกป้อน `decide.mjs score` พร้อมกฎเหล็กและบอกอันดับนิ่ง · ตัวอย่างใน `architecture-patterns/templates/options-score.json`
- `security-scan` ชี้ไปทำตาม `security-gate` ข้อ 2–6 · `web-quality-audit` ตัวเลขแกว่ง 5–10 คะแนนติดป้ายยังไม่ได้วัด
- `analyse_sales.py` หยุดพร้อมข้อความบอกทางแก้เมื่อข้อมูลไม่ใช่ 2 ปีพอดี
- evals เพิ่ม 12 โฟลเดอร์ (ไม่ควรเปิด 3 · ชุดละ 3 เคสของ security-gate, data-import-export, pdpa-compliance) · เคส trigger ตั้ง runs 5 · ยังไม่ได้รัน

## 2.31.2 — 2026-10-28

- `logging-standards` logger Python และ Node: แยกชื่อ key เป็นส่วน ทิ้งส่วนที่เป็นคำธรรมดาทั้งคำ (shipping · mapping · class · address …) แล้วเทียบคำลับแบบมีอยู่ในชื่อเหมือนเดิม `shipping_address` `className` จึงไม่โดนปิด ส่วนที่เดิมจับได้ยังจับได้ครบ ยกเว้นชื่อที่คำลับคร่อมคำธรรมดา เช่น `AddressSn` ซึ่งไม่ใช่ key ลับจริง (ผู้ตรวจเทียบกับรุ่นก่อน 7,749,283 ชื่อ ไม่เจอ key ลับจริงหลุด) และ `X-Api-Key` `card_number` `citizen_id` ที่เดิมหลุดโดนปิดแล้ว · ปิดเลขบัตรที่ผ่าน Luhn ในข้อความอิสระ เลขยาวอื่นราว 1 ใน 10 ผ่าน Luhn โดยบังเอิญจึงโดนปิดด้วย

## 2.31.1 — 2026-10-28

- `worktree-and-branch` ข้อ 6: merge แล้วลบ worktree ที่สะอาดและ branch ได้ทันทีไม่ต้องถาม แม้เป็นของ session หรือ AI ตัวอื่น · ไล่ดูทุกครั้งที่เริ่มและจบงาน

## 2.31.0 — 2026-10-27

- skill ใหม่ `rabbitmq-messaging`: เลือก RabbitMQ หรือ Kafka · quorum queue · publisher confirms · manual ack และ prefetch · กันซ้ำ · dead letter ด้วย policy · `delivery-limit` และ delayed retry (4.3 ขึ้นไป · ล้มชั่วคราวใช้ reject ไม่ใช่ nack) · ความปลอดภัยของ broker · eval 3 เคส
- `mcp-server/references/devops-mcp.md` เพิ่ม MCP ของ RabbitMQ: `amq-mcp-server-rabbitmq` ของ Amazon MQ ใช้แบบอ่านอย่างเดียว · ตัวของ awslabs จัดการ broker ใน AWS และมี CVE ในรุ่นก่อน 2.0.24

## 2.30.0 — 2026-10-27

- `bug-inbox-triage` เรียงด้วย RICE/WSJF (S1 และช่องโหว่ยังทำก่อนเสมอ) · `security-gate` ข้อกลางแก้ทันทีถ้าไม่เกิน 1 ชั่วโมง ที่เหลือเข้าคิวตามคะแนน · `code-gardener` เลือกธีมด้วย knapsack · `cicd-and-release` ขยาย canary และ rollback ด้วยเกณฑ์ burn rate จาก `observability-basics` (ทั้งหมดใช้ `decision-scoring` ของ superuser)

## 2.29.0 — 2026-10-27

- `llm-engineering` reference ใหม่ `deep-research-system.md`: สร้างระบบ Deep Research Agent เป็นผลิตภัณฑ์ (planner → คิว → worker → ตรวจอ้างอิง → writer · งบ token และโควตาต่อผู้ใช้ · browser agent ใน sandbox และ prompt injection · ตัวชี้วัด) ชี้ `kafka-streaming` · `kubernetes-helm` (KEDA) · `observability-basics` · ที่มาเปิดอ่าน 2026-10-27 (Anthropic multi-agent research system · GPT Researcher · open_deep_research · STORM · OWASP LLM01 · RFC 9309)

## 2.28.0 — 2026-10-27

- skill ใหม่ 4 ตัว (ทุกข้อมูลรุ่นและค่าตั้งมีลิงก์ทางการ ตรวจ 2026-10-27 · ข้อที่ยังไม่ได้ตรวจติดป้ายในไฟล์):
  - `kubernetes-helm` — Dockerfile ใช้งานจริง · manifest · Helm chart · staging → production ด้วย image digest เดียวกัน · GPU node pool · KEDA ขยาย worker ตามงานค้างในคิว · Helm 4 ใช้ `--rollback-on-failure` แทน `--atomic`
  - `kafka-streaming` — topic · key ต่อ entity · producer `acks=all` + idempotent · outbox · consumer commit หลังทำเสร็จ · dead letter · schema · event ไม่ใส่ข้อมูลส่วนบุคคล
  - `jenkins-pipeline` — Jenkinsfile แบบ declarative · ค่าลับใช้ single quote · tag ด้วย commit SHA · input อนุมัติ production จำกัดผู้อนุมัติ · หลักการทั่วไปชี้ `cicd-and-release`
  - `voice-agent` — voice agent ภาษาไทยแบบ realtime: SIP/WebRTC · VAD · STT/TTS streaming · พูดแทรก (barge-in) · งบ latency ต่อช่วง · PDPA ของการอัดเสียง
- `observability-basics` เพิ่ม Prometheus/Grafana (`references/prometheus-grafana.md`): label ที่ค่าไม่จำกัด · PromQL p95 · กฎ alert · dashboard เป็นโค้ด
- `mcp-server` เพิ่มตาราง MCP ทางการของ Kafka · Docker · Jenkins · Kubernetes/Helm · Prometheus · Grafana (`references/devops-mcp.md`) พร้อมวิธีเปิดใน `.mcp.json` ของโปรเจกต์ เริ่มจากสิทธิ์อ่านอย่างเดียว ไม่ฝังใน plugin
- เคส eval 3 ตัวต่อ skill ใหม่ · เคส regression มาจากรอบแดง 2026-10-27 (agent ไม่มี skill ทำโจทย์เดียวกัน)
- ตารางตัวกระตุ้นของ superuser สาขา และ agent `devops-engineer` ชี้ skill ใหม่

## 2.27.1 — 2026-10-27

- ไอคอนประจำ plugin `assets/icon.png` (512) และ `assets/icon.svg` · ช่อง `icon` ใน plugin.json (ใช้ในหน้ารายการของ directory) · ทำตาม `design-references`: ค้นต้นแบบบน Dribbble แล้วถอดสีหลักจากงานต้นแบบ หมุนเฉดต่อ plugin · ผ่าน design-critic

## 2.27.0 — 2026-10-27

- skill ออกแบบ 14 ตัว (`ui-craft` · `web-app-design` · `mobile-app-design` · `windows-app-design` · `presentation-design` · `html-slide-deck` · `pptx-to-html-deck` · `branded-document-design` · `markdown-report-docx` · `doc-cover-design` · `diagram-figures` · `dynamic-website` · `graphic-design` · `markdown-visuals`) และ agent `ux-designer` `graphic-designer`: ขั้นแรกค้นต้นแบบสดตาม `design-references` (superuser) แล้วถอดสีจากงานที่เลือก · สีบ้านหรือคลังเป็นตัวสำรอง
- `design-direction-lookup`: สีจากการค้นสดมาก่อนเสมอ · `--palette` รับ 8 หน้าที่ (bg · surface · text · text_muted · primary · secondary · accent · border) แบบมีชื่อหรือเรียงสี · ไม่ส่งสีมาใช้คลังใน data/ พร้อมคำเตือนใน DESIGN.md · หาอุตสาหกรรมไม่เจอใช้ `custom` · self-test 22/22 · holdout 20/20

## 2.26.0 — 2026-10-26

- `design-direction-lookup`: ขั้นใหม่ "ดูสีจากธุรกิจจริง" · `brand_colors.py` ดึงสีจากเว็บธุรกิจจริงในวงการ (กันที่อยู่ภายในเครือข่ายและ DNS rebinding · จำกัดขนาดและเวลา · ตัดสีตั้งต้นของ Bootstrap Swiper WordPress) · `brand_palette.py` สร้างพาเลตจากสีที่พบแล้วเลื่อนเฉดไม่ให้เหมือนคู่แข่ง · ตัวร่างรับ `--extra-palettes` `--palettes` และโจทย์ที่ไม่มีในรายการอุตสาหกรรม · ข้อมูลใน `data/` เป็นค่าสำรองทบทวนทุก 6 เดือน (ทดสอบเว็บร้านกาแฟจริง 4 เว็บ 2026-10-26)
- `design-direction-lookup` ข้อมูล: 33 อุตสาหกรรมที่ 3 พาเลตโทนเดียวกันได้พาเลตที่ต่างกันจริงและเข้าวงการ · พาเลตใหม่ 12 ตัว · แก้คำว่า "ยกระดับ" ใน look material-3 ที่ทำให้ตัวร่างหยุด 9 อุตสาหกรรม · look ที่ไม่มีเงา (luxury · material-3) ได้การ์ดไม่มีเงาตามที่ตั้งใจ (เดิมได้เงาผิด ผลร่างของ look นี้จึงเปลี่ยน)

## 2.25.1 — 2026-10-26

- `html-slide-deck`: สีสว่างประจำบ้าน `5B9BE6` บนพื้นขาวได้แค่ 2.89:1 จึงให้ใช้ `--brand 2A78D6,1F5FAF` เมื่อเด็คเป็นพื้นสว่าง · `presentation-design` เช็กลิสต์บูลเล็ตตรงกับตารางงบต่อแผ่น (6 ข้อ · ข้อละไม่เกิน 2 บรรทัด)

## 2.25.0 — 2026-10-26

- `security-audit` (`classes-thai.md`): GB Prime Pay ทุกช่องทางที่เปิดอ่าน (QR · บัตร · ผ่อน · wallet · mobile banking · bill payment) ไม่มีลายเซ็นในข้อความแจ้งกลับ · วิธีลงชื่อ webhook ของ Ksher (GET · HMAC-SHA256 ด้วย token · `message` ไม่มียอดเงินจึงต้องดึงสถานะซ้ำ) · บริการตรวจสลิป (SCB · EasySlip · SlipOK) และสิ่งที่ตัวตรวจโค้ดต้องเห็น 6 ข้อ
- `design-direction-lookup`: การ์ดตัวอย่างของแต่ละแนวเปลี่ยนตาม depth และ density ของ look (เดิมทุกแนวใช้การ์ดเดียวกัน) · สีหลักของ 2 แนวห่างกันไม่ถึงระยะ RGB 30 ให้สลับไปพาเลตที่เกี่ยวกับอุตสาหกรรม ไม่มีให้เตือนใน DESIGN.md (ตรวจทั้ง 69 อุตสาหกรรม: สลับได้ 16 · ยังเตือน 28 เพราะ `industries.csv` ใส่พาเลตโทนเดียวกัน) · ใบอนุญาตฟอนต์ SIPA 11 แถวใส่แหล่งรอง (Fedora · fonts-tlwg เพราะไม่พบข้อความทางการของ SIPA) อีก 3 แถวยังไม่ได้ตรวจ · กฎ stack 11 ข้อกับ ux-085 ใส่แหล่งทางการแล้ว · flutter-22 ครอบคลุม iOS
- `dynamic-website`: ตัวบท GSAP Standard License (ห้ามเฉพาะเครื่องมือสร้างแอนิเมชันแบบไม่เขียนโค้ดที่แข่งกับ Webflow) · path plugin บน cdnjs 3.15.0 ตอบ 200 ครบ
- `thai-marketplace-apis.md` และ `thai-accounting-apis.md`: ตรวจซ้ำราคาแพ็กเกจที่ใช้ API ของ PEAK และ FlowAccount · rate limit รายงานงบทดลองของ PEAK · อายุ timestamp ของ Lazada (7200 วินาที) และ TikTok Shop (5 นาที) · rate limit ของ Lazada (10 qps ต่อร้านใน GetSellerItemLimit) และ TikTok Shop (dynamic QPS) · ผู้พัฒนาที่สมัครได้ของ 3 แพลตฟอร์ม · เหลือ rate limit ของ Shopee ที่เอกสารไม่ระบุ

## 2.24.1 — 2026-10-26

- `security-audit` (`classes-thai.md`): GB Prime Pay ตรวจจากเอกสารทางการแล้ว · ข้อความที่ส่งเข้า background URL ไม่มีลายเซ็น ต้องดึงสถานะซ้ำด้วย `/v1/check_status_txn` แล้วเทียบสถานะและยอด · plugin ทางการไม่ดึงซ้ำ · `gateway-no-refetch` บอกว่าเจ้าที่ไม่ลงชื่อ การดึงซ้ำเป็นทางเดียวที่กันปลอม

## 2.24.0 — 2026-10-26

- `llm-engineering`: reference ใหม่ `agent-systems.md` สำหรับสร้างระบบ agent ในผลิตภัณฑ์ · เมื่อไหร่ไม่ควรใช้ agent · Loop · Graph · Dynamic ในโค้ด · progress ledger · 3 กลไกที่ทุก framework มี (เพดานรอบแยกจากเงื่อนไขผ่าน · จุดรวมหลังแยก · checkpoint หยุดรอคนแล้วทำต่อ) · เลือก framework ตามภาษาพร้อมสถานะ 2026 (AutoGen archive · Semantic Kernel ย้ายไป Microsoft Agent Framework · Bedrock Agents Classic maintenance · ADK 2.0) · ต้นทุน token · 8 กรณีใช้จริงพร้อมป้ายหลักฐาน · เปิดแหล่งจริง 2026-10-26
- `llm-evaluation-patterns`: หัวข้อ eval ของ agent (เลือก tool · เส้นทาง · สำเร็จกี่ % · ต้นทุนต่องาน) · `agent-llm-architect`: เกณฑ์หยุดเป็นเพดานรอบ งบ token หรือไม่ดีขึ้น 2 รอบ แล้วแต่อย่างไหนถึงก่อน
- `background-jobs` หัวข้อ 9: durable workflow (Temporal · Step Functions) สำหรับงาน agent ที่รันยาวหรือรอคนอนุมัติ · กฎ replay ตรวจกับเอกสาร Temporal 2026-10-26 · agent `ai-engineer` ชี้ไป agent-systems

## 2.23.0 — 2026-10-26

- skill ใหม่ `security-audit`: ตรวจช่องโหว่ทั้งระบบก่อนส่งมอบ 6 ขั้น (สำรวจ · รายการครอบคลุม · ล่า · ตรวจช่องว่าง · ยืนยันโดยตัวใหม่ที่พยายามหักล้าง · ตรวจ record รอบสุดท้าย) · 3 คำตัดสิน confirmed · needs_validation (ไม่มีระดับ ต้องบอกสิ่งที่ขาด) · rejected · ระดับไม่เกินผลกระทบที่พิสูจน์ · hardening ไม่นับเป็น finding · ผล `findings.json` และ `ledger.json` พร้อมตัวตรวจ Node ที่รันบน Windows ได้ (self-test 28/28 · 11/11 · 9/9) และรายงานภาษาไทยที่มีภาษาเจ้าของกิจการ แถว A01–A10 และป้าย PDPA · ประเภทการโจมตีของระบบไทย (ลายเซ็น LINE · ID token ของ LIFF · webhook Omise และ 2C2P · สลิป PromptPay · e-Tax Invoice) ตรวจกับเอกสารทางการ 2026-10-26 · แนวคิดจาก cloudflare/security-audit-skill (MIT) เขียนใหม่ทั้งหมด ไม่คัดข้อความ
  - รอบแดง 2026-10-26 (agent ไม่มี skill ตรวจ repo ทดสอบ): ให้ระดับสูงกับ webhook ที่พึ่ง nginx นอก repo · นับ header ที่ขาดบน API JSON เป็นช่องโหว่ · ไม่มีผู้ยืนยัน · รอบเขียว: IDOR confirmed พร้อม PDPA · webhook เป็น needs_validation ไม่มีระดับ · header ไปอยู่ hardening · ผู้ยืนยัน 4 ตัวแยกจากผู้ล่า
- skill ใหม่ `design-direction-lookup`: ตารางค้นได้สำหรับเริ่มหน้าตา ฟอนต์ไทย 49 · คู่ฟอนต์ไทย-ละติน 37 · look 15 · ชุดสี 68 ชุด ทั้งโหมดสว่างและมืดที่ผ่าน contrast และไม่ใช้สี Tailwind · อุตสาหกรรม 69 (ไทยก่อน) · กฎ UX 146 (กฎไทย 40) · กราฟ 28 · landing 18 · กฎ 7 stack (React · Angular · Blazor · ASP.NET MVC · Flutter · LINE LIFF · PWA) · ตัวค้นที่ตัดคำไทยได้ (holdout 20/20 · ก่อนปรับตัวค้น 19/20) · ตัวร่าง 3 แนวที่ตัดแนว contrast ไม่ผ่าน Inter และฟอนต์ไทยที่ไม่มีคู่ละตินทิ้งก่อนเขียน `docs/DESIGN.md` และหน้าเทียบ · ตัวตรวจข้อมูล `check_data.py` · แนวคิดจาก nextlevelbuilder/ui-ux-pro-max-skill (MIT) ข้อมูลเขียนใหม่ทั้งหมด
  - รอบแดง 2026-10-26 (โจทย์ร้านทองเยาวราช ไม่มี skill): ใช้ Noto Sans Thai คู่ Inter · ไม่ได้ตรวจ contrast และใบอนุญาตฟอนต์
- `ui-craft` ข้อ 0.1 ขั้น 3 · `security-gate` ข้อ 3 · agent `security-engineer` และ `ux-designer` · ตัวกระตุ้นของ `superuser` ชี้ไป skill ใหม่ทั้ง 2 ตัว · `security-gate`: `ยังไม่ยืนยัน` ไม่ติดระดับ · eval ใหม่ 6 เคสในโฟลเดอร์ `evals/` (เคส security ใช้ repo ทดสอบ `shop-api` ที่ฝังช่องโหว่ไว้)

## 2.22.1 — 2026-10-26

- ไอคอน ✅ ❌ ⚠ ราว 1,870 บรรทัดเปลี่ยนเป็นคำตามที่ `human-writing` ห้าม (ตารางใช่/ไม่ใช้ ✓ ✗ · คู่ตัวอย่างใช้ ผิด:/ถูก: · รายการ Anti-patterns ตัดไอคอนออก) · เหลือ 3 จุดใน `pptx-to-html-deck` ที่อ้างข้อความที่สคริปต์พิมพ์จริง

## 2.22.0 — 2026-10-25

- `superuser` ตัวกระตุ้น: แถวใหม่สำหรับปกชุดเอกสาร BRD · SRS · FSD ที่มาจากรูปทรงโลโก้หรือ mockup จริง ชี้ไป `doc-cover-design` (ก่อนหน้านี้ไม่มีตัวกระตุ้นที่ไหนชี้ไป skill นี้ · เอกสารทั่วไปมีแถวในตารางของแกนอยู่แล้ว)
- playbook `ship` ขั้น 9: ผู้ใช้อนุมัติ merge แล้วลบ branch ในขั้นเดียวกันด้วย `gh pr merge --delete-branch` ไม่ถามซ้ำ · `cicd-and-release` ข้อ 4 เพิ่มกฎลบ branch หลัง merge และตั้งค่าลบเองบน GitHub
- `ui-craft`: สคริปต์ใหม่ `scripts/design_tokens.py` ร่าง `docs/DESIGN.md` จาก css ที่โปรเจกต์มีอยู่ (token · สี · ฟอนต์ · ขนาด · ระยะ · มุม · เงา · breakpoint) พร้อมจุดที่หลุดสเกลของข้อ 1–2 · ไม่เขียนทับไฟล์เดิม · self-test 9/9 · ข้อ 0 เรียกใช้ก่อนลอกหน้าตาเดิม · reference ใหม่ `live-and-variants.md` (ลองค่าสดในเบราว์เซอร์ · 3 แบบของชิ้นเดียวในไฟล์ mockup เดิม) · ข้อ 7 จังหวะให้ยิ้มได้ 1 จุดต่อ flow · เช็กลิสต์เพิ่มข้อมูลยากของจริง เน็ตช้า และเป้ากด 44px · แนวคิดจากคำสั่ง `document` `live` `generate` `delight` `harden` ของ pbakaus/impeccable (Apache-2.0 · ตรวจ 2026-10-25) เขียนใหม่ ไม่คัดข้อความ
- agent `image-artist` ย้ายไป `graphic-design` · ที่อ้างถึงเปลี่ยนเป็น `graphic-design:image-artist` · `graphic-designer` ตัด "LINE rich menu" ออกจากคำอธิบาย (skill อยู่ graphic-design แล้ว)
- `reverse-engineering` รับเนื้อหาจาก plugin `reverse-engineer` ที่ยุบแล้ว: reference ใหม่ `firmware.md` (Binwalk · Unblob) · `web-and-network.md` เพิ่ม mitmproxy · tshark · robots.txt · `android-apk.md` เพิ่มขั้น ADB พร้อมกฎขออนุญาตแยก · `native-binaries.md` เพิ่มตัวเลือก ilspycmd และชุดผลของ Ghidra · `tools.json` 12 เครื่องมือพร้อมแหล่งติดตั้งทางการ และ `scripts/check-tools.mjs` ตรวจว่าเครื่องมีอะไรโดยไม่ดาวน์โหลด · แม่แบบรายงาน 4 ไฟล์ใน `templates/` · กฎทำบนสำเนา + SHA-256
- `reverse-engineering` สคริปต์ใหม่ 5 ตัว (Python มาตรฐานล้วน อ่านอย่างเดียว ไม่ดาวน์โหลด): `dotnet_meta.py` รายชื่อ class · method · P/Invoke ของ .NET โดยไม่ต้องมี ilspycmd (จำนวน type และ method ตรงกับ .NET reflection บน System.Configuration.dll) · `wasm_info.py` · `sqlite_inspect.py` (ปิดค่าลับในแถวตัวอย่าง) · `ipa_inventory.py` (iOS) · `evm_selectors.py` (smart contract · keccak256 ในตัว) · 4 ตัวหลังมี `--self-test` ส่วน `dotnet_meta.py` ยังไม่มี (ตรวจกับ .NET reflection แทน)
- agent `reverse-engineer` รับกฎจาก `reverse-engineer-analyst`: ตรวจเครื่องมือก่อนเริ่ม · ขออนุญาตก่อนดักทราฟฟิก ใช้ adb หรือ flash · 1 agent ต่อ 1 เป้าหมาย
- คำสั่ง `/reverse-engineer:re` เลิกแล้ว ใช้ skill `reverse-engineering` หรือสั่ง agent `reverse-engineer` แทน
- ผู้ที่ติดตั้ง plugin `reverse-engineer` ไว้: `/plugin uninstall reverse-engineer` · ใช้ skill `software-company:reverse-engineering` และ agent `software-company:reverse-engineer` แทน

- `logging-standards`: โค้ด logger ทั้ง Node และ Python ตัด `\r\n\t` ออกจากข้อความหลักด้วย (เดิมตัดแค่ค่า ทำให้ปลอมบรรทัด log ได้) · รันทดสอบจริง 2026-10-25
- `doc-cover-design` ข้อ 7: ลูกทีมเปิด agent ต่อเองไม่ได้ → ผู้ออกแบบส่งปก 3 แบบเป็นไฟล์ หัวหน้าทีมเปิดผู้ตรวจโหวต (บทเรียน Speak Go 2026-10-15)

## 2.21.0 — 2026-10-23

- reference ใหม่ 4 ไฟล์ (ข้อเท็จจริงจากเอกสารทางการที่เปิดตรวจ 2026-10-23 · ที่หาไม่พบติด (ยังไม่ได้ตรวจ)) — `ui-craft` → `references/figma-to-code.md`: Figma MCP server แบบ remote กับ desktop · แผนและโควตาตามที่นั่ง · variables → token · component → mockup HTML · เมื่อไหร่ข้าม Figma · `project-doc-set` → `references/docs-site.md` (ลิงก์จาก `technical-writer` ด้วย): เทียบ MkDocs Material · Docusaurus · Starlight · VitePress · ผลทดสอบค้นหาภาษาไทย (Pagefind 6/9 · lunr-languages 6/9 · MiniSearch ค่าตั้งต้น 0/9 · MiniSearch + Intl.Segmenter 9/9) · `data-import-export` → `references/thai-accounting-apis.md`: PEAK · FlowAccount (แพ็กเกจ · token · ลายเซ็น · UAT · rate limit · webhook) · TRCLOUD · AccRevo · Express · `ecommerce-patterns` → `references/thai-marketplace-apis.md`: Shopee · Lazada · TikTok Shop (สมัคร · ลายเซ็น · token · endpoint ออเดอร์ สต็อก ส่งของ · webhook · sandbox) · LINE SHOPPING กับ LINE Pay ไทย · ZORT · BentoWeb · BigSeller
- skill ใหม่ `infra-as-code` — สร้างเครื่องและฐานข้อมูลบนคลาวด์จากโค้ด: เมื่อไหร่คุ้มกว่า VM เดียว + docker compose · OpenTofu (MPL-2.0 · Linux Foundation · CNCF Sandbox) เป็นค่าเริ่มต้น เทียบ Terraform (BSL 1.1 ตั้งแต่ 1.6.0) และ Pulumi · state มีล็อก (`use_lockfile`) และเลี่ยงค่าลับใน state · แปะ plan ใน PR และ apply production รออนุมัติ · drift ด้วย `-detailed-exitcode` · budget แค่เตือนไม่หยุดจ่าย · region ในไทย (AWS `ap-southeast-7` · Google Cloud `asia-southeast3` · Azure ยังไม่มี) · Kubernetes เมื่อทีมดูแลไหว · ชี้ skill ของผู้ขาย (azure-skills · hashicorp/agent-skills · aws/agent-toolkit-for-aws) · ตัวอย่าง OpenTofu 1 VM + 1 DB ผ่าน `tofu validate` · ตรวจ 2026-10-23
- skill ใหม่ `data-analysis` — ตอบคำถามธุรกิจจาก CSV · Excel · SQL export: เริ่มจากการตัดสินใจที่ตัวเลขจะเปลี่ยน · ทำความสะอาดไฟล์ไทย (utf-8-sig/cp874 · พ.ศ. · ตัวคั่นหลักพัน · เลขไทย · ช่องว่างกับ 0 กับ `-`) · สคริปต์รันซ้ำได้ ทุกบรรทัดผลมีรหัส `[Fn]` ให้ข้อค้นพบอ้าง · กราฟ 1 รูป 1 ข้อความ ฟอนต์ Sarabun และ matplotlib 3.11 ขึ้นไป (3.10 วรรณยุกต์ซ้อนสระบนหาย) · ข้อจำกัด (ขนาดตัวอย่าง · ข้อมูลหาย · ความสัมพันธ์ไม่ใช่เหตุ) · PDPA (ข้อมูลรวมหรือแฝงชื่อ · ไม่วางข้อมูลส่วนบุคคลใน prompt) · ตัวอย่างจริงใน `assets/` (ข้อมูลตัวอย่าง 72 แถว → 3 ข้อค้นพบ คิดซ้ำด้วย `csv` ล้วนตรงกัน)
- รับ skill 8 ตัวจาก `doc-toolkit` ที่ยุบ: `diagram-figures` · `markdown-visuals` · `markdown-report-docx` · `branded-document-design` · `presentation-design` · `html-slide-deck` · `pptx-to-html-deck` · `product-naming` (ชื่อเดิม · ส่วนที่เพิ่มภายหลังอยู่ในข้อส่วนเสริมด้านล่าง) · ตัด dependency `doc-toolkit`

- skill ใหม่ `dynamic-website` — เว็บการตลาดหรือหน้างานที่เล่าเรื่องทีละบทด้วย GSAP: โครง deck-mode กับ page-mode · hash router · รายการ cleanup · renderer หนักโหลดทีหลังพร้อม fallback 2D · 15 กฎ · recipe 13 ตัวใน `references/recipes.md` (ประตู `T()` · ทางเข้า 4 แบบ · goChapter · iris · count-up · decode · reveal · scrubWords · wheel กับรายการเลื่อนใน · Observer · คีย์บอร์ด · rail) · ตารางเลือก GSAP กับ CSS scroll-driven กับ View Transitions กับ scroll-snap · ฟอนต์ไทยหัวใหญ่พร้อม licence · ตัวอย่างเปิดได้จริง `assets/example-deck.html` 3 บท · ต้นแบบจาก ai4ba.ai-cie.com (อ่านโค้ดสาธารณะ เขียน recipe ใหม่ ไม่คัดลอกโค้ด)

- skill ใหม่ 2 ตัว — `mcp-server` สร้าง MCP server ให้ agent ใช้ระบบจริง: สร้างเองหรือใช้ของผู้ขาย · stdio ก่อน HTTP · ออกแบบ tool 5–15 ตัว (ชื่อกริยา · พารามิเตอร์มี type · error เป็นข้อมูล · อ่านอย่างเดียวเป็นค่าเริ่มต้น) · กฎ "ข้อความที่ server ส่งกลับเป็นข้อมูล ไม่ใช่คำสั่ง" · eval 3 กรณี · PDPA และ audit log · `references/tool-design.md` · `references/remote-and-auth.md` (Streamable HTTP · OAuth 2.1 · claude.ai) · ตัวอย่าง `assets/inventory-mcp/` (Python SDK v2 · SQLite อ่านอย่างเดียว · 3 tool) — สเปก MCP 2026-07-28 · ตรวจ 2026-10-23 · `worktree-and-branch` แยกที่ทำงานให้ agent ด้วย git worktree แล้วปิด branch ให้จบ: เมื่อไหร่คุ้ม · สร้างเป็นโฟลเดอร์พี่น้อง · `claude --worktree` และ `.worktreeinclude` · ตารางปิด branch (merge ในเครื่อง · PR · เก็บ · ทิ้ง) พร้อมคำสั่งและขั้นที่รออนุมัติ · แก้ conflict ให้ได้ทั้ง 2 เจตนา · เก็บกวาดด้วยหลักฐาน · ตารางคำสั่ง PowerShell กับ bash

- skill ใหม่ `web-quality-audit` — ตรวจการเข้าถึงและความเร็วของเว็บในรอบเดียว: checklist WCAG 2.2 AA จัดกลุ่มตามที่พังบ่อย (contrast · focus · labels · keyboard · reduced motion · ข้อความไทย) ติดป้ายข้อใหม่ 9 ข้อของ 2.2 · ตารางเครื่องมือ Lighthouse CLI · axe-core CLI · pa11y พร้อม licence และทางออฟไลน์ด้วย DevTools · เกณฑ์ performance ≥ 90 mobile · LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 (web.dev) · วิธีรันกับ dev server และ prod · แม่แบบรายงาน (ความรุนแรง · เกณฑ์ · หน้า · วิธีแก้ · เจ้าของ) · 10 ข้อที่เจอซ้ำในเว็บไทย · แนวคิดจาก wshobson `accessibility-compliance` (MIT · เขียนใหม่)
- `app-verifier-setup` — `references/builtin-verify.md`: Claude Code มี `/run` · `/verify` · `/run-skill-generator` ติดเครื่อง (code.claude.com/docs/en/skills · 2026-10-23) · ตัดสินใจ: โปรเจกต์บน Claude Code สร้าง skill ชื่อ `verify` ที่ `.claude/skills/verify/SKILL.md` ในรูปแบบนั้น (แทนที่ตัวติดเครื่อง · ถูกรันก่อน commit) แล้วเติมสัญญาสำหรับทดสอบ · แผนที่ฟีเจอร์ · การพิสูจน์ว่าจับของผิดได้ · ลิงก์จาก `app-verifier-upkeep`
- `spec-to-code-loop` — รับคำว่า TDD · test-driven · "เขียน test ก่อน" ใน description และย่อหน้าเทียบ red→green→refactor กับวงรอบต่อ 1 ข้อกำหนด · ตัวกระตุ้นใหม่ TDD → `spec-to-code-loop` + `testing-standards` · ตัวกระตุ้น `web-quality-audit`
- `legacy-spec-recovery` — `references/framework-upgrade.md`: playbook อัปเกรด framework ต่อ stack (.NET Framework → .NET 8 · Angular major · Python 2 → 3 / Django LTS · Node LTS): inventory → compatibility matrix → spike บน worktree → `principle-replace-then-delete` → หลักฐาน regression · คู่มือทางการตรวจว่าเปิดได้ 2026-10-23 · ลิงก์จาก `principle-replace-then-delete`
- `api-conventions` — `references/contract-testing.md`: OpenAPI เป็นสัญญา · Schemathesis (MIT) · Prism (Apache-2.0) · Dredd เลิกดูแลแล้ว · Pact เมื่อผู้เรียกแยกทีม · `oasdiff breaking` ทุก PR · ลิงก์จาก §11 และ `web-service-essentials` §9
- ทิศทางภาพและความลึก (จากงานค้นคว้า 2026-10-22): `ui-craft` ใหม่ `references/web-looks.md` 11 look (อารมณ์ · ความกล้าที่เข้าทาง · ตัวอย่างจริง 2 ชิ้นที่เปิดตรวจ 2026-10-23 · token ตั้งต้น · คำเตือน · ชื่อ look ใช้คำเรียกของ bergside/awesome-design-skills (MIT) ไม่ใช้กฎของชุดนั้น) และ `references/depth-and-flourish.md` (หลัก 6 ข้อจาก Refactoring UI · Josh Comeau · Vercel guidelines · ภาษาความลึก 4 แบบ เลือกภาษาเดียว · สูตร CSS/SVG 10 ข้อเขียนเอง · Baseline ตาม MDN 2026-10-23) · ข้อ 0.1 ขั้น 2 ไม่มีแอปอ้างอิงให้เลือกจาก Siteinspire หรือ Awwwards · ขั้น 3 ทุกแนวบอก look และความกล้า 1 จุด (แนวคิดจาก anthropics/skills `frontend-design` · Apache-2.0) · ข้อ 9 ผู้ตรวจตอบ "กล้าขึ้นหรือเงียบลง" (จาก pbakaus/impeccable · Apache-2.0) และเว็บสาธารณะส่ง `graphic-design:design-critic` ด้วยเสมอ · `web-app-design` `tokens.md` เพิ่ม `--shadow-color` · `--elev-1` ถึง `--elev-3` เงา 2 ส่วน · สูตรมุมซ้อน · `dynamic-website` ข้อ 6 กฎคู่ไทยกับละติน และแก้ IBM Plex Sans Thai เป็นไม่มีหัว
- ส่วนเสริมจากการเทียบตัวต่อตัวกับ skill เปิด (2026-10-22 · เขียนใหม่ด้วยคำเรา ระบุที่มาในไฟล์) แยกตามหมวด:
  - เอกสารและแผนงาน: `srs-writing` หัวข้อการจัดสรรข้อกำหนด (ISO 29148 ข้อ 2.6) และระบบที่มี AI/ML 6 ข้อ พร้อมตารางเลือกหัวข้อตามชนิดโปรเจกต์ · `fsd-writing` เทียบ FSD กับโค้ดจริง · `user-story-writer` ช่อง `Blocked by` แทน `Dependencies` · `product-roadmap` เกณฑ์สำเร็จเป็นผลลัพธ์พร้อม counter-metric · `architecture-review` ไล่ 6 มุมมองและให้คะแนนความเสี่ยงจากหลักฐาน · `adr-writer` ดัชนี ADR และวิธียืนยันว่ายังทำตาม · `reference-app-research` ทะเบียนแหล่ง · `release-notes` breaking change ต้องบอกว่าเปลี่ยนอะไร ใครโดน ย้ายอย่างไร · `pr-description-template` หัวข้อ `Evidence` และ `Merge Danger` · `project-doc-set` แม่แบบ Release Notes ภาษาไทย · agent `technical-writer` เกณฑ์นับคำใช้กับภาษาอังกฤษเท่านั้น
  - โค้ด รีวิว และ test: `bug-report` ทำซ้ำเองก่อนเชื่อและปัดข้ออ้าง 4 แบบ · `bug-inbox-triage` เช็กก่อนว่าแก้ไปแล้วหรือยัง · `code-review` ล็อกช่วง commit ด้วย SHA และโต้ข้อค้นพบด้วยหลักฐาน · `commit-message-format` วัดแบบแผนของ repo ก่อนเขียน · `blast-radius` เทียบแผนกับ diff จริงหลังแก้ · `code-orientation` รายการตรวจแบบแผนก่อนแก้โค้ด · `testing-standards` ต้องบอกได้ว่าโค้ดเปลี่ยนตรงไหน test จะแดง และลองพังในหัว 5 แบบ · `spec-to-code-loop` ตรวจแผนเอง 5 ข้อ · `coding-evals` รายงาน pass@k คู่กับ pass^k · `e2e-testing-patterns` test ที่กักไว้ต้องมีวันหมดอายุ · `feature-kickoff` หัว task 3 บรรทัด (Files · Interfaces · Failing test) · `readable-code` · `lazy-coding` · `code-gardener` · `onboard` กฎย่อยเรื่องชื่อ การลบ และการรัน README บนเครื่องสะอาด · playbook `feature` และ `ship` มีตารางข้ออ้างที่เจอบ่อยพร้อมความจริง
  - ความปลอดภัย: `security-gate` เลือกชุดกฎ semgrep ตามภาษาและรายงานสิ่งที่ไม่ได้รันก่อนคำตัดสิน · reference ใหม่ `security-gate/references/dependency-updates.md` (สแกน · จัดกลุ่มตามความเสี่ยงจริง · อัปเดตทีละขั้น · พิสูจน์ก่อนปิด) · `owasp-top10` 1 ช่องโหว่ต่อ 1 รายการพร้อมระดับ ASVS · `threat-model` โหมดเพิ่มทีละส่วน · สิ่งที่ระบบต้องทำไม่ได้ · STRIDE ต่อ data flow · `config-and-secrets` gitleaks เป็น pre-commit hook และรันซ้ำใน CI · `docker-sandbox` mount ที่ไม่ต้องเขียนใส่ `:ro` · `principle-secure-by-default` ลิงก์ OWASP Cheat Sheet (ลิงก์อย่างเดียว เพราะ CC-BY-SA) · `legacy-spec-recovery` และ `reverse-engineering` ตั้ง `allowed-tools`
  - ระบบที่รันอยู่: `observability-basics` งบความผิดพลาดและ burn rate แจ้งเตือน 3 ระดับ (14.4 · 6 · 1) · `incident-response` ตารางอัปเดตแยกกลุ่มผู้รับ (ทีม · ผู้บริหาร · ลูกค้า · PDPC ภายใน 72 ชั่วโมง) · `incident-runbook-template` ทุกขั้นแก้ต้องมี VERIFY และตัวตรวจคำสั่งเสื่อมใน CI · `postmortem-template` ช่อง `Trigger` และแบบย่อสำหรับเหตุเล็ก · `cicd-and-release` ตารางอาการที่เจอบ่อย 5 แถว · `web-service-essentials` ตัวอย่าง liveness · readiness · startup probe ของ Kubernetes
  - API ข้อมูล และ stack: `api-conventions` เช็กลิสต์ก่อนปล่อย endpoint ใหม่ · `api-design` แก้สเปกก่อนโค้ด · `error-handling-patterns` ตรวจก่อนส่ง 5 ข้อ · `background-jobs` สถานะงานเป็นเครื่องสถานะ · `database-design` กับดัก PostgreSQL 9 ข้อพร้อมเลขรุ่น · `stack-sql` partial index และตารางบวม · `stack-dotnet` ผลล้มที่คาดได้คืนเป็น `Result<T>` · `stack-python` จัดแพ็กเกจด้วย `uv add` และสคริปต์ PEP 723 · `stack-typescript` ลิงก์ Vercel `react-best-practices` · `stack-mql` กับดัก 6 ข้อ · `mobile-engineering` ตารางเลือก Expo หรือ bare React Native
  - งานเฉพาะสาขา: `llm-engineering` query transform ของ RAG 4 แบบ · `legal-document-systems` ข้อสัญญาตายตัว 10 ข้อพร้อมธง RED · YELLOW · GREEN · `smart-contracts` และ `web3-design` ลำดับตรวจความปลอดภัย 5 ขั้น · `fintech-design` เริ่มจากกวาดหาข้อมูลบัตรที่ PCI-DSS ห้ามเก็บ · `ecommerce-design` เดินทุก control ของ checkout ก่อนตั้งสมมติฐาน · `healthcare-systems` และ `healthcare-design` ลิงก์ anthropics/healthcare `fhir-developer` (ลิงก์อย่างเดียว)
  - ภาษาไทย หน้าจอ และสไลด์: `i18n-and-locale` กฎถ้อยคำไทย · ปี 2 หลัก · เลขไทย และ reference ใหม่ `references/thai-text-tools.md` (PyThaiNLP · ตรวจเลขบัตรประชาชน · ที่อยู่ · เรียงลำดับด้วย ICU · ตัดข้อความที่ขอบ grapheme) · `pdpa-compliance` ตารางมาตราที่อ้างบ่อย · `product-naming` ชื่อไทยทางการตามหลักทับศัพท์ · `ui-craft` กฎถ้อยคำบนหน้าจอ 4 ข้อและตารางร่องรอยที่ฟ้องว่า AI วาด · `web-app-design` token การเคลื่อนไหว `--ease` `--ease-io` · `windows-app-design` ตารางเลือกเงาแอปและขนาดหน้าต่างเริ่มต้น · `seo-audit-checklist` ลำดับแก้ 5 ชั้นและกลุ่มหน้าที่ควรดันก่อน · `html-slide-deck` หน้าต่างผู้พูด (กด `S`) และ `check_deck.py` จับหน้าที่สูงเกิน 1080 px · `presentation-design` งบต่อแผ่นนับเป็นบรรทัดแทนคำ และรายการที่ทำให้ดูเหมือนเด็คสำเร็จรูป
- description ใน `plugin.json` และ `marketplace.json` นับ skill ตรงของจริงแล้ว (95 skill · 29 command · 39 agent) · `observability-basics` ข้อความ "แจ้งเตือน 2 ระดับ" แก้เป็น 3 ระดับให้ตรงกับตาราง

## 2.20.1 — 2026-10-22

- ตรวจ plugin ตามแบบตรวจ: ชื่อ plugin ของ `polished-document-style` · `branded-document-design` · `html-slide-deck` · `pptx-to-html-deck` ชี้ `doc-toolkit` · เลขข้อที่ชี้แกน superuser ผิด · สารบัญให้ reference ยาว 10 ไฟล์ · กฎ `X-Request-Id` ใน `logging-standards` ตรงกับ `web-service-essentials` · SEV1–4 ใน runbook · คำสั่ง test และ git ที่พ่นผลยาวมี `tail`/`head`/`-n` · path ที่ใช้ backslash เปลี่ยนเป็น `/` · คำอธิบาย plugin นับ 81 skill + 29 command

## 2.20.0 — 2026-10-22

- `skills/superuser/SKILL.md` เหลือเฉพาะส่วนของสาขา (กฎเพิ่ม · playbook · agent · รออนุมัติ · ไฟล์กลาง) ขึ้นต้นด้วย "เปิด `superuser:superuser` ก่อน" — แกนของหัวหน้าทีมอ่านจาก plugin `superuser` 3.0.0 ที่เดียว ไม่คัดลอกบล็อกกลางอีก (50 KB → ราว 12 KB)
- `dependencies` ใส่ช่วงเวอร์ชัน `{ "name": "superuser", "version": "^3.0" }` และเพิ่ม `{ "name": "doc-toolkit", "version": "^1.0" }` (skill เอกสาร สไลด์ รูป ประชุม 15 ตัวที่ย้ายออกจาก superuser)
- `playbook-review.md` และ `playbook-unattended-run.md` รับบล็อกกลางจาก `superuser` เหมือนสาขาอื่น (ออกจาก `OPT_OUT`) · ส่วนของงานโค้ด (diff · `BUILD-PLAN.md` · commit ทีละชิ้น · worktree · sandbox) อยู่หัวไฟล์และขั้น 1

## 2.19.0 — 2026-10-21

- `html-slide-deck` · `pptx-to-html-deck` ย้ายไปเป็นของกลางใน plugin `superuser` · ใช้ได้เหมือนเดิมทาง `dependencies`

## 2.18.0 — 2026-10-21

- skill ทั่วไป 29 ตัว (หลักการ · ตรวจงาน · แบ่งงาน · เอกสาร · รูป · สไลด์) ย้ายไปเป็นของกลางใน plugin `superuser` · ได้กลับมาทาง `dependencies` เหมือนเดิม
- ส่วนเฉพาะงานโค้ดของ skill เหล่านั้นอยู่ที่ `superuser` → `references/code-extensions.md` · `work-session-context` → `handoff`

## 2.17.0 — 2026-10-21

- ใช้ของกลางจาก plugin `superuser` ทาง `dependencies` (skill `human-writing` · `answer-shape` · `simplify` · `no-ai-look` · `commit-log` · `agent-patterns` · agent `reviewer` · `brainstormer` · `learning-reviewer` · hook) · สำเนาในนี้ย้ายออกแล้ว · zip สำหรับ claude.ai ยังมีของกลางในตัว
- agent โหลด skill หลักตั้งแต่เริ่ม (`skills:` — งานเขียน `human-writing` · งานโค้ด `simplify` · งานภาพ `no-ai-look`)
- แม่แบบเอกสารทุกตัว (runbook · PR · release notes · architecture review · security · SEO · retro · BRD · PRD · test plan …) ไม่มีอีโมจิแล้ว · ระดับความรุนแรงและสถานะใช้คำ ตรงกับ `human-writing`
- diagram ในเอกสารโปรเจกต์ (BRD · SRS · FSD · ADR · ER · flow) ไปที่ `diagram-figures` แบบเดียว · Mermaid เหลือแค่ README · PR · โน้ตในโค้ด (`software-diagrams` · `polished-document-style` · `srs-writing` · `project-doc-set` · `user-story-writer`)
- `polished-document-style` เป็น skill จัดรูปเอกสารทั่วไป (Markdown · Word · PDF) · เพิ่มหัวข้อเอกสาร Office ภาษาไทย · bullet ไม่ซ้อน · คำสถานะ 5 คำ
- คำอธิบายที่ทับกันแยกขอบเขตชัดขึ้น: `commit-message-format` ↔ `commit-log` · `simplicity-first` ↔ `simplify` · `markdown-report-docx` ↔ `thesis-writing` · `graphic-design` ↔ plugin graphic-design · `spell-out-abbreviations`

## 2.16.0 — 2026-10-21

- skill ใหม่ `owasp-top10` — ระบบเว็บแอปและ API ที่ส่งมอบต้องผ่าน OWASP Top 10:2025 (A01–A10): สิ่งที่ต้องมี · วิธีพิสูจน์ (test ชื่อ `A0x_` + เครื่องมือ) · ภาษาเจ้าของกิจการ · วิธีเขียนตาม stack (.NET · TypeScript/Node/Angular · Python · SQL) · แม่แบบรายงานก่อนส่งมอบ · ร่างข้อกำหนดในสัญญาและ NFR ใน SRS
- ผูกเข้างานเดิม: playbook `feature` (ทำตอนเขียน) · `ship` และ `new-project` (รายงานต้องไม่มีข้อไม่ผ่าน) · `security-gate` · `principle-secure-by-default` · `code-review-checklist` · `srs-writing` · ตัวกระตุ้นใน `superuser` · agent `security-engineer` · `developer`
- `threat-model` · `security-scan`: รายการ OWASP เปลี่ยนจากฉบับ 2021 เป็น 2025

## 2.15.0 — 2026-10-21

- `status-report`: `docs/BUILD-PLAN.md` เพิ่ม 3 อย่าง — คอลัมน์ "ใครทำ · ใครตรวจ" (ตารางสถานะล่าสุด และบรรทัดประวัติสถานะ) · บรรทัด "ภาพรวม" (เสร็จ N/ทั้งหมด · กำลังทำ · ติด · ไม่ผ่านตรวจ) · ตาราง "ทีมตอนนี้" ราย agent · BUILD-PLAN เดิมต้องเติม 2 คอลัมน์ใหม่ก่อนตัวตรวจจะผ่าน
- `coding-evals`: ชุดงานจริง 8 งานอยู่ที่ `evals/coding/` ของ SQT-Marketplace พร้อมสคริปต์ `run-coding.mjs` (ตรวจชุดงาน · เทียบ 2 รุ่น · ให้คะแนนอัตโนมัติ)

## 2.14.0 — 2026-10-20

- skill ใหม่ `stack-mql` — เขียนและตรวจ MQL4 / MQL5 (Expert Advisor · indicator บน MetaTrader 4/5): ความต่าง MT4 กับ MT5 · ตัวตรวจก่อนส่งออร์เดอร์ (volume · ราคา · stops level · freeze level · margin · จำนวนออร์เดอร์) · state ที่กู้คืนได้หลังรีสตาร์ท · backtest จาก command line · กฎ MQL5 Market · ขายเอง
- `developer` เพิ่ม `stack-mql` ในตาราง stack · `quant-analyst` ใช้ `stack-mql` กับงาน EA
- ชุด prompt คู่กัน: `prompt/software-company/prompt-trading-system.md` · `prompt-ai-feature.md` · `prompt-sell-product.md` (ใหม่) และฉบับใหม่ใน `prompt-operations.md` (6 ดูแลประจำ) · `prompt-existing-code.md` (6 ไม่มี source) · `prompt-release.md` (4 แอป Windows) · กฎ "งานเฉพาะสาขา" ใน `prompt-new-project.md`

## 2.13.0 — 2026-10-19

- รับ skill กลาง `no-ai-look` จาก `superuser` · agent ที่ทำงานภาพ (`ux-designer` · `graphic-designer` · `image-artist` · `growth-specialist` · `technical-writer`) ทำตามและตรวจก่อนส่ง
- skill งานภาพ 15 ตัวมีหัวข้อ "ไม่ให้ดูเหมือน AI ทำ" ชี้ไปข้อ 3 ของ `no-ai-look` (ui-craft · web/mobile/windows-app-design · graphic-design · presentation-design · html-slide-deck · pptx-to-html-deck · branded-document-design · polished-document-style · doc-cover-design · diagram-figures · software-diagrams · markdown-visuals · image-generation)
- ตัดของที่ขัด `no-ai-look` ออก
  - `polished-document-style`: เลิกใช้อีโมจิทั้งเอกสาร (หัวข้อ H1 · กล่องข้อความ · ป้ายสถานะ · ตาราง) ใช้คำตัวหนาแทน · แม่แบบ `fsd-writing` · `document-naming` · `project-bootstrap` ตามไปด้วย
  - `diagram-figures`: เลิกแถบสีหนาข้างการ์ด ใช้หัวการ์ดพื้นสีทึบ
  - `ui-craft` หน้าสารบัญ mockup: ตัดแสงฟุ้ง · ไล่สี · ป้ายเหนือหัวข้อ · เคอร์เซอร์กระพริบ · เงาเรือง · รูปซูม · สีสำรองม่วง-ฟ้า → `#2A78D6`
- `ui-craft` แกน "พลังของสี": เปลี่ยนคำแนะนำแถบสีหนาข้างการ์ด เป็นหัวการ์ดพื้นสีทึบ (แถบข้างการ์ดมุมมนคือสัญญาณ AI เว้นแต่บอกสถานะ)

## 2.12.0 — 2026-10-18

- `test-case-template` ช่อง **Oracle** ใหม่ — ผลที่คาดหวังมาจากไหน `[D]` เจ้าของงาน · `[R]` กฎทั่วไป · `[A]` คนสร้าง · `[O]` หน้าจอ · ทุก TC ต้องมี `[D]` หรือ `[R]`
  - กฎ "อย่าอบบั๊ก": ตัวเลขเงินคิดจาก `[D]` + `[R]` ก่อนเปิดระบบ พร้อมวิธีคิด · ห้ามลอกจากหน้าจอ
  - BR ที่มีตัวเลข = ค่าขอบ 3 ค่า · ช่อง **Check when** (ทันที · หลังรีโหลด) · ตาราง coverage matrix + traceability ท้ายไฟล์
- แม่แบบแผนทดสอบ: coverage matrix ในหัวข้อ 3 · เกณฑ์ผ่านวัดได้ (P1 ผ่านหมด · ≥ 95% ต่อเบราว์เซอร์ · Not run = ล้ม) · หัวข้อ 8 Plan Quality "ถ้าพังแบบนี้ → TC ไหนล้ม"
- agent `qa-tester`: ผลไม่ตรง → ห้ามแก้ผลที่คาดหวัง · จำแนก `app` / `plan` / `test` ลง `triage.json` · ฝังบั๊กด้วย `BUG_MODE` เพื่อวัดว่าแผนจับได้ X / Y
- `e2e-testing-patterns` หัวข้อใหม่ Expected Values and Failing Tests
- ที่มา: บท "สบายใจ สปา: จากบันทึกสัมภาษณ์ สู่เว็บและแผนทดสอบ"

## 2.10.1 — 2026-10-18

- ปุ่มของเด็ค HTML (`html-slide-deck` · `pptx-to-html-deck`) แยกหน้ากับ player ออกจากกัน
  - ← → · PageUp PageDown · คลิกขอบ · ปัดจอ = เปลี่ยนหน้าเท่านั้น
  - Space = เล่น / หยุด player ของหน้านั้น (ทัวร์แผนภาพ · ขั้น On Click) · หน้าที่ไม่มี player ไม่ทำอะไร
  - ↓ ↑ = player ขั้นถัดไป · ขั้นก่อนหน้า
  - เปลี่ยนหน้าทุกครั้ง player หยุดและกลับไปขั้นเริ่มต้น ทั้งไปหน้าและถอยกลับ
- `check_html_deck.py` เดินเด็คด้วย ↓ ทุกขั้นและ → ทุกหน้า และตรวจว่า player reset ทุกครั้งที่เข้าหน้าใหม่

## 2.10.0 — 2026-10-18

- skill ใหม่ `test-evidence` — รันเคสแล้วเก็บหลักฐานครบในรอบเดียว
  - ภาพทุกขั้น → GIF 1 ไฟล์ต่อเคส: แถบบนบอกรหัสเคส · ชื่อ · ขั้น n/N · ป้าย PASS/FAIL · คำบรรยายใต้ภาพ (ทำอะไร → เห็นอะไร) · กรอบแดงจุดที่ผิด · ภาพปิดสรุปผล คาดว่า / ที่เกิดจริง
  - ขนาดตายตัว: กว้าง 1280 px · หัว 24 px · คำบรรยาย 28 px (ย่อเหลือ 800 px ยังอ่านได้) · ฟอนต์ Sarabun + ชุดลูกศรฝังใน skill
  - รายงาน `qa/reports/<run-id>-test-report.md` สร้างอัตโนมัติ: สรุปจำนวน · ผลรายเคสพร้อมลิงก์ · เคสที่ไม่ผ่านพร้อมภาพ · เคสที่ยังไม่ได้รัน
  - `results.csv` → Excel: คอลัมน์ Result · Test result · Evidence (ลิงก์) · `record_results.py` ลงผลใน Excel ที่ผู้ใช้ส่งมาเองได้ทุกหน้าตา
  - สคริปต์ 2 ตัวมี `--self-test`
- `test-case-template/scripts/build-test-workbook.py` เพิ่มคอลัมน์ `test_result` · `evidence` ต่อจาก `result` และ `--results` เติมผลจากรอบทดสอบ
- agent `qa-tester` ใช้ `test-evidence` ทุกครั้งที่รันเคส

## 2.9.0 — 2026-10-16

- `project-doc-set` ข้อ 3.1 ใหม่ **ทะเบียนจุดค้าง** — เมื่อผู้ใช้ถามว่าเอกสาร DRAFT ยังติดตรงไหน ตอบเป็นไฟล์ Excel ไม่ใช่ข้อความในแชต
  - สคริปต์ `scripts/open_items.py` อ่าน `.docx` ทั้งชุด รวมตารางคำถาม ข้อสมมติที่ยังไม่ตัดสิน ตารางลงนาม และป้าย `(รอยืนยัน)` `(รอวัด…)` เป็น `<CODE>-OPEN-ITEMS.xlsx` · แผ่นสรุปนับด้วยสูตร COUNTIFS · แยก 5 ประเภท (เจ้าของตัดสิน · ทีมตัดสิน · กฎหมาย · วัดจริง · ลงนาม) · มี `--self-test`
  - ข้ามประวัติการแก้ไข สารบัญ บรรทัดอธิบายป้าย และ `(รอบหลัง)` · ต้องเปิดอ่านด้วยตาก่อนส่ง
  - รายการตรวจข้อ 7 เพิ่มข้อทะเบียนจุดค้าง
- ที่มา: LiteNet v0.5 (6 ฉบับ) ได้ 75 รายการ

## 2.8.0 — 2026-10-15

- skill `reverse-engineering` แกะซอฟต์แวร์ด้วยเครื่องมือในเครื่องล้วน ไม่ใช้ MCP (Model Context Protocol) server และไม่ดึงแพ็กเกจจาก npm ตอนรัน
  - ก่อนเปิดเป้าหมายต้องมีบันทึกสิทธิ์ · สมุดหลักฐาน (ข้อสรุป · เลขหลักฐาน · ป้าย `จากแหล่ง` `ตรวจจริง` `อนุมาน` `ยังไม่ได้ตรวจ`) · ทำเฉพาะเป้าหมายและขั้นที่ตกลง
  - ทุกอย่างที่รันเป้าหมาย เกาะ process หรือแก้อุปกรณ์ ต้องถามผู้ใช้ทุกครั้ง · ถูกปฏิเสธแล้วห้ามขอซ้ำด้วย input เดิม · เป้าหมายที่ไม่น่าไว้ใจรันใน `docker-sandbox` เท่านั้น · ไม่ช่วยเลี่ยง DRM licence anti-cheat ไม่ทำโปรแกรมโกงหรือ malware · เครื่องมือเสียเงินต้องเป็นสัญญาอนุญาตของผู้ใช้
  - playbook ตามชนิดเป้าหมายใน references/: `javascript-electron` · `native-binaries` (PE · ELF · Mach-O · .NET · Ghidra headless) · `android-apk` · `web-and-network` (เว็บแอป · HAR · pcap) · `runtime-observation` · `evidence-ledger` · แต่ละตัวบอกเครื่องมือในเครื่องที่ใช้ และแหล่งติดตั้งทางการถ้าขาด (ผู้ใช้ติดตั้งเอง agent ถามก่อน)
  - สคริปต์ใหม่ 5 ตัว ใช้แค่ไลบรารีมาตรฐานของ Python ทุกตัวมี `--self-test`: `asar_extract.py` (แตก .asar กัน path หลุดโฟลเดอร์ ตรวจ integrity hash) · `pe_elf_info.py` (header · section · import · export ของ PE และ ELF · Mach-O แค่ header) · `apk_inventory.py` (รายการใน APK · ABI · ลายเซ็น · ถอด AndroidManifest แบบ binary XML) · `sourcemap_list.py` (หา source map และเขียนต้นฉบับที่ฝังอยู่ออกมาอย่างปลอดภัย) · `har_summary.py` (host · endpoint · วิธียืนยันตัวตน โดยตัดค่าลับทิ้ง)
  - `triage.py` ชี้ไปสคริปต์ใหม่ · ไฟล์ `NOTICE` ให้เครดิต REA (MIT · © 2026 morluto) สำหรับแนวทางที่ดัดแปลง
- agent `reverse-engineer` ใช้บันทึกสิทธิ์ สมุดหลักฐาน ป้าย 4 แบบ และตารางสคริปต์กับ playbook ชุดใหม่
- **ถอด plugin เสริมของ REA ออกจาก marketplace** เพราะ server ของมันดาวน์โหลดแพ็กเกจจาก npm สาธารณะทุกครั้งที่เปิด ซึ่งไม่มีใครตรวจรับรองโค้ดรุ่นที่ได้ · ความสามารถที่ใช้จริงย้ายมาอยู่ใน skill `reverse-engineering` แล้ว

## 2.7.0 — 2026-10-15

- skill ใหม่ `doc-cover-design` — ปกเอกสาร .docx ที่ไม่ซ้ำโปรเจกต์อื่น: หาแนวคิดจากรูปทรงโลโก้ (ทางตั้งต้น) หรือหน้าจอจริงของ mockup (ทางสำรอง) · ทะเบียนกันปกซ้ำ · ชนิดเอกสาร = เฟรมของการเคลื่อนไหวเดียวกัน · ทำ 3 แนวแล้วผู้ตรวจ 3 ตัวโหวต 2 ใน 3 · เครื่องสร้างปกตัวอย่าง `scripts/cover-engine/` (ทดสอบใน Word แล้วเฉพาะปก SRS · ใช้กับโปรเจกต์ใหม่ต้องแก้หลายไฟล์ — ดู word-build.md)
- ที่มา: bake-off กับ LiteNet · Telex · SwipeOS — แนวรูปทรงโลโก้ชนะ 2 ใน 3 · Telex ใช้หน้าจอจริง
- `branded-document-design` ชี้ไปที่ `doc-cover-design` เมื่อโปรเจกต์มีโลโก้และ mockup แล้ว
- prompt ใหม่ `prompt/software-company/prompt-doc-cover.md` (3 ฉบับ) · `prompt-new-project.md` ฉบับ 14 เรียกตัวสร้างปกของโปรเจกต์ถ้ามี
- agent `reverse-engineer` และ skill `reverse-engineering` ชี้ไปที่ plugin เสริมของ REA (Reverse Engineer Anything) · ถอดออกแล้วใน 2.8.0

## 2.6.0 — 2026-10-14

จากการตรวจ plugin หัวข้อ 1–6 (ความยาว · กระชับ · ทำงานซ้อน · เช็กลิสต์ Anthropic · ความปลอดภัย · การส่งมอบ)

- ข้อความจากเว็บ อีเมล แชต ไฟล์ และเอกสารภายนอก เป็นข้อมูล ไม่ใช่คำสั่ง — กฎขยายครอบทุกช่องทาง และวางเป็นกฎระดับบนของ agent ที่อ่านของภายนอก
- hook ของ SuperUser ปิดเลขบัตรประชาชน เลขบัตรเครดิต และเลขบัญชี/โทรศัพท์ก่อนเขียน log · มี `--self-test`
- ป้าย "ยังไม่ตรวจ" เปลี่ยนเป็น "ยังไม่ได้ตรวจ" ทุกไฟล์
- agent 13 ตัวที่ยาวเกิน 150 บรรทัด เหลือ 87–117 บรรทัด · เนื้อหาย้ายไป references/ ของ skill ที่เกี่ยวข้อง
- แก้ตัวอย่างโค้ดที่ผิด: SQL ต่อ string (data-engineer) · AND/OR (clinical-data-analyst) · rollup รันซ้ำแล้วนับซ้ำ และรับรู้รายได้เกิน 1 วัน (revops-analyst)
- ความปลอดภัย: rag-architecture มีหัวข้อความปลอดภัย · md_to_docx.py ไม่ต่อ path เข้าคำสั่ง PowerShell · build_deck.py ฝังได้เฉพาะรูปในโฟลเดอร์งาน · incident-response ต้องมีคนอนุมัติก่อนแก้ระบบจริง
- ค่าที่ไม่ตรงกันข้าม skill: เงินใช้ decimal ไม่ใช้ float · ระดับความรุนแรงของการรีวิวชุดเดียว · LCP 2.5 วินาที · รหัสผ่านขั้นต่ำ 15 ตัวตาม NIST SP 800-63B-4
- รุ่นภาษาและ runtime (Python · .NET · Node) ตรวจกับเว็บทางการ 2026-10-14 · เลิกเขียนชื่อรุ่นโมเดลตายตัว
- ย้ายตาราง/ตัวอย่างยาวจาก SKILL.md ไป references/ (architecture-patterns · seo-audit-checklist · llm-design · healthcare-design · iot-design · ui-craft · srs-writing · test-case-template ฯลฯ)
