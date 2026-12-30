import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { afterCompact, lastMessages, readTail, SUMMARY_RULES, workPosition } from "./compact-keep.mjs";

const HOOK = fileURLToPath(new URL("./compact-keep.mjs", import.meta.url));
const typed = (uuid, content, more = {}) => JSON.stringify({ type: "user", uuid, message: { role: "user", content }, ...more });
const edited = (file_path, name = "Edit") => JSON.stringify({ type: "assistant", message: { role: "assistant", content: [{ type: "tool_use", name, input: { file_path } }] } });
const asRequests = (...texts) => texts.map((text, i) => ({ key: `u${i}`, text }));

function withProject(run) {
  const root = mkdtempSync(join(tmpdir(), "compact keep ")), teamDir = join(root, ".claude", "superuser"), chat = join(root, "chat.jsonl");
  mkdirSync(teamDir, { recursive: true });
  const hook = (input) => spawnSync(process.execPath, [HOOK], { input: JSON.stringify({ cwd: root, transcript_path: chat, ...input }), encoding: "utf8", env: { ...process.env, CLAUDE_CONFIG_DIR: join(root, "config") } });
  try { return run({ root, teamDir, chat, hook }); } finally { rmSync(root, { recursive: true, force: true }); }
}

test("before compaction the hook prints the summary rules, under the 10,000 character cap", () => withProject(({ hook }) => {
  const { stdout, status } = hook({ hook_event_name: "PreCompact", trigger: "auto" });
  assert.equal(stdout, SUMMARY_RULES);
  assert.equal(status, 0);
  assert.ok(SUMMARY_RULES.length < 10_000);
}));

test("after compaction it sends the messages with their status, the edited files and the work position", () => withProject(({ teamDir, chat, hook }) => {
  writeFileSync(join(teamDir, "CONTEXT.md"), "# งาน\n\n## ความคืบหน้า\n- ขั้น 2 กำลังทำ\n\n## กติกา\nกติกายาว\n\n## รับงานต่อ\n1. รัน self-test\n");
  writeFileSync(join(teamDir, "requests.jsonl"), JSON.stringify({ id: "R1", key: "u1", status: "ยกเลิก" }) + "\n");
  writeFileSync(chat, [typed("u1", "ทำหน้าแรก"), edited("C:\\app\\a.css"), edited("/app/b.css", "Read"), typed("s", "This session is being continued", { isCompactSummary: true }), typed("u2", "ไม่ใช่สีฟ้า เอาสีเขียว")].join("\n"));
  const text = JSON.parse(hook({ hook_event_name: "SessionStart", source: "compact" }).stdout).hookSpecificOutput.additionalContext;
  for (const kept of ["- [R1 ยกเลิก] ทำหน้าแรก", "- [likely a correction] ไม่ใช่สีฟ้า เอาสีเขียว", "- C:/app/a.css", "ขั้น 2 กำลังทำ", "รัน self-test"]) assert.ok(text.includes(kept), kept);
  for (const left of ["กติกายาว", "b.css", "being continued"]) assert.ok(!text.includes(left), left);
}));

test("a message with several asks shows the status of each", () => withProject(({ teamDir, chat, hook }) => {
  writeFileSync(join(teamDir, "requests.jsonl"), [["R5.1", "u1#1", "ยกเลิก"], ["R5.2", "u1#2", "เสร็จ"]].map(([id, key, status]) => JSON.stringify({ id, key, status })).join("\n") + "\n");
  writeFileSync(chat, typed("u1", "ทำหน้าแรก และแก้โลโก้"));
  assert.match(hook({ hook_event_name: "SessionStart", source: "compact" }).stdout, /\[R5\.1 ยกเลิก · R5\.2 เสร็จ\]/);
}));

test("silent at a normal start, in a subagent, and when the module is off", () => withProject(({ teamDir, chat, hook }) => {
  writeFileSync(chat, typed("u1", "ทำหน้าแรก"));
  assert.equal(hook({ hook_event_name: "SessionStart", source: "startup" }).stdout, "");
  assert.equal(hook({ hook_event_name: "SessionStart", source: "compact", agent_id: "a1" }).stdout, "");
  writeFileSync(join(teamDir, "config.json"), JSON.stringify({ modules: { recompact: false } }));
  assert.equal(hook({ hook_event_name: "SessionStart", source: "compact" }).stdout, "");
  assert.equal(hook({ hook_event_name: "PreCompact" }).stdout, "");
}));

test("a broken input never blocks the compaction", () => {
  assert.equal(spawnSync(process.execPath, [HOOK], { input: "not json" }).status, 0);
});

test("an older correction stays although 5 newer messages follow, and a repeated message shows once", () => {
  const shown = lastMessages(asRequests("งานเก่า", "อย่าใช้สีแดง", "ก", "ข", "ค", "ค", "ง", "จ"));
  assert.deepEqual(shown, ["- [likely a correction] อย่าใช้สีแดง", "- ก", "- ข", "- ค", "- ง", "- จ"]);
});

test("pasted text and secrets stay out", () => {
  const [line] = lastMessages(asRequests('ดูให้หน่อย <pasted_content id="1">ข้อความยาว</pasted_content id="1"> password=hunter2'));
  assert.ok(line.includes("ดูให้หน่อย") && !line.includes("ข้อความยาว") && !line.includes("hunter2"), line);
});

test("a password in plain words stays out, in a message and in CONTEXT.md", () => withProject(({ root, teamDir }) => {
  writeFileSync(join(teamDir, "CONTEXT.md"), "## รับงานต่อ\n- รหัสผ่าน: hunter2\n- เปลี่ยนรหัสผ่านไม่ได้");
  const shown = [...lastMessages(asRequests("รหัสผ่านคือ hunter2", "the password is hunter2")), workPosition(teamDir, root)].join("\n");
  assert.ok(!shown.includes("hunter2") && shown.includes("เปลี่ยนรหัสผ่านไม่ได้"), shown);
}));

test("a huge message, all letters or all spaces, does not stall the hook", () => {
  const start = Date.now();
  lastMessages(asRequests("A".repeat(200_000), `a${" ".repeat(200_000)}b`));
  assert.ok(Date.now() - start < 2000);
});

test("a long history stays under the cap", () => withProject(({ root, teamDir, chat }) => {
  writeFileSync(join(teamDir, "CONTEXT.md"), `## ความคืบหน้า\n${`- ${"ก".repeat(900)}\n`.repeat(60)}\n## รับงานต่อ\n${`- ${"ก".repeat(900)}\n`.repeat(8)}- งานค้าง`);
  assert.ok(workPosition(teamDir, root).endsWith("- งานค้าง"));
  writeFileSync(chat, Array.from({ length: 30 }, (_, i) => `${typed(`u${i}`, `ผิด ${i} ${"ข".repeat(2000)}`)}\n${edited(`/${"d".repeat(170)}/${i}.css`)}`).join("\n"));
  const text = afterCompact({ transcript_path: chat, cwd: root });
  assert.ok(text.length <= 9500, String(text.length));
  assert.ok(text.includes("งานค้าง"));
}));

test("reads only the end of a big transcript, from a whole line", () => withProject(({ chat }) => {
  writeFileSync(chat, "first line\nsecond line\nthird");
  assert.equal(readTail(chat, 12), "third");
  assert.equal(readTail(chat), "first line\nsecond line\nthird");
}));
