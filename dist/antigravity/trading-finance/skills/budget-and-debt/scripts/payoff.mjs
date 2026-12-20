#!/usr/bin/env node
// payoff.mjs - monthly debt payoff simulation, avalanche vs snowball (Node stdlib only)
// Usage: node payoff.mjs <file.json> [--json]   |   node payoff.mjs --self-test
// File: { "budget": 8000, "debts": [ { "name": "card", "balance": 15000, "rate": 16, "min": 1000 } ] }
// Card minimum as % of balance: use "minPct": 8 (+ optional "minFloor": 500) instead of "min"; the minimum then falls as the balance falls.
// rate = yearly interest in percent. Each month: add interest (balance x rate / 12), pay every minimum, put the rest of the budget on the target debt.
import { readFileSync } from 'node:fs';

// 100 years: past this a plan is not a plan, so stop and report 'not cleared' (also guards the loop when interest > payment)
const MAX_MONTHS = 1200;

// Throws a Thai message naming the bad field; returns warnings (list of strings).
export function validate(input) {
  const num = (v, label, min, strict) => {
    if (typeof v !== 'number' || !Number.isFinite(v) || (strict ? v <= min : v < min)) throw new Error(`field ${label} must be a number ${strict ? 'greater than' : 'at least'} ${min} (got ${JSON.stringify(v)})`);
  };
  if (!input || typeof input !== 'object') throw new Error('the file must be a JSON object');
  num(input.budget, 'budget', 0, true);
  if (!Array.isArray(input.debts) || input.debts.length === 0) throw new Error('field debts must be a list with at least 1 debt');
  const warnings = [];
  input.debts.forEach((d, i) => {
    const n = d?.name ?? `ก้อนที่ ${i + 1}`;
    num(d?.balance, `debts[${i}].balance (${n})`, 0, true);
    num(d?.rate, `debts[${i}].rate (${n})`, 0, false);
    if (d?.minPct !== undefined) {
      num(d.minPct, `debts[${i}].minPct (${n})`, 0, true);
      if (d.minPct > 100) throw new Error(`field debts[${i}].minPct (${n}) is a % of the balance and must be at most 100 (got ${d.minPct})`);
      if (d.minFloor !== undefined) num(d.minFloor, `debts[${i}].minFloor (${n})`, 0, false);
      if (d.min !== undefined) throw new Error(`debts[${i}] (${n}): give either min (fixed baht) or minPct (% of the balance), not both · remove one of them`);
    } else num(d?.min, `debts[${i}].min (${n}) or minPct`, 0, false);
    if (d.rate > 0 && d.rate < 1) warnings.push(`${n}: rate ${d.rate} น้อยกว่า 1 · rate เป็น % ต่อปี (ใส่ 24 ไม่ใช่ 0.24) · ตรวจว่าไม่ได้ใส่เป็นทศนิยม`);
  });
  const seen = new Set();
  input.debts.forEach((d, i) => {
    const n = d.name ?? `ก้อนที่ ${i + 1}`;
    if (seen.has(n)) throw new Error(`debt name "${n}" is duplicate · the table would overwrite one debt · give distinct names, e.g. "${n} (2)"`);
    seen.add(n);
  });
  return warnings;
}

// Minimum due this month: fixed baht, or % of current balance with an optional floor; never more than the balance.
const minDue = (d) => Math.min(d.bal, d.minPct === undefined ? d.min : Math.max(d.minFloor ?? 0, (d.bal * d.minPct) / 100));

