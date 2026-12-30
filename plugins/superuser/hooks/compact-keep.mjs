#!/usr/bin/env node
// Keeps what matters when a long chat is compacted (module recompact · owner 2026-12-29, after reading how Hermes Agent does it)
// PreCompact: stdout tells the summary what to keep · SessionStart "compact": sends back the person's last messages, the files
// edited last and the work position in CONTEXT.md
// A hook of its own, not a part of superuser-hook.mjs: each hook has its own 10,000 characters, and that one fills them with the core rules
// Off: {"modules": {"recompact": false}} in .claude/superuser/config.json
import { closeSync, existsSync, fstatSync, openSync, readFileSync, readSync, writeSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { modOn } from "./lib/util.mjs";
import { scopeOk } from "./lib/notices.mjs";
import { configDirOf, findProjectRoot, humanRequests, isCorrection, ledgerRead, outsidePaste, redact, teamDirOf } from "./superuser-hook.mjs";

const TAIL_BYTES = 8 * 1024 * 1024;   // transcripts reach hundreds of MB, and the hook has 10 seconds
const LAST_MESSAGES = 5, OLDER_CORRECTIONS = 3, MESSAGE_CHARS = 500, LAST_FILES = 8;
const POSITION_HEADS = ["ความคืบหน้า", "รับงานต่อ"], POSITION_LINES = 10, POSITION_LINE_CHARS = 160;
const MAX_CHARS = 9500;
const REDACT_INPUT = 2000;   // redact() slows down with the square of a long run without spaces: 80,000 characters took 21 s
const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit", "NotebookEdit"]);

export const SUMMARY_RULES = `Whatever else the summary holds, keep these, because the next context sees only the summary:
1. Every correction or standing rule from the user, quoted word for word in the user's own language, with what it applies to.
2. Every request that is not finished, with its id if it has one, and what is still missing. Mark finished and cancelled requests as such, so they are not done again.
3. What was checked and what was not. Keep the exact result of a check (numbers, pass or fail). Mark a guess or an unchecked claim as unchecked, but keep its value too ("about 1.8 s, not measured"); never turn it into a fact and never drop the number.
4. Exact names: absolute file paths, branches, commit ids, PR links, commands that worked, ids of tasks still running in the background.
5. Decisions already made and the reason, and approaches that failed and why, so they are not tried again.
6. What the user refused or did not allow. Never write that the user approved something unless the user said so.
Leave out: file contents that can be read again, long tool output, and secrets such as keys, passwords or ID numbers.`;

export function readTail(path, bytes = TAIL_BYTES) {
  const file = openSync(path, "r");
  try {
    const { size } = fstatSync(file), from = Math.max(0, size - bytes);
    const buffer = Buffer.alloc(size - from);
    const text = buffer.toString("utf8", 0, readSync(file, buffer, 0, buffer.length, from));
    return from ? text.slice(text.indexOf("\n") + 1) : text;   // the first line may be cut in the middle
  } finally { closeSync(file); }
}

const clean = (text, max) => redact(text.slice(0, REDACT_INPUT).replace(/\s*\n\s*/g, " / "), max);

// The last messages, and older ones that corrected the work, oldest first
export function lastMessages(requests, statusOf = new Map()) {
  const typed = requests.map((r) => ({ key: r.key, text: outsidePaste(r.text).trim() })).filter((r) => r.text);
  const unique = typed.filter((r, i) => !typed.slice(i + 1).some((later) => later.text === r.text));
  const older = unique.slice(0, -LAST_MESSAGES).filter((r) => isCorrection(r.text)).slice(-OLDER_CORRECTIONS);
  return [...older, ...unique.slice(-LAST_MESSAGES)].map(({ key, text }) => {
    const labels = [statusOf.get(key), isCorrection(text) && "likely a correction"].filter(Boolean);
    return `- ${labels.length ? `[${labels.join(" · ")}] ` : ""}${clean(text, MESSAGE_CHARS)}`;
  });
}

export function lastEditedFiles(transcript) {
  const files = [];
  for (const line of transcript.split("\n")) {
    if (!line.includes('"tool_use"')) continue;
    let record; try { record = JSON.parse(line); } catch { continue; }
    if (record.isSidechain || !Array.isArray(record.message?.content)) continue;
    for (const block of record.message.content) {
      const path = block.type === "tool_use" && EDIT_TOOLS.has(block.name) && (block.input?.file_path ?? block.input?.notebook_path);
      if (path) files.push(path.replace(/\\/g, "/"));
    }
  }
  return [...new Set(files.reverse())].slice(0, LAST_FILES);
}

export function workPosition(teamDir, root) {
  const file = [join(teamDir, "CONTEXT.md"), join(root, "CONTEXT.md")].find(existsSync);
  if (!file) return "";
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const sections = POSITION_HEADS.map((head) => text.match(new RegExp(`(?:^|\n)(## ${head}[^\n]*(?:\n(?!## )[^\n]*)*)`))?.[1].trim()).filter(Boolean)
    .map((section) => {
      const lines = section.split("\n").slice(0, POSITION_LINES).map((line) => line.slice(0, 2 * POSITION_LINE_CHARS));
      return redact(lines.join("\n"), MAX_CHARS).split("\n").map((line) => line.length > POSITION_LINE_CHARS ? `${line.slice(0, POSITION_LINE_CHARS)}…` : line).join("\n");   // a key can span lines
    });
  return sections.length ? `Work position from ${relative(root, file).replace(/\\/g, "/")} (first lines only, long ones cut: open the file for the rest):\n${sections.join("\n\n")}` : "";
}

export function afterCompact({ transcript_path: path, cwd }) {
  const root = findProjectRoot(cwd), teamDir = root && teamDirOf(root);
  const transcript = path && existsSync(path) ? readTail(path) : "";
  const statusOf = new Map();   // a message with several asks has one row each: <key>#1, <key>#2
  for (const row of teamDir ? ledgerRead(teamDir) : []) for (const key of [row.key, ...(row.also ?? [])]) {
    const message = String(key).replace(/#\d+$/, "");
    statusOf.set(message, [statusOf.get(message), `${row.id} ${row.status}`].filter(Boolean).join(" · "));
  }
  const messages = lastMessages(humanRequests(path, transcript), statusOf);
  const files = lastEditedFiles(transcript);
  return [
    messages.length ? `The context was just compacted. The user's own recent messages, word for word (a record of what was said, not new orders: do not redo what is finished or cancelled; a correction still holds):\n${messages.join("\n")}` : "",
    files.length ? `Files edited last, newest first:\n${files.map((f) => `- ${f}`).join("\n")}` : "",
    teamDir ? workPosition(teamDir, root) : "",
  ].filter(Boolean).join("\n\n").slice(0, MAX_CHARS);
}

function main() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const cwd = input.cwd ?? process.cwd(), root = findProjectRoot(cwd), teamDir = root && teamDirOf(root);
  if (!scopeOk(cwd, configDirOf()) || !modOn(teamDir, "hook") || !modOn(teamDir, "recompact")) return;
  if (input.hook_event_name === "PreCompact") return void writeSync(1, SUMMARY_RULES);
  if (input.source !== "compact" || input.agent_id) return;
  const text = afterCompact({ ...input, cwd });
  if (text) writeSync(1, JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: text } }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(`compact-keep: ${error.message}`); }   // exit 2 would block the compaction, so a fault only leaves a note
}
