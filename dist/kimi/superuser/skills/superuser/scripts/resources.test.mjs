import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const { judge, describe, checkLine, waitUntilWorkable, parseArgs, readResources, DEFAULTS, EXIT } = await import("./resources.mjs");

const ok = { ramFreeGb: 10.1, ramTotalGb: 31.5, diskFreeGb: 90.3, cpuBusy: 59 };

test("judge: enough · under a limit = slow (keep working) · under a floor = wait · floors listed first", () => {
  assert.deepEqual(judge(ok), { level: "enough", canWork: true, low: [] });
  const slow = judge({ ...ok, ramFreeGb: 1.2, diskFreeGb: 3, cpuBusy: 97 });
  assert.equal(slow.level, "slow");
  assert.equal(slow.canWork, true, "low RAM above the floor still works, slowly");
  assert.deepEqual(slow.low, ["RAM (under 4 GB free)", "disk (under 10 GB free)", "CPU (over 90% busy)"]);
  const floor = judge({ ...ok, ramFreeGb: 0.6, cpuBusy: 97 });
  assert.deepEqual([floor.level, floor.canWork], ["wait", false]);
  assert.deepEqual(floor.low, ["RAM (under the 1 GB floor)", "CPU (over 90% busy)"]);
  assert.equal(judge({ ...ok, diskFreeGb: 1.5 }).level, "wait", "a nearly full disk can break writes");
  assert.equal(judge({ ...ok, cpuBusy: 100 }).level, "slow", "CPU never forces a wait");
  assert.equal(judge({ ...ok, diskFreeGb: null }).level, "enough", "unknown disk does not block");
});

test("check line: numbers, plus what to do for slow and wait · exit codes", () => {
  assert.equal(describe(ok), "RAM 10.1/31.5 GB free · disk 90.3 GB free · CPU 59% busy");
  assert.match(describe({ ...ok, diskFreeGb: null }), /disk \? GB free/);
  const s = { ...ok, ramFreeGb: 2 };
  assert.match(checkLine(judge(s), s), /^slow: RAM \(under 4 GB free\) · RAM 2\.0\/31\.5 .* keep working in slow mode: one heavy job at a time .* save progress after each piece$/);
  const w = { ...ok, ramFreeGb: 0.5 };
  assert.match(checkLine(judge(w), w), /^wait: RAM \(under the 1 GB floor\) .* run `resources\.mjs wait` in the background, then resume from your saved progress$/);
  assert.deepEqual(EXIT, { enough: 0, slow: 1, wait: 3 });
});

test("wait: retries with growing delays until above the floor, not until enough", async () => {
  let t = 0, calls = 0;
  const delays = [];
  const res = await waitUntilWorkable({
    read: async () => (++calls < 4 ? { ...ok, ramFreeGb: 0.5 } : { ...ok, ramFreeGb: 2 }),
    wait: async (ms) => { delays.push(ms); t += ms; },
    now: () => t,
  });
  assert.deepEqual([res.canWork, res.level], [true, "slow"]);
  assert.deepEqual(delays, [30000, 60000, 120000]);
  assert.equal(res.waitedMin, 4);
});

test("wait: gives up at the time limit and says what is still under the floor", async () => {
  let t = 0;
  const res = await waitUntilWorkable({ maxMs: 5 * 60000, read: async () => ({ ...ok, diskFreeGb: 0.5 }), wait: async (ms) => { t += ms; }, now: () => t });
  assert.equal(res.canWork, false);
  assert.deepEqual(res.low, ["disk (under the 2 GB floor)"]);
  assert.ok(t <= 5 * 60000, "never waits past the limit");
});

test("wait: busy CPU alone returns at once", async () => {
  const res = await waitUntilWorkable({ read: async () => ({ ...ok, cpuBusy: 99 }), wait: async () => { throw new Error("should not wait"); } });
  assert.deepEqual([res.canWork, res.waitedMin], [true, 0]);
});

test("parseArgs: modes, limits, floors and a clear error for bad input", () => {
  assert.equal(parseArgs([]).mode, "check");
  const w = parseArgs(["wait", "--max-min", "10", "--ram-gb", "6", "--ram-floor-gb", "0.5", "--disk-floor-gb", "5"]);
  assert.deepEqual([w.mode, w.maxMin, w.ramGb, w.cpu, w.ramFloorGb, w.diskFloorGb], ["wait", 10, 6, DEFAULTS.cpu, 0.5, 5]);
  assert.throws(() => parseArgs(["--ram-gb", "lots"]), /--ram-gb needs a number/);
  assert.throws(() => parseArgs(["--fast"]), /unknown option "--fast"/);
  assert.throws(() => parseArgs(["--path"]), /--path needs a value/);
  assert.throws(() => parseArgs(["wait", "--ram-floor-gb", ""]), /--ram-floor-gb needs a value/);
});

test("real machine: readings are numbers and the check prints one line", async () => {
  const r = await readResources({ sampleMs: 200 });
  assert.ok(r.ramTotalGb > 0 && r.ramFreeGb >= 0 && r.cpuBusy >= 0 && r.cpuBusy <= 100);
  assert.ok(r.diskFreeGb == null || r.diskFreeGb >= 0);
  const script = fileURLToPath(new URL("./resources.mjs", import.meta.url));
  const run = (args) => { try { return { out: execFileSync(process.execPath, [script, ...args], { encoding: "utf8" }), code: 0 }; } catch (e) { return { out: e.stdout, code: e.status }; } };
  const enough = run(["--ram-gb", "0", "--disk-gb", "0", "--cpu", "100", "--ram-floor-gb", "0", "--disk-floor-gb", "0"]);
  assert.match(enough.out, /^enough · RAM [\d.]+\/[\d.]+ GB free · disk [\d.?]+ GB free · CPU \d+% busy\n$/);
  assert.equal(enough.code, 0);
  const slow = run(["--ram-gb", "100000", "--ram-floor-gb", "0", "--disk-floor-gb", "0"]);
  assert.deepEqual([slow.code, /^slow: RAM/.test(slow.out)], [1, true]);
  const wait = run(["--ram-floor-gb", "100000"]);
  assert.deepEqual([wait.code, /^wait: RAM/.test(wait.out)], [3, true]);
});