function simulate(input, order) {
  const debts = input.debts.map((d, i) => ({ ...d, name: d.name ?? `ก้อนที่ ${i + 1}`, bal: d.balance, paidMonth: null }));
  const minTotal = debts.reduce((s, d) => s + minDue(d), 0);
  if (input.budget < minTotal) throw new Error(`budget ${input.budget} is less than the sum of the minimum payments ${minTotal}`);
  let interest = 0;
  let month = 0;
  while (debts.some((d) => d.bal > 0.005) && month < MAX_MONTHS) {
    month++;
    for (const d of debts) {
      if (d.bal <= 0) continue;
      const i = (d.bal * d.rate) / 100 / 12;
      d.bal += i;
      interest += i;
    }
    let pool = input.budget;
    for (const d of debts) {
      if (d.bal <= 0) continue;
      const p = minDue(d);
      d.bal -= p;
      pool -= p;
    }
    // minPct minimums are charged after interest, so they can exceed the budget even when the opening check passed
    if (pool < -0.005) throw new Error(`budget ${input.budget} is not enough for the minimum payments in month ${month} (${Math.round(input.budget - pool)} including that month's interest) · raise the budget`);
    const live = debts.filter((d) => d.bal > 0.005).sort(order);
    for (const d of live) {
      const p = Math.min(pool, d.bal);
      d.bal -= p;
      pool -= p;
      if (pool <= 0) break;
    }
    for (const d of debts) if (d.paidMonth === null && d.bal <= 0.005) d.paidMonth = month;
  }
  const done = debts.every((d) => d.paidMonth !== null);
  return {
    months: done ? month : null,
    interest,
    paid: Object.fromEntries(debts.map((d) => [d.name, d.paidMonth])),
  };
}

const avalancheOrder = (a, b) => b.rate - a.rate || a.bal - b.bal;
const snowballOrder = (a, b) => a.bal - b.bal || b.rate - a.rate;

export function compare(input) {
  const warnings = validate(input);
  const avalanche = simulate(input, avalancheOrder);
  const snowball = simulate(input, snowballOrder);
  return { avalanche, snowball, interestGap: snowball.interest - avalanche.interest, warnings };
}

const fmt = (n) => Math.round(n).toLocaleString('en-US');

