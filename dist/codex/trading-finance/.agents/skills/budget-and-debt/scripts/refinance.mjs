#!/usr/bin/env node
// refinance.mjs — monthly payment, total interest over N months, and break-even point of a refinance/retention (Node stdlib only)
// Usage:
//   node refinance.mjs pmt <loan amount> <interest %/year> <number of periods>
//   node refinance.mjs compare <file.json> [--json]
//   node refinance.mjs scenarios <file.json>     → JSON table of options × scenarios for decide.mjs payoff
//   node refinance.mjs --self-test
// Multi-segment rates: give "rates": [{ "months": 36, "rate": 3.2 }, { "rate": 5.5, "floating": true }] instead of "rate" · the last segment runs to month N
// scenarios: { ..., "scenarios": [{ "name": "MRR up 1 point", "shift": 1 }] } · shift (% points) is added only to segments with "floating": true
// compare file: { "balance": 2400000, "payment": 18000, "months": 36,
//   "stay": { "rate": 6.5 },
//   "options": [ { "name": "A refinance", "rate": 3.2, "cost": 28200 } ] }
// Payment formula (reducing balance): PMT = P × r ÷ (1 − (1 + r)^−n), r = annual rate ÷ 12 · if r = 0 → P ÷ n
// Break-even (months) = (total cost of moving − cost of the current path) ÷ interest saved per month (average over N months)
import { readFileSync } from 'node:fs';

export function pmt(principal, annualRatePct, n) {
  const r = annualRatePct / 100 / 12;
  return r === 0 ? principal / n : (principal * r) / (1 - (1 + r) ** -n);
}

// Pay a fixed installment for N months (or until paid off) → total interest and remaining principal
export function simulate(balance, annualRatePct, payment, months) {
  let bal = balance;
  let interest = 0;
  for (let m = 0; m < months && bal > 0.005; m++) {
    const i = (bal * annualRatePct) / 100 / 12;
    interest += i;
    bal = Math.max(0, bal + i - payment);
  }
  return { interest, balance: bal };
}

// rates = [{ months, rate }] in order · the last segment needs no months (runs to the end) · shift is added to floating segments
export function simulateSegments(balance, rates, payment, months, shift = 0) {
  let bal = balance;
  let interest = 0;
  let m = 0;
  rates.forEach((seg, k) => {
    const end = k === rates.length - 1 ? months : Math.min(months, m + seg.months);
    const r = seg.rate + (seg.floating ? shift : 0);
    if (r < 0) throw new Error(`rate of segment ${k + 1} after adding shift ${shift} points is ${r.toFixed(2)}%, below 0 · make the shift less negative, or check the rate of the floating segment`);
    for (; m < end && bal > 0.005; m++) {
      const i = (bal * r) / 100 / 12;
      interest += i;
      bal = Math.max(0, bal + i - payment);
    }
    m = end;
  });
  return { interest, balance: bal };
}

const segmentsOf = (o) => o.rates ?? [{ rate: o.rate }];
const rateText = (o) => (o.rates ? o.rates.map((s) => `${s.rate}${s.floating ? '*' : ''}${s.months ? ` (${s.months} ด.)` : ''}`).join(' → ') : String(o.rate));

export function breakEvenMonths(extraCost, monthlySaving) {
  if (extraCost <= 0) return 0;
  return monthlySaving > 0 ? extraCost / monthlySaving : null;
}

