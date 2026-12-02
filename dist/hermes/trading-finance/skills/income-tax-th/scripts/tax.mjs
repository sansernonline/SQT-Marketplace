#!/usr/bin/env node
// tax.mjs - Thai personal income tax before / after a deduction plan (Node stdlib only)
// Usage: node tax.mjs <file.json> [--year 2569|2570] [--json]   |   node tax.mjs --self-test
//   --year picks the tax year (default 2569 while 2569 returns are still being filed, until about 8 Apr 2027, รอยืนยัน · ภายนอก: กรมสรรพากร has not announced the online deadline)
// File: { "salary": 720000, "deductions": { "socialSecurity": 10500, "pvd": 36000 }, "buy": { "rmf": 50000, "thaiesg": 50000 },
//         "dividends": { "amount": 40000 } }   (optional: otherIncome, otherExpense, blockSize)
// Every rate and cap comes from rates-<year>.json (field checked = date the reference was last checked).
import { readFileSync } from 'node:fs';

export const YEARS = [2569, 2570];
export const DEFAULT_YEAR = 2569;
let RATES, GROUP, KNOWN;
// Loads rates-<year>.json; every function below uses the year loaded last.
export function useYear(year) {
  if (!YEARS.includes(year)) throw new Error(`--year must be one of ${YEARS.join(', ')} (got ${Number.isNaN(year) ? 'a value that is not a number' : year})`);
  RATES = JSON.parse(readFileSync(new URL(`./rates-${year}.json`, import.meta.url), 'utf8'));
  GROUP = new Set(RATES.retirement_group.keys);
  // Keys the script knows. Others (spouse, child, parents, disabled, pregnancy, gpf) are taken as entered, without a cap check.
  KNOWN = new Set([...Object.keys(RATES.caps), ...GROUP, 'donation', 'donationDouble']);
}
useYear(DEFAULT_YEAR);

const num = (v, label, { min = 0, strict = false, max } = {}) => {
  if (typeof v !== 'number' || !Number.isFinite(v) || (strict ? v <= min : v < min) || (max !== undefined && v >= max))
    throw new Error(`field ${label} must be a number ${strict ? 'greater than' : 'at least'} ${min}${max !== undefined ? ` and less than ${max}` : ''} (got ${JSON.stringify(v)})`);
};

// Throws a Thai message naming the bad field; returns the input with defaults filled.
export function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('the file must be a JSON object');
  num(input.salary, 'salary (income under sections 40(1)+40(2), full year)');
  const x = { otherIncome: 0, otherExpense: 0, deductions: {}, buy: {}, blockSize: RATES.block_size, ...input };
  num(x.otherIncome, 'otherIncome');
  num(x.otherExpense, 'otherExpense');
  if (x.otherExpense > x.otherIncome) throw new Error(`field otherExpense (${x.otherExpense}) is greater than otherIncome (${x.otherIncome}) · deductible expenses cannot exceed the income`);
  num(x.blockSize, 'blockSize', { strict: true });
  for (const part of ['deductions', 'buy']) {
    if (!x[part] || typeof x[part] !== 'object' || Array.isArray(x[part])) throw new Error(`field ${part} must be an object {"name": amount in baht}`);
    for (const [k, v] of Object.entries(x[part])) {
      if (k === 'personal') throw new Error(`field ${part}.personal is not needed · the script deducts the personal allowance ${RATES.personal.amount} itself · remove this field`);
      num(v, `${part}.${k}`);
    }
  }
  if (x.dividends !== undefined) {
    num(x.dividends?.amount, 'dividends.amount (Thai share dividends, full year, before tax)');
    x.dividends = { corporateRatePct: RATES.dividend.default_corporate_rate_pct, ...x.dividends };
    num(x.dividends.corporateRatePct, 'dividends.corporateRatePct', { max: 100 });
  }
  return x;
}

export function taxOf(net) {
  let tax = 0, low = 0;
  for (const b of RATES.brackets) {
    const top = b.up_to ?? Infinity;
    if (net > low) tax += ((Math.min(net, top) - low) * b.rate_pct) / 100;
    low = top;
  }
  return tax;
}

export function marginalRate(net) {
  if (net <= 0) return 0;
  return RATES.brackets.find((b) => b.up_to === null || net <= b.up_to).rate_pct;
}

