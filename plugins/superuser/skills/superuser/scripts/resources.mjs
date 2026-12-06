#!/usr/bin/env node
// Free RAM, disk and CPU before heavy work, and a wait that retries by itself instead of asking the owner to close programs
// (owner 2026-12-06: "เวลาสั่งให้ทำงานแล้ว ram, disk, cpu เหลือน้อย ไม่ใช่ถามให้ปิดโปรแกรม ให้ลอง retry ดูก่อน")
// usage:
//   node resources.mjs                     one line, exit 0 = enough · 1 = low
//   node resources.mjs wait [--max-min 30] check every 30 s, backing off to 2 min, until enough · exit 0 when enough · 1 at the time limit
//   limits: --ram-gb 4 (free RAM at least) · --disk-gb 10 (free disk at least, on --path or the current folder) · --cpu 90 (CPU busy at most, %)
import { cpus, freemem, totalmem } from "node:os";
import { statfsSync } from "node:fs";

export const DEFAULTS = { ramGb: 4, diskGb: 10, cpu: 90, maxMin: 30 };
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

export function judge(r, limits = DEFAULTS) {
  const low = [];
  if (r.ramFreeGb < limits.ramGb) low.push(`RAM (need ${limits.ramGb} GB free)`);
  if (r.diskFreeGb != null && r.diskFreeGb < limits.diskGb) low.push(`disk (need ${limits.diskGb} GB free)`);
  if (r.cpuBusy > limits.cpu) low.push(`CPU (need under ${limits.cpu}% busy)`);
  return { isEnough: low.length === 0, low };
}

const f1 = (n) => (n == null ? "?" : n.toFixed(1));
export const describe = (r) => `RAM ${f1(r.ramFreeGb)}/${f1(r.ramTotalGb)} GB free · disk ${f1(r.diskFreeGb)} GB free · CPU ${r.cpuBusy}% busy`;

// polls until enough or maxMs passes · read, wait and now are injectable for tests
export async function waitUntilEnough({ limits = DEFAULTS, maxMs = DEFAULTS.maxMin * 60000, read = readResources, wait = sleep, now = Date.now } = {}) {
  const start = now();
  for (let delay = 30000; ; delay = Math.min(delay * 2, 120000)) {
    const r = await read(), j = judge(r, limits);
    if (j.isEnough || now() - start + delay > maxMs) return { ...j, reading: r, waitedMin: Math.round((now() - start) / 60000) };
    await wait(delay);
  }
}

export function parseArgs(argv) {
  const opts = { mode: argv[0] === "wait" ? "wait" : "check", ...DEFAULTS, path: process.cwd() };
  const num = (v, name) => { const n = Number(v); if (!(n >= 0)) throw new Error(`${name} needs a number ≥ 0, got "${v}"`); return n; };
  const known = ["--ram-gb", "--disk-gb", "--cpu", "--max-min", "--path"];
  for (let i = opts.mode === "wait" ? 1 : 0; i < argv.length; i += 2) {
    const [k, v] = [argv[i], argv[i + 1]];
    if (known.includes(k) && (v == null || v === "")) throw new Error(`${k} needs a value`);
    if (k === "--ram-gb") opts.ramGb = num(v, k);
    else if (k === "--disk-gb") opts.diskGb = num(v, k);
    else if (k === "--cpu") opts.cpu = num(v, k);
    else if (k === "--max-min") opts.maxMin = num(v, k);
    else if (k === "--path") opts.path = v;
    else throw new Error(`unknown option "${k}" · use: [wait] [--ram-gb N] [--disk-gb N] [--cpu N] [--max-min N] [--path DIR]`);
  }
  return opts;
}

async function main() {
  let o;
  try { o = parseArgs(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(2); }
  const limits = { ramGb: o.ramGb, diskGb: o.diskGb, cpu: o.cpu };
  const read = () => readResources({ path: o.path });
  if (o.mode === "check") {
    const r = await read(), j = judge(r, limits);
    console.log(`${j.isEnough ? "enough" : `low: ${j.low.join(", ")}`} · ${describe(r)}`);
    process.exit(j.isEnough ? 0 : 1);
  }
  const res = await waitUntilEnough({ limits, maxMs: o.maxMin * 60000, read });
  console.log(res.isEnough
    ? `enough after ${res.waitedMin} min · ${describe(res.reading)} · rerun the task now`
    : `still low after ${res.waitedMin} min: ${res.low.join(", ")} · ${describe(res.reading)} · cut parallel jobs or stop your own containers, then wait again`);
  process.exit(res.isEnough ? 0 : 1);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/resources.mjs")) main();
