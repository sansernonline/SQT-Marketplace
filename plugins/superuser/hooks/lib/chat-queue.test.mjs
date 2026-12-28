import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { queueCommand, queueNotice, requestLedger } from "../superuser-hook.mjs";
import { chatCommand, rememberChat, runChatCommand, takeCancelled } from "./chat-queue.mjs";

const HOOK = fileURLToPath(new URL("../superuser-hook.mjs", import.meta.url));
const typed = (uuid, content) => JSON.stringify({ type: "user", uuid, message: { role: "user", content } });
const queued = (uuid, prompt) => JSON.stringify({ type: "attachment", uuid, attachment: { type: "queued_command", origin: { kind: "human" }, prompt } });

// Chat "main" is in the middle of a turn with 5 requests, none in the ledger yet · chat "side" is where the person types
function withChats(run) {
  const root = mkdtempSync(join(tmpdir(), "chat queue & ")), dir = join(root, ".claude", "superuser"), chats = join(root, "chats");
  mkdirSync(dir, { recursive: true }); mkdirSync(chats);
  writeFileSync(join(chats, "main.jsonl"), [typed("u1", "งานหนึ่ง"), queued("q2", "งานสอง"), queued("q3", "งานสาม"), queued("q4", "งานสี่"), queued("q5", "งานห้า")].join("\n") + "\n");
  writeFileSync(join(chats, "side.jsonl"), "");
  for (const session of ["main", "side"]) rememberChat(dir, session, join(chats, `${session}.jsonl`));
  const rows = () => readFileSync(join(dir, "requests.jsonl"), "utf8").trim().split("\n").map((line) => JSON.parse(line));
  const type = (prompt, session = "side") => runChatCommand(dir, { session }, chatCommand(prompt));
  try { return run({ root, dir, chats, rows, type }); } finally { rmSync(root, { recursive: true, force: true }); }
}
const cancelled = (rows) => rows.filter((r) => r.status === "ยกเลิก").map((r) => r.text);

test("reads only the two commands", () => {
  assert.deepEqual(chatCommand("/chat-queue"), { list: true });
  assert.deepEqual(chatCommand("/superuser:cancel-chat 1-3,5,6").cancel, ["1", "2", "3", "5", "6"]);
  assert.deepEqual(chatCommand("/cancel-chat r12").cancel, ["R12"]);
  assert.deepEqual(chatCommand("/cancel-chat everything").cancel, []);
  for (const other of ["/chat-queues", "ช่วยอธิบาย /chat-queue", "/pending"]) assert.equal(chatCommand(other), null);
});

test("another chat lists the running turn, cuts only the picks, and the working chat hears it once", () => withChats(({ dir, rows, type }) => {
  assert.match(type("/chat-queue"), /5 ข้อ[\s\S]*1\. งานหนึ่ง[\s\S]*5\. งานห้า/);
  assert.match(type("/cancel-chat 2-3,9"), /ยกเลิกแล้ว 2 ข้อ[\s\S]*ไม่พบในรายการ: 9[\s\S]*เหลือ 3 ข้อ/);
  assert.deepEqual(cancelled(rows()), ["งานสอง", "งานสาม"]);
  assert.equal(takeCancelled(dir, "side"), "");
  assert.match(takeCancelled(dir, "main"), /งานสอง.*งานสาม.*stop work/);
  assert.equal(takeCancelled(dir, "main"), "");
}));

test("numbers keep to the list that was seen · no list yet cuts nothing · an id works without a list", () => withChats(({ dir, rows, type }) => {
  assert.match(type("/cancel-chat 2"), /ยังไม่ได้ยกเลิก[\s\S]*2\. งานสอง/);
  assert.deepEqual(cancelled(rows()), []);
  writeFileSync(join(dir, "requests.jsonl"), rows().map((r) => JSON.stringify(r.text === "งานหนึ่ง" ? { ...r, status: "เสร็จ" } : r)).join("\n") + "\n");
  type("/cancel-chat 2");
  assert.deepEqual(cancelled(rows()), ["งานสอง"]);
  type(`/cancel-chat ${rows().find((r) => r.text === "งานห้า").id}`);
  assert.deepEqual(cancelled(rows()), ["งานสอง", "งานห้า"]);
}));

