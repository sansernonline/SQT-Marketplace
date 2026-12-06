import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const { judge, describe, waitUntilEnough, parseArgs, readResources, DEFAULTS } = await import("./resources.mjs");

const ok = { ramFreeGb: 10.1, ramTotalGb: 31.5, diskFreeGb: 90.3, cpuBusy: 59 };

test("judge: every limit met → enough · each low resource is named with its limit", () => {
  assert.deepEqual(judge(ok), { isEnough: true, low: [] });
  const bad = judge({ ...ok, ramFreeGb: 1.2, diskFreeGb: 3, cpuBusy: 97 });
  assert.equal(bad.isEnough, false);
  assert.deepEqual(bad.low, ["RAM (need 4 GB free)", "disk (need 10 GB free)", "CPU (need under 90% busy)"]);
  assert.equal(judge({ ...ok, diskFreeGb: null }).isEnough, true, "unknown disk does not block");
});

test("describe: one line with the numbers", () => {
  assert.equal(describe(ok), "RAM 10.1/31.5 GB free · disk 90.3 GB free · CPU 59% busy");
  assert.match(describe({ ...ok, diskFreeGb: null }), /disk \? GB free/);
});

test("wait: retries with growing delays until enough", async () => {
  let t = 0, calls = 0;
  const delays = [];
  const res = await waitUntilEnough({
    read: async () => (++calls < 4 ? { ...ok, ramFreeGb: 1 } : ok),
    wait: async (ms) => { delays.push(ms); t += ms; },
    now: () => t,
  });
  assert.equal(res.isEnough, true);
  assert.deepEqual(delays, [30000, 60000, 120000]);
  assert.equal(res.waitedMin, 4);
});

test("wait: gives up at the time limit and says what is still low", async () => {
  let t = 0;
  const res = await waitUntilEnough({ maxMs: 5 * 60000, read: async () => ({ ...ok, cpuBusy: 99 }), wait: async (ms) => { t += ms; }, now: () => t });
  assert.equal(res.isEnough, false);
  assert.deepEqual(res.low, ["CPU (need under 90% busy)"]);
  assert.ok(t <= 5 * 60000, "never waits past the limit");
});

test("parseArgs: modes, limits and a clear error for bad input", () => {
  assert.equal(parseArgs([]).mode, "check");
  const w = parseArgs(["wait", "--max-min", "10", "--ram-gb", "6"]);
  assert.deepEqual([w.mode, w.maxMin, w.ramGb, w.cpu], ["wait", 10, 6, DEFAULTS.cpu]);
  assert.throws(() => parseArgs(["--ram-gb", "lots"]), /--ram-gb needs a number/);
  assert.throws(() => parseArgs(["--fast"]), /unknown option "--fast"/);
  assert.throws(() => parseArgs(["--path"]), /--path needs a value/);
  assert.throws(() => parseArgs(["wait", "--ram-gb", ""]), /--ram-gb needs a value/);
});

test("real machine: readings are numbers and the check prints one line", async () => {
  const r = await readResources({ sampleMs: 200 });
  assert.ok(r.ramTotalGb > 0 && r.ramFreeGb >= 0 && r.cpuBusy >= 0 && r.cpuBusy <= 100);
  assert.ok(r.diskFreeGb == null || r.diskFreeGb >= 0);
  let out;
  try { out = execFileSync(process.execPath, [fileURLToPath(new URL("./resources.mjs", import.meta.url)), "--ram-gb", "0", "--disk-gb", "0", "--cpu", "100"], { encoding: "utf8" }); }
  catch (e) { out = e.stdout; }
  assert.match(out, /^enough · RAM [\d.]+\/[\d.]+ GB free · disk [\d.?]+ GB free · CPU \d+% busy\n$/);
});
