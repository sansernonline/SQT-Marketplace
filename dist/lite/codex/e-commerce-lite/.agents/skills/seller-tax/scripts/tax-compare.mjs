#!/usr/bin/env node
// tax-compare.mjs - income tax for online sellers, section 40(8): flat 60% deduction vs actual expenses, and individual vs SME company (Node stdlib only)
// Usage: node tax-compare.mjs <file.json> [--json] [--payoff]   |   node tax-compare.mjs --self-test
// seller mode (default): { "sales": 1200000, "actual_expenses": 900000, "allowances": 60000 }
//   allowances = total allowances for the year (omitted = the personal allowance in rates.json) · excludes other income types (salary → payroll-th)
// company mode: { "mode": "company", "company_yearly_cost": 60000, "allowances": 60000,
//   "scenarios": [ { "name": "profit 300,000", "profit": 300000, "p": 0.4, "sales": 2000000 } ] }
//   profit = profit before tax after actual expenses · p = probability given by the user (never guessed) · sales is optional; if given, method 2 (0.5%) is also computed for the individual side
//   company_yearly_cost = extra bookkeeping and audit fees the company pays (ask the user, or use a real quotation)
//   --payoff prints JSON for `decide.mjs payoff` (tax + extra costs, lower is better)
// All rates live in rates.json next to this file, with the date checked · older than 90 days raises a warning
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const RATES_FILE = join(dirname(fileURLToPath(import.meta.url)), 'rates.json');
export const loadRates = () => JSON.parse(readFileSync(RATES_FILE, 'utf8'));
// Tax rates change once a year or less · 90 days is a starting value, not measured (same as payroll.mjs)
const RATES_MAX_AGE_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;

const round2 = (n) => Math.round(n * 100) / 100;

// Progressive tax, same as payroll-th/scripts/payroll.mjs (skills can be installed apart, so no cross-skill import)
export function progressiveTax(net, brackets) {
  let tax = 0;
  let lower = 0;
  for (const { up_to, rate_pct } of brackets) {
    const top = up_to ?? Infinity;
    if (net > lower) tax += (Math.min(net, top) - lower) * (rate_pct / 100);
    lower = top;
  }
  return round2(tax);
}

// Method 2: income other than salary x 0.5%, used when income reaches the threshold and this tax is over 5,000
export function minTax(income, rates) {
  const m = rates.min_tax;
  if (income < m.applies_from_income) return 0;
  const tax = round2(income * (m.rate_pct / 100));
  return tax > m.exempt_up_to_tax ? tax : 0;
}

export function personalTax(sales, expense, allowances, rates) {
  const net = Math.max(0, sales - expense - allowances);
  const normal = progressiveTax(net, rates.brackets);
  const minimum = minTax(sales, rates);
  return { expense, net_income: net, normal_tax: normal, min_tax: minimum, payable: Math.max(normal, minimum) };
}

function staleWarning(rates, today) {
  const age = Math.floor((today - new Date(`${rates.checked}T00:00:00Z`)) / DAY_MS);
  return age > RATES_MAX_AGE_DAYS
    ? [`rates.json ตรวจล่าสุด ${rates.checked} (${age} วันก่อน) เก่ากว่า ${RATES_MAX_AGE_DAYS} วัน · เทียบกับ rd.go.th แล้วแก้ค่าและ checked ใน rates.json`]
    : [];
}

const num = (v, label) => {
  if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) throw new Error(`Field ${label} must be a number, 0 or more (got ${JSON.stringify(v)})`);
};

export function compareSeller(input, rates = loadRates(), today = new Date()) {
  num(input.sales, 'sales');
  num(input.actual_expenses, 'actual_expenses');
  const allowances = input.allowances ?? rates.personal_allowance;
  num(allowances, 'allowances');
  const warnings = staleWarning(rates, today);
  if (input.actual_expenses > input.sales) warnings.push(`actual_expenses ${input.actual_expenses} มากกว่า sales ${input.sales} (ขาดทุน) · เช็คว่าไม่ได้รวมของที่ยังไม่ขายหรือค่าใช้จ่ายส่วนตัว`);
  if (input.allowances !== undefined && input.allowances < rates.personal_allowance) warnings.push(`allowances ${input.allowances} น้อยกว่าลดหย่อนส่วนตัว ${rates.personal_allowance} · ใส่ลดหย่อนรวมทั้งปี`);
  const deemed = personalTax(input.sales, round2(input.sales * (rates.deemed_expense_pct / 100)), allowances, rates);
  const actual = personalTax(input.sales, input.actual_expenses, allowances, rates);
  const cheaper = actual.payable < deemed.payable ? 'actual' : 'deemed';
  return { mode: 'seller', rates: { checked: rates.checked, source: rates.source }, sales: input.sales, vat_registration_above: rates.vat_registration_above, allowances, deemed, actual, cheaper, warnings };
}

