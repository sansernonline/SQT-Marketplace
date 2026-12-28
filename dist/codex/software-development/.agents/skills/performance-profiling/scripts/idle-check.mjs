#!/usr/bin/env node
// Measures an app that is running: CPU and RAM of a process and all its children over a period, so "light while idle" is a number, not a feeling
//   node idle-check.mjs --pid 1234 [--seconds 60] [--every 2] [--max-cpu-pct 1] [--max-mem-mib 200] [--json]
//   node idle-check.mjs --name MyApp.exe ...      every process with this name, and their children
//   node idle-check.mjs --self-test
// CPU is % of ONE core, averaged over the whole period (a program that keeps 2 cores busy shows 200)
// RAM is private memory on Windows and resident memory elsewhere, where memory shared between processes is counted once per process
// A child that starts and ends between two samples is counted on Linux, but Windows keeps no trace of it: lower --every, or watch the parent in Windows Performance Recorder
// exit 0 = measured and within the budget · 1 = over the budget · 2 = could not measure, or children come and go so the CPU number is too low
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const MIB = 1024 ** 2;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const run = (file, args) => execFileSync(file, args, { encoding: "utf8", maxBuffer: 64 * MIB, windowsHide: true });

function windowsProcesses() {
  const script = "[Console]::OutputEncoding=[Text.Encoding]::UTF8; Get-CimInstance Win32_Process | Where-Object CreationDate | ForEach-Object { [pscustomobject]@{ pid=$_.ProcessId; parent=$_.ParentProcessId; name=$_.Name; cpuSec=($_.KernelModeTime+$_.UserModeTime)/1e7; memBytes=[long]$_.PrivatePageCount; startedMs=([DateTimeOffset]$_.CreationDate).ToUnixTimeMilliseconds() } } | ConvertTo-Json -Compress";
  return JSON.parse(run("powershell", ["-NoProfile", "-NonInteractive", "-Command", script]));
}

// /proc keeps CPU time in ticks, and Linux reports 100 ticks per second to programs
export function parseStat(text, pageBytes = 4096) {
  const end = text.lastIndexOf(")"), field = text.slice(end + 2).split(" ");
  return { pid: Number.parseInt(text, 10), parent: Number(field[1]), name: text.slice(text.indexOf("(") + 1, end), cpuSec: (Number(field[11]) + Number(field[12]) + Number(field[13]) + Number(field[14])) / 100, startedMs: Number(field[19]) * 10, memBytes: Number(field[21]) * pageBytes };
}
function linuxProcesses() {
  const pageBytes = Number(run("getconf", ["PAGESIZE"]));
  return readdirSync("/proc").filter((name) => /^\d+$/.test(name)).flatMap((pid) => {
    try { return [parseStat(readFileSync(`/proc/${pid}/stat`, "utf8"), pageBytes)]; } catch { return []; } // ended while we were reading
  });
}

const processes = () => {
  if (process.platform === "win32") return windowsProcesses();
  if (process.platform === "linux") return linuxProcesses();
  throw new Error("only Windows and Linux are supported: on macOS use Activity Monitor or Instruments");
};

// CPU time here includes that of children that have ended, which moves to the parent · so totals are compared, not single processes
// The chosen processes and everything below them · a child started before its "parent" got a reused number, so it is not a child
export function family(all, isRoot) {
  const found = new Map(all.filter(isRoot).map((p) => [p.pid, p]));
  for (let grew = true; grew;) {
    grew = false;
    for (const p of all) {
      const parent = found.get(p.parent);
      if (parent && !found.has(p.pid) && p.startedMs >= parent.startedMs) { found.set(p.pid, p); grew = true; }
    }
  }
  return [...found.values()];
}

const identity = (p) => `${p.pid}/${p.startedMs}`;

const total = (list) => list.reduce((sum, p) => sum + p.cpuSec, 0);

// CPU seconds used between two samples · a process that appeared in between counts from zero
// Linux moves the time of an ended child to its parent, so only the family's total is right there; if nobody took it over, the total may fall
export function cpuUsed(before, after, childrenIncluded = process.platform === "linux") {
  if (childrenIncluded) return Math.max(0, total(after) - total(before));
  const earlier = new Map(before.map((p) => [identity(p), p.cpuSec]));
  return after.reduce((sum, p) => sum + p.cpuSec - (earlier.get(identity(p)) ?? 0), 0);
}

export function overBudget({ cpuPct, peakMemMiB }, { maxCpuPct, maxMemMib }) {
  return [
    maxCpuPct !== undefined && cpuPct > maxCpuPct && `CPU ${cpuPct.toFixed(2)}% > budget ${maxCpuPct}%`,
    maxMemMib !== undefined && peakMemMiB > maxMemMib && `RAM ${peakMemMiB.toFixed(0)} MiB > budget ${maxMemMib} MiB`,
  ].filter(Boolean);
}

