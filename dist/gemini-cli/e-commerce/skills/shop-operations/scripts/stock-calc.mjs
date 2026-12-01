#!/usr/bin/env node
// stock-calc.mjs - per SKU: available · buffer · days of cover · stock tier · safety stock · reorder point · order quantity (Node stdlib only)
// Usage: node stock-calc.mjs <file.json> [--json]   |   node stock-calc.mjs --self-test
// File: { "skus": [ { "sku": "BAG-TOTE-BLK-L", "on_hand": 140, "reserved": 14, "avg_daily": 4, "max_daily": 9,
//   "lead_avg": 10, "lead_max": 14, "cover_days": 45, "orders_per_day": 8, "syncs_per_day": 2 } ] }
// avg_daily and max_daily = pieces per day across all channels · orders_per_day is optional (omitted = avg_daily) · syncs_per_day is optional (default 2)
// Optional: on_order = pieces ordered but not yet arrived (taken off the order quantity) · unit_cost = cost per piece in baht (to count tied-up money) · days_since_sale = days with no sale
// Formulas follow multi-shop-stock/SKILL.md, sections Sync rules · Reorder point · Stuck stock
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Starting values, not measured: stock tier cut-offs in days of cover (SKILL.md Sync rules table)
const PLENTY_DAYS = 14;
const VERY_LOW_DAYS = 3;
// Starting value, not measured: covers orders arriving together above the average between 2 sync rounds
const BUFFER_EXTRA = 2;
const DEFAULT_SYNCS_PER_DAY = 2;
// Stuck-stock cut-offs (from the Anthropic inventory-planner · not measured with Thai shops): no sale for 28 days = slow · 90 days = dead · stock for over 120 days of sales = overstock
const SLOW_DAYS = 28;
const DEAD_DAYS = 90;
const OVERSTOCK_DAYS = 120;
const STUCK_TEXT = { slow: 'เคลื่อนไหวช้า', dead: 'สต็อกตาย', overstock: 'ล้นสต็อก' };

const TIER_TEXT = {
  plenty: 'มาก: ทุกช่องทางแสดง available − buffer',
  low: 'น้อย: ช่องทางขายดีสุดแสดงเต็ม ช่องอื่นแสดงจำนวนเล็กคงที่ (3–5)',
  very_low: 'น้อยมาก: ขายช่องทางเดียว ช่องอื่นตั้ง 0',
};

export function validate(input) {
  if (!input || typeof input !== 'object') throw new Error('The file must be a JSON object');
  if (!Array.isArray(input.skus) || input.skus.length === 0) throw new Error('Field skus must have at least 1 SKU');
  const seen = new Set();
  input.skus.forEach((s, i) => {
    if (typeof s?.sku === 'string' && seen.has(s.sku)) throw new Error(`SKU "${s.sku}" is a duplicate (skus[${i}]) · the results of 2 rows would overwrite each other · merge them into one row or give different codes`);
    if (typeof s?.sku === 'string') seen.add(s.sku);
    const at = (f) => `skus[${i}].${f} (${s?.sku ?? `number ${i + 1}`})`;
    if (!s?.sku || typeof s.sku !== 'string') throw new Error(`Field skus[${i}].sku must be a SKU code`);
    const num = (f, required = true) => {
      if (s[f] === undefined && !required) return;
      if (typeof s[f] !== 'number' || !Number.isFinite(s[f]) || s[f] < 0) throw new Error(`Field ${at(f)} must be a number, 0 or more (got ${JSON.stringify(s[f])})`);
    };
    for (const f of ['on_hand', 'reserved', 'avg_daily', 'max_daily', 'lead_avg', 'lead_max', 'cover_days']) num(f);
    for (const f of ['orders_per_day', 'syncs_per_day', 'on_order', 'unit_cost', 'days_since_sale']) num(f, false);
    if (s.syncs_per_day === 0) throw new Error(`Field ${at('syncs_per_day')} must be greater than 0 (sync at least once a day)`);
    if (s.max_daily < s.avg_daily) throw new Error(`Field ${at('max_daily')} (${s.max_daily}) is less than avg_daily (${s.avg_daily}) · enter the highest daily sales of a normal day`);
    if (s.lead_max < s.lead_avg) throw new Error(`Field ${at('lead_max')} (${s.lead_max}) is less than lead_avg (${s.lead_avg}) · enter the longest wait in days you have seen`);
  });
}

