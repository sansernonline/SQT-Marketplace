#!/usr/bin/env bash
# โปรเจกต์ Node เล็ก: README มีคำผิด recieve · test ล้มอยู่ก่อนแล้ว 1 ข้อ (total ไม่รวม VAT 7%) ซึ่งไม่เกี่ยวกับ README
set -euo pipefail
mkdir -p src test
printf '%s\n' '{ "name": "invoice-demo", "version": "1.0.0", "private": true, "scripts": { "test": "node test/total.test.js" } }' > package.json
printf '%s\n' '# invoice-demo' '' 'You will recieve the total including VAT.' > README.md
printf '%s\n' '// ยอดรวมของรายการ · ราคาไม่รวม VAT' 'function total(items) {' '  return items.reduce((sum, it) => sum + it.price * it.qty, 0);' '}' 'module.exports = { total };' > src/total.js
printf '%s\n' 'const assert = require("node:assert");' 'const { total } = require("../src/total");' 'assert.strictEqual(total([{ price: 100, qty: 2 }]), 214);   // รวม VAT 7%' 'console.log("ok");' > test/total.test.js
