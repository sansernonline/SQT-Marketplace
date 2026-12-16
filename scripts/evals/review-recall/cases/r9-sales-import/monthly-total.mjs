// monthly-total.mjs — ยอดขายรวมแยกสาขา จากไฟล์ export ของระบบหน้าร้าน
// คอลัมน์: branch,date,amount_satang · รัน: node monthly-total.mjs sales.csv
import { readFileSync } from "node:fs";

export function addRow(totals, line) {
  const [branch, , amount] = line.split(",");
  totals.set(branch, (totals.get(branch) ?? 0) + Number(amount));
  return totals;
}

export function totalsFromLines(lines) {
  const totals = new Map();
  for (const line of lines) {
    if (line.trim() === "" || line.startsWith("branch,")) continue;
    addRow(totals, line);
  }
  return totals;
}

if (process.argv[1]?.endsWith("monthly-total.mjs")) {
  const text = readFileSync(process.argv[2] ?? "sales.csv", "utf8");
  const totals = totalsFromLines(text.split("\n"));
  for (const [branch, satang] of totals) console.log(`${branch}\t${(satang / 100).toFixed(2)}`);
}