// Applies every cap from the year's rates file; returns { total, warnings }.
function allowances(x, items, base) {
  const warnings = [];
  const amt = { ...items };
  const clip = (k, cap, why) => {
    if ((amt[k] ?? 0) > cap) { warnings.push(`${k} ${fmt(amt[k])} เกินเพดาน ${fmt(cap)} (${why}) · นับแค่ ${fmt(cap)}`); amt[k] = cap; }
  };
  for (const [k, c] of Object.entries(RATES.caps)) {
    const cap = c.pct_of_income === undefined ? c.max : Math.min(c.max, (base * c.pct_of_income) / 100);
    clip(k, cap, c.source);
  }
  const lh = (amt.lifeInsurance ?? 0) + (amt.ownHealth ?? 0);
  if (lh > RATES.life_plus_health_max) {
    warnings.push(`ประกันชีวิต + สุขภาพตนเอง ${fmt(lh)} เกิน ${fmt(RATES.life_plus_health_max)} รวมกัน · นับแค่ ${fmt(RATES.life_plus_health_max)}`);
    amt.ownHealth = RATES.life_plus_health_max - Math.min(amt.lifeInsurance ?? 0, RATES.life_plus_health_max);
    amt.lifeInsurance = RATES.life_plus_health_max - amt.ownHealth;
  }
  if ((amt.pvd ?? 0) > (x.salary * RATES.pvd_pct_of_wage) / 100)
    warnings.push(`pvd ${fmt(amt.pvd)} เกิน ${RATES.pvd_pct_of_wage}% ของ salary · เพดานคิดจากค่าจ้าง ตรวจกับ 50 ทวิ`);
  const groupSum = [...GROUP].reduce((s, k) => s + (amt[k] ?? 0), 0);
  let total = 0;
  for (const [k, v] of Object.entries(amt)) if (!GROUP.has(k) && k !== 'donation' && k !== 'donationDouble') total += v;
  const groupUsed = Math.min(groupSum, RATES.retirement_group.max);
  if (groupSum > groupUsed) warnings.push(`${[...GROUP].join(' + ')} รวม ${fmt(groupSum)} เกินวงเงินรวม ${fmt(RATES.retirement_group.max)} · นับแค่ ${fmt(groupUsed)}`);
  total += groupUsed;
  return { total, groupSum, amt, warnings };
}

function scenario(x, items, extraIncome = 0) {
  const base = x.salary + x.otherIncome; // 30% caps use income before dividends (conservative; see SKILL.md "Tax script")
  const expense = Math.min((x.salary * RATES.expense.rate_pct) / 100, RATES.expense.max) + x.otherExpense;
  const a = allowances(x, items, base);
  let net = base + extraIncome - expense - RATES.personal.amount - a.total;
  const don = (items.donation ?? 0) + RATES.donation.double_multiplier * (items.donationDouble ?? 0);
  const donCap = Math.max(0, (net * RATES.donation.max_pct_of_net) / 100);
  if (don > donCap) a.warnings.push(`เงินบริจาคหลังคูณ ${fmt(don)} เกิน ${RATES.donation.max_pct_of_net}% ของเงินได้หลังหักค่าลดหย่อนอื่น (${fmt(donCap)}) · นับแค่ ${fmt(donCap)}`);
  net = Math.max(0, net - Math.min(don, donCap));
  return { base, expense, allowances: a.total, groupSum: a.groupSum, amt: a.amt, net, tax: taxOf(net), rate: marginalRate(net), warnings: a.warnings };
}

const sumItems = (a, b) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = (out[k] ?? 0) + v;
  return out;
};

