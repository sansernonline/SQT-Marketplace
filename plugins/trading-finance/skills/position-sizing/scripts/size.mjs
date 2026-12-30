#!/usr/bin/env node
// size.mjs - position size from risk budget, snapped to board lot and checked against SET ticks (Node stdlib only)
// Usage: node size.mjs <file.json> [--json]   |   node size.mjs --self-test
// type "share" | "etf" | "crypto": { capital, riskPct, entry, stop, costPerShare, lot, maxPositionPct, avgDailyValue }
// type "forex": { capital, riskPct, stopPips, pipValuePerLot, costPerLot, volumeStep } + optional margin: { price, leverage, contractSize }
// Any type, optional: riskPctApprovedBy (required when riskPct > 2), gapMultiplier (1.5-2 for earnings/XD/weekend), openRiskPct (risk already open, % of capital)
// No stop = error. Tick table lives in ticks.json (checked + source); entry and stop must sit on a valid tick.
import { readFileSync } from 'node:fs';

const TICKS = JSON.parse(readFileSync(new URL('./ticks.json', import.meta.url), 'utf8'));
// SKILL.md rule (1-2% a trade): above this the script stops unless riskPctApprovedBy says who set it in CONTEXT.md
const MAX_RISK_PCT = 2;
// SKILL.md rule of thumb so the position can be exited in a day; starting value, not measured
const LIQUIDITY_PCT = 5;
// SKILL.md and forex-cfd-crypto.md: total open risk across positions <= 5-6% of capital; warn above the upper end
const MAX_OPEN_RISK_PCT = 6;
// forex-cfd-crypto.md section 2: one standard lot = 100,000 units of the base currency
const STANDARD_CONTRACT = 100000;

export const tickFor = (price, bands) => bands.filter(([from]) => price >= from).at(-1)[1];
const onTick = (price, tick) => Math.abs(price / tick - Math.round(price / tick)) < 1e-6;
// floor with a tiny nudge so float noise (0.3 / 0.1) does not drop a whole step
const floorTo = (value, step) => Math.floor(value / step + 1e-9) * step;

const num = (v, label, { min = 0, strict = true } = {}) => {
  if (typeof v !== 'number' || !Number.isFinite(v) || (strict ? v <= min : v < min)) throw new Error(`field ${label} must be a number ${strict ? 'greater than' : 'at least'} ${min} (got ${JSON.stringify(v)})`);
};

// Throws a Thai message naming the bad field; returns warnings (list of strings).
export function validate(input) {
  if (!input || typeof input !== 'object') throw new Error('the file must be a JSON object');
  const type = input.type ?? 'share';
  if (!['share', 'etf', 'crypto', 'forex'].includes(type)) throw new Error(`field type must be share, etf, crypto or forex (got ${JSON.stringify(input.type)})`);
  num(input.capital, 'capital');
  num(input.riskPct, 'riskPct');
  const warnings = [];
  if (input.riskPct > MAX_RISK_PCT) {
    const by = typeof input.riskPctApprovedBy === 'string' ? input.riskPctApprovedBy.trim() : '';
    if (!by) throw new Error(`riskPct ${input.riskPct}% is above the ceiling ${MAX_RISK_PCT}% · lower it to ${MAX_RISK_PCT} or less, or add field riskPctApprovedBy saying where the user wrote this value (e.g. "CONTEXT.md 2026-10-28")`);
    warnings.push(`riskPct ${input.riskPct}% เกินเพดาน ${MAX_RISK_PCT}% · ผู้ใช้อนุมัติไว้: ${by}`);
  }
  if (input.gapMultiplier !== undefined) {
    num(input.gapMultiplier, 'gapMultiplier');
    if (input.gapMultiplier < 1) throw new Error(`field gapMultiplier must be at least 1 (got ${input.gapMultiplier}) · use 1.5–2 when the price may jump past the stop`);
  }
  if (input.openRiskPct !== undefined) num(input.openRiskPct, 'openRiskPct', { strict: false });
  if (type === 'forex') {
    if (input.stopPips === undefined || input.stopPips === null) throw new Error('no stop-loss (field stopPips) · the position size is not calculated without a stop');
    num(input.stopPips, 'stopPips');
    num(input.pipValuePerLot, 'pipValuePerLot');
    num(input.costPerLot ?? 0, 'costPerLot', { strict: false });
    num(input.volumeStep ?? 0.01, 'volumeStep');
    if (input.leverage !== undefined || input.price !== undefined) {
      num(input.price, 'price (entry price, used for margin)');
      num(input.leverage, 'leverage (e.g. 100 for 1:100)');
      num(input.contractSize ?? STANDARD_CONTRACT, 'contractSize');
    }
    return warnings;
  }
  num(input.entry, 'entry');
  if (input.stop === undefined || input.stop === null) throw new Error('no stop-loss (field stop) · the position size is not calculated without a stop');
  num(input.stop, 'stop');
  if (input.stop === input.entry) throw new Error('field stop equals entry · risk per share is 0, cannot calculate');
  num(input.costPerShare ?? 0, 'costPerShare', { strict: false });
  if (input.lot !== undefined) num(input.lot, 'lot');
  if (input.maxPositionPct !== undefined) num(input.maxPositionPct, 'maxPositionPct');
  if (input.avgDailyValue !== undefined) num(input.avgDailyValue, 'avgDailyValue');
  if (type === 'crypto') num(input.lot, 'lot (coin step size)');
  else warnings.push(...checkTicks(input, type));
  return warnings;
}