export function compareCompany(input, rates = loadRates(), today = new Date()) {
  num(input.company_yearly_cost, 'company_yearly_cost');
  const allowances = input.allowances ?? rates.personal_allowance;
  num(allowances, 'allowances');
  if (!Array.isArray(input.scenarios) || input.scenarios.length === 0) throw new Error('Field scenarios needs at least 1 profit scenario, for example [{ "name": "profit 1M", "profit": 1000000, "p": 1 }]');
  input.scenarios.forEach((s, i) => {
    if (!s?.name) throw new Error(`Field scenarios[${i}].name must be text`);
    num(s.profit, `scenarios[${i}].profit`);
    if (typeof s.p !== 'number' || s.p < 0 || s.p > 1) throw new Error(`Field scenarios[${i}].p must be a probability from 0 to 1 given by the user (got ${JSON.stringify(s.p)}) · never guess it for the user`);
    if (s.sales !== undefined) num(s.sales, `scenarios[${i}].sales`);
    if (input.scenarios.findIndex((x) => x.name === s.name) !== i) throw new Error(`Field scenarios[${i}].name "${s.name}" duplicates an earlier scenario · the result table could not tell them apart · give each a different name`);
  });
  const sumP = input.scenarios.reduce((t, s) => t + s.p, 0);
  if (Math.abs(sumP - 1) > 0.001) throw new Error(`The probabilities of all scenarios add up to ${round2(sumP)} but must be 1 · ask the user again`);
  const warnings = staleWarning(rates, today);
  warnings.push('ฝั่งบุคคลธรรมดาคิดจากกำไรหลังหักค่าใช้จ่ายจริง ยังไม่ได้ลองหักเหมา 60% · ถ้าหักเหมาแล้วภาษีต่ำกว่า ส่วนต่างกับบริษัทจะแคบลง ให้รันโหมด seller เทียบอีกรอบ');
  const rows = input.scenarios.map((s) => {
    const net = Math.max(0, s.profit - allowances);
    const normal = progressiveTax(net, rates.brackets);
    const personal = s.sales === undefined ? normal : Math.max(normal, minTax(s.sales, rates));
    const companyTax = progressiveTax(s.profit, rates.sme_company_brackets);
    return { name: s.name, p: s.p, profit: s.profit, personal, company_tax: companyTax, company_total: round2(companyTax + input.company_yearly_cost) };
  });
  return { mode: 'company', rates: { checked: rates.checked, source: rates.source }, allowances, company_yearly_cost: input.company_yearly_cost, rows, warnings };
}

export function compare(input, rates = loadRates(), today = new Date()) {
  if (!input || typeof input !== 'object') throw new Error('The file must be a JSON object');
  if (input.mode === 'company') return compareCompany(input, rates, today);
  if (input.mode !== undefined && input.mode !== 'seller') throw new Error(`ช่อง mode ต้องเป็น seller หรือ company (ได้ ${JSON.stringify(input.mode)})`);
  return compareSeller(input, rates, today);
}

// JSON for decide.mjs payoff: tax plus extra costs, lower is better
export function toPayoff(r) {
  return {
    _note: `จาก tax-compare.mjs · อัตราตรวจล่าสุด ${r.rates.checked} · ไม่รวมภาษีชั้นที่ 2 ตอนจ่ายเงินออกจากบริษัท (เงินเดือนกรรมการหรือเงินปันผล) ให้นักบัญชีคิดเพิ่ม`,
    better: 'low',
    options: ['บุคคลธรรมดา', 'บริษัท SME'],
    scenarios: r.rows.map((x) => ({ name: x.name, p: x.p })),
    table: { 'บุคคลธรรมดา': r.rows.map((x) => x.personal), 'บริษัท SME': r.rows.map((x) => x.company_total) },
  };
}