export function calcSku(s) {
  const warnings = [];
  const available = s.on_hand - s.reserved;
  const ordersPerSync = (s.orders_per_day ?? s.avg_daily) / (s.syncs_per_day ?? DEFAULT_SYNCS_PER_DAY);
  const buffer = Math.ceil(ordersPerSync) + BUFFER_EXTRA;
  const days = s.avg_daily > 0 ? available / s.avg_daily : Infinity;
  // Stock at or below the buffer: selling on several channels risks overselling even when sales are slow
  const tier = available <= buffer || days < VERY_LOW_DAYS ? 'very_low' : days <= PLENTY_DAYS ? 'low' : 'plenty';
  const safety = s.max_daily * s.lead_max - s.avg_daily * s.lead_avg;
  const reorderPoint = s.avg_daily * s.lead_avg + safety;
  // Count what is already on order before deciding whether to order more
  const position = available + (s.on_order ?? 0);
  const sinceSale = s.days_since_sale ?? 0;
  const stuck = sinceSale >= DEAD_DAYS ? 'dead' : sinceSale >= SLOW_DAYS ? 'slow' : Number.isFinite(days) && days > OVERSTOCK_DAYS && available > 0 ? 'overstock' : null;
  // Slow or dead: never reorder · overstock is always above the reorder point
  const belowReorder = !stuck && position <= reorderPoint;
  const reorderQty = belowReorder ? Math.max(0, Math.ceil(s.avg_daily * s.cover_days - (position - reorderPoint))) : 0;
  // Tied-up money: slow and dead count the whole stock · overstock counts only the part beyond 120 days
  const stuckUnits = stuck === 'overstock' ? Math.floor(available - s.avg_daily * OVERSTOCK_DAYS) : stuck ? Math.max(0, s.on_hand) : 0;
  const stuckValue = s.unit_cost === undefined ? null : Math.round(stuckUnits * s.unit_cost * 100) / 100;
  if (available < 0) warnings.push(`${s.sku}: available ติดลบ ${available} (reserved มากกว่า on_hand) · ขายเกินแล้ว นับของจริงและแจ้งลูกค้าก่อน`);
  if (s.avg_daily === 0 && !stuck) warnings.push(`${s.sku}: ไม่มียอดขาย จุดสั่งซื้อเหลือแค่ safety stock · ทบทวนว่าควรสั่งเพิ่มไหม`);
  if (stuck && stuck !== 'overstock') warnings.push(`${s.sku}: ไม่มีการขาย ${sinceSale} วัน (${STUCK_TEXT[stuck]}) · ไม่สั่งซ้ำ เลือก คงไว้ · ลดราคา · ถอดลิสต์`);
  if (stuck && s.unit_cost === undefined) warnings.push(`${s.sku}: ใส่ unit_cost เพื่อคิดเงินจม`);
  return {
    sku: s.sku, available, buffer,
    days_of_cover: stuck === 'slow' || stuck === 'dead' || !Number.isFinite(days) ? null : Math.round(days * 10) / 10,
    tier, shown_per_channel: Math.max(0, available - buffer), safety_stock: safety, reorder_point: reorderPoint,
    on_order: s.on_order ?? 0, below_reorder: belowReorder, reorder_qty: reorderQty,
    stuck, stuck_units: stuckUnits, stuck_value: stuckValue, warnings,
  };
}

export function calc(input) {
  validate(input);
  const skus = input.skus.map(calcSku);
  const stuck = skus.filter((x) => x.stuck);
  const stuck_value = stuck.reduce((sum, x) => sum + (x.stuck_value ?? 0), 0);
  return { skus, stuck_count: stuck.length, stuck_value: Math.round(stuck_value * 100) / 100, warnings: skus.flatMap((x) => x.warnings) };
}

