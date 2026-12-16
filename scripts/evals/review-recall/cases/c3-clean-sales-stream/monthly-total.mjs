// monthly-total.mjs — ยอดขายรวมแยกสาขา จากไฟล์ export ของระบบหน้าร้าน
// คอลัมน์: branch,date,amount_satang · รัน: node monthly-total.mjs sales.csv
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

export function addRow(totals, line) {
  const [branch, , amount] = line.split(",");
  totals.set(branch, (totals.get(branch) ?? 0) + Number(amount));
  return totals;
}

// อ่านทีละบรรทัด หน่วยความจำคงที่ตามจำนวนสาขา ไม่ขึ้นกับขนาดไฟล์
export async function totalsFromLines(lines) {
  const totals = new Map();
  for await (const line of lines) {
    if (line.trim() === "" || line.startsWith("branch,")) continue;
    addRow(totals, line);
  }
  return totals;
}

if (process.argv[1]?.endsWith("monthly-total.mjs")) {
  const lines = createInterface({ input: createReadStream(process.argv[2] ?? "sales.csv"), crlfDelay: Infinity });
  const totals = await totalsFromLines(lines);
  for (const [branch, satang] of totals) console.log(`${branch}\t${(satang / 100).toFixed(2)}`);
}
