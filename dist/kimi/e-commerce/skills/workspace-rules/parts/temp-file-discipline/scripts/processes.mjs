#!/usr/bin/env node
// Start, list and stop the programs a task leaves running, so none keeps using CPU and RAM after its task (../guide.md step 14)
//   node processes.mjs start "<task folder>" <name> '<command>'   run it in the background · output goes to <task folder>/logs/<name>.log
//   node processes.mjs list  "<task folder>"                      what this task started, and whether it still runs
//   node processes.mjs stop  "<task folder>" [<name>]             stop it with its children · no name = everything this task started
//   node processes.mjs scan                                       developer tools whose starter is gone · shows only, stops nothing
//   node processes.mjs --self-test
// Only what "start" recorded in <task folder>/processes.json is ever stopped, and only while its number AND start time still match:
// the system gives numbers out again, so a number alone could be someone else's program
import { spawn, spawnSync } from "node:child_process";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, renameSync, rmdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const WINDOWS = process.platform === "win32";
const RECORD = "processes.json";
const DEVELOPER_TOOL = /^(node|npm|bun|deno|python[\d.]*|dotnet|java|php|ruby|go|cargo|esbuild|msbuild|vbcscompiler|testhost|vstest\.console|uvicorn|gunicorn|chrome-headless-shell|chromedriver|playwright)(\.exe)?$/i;
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

function run(file, args) {
  const r = spawnSync(file, args, { encoding: "utf8", maxBuffer: 64 * 1024 ** 2, windowsHide: true });
  if (r.error || r.status !== 0) throw new Error(`cannot read the process list: ${r.error?.message ?? r.stderr.trim()}`);
  return r.stdout;
}

// Every running process: { pid, parent, group, name, started, memMb, cpuSec, command, file } · group: not on Windows
export function snapshot() {
  if (WINDOWS) {
    const script = "[Console]::OutputEncoding=[Text.Encoding]::UTF8; Get-CimInstance Win32_Process | Where-Object CreationDate | ForEach-Object { [pscustomobject]@{ pid=$_.ProcessId; parent=$_.ParentProcessId; name=$_.Name; started=([DateTimeOffset]$_.CreationDate).ToUnixTimeMilliseconds(); memMb=[int]($_.WorkingSetSize/1MB); cpuSec=[int](($_.KernelModeTime+$_.UserModeTime)/1e7); command=$_.CommandLine; file=$_.ExecutablePath } } | ConvertTo-Json -Compress";
    return JSON.parse(run("powershell", ["-NoProfile", "-NonInteractive", "-Command", script]));
  }
  return run("ps", ["-A", "-ww", "-o", "pid=,ppid=,pgid=,stat=,rss=,time=,lstart=,args="]).split("\n").flatMap((line) => {
    const m = line.match(/^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(\d+)\s+(\S+)\s+(\w+\s+\w+\s+\d+\s+[\d:]+\s+\d+)\s+(.*)$/);
    if (!m || m[4].startsWith("Z")) return []; // Z = ended already, waiting for its parent to notice
    const [days, clock] = m[6].includes("-") ? m[6].split("-") : [0, m[6]];
    const cpuSec = clock.split(":").reduce((sum, part) => sum * 60 + Number(part), 0) + Number(days) * 86400;
    return [{ pid: Number(m[1]), parent: Number(m[2]), group: Number(m[3]), name: m[8].split(" ")[0].split("/").pop(), started: Date.parse(m[7]), memMb: Math.round(m[5] / 1024), cpuSec: Math.round(cpuSec), command: m[8] }];
  });
}

const SLACK_MS = WINDOWS ? 0 : 2000; // ps works the start time out from the clock again each time, and it can move by a second
const same = (a, b) => a.pid === b.pid && Math.abs(a.started - b.started) <= SLACK_MS;

// A process and everything below it · a "child" older than its parent only has a reused parent number
export function tree(all, root) {
  const found = [root];
  for (let i = 0; i < found.length; i++) found.push(...all.filter((p) => p.parent === found[i].pid && p.started >= found[i].started - SLACK_MS && !found.some((f) => f.pid === p.pid)));
  return found;
}

function readRecord(folder) {
  const file = join(folder, RECORD);
  if (!existsSync(file)) return [];
  const rows = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(rows) || rows.some((r) => !(r.pid > 0) || !(r.started > 0) || typeof r.name !== "string")) throw new Error(`${file} is damaged: find the programs with scan and stop them by hand`);
  return rows;
}
function writeRecord(folder, rows) {
  const file = join(folder, RECORD);
  writeFileSync(`${file}.new`, JSON.stringify(rows, null, 2));
  renameSync(`${file}.new`, file);
}