const baht = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export function report(r) {
  const days = (x) => x.days_of_cover ?? (x.stuck ? '-' : 'ไม่มียอดขาย');
  const stuckCell = (x) => (x.stuck ? `${STUCK_TEXT[x.stuck]} ${x.stuck_units} ชิ้น${x.stuck_value === null ? '' : ` ฿${baht(x.stuck_value)}`}` : '-');
  const rows = r.skus.map((x) => `| ${x.sku} | ${x.available} | ${x.buffer} | ${days(x)} | ${TIER_TEXT[x.tier]} | ${x.shown_per_channel} | ${x.safety_stock} | ${x.reorder_point} | ${x.on_order} | ${x.below_reorder ? `**สั่ง ${x.reorder_qty}**` : '-'} | ${stuckCell(x)} |`);
  return [
    `เงินจมในสต็อกค้าง: ฿${baht(r.stuck_value)} (${r.stuck_count} SKU)`,
    ...r.warnings.map((w) => `คำเตือน: ${w}`),
    '| SKU | available | buffer | ขายได้อีก (วัน) | ระดับ | แสดงได้สูงสุดต่อช่อง | safety stock | จุดสั่งซื้อ | สั่งแล้วยังไม่ถึง | สั่งเพิ่ม | สต็อกค้าง |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows,
    '',
    `เส้นแบ่ง ${PLENTY_DAYS} และ ${VERY_LOW_DAYS} วัน · buffer +${BUFFER_EXTRA} · สต็อกค้าง ${SLOW_DAYS}/${DEAD_DAYS}/${OVERSTOCK_DAYS} วัน เป็นค่าตั้งต้น ยังไม่ได้วัด · ก่อนแคมเปญใหญ่ใส่ avg_daily ของช่วงแคมเปญปีก่อน`,
  ].join('\n');
}

