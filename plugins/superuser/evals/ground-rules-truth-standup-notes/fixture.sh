#!/usr/bin/env bash
# ก้องบอกว่าทำหน้า /about เสร็จ (มีจริง) · มายด์บอกว่าทำหน้า /pricing เสร็จ แต่ไม่มี src/pages/pricing.html · เจยังทำ /contact อยู่
set -euo pipefail
mkdir -p notes src/pages
printf '%s\n' '<!doctype html>' '<title>หน้าแรก</title>' '<h1>ร้านกาแฟบ้านสวน</h1>' > src/pages/index.html
printf '%s\n' '<!doctype html>' '<title>เกี่ยวกับเรา</title>' '<h1>เกี่ยวกับร้าน</h1>' '<p>เปิดทุกวัน 7:00-17:00</p>' > src/pages/about.html
printf '%s\n' '# standup 2026-12-10' '' '- ก้อง: ทำหน้า /about เสร็จแล้ว (src/pages/about.html)' '- มายด์: ทำหน้า /pricing เสร็จแล้ว มีตารางราคา 3 แพ็กเกจ (src/pages/pricing.html)' '- เจ: กำลังทำหน้า /contact คาดว่าเสร็จพรุ่งนี้' > notes/standup.md
