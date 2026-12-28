#!/usr/bin/env node
// StopFailure hook, run with asyncRewake: a turn that died on a network error waits here for the connection, then wakes the session to go on
// Exit 2 wakes Claude with the text on stderr · exit 0 leaves the session as it is
// Tested on Claude Code 2.1.358 (2026-12-28): the hooks page says StopFailure ignores the exit code, yet asyncRewake does wake the session. An older version just stays stopped
// Off: {"modules": {"network_resume": false}} in .claude/superuser/config.json · test: node network-resume.mjs --self-test
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from "node:fs";
import { createServer, connect as tcpConnect } from "node:net";
import { connect as tlsConnect } from "node:tls";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { moduleOn, readJson, TMP_USER } from "./lib/util.mjs";
import { findProjectRoot, teamDirOf } from "./superuser-hook.mjs";

const NETWORK_ERROR = /\b(ENOTFOUND|EAI_AGAIN|ECONNRESET|ECONNREFUSED|ECONNABORTED|ETIMEDOUT|ENETDOWN|ENETUNREACH|EHOSTUNREACH|EPIPE)\b|can.t reach the api|unable to connect to (the )?api|connection (lost|error|closed|reset|refused|dropped)|(request|connection) timed out|socket hang up|fetch failed|response (stopped arriving|never arrived|stalled)|computer went to sleep/i;
const SERVER_FAULT = /\b5\d\d\b/; // the line works, the server does not: Claude Code retries that itself
const HOUR_MS = 3_600_000, MAX_WAKES_PER_HOUR = 6;
const WAKE_TEXT = `The internet connection is back. The last turn stopped on a network error, not because the user wanted it to stop. Continue the unfinished task from where it stopped, without asking. First look at what the last steps really did: a command, message, payment, push or delete that was running when the line dropped may already have gone through, so check before doing it again. If the stopped turn had only a question to answer, answer it. If this chat shows no stopped turn, just say the connection is back.`;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

export function isNetworkError(input) {
  const text = `${input.error_details ?? ""}\n${input.last_assistant_message ?? ""}`;
  return !input.agent_id && NETWORK_ERROR.test(text) && !SERVER_FAULT.test(text);
}

// Opens a connection to the API and closes it: no request, no key, no cost · TLS also turns down the login page of a hotel or café network
export function reachable(base = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com", timeoutMs = 8000) {
  return new Promise((done) => {
    const { protocol, hostname, port } = new URL(base), secure = protocol === "https:";
    const options = { host: hostname, port: Number(port) || (secure ? 443 : 80), ...(secure && { servername: hostname }) };
    const socket = secure ? tlsConnect(options) : tcpConnect(options);
    const finish = (ok) => { socket.destroy(); done(ok); };
    socket.setTimeout(timeoutMs, () => finish(false));
    socket.once(secure ? "secureConnect" : "connect", () => finish(true)).once("error", () => finish(false));
  });
}

// The user typed again after the failure → they are going on themselves
export function userWentOn(transcript, from) {
  try { return /"type":\s*"user"/.test(readFileSync(transcript).subarray(from).toString("utf8")); } catch { return false; }
}
const sizeOf = (path) => { try { return statSync(path).size; } catch { return 0; } };

// A line that comes and goes must not wake the session for ever
export function mayWake(sessionId, folder, now = Date.now()) {
  const file = join(folder, `${String(sessionId).replace(/[^\w-]/g, "_")}.json`);
  const recent = readJson(file, []).filter((at) => now - at < HOUR_MS);
  if (recent.length >= MAX_WAKES_PER_HOUR) return false;
  mkdirSync(folder, { recursive: true });
  writeFileSync(file, JSON.stringify([...recent, now]));
  return true;
}

// Checks every 10 s in the first 5 minutes, then once a minute · two good checks in a row, so one lucky moment is not enough
export async function waitForNetwork({ check = reachable, stopped = () => false, sleep = wait } = {}) {
  for (let tries = 0, good = 0; ; tries++) {
    if (stopped()) return false;
    good = await check() ? good + 1 : 0;
    if (good === 2) return true;
    await sleep(good ? 3000 : tries < 30 ? 10_000 : 60_000);
  }
}