async function measure(isRoot, { seconds, every }) {
  const sample = () => {
    const all = processes(), own = new Set(family(all, (p) => p.pid === process.pid).map((p) => p.pid)); // this script and what it starts
    return { atMs: Date.now(), list: family(all.filter((p) => !own.has(p.pid)), isRoot) };
  };
  const first = sample();
  if (!first.list.length) throw new Error("no such process is running");
  let last = first, cpuSec = 0, cameOrWent = 0;
  const memory = [first], end = first.atMs + seconds * 1000;
  while (last.atMs < end) {
    await sleep(Math.max(0, Math.min(every * 1000, end - Date.now())));
    const now = sample();
    if (!now.list.length) throw new Error("the process ended while it was being measured");
    cpuSec += cpuUsed(last.list, now.list);
    const [was, is] = [last, now].map((s) => new Set(s.list.map(identity)));
    cameOrWent += [...was].filter((id) => !is.has(id)).length + [...is].filter((id) => !was.has(id)).length;
    memory.push(now);
    last = now;
  }
  const mib = memory.map((s) => s.list.reduce((sum, p) => sum + p.memBytes, 0) / MIB);
  const elapsedSec = (last.atMs - first.atMs) / 1000;
  return { cpuTooLow: process.platform === "win32" && cameOrWent > 0, seconds: Math.round(elapsedSec), cpuPct: (cpuSec / elapsedSec) * 100, firstMemMiB: mib[0], lastMemMiB: mib.at(-1), peakMemMiB: Math.max(...mib), processes: last.list.map((p) => `${p.name} (${p.pid}) ${(p.memBytes / MIB).toFixed(0)} MiB`) };
}

export function parseArgs(argv) {
  const options = { seconds: 60, every: 2 };
  const numbers = { "--pid": "pid", "--seconds": "seconds", "--every": "every", "--max-cpu-pct": "maxCpuPct", "--max-mem-mib": "maxMemMib" };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--json") { options.json = true; continue; }
    const value = argv[i + 1];
    if (argv[i] === "--name" && value) options.name = value.toLowerCase();
    else if (argv[i] in numbers && value?.trim() && Number(value) >= 0) options[numbers[argv[i]]] = Number(value);
    else throw new Error(`cannot read "${argv[i]}" · use: --pid N or --name X, [--seconds N] [--every N] [--max-cpu-pct N] [--max-mem-mib N] [--json]`);
    i++;
  }
  if ((options.pid === undefined) === (options.name === undefined)) throw new Error("give --pid or --name, one of them");
  if (!(options.seconds > 0 && options.every > 0)) throw new Error("--seconds and --every must be over 0");
  return options;
}

async function main(argv) {
  const options = parseArgs(argv);
  const result = await measure((p) => (options.pid !== undefined ? p.pid === options.pid : p.name.toLowerCase() === options.name), options);
  const failures = overBudget(result, options);
  if (options.json) console.log(JSON.stringify({ ...result, failures }));
  else {
    console.log(`${result.seconds} s · CPU ${result.cpuPct.toFixed(2)}% of one core · RAM ${result.firstMemMiB.toFixed(0)} → ${result.lastMemMiB.toFixed(0)} MiB, peak ${result.peakMemMiB.toFixed(0)} · ${result.processes.length} process(es)`);
    for (const line of result.processes.slice(0, 15)) console.log(`  ${line}`);
    if (failures.length) console.log(`OVER BUDGET: ${failures.join(" · ")}`);
    else if (result.cpuTooLow) console.log("NOT PROVEN: child processes came or went while measuring, so the real CPU use is higher than shown · find what starts them");
    else console.log(options.maxCpuPct === undefined && options.maxMemMib === undefined ? "no budget given" : `within the budget given${process.platform === "win32" ? ` · a child shorter than ${options.every} s may have been missed` : ""}`);
  }
  process.exitCode = failures.length ? 1 : result.cpuTooLow ? 2 : 0;
}

function selfTest() {
  const p = (pid, parent, startedMs, cpuSec = 0) => ({ pid, parent, startedMs, cpuSec, name: `p${pid}`, memBytes: 0 });
  const tree = [p(1, 0, 10), p(2, 1, 20), p(3, 2, 30), p(4, 1, 5), p(5, 9, 40)];
  assert.deepEqual(family(tree, (x) => x.pid === 1).map((x) => x.pid), [1, 2, 3]); // 4 is older than its "parent"
  assert.equal(cpuUsed([p(1, 0, 10, 5), p(2, 1, 20, 9)], [p(1, 0, 10, 6), p(2, 1, 99, 2)], false), 3); // number 2 was reused by a new process
  assert.equal(cpuUsed([p(1, 0, 10, 5), p(2, 1, 20, 3)], [p(1, 0, 10, 9)], true), 1); // child 2 ended at 4: its time moved to 1
  assert.deepEqual(overBudget({ cpuPct: 2, peakMemMiB: 100 }, { maxCpuPct: 1, maxMemMib: 200 }), ["CPU 2.00% > budget 1%"]);
  assert.deepEqual(overBudget({ cpuPct: 2, peakMemMiB: 100 }, {}), []);
  const stat = parseStat("42 (my (odd) app) S 7 1 1 0 -1 0 0 0 0 0 100 50 30 20 20 0 1 0 900 1000 25 0");
  assert.deepEqual([stat.pid, stat.parent, stat.name, stat.cpuSec, stat.startedMs, stat.memBytes], [42, 7, "my (odd) app", 2, 9000, 102400]);
  for (const bad of [[], ["--pid"], ["--pid", "x"], ["--pid", "1", "--name", "a"], ["--pid", "1", "--seconds", "0"], ["--oops", "1"]]) assert.throws(() => parseArgs(bad), undefined, bad.join(" "));
  console.log("self-test passed");
}

if (process.argv[1] && process.argv[1].endsWith("idle-check.mjs") && fileURLToPath(import.meta.url).endsWith("idle-check.mjs")) {
  if (process.argv[2] === "--self-test") selfTest();
  else main(process.argv.slice(2)).catch((e) => { console.error(`ERROR ${e.message}`); process.exitCode = 2; });
}
