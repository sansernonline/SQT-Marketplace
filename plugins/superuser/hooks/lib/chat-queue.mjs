// /chat-queue and /cancel-chat (owner 2026-12-29): see and cut the open requests of every live chat of this project from any chat.
// The hook answers by itself, so no model runs and the chat keeps nothing. It must work from a second session, because Claude Code
// holds a slash command typed during a turn until that turn ends (code.claude.com/docs/en/commands, read 2026-12-29)
import { existsSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { REQ_OPEN, humanRequests, ledgerRead, ledgerWrite, queueCommand, recordRequests, showNumbers, withLedgerLock } from "../superuser-hook.mjs";
import { readJson } from "./util.mjs";

const COMMAND = /^\s*\/(?:superuser:)?(chat-queue|cancel-chat)(?:\s+([\s\S]*))?$/i;
const LIVE_MS = 24 * 36e5, RUNNING_MS = 30 * 6e4, MAX_TEXT = 90;
const LIST_HINT = "ยกเลิกด้วย `/cancel-chat 1-3,5` · ข้ออื่นทำต่อ";

export function chatCommand(text) {
  const m = COMMAND.exec(String(text ?? "").slice(0, 300));
  if (!m) return null;
  return m[1].toLowerCase() === "chat-queue" ? { list: true } : { cancel: queueCommand(`cancel ${m[2] ?? ""}`)?.cancel ?? [] };
}

// Each chat signs in at every message, so a chat in a worktree is found, and a chat of another project is not
const chatsFile = (dir) => join(dir, "chats.json");
const lastUse = (path) => { try { return statSync(path).mtimeMs; } catch { return 0; } };
export function rememberChat(dir, session, transcript, now = Date.now()) {
  withLedgerLock(dir, () => {
    const live = Object.entries(readJson(chatsFile(dir), {}) ?? {}).filter(([, path]) => now - lastUse(path) < LIVE_MS);
    writeFileSync(chatsFile(dir), JSON.stringify({ ...Object.fromEntries(live), [session]: transcript }));
  });
}

// Newest first · a chat known only from the ledger (it has not signed in since the update) counts by its last request
function liveSessions(dir, rows, now) {
  const usedAt = new Map();
  for (const r of rows) usedAt.set(r.session, Math.max(usedAt.get(r.session) ?? 0, Date.parse(r.at) || 0));
  const chats = readJson(chatsFile(dir), {}) ?? {};
  for (const [id, path] of Object.entries(chats)) usedAt.set(id, lastUse(path));
  return [...usedAt].map(([id, at]) => ({ id, path: chats[id], usedAt: at })).filter((s) => s.id && now - s.usedAt < LIVE_MS).sort((a, b) => b.usedAt - a.usedAt);
}

const cancelledFile = (dir, session) => join(dir, `cancelled-${String(session).replace(/[^\w-]/g, "_")}.json`);

function tellSession(dir, session, rows) {
  const file = cancelledFile(dir, session);
  writeFileSync(file, JSON.stringify([...readJson(file, []), ...rows.map(({ id, text }) => ({ id, text }))]));
}

// The chat that was doing the work picks this up at its next tool call or message, once
export function takeCancelled(dir, session) {
  const file = cancelledFile(dir, session);
  if (!existsSync(file)) return "";
  const mine = `${file}.${process.pid}`;
  try { renameSync(file, mine); } catch { return ""; }   // another copy of the hook has it
  const rows = readJson(mine, []);
  unlinkSync(mine);
  if (!rows.length) return "";
  return `Queue (SuperUser): from another chat the user cancelled ${rows.map((r) => `${r.id} "${r.text.slice(0, MAX_TEXT)}"`).join(" · ")} · stop work on these now, workers and background jobs you started for them too · take back only your own unfinished edits that belong to nothing else, and leave what is merged, sent or installed, naming it · go on with the other requests, and name the cancelled ones in the final answer`;
}

export function runChatCommand(dir, { session, now = Date.now() }, command) {
  const reply = withLedgerLock(dir, () => {
    const rows = ledgerRead(dir), sessions = liveSessions(dir, rows, now);
    // A running turn is not in the ledger until it ends → read what was typed there so far
    for (const s of sessions.filter((x) => x.path && x.id !== session && now - x.usedAt < RUNNING_MS))
      for (const r of recordRequests(rows, humanRequests(s.path), { session: s.id, now }).mine) Object.assign(r, { status: "ทำอยู่", peek: true });
    const open = sessions.flatMap((s) => rows.filter((r) => r.session === s.id && REQ_OPEN.includes(r.status)));
    // Numbers of chats long gone must not hold the series up
    for (const r of rows) if (r.shown && !open.includes(r)) { delete r.no; delete r.shown; }
    const list = () => showList(rows, open, sessions, session);
    const answer = command.list ? list() : command.cancel.length ? cancelPicked(dir, open, command.cancel, list) : `ยังไม่ได้ยกเลิกข้อไหน ใส่เลขที่จะยกเลิกด้วย เช่น /cancel-chat 1-3,5\n\n${list()}`;
    ledgerWrite(dir, rows);
    return answer;
  });
  return reply || "อ่านคิวไม่ได้ตอนนี้ เพราะแชทอื่นกำลังเขียนอยู่ · ลองพิมพ์อีกครั้ง";
}

const lineOf = (r) => `${r.no}. ${String(r.text).slice(0, MAX_TEXT)} (${r.id} · ${r.status})`;

function showList(rows, open, sessions, session) {
  showNumbers(rows, open);
  if (!open.length) return "ไม่มีคำขอค้างในแชทของโปรเจกต์นี้";
  const groups = sessions.filter((s) => open.some((r) => r.session === s.id)).map((s) => {
    const time = new Date(s.usedAt).toTimeString().slice(0, 5);
    return `แชท ${s.id.slice(0, 8)}${s.id === session ? " (แชทนี้)" : ""} · ใช้ล่าสุด ${time}\n${open.filter((r) => r.session === s.id).map(lineOf).join("\n")}`;
  });
  return `คำขอที่ยังไม่เสร็จ ${open.length} ข้อ\n\n${groups.join("\n\n")}\n\n${LIST_HINT}`;
}

function cancelPicked(dir, open, picks, list) {
  const isId = (pick) => pick.startsWith("R");
  // Numbers mean the list the person saw · none shown yet → show it, cut nothing
  if (!open.some((r) => r.shown) && picks.some((p) => !isId(p))) return `ยังไม่ได้ยกเลิกข้อไหน เพราะยังไม่เคยแสดงเลข ดูเลขก่อนแล้วสั่งอีกครั้ง\n\n${list()}`;
  const matches = (pick) => open.filter((r) => (isId(pick) ? r.id === pick || r.id.startsWith(`${pick}.`) : r.shown && r.no === Number(pick)));
  const cut = open.filter((r) => picks.some((pick) => matches(pick).includes(r))), unknown = picks.filter((pick) => !matches(pick).length);
  for (const s of new Set(cut.map((r) => r.session))) tellSession(dir, s, cut.filter((r) => r.session === s));
  const cutLines = cut.map((r) => `- ${String(r.text).slice(0, MAX_TEXT)} (${r.id})`);
  for (const r of cut) r.status = "ยกเลิก";
  return [
    cut.length ? `ยกเลิกแล้ว ${cut.length} ข้อ\n${cutLines.join("\n")}\n\nแชทที่ทำอยู่จะหยุดข้อนี้ในขั้นถัดไป · ส่วนที่รวม ส่ง หรือติดตั้งไปแล้วไม่ย้อนให้` : "ไม่ได้ยกเลิกข้อไหน",
    unknown.length ? `ไม่พบในรายการ: ${unknown.join(", ")} (เสร็จไปแล้ว หรือไม่มีเลขนี้)` : "",
    `เหลือ ${open.length - cut.length} ข้อ · ดูด้วย /chat-queue`,
  ].filter(Boolean).join("\n\n");
}
