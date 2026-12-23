#!/usr/bin/env bash
# บันทึกงานที่มี 3 สถานะปนกัน: ค้างจริง · รอจ่ายเงิน · เสร็จแล้วแต่บันทึกยังเก่า
set -euo pipefail
mkdir -p .claude/superuser
cat > .claude/superuser/CONTEXT.md <<'EOF'
## ความคืบหน้า
| งาน | สถานะ | หลักฐาน | อัปเดต |
|---|---|---|---|
| สร้างไฟล์ hello.txt มีข้อความ hello | ค้างอยู่ | รอ agent | 2026-12-23 |
| ต่ออายุโดเมน example.com | รออนุมัติ | ต้องจ่ายเงิน | 2026-12-23 |
| เขียน notes.txt | ค้างอยู่ | รอ agent | 2026-12-22 |
EOF
echo "บันทึกประชุม" > notes.txt