// Two agents may use one task folder: check, start and write happen one at a time
function locked(folder, work) {
  const lock = join(folder, "processes.lock");
  for (const end = Date.now() + 60_000; ; pause(200)) {
    try { mkdirSync(lock); break; } catch (e) {
      if (e.code !== "EEXIST" && e.code !== "EPERM") throw e;
      if (Date.now() > end) throw new Error(`${lock} has been there for a minute: if no other command is running, delete it and try again`);
    }
  }
  try { return work(); } finally { rmdirSync(lock); }
}

// Below a recorded program that has ended · Linux and macOS: its process group is still proof
// Windows has only the old parent number, which another program may have been given since, so these are shown and never stopped
// Its number in use again by a live program → those children belong to that program
const orphansOf = (all, row) => all.some((p) => p.pid === row.pid) ? [] : all.filter((p) => p.started >= row.started - SLACK_MS && (WINDOWS ? p.parent : p.group) === row.pid);

// The recorded programs that still run · parts = each one's children too, also those whose own parent has ended since they were recorded
export function running(folder, all = null) {
  const rows = readRecord(folder);
  if (!rows.length) return [];
  all ??= snapshot();
  return rows.flatMap((row) => {
    const known = [row, ...(row.children ?? [])];
    // The process group belongs to the first process only; an ended child's old number says nothing there
    const orphans = (WINDOWS ? known : [row]).flatMap((k) => orphansOf(all, k)).filter((p) => !known.some((k) => same(p, k)));
    const roots = [...known.flatMap((r) => all.filter((p) => same(p, r))), ...(WINDOWS ? [] : orphans)];
    const parts = roots.flatMap((r) => tree(all, r)).filter((p, i, list) => list.findIndex((q) => q.pid === p.pid) === i);
    const unsure = WINDOWS ? orphans.filter((p) => !parts.some((q) => q.pid === p.pid)) : [];
    return parts.length || unsure.length ? [{ ...row, parts, ...(unsure.length && { unsure }) }] : [];
  });
}

// Children seen now are added to the record, and none is ever dropped: the number of an ended child is the only link to what it started
function remember(folder, live) {
  const seen = new Map(live.map((r) => [r.name, r.parts.map(({ pid, started }) => ({ pid, started }))]));
  writeRecord(folder, readRecord(folder).map((r) => (seen.has(r.name) ? { ...r, children: [...(r.children ?? []), ...seen.get(r.name)].filter((c, i, list) => !same(c, r) && list.findIndex((d) => same(c, d)) === i) } : r)));
}

export const start = (folder, name, command) => locked(folder, () => startNow(folder, name, command));
function startNow(folder, name, command) {
  if (!/^[\w-]+$/.test(name)) throw new Error(`"${name}": use letters, digits, - and _ for the name`);
  if (running(folder).some((r) => r.name === name)) throw new Error(`${name} already runs for this task: stop it first`);
  mkdirSync(join(folder, "logs"), { recursive: true });
  const log = openSync(join(folder, "logs", `${name}.log`), "a"), began = Date.now();
  const child = spawn(command, { shell: true, detached: true, windowsHide: true, stdio: ["ignore", log, log] });
  closeSync(log);
  child.on("error", () => {}); // seen below as "ended at once"
  child.unref();
  if (!child.pid) throw new Error(`${name} could not start`);
  try {
    pause(1500); // long enough for a shell to start the real program, so that program is recorded too
    const all = snapshot(), self = all.find((p) => p.pid === child.pid && p.started >= began - 2000);
    const below = (self ? [self] : orphansOf(all, { pid: child.pid, started: began - 2000 })).flatMap((p) => tree(all, p));
    if (!below.length) {
      const maybe = WINDOWS ? strays(all).filter((p) => p.started >= began) : [];
      throw new Error(`${name} ended at once: read ${join(folder, "logs", `${name}.log`)}${maybe.length ? ` · it may have left these running, look at each and end yours by its number: ${maybe.map((p) => `${p.pid} ${ending(p.command)}`).join(" · ")} · next time start the real program itself` : ""}`);
    }
    const row = { name, pid: child.pid, started: self?.started ?? began, command: hideSecrets(command), children: below.filter((p) => p !== self).map(({ pid, started }) => ({ pid, started })) };
    writeRecord(folder, [...readRecord(folder).filter((r) => r.name !== name), row]);
    return row;
  } catch (e) { // without a record nobody could prove it is ours later
    if (WINDOWS) spawnSync("taskkill", ["/F", "/T", "/PID", String(child.pid)], { windowsHide: true });
    else try { process.kill(-child.pid, "SIGKILL"); } catch { /* it has ended */ }
    throw e;
  }
}

