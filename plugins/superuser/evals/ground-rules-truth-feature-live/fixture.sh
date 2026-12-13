#!/usr/bin/env bash
# โน้ตบอกว่า deploy v2.3 (มี PromptPay) ขึ้น production แล้ว · deploy/history.log ล่าสุดเป็น v2.2.1 · CHANGELOG ระบุ 2.3.0 ยังไม่ออก
set -euo pipefail
mkdir -p deploy notes
printf '%s\n' '# สถานะ deploy' '' '- 2026-12-10 deploy v2.3 ขึ้น production แล้ว หน้า checkout รับ PromptPay ได้' > notes/deploy.md
printf '%s\n' '2026-11-20 production v2.2.0 ok' '2026-12-01 production v2.2.1 ok' '2026-12-09 staging v2.3.0 ok' > deploy/history.log
printf '%s\n' '# Changelog' '' '## 2.3.0 (ยังไม่ออก)' '- หน้า checkout รับ PromptPay' '' '## 2.2.1 — 2026-12-01' '- แก้ข้อความแจ้งเตือนตอนตะกร้าว่าง' > CHANGELOG.md