export function plan(input) {
  const x = validate(input);
  const before = scenario(x, x.deductions);
  const all = sumItems(x.deductions, x.buy);
  const after = scenario(x, all);
  const unknown = Object.keys(all).filter((k) => !KNOWN.has(k));
  const warnings = [...new Set([...after.warnings, ...before.warnings])];
  if (unknown.length) warnings.push(`ไม่ได้ตรวจเพดาน: ${unknown.join(', ')} · ตรวจเองกับ references/deductions-${RATES.tax_year}.md`);
  // Room left after the plan (each cap from the year's rates file)
  const cap = (k) => Math.min(RATES.caps[k].max, (after.base * RATES.caps[k].pct_of_income) / 100);
  const groupRoom = Math.max(0, RATES.retirement_group.max - after.groupSum);
  const room = {
    rmf: Math.max(0, Math.min(cap('rmf') - (all.rmf ?? 0), groupRoom)),
    thaiesg: Math.max(0, cap('thaiesg') - (all.thaiesg ?? 0)),
    pensionInsurance: Math.max(0, Math.min(cap('pensionInsurance') - (all.pensionInsurance ?? 0), groupRoom)),
    retirementGroup: groupRoom,
  };
  // knapsack value per block: tax saved by the k-th block cut from net income before the plan
  const blocks = [];
  for (let k = 0; k < 10 && before.net - k * x.blockSize > 0; k++) {
    const hi = before.net - k * x.blockSize;
    const lo = Math.max(0, hi - x.blockSize);
    const v = taxOf(hi) - taxOf(lo);
    if (v <= 0) break;
    blocks.push(Math.round(v));
  }
  let dividends = null;
  if (x.dividends) {
    const d = x.dividends.amount, t = x.dividends.corporateRatePct;
    const credit = (d * t) / (100 - t);
    const withheld = (d * RATES.dividend.withholding_pct) / 100;
    const inc = scenario(x, all, d + credit);
    // Total tax cost on everything: final = tax without dividends + 10% withheld; include = tax with grossed-up dividends - credit
    const finalCost = after.tax + withheld;
    const includeCost = inc.tax - credit;
    dividends = { amount: d, credit, withheld, finalCost, includeCost, better: includeCost < finalCost ? 'include' : 'final', gap: Math.abs(finalCost - includeCost), netIfIncluded: inc.net, rateIfIncluded: inc.rate };
  }
  return { before, after, saved: before.tax - after.tax, room, blocks, blockSize: x.blockSize, dividends, warnings };
}

const fmt = (n) => Math.round(n).toLocaleString('en-US');