test("a list made in one chat never moves a number another chat has seen", () => withChats(({ dir, chats, rows, type }) => {
  type("/chat-queue");
  const third = join(chats, "third.jsonl");
  writeFileSync(third, [typed("t1", "อีกแชทหนึ่ง"), queued("t2", "อีกแชทสอง")].join("\n") + "\n");
  assert.match(queueNotice(dir, { transcript: third, session: "third" }, queueCommand("คิว")), /6\. .*อีกแชทหนึ่ง.*7\. .*อีกแชทสอง/);
  type("/cancel-chat 2");
  assert.deepEqual(cancelled(rows()), ["งานสอง"]);
}));

test("a chat in another transcript folder is found, one that never signed in here is not read", () => withChats(({ root, dir, type }) => {
  for (const name of ["worktree", "stranger"]) { mkdirSync(join(root, name)); writeFileSync(join(root, name, `${name}.jsonl`), typed(name, `งานใน ${name}`) + "\n"); }
  rememberChat(dir, "worktree", join(root, "worktree", "worktree.jsonl"));
  assert.match(type("/chat-queue"), /งานใน worktree/);
  assert.doesNotMatch(type("/chat-queue"), /stranger/);
}));

test("being listed does not make a one-request turn owe a status line · a cancelled row is not asked for", () => withChats(({ dir, chats, rows, type }) => {
  const transcript = join(chats, "main.jsonl");
  writeFileSync(transcript, typed("u1", "งานเดียว") + "\n");
  type("/chat-queue");
  assert.equal(requestLedger(dir, { transcript, session: "main", lastText: "ตอบ" }), "");
  assert.equal(rows()[0].status, "ตอบแล้ว");
}));

test("no number says so and cuts nothing · a broken note does not stop the next cancel", () => withChats(({ dir, rows, type }) => {
  assert.match(type("/cancel-chat all"), /ยังไม่ได้ยกเลิก[\s\S]*1\. งานหนึ่ง/);
  assert.deepEqual(cancelled(rows()), []);
  writeFileSync(join(dir, "cancelled-main.json"), "{broken");
  type("/cancel-chat 1");
  assert.match(takeCancelled(dir, "main"), /งานหนึ่ง/);
}));

test("a chat unused for more than a day is left out", () => withChats(({ chats, type }) => {
  const old = new Date(Date.now() - 25 * 36e5);
  utimesSync(join(chats, "main.jsonl"), old, old);
  assert.match(type("/chat-queue"), /^ไม่มีคำขอค้าง/);
}));

test("the hook answers the command itself, then tells the working chat at its next tool call", () => withChats(({ root, chats }) => {
  const hook = (session, extra) => {
    const input = { session_id: session, cwd: root, transcript_path: join(chats, `${session}.jsonl`), ...extra };
    const { stdout } = spawnSync(process.execPath, [HOOK], { input: JSON.stringify(input), encoding: "utf8", timeout: 20_000 });
    return stdout ? JSON.parse(stdout) : {};
  };
  const prompt = (text) => hook("side", { hook_event_name: "UserPromptSubmit", prompt: text });
  assert.equal(prompt("/chat-queue").decision, "block");
  assert.match(prompt("/cancel-chat 1-2").reason, /ยกเลิกแล้ว 2 ข้อ/);
  const tool = { hook_event_name: "PostToolUse", tool_name: "Read", tool_input: { file_path: "a.md" } };
  assert.match(hook("main", tool).hookSpecificOutput.additionalContext, /cancelled .*งานหนึ่ง.*งานสอง/);
  assert.doesNotMatch(JSON.stringify(hook("main", tool)), /cancelled/);
}));