// Error if entry or stop is off the tick in ticks.json (SET rejects such orders anyway).
function checkTicks(input, type) {
  for (const field of ['entry', 'stop']) {
    const price = input[field];
    const tick = type === 'etf' ? TICKS.etf : tickFor(price, TICKS.bands);
    if (!onTick(price, tick)) throw new Error(`field ${field} ${price} is not on a tick (tick ${tick} baht) · change it to a price divisible by ${tick}`);
  }
  return [];
}

function sizeForex(input, warnings) {
  const step = input.volumeStep ?? 0.01;
  const budget = (input.capital * input.riskPct) / 100;
  const riskPerLot = input.stopPips * input.pipValuePerLot + (input.costPerLot ?? 0);
  const size = floorTo(budget / riskPerLot, step);
  // margin = lots x contract size x price / leverage (forex-cfd-crypto.md section 3), in the quote currency
  const margin = input.leverage === undefined ? null : (size * (input.contractSize ?? STANDARD_CONTRACT) * input.price) / input.leverage;
  return addRiskChecks(input, { type: 'forex', unit: 'lot', step, budget, riskPerUnit: riskPerLot, rawSize: budget / riskPerLot, size, value: null, valuePct: null, margin, realRisk: size * riskPerLot, bound: size > 0 ? 'risk' : null, warnings });
}

// Gap loss and total open risk: both are what-ifs on top of the sized trade, never change the size itself.
function addRiskChecks(input, r) {
  const realPct = (r.realRisk / input.capital) * 100;
  r.gapRisk = input.gapMultiplier === undefined ? null : r.realRisk * input.gapMultiplier;
  r.totalOpenRiskPct = input.openRiskPct === undefined ? null : input.openRiskPct + realPct;
  if (r.totalOpenRiskPct !== null && r.totalOpenRiskPct > MAX_OPEN_RISK_PCT) r.warnings.push(`ความเสี่ยงรวมที่เปิดอยู่ ${fmt(r.totalOpenRiskPct, 2)}% เกิน ${MAX_OPEN_RISK_PCT}% ของทุน · ลดขนาดหรือปิดไม้อื่นก่อน`);
  return r;
}

export function compute(input) {
  const warnings = validate(input);
  const type = input.type ?? 'share';
  if (type === 'forex') return sizeForex(input, warnings);
  const lot = input.lot ?? 100;
  const budget = (input.capital * input.riskPct) / 100;
  const riskPerUnit = Math.abs(input.entry - input.stop) + (input.costPerShare ?? 0);
  const rawSize = budget / riskPerUnit;
  const maxPct = input.maxPositionPct ?? (type === 'etf' ? 20 : 10);
  const limits = [
    ['risk', floorTo(rawSize, lot)],
    ['concentration', floorTo((input.capital * maxPct) / 100 / input.entry, lot)],
  ];
  if (input.avgDailyValue !== undefined) limits.push(['liquidity', floorTo((input.avgDailyValue * LIQUIDITY_PCT) / 100 / input.entry, lot)]);
  const [bound, size] = limits.reduce((a, b) => (b[1] < a[1] ? b : a));
  const value = size * input.entry;
  return addRiskChecks(input, { type, step: lot, unit: type === 'crypto' ? 'เหรียญ' : 'หุ้น', side: input.stop < input.entry ? 'buy' : 'short', budget, riskPerUnit, rawSize, size, value, valuePct: (value / input.capital) * 100, realRisk: size * riskPerUnit, bound: size > 0 ? bound : null, limits: Object.fromEntries(limits), warnings });
}

const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const decimalsOf = (step) => Math.max(0, Math.ceil(-Math.log10(step) - 1e-9));
const BOUND_TEXT = { risk: 'งบความเสี่ยง', concentration: 'เพดานสัดส่วนต่อไม้', liquidity: 'สภาพคล่อง (5% ของมูลค่าซื้อขายเฉลี่ยต่อวัน)' };

