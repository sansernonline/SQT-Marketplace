#!/usr/bin/env node
// price-calc.mjs - selling price from cost, platform fees and the wanted profit (Node stdlib only)
// Usage: node price-calc.mjs <file.json> [--json]   |   node price-calc.mjs --self-test
// File: { "rates_checked": "2026-10-06", "items": [ { "name": "bag", "cost": 120, "shipping": 15, "fixed": 1.07, "margin_pct": 20,
//   "vat_registered": false, "fees_pct": { "commission": 10.7, "transaction": 3.21 }, "campaign": { "extra_pct": 3, "voucher": 20 } } ] }
// fees_pct = every fee charged as a % of the price, VAT included (rates are read from the file only, never hard-coded) · campaign is optional
// Formula: P = (C + S + F) / (1 - r - v - m) · v = 7/107 if VAT-registered · round the price up to end in 9 or 0, then recompute the profit at the rounded price
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const VAT_SHARE = 7 / 107;
// Platform fees change often (CHANGELOG 1.1.0) · 30 days is a starting value, not measured
const RATES_MAX_AGE_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const round2 = (n) => Math.round(n * 100) / 100;
const sumPct = (fees) => Object.values(fees).reduce((s, v) => s + v, 0);

export function validate(input, today = new Date()) {
  const num = (v, label) => {
    if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) throw new Error(`Field ${label} must be a number, 0 or more (got ${JSON.stringify(v)})`);
  };
  if (!input || typeof input !== 'object') throw new Error('The file must be a JSON object');
  if (typeof input.rates_checked !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(input.rates_checked)) throw new Error(`Field rates_checked must be the date (YYYY-MM-DD) the rates were checked in Seller Centre (got ${JSON.stringify(input.rates_checked)})`);
  if (!Array.isArray(input.items) || input.items.length === 0) throw new Error('Field items must list at least 1 product');
  const warnings = [];
  const age = Math.floor((today - new Date(`${input.rates_checked}T00:00:00Z`)) / DAY_MS);
  if (age > RATES_MAX_AGE_DAYS) warnings.push(`อัตราตรวจล่าสุด ${input.rates_checked} (${age} วันก่อน) เก่ากว่า ${RATES_MAX_AGE_DAYS} วัน · เปิด Seller Centre ดูอัตราปัจจุบัน แล้วแก้ fees_pct และ rates_checked`);
  input.items.forEach((it, i) => {
    const n = it?.name ?? `product ${i + 1}`;
    const at = (f) => `items[${i}].${f} (${n})`;
    num(it?.cost, at('cost'));
    num(it?.shipping, at('shipping'));
    num(it?.fixed, at('fixed'));
    num(it?.margin_pct, at('margin_pct'));
    if (it.cost + it.shipping + it.fixed <= 0) throw new Error(`${n}: cost + shipping + fixed is 0, which gives a price of 0 · enter the real cost of the product`);
    if (it.margin_pct > 0 && it.margin_pct < 1) warnings.push(`${n}: margin_pct = ${it.margin_pct} น้อยกว่า 1 · ใส่เป็น % (20 ไม่ใช่ 0.2)`);
    if (typeof it.vat_registered !== 'boolean') throw new Error(`Field ${at('vat_registered')} must be true or false`);
    if (!it.fees_pct || typeof it.fees_pct !== 'object') throw new Error(`Field ${at('fees_pct')} must be an object, for example { "commission": 10.7 }`);
    for (const [k, v] of Object.entries(it.fees_pct)) {
      num(v, at(`fees_pct.${k}`));
      if (v > 0 && v < 1) warnings.push(`${n}: fees_pct.${k} = ${v} น้อยกว่า 1 · ใส่เป็น % (10.7 ไม่ใช่ 0.107)`);
    }
    if (it.campaign) {
      num(it.campaign.extra_pct ?? 0, at('campaign.extra_pct'));
      num(it.campaign.voucher ?? 0, at('campaign.voucher'));
    }
    const load = sumPct(it.fees_pct) / 100 + (it.vat_registered ? VAT_SHARE : 0) + it.margin_pct / 100;
    if (load >= 1) throw new Error(`${n}: fees + VAT + wanted profit add up to ${round2(load * 100)}%, which is 100% or more, so no price can be found · lower the wanted profit or check the rates`);
  });
  return warnings;
}

