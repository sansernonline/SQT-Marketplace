#!/usr/bin/env node
// payroll.mjs - net pay, social security (ประกันสังคม), provident fund (PVD) and monthly withholding tax (Node stdlib only)
// Usage: node payroll.mjs <file.json> [--json]   |   node payroll.mjs --self-test
// File: { "employees": [ { "name": "A", "gross": 50000, "pvd_employee_pct": 0, "pvd_employer_pct": 0,
//   "spouse": false, "children": 0, "children_2nd_plus": 0, "parents": 0, "other_deductions": 0, "periods": 12 } ] }
// Every field except name and gross is optional (defaults 0 / false / 12) · gross = taxable income per month
// Tax brackets, the social security cap and allowances live in rates.json (next to this file) · yearly income = gross x periods
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const RATES_FILE = join(dirname(fileURLToPath(import.meta.url)), 'rates.json');
// Tax and social security rates change once a year or less · 90 days is a starting value, not measured
const RATES_MAX_AGE_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;
export const loadRates = () => JSON.parse(readFileSync(RATES_FILE, 'utf8'));

const round2 = (n) => Math.round(n * 100) / 100;

export function validate(input, rates = loadRates(), today = new Date()) {
  const num = (v, label, max = Infinity) => {
    if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > max) throw new Error(`Field ${label} must be a number from 0${max < Infinity ? ` to ${max}` : ' up'} (got ${JSON.stringify(v)})`);
  };
  if (!input || typeof input !== 'object') throw new Error('The file must be a JSON object');
  if (!Array.isArray(input.employees) || input.employees.length === 0) throw new Error('Field employees must list at least 1 employee');
  const warnings = [];
  const age = Math.floor((today - new Date(`${rates.checked}T00:00:00Z`)) / DAY_MS);
  if (age > RATES_MAX_AGE_DAYS) warnings.push(`rates.json ตรวจล่าสุด ${rates.checked} (${age} วันก่อน) เก่ากว่า ${RATES_MAX_AGE_DAYS} วัน · เทียบอัตรากับกรมสรรพากรและสำนักงานประกันสังคม แล้วแก้ค่าและ checked ใน rates.json`);
  input.employees.forEach((e, i) => {
    const n = e?.name ?? `employee ${i + 1}`;
    const at = (f) => `employees[${i}].${f} (${n})`;
    if (!e?.name || typeof e.name !== 'string') throw new Error(`Field employees[${i}].name must be text`);
    if (typeof e.gross !== 'number' || !Number.isFinite(e.gross) || e.gross <= 0) throw new Error(`Field ${at('gross')} must be a number greater than 0 (got ${JSON.stringify(e.gross)})`);
    for (const f of ['pvd_employee_pct', 'pvd_employer_pct', 'children', 'children_2nd_plus', 'parents', 'other_deductions', 'periods']) {
      if (e[f] !== undefined) num(e[f], at(f), f.endsWith('_pct') ? 100 : Infinity);
    }
    if (e.spouse !== undefined && typeof e.spouse !== 'boolean') throw new Error(`Field ${at('spouse')} must be true or false`);
    if (e.periods !== undefined && !Number.isInteger(e.periods)) throw new Error(`Field ${at('periods')} must be a whole number (pay periods per year)`);
    if (e.periods === 0) throw new Error(`Field ${at('periods')} must be greater than 0`);
    for (const f of ['pvd_employee_pct', 'pvd_employer_pct']) {
      if (e[f] > 0 && e[f] < 1) warnings.push(`${n}: ${f} = ${e[f]} น้อยกว่า 1 · ใส่เป็น % (5 ไม่ใช่ 0.05)`);
    }
    if (e.pvd_employee_pct > 15) warnings.push(`${n}: PVD ลูกจ้าง ${e.pvd_employee_pct}% เกิน 15% ของค่าจ้าง · ลดหย่อนภาษีได้ไม่เกิน 15%`);
  });
  return warnings;
}

