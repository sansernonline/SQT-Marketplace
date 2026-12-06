#!/usr/bin/env node
// Free RAM, disk and CPU before heavy work: keep working slowly when they are low, wait only under the floor, never ask the owner to close programs
// (owner 2026-12-06: "เวลาสั่งให้ทำงานแล้ว ram, disk, cpu เหลือน้อย ไม่ใช่ถามให้ปิดโปรแกรม ให้ลอง retry ดูก่อน",
//  then the same day: "อยากให้ agent ทำงานแม้แรมเหลือน้อยได้ไหม ให้ค่อยๆ ทำไป นานก็ไม่เป็นไร ให้มีการบันทึกผลไว้เป็นช่วงๆ")
// usage:
//   node resources.mjs                     one line · exit 0 = enough · 1 = slow (under the limits: keep working, one heavy job at a time) · 3 = wait (under a floor)
//   node resources.mjs wait [--max-min 30] check every 30 s, backing off to 2 min, until above the floors · exit 0 when work can go on · 1 at the time limit
//   limits: --ram-gb 4 (free RAM) · --disk-gb 10 (free disk, on --path or the current folder) · --cpu 90 (CPU busy at most, %)
//   floors: --ram-floor-gb 1 · --disk-floor-gb 2 · under a floor the next process may fail or a write may break, so wait first · CPU only slows, never forces a wait
//   the floors are the agent's own choice (2026-12-06): about one more process of headroom on RAM, and room to finish writes on disk · change them with the flags
import { cpus, freemem, totalmem } from "node:os";
import { statfsSync } from "node:fs";

export const DEFAULTS = { ramGb: 4, diskGb: 10, cpu: 90, ramFloorGb: 1, diskFloorGb: 2, maxMin: 30 };
export const EXIT = { enough: 0, slow: 1, wait: 3 };
const GB = 1024 ** 3;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// CPU busy % over sampleMs, from the idle share of every core's time counters
async function cpuBusy(sampleMs) {
  const total = () => cpus().reduce((a, c) => { const t = c.times; a.idle += t.idle; a.all += t.user + t.nice + t.sys + t.idle + t.irq; return a; }, { idle: 0, all: 0 });
  const a = total(); await sleep(sampleMs); const b = total();
  const all = b.all - a.all;
  return all > 0 ? Math.round((1 - (b.idle - a.idle) / all) * 100) : 0;
}

// os.freemem() is available memory on Windows and Linux; on macOS it leaves out reclaimable cache, so RAM reads low there (not tested on macOS)
export async function readResources({ path = process.cwd(), sampleMs = 1000 } = {}) {
  let diskFreeGb = null;
  try { const s = statfsSync(path); diskFreeGb = (s.bavail * s.bsize) / GB; } catch { /* unknown disk: judged as enough, shown as ? */ }
  return { ramFreeGb: freemem() / GB, ramTotalGb: totalmem() / GB, diskFreeGb, cpuBusy: await cpuBusy(sampleMs) };
}

// level: enough · slow (under a limit, keep working one heavy job at a time) · wait (under a floor) · low lists floors first
export function judge(r, limits = DEFAULTS) {
  const floor = [], low = [];
  if (r.ramFreeGb < limits.ramFloorGb) floor.push(`RAM (under the ${limits.ramFloorGb} GB floor)`);
  else if (r.ramFreeGb < limits.ramGb) low.push(`RAM (under ${limits.ramGb} GB free)`);
  if (r.diskFreeGb != null && r.diskFreeGb < limits.diskFloorGb) floor.push(`disk (under the ${limits.diskFloorGb} GB floor)`);
  else if (r.diskFreeGb != null && r.diskFreeGb < limits.diskGb) low.push(`disk (under ${limits.diskGb} GB free)`);
  if (r.cpuBusy > limits.cpu) low.push(`CPU (over ${limits.cpu}% busy)`);
  const level = floor.length ? "wait" : low.length ? "slow" : "enough";
  return { level, canWork: level !== "wait", low: [...floor, ...low] };
}

const f1 = (n) => (n == null ? "?" : n.toFixed(1));
export const describe = (r) => `RAM ${f1(r.ramFreeGb)}/${f1(r.ramTotalGb)} GB free · disk ${f1(r.diskFreeGb)} GB free · CPU ${r.cpuBusy}% busy`;

const SLOW_HOW = "keep working in slow mode: one heavy job at a time (workers one after another, eval -j 1, smaller batches) and save progress after each piece";
export function checkLine(j, r) {
  const head = j.level === "enough" ? "enough" : `${j.level}: ${j.low.join(", ")}`;
  const how = j.level === "slow" ? ` · ${SLOW_HOW}` : j.level === "wait" ? " · run `resources.mjs wait` in the background, then resume from your saved progress" : "";
  return `${head} · ${describe(r)}${how}`;
}

// polls until above the floors or maxMs passes · read, wait and now are injectable for tests
export async function waitUntilWorkable({ limits = DEFAULTS, maxMs = DEFAULTS.maxMin * 60000, read = readResources, wait = sleep, now = Date.now } = {}) {
  const start = now();
  for (let delay = 30000; ; delay = Math.min(delay * 2, 120000)) {
    const r = await read(), j = judge(r, limits);
    if (j.canWork || now() - start + delay > maxMs) return { ...j, reading: r, waitedMin: Math.round((now() - start) / 60000) };
    await wait(delay);
  }
}

export function parseArgs(argv) {
  const opts = { mode: argv[0] === "wait" ? "wait" : "check", ...DEFAULTS, path: process.cwd() };
  const num = (v, name) => { const n = Number(v); if (!(n >= 0)) throw new Error(`${name} needs a number ≥ 0, got "${v}"`); return n; };
  const numeric = { "--ram-gb": "ramGb", "--disk-gb": "diskGb", "--cpu": "cpu", "--ram-floor-gb": "ramFloorGb", "--disk-floor-gb": "diskFloorGb", "--max-min": "maxMin" };
  for (let i = opts.mode === "wait" ? 1 : 0; i < argv.length; i += 2) {
    const [k, v] = [argv[i], argv[i + 1]];
    if ((k in numeric || k === "--path") && (v == null || v === "")) throw new Error(`${k} needs a value`);
    if (k in numeric) opts[numeric[k]] = num(v, k);
    else if (k === "--path") opts.path = v;
    else throw new Error(`unknown option "${k}" · use: [wait] [--ram-gb N] [--disk-gb N] [--cpu N] [--ram-floor-gb N] [--disk-floor-gb N] [--max-min N] [--path DIR]`);
  }
  return opts;
}

async function main() {
  let o;
  try { o = parseArgs(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(2); }
  const limits = { ramGb: o.ramGb, diskGb: o.diskGb, cpu: o.cpu, ramFloorGb: o.ramFloorGb, diskFloorGb: o.diskFloorGb };
  const read = () => readResources({ path: o.path });
  if (o.mode === "check") {
    const r = await read(), j = judge(r, limits);
    console.log(checkLine(j, r));
    process.exit(EXIT[j.level]);
  }
  const res = await waitUntilWorkable({ limits, maxMs: o.maxMin * 60000, read });
  console.log(res.canWork
    ? `${res.level} after ${res.waitedMin} min · ${describe(res.reading)} · resume from your saved progress${res.level === "slow" ? `, ${SLOW_HOW}` : ""}`
    : `still under the floor after ${res.waitedMin} min: ${res.low.join(", ")} · ${describe(res.reading)} · stop your own containers, dev servers and models, then wait again`);
  process.exit(res.canWork ? 0 : 1);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/resources.mjs")) main();