export function report(input, r) {
  const rows = ['avalanche', 'snowball'].map((k) => {
    const x = r[k];
    const per = Object.entries(x.paid).map(([n, m]) => `${n} ${m ?? 'ไม่หมด'}`).join(', ');
    return `| ${k} | ${per} | ${x.months ?? `เกิน ${MAX_MONTHS}`} | ${x.months === null ? '-' : fmt(x.interest)} |`;
  });
  const { avalanche: a, snowball: sb, interestGap: gap } = r;
  let verdict;
  if (a.months === null || sb.months === null) {
    const who = [a.months === null && 'avalanche', sb.months === null && 'snowball'].filter(Boolean).join(' และ ');
    verdict = `**ผล:** งบนี้ปลดไม่หมด (${who}) ดอกเบี้ยต่อเดือนเกินที่จ่าย หรือใช้เวลาเกิน ${MAX_MONTHS} เดือน · ไม่สรุปส่วนต่าง · เพิ่มงบหรือปรับหนี้ก่อน (ดูช่องทางปรับโครงสร้างหนี้) · ผู้ใช้ตัดสิน`;
  } else {
    const monthGap = sb.months - a.months;
    const money = gap > 0 ? `avalanche ประหยัดกว่า snowball ${fmt(gap)} บาท` : gap < 0 ? `avalanche จ่ายดอกเบี้ยมากกว่า snowball ${fmt(-gap)} บาท` : 'ดอกเบี้ยรวมเท่ากัน';
    const time = monthGap > 0 ? `และเร็วกว่า ${monthGap} เดือน` : monthGap < 0 ? `แต่ช้ากว่า snowball ${-monthGap} เดือน` : 'และหมดพร้อมกันในเดือนเดียวกัน';
    verdict = `**ผล:** ${money} ${time}${gap > 0 ? ` · ถ้าเลือก snowball คือจ่ายเพิ่ม ${fmt(gap)} บาทเพื่อให้ปิดก้อนแรกเร็วขึ้น` : ''} · ผู้ใช้ตัดสิน`;
  }
  return [
    `งบต่อเดือน ${fmt(input.budget)} บาท`,
    ...(r.warnings ?? []).map((w) => `คำเตือน: ${w}`),
    '',
    '| วิธี | เดือนที่แต่ละก้อนหมด | หมดทั้งหมด (เดือน) | ดอกเบี้ยรวม (บาท) |',
    '|---|---|---|---|',
    ...rows,
    '',
    verdict,
  ].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b) => Math.abs(a - b) < 0.01;
  // 1 debt, 0% interest, 12,000 paying 1,000 a month = 12 months, interest 0
  let r = compare({ budget: 1000, debts: [{ name: 'A', balance: 12000, rate: 0, min: 500 }] });
  t('0% 12 months', r.avalanche.months === 12 && r.snowball.months === 12);
  t('0% no interest', near(r.avalanche.interest, 0));
  // 1 debt of 1,000 at 12%/year = 10 baht/month, paying 1,010 closes it in month 1, total interest 10
  r = compare({ budget: 1010, debts: [{ name: 'A', balance: 1000, rate: 12, min: 100 }] });
  t('12% closes in month 1', r.avalanche.months === 1);
  t('12% interest 10', near(r.avalanche.interest, 10));
  // 2 debts at 0%, total 3,000, budget 1,000 = 3 months for both methods, gap 0
  r = compare({ budget: 1000, debts: [{ name: 'A', balance: 1000, rate: 0, min: 100 }, { name: 'B', balance: 2000, rate: 0, min: 100 }] });
  t('2 debts at 0%', r.avalanche.months === 3 && r.snowball.months === 3 && near(r.interestGap, 0));
  // small low-rate debt + large high-rate debt: avalanche must pay less interest than snowball, and snowball closes the small debt first
  r = compare({ budget: 1500, debts: [{ name: 'เล็ก', balance: 1000, rate: 5, min: 50 }, { name: 'ใหญ่', balance: 20000, rate: 24, min: 400 }] });
  t('avalanche pays less interest', r.interestGap > 0);
  t('snowball closes the small debt first', r.snowball.paid['เล็ก'] < r.avalanche.paid['เล็ก']);
  // a budget below the minimums must throw
  let threw = false;
  try { compare({ budget: 100, debts: [{ name: 'A', balance: 1000, rate: 0, min: 500 }] }); } catch { threw = true; }
  t('budget below minimums error', threw);
  // minimums decide the closing order: A 600 min 300, B 1,400 min 200, budget 700, 0% -> A clears month 2, all clear month 3
  r = compare({ budget: 700, debts: [{ name: 'A', balance: 600, rate: 0, min: 300 }, { name: 'B', balance: 1400, rate: 0, min: 200 }] });
  t('minimums affect the order', r.avalanche.paid.A === 2 && r.avalanche.months === 3 && r.snowball.paid.A === 2);
  // by hand: budget 1,100 · A 1,000 at 12% min 100 · B 1,000 at 0% min 100 -> interest avalanche 10.10 / snowball 19.10, gap 9.00, 2 months each
  r = compare({ budget: 1100, debts: [{ name: 'A', balance: 1000, rate: 12, min: 100 }, { name: 'B', balance: 1000, rate: 0, min: 100 }] });
  t('hand calculation, 2 debts', near(r.avalanche.interest, 10.1) && near(r.snowball.interest, 19.1) && near(r.interestGap, 9) && r.avalanche.months === 2 && r.snowball.months === 2);
  // never clears: interest 2,000 a month > budget 1,000
  const stuck = { budget: 1000, debts: [{ name: 'A', balance: 100000, rate: 24, min: 500 }] };
  r = compare(stuck);
  const txt = report(stuck, r);
  t('not paid off: months null', r.avalanche.months === null && r.snowball.months === null);
  t('not paid off: text', txt.includes('ปลดไม่หมด') && !txt.includes('หมดพร้อมกัน') && !txt.includes('ประหยัดกว่า'));
  // snowball finishes sooner than avalanche -> say "ช้ากว่า" (slower), never "หมดพร้อมกัน" (finish together)
  const fake = { avalanche: { months: 10, interest: 100, paid: { A: 10 } }, snowball: { months: 8, interest: 90, paid: { A: 8 } }, interestGap: -10, warnings: [] };
  const t2 = report({ budget: 1 }, fake);
  t('negative gap is written as it is', t2.includes('ช้ากว่า snowball 2 เดือน') && t2.includes('จ่ายดอกเบี้ยมากกว่า snowball 10') && !t2.includes('หมดพร้อมกัน'));
  // input checks name the field
  const throwsWith = (inp, word) => { try { compare(inp); return false; } catch (e) { return e.message.includes(word); } };
  const D = { name: 'A', balance: 1000, rate: 10, min: 50 };
  t('budget NaN', throwsWith({ budget: NaN, debts: [D] }, 'budget'));
  t('budget negative/0', throwsWith({ budget: 0, debts: [D] }, 'budget'));
  t('missing min', throwsWith({ budget: 500, debts: [{ name: 'A', balance: 1000, rate: 10 }] }, 'min'));
  t('balance is text', throwsWith({ budget: 500, debts: [{ ...D, balance: '1000' }] }, 'balance'));
  t('missing debts', throwsWith({ budget: 500, debts: [] }, 'debts'));
  t('duplicate name error', throwsWith({ budget: 5000, debts: [D, { ...D }] }, 'duplicate'));
  // minPct by hand: 10,000 at 12%/yr, 8% min, budget 800 -> month 1 interest 100, min 808 > budget 800 -> error
  t('minPct budget below minimums error', throwsWith({ budget: 800, debts: [{ name: 'บัตร', balance: 10000, rate: 12, minPct: 8 }] }, 'minimum'));
  // 2 debts at 0%: A 1,000 min 10% floor 0, B 1,000 fixed 100, budget 300 -> snowball/avalanche tie-break by balance; minimum of A falls with balance
  r = compare({ budget: 300, debts: [{ name: 'A', balance: 1000, rate: 0, minPct: 10 }, { name: 'B', balance: 1000, rate: 0, min: 100 }] });
  t('minPct 0% total 2,000 budget 300 = 7 months', r.avalanche.months === 7 && near(r.avalanche.interest, 0));
  // floor: 1,000 at 0%, 5% min floor 300, budget 300 -> pays 300 a month -> 4 months (300,300,300,100)
  r = compare({ budget: 300, debts: [{ name: 'A', balance: 1000, rate: 0, minPct: 5, minFloor: 300 }] });
  t('minFloor', r.avalanche.months === 4);
  t('min and minPct together error', throwsWith({ budget: 500, debts: [{ ...D, minPct: 8 }] }, 'either min'));
  t('rate < 1 warns', compare({ budget: 500, debts: [{ ...D, rate: 0.24 }] }).warnings.length === 1);
  const dup = (debts) => { try { compare({ budget: 5000, debts }); return null; } catch (e) { return e.message; } };
  const nm = { balance: 1000, rate: 10, min: 100 };
  const dupMsg = dup([{ ...nm }, { ...nm, name: 'ก้อนที่ 1' }]);
  t('fallback name ก้อนที่ 1 clashing with a real name = duplicate, no undefined', dupMsg !== null && dupMsg.includes('ก้อนที่ 1') && !dupMsg.includes('undefined'));
  t('2 unnamed debts are not duplicates', dup([{ ...nm }, { ...nm }]) === null);
  t('1 unnamed debt passes and uses the fallback name', Object.keys(compare({ budget: 5000, debts: [{ ...nm }, { ...nm, name: 'B' }] }).avalanche.paid).join() === 'ก้อนที่ 1,B');
  console.log(`self-test: ${ok} passed ${bad} failed`);
  process.exit(bad ? 1 : 0);
}

const args = process.argv.slice(2);
if (args.includes('--self-test')) selfTest();
else {
  const file = args.find((a) => !a.startsWith('--'));
  if (!file) { console.error('usage: node payoff.mjs <file.json> [--json] | --self-test'); process.exit(2); }
  try {
    const input = JSON.parse(readFileSync(file, 'utf8'));
    const r = compare(input);
    console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(input, r));
  } catch (e) {
    console.error(`error: ${e instanceof SyntaxError ? `file ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `file not found: ${file}` : e.message}`);
    process.exit(1);
  }
}