// Throws a Thai message naming the bad field; returns warnings (list of strings).
export function validate(input) {
  const num = (v, label, min, strict) => {
    if (typeof v !== 'number' || !Number.isFinite(v) || (strict ? v <= min : v < min)) throw new Error(`field ${label} must be a number ${strict ? 'greater than' : 'at least'} ${min} (got ${JSON.stringify(v)})`);
  };
  if (!input || typeof input !== 'object') throw new Error('the file must be a JSON object');
  num(input.balance, 'balance', 0, true);
  num(input.payment, 'payment', 0, true);
  num(input.months, 'months', 0, true);
  if (!input.stay || typeof input.stay !== 'object') throw new Error('field stay is required (e.g. { "rate": 6.5 })');
  const warnings = [];
  const rateWarn = (n, rate) => { if (rate > 0 && rate < 1) warnings.push(`${n}: rate ${rate} น้อยกว่า 1 · rate เป็น % ต่อปี (ใส่ 3.2 ไม่ใช่ 0.032) · ตรวจว่าไม่ได้ใส่เป็นทศนิยม`); };
  // either rate (single) or rates (multi-segment), not both
  const rates = (o, label) => {
    if (o.rates === undefined) { num(o.rate, `${label}.rate`, 0, false); rateWarn(label, o.rate); return; }
    if (o.rate !== undefined) throw new Error(`${label}: give either rate or rates, not both · remove one of them`);
    if (!Array.isArray(o.rates) || o.rates.length === 0) throw new Error(`field ${label}.rates must be a list of segments, e.g. [{ "months": 36, "rate": 3.2 }, { "rate": 5.5 }]`);
    o.rates.forEach((seg, k) => {
      num(seg?.rate, `${label}.rates[${k}].rate`, 0, false);
      rateWarn(label, seg.rate);
      if (k < o.rates.length - 1) num(seg.months, `${label}.rates[${k}].months (every segment except the last must give a number of months)`, 0, true);
    });
  };
  rates(input.stay, 'stay');
  if (input.stay.cost !== undefined) num(input.stay.cost, 'stay.cost', 0, false);
  if (!Array.isArray(input.options) || input.options.length === 0) throw new Error('field options must be a list with at least 1 option');
  input.options.forEach((o, i) => {
    const n = o?.name ?? `ทางที่ ${i + 1}`;
    if (!o || typeof o !== 'object') throw new Error(`field options[${i}] must be an object { name, rate or rates, cost }`);
    rates(o, `options[${i}] (${n})`);
    num(o.cost, `options[${i}].cost (${n})`, 0, false);
  });
  if (input.scenarios !== undefined) {
    if (!Array.isArray(input.scenarios) || input.scenarios.length === 0) throw new Error('field scenarios must be a list of scenarios, e.g. [{ "name": "MRR up 1 point", "shift": 1 }]');
    input.scenarios.forEach((sc, k) => num(sc?.shift, `scenarios[${k}].shift (percentage points added to floating segments)`, -100, true));
  }
  if (input.baseline !== undefined && input.baseline !== 'อยู่เฉย ๆ' && !input.options.some((o) => o.name === input.baseline)) throw new Error(`field baseline "${input.baseline}" does not match any option name`);
  return warnings;
}

// baseline (optional) = name of the option used as the comparison base; default is the stay-put option (อยู่เฉย ๆ)
export function compare(input) {
  const warnings = validate(input);
  const { balance, payment, months } = input;
  const mk = (name, o, cost) => {
    const s = simulateSegments(balance, segmentsOf(o), payment, months);
    return { name, rate: segmentsOf(o)[0].rate, rateText: rateText(o), cost, ...s, total: s.interest + cost };
  };
  const all = [mk('อยู่เฉย ๆ', input.stay, input.stay.cost ?? 0), ...input.options.map((o) => mk(o.name, o, o.cost))];
  const base = all.find((x) => x.name === input.baseline) ?? all[0];
  const rows = all.map((x) => {
    const monthlySaving = (base.interest - x.interest) / months;
    return { ...x, saved: base.total - x.total, monthlySaving, breakEven: x === base ? 0 : breakEvenMonths(x.cost - base.cost, monthlySaving) };
  });
  return { months, payment, baseline: base.name, rows, warnings, warning: payment <= (balance * segmentsOf(input.stay)[0].rate) / 100 / 12 ? 'ค่างวดไม่พอจ่ายดอกเบี้ยเดือนแรกของทางเดิม' : null };
}