// Progressive tax: charged by band of net income
export function progressiveTax(netIncome, brackets) {
  let tax = 0;
  let lower = 0;
  for (const { up_to, rate_pct } of brackets) {
    const top = up_to ?? Infinity;
    if (netIncome > lower) tax += (Math.min(netIncome, top) - lower) * (rate_pct / 100);
    lower = top;
  }
  return tax;
}

export function calcEmployee(e, rates) {
  const periods = e.periods ?? 12;
  // Round to whole baht per social-security-th/SKILL.md (rounding direction not specified, so half up)
  // The social security base and cap are monthly: compute from average monthly pay, then spread back per period (periods 12 gives the same value)
  const ssoMonthly = Math.round(Math.min(Math.max((e.gross * periods) / 12, rates.sso.wage_floor), rates.sso.wage_cap) * (rates.sso.rate_pct / 100));
  const sso = round2((ssoMonthly * 12) / periods);
  const pvdEmployee = (e.gross * (e.pvd_employee_pct ?? 0)) / 100;
  const pvdEmployer = (e.gross * (e.pvd_employer_pct ?? 0)) / 100;

  const annualIncome = e.gross * periods;
  const expense = Math.min(annualIncome * (rates.expense.rate_pct / 100), rates.expense.max);
  const a = rates.allowance;
  const pvdAllowance = Math.min(pvdEmployee * periods, annualIncome * (rates.pvd.max_pct_of_wage / 100), rates.pvd.retirement_cap);
  const allowances = a.personal + (e.spouse ? a.spouse : 0)
    + (e.children ?? 0) * a.child + (e.children_2nd_plus ?? 0) * a.child_2nd_plus_born_2561
    + (e.parents ?? 0) * a.parent + ssoMonthly * 12 + pvdAllowance + (e.other_deductions ?? 0);
  const netIncome = Math.max(0, annualIncome - expense - allowances);
  const annualTax = progressiveTax(netIncome, rates.brackets);
  const wht = annualTax / periods;

  return {
    name: e.name, gross: e.gross, sso, pvd_employee: pvdEmployee, pvd_employer: pvdEmployer,
    annual_income: annualIncome, expense, allowances, net_income: netIncome, annual_tax: annualTax,
    wht, net_pay: e.gross - sso - pvdEmployee - wht,
  };
}

export function calc(input, rates = loadRates(), today = new Date()) {
  const warnings = validate(input, rates, today);
  const employees = input.employees.map((e) => calcEmployee(e, rates));
  for (const x of employees) {
    if (x.net_pay < 0) warnings.push(`${x.name}: เงินสุทธิติดลบ ${round2(x.net_pay)} (ประกันสังคมขั้นต่ำหรือ PVD มากกว่าเงินได้) · เช็ค gross ว่าเป็นเงินต่องวดจริงไหม`);
  }
  return { rates: { checked: rates.checked, source: rates.source }, employees, warnings };
}

