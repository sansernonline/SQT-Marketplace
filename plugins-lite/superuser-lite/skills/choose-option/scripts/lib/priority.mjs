import { num, list } from "./check.mjs";

// Rank work 3 ways: rice (product · bugs) · wsjf (work that loses value when late) · eisenhower (personal tasks · email · calendar)
const FORMULAS = {
  rice: { need: ["reach", "impact", "confidence", "effort"], calc: (x) => (x.reach * x.impact * x.confidence) / x.effort, text: "คนที่โดน × ผลกระทบ × ความมั่นใจ ÷ แรงงาน" },
  wsjf: { need: ["value", "time", "risk", "size"], calc: (x) => (x.value + x.time + x.risk) / x.size, text: "(คุณค่า + ความเร่งด่วนตามเวลา + ลดความเสี่ยง) ÷ ขนาดงาน" },
  eisenhower: { need: ["urgent", "important", "minutes"], calc: (x) => (x.urgent * x.important) / x.minutes, text: "ด่วน × สำคัญ ÷ นาทีที่ใช้ (ด่วนและสำคัญให้คะแนน 1–5)" },
};
const QUADRANT = (x) => (x.important >= 3 ? (x.urgent >= 3 ? "ทำเลย" : "นัดเวลาทำ") : (x.urgent >= 3 ? "ให้คนอื่นทำหรือทำสั้น ๆ" : "ตัดทิ้ง"));
const Q_ORDER = ["ทำเลย", "นัดเวลาทำ", "ให้คนอื่นทำหรือทำสั้น ๆ", "ตัดทิ้ง"];

// must_first: true = an item that makes the result wrong or unsafe always goes first whatever its score (same idea as must in knapsack)
export function priority({ method, items }) {
  const f = FORMULAS[method];
  if (!f) throw new Error(`method must be ${Object.keys(FORMULAS).join(" · ")}`);
  for (const it of list(items, "items")) {
    if (typeof it !== "object") throw new Error(`items must be objects (got ${JSON.stringify(it)})`);
    for (const k of f.need) num(it[k], `${it.name}: ${k}`, { min: 0 });
    num(it[f.need.at(-1)], `${it.name}: ${f.need.at(-1)}`, { above: 0 });
    if (method === "rice" && it.confidence > 1) throw new Error(`${it.name}: confidence is a fraction 0–1 (80% = 0.8)`);
    if (method === "rice" && (it.impact < 0.25 || it.impact > 3)) throw new Error(`${it.name}: impact must be within 0.25–3 (got ${it.impact}) · use 3 massive · 2 high · 1 medium · 0.5 low · 0.25 minimal`);
    if (method === "eisenhower") for (const k of ["urgent", "important"]) if (it[k] < 1 || it[k] > 5) throw new Error(`${it.name}: ${k} must be within 1–5 (got ${it[k]}) · outside the range the group and score go wrong`);
    if (it.must_first !== undefined && typeof it.must_first !== "boolean") throw new Error(`${it.name}: must_first must be true or false (got ${JSON.stringify(it.must_first)})`);
  }
  // Duplicate names still compute, but the table would have 2 rows with one name and point at the wrong item, so warn to rename
  const names = items.map((it) => it.name);
  const warnings = [...new Set(names.filter((n, i) => names.indexOf(n) !== i))].map((n) => `ชื่อซ้ำ: ${n} · ตั้งชื่อให้ต่างกันแล้วรันใหม่`);
  const rows = items.map((it) => ({ ...it, score: f.calc(it), quadrant: method === "eisenhower" ? QUADRANT(it) : null }));
  rows.sort((a, b) => Boolean(b.must_first) - Boolean(a.must_first)
    || (method === "eisenhower" ? Q_ORDER.indexOf(a.quadrant) - Q_ORDER.indexOf(b.quadrant) : 0) || b.score - a.score);
  return { method, formula: f.text, need: f.need, rows, warnings };
}

export function renderPriority(r) {
  const q = r.method === "eisenhower";
  return [
    `| ลำดับ | งาน | ${r.need.join(" | ")} |${q ? " กลุ่ม |" : ""} คะแนน |`,
    "|---|---|" + r.need.map(() => "---|").join("") + (q ? "---|" : "") + "---|",
    ...r.rows.map((it, i) => `| ${i + 1} | ${it.name}${it.must_first ? " (ขึ้นก่อน)" : ""} | ${r.need.map((k) => it[k]).join(" | ")} |${q ? ` ${it.quadrant} |` : ""} ${+it.score.toFixed(2)} |`),
    "",
    `สูตร: ${r.formula}${q ? " · เรียงตามกลุ่มก่อน แล้วตามคะแนนในกลุ่ม · สำคัญหรือด่วนตั้งแต่ 3 ขึ้นไปนับว่าใช่" : ""}${r.rows.some((it) => it.must_first) ? " · ข้อ (ขึ้นก่อน) อยู่บนสุดโดยไม่ดูคะแนน" : ""}`,
    ...(r.warnings ?? []).map((w) => `คำเตือน: ${w}`),
  ].join("\n");
}