// Round up until the price ends in 9 or 0
export function roundPrice(p) {
  let n = Math.ceil(p);
  while (n % 10 !== 0 && n % 10 !== 9) n++;
  return n;
}

// Each line is rounded to 2 decimals like an invoice, then profit = price - the rounded lines (matches the example in SKILL.md)
function breakdown(it, price, extraPct = 0) {
  const fees = Object.entries(it.fees_pct).map(([k, v]) => [k, round2((price * v) / 100)]);
  if (extraPct > 0) fees.push(['campaign', round2((price * extraPct) / 100)]);
  const vat = it.vat_registered ? round2(price * VAT_SHARE) : 0;
  const profit = round2(price - it.cost - it.shipping - it.fixed - fees.reduce((s, [, f]) => s + f, 0) - vat);
  return { price, fees: Object.fromEntries(fees), vat, profit, margin_pct: round2((profit / price) * 100) };
}

export function calcItem(it) {
  const r = sumPct(it.fees_pct) / 100;
  const v = it.vat_registered ? VAT_SHARE : 0;
  const formulaPrice = (it.cost + it.shipping + it.fixed) / (1 - r - v - it.margin_pct / 100);
  const price = roundPrice(formulaPrice);
  const out = { name: it.name, formula_price: round2(formulaPrice), ...breakdown(it, price) };
  if (it.campaign) {
    // simple: the voucher lowers the price the customer pays, and fees are charged on the price after the voucher · check in Seller Centre that the platform does it this way
    const c = breakdown(it, price - (it.campaign.voucher ?? 0), it.campaign.extra_pct ?? 0);
    out.campaign = { profit: c.profit, loss: c.profit < 0 };
  }
  return out;
}

export function calc(input, today = new Date()) {
  const warnings = validate(input, today);
  const items = input.items.map(calcItem);
  input.items.forEach((it, i) => {
    if ((it.campaign?.voucher ?? 0) >= items[i].price) warnings.push(`${items[i].name}: voucher ${it.campaign.voucher} ตั้งแต่ราคาขาย ${items[i].price} ขึ้นไป · เช็คว่าใส่ voucher ถูกช่องและถูกหน่วย`);
  });
  return { rates_checked: input.rates_checked, items, warnings };
}