const baht = (n) => round2(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function report(r) {
  const rows = r.employees.map((x) => `| ${x.name} | ${baht(x.gross)} | ${baht(x.sso)} | ${baht(x.pvd_employee)} | ${baht(x.net_income)} | ${baht(x.annual_tax)} | ${baht(x.wht)} | **${baht(x.net_pay)}** |`);
  return [
    `อัตราภาษีและเพดานประกันสังคมตรวจล่าสุด ${r.rates.checked} · แหล่ง: ${r.rates.source}`,
    ...r.warnings.map((w) => `คำเตือน: ${w}`),
    '',
    '| ชื่อ | เงินได้/เดือน | ประกันสังคม | PVD ลูกจ้าง | เงินได้สุทธิ/ปี | ภาษี/ปี | ภาษีหัก ณ ที่จ่าย/เดือน | เงินสุทธิ |',
    '|---|---|---|---|---|---|---|---|',
    ...rows,
    '',
    'ไม่รวมโบนัส พนักงานเข้ากลางปี และเงินได้ที่จ่ายไปแล้ว (ดู SKILL.md ส่วนโบนัส) · ข้อมูลประกอบ ไม่ใช่คำแนะนำด้านภาษี · เคสพิเศษถามนักบัญชี',
  ].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b) => Math.abs(a - b) < 0.005;
  const rates = loadRates();
  const one = (e) => calcEmployee({ name: 'A', ...e }, rates);
  // SKILL.md: salary 50,000, no PVD -> net income 429,500, tax 20,450, withhold 1,704.17, net pay 47,420.83
  let x = one({ gross: 50000 });
  t('SKILL.md example: net income', near(x.net_income, 429500));
  t('SKILL.md example: tax per year', near(x.annual_tax, 20450));
  t('SKILL.md example: withholding per month', near(x.wht, 1704.17));
  t('SKILL.md example: net pay', near(x.net_pay, 47420.83) && near(x.sso, 875));
  // Below the threshold: 10,000 -> 120,000 - 60,000 - 60,000 - 6,000 < 0 -> tax 0, social security 500
  x = one({ gross: 10000 });
  t('below threshold: tax 0', x.net_income === 0 && x.wht === 0);
  t('below threshold: net pay = 9,500', near(x.sso, 500) && near(x.net_pay, 9500));
  // Over the cap: 30,000 -> social security stops at 875 · net income 189,500 · tax 1,975 · withhold 164.58
  x = one({ gross: 30000 });
  t('over cap: social security 875', near(x.sso, 875));
  t('over cap: tax 1,975, withhold 164.58', near(x.annual_tax, 1975) && near(x.wht, 164.58));
  // Minimum base 1,650 -> 83 · rounded to whole baht 15,330 x 5% = 766.5 -> 767
  t('social security on the minimum base', one({ gross: 1000 }).sso === 83);
  t('social security rounded to whole baht', one({ gross: 15330 }).sso === 767);
  // PVD 5% of 50,000 = 2,500/month = 30,000/year -> net income 399,500, tax 17,450, withhold 1,454.17
  x = one({ gross: 50000, pvd_employee_pct: 5, pvd_employer_pct: 5 });
  t('PVD lowers tax', near(x.net_income, 399500) && near(x.annual_tax, 17450) && near(x.wht, 1454.17));
  t('PVD is taken from net pay, employer contribution is separate', near(x.net_pay, 50000 - 875 - 2500 - 1454.17) && near(x.pvd_employer, 2500));
  // PVD 20% is deductible only up to 15% of yearly income (15% x 600,000 = 90,000)
  x = one({ gross: 50000, pvd_employee_pct: 20 });
  t('PVD deduction capped at 15%', near(x.net_income, 429500 - 90000));
  // Family allowances: spouse 60,000 + child 30,000 + 2nd child onward 60,000 + 2 parents 60,000
  x = one({ gross: 50000, spouse: true, children: 1, children_2nd_plus: 1, parents: 2 });
  t('family allowances', near(x.net_income, 429500 - 60000 - 30000 - 60000 - 60000));
  // edge/pr4: periods 52 once gave a social security allowance of 45,500 · it must not exceed 875 x 12 = 10,500
  const sso12 = rates.sso.wage_cap * (rates.sso.rate_pct / 100) * 12;
  t('periods 13: social security allowance 10,500', near(one({ gross: 50000, periods: 13 }).allowances, 60000 + sso12));
  t('periods 52: social security allowance 10,500', near(one({ gross: 50000, periods: 52 }).allowances, 60000 + sso12));
  t('periods 1: average pay over the cap, allowance 10,500', near(one({ gross: 600000, periods: 1 }).allowances, 60000 + sso12));
  // Weekly 5,000 x 52 / 12 = 21,667 per month, over the cap → 875 per month · 10,500 per year · 201.92 per period
  // (the old formula used 5,000 as the monthly base, giving 250 per period · allowance 13,000)
  x = one({ gross: 5000, periods: 52 });
  t('periods 52: base from monthly pay', near(x.allowances, 60000 + sso12) && near(x.sso, 201.92));
  // Brackets: match the SKILL.md table
  const tax = (n) => progressiveTax(n, rates.brackets);
  t('band 150,000 = 0', tax(150000) === 0);
  t('band 300,000 = 7,500', near(tax(300000), 7500));
  t('band 2,000,000 = 365,000', near(tax(2000000), 365000));
  t('band 5,000,000 = 1,265,000', near(tax(5000000), 1265000));
  t('over 5,000,000 at 35%', near(tax(6000000), 1265000 + 350000));
  // rates.json matches facts.json (repo only)
  const facts = join(dirname(RATES_FILE), '..', '..', '..', '..', '..', 'scripts', 'check', 'facts.json');
  try {
    const f = JSON.parse(readFileSync(facts, 'utf8')).facts;
    const cap = Number(f['sso-wage-cap-2569'].value.replace(/,/g, ''));
    t('social security cap matches facts.json', cap === rates.sso.wage_cap);
    t('top bracket matches facts.json pit-top-bracket', `${rates.brackets.at(-1).rate_pct}%` === f['pit-top-bracket'].value);
  } catch (err) { if (err.code !== 'ENOENT') throw err; }
  // input checks · fixed dates so results do not depend on the run date
  const FRESH = new Date(`${rates.checked}T00:00:00Z`);
  const throwsWith = (inp, word) => { try { calc(inp, rates, FRESH); return false; } catch (err) { return err.message.includes(word); } };
  const emp = (e) => ({ employees: [{ name: 'A', gross: 20000, ...e }] });
  t('no employees', throwsWith({ employees: [] }, 'employees'));
  t('gross is text', throwsWith(emp({ gross: '20000' }), 'gross'));
  t('negative gross', throwsWith(emp({ gross: -1 }), 'gross'));
  t('negative children', throwsWith(emp({ children: -1 }), 'children'));
  t('spouse is not a boolean', throwsWith(emp({ spouse: 'yes' }), 'spouse'));
  t('periods is not a whole number', throwsWith(emp({ periods: 6.5 }), 'periods'));
  t('PVD over 15% warns', calc(emp({ pvd_employee_pct: 20 }), rates, FRESH).warnings.length === 1);
  t('report prints the date checked', report(calc(emp({}), rates, FRESH)).includes(rates.checked));
  // edge/pr2: gross 0.01 gives net pay -82.99 · PVD 0.05 probably meant 5%
  t('negative net pay warns', calc(emp({ gross: 0.01 }), rates, FRESH).warnings.some((w) => w.includes('ติดลบ')));
  t('PVD 0.05 warns', calc(emp({ pvd_employee_pct: 0.05 }), rates, FRESH).warnings.some((w) => w.includes('pvd_employee_pct')));
  t('no problem, no warning', calc(emp({ pvd_employee_pct: 5 }), rates, FRESH).warnings.length === 0);
  const later = (days) => new Date(FRESH.getTime() + days * 24 * 60 * 60 * 1000);
  t('rates.json 90 days old does not warn', calc(emp({}), rates, later(90)).warnings.length === 0);
  t('rates.json 91 days old warns', calc(emp({}), rates, later(91)).warnings.some((w) => w.includes('rates.json')));
  console.log(`self-test ${ok}/${ok + bad} passed`);
  process.exit(bad ? 1 : 0);
}

// Run the CLI only when this file is called directly · other scripts can import progressiveTax and loadRates
const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) selfTest();
  else {
    const file = args.find((a) => !a.startsWith('--'));
    if (!file) { console.error('Usage: node payroll.mjs <file.json> [--json] | --self-test'); process.exit(2); }
    try {
      const r = calc(JSON.parse(readFileSync(file, 'utf8')));
      console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(r));
    } catch (e) {
      console.error(`Error: ${e instanceof SyntaxError ? `File ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `File not found: ${file}` : e.message}`);
      process.exit(1);
    }
  }
}