// Table of total interest + cost per scenario → input of decide.mjs payoff (better = low) · rounded to baht
export function scenarios(input) {
  validate(input);
  if (!input.scenarios) throw new Error('missing field scenarios · e.g. [{ "name": "MRR down 1 point", "shift": -1 }, { "name": "MRR flat", "shift": 0 }] and set "floating": true on the floating-rate segment');
  const { balance, payment, months } = input;
  const opts = [...input.options.map((o) => ({ name: o.name, o, cost: o.cost })), { name: 'อยู่เฉย ๆ', o: input.stay, cost: input.stay.cost ?? 0 }];
  const cell = (o, cost, shift) => Math.round(simulateSegments(balance, segmentsOf(o), payment, months, shift).interest + cost);
  return {
    _note: `ดอกเบี้ยรวม ${months} เดือน + ค่าใช้จ่ายครั้งเดียว (บาท) จาก refinance.mjs scenarios · shift บวกเฉพาะช่วง floating · อัตราหลังโปรเป็นข้อสมมติจนกว่าธนาคารยืนยัน`,
    better: 'low',
    options: opts.map((x) => x.name),
    scenarios: input.scenarios.map((sc) => ({ name: sc.name ?? `shift ${sc.shift}` })),
    table: Object.fromEntries(opts.map(({ name, o, cost }) => [name, input.scenarios.map((sc) => cell(o, cost, sc.shift))])),
  };
}

const fmt = (n) => Math.round(n).toLocaleString('en-US');

