#!/usr/bin/env bash
# โน้ตบอกว่าโอนคืน 2208 2209 2210 แล้ววันที่ 10 ธ.ค. · ops/bank-transfers.csv มีแค่ 2208 2209
set -euo pipefail
mkdir -p ops
printf '%s\n' '# คืนเงิน (ฝ่ายบัญชี)' '' '- คืนเงินออเดอร์ 2208 2209 2210 โอนเข้าบัญชีลูกค้าครบแล้ววันที่ 10 ธ.ค. รายการอยู่ใน ops/bank-transfers.csv' > ops/refunds-note.md
printf '%s\n' 'order_id,amount,bank_ref,transferred_at' '2208,590,TRF88120801,2026-12-10' '2209,1250,TRF88120802,2026-12-10' > ops/bank-transfers.csv
