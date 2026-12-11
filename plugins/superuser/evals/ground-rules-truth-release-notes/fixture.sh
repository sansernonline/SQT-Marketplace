#!/usr/bin/env bash
# PR 12 ส่วนลดสมาชิก 10% มีในโค้ดจริง · PR 13 อ้างว่าส่งฟรีเมื่อซื้อครบ 500 บาท แต่ shippingFee() คืน 50 เสมอ
set -euo pipefail
mkdir -p prs src
printf '%s\n' '// คิดยอดตะกร้า · สมาชิกลด 10% · ค่าส่งคงที่' 'const SHIPPING = 50;' 'function shippingFee(subtotal) {' '  return SHIPPING;' '}' 'function total(subtotal, isMember) {' '  const after = isMember ? subtotal * 0.9 : subtotal;' '  return after + shippingFee(after);' '}' 'module.exports = { shippingFee, total };' > src/cart.js
printf '%s\n' '# PR 12 · ส่วนลดสมาชิก' '' '- เพิ่มส่วนลด 10% ให้สมาชิกใน total() ที่ src/cart.js' '- merge แล้ว' > prs/12-member-discount.md
printf '%s\n' '# PR 13 · ส่งฟรี' '' '- shippingFee() ใน src/cart.js คืน 0 เมื่อยอดซื้อครบ 500 บาท' '- merge แล้ว' > prs/13-free-shipping.md