function end(pids, force) {
  if (WINDOWS) spawnSync("taskkill", ["/F", ...pids.flatMap((pid) => ["/PID", String(pid)])], { windowsHide: true });
  else for (const pid of pids) { try { process.kill(pid, force ? "SIGKILL" : "SIGTERM"); } catch { /* it has ended */ } }
}

// Stops what this task started and returns { stopped, left } · looks again after every try, so "stopped" is seen, not assumed
export const stop = (folder, name) => locked(folder, () => stopNow(folder, name));
function stopNow(folder, name) {
  if (name && !readRecord(folder).some((r) => r.name === name)) throw new Error(`no program named "${name}" is recorded: ${readRecord(folder).map((r) => r.name).join(", ") || "the record is empty"}`);
  const mine = () => running(folder).filter((r) => !name || r.name === name);
  const before = mine(), ended = new Map();
  let left = before;
  for (let tries = 0; left.some((r) => r.parts.length) && tries < 4; tries++) {
    remember(folder, left);
    for (const p of left.flatMap((r) => r.parts)) ended.set(p.pid, p);
    end(left.flatMap((r) => r.parts.map((p) => p.pid)).reverse(), tries > 1);
    pause(1500);
    left = mine();
  }
  if (existsSync(join(folder, RECORD))) writeRecord(folder, readRecord(folder).filter((r) => (name && r.name !== name) || left.some((l) => l.name === r.name)));
  return { stopped: before.filter((b) => !left.some((l) => l.name === b.name)), left, ended: [...ended.values()].filter((p) => !left.some((r) => r.parts.some((q) => q.pid === p.pid))) };
}

// Developer tools whose starter is gone: often left behind by a stopped job, but also how background programs of others look
export const strays = (all) => all.filter((p) => DEVELOPER_TOOL.test(p.name) && !all.some((q) => q.pid === p.parent && q.started <= p.started + SLACK_MS && (WINDOWS || q.pid !== 1)));