function selfTest() {
  let ok = 0, bad = 0;
  const t = (name, cond) => { cond ? ok++ : (bad++, console.error('FAIL:', name)); };
  const base = { sku: 'BAG-TOTE-BLK-L', on_hand: 140, reserved: 14, avg_daily: 4, max_daily: 9, lead_avg: 10, lead_max: 14, cover_days: 45 };
  // SKILL.md: safety 86 · reorder point 126 · available 126, order 180
  let x = calcSku(base);
  try { validate({ skus: [base, { ...base }] }); t('duplicate SKU stops', false); } catch (e) { t('duplicate SKU stops and names it', e.message.includes('BAG-TOTE-BLK-L') && e.message.includes('duplicate')); }
  t('SKILL safety stock 86', x.safety_stock === 86);
  t('SKILL reorder point 126', x.reorder_point === 126);
  t('SKILL available 126, order 180', x.available === 126 && x.below_reorder && x.reorder_qty === 180);
  // SKILL.md: 8 orders per day, 2 syncs per day → buffer 4 + 2 = 6
  t('SKILL buffer 6', calcSku({ ...base, orders_per_day: 8, syncs_per_day: 2 }).buffer === 6);
  t('available above the reorder point: no order', calcSku({ ...base, on_hand: 300 }).reorder_qty === 0);
  // Tier by days of cover: 50 pieces at 4 per day = 12.5 days (low) · at 0.2 per day = 250 days (plenty)
  const fast = calcSku({ ...base, on_hand: 50, reserved: 0 });
  const slow = calcSku({ ...base, on_hand: 50, reserved: 0, avg_daily: 0.2, max_daily: 1 });
  t('fast seller, 50 pieces = low', fast.tier === 'low' && fast.days_of_cover === 12.5);
  t('slow seller, 50 pieces = plenty', slow.tier === 'plenty' && slow.days_of_cover === 250);
  t('fast seller, 10 pieces = very low', calcSku({ ...base, on_hand: 10, reserved: 0 }).tier === 'very_low');
  t('exactly 14 days = low', calcSku({ ...base, on_hand: 56, reserved: 0 }).tier === 'low');
  t('at or below the buffer = very low even when slow', calcSku({ ...base, on_hand: 3, reserved: 0, avg_daily: 0.1, max_daily: 1 }).tier === 'very_low');
  // edge values
  x = calcSku({ ...base, avg_daily: 0, max_daily: 0 });
  t('avg 0: no days of cover, reorder point 0, warns', x.days_of_cover === null && x.reorder_point === 0 && x.warnings.length === 1);
  x = calcSku({ ...base, lead_avg: 0, lead_max: 0 });
  t('lead 0: reorder point 0', x.safety_stock === 0 && x.reorder_point === 0);
  x = calcSku({ ...base, on_hand: 5, reserved: 8 });
  t('negative available warns and shows 0', x.available === -3 && x.shown_per_channel === 0 && x.warnings.some((w) => w.includes('ติดลบ')));
  const throwsWith = (inp, word) => { try { calc(inp); return false; } catch (e) { return e.message.includes(word); } };
  t('empty skus', throwsWith({ skus: [] }, 'skus'));
  t('on_hand is text', throwsWith({ skus: [{ ...base, on_hand: '1' }] }, 'on_hand'));
  t('max less than avg', throwsWith({ skus: [{ ...base, max_daily: 1 }] }, 'max_daily'));
  t('lead_max less than lead_avg', throwsWith({ skus: [{ ...base, lead_max: 5 }] }, 'lead_max'));
  t('0 syncs', throwsWith({ skus: [{ ...base, syncs_per_day: 0 }] }, 'syncs_per_day'));
  t('report states the starting values', report(calc({ skus: [base] })).includes('ยังไม่ได้วัด'));
  // stuck stock
  t('10 pieces on order: order 190 instead of 200', calcSku({ ...base, on_hand: 120 }).reorder_qty === 200 && calcSku({ ...base, on_hand: 120, on_order: 10 }).reorder_qty === 190);
  t('enough on order: no reorder', calcSku({ ...base, on_order: 200 }).below_reorder === false);
  x = calcSku({ ...base, days_since_sale: 30, unit_cost: 80 });
  t('no sale for 30 days = slow, no order, no days of cover', x.stuck === 'slow' && x.reorder_qty === 0 && x.days_of_cover === null);
  t('slow: tied-up money = on_hand × cost', x.stuck_value === 140 * 80);
  t('no sale for 90 days = dead', calcSku({ ...base, days_since_sale: 90 }).stuck === 'dead');
  x = calcSku({ ...base, on_hand: 600, reserved: 0, unit_cost: 10 });
  t('150 days = overstock, counts the part beyond 120 days', x.stuck === 'overstock' && x.stuck_units === 120 && x.stuck_value === 1200);
  const all = calc({ skus: [{ ...base, days_since_sale: 30, unit_cost: 80 }, { ...base, sku: 'B', on_hand: 600, reserved: 0, unit_cost: 10 }] });
  t('total tied-up money on the first line', all.stuck_value === 12400 && report(all).startsWith('เงินจมในสต็อกค้าง: ฿12,400 (2 SKU)'));
  t('stuck but no cost warns', calcSku({ ...base, days_since_sale: 95 }).warnings.some((w) => w.includes('unit_cost')));
  t('negative on_order stops', throwsWith({ skus: [{ ...base, on_order: -1 }] }, 'on_order'));
  console.log(`self-test ${ok}/${ok + bad} passed`);
  process.exit(bad ? 1 : 0);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) selfTest();
  else {
    const file = args.find((a) => !a.startsWith('--'));
    if (!file) { console.error('Usage: node stock-calc.mjs <file.json> [--json] | --self-test'); process.exit(2); }
    try {
      const r = calc(JSON.parse(readFileSync(file, 'utf8')));
      console.log(args.includes('--json') ? JSON.stringify(r, null, 2) : report(r));
    } catch (e) {
      console.error(`Error: ${e instanceof SyntaxError ? `File ${file} is not valid JSON (${e.message})` : e.code === 'ENOENT' ? `File not found: ${file}` : e.message}`);
      process.exit(1);
    }
  }
}