async function main() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  if (!isNetworkError(input)) return;
  const root = findProjectRoot(input.cwd || process.cwd()), team = root && teamDirOf(root);
  if (!moduleOn(team, "hook") || !moduleOn(team, "network_resume")) return;
  const from = sizeOf(input.transcript_path);
  // Claude Code holds the other end of stdout: when the session is gone the write fails, though the shell in between may live on
  let sessionEnded = false;
  process.stdout.on("error", () => { sessionEnded = true; });
  const stopped = () => { process.stdout.write("\n"); return sessionEnded || userWentOn(input.transcript_path, from); };
  if (!await waitForNetwork({ stopped }) || stopped()) return;
  if (!mayWake(input.session_id, join(tmpdir(), `sqt-network-resume-${TMP_USER}`))) return;
  process.stderr.write(WAKE_TEXT);
  process.exitCode = 2;
}

async function selfTest() {
  const folder = mkdtempSync(join(tmpdir(), "network-resume-self-test-"));
  try {
    const failed = (last_assistant_message, more) => isNetworkError({ last_assistant_message, ...more });
    for (const text of ["API Error: Can't reach the API server — check your internet or DNS (ENOTFOUND)", "API Error: Connection lost mid-response. The response above may be incomplete.", "Connection lost before a response was produced", "API Error: Unable to connect to API (ECONNRESET)", "Request timed out", "The response stopped arriving", "Part of the response never arrived", "The response stalled before a response was produced", "Your computer went to sleep"]) assert.ok(failed(text), text);
    for (const text of ["You've hit your session limit · resets 3pm", "API Error: 529 Overloaded", "API Error: 500 Internal server error", "API Error: 522 Connection timed out", "Server error mid-response", "Invalid API key · Please run /login", "Credit balance is too low"]) assert.ok(!failed(text), text);
    assert.ok(!failed("Request timed out", { agent_id: "a1" })); // the lead handles its own workers

    const slept = [], answers = [false, true, false, true, true];
    assert.equal(await waitForNetwork({ check: async () => answers.shift(), sleep: async (ms) => slept.push(ms) }), true);
    assert.deepEqual(slept, [10_000, 3000, 10_000, 3000]);
    assert.equal(await waitForNetwork({ check: async () => assert.fail("checked after the session ended"), stopped: () => true }), false);

    const transcript = join(folder, "t.jsonl");
    writeFileSync(transcript, '{"type":"user"}\n');
    const from = sizeOf(transcript);
    appendFileSync(transcript, '{"type":"system"}\n');
    assert.equal(userWentOn(transcript, from), false);
    appendFileSync(transcript, '{"type":"user"}\n');
    assert.equal(userWentOn(transcript, from), true);

    const now = Date.now(), wakes = Array.from({ length: 8 }, () => mayWake("s/1", folder, now));
    assert.equal(wakes.filter(Boolean).length, MAX_WAKES_PER_HOUR);
    assert.ok(mayWake("s/1", folder, now + HOUR_MS) && existsSync(join(folder, "s_1.json")));

    const server = createServer().listen(0, "127.0.0.1");
    await new Promise((done) => server.once("listening", done));
    const { port } = server.address();
    assert.equal(await reachable(`http://127.0.0.1:${port}`), true);
    await new Promise((done) => server.close(done));
    assert.equal(await reachable(`http://127.0.0.1:${port}`), false);
    assert.equal(await reachable("https://nohost.invalid"), false);
  } finally { rmSync(folder, { recursive: true, force: true }); }
  console.log("network-resume self-test passed");
}

if (process.argv.includes("--self-test")) await selfTest();
else if (process.argv[1]?.replace(/\\/g, "/").endsWith("/network-resume.mjs")) try { await main(); } catch { /* a hook must never harm the session */ }
