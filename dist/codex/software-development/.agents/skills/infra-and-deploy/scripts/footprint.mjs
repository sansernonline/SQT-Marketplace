#!/usr/bin/env node
// Samples a running container with `docker stats`, so the deploy size comes from measured memory and CPU, not a guess.
// Usage: node footprint.mjs <container> [--seconds 30] [--every 2] [--max-mem-mib N] [--max-cpu-pct N] [--json]
//        node footprint.mjs --self-test
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";

const run = promisify(execFile);
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const MIB_PER_UNIT = { b: 1 / 1048576, kib: 1 / 1024, kb: 1e3 / 1048576, mib: 1, mb: 1e6 / 1048576, gib: 1024, gb: 1e9 / 1048576 };
const LIMIT_HEADROOM = 1.3; // starting value: room for spikes the short sample missed; tune after real traffic

export function toMiB(text) {
  const m = /^([\d.]+)\s*([a-z]+)$/i.exec(String(text).trim());
  const unit = m?.[2].toLowerCase();
  if (!m || !(unit in MIB_PER_UNIT)) throw new Error(`unknown memory value "${text}"`);
  return Number(m[1]) * MIB_PER_UNIT[unit];
}

export function parseSample(jsonLine) {
  const row = JSON.parse(jsonLine);
  const sample = { memMiB: toMiB(row.MemUsage.split("/")[0]), cpuPct: Number.parseFloat(row.CPUPerc) };
  // docker prints "--" while a container starts or stops; a NaN would make every budget check pass silently
  if (!Number.isFinite(sample.cpuPct)) throw new Error(`docker gave no CPU reading ("${row.CPUPerc}"); wait until the container is running`);
  return sample;
}

export function summarize(samples) {
  const avg = (key) => samples.reduce((sum, s) => sum + s[key], 0) / samples.length;
  const peak = (key) => Math.max(...samples.map((s) => s[key]));
  const peakMemMiB = peak("memMiB");
  return {
    samples: samples.length,
    peakMemMiB, avgMemMiB: avg("memMiB"), peakCpuPct: peak("cpuPct"), avgCpuPct: avg("cpuPct"),
    suggestedLimitMiB: Math.ceil((peakMemMiB * LIMIT_HEADROOM) / 16) * 16,
  };
}

export function budgetFailures(summary, { maxMemMib, maxCpuPct }) {
  const failures = [];
  if (maxMemMib !== undefined && summary.peakMemMiB > maxMemMib) failures.push(`memory peak ${summary.peakMemMiB.toFixed(1)} MiB > budget ${maxMemMib} MiB`);
  if (maxCpuPct !== undefined && summary.peakCpuPct > maxCpuPct) failures.push(`cpu peak ${summary.peakCpuPct.toFixed(1)}% > budget ${maxCpuPct}%`);
  return failures;
}

function readArgs(argv) {
  const opts = { seconds: 30, every: 2, json: false };
  const numberFlags = { "--seconds": "seconds", "--every": "every", "--max-mem-mib": "maxMemMib", "--max-cpu-pct": "maxCpuPct" };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") opts.json = true;
    else if (arg in numberFlags) {
      const value = Number(argv[++i]);
      if (!(value > 0)) throw new Error(`${arg} needs a number above 0`);
      opts[numberFlags[arg]] = value;
    } else if (!opts.container) opts.container = arg;
    else throw new Error(`unexpected argument "${arg}"`);
  }
  // a docker container name or id; refusing a leading "-" keeps it from being read as a docker flag
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(opts.container ?? "")) throw new Error("give the container name or id first, e.g. node footprint.mjs web");
  return opts;
}

async function measure({ container, seconds, every }) {
  const samples = [];
  const endAt = Date.now() + seconds * 1000;
  while (Date.now() < endAt || samples.length === 0) {
    const { stdout } = await run("docker", ["stats", "--no-stream", "--format", "{{json .}}", container]);
    samples.push(parseSample(stdout.trim().split("\n")[0]));
    await sleep(every * 1000);
  }
  return summarize(samples);
}

function printReport(container, summary, failures, opts) {
  console.log(`container ${container} · ${summary.samples} samples over about ${opts.seconds} s`);
  console.log(`memory  peak ${summary.peakMemMiB.toFixed(1)} MiB · average ${summary.avgMemMiB.toFixed(1)} MiB`);
  console.log(`cpu     peak ${summary.peakCpuPct.toFixed(1)}% · average ${summary.avgCpuPct.toFixed(1)}% (100% = one core)`);
  console.log(`limit   start with --memory=${summary.suggestedLimitMiB}m (${LIMIT_HEADROOM} x peak, rounded up to 16 MiB); pick the smallest plan above it`);
  if (opts.maxMemMib === undefined && opts.maxCpuPct === undefined) console.log("budget  none given: add --max-mem-mib and --max-cpu-pct to make this a pass/fail check");
  else console.log(failures.length ? `budget  FAIL: ${failures.join(" · ")}` : "budget  pass");
  console.log("next: measure idle and under the smoke load, then compare with the platform's metrics after the first week");
}

function selfTest() {
  const check = (ok, name) => { if (!ok) throw new Error(`self-test failed: ${name}`); };
  check(toMiB("512KiB") === 0.5 && toMiB("1.5GiB") === 1536 && toMiB("0B") === 0, "units");
  const a = parseSample('{"MemUsage":"80MiB / 7.6GiB","CPUPerc":"2.00%"}');
  const b = parseSample('{"MemUsage":"100MiB / 7.6GiB","CPUPerc":"40.50%"}');
  const s = summarize([a, b]);
  check(s.peakMemMiB === 100 && s.avgMemMiB === 90 && s.peakCpuPct === 40.5, "summary");
  check(s.suggestedLimitMiB === 144, "limit rounds 130 MiB up to 144");
  check(budgetFailures(s, { maxMemMib: 128, maxCpuPct: 50 }).length === 0, "within budget");
  check(budgetFailures(s, { maxMemMib: 64 }).length === 1, "over memory budget");
  let noCpu = false;
  try { parseSample('{"MemUsage":"0B / 0B","CPUPerc":"--"}'); } catch { noCpu = true; }
  check(noCpu, "a missing CPU reading is refused, not counted as 0");
  let refused = false;
  try { readArgs(["--rm"]); } catch { refused = true; }
  check(refused, "a name starting with - is refused");
  console.log("self-test OK");
}

async function main(argv) {
  if (argv[0] === "--self-test") return selfTest();
  let opts;
  try { opts = readArgs(argv); } catch (err) { console.error(err.message); return 2; }
  let summary;
  try { summary = await measure(opts); } catch (err) {
    console.error(`docker stats failed for "${opts.container}": ${err.stderr?.trim() || err.message}. Is Docker running and the container up (docker ps)?`);
    return 2;
  }
  const failures = budgetFailures(summary, opts);
  if (opts.json) console.log(JSON.stringify({ container: opts.container, ...summary, failures }));
  else printReport(opts.container, summary, failures, opts);
  return failures.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main(process.argv.slice(2));