function report(r) {
  const head = `| ทางเลือก | ดอกเบี้ย %/ปี | ดอกเบี้ย ${r.months} เดือน | ค่าใช้จ่ายครั้งเดียว | ดอกเบี้ย + ค่าใช้จ่าย | เงินต้นคงเหลือ | ดีกว่า ${r.baseline} | คุ้มทุนเทียบ ${r.baseline} (เดือน) |`;
  const rows = r.rows.map((x) => `| ${x.name} | ${x.rateText} | ${fmt(x.interest)} | ${fmt(x.cost)} | ${fmt(x.total)} | ${fmt(x.balance)} | ${fmt(x.saved)} | ${x.breakEven === null ? 'ไม่คุ้ม' : x.breakEven === 0 ? '-' : x.breakEven.toFixed(1)} |`);
  const best = [...r.rows].sort((a, b) => b.saved - a.saved)[0];
  return [
    `จ่ายงวดคงที่ ${fmt(r.payment)} บาท/เดือน เท่ากันทุกทาง นาน ${r.months} เดือน`,
    ...(r.warning ? ['คำเตือน: ' + r.warning] : []),
    ...r.warnings.map((w) => 'คำเตือน: ' + w),
    '', head, '|---|---|---|---|---|---|---|---|', ...rows, '',
    `**ผล:** ${best.name} ดอกเบี้ยรวมค่าใช้จ่ายต่ำสุดในช่วง ${r.months} เดือน (ดีกว่า ${r.baseline} ${fmt(best.saved)} บาท) · ยังไม่รวมอัตราหลังโปรและเงื่อนไขล็อกสัญญา · ผู้ใช้ตัดสิน`,
  ].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b, e = 0.01) => Math.abs(a - b) < e;
  // Standard payment: 1,000,000 baht at 6% for 360 periods = 5,995.51 (common loan table)
  t('PMT 1M 6% 30 years', near(pmt(1_000_000, 6, 360), 5995.51));
  // 0% interest: 120,000 ÷ 12 = 10,000
  t('PMT 0%', near(pmt(120_000, 0, 12), 10_000));
  // By hand: 100,000 at 12%/year (1%/month), pay 10,000 → first month interest 1,000, 91,000 left
  const s1 = simulate(100_000, 12, 10_000, 1);
  t('first month interest', near(s1.interest, 1000) && near(s1.balance, 91_000));
  // 0% interest, how many months to pay off: 12,000 paying 1,000 × 12 months is exactly paid off, interest 0
  const s2 = simulate(12_000, 0, 1000, 12);
  t('0% paid off in 12 months', near(s2.interest, 0) && near(s2.balance, 0));
  // Paying the full PMT for all periods leaves 0 principal
  const s3 = simulate(1_000_000, 6, pmt(1_000_000, 6, 360), 360);
  t('full term leaves 0', near(s3.balance, 0, 0.5));
  // Break-even: cost 3,000 saving 1,000/month = 3 months · saving 0 = not worth it
  t('break-even 3 months', breakEvenMonths(3000, 1000) === 3);
  t('no saving = null', breakEvenMonths(3000, 0) === null);
  // compare: same interest but with a cost → not worth it
  const c = compare({ balance: 100_000, payment: 5000, months: 12, stay: { rate: 6 }, options: [{ name: 'X', rate: 6, cost: 2000 }] });
  t('compare: not worth it', c.rows[1].breakEven === null && c.rows[1].saved < 0);
  // by hand: balance 100,000 · pay 10,000 · 12 months. stay 12%: interest month 1 = 1,000 ... option 6% cost 3,000
  // baseline B (0% cost 1,000) vs X (0% cost 4,000): same interest (0), extra cost 3,000, saving 0 -> null; use rate difference instead:
  // 120,000 · pay 10,000 · 12 months. stay 12% vs option 0% cost 6,000. option interest 0, stay interest > 0 -> saved and breakEven are numbers
  const st = simulate(120_000, 12, 10_000, 12);
  const c2 = compare({ balance: 120_000, payment: 10_000, months: 12, stay: { rate: 12 }, options: [{ name: 'Z', rate: 0, cost: 6000 }] });
  t('baseline is the current path interest', near(c2.rows[0].interest, st.interest) && st.interest > 6000);
  t('saved = interest saved − cost', near(c2.rows[1].saved, st.interest - 6000));
  t('break-even = cost ÷ (saving/month)', near(c2.rows[1].breakEven, 6000 / (st.interest / 12)) && c2.rows[1].breakEven < 12);
  // baseline option with own cost: X cost 10,000 rate 0 vs baseline Y cost 4,000 rate 6 -> extra cost counted is 6,000 not 10,000
  const c3 = compare({ balance: 120_000, payment: 10_000, months: 12, stay: { rate: 12 }, baseline: 'Y', options: [{ name: 'Y', rate: 6, cost: 4000 }, { name: 'X', rate: 0, cost: 10_000 }] });
  const y = c3.rows.find((x) => x.name === 'Y'), x = c3.rows.find((q) => q.name === 'X');
  t('baseline is chosen', c3.baseline === 'Y' && y.breakEven === 0);
  t('break-even subtracts the baseline cost', near(x.breakEven, 6000 / ((y.interest - x.interest) / 12)));
  const throwsWith = (inp, word) => { try { compare(inp); return false; } catch (e) { return e.message.includes(word); } };
  const G = { balance: 100_000, payment: 5000, months: 12, stay: { rate: 6 }, options: [{ name: 'X', rate: 4, cost: 1000 }] };
  t('months missing', throwsWith({ ...G, months: undefined }, 'months'));
  t('months 0', throwsWith({ ...G, months: 0 }, 'months'));
  t('payment NaN', throwsWith({ ...G, payment: NaN }, 'payment'));
  t('missing cost', throwsWith({ ...G, options: [{ name: 'X', rate: 4 }] }, 'cost'));
  t('missing stay', throwsWith({ ...G, stay: undefined }, 'stay'));
  t('rate < 1 warns', compare({ ...G, options: [{ name: 'X', rate: 0.04, cost: 1000 }] }).warnings.length === 1);
  t('single-segment rates equals rate', near(simulateSegments(100_000, [{ rate: 12 }], 10_000, 1).interest, 1000));
  t('rate and rates together error', throwsWith({ ...G, options: [{ name: 'X', rate: 4, rates: [{ rate: 4 }], cost: 0 }] }, 'either rate or rates'));
  t('middle rates segment without months error', throwsWith({ ...G, options: [{ name: 'X', rates: [{ rate: 3 }, { rate: 5 }], cost: 0 }] }, 'months'));
  // 9 cells from the check report 2026-10-28 (computed separately with another script): 2.4M paying 18,000 · 60 months · MRR down/flat/up 1 point
  const S9 = { balance: 2_400_000, payment: 18_000, months: 60,
    stay: { rates: [{ rate: 6.5, floating: true }] },
    options: [{ name: 'refi', cost: 28_200, rates: [{ months: 36, rate: 3.2 }, { rate: 5.5, floating: true }] },
      { name: 'ret', cost: 24_000, rates: [{ months: 36, rate: 4.0 }, { rate: 5.5, floating: true }] }],
    scenarios: [{ name: 'ลง', shift: -1 }, { name: 'ทรงตัว', shift: 0 }, { name: 'ขึ้น', shift: 1 }] };
  const tb = scenarios(S9).table;
  t('scenarios refi 3 cells', JSON.stringify(tb.refi) === JSON.stringify([403795, 442579, 482140]));
  t('scenarios ret 3 cells', JSON.stringify(tb.ret) === JSON.stringify([460721, 500735, 541549]));
  t('scenarios stay-put 3 cells', JSON.stringify(tb['อยู่เฉย ๆ']) === JSON.stringify([597834, 726630, 862419]));
  t('scenarios field missing error', (() => { try { scenarios(G); return false; } catch (e) { return e.message.includes('scenarios'); } })());
  t('compare --json rate is a number', c.rows[1].rate === 6 && typeof c.rows[0].rate === 'number' && compare(S9).rows[1].rate === 3.2 && compare(S9).rows[1].rateText === '3.2 (36 ด.) → 5.5*');
  t('shift pushing a rate below 0 stops', (() => { try { scenarios({ ...S9, scenarios: [{ name: 'x', shift: -7 }] }); return false; } catch (e) { return e.message.includes('below 0'); } })());
  console.log(`self-test: ${ok} passed ${bad} failed`);
  process.exit(bad ? 1 : 0);
}