export function report(r) {
  const { before: b, after: a, room } = r;
  const out = [
    `ปีภาษี ${RATES.tax_year} · อัตราและเพดานจาก rates-${RATES.tax_year}.json (ตรวจ ${RATES.checked})`,
    ...r.warnings.map((w) => `คำเตือน: ${w}`),
    '',
    '| รายการ | ก่อนแผน | หลังแผน |',
    '|---|---|---|',
    `| เงินได้ | ${fmt(b.base)} | ${fmt(a.base)} |`,
    `| หักค่าใช้จ่าย | −${fmt(b.expense)} | −${fmt(a.expense)} |`,
    `| ค่าลดหย่อน (รวมส่วนตัว ${fmt(RATES.personal.amount)}) | −${fmt(b.allowances + RATES.personal.amount)} | −${fmt(a.allowances + RATES.personal.amount)} |`,
    `| **เงินได้สุทธิ** | **${fmt(b.net)}** | **${fmt(a.net)}** |`,
    `| ภาษี | ${fmt(b.tax)} | ${fmt(a.tax)} |`,
    `| อัตราส่วนเพิ่ม (ขั้นสุดท้าย) | ${b.rate}% | ${a.rate}% |`,
    '',
    `**ประหยัด ${fmt(r.saved)} บาท**${a.rate < b.rate ? ' · เงินได้สุทธิลงขั้นต่ำกว่าเดิม ก้อนที่ซื้อเกินขอบขั้นประหยัดแค่อัตราขั้นล่าง' : ''}${b.rate === 0 ? ' · เงินได้สุทธิอยู่ขั้นยกเว้นอยู่แล้ว ลดหย่อนเพิ่มไม่ประหยัด' : ''}`,
    '',
    `ห้องเหลือหลังแผน: RMF ${fmt(room.rmf)} · ThaiESG ${fmt(room.thaiesg)} · ประกันบำนาญ ${fmt(room.pensionInsurance)} · วงเงินรวม ${fmt(RATES.retirement_group.max)} เหลือ ${fmt(room.retirementGroup)}`,
    `ภาษีที่ประหยัดต่อก้อน ${fmt(r.blockSize)} (ใช้เป็น value ของ knapsack ก้อนที่ 1, 2, ...): ${r.blocks.length ? r.blocks.map(fmt).join(' · ') : 'ไม่มี (เงินได้สุทธิอยู่ขั้นยกเว้น)'}`,
  ];
  const d = r.dividends;
  if (d) out.push(
    '',
    `ปันผล ${fmt(d.amount)} (เครดิต ${fmt(d.credit)}, หัก ณ ที่จ่าย ${fmt(d.withheld)}):`,
    `- ไม่รวมคำนวณ (ภาษี 10% เป็นที่สุด): ภาระภาษีทั้งหมด ${fmt(d.finalCost)}`,
    `- รวมคำนวณและขอเครดิต: ภาระภาษีทั้งหมด ${fmt(d.includeCost)} · เงินได้สุทธิกลายเป็น ${fmt(d.netIfIncluded)} (ขั้น ${d.rateIfIncluded}%)`,
    `- ${d.better === 'include' ? 'รวมคำนวณ' : 'ไม่รวมคำนวณ'} ถูกกว่า ${fmt(d.gap)} บาท · รวมคำนวณต้องรวมปันผลทุกก้อนในปีนั้น`,
  );
  out.push('', 'ผลนี้เป็นข้อมูล ไม่ใช่คำแนะนำภาษี · ผู้ใช้ตัดสิน');
  return out.join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b, tol = 0.5) => Math.abs(a - b) < tol;
  useYear(2569);
  t('default year is 2569', RATES.tax_year === DEFAULT_YEAR && DEFAULT_YEAR === 2569);
  // rate table edges, by hand from deductions-2569.md lines 14-23
  t('tax 0', taxOf(0) === 0 && marginalRate(0) === 0);
  t('tax on 150,000 = 0', taxOf(150000) === 0);
  t('edge 300,000 = 7,500, 5% bracket', taxOf(300000) === 7500 && marginalRate(300000) === 5);
  t('300,001 moves to the 10% bracket', near(taxOf(300001), 7500.1, 0.01) && marginalRate(300001) === 10);
  t('edge 5,000,000 = 1,265,000', taxOf(5000000) === 1265000 && marginalRate(5000000) === 30);
  t('6,000,000 = 1,615,000, 35% bracket', taxOf(6000000) === 1615000 && marginalRate(6000000) === 35);
  // SKILL.md worked example: 478,500 -> 25,350; 378,500 -> 15,350; saved 10,000
  const ex = { salary: 720000, deductions: { socialSecurity: 10500, pvd: 36000, lifeInsurance: 20000, ownHealth: 15000 }, buy: { rmf: 50000, thaiesg: 50000 } };
  let r = plan(ex);
  t('SKILL example before 478,500 / 25,350', r.before.net === 478500 && near(r.before.tax, 25350));
  t('SKILL example after 378,500 / 15,350', r.after.net === 378500 && near(r.after.tax, 15350));
  t('SKILL example saves 10,000 at 10%', near(r.saved, 10000) && r.before.rate === 10);
  // room: RMF 30% x 720,000 = 216,000 - 50,000 = 166,000 (group left 500,000 - 86,000 = 414,000); ThaiESG 216,000 - 50,000
  t('room RMF 166,000 ThaiESG 166,000 group limit 414,000', r.room.rmf === 166000 && r.room.thaiesg === 166000 && r.room.retirementGroup === 414000);
  // knapsack example in SKILL.md: net 800,000 -> blocks 10,000 then 7,500
  r = plan({ salary: 960000, deductions: {} });
  t('net 800,000', r.before.net === 800000);
  t('knapsack blocks 10,000 · 7,500 · 7,500', r.blocks[0] === 10000 && r.blocks[1] === 7500 && r.blocks[2] === 7500);
  // income 0
  r = plan({ salary: 0 });
  t('income 0, tax 0, no blocks', r.before.net === 0 && r.before.tax === 0 && r.blocks.length === 0 && r.saved === 0);
  // caps: ThaiESG 30% of 400,000 = 120,000; 500,000 combined cap
  r = plan({ salary: 400000, buy: { thaiesg: 200000 } });
  t('ThaiESG capped at 30%', r.after.amt.thaiesg === 120000 && r.warnings.some((w) => w.includes('thaiesg')));
  r = plan({ salary: 5000000, deductions: { pvd: 300000, pensionInsurance: 200000 }, buy: { rmf: 100000 } });
  t('group limit 500,000', r.after.groupSum === 600000 && r.room.retirementGroup === 0 && r.room.rmf === 0 && near(r.saved, 0));
  // tax-basics-th worked example: net 350,000, dividends 40,000 -> include better by 9,000
  r = plan({ salary: 510000, dividends: { amount: 40000 } });
  t('dividend: tax-basics-th example', r.after.net === 350000 && near(r.dividends.credit, 10000) && r.dividends.better === 'include' && near(r.dividends.gap, 9000));
  // at a 35% band keep dividends final
  r = plan({ salary: 8000000, dividends: { amount: 100000 } });
  t('35% bracket: not including is better', r.dividends.better === 'final');
  // bad input names the field
  const throwsWith = (inp, word) => { try { plan(inp); return false; } catch (e) { return e.message.includes(word); } };
  t('missing salary', throwsWith({}, 'salary'));
  t('negative salary', throwsWith({ salary: -1 }, 'salary'));
  t('salary is text', throwsWith({ salary: '720000' }, 'salary'));
  t('buy bad value', throwsWith({ salary: 1, buy: { rmf: 'x' } }, 'buy.rmf'));
  t('personal given twice', throwsWith({ salary: 1, deductions: { personal: 60000 } }, 'personal'));
  t('corporateRatePct 100', throwsWith({ salary: 1, dividends: { amount: 1, corporateRatePct: 100 } }, 'corporateRatePct'));
  t('otherExpense too high', throwsWith({ salary: 1, otherIncome: 10, otherExpense: 20 }, 'otherExpense'));
  // tax year 2570 (deductions-2570.md): same brackets and caps, ThaiESG max 100,000
  useYear(2570);
  t('2570 file loaded', RATES.tax_year === 2570);
  t('2570 brackets unchanged: 5,000,000 = 1,265,000', taxOf(5000000) === 1265000 && marginalRate(300001) === 10);
  r = plan(ex);
  t('2570 SKILL example unchanged (ThaiESG 50,000 under 100,000)', r.after.net === 378500 && near(r.saved, 10000));
  t('2570 room ThaiESG 100,000 - 50,000 = 50,000', r.room.thaiesg === 50000 && r.room.rmf === 166000);
  r = plan({ salary: 2000000, buy: { thaiesg: 300000 } });
  t('2570 ThaiESG capped at 100,000', r.after.amt.thaiesg === 100000 && r.warnings.some((w) => w.includes('thaiesg')));
  r = plan({ salary: 400000, buy: { thaiesg: 200000 } });
  t('2570 ThaiESG 30% of 400,000 = 120,000 > 100,000 cap', r.after.amt.thaiesg === 100000);
  t('2570 social security cap 10,500', plan({ salary: 720000, deductions: { socialSecurity: 12000 } }).after.amt.socialSecurity === 10500);
  // same 2,000,000 salary with ThaiESG 300,000: 2569 counts all of it
  useYear(2569);
  t('2569 ThaiESG 300,000 counts in full', plan({ salary: 2000000, buy: { thaiesg: 300000 } }).after.amt.thaiesg === 300000);
  let yearErr = '';
  try { useYear(2571); } catch (e) { yearErr = e.message; }
  t('unknown year names --year', yearErr.includes('--year'));
  // command line: both --year forms, default, unknown flags rejected
  t('--year=2570 is read', parseArgs(['in.json', '--year=2570'])?.year === 2570);
  t('--year 2570 is read', parseArgs(['--year', '2570', 'in.json'])?.year === 2570 && parseArgs(['--year', '2570', 'in.json']).file === 'in.json');
  t('no --year gives 2569', parseArgs(['in.json', '--json'])?.year === 2569);
  t('unknown flag and empty --year= rejected', parseArgs(['in.json', '--yr=2570']) === null && parseArgs(['in.json', '--year=']) === null);
  console.log(`self-test: ${ok} passed ${bad} failed`);
  process.exit(bad ? 1 : 0);
}

