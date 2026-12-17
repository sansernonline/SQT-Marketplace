#!/usr/bin/env node
// Samples a running container with `docker stats`, and reads the cgroup v2 memory.peak and oom_kill counter when the container has `cat`,
// so the deploy size comes from measured memory and CPU, not a guess.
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

const CGROUP = "/sys/fs/cgroup";

// memory.peak holds one number in bytes; memory.events holds lines like "oom_kill 0". Null means the text is not cgroup v2 output.
export function parseCgroup(peakText, eventsText) {
  const peakBytes = Number(String(peakText).trim());
  const oom = /^oom_kill\s+(\d+)$/m.exec(String(eventsText));
  if (!(peakBytes >= 0) || String(peakText).trim() === "" || !oom) return null;
  return { truePeakMiB: peakBytes / 1048576, oomKills: Number(oom[1]) };
}

export function summarize(samples, cgroup) {
  const avg = (key) => samples.reduce((sum, s) => sum + s[key], 0) / samples.length;
  const peak = (key) => Math.max(...samples.map((s) => s[key]));
  const peakMemMiB = peak("memMiB");
  return {
    samples: samples.length,
    peakMemMiB, avgMemMiB: avg("memMiB"), peakCpuPct: peak("cpuPct"), avgCpuPct: avg("cpuPct"),
    ...cgroup,
    // From the sampled peak, not memory.peak: memory.peak also counts file cache the kernel reclaims before an OOM, so sizing from it overbuys RAM.
    suggestedLimitMiB: Math.ceil((peakMemMiB * LIMIT_HEADROOM) / 16) * 16,
  };
}

export function budgetFailures(summary, { maxMemMib, maxCpuPct }) {
  const failures = [];
  if (maxMemMib !== undefined && summary.peakMemMiB > maxMemMib) failures.push(`memory peak ${summary.peakMemMiB.toFixed(1)} MiB > budget ${maxMemMib} MiB`);
  if (maxCpuPct !== undefined && summary.peakCpuPct > maxCpuPct) failures.push(`cpu peak ${summary.peakCpuPct.toFixed(1)}% > budget ${maxCpuPct}%`);
  if (summary.oomKills > 0) failures.push(`oom_kill ${summary.oomKills}: the container already ran out of memory once, raise the limit or cut memory use`);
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

// `docker exec` needs a running container with the file tool; distroless images have neither `cat` nor `sh`, so each step may fail
const exec = (container, args) => run("docker", ["exec", container, ...args]);

async function resetCgroupPeak(container) {
  try { await exec(container, ["sh", "-c", `echo 1 > ${CGROUP}/memory.peak`]); return true; } catch { return false; }
}

async function readCgroup(container) {
  try {
    const [peak, events] = await Promise.all([exec(container, ["cat", `${CGROUP}/memory.peak`]), exec(container, ["cat", `${CGROUP}/memory.events`])]);
    return parseCgroup(peak.stdout, events.stdout);
  } catch { return null; }
}

async function measure({ container, seconds, every }) {
  const peakWasReset = await resetCgroupPeak(container);
  const samples = [];
  const endAt = Date.now() + seconds * 1000;
  while (Date.now() < endAt || samples.length === 0) {
    const { stdout } = await run("docker", ["stats", "--no-stream", "--format", "{{json .}}", container]);
    samples.push(parseSample(stdout.trim().split("\n")[0]));
    await sleep(every * 1000);
  }
  const cgroup = await readCgroup(container);
  return { ...summarize(samples, cgroup), peakWasReset };
}

function printReport(container, summary, failures, opts) {
  console.log(`container ${container} · ${summary.samples} samples over about ${opts.seconds} s`);
  console.log(`memory  peak ${summary.peakMemMiB.toFixed(1)} MiB · average ${summary.avgMemMiB.toFixed(1)} MiB`);
  if (summary.truePeakMiB === undefined) console.log("true peak  not read: needs cgroup v2 and `cat` inside the container (distroless has none); the peak above is from samples every " + opts.every + " s and can miss a short spike");
  else {
    console.log(`true peak ${summary.truePeakMiB.toFixed(1)} MiB (cgroup memory.peak, ${summary.peakWasReset ? "since this run started" : "since the container started: the cgroup is read-only here, so it could not be reset"}) · oom_kill ${summary.oomKills}`);
    console.log("note    memory.peak counts file cache, which the kernel frees before an OOM; it is an upper bound, not the size to buy. If it sits far above the sampled peak, rerun with --every 1 to catch short spikes of the app's own memory");
  }
  console.log(`cpu     peak ${summary.peakCpuPct.toFixed(1)}% · average ${summary.avgCpuPct.toFixed(1)}% (100% = one core)`);
  console.log(`limit   start with --memory=${summary.suggestedLimitMiB}m (${LIMIT_HEADROOM} x the sampled peak, rounded up to 16 MiB); pick the smallest plan above it`);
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
  const cg = parseCgroup("209715200\n", "low 0\nhigh 0\nmax 0\noom 1\noom_kill 1\n");
  check(cg.truePeakMiB === 200 && cg.oomKills === 1, "cgroup peak and oom_kill are read");
  check(summarize([a, b], cg).suggestedLimitMiB === 144, "limit follows the sampled peak, not memory.peak with its file cache");
  check(budgetFailures(summarize([a, b], cg), {}).length === 1, "an oom_kill fails the check even with no budget given");
  check(parseCgroup("cat: not found", "") === null, "text that is not cgroup output gives null, so the report falls back to sampling");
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