export function report(input, r) {
  const money = r.type === 'forex' ? 'หน่วยสกุลบัญชี' : 'บาท';
  const lines = [
    `งบความเสี่ยง ${fmt(r.budget, 2)} ${money} (${input.riskPct}% ของ ${fmt(input.capital)})`,
    `ความเสี่ยงต่อ ${r.unit} (รวมต้นทุน) ${fmt(r.riskPerUnit, 2)}`,
    `ขนาดดิบ ${fmt(r.rawSize, Math.max(2, decimalsOf(r.step)))} ${r.unit}`,
    ...r.warnings.map((w) => `คำเตือน: ${w}`),
    '',
  ];
  if (r.size === 0) {
    // Name every limit that is 0. When the risk budget is not one of them, moving the stop would not help
    const caps = ['concentration', 'liquidity'].filter((k) => r.limits?.[k] === 0).map((k) => `1 ล็อต (${fmt(r.step, decimalsOf(r.step))} ${r.unit}) เกิน${BOUND_TEXT[k]}`);
    const causes = r.limits?.risk > 0 ? [...caps, 'ขยับ stop ไม่ช่วย'] : ['stop กว้างเกินสำหรับบัญชีนี้', ...caps];
    lines.push(`**ผล:** ขนาดเป็น 0 · ${causes.join(' · ')} · ข้ามไม้นี้ (ไม่ขยาย risk%)`);
  } else {
    const value = r.value === null ? '' : ` · มูลค่า ${fmt(r.value)} บาท (${fmt(r.valuePct, 1)}% ของทุน)`;
    lines.push(`**ผล:** ${fmt(r.size, decimalsOf(r.step))} ${r.unit}${value} · ความเสี่ยงจริง ${fmt(r.realRisk, 2)} ${money} (${fmt((r.realRisk / input.capital) * 100, 2)}%)`);
    lines.push(`ข้อที่กำหนดขนาด: ${BOUND_TEXT[r.bound]}`);
    if (r.gapRisk !== null) lines.push(`ถ้าราคากระโดดข้าม stop (x${input.gapMultiplier}): ขาดทุนได้ถึง ${fmt(r.gapRisk, 2)} ${money} (${fmt((r.gapRisk / input.capital) * 100, 2)}%)`);
    if (r.totalOpenRiskPct !== null) lines.push(`ความเสี่ยงรวมหลังเปิดไม้นี้ ${fmt(r.totalOpenRiskPct, 2)}% ของทุน (เพดาน ${MAX_OPEN_RISK_PCT}%)`);
    if (r.margin != null) lines.push(`margin ประมาณ ${fmt(r.margin, 2)} (สกุลราคา · แปลงเป็นสกุลบัญชีถ้าต่างกัน) = ${fmt((r.margin / input.capital) * 100, 1)}% ของทุน · margin ไม่ใช่ความเสี่ยง`);
  }
  lines.push('', 'ข้อมูลทั่วไป ไม่ใช่คำแนะนำการลงทุน');
  return lines.join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b) => Math.abs(a - b) < 0.01;
  const throwsWith = (inp, word) => { try { compute(inp); return false; } catch (e) { return e.message.includes(word); } };
  const S = { capital: 100000, riskPct: 1, entry: 48.5, stop: 47.5, costPerShare: 0.19 };
  // SKILL.md worked example: raw 840 -> 800 by risk; concentration caps at 200; real risk 238
  let r = compute({ ...S, maxPositionPct: 100 });
  t('SKILL example not hitting the ceiling = 800', r.size === 800 && r.bound === 'risk' && near(r.rawSize, 840.34));
  r = compute(S);
  t('SKILL example with 10% ceiling = 200', r.size === 200 && r.bound === 'concentration' && near(r.realRisk, 238) && near(r.value, 9700));
  t('risk budget 1,000', near(r.budget, 1000));
  // stop 45.50 -> risk 3.19/share -> raw 313.5 -> 300, still capped at 200
  t('wide stop 45.50', compute({ ...S, stop: 45.5 }).size === 200 && compute({ ...S, stop: 45.5, maxPositionPct: 100 }).size === 300);
  // liquidity: 5% of 100,000 = 5,000 baht -> 100 shares
  t('liquidity limits', compute({ ...S, avgDailyValue: 100000 }).bound === 'liquidity');
  r = compute({ ...S, capital: 10000, stop: 30 });
  t('size 0 when the stop is wide', r.size === 0 && r.bound === null);
  // forex SKILL example: 100 / (30 x 10 + 10) = 0.322 -> 0.32 lots, risk 99.2
  r = compute({ type: 'forex', capital: 10000, riskPct: 1, stopPips: 30, pipValuePerLot: 10, costPerLot: 10 });
  t('forex 0.32 lot', near(r.size, 0.32) && near(r.realRisk, 99.2));
  // crypto: 1,000 / 10 = 100 coins by risk; cap 10% of 100,000 = 10,000 / 100 = 100 coins
  r = compute({ type: 'crypto', capital: 100000, riskPct: 1, entry: 100, stop: 90, lot: 1 });
  t('crypto 100 coins', r.size === 100);
  // size under 1 coin must print with the step's decimals: step 0.0001, 0.05 coin (10% cap)
  const tiny = { type: 'crypto', capital: 10000, riskPct: 1, entry: 20000, stop: 19980, lot: 0.0001 };
  t('crypto fractional coins print decimals', report(tiny, compute(tiny)).includes('0.0500 เหรียญ'));
  const fx = { type: 'forex', capital: 10000, riskPct: 1, stopPips: 30, pipValuePerLot: 10, costPerLot: 10 };
  t('forex prints 0.32 lots', report(fx, compute(fx)).includes('0.32 lot'));
  t('missing stop error', throwsWith({ ...S, stop: undefined }, 'stop-loss'));
  t('forex missing stop error', throwsWith({ type: 'forex', capital: 1000, riskPct: 1, pipValuePerLot: 10 }, 'stopPips'));
  // tick 0.10 for 25-50 baht · 0.02 for 5-10 baht (SET from 16 Nov 2569)
  t('48.30 is on tick 0.10: passes', compute({ ...S, entry: 48.3 }).size > 0);
  t('48.35 is off tick: stops', throwsWith({ ...S, entry: 48.35 }, 'entry'));
  t('stop off tick', throwsWith({ ...S, stop: 47.45 }, 'stop'));
  t('48.50 gives no warning', compute(S).warnings.length === 0);
  t('ETF tick 0.01', compute({ ...S, type: 'etf', entry: 10.07, stop: 9.97 }).size > 0);
  t('tickFor 9.90 · 400', tickFor(9.9, TICKS.bands) === 0.02 && tickFor(400, TICKS.bands) === 2);
  t('capital NaN', throwsWith({ ...S, capital: NaN }, 'capital'));
  t('riskPct is text', throwsWith({ ...S, riskPct: '1' }, 'riskPct'));
  t('stop = entry', throwsWith({ ...S, stop: 48.5 }, 'stop'));
  t('bad type', throwsWith({ ...S, type: 'bond' }, 'type'));
  t('riskPct > 2 without approver error', throwsWith({ ...S, riskPct: 3 }, 'riskPctApprovedBy'));
  t('riskPct > 2 with approver warns', compute({ ...S, riskPct: 3, riskPctApprovedBy: 'CONTEXT.md 2026-10-28' }).warnings.length === 1);
  t('forex riskPct 50 error', throwsWith({ ...fx, riskPct: 50 }, 'riskPctApprovedBy'));
  // forex-cfd-crypto.md worked example: 0.32 lots x 100,000 x 1.085 / 100 = 347.2
  t('forex margin 347', near(compute({ ...fx, price: 1.085, leverage: 100 }).margin, 347.2));
  t('forex leverage without price error', throwsWith({ ...fx, leverage: 100 }, 'price'));
  // gap x2 on the SKILL example: real risk 238 -> 476
  t('gapMultiplier 2', near(compute({ ...S, gapMultiplier: 2 }).gapRisk, 476));
  t('gapMultiplier < 1 error', throwsWith({ ...S, gapMultiplier: 0.5 }, 'gapMultiplier'));
  // open risk 5.9% + 0.238% = 6.138% > 6 -> warn; 3% + 0.238% -> no warning
  t('total risk above 6% warns', compute({ ...S, openRiskPct: 5.9 }).warnings.some((w) => w.includes('ความเสี่ยงรวม')));
  t('total risk within limit: no warning', compute({ ...S, openRiskPct: 3 }).warnings.length === 0 && near(compute({ ...S, openRiskPct: 3 }).totalOpenRiskPct, 3.238));
  console.log(`self-test ${ok}/${ok + bad} passed`);
  process.exit(bad ? 1 : 0);
}

const args = process.argv.slice(2);
if (args.includes('--self-test')) selfTest();
else {
  const file = args.find((a) => !a.startsWith('--'));
  if (!file) { console.error('usage: node size.mjs <file.json> [--json] | --self-test'); process.exit(2); }
  try {
    const input = JSON.parse(readFileSync(file, 'utf8'));
    const r = compute(input);
    console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(input, r));
  } catch (e) {
    console.error(`error: ${e instanceof SyntaxError ? `file ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `file not found: ${file}` : e.message}`);
    process.exit(1);
  }
}