const baht = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function report(r) {
  const rows = r.items.map((x) => {
    const fees = Object.entries(x.fees).map(([k, f]) => `${k} ${baht(f)}`).join(' + ');
    const camp = x.campaign ? (x.campaign.loss ? `ขาดทุน ${baht(-x.campaign.profit)} · ไม่ควรร่วม` : `กำไร ${baht(x.campaign.profit)}`) : '-';
    return `| ${x.name} | ${baht(x.formula_price)} | **${x.price}** | ${fees}${x.vat ? ` + VAT ${baht(x.vat)}` : ''} | ${baht(x.profit)} (${x.margin_pct}%) | ${camp} |`;
  });
  return [
    `อัตราค่าธรรมเนียมตรวจล่าสุด ${r.rates_checked} (ตามที่ผู้ใช้ให้มา · ยืนยันซ้ำใน Seller Centre)`,
    ...r.warnings.map((w) => `คำเตือน: ${w}`),
    '',
    '| สินค้า | ราคาตามสูตร | ราคาที่ปัด | ค่าธรรมเนียมที่ราคาปัด | กำไรที่ราคาปัด | ช่วงแคมเปญ |',
    '|---|---|---|---|---|---|',
    ...rows,
    '',
    'ข้อมูลประกอบการตัดสินใจ ไม่ใช่คำแนะนำด้านบัญชีหรือภาษี · ผู้ใช้ตัดสิน',
  ].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const near = (a, b) => Math.abs(a - b) < 0.005;
  const base = { name: 'bag', cost: 120, shipping: 15, fixed: 1.07, margin_pct: 20, vat_registered: false, fees_pct: { commission: 10.7, transaction: 3.21 } };
  // SKILL.md: Shopee, not VAT-registered: formula 205.89 -> 209, profit 43.86
  let x = calcItem(base);
  t('Shopee formula 205.89', near(x.formula_price, 205.89));
  t('Shopee rounds to 209', x.price === 209);
  t('Shopee fees', x.fees.commission === 22.36 && x.fees.transaction === 6.71);
  t('Shopee profit 43.86', near(x.profit, 43.86));
  // SKILL.md: VAT-registered: formula 228.50 -> 229, commission 24.50, transaction 7.35, VAT 14.98, profit 46.10 (20.1%)
  x = calcItem({ ...base, vat_registered: true });
  t('VAT formula 228.50', near(x.formula_price, 228.5) && x.price === 229);
  t('VAT fees', x.fees.commission === 24.5 && x.fees.transaction === 7.35 && x.vat === 14.98);
  t('VAT profit 46.10 (20.1%)', near(x.profit, 46.1) && near(x.margin_pct, 20.13));
  // Lazada: fixed 0 -> formula 204.27 -> 209, profit 44.93
  x = calcItem({ ...base, fixed: 0 });
  t('Lazada 204.27 -> 209, profit 44.93', near(x.formula_price, 204.27) && x.price === 209 && near(x.profit, 44.93));
  // price rounding
  t('rounds to end in 0', roundPrice(209.27) === 210);
  t('rounds to end in 9', roundPrice(205.89) === 209);
  t('a price already ending in 9 or 0 stays', roundPrice(229) === 229 && roundPrice(230) === 230);
  // Campaign: voucher 100 at price 209, total cost 136.07 -> loss
  x = calcItem({ ...base, campaign: { extra_pct: 3, voucher: 100 } });
  t('campaign makes a loss', x.campaign.loss === true);
  t('no campaign, no field', calcItem(base).campaign === undefined);
  // input checks
  const FRESH = new Date('2026-10-10T00:00:00Z'); // 4 days after rates_checked in the example, so no date warning
  const throwsWith = (inp, word) => { try { calc(inp, FRESH); return false; } catch (e) { return e.message.includes(word); } };
  const file = (item, extra = {}) => ({ rates_checked: '2026-10-06', items: [{ ...base, ...item }], ...extra });
  t('no rates_checked', throwsWith(file({}, { rates_checked: undefined }), 'rates_checked'));
  t('negative cost', throwsWith(file({ cost: -1 }), 'cost'));
  t('shipping is text', throwsWith(file({ shipping: '15' }), 'shipping'));
  t('vat_registered is not a boolean', throwsWith(file({ vat_registered: 'no' }), 'vat_registered'));
  t('no fees_pct', throwsWith(file({ fees_pct: undefined }), 'fees_pct'));
  t('empty items', throwsWith({ rates_checked: '2026-10-06', items: [] }, 'items'));
  t('no price can be found (total >= 100%)', throwsWith(file({ margin_pct: 90 }), '100%'));
  t('fees_pct < 1 warns', calc(file({ fees_pct: { commission: 0.107 } }), FRESH).warnings.length === 1);
  t('report prints the rates date', report(calc(file({}), FRESH)).includes('2026-10-06'));
  // edge/pc1: rates from 2019 · cost 0 gave NaN% · margin 0.2 · voucher over the price
  t('rates from 2019 warn', calc(file({}, { rates_checked: '2019-01-01' }), FRESH).warnings.some((w) => w.includes('2019-01-01')));
  t('rates exactly 30 days old do not warn', calc(file({}), new Date('2026-11-05T00:00:00Z')).warnings.length === 0);
  t('rates 31 days old warn', calc(file({}), new Date('2026-11-06T00:00:00Z')).warnings.length === 1);
  t('total cost 0 is rejected', throwsWith(file({ cost: 0, shipping: 0, fixed: 0 }), 'price of 0'));
  t('margin_pct 0.2 warns', calc(file({ margin_pct: 0.2 }), FRESH).warnings.some((w) => w.includes('margin_pct')));
  t('voucher over the price warns', calc(file({ campaign: { voucher: 500 } }), FRESH).warnings.some((w) => w.includes('voucher')));
  t('normal voucher does not warn', calc(file({ campaign: { voucher: 20 } }), FRESH).warnings.length === 0);
  console.log(`self-test ${ok}/${ok + bad} passed`);
  process.exit(bad ? 1 : 0);
}

// Run the CLI only when this file is called directly · other scripts can import it without exiting
const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) selfTest();
  else {
    const file = args.find((a) => !a.startsWith('--'));
    if (!file) { console.error('Usage: node price-calc.mjs <file.json> [--json] | --self-test'); process.exit(2); }
    try {
      const r = calc(JSON.parse(readFileSync(file, 'utf8')));
      console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(r));
    } catch (e) {
      console.error(`Error: ${e instanceof SyntaxError ? `File ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `File not found: ${file}` : e.message}`);
      process.exit(1);
    }
  }
}