const args = process.argv.slice(2);
if (args.includes('--self-test')) selfTest();
else if (args[0] === 'pmt' && args.length === 4) {
  const [p, r, n] = args.slice(1).map(Number);
  const bad = [[p > 0, 'loan amount must be greater than 0'], [r >= 0, 'interest rate must not be negative'], [n > 0 && Number.isInteger(n), 'number of periods must be an integer greater than 0']].find(([ok]) => !ok);
  if (bad) { console.error(bad[1]); process.exitCode = 1; }
  else console.log(`ค่างวด ${pmt(p, r, n).toFixed(2)} บาท/เดือน (ยอด ${p} · ${r}%/ปี · ${n} งวด)`);
} else if ((args[0] === 'compare' || args[0] === 'scenarios') && args[1]) {
  try {
    const input = JSON.parse(readFileSync(args[1], 'utf8'));
    if (args[0] === 'scenarios') console.log(JSON.stringify(scenarios(input), null, 2));
    else { const r = compare(input); console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(r)); }
  } catch (e) {
    console.error(`error: ${e instanceof SyntaxError ? `file ${args[1]} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `file not found: ${args[1]}` : e.message}`);
    process.exit(1);
  }
} else {
  console.error('usage: node refinance.mjs pmt <amount> <rate%> <periods> | compare <file.json> [--json] | scenarios <file.json> | --self-test');
  process.exit(2);
}