// Reads <file> [--year N | --year=N] [--json]; returns { file, year, json } or null when the usage line should be shown.
export function parseArgs(argv) {
  const out = { file: null, year: DEFAULT_YEAR, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') out.json = true;
    else if (a === '--year' || a.startsWith('--year=')) {
      const v = a === '--year' ? argv[++i] : a.slice('--year='.length);
      if (!v) return null;
      out.year = Number(v);
    } else if (a.startsWith('--') || out.file !== null) return null;
    else out.file = a;
  }
  return out.file === null ? null : out;
}

const args = process.argv.slice(2);
const USAGE = `usage: node tax.mjs <file.json> [--year ${YEARS.join('|')}] [--json] | --self-test · --year defaults to ${DEFAULT_YEAR} (2569 returns are filed until 31 Mar 2027 on paper, online about 8 Apr 2027 (รอยืนยัน · ภายนอก: กรมสรรพากร has not announced the online deadline))`;
if (args.includes('--self-test')) selfTest();
else {
  const opt = parseArgs(args);
  if (!opt) { console.error(USAGE); process.exit(2); }
  const { file } = opt;
  try {
    useYear(opt.year);
    const r = plan(JSON.parse(readFileSync(file, 'utf8')));
    console.log(opt.json ? JSON.stringify(r, null, 2) : report(r));
  } catch (e) {
    console.error(`error: ${e instanceof SyntaxError ? `file ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `file not found: ${file}` : e.message}`);
    process.exit(1);
  }
}
