// --self-test: arguments · dates · reading the log and overwrite protection · runs as `node log-to-md.test.mjs` and `node log-to-md.mjs --self-test`
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseArgs, readRows, toMarkdown } from "./log-to-md.mjs";

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), "log-to-md.mjs");
const run = (cwd, ...args) => {
  try { return { code: 0, out: execFileSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: "utf8", stdio: "pipe" }) }; }
  catch (e) { return { code: e.status, out: String(e.stderr) }; }
};

const CASES = {
  "no argument gives today": () => assert.equal(parseArgs([], "2026-10-28").day, "2026-10-28"),
  "accepts a date, agent and --out": () => assert.deepEqual(parseArgs(["2026-10-06", "--agent=dev", "--out"]), { day: "2026-10-06", only: "dev", out: true, force: false }),
  "an odd argument is rejected": () => assert.throws(() => parseArgs(["--bogus"]), /unknown "--bogus"/),
  "a malformed date is rejected": () => assert.throws(() => parseArgs(["2026-1-6"]), /unknown/),
  "a date that does not exist is rejected": () => assert.throws(() => parseArgs(["2026-02-30"]), /does not exist/),
  "--force must go with --out": () => assert.throws(() => parseArgs(["--force"]), /--out/),
  "reads several log files, sorted by time, can filter by agent"() {
    const dir = mkdtempSync(join(tmpdir(), "log-to-md-"));
    try {
      mkdirSync(join(dir, "2026-10-06"));
      writeFileSync(join(dir, "2026-10-06", "dev.jsonl"), '{"ts":"2026-10-06T10:00:02","agent":"dev","event":"tool","ok":true}\nไม่ใช่ JSON\n');
      writeFileSync(join(dir, "2026-10-06", "main.jsonl"), '{"ts":"2026-10-06T10:00:01","agent":"main","event":"review","result":"ผ่าน"}\n');
      assert.deepEqual(readRows(dir, "2026-10-06").map((r) => r.agent), ["main", "dev"]);
      assert.equal(readRows(dir, "2026-10-06", "dev").length, 1);
      assert.equal(readRows(dir, "2026-10-07"), null);
      assert.match(toMarkdown(readRows(dir, "2026-10-06"), "2026-10-06"), /2 รายการ · ล้มเหลว 0 · ผู้ใช้แก้ 0 · รอบตรวจ 1/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
  "--out does not overwrite an existing file without --force"() {
    const root = mkdtempSync(join(tmpdir(), "log-to-md-"));
    try {
      const log = join(root, ".claude", "superuser", "log");
      mkdirSync(join(log, "2026-10-06"), { recursive: true });
      writeFileSync(join(log, "2026-10-06", "main.jsonl"), '{"ts":"2026-10-06T10:00:01","agent":"main"}\n');
      writeFileSync(join(log, "2026-10-06.md"), "ของเดิม");
      const r = run(root, "2026-10-06", "--out");
      assert.equal(r.code, 1);
      assert.match(r.out, /--force/);
      assert.equal(readFileSync(join(log, "2026-10-06.md"), "utf8"), "ของเดิม");
      assert.equal(run(root, "2026-10-06", "--out", "--force").code, 0);
      assert.match(readFileSync(join(log, "2026-10-06.md"), "utf8"), /# SuperUser log/);
      assert.equal(run(root, "--bogus").code, 1, "an odd argument from the command line must exit 1");
    } finally { rmSync(root, { recursive: true, force: true }); }
  },
};

export function selfTest() {
  let failed = 0;
  for (const [name, fn] of Object.entries(CASES)) {
    try { fn(); console.log(`pass  ${name}`); } catch (e) { failed++; console.log(`fail ${name}\n  ${e.message}`); }
  }
  console.log(`self-test ${Object.keys(CASES).length - failed}/${Object.keys(CASES).length} passed`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1]?.endsWith("log-to-md.test.mjs")) selfTest();