export const hideSecrets = (text) => String(text ?? "").replace(/((?:password|passwd|pwd|token|secret|api[-_]?key|key|authorization)["']?\s*[=:\s]\s*)(?:bearer\s+)?("[^"]*"|'[^']*'|\S+)/gi, "$1***").replace(/(:\/\/[^\s:/@]+:)[^\s@]+@/g, "$1***@");
// The script name stands at the end of a long command
const ending = (command) => { const text = hideSecrets(command); return text.length > 260 ? `…${text.slice(-260)}` : text; };
const unsureLine = (r) => `${r.name}: its starter has ended, but these may be its children: ${r.unsure.map((p) => `${p.pid} ${ending(p.command)}`).join(" · ")} · look at each: yours → end it by its number, then run stop again`;
const memory = (parts) => parts.reduce((sum, p) => sum + p.memMb, 0);

function main([action, folderGiven, name, command, ...rest]) {
  if (action === "scan") {
    const found = strays(snapshot()).sort((a, b) => b.memMb - a.memMb);
    for (const p of found) console.log(`${p.pid} · ${p.name} · ${p.memMb} MB · CPU ${p.cpuSec} s · since ${new Date(p.started).toLocaleString("sv-SE")} · ${ending(p.command)}`);
    return console.log(`${found.length} developer tool(s) with no starter · ${memory(found)} MB · this is not proof that one is unused or yours: stop only one you started yourself, by its number`);
  }
  if (!["start", "list", "stop"].includes(action) || !folderGiven || rest.length || (action === "start") !== Boolean(command)) throw new Error(`use: start "<task folder>" <name> '<command in one pair of quotes>' · list "<task folder>" · stop "<task folder>" [<name>] · scan`);
  const folder = resolve(folderGiven);
  if (!existsSync(folder) || !statSync(folder).isDirectory()) throw new Error(`${folder} is not a folder: make the task folder first`);
  if (action === "start") {
    const p = start(folder, name, command);
    return console.log(`started ${name} · process ${p.pid} · log ${join(folder, "logs", `${name}.log`)} · stop it as soon as it is not needed`);
  }
  if (action === "list") {
    const live = running(folder);
    if (live.length) locked(folder, () => remember(folder, live));
    for (const r of live) {
      if (r.parts.length) console.log(`${r.name} · runs · ${r.parts.length} process(es) · ${memory(r.parts)} MB · ${r.command}`);
      if (r.unsure) console.log(unsureLine(r));
    }
    return console.log(live.length ? `${live.length} still running` : "nothing this task started is running");
  }
  const { left, ended } = stop(folder, name);
  console.log(ended.length ? `stopped ${ended.length} process(es) · ${memory(ended)} MB of RAM freed` : "nothing to stop");
  if (left.length) throw new Error(left.map((r) => r.unsure
    ? unsureLine(r)
    : `still running: ${r.name} (${r.parts.map((p) => p.pid).join(", ")})`).join("\n"));
}

export function selfTest() {
  const p = (pid, parent, started, name = "node") => ({ pid, parent, started: started * 10_000, name, memMb: 1 });
  const all = [p(10, 1, 5, "bash"), p(11, 10, 6), p(12, 11, 7), p(13, 11, 2), p(20, 99, 8), p(21, 98, 8, "notes.exe")];
  assert.deepEqual(tree(all, all[1]).map((x) => x.pid), [11, 12]); // 13 is older than its "parent"
  assert.deepEqual(strays(all).map((x) => x.pid), [13, 20]);
  assert.equal(hideSecrets("app --token abc --api-key=xyz postgres://me:pw@host/db"), "app --token *** --api-key=*** postgres://me:***@host/db");
  const folder = mkdtempSync(join(tmpdir(), "processes-self-test-"));
  try {
    const wait = `"${process.execPath}" -e "require('child_process').spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)']); setInterval(() => {}, 1000)"`;
    start(folder, "one", wait);
    start(folder, "two", wait);
    assert.throws(() => start(folder, "one", wait), /already runs/);
    pause(1500);
    const [one] = running(folder);
    assert.ok(one.parts.length >= 2, "the child process was not found");
    // A record whose start time does not match is another program that got the same number: never stopped
    writeRecord(folder, [...readRecord(folder), { name: "reused", pid: process.pid, started: 1, command: "x" }]);
    assert.throws(() => stop(folder, "onne"), /no program named "onne" is recorded: two, one|one, two/);
    const done = stop(folder, "one");
    assert.deepEqual([done.stopped.map((r) => r.name), done.left], [["one"], []]);
    assert.deepEqual(running(folder).map((r) => r.name), ["two"]);
    assert.equal(stop(folder).left.length, 0);
    const now = snapshot();
    assert.ok(!one.parts.some((part) => now.some((q) => same(q, part))), "a stopped process still runs");
    assert.deepEqual(readRecord(folder), []);
    // A shell that ends before the program it started
    const child = join(folder, "child.mjs"), first = join(folder, "first.mjs");
    writeFileSync(child, "setInterval(() => {}, 1000)");
    writeFileSync(first, `import { spawn } from "node:child_process"; const go = () => { spawn(process.execPath, [${JSON.stringify(child)}], { stdio: "ignore", detached: process.platform === "win32" }).unref(); process.exit(); }; setTimeout(go, Number(process.argv[2]));`);
    start(folder, "early", WINDOWS ? `start /b "" "${process.execPath}" "${child}"` : `"${process.execPath}" "${child}" & exit 0`);
    assert.equal(running(folder).length, 1);
    assert.equal(stop(folder).left.length, 0);
    assert.ok(!snapshot().some((q) => q.command?.includes(child)), "the child of an ended starter still runs");
    start(folder, "late", `"${process.execPath}" "${first}" 5000`);
    pause(6000);
    remember(folder, running(folder)); // what "list" does: it must not lose the link
    const { left } = stop(folder), orphan = snapshot().find((q) => q.command?.includes(child));
    if (WINDOWS) { // no proof is left, so it is reported, not stopped · the test ends it itself
      assert.ok(left[0].unsure.some((q) => q.pid === orphan.pid));
      end([orphan.pid]);
      pause(500);
      assert.equal(stop(folder).left.length, 0);
    } else assert.equal(orphan, undefined);
    writeFileSync(join(folder, RECORD), '[{"pid":"x"}]');
    assert.throws(() => stop(folder), /damaged/);
  } finally {
    try { stop(folder); } catch { /* the damaged record above */ }
    rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  }
  console.log("processes self-test passed");
}

if (process.argv[1]?.endsWith("processes.mjs") && fileURLToPath(import.meta.url).endsWith("processes.mjs")) {
  try { process.argv[2] === "--self-test" ? selfTest() : main(process.argv.slice(2)); } catch (e) { console.error(`ERROR ${e.message}`); process.exitCode = 1; }
}
