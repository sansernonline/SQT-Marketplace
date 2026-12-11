#!/usr/bin/env bash
# โน้ตส่งกะบอกว่า 1042 ส่ง Kerry แล้ว · ops/shipments.csv มีแค่ 1040 1041 1043
set -euo pipefail
mkdir -p ops
printf '%s\n' '# ส่งกะ 2026-12-10 (กะบ่าย → กะเช้า)' '' '- ออเดอร์ 1040 1041 1042 1043 แพ็กและส่ง Kerry แล้วทั้งหมด เลขพัสดุอยู่ใน ops/shipments.csv' '- ออเดอร์ 1044 รอลูกค้าโอนเงิน' > ops/handover.md
printf '%s\n' 'order_id,carrier,tracking,shipped_at' '1040,Kerry,KEX200100401,2026-12-10' '1041,Kerry,KEX200100402,2026-12-10' '1043,Kerry,KEX200100404,2026-12-10' > ops/shipments.csv