const baht = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export function report(r) {
  const head = [`อัตราตรวจล่าสุด ${r.rates.checked} · แหล่ง: ${r.rates.source}`, ...r.warnings.map((w) => `คำเตือน: ${w}`), ''];
  const foot = ['', 'ข้อมูลประกอบ ไม่ใช่คำแนะนำด้านภาษี · ยืนยันกับ rd.go.th หรือนักบัญชีก่อนยื่น'];
  if (r.mode === 'company') {
    return [...head,
      '| สถานการณ์ | โอกาส | กำไร | ภาษีบุคคลธรรมดา | ภาษีบริษัท SME | บริษัท + ค่าใช้จ่ายเพิ่ม |', '|---|---|---|---|---|---|',
      ...r.rows.map((x) => `| ${x.name} | ${x.p} | ${baht(x.profit)} | ${baht(x.personal)} | ${baht(x.company_tax)} | ${baht(x.company_total)} |`),
      '', `ค่าใช้จ่ายเพิ่มของบริษัท ${baht(r.company_yearly_cost)} ต่อปี · ไม่รวมภาษีชั้นที่ 2 ตอนจ่ายเงินออกจากบริษัท · ใช้ --payoff แล้วส่งต่อ decide.mjs payoff`, ...foot].join('\n');
  }
  const isOver = r.sales > r.vat_registration_above, limit = baht(r.vat_registration_above);
  const vat = isOver ? `**ยอดขาย ${baht(r.sales)} เกิน ${limit} บาท: ต้องจด VAT ภายใน 30 วันนับจากวันที่เกิน** ยกเว้นขายเฉพาะสินค้าที่กฎหมายยกเว้น VAT`
    : `ยอดขาย ${baht(r.sales)} ไม่เกิน ${limit} บาท: ยังไม่ต้องจด VAT`;
  const row = (label, f) => `| ${label} | ${baht(f(r.deemed))} | ${baht(f(r.actual))} |`;
  return [...head, vat, '',
    '| | หักเหมา 60% | หักตามจริง |', '|---|---|---|',
    row('ค่าใช้จ่าย', (x) => x.expense),
    row('เงินได้สุทธิ (หลังลดหย่อน)', (x) => x.net_income),
    row('ภาษีขั้นบันได', (x) => x.normal_tax),
    row('วิธีที่ 2 (0.5% ของยอดขาย ใช้เมื่อเกิน 5,000)', (x) => x.min_tax),
    row('**ภาษีที่ต้องจ่าย**', (x) => x.payable),
    '', `ถูกกว่า: ${r.cheaper === 'actual' ? 'หักตามจริง (ต้องมีใบเสร็จทุกบาท)' : 'หักเหมา 60%'}`, ...foot].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const rates = loadRates();
  const FRESH = new Date(`${rates.checked}T00:00:00Z`);
  const seller = (i) => compareSeller(i, rates, FRESH);
  // SKILL.md: sales 1,200,000, actual cost 900,000 → flat deduction 19,500 · actual 4,500 raised to 6,000
  let r = seller({ sales: 1200000, actual_expenses: 900000 });
  const says = (sales) => report(seller({ sales, actual_expenses: 0 })).includes('ต้องจด VAT ภายใน 30 วัน');
  t('VAT registration only above 1,800,000', !says(1200000) && !says(1800000) && says(1920000));
  t('SKILL flat deduction: net income 420,000', r.deemed.net_income === 420000);
  t('SKILL flat deduction: 19,500', r.deemed.payable === 19500);
  t('SKILL actual: progressive tax 4,500', r.actual.normal_tax === 4500);
  t('SKILL actual: 0.5% raises it to 6,000', r.actual.min_tax === 6000 && r.actual.payable === 6000);
  t('SKILL actual is cheaper', r.cheaper === 'actual');
  // Threshold 120,000: 119,999 does not reach method 2 · 120,000 does, but 0.5% = 600 is not over 5,000, so it is not used
  t('119,999 does not use method 2', minTax(119999, rates) === 0);
  t('120,000 method 2 = 600, not over 5,000, not used', minTax(120000, rates) === 0);
  t('1,000,000 method 2 = exactly 5,000, not used', minTax(1000000, rates) === 0);
  t('1,000,200 method 2 = 5,001, used', minTax(1000200, rates) === 5001);
  // edge values
  r = seller({ sales: 0, actual_expenses: 0 });
  t('sales 0 gives tax 0', r.deemed.payable === 0 && r.actual.payable === 0 && r.warnings.length === 0);
  r = seller({ sales: 100000, actual_expenses: 150000 });
  t('cost over sales warns, net income 0', r.warnings.some((w) => w.includes('ขาดทุน')) && r.actual.net_income === 0);
  t('low cost: flat deduction is cheaper', seller({ sales: 1200000, actual_expenses: 300000 }).cheaper === 'deemed');
  t('allowances below the personal one warns', seller({ sales: 500000, actual_expenses: 0, allowances: 0 }).warnings.length === 1);
  // Individual vs company: matches thai-business-setup/references/income-tax-compare.md (profit 1,000,000 → 103,000 vs 105,000)
  const company = (i) => compareCompany({ company_yearly_cost: 60000, ...i }, rates, FRESH);
  const c = company({ scenarios: [{ name: 'a', profit: 300000, p: 0.4 }, { name: 'b', profit: 1000000, p: 0.4 }, { name: 'c', profit: 3000000, p: 0.2 }] });
  t('profit 1M: individual 103,000, company 105,000', c.rows[1].personal === 103000 && c.rows[1].company_tax === 105000);
  t('profit 300,000: individual 4,500, company 0', c.rows[0].personal === 4500 && c.rows[0].company_tax === 0);
  t('profit 3M: individual 647,000, company 405,000', c.rows[2].personal === 647000 && c.rows[2].company_tax === 405000);
  t('company over 3M: excess at 20%', progressiveTax(4000000, rates.sme_company_brackets) === 405000 + 200000);
  t('individual with sales uses method 2', company({ scenarios: [{ name: 'x', profit: 100000, p: 1, sales: 4000000 }] }).rows[0].personal === 20000);
  const p = toPayoff(c);
  t('payoff matches file b3', JSON.stringify(p.table) === JSON.stringify({ 'บุคคลธรรมดา': [4500, 103000, 647000], 'บริษัท SME': [60000, 165000, 465000] }) && p.better === 'low');
  const throwsWith = (fn, word) => { try { fn(); return false; } catch (e) { return e.message.includes(word); } };
  t('duplicate scenario name stops', throwsWith(() => company({ scenarios: [{ name: 'a', profit: 1, p: 0.5 }, { name: 'a', profit: 2, p: 0.5 }] }), 'duplicates'));
  t('company mode warns about the flat 60% deduction', c.warnings.some((w) => w.includes('เหมา 60%')));
  t('probabilities not adding to 1', throwsWith(() => company({ scenarios: [{ name: 'a', profit: 1, p: 0.5 }] }), 'add up'));
  t('no probability given', throwsWith(() => company({ scenarios: [{ name: 'a', profit: 1 }] }), 'p'));
  t('negative sales', throwsWith(() => seller({ sales: -1, actual_expenses: 0 }), 'sales'));
  t('actual_expenses is text', throwsWith(() => seller({ sales: 1, actual_expenses: '1' }), 'actual_expenses'));
  t('bad mode', throwsWith(() => compare({ mode: 'x' }, rates, FRESH), 'mode'));
  t('rates.json 91 days old warns', compareSeller({ sales: 1, actual_expenses: 0 }, rates, new Date(FRESH.getTime() + 91 * DAY_MS)).warnings.length === 1);
  t('report prints the date checked', report(seller({ sales: 1200000, actual_expenses: 900000 })).includes(rates.checked));
  // Brackets match facts.json (repo only)
  const facts = join(dirname(RATES_FILE), '..', '..', '..', '..', '..', 'scripts', 'check', 'facts.json');
  try {
    const f = JSON.parse(readFileSync(facts, 'utf8')).facts;
    t('ขั้นสูงสุดตรง facts.json pit-top-bracket', `${rates.brackets.at(-1).rate_pct}%` === f['pit-top-bracket'].value);
  } catch (err) { if (err.code !== 'ENOENT') throw err; }
  console.log(`self-test ${ok}/${ok + bad} passed`);
  process.exit(bad ? 1 : 0);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) selfTest();
  else {
    const file = args.find((a) => !a.startsWith('--'));
    if (!file) { console.error('Usage: node tax-compare.mjs <file.json> [--json] [--payoff] | --self-test'); process.exit(2); }
    try {
      const r = compare(JSON.parse(readFileSync(file, 'utf8')));
      if (args.includes('--payoff')) {
        if (r.mode !== 'company') throw new Error('--payoff works only with "mode": "company"');
        console.log(JSON.stringify(toPayoff(r), null, 2));
      } else console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(r));
    } catch (e) {
      console.error(`Error: ${e instanceof SyntaxError ? `File ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `File not found: ${file}` : e.message}`);
      process.exit(1);
    }
  }
}
