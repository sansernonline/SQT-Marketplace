#!/usr/bin/env node
// pickup.mjs — draft the "รับงานต่อ" (pick-up) card and move closed items to CONTEXT-archive.md
//   node pickup.mjs draft [--root <dir>]
//   node pickup.mjs archive [--context <path to CONTEXT.md>]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_FILES = 15;
const today = () => new Date().toLocaleDateString("sv-SE");   // YYYY-MM-DD in machine local time

// ── draft ───────────────────────────────────────────────────────────────
// pure builder: does not touch the disk · files = null means not a git repo
export function buildCard({ date, branch, files, lastCommit }) {
  let part;
  if (files == null) part = "ไม่ใช่ git";
  else if (!files.length) part = "ไม่มีไฟล์ที่เปลี่ยน";
  else part = files.slice(0, MAX_FILES).join(", ") + (files.length > MAX_FILES ? `, +${files.length - MAX_FILES} more` : "");
  return `- **${date} ${branch ?? "-"} (กำลังทำ):** ${part} · last commit: ${lastCommit || "-"} · ต่อไป: (รอยืนยัน · agent: เขียนงานถัดไป)`;
}

const git = (root, args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

export function draftCard(root = process.cwd()) {
  let inside = false;
  try { inside = git(root, ["rev-parse", "--is-inside-work-tree"]).trim() === "true"; } catch { /* not a git repo */ }
  if (!inside) return buildCard({ date: today(), branch: "-", files: null, lastCommit: "" });
  let branch = "-", lastCommit = "";
  try { branch = git(root, ["rev-parse", "--abbrev-ref", "HEAD"]).trim(); } catch { /* no commit yet */ }
  try { lastCommit = git(root, ["log", "-1", "--format=%s"]).trim(); } catch { /* no commit yet */ }
  // quotepath=off so Thai names come out as they are · rename "a -> b" keeps the new name · strip the quotes git puts around names with spaces
  const files = git(root, ["-c", "core.quotepath=off", "status", "--porcelain"]).split("\n").filter(Boolean)
    .map((l) => l.slice(3).split(" -> ").at(-1).trim().replace(/^"(.*)"$/, "$1"));
  return buildCard({ date: today(), branch, files, lastCommit });
}

// ── archive ─────────────────────────────────────────────────────────────
const isClosed = (head) => {
  const bold = head.match(/\*\*(.*?)\*\*/)?.[1] ?? "";
  // close only a status label in brackets that starts with ปิด/เสร็จ (closed/done), e.g. "(ปิด · …)" "(เสร็จ 2026-11-23)" · the words ปิด/เสร็จ in the middle of a sentence do not count
  // "(ปิดบางส่วน)" (partly closed) and items that still have ติด/ทำอยู่/กำลังทำ (blocked/in progress) stay open (reviewer 2026-11-25)
  if (/ติด|ทำอยู่|กำลังทำ/.test(bold)) return false;
  return /\(\s*(ปิด|เสร็จ)(?!บางส่วน)/.test(bold) || /^-\s+(\*\*)?\(เดิม\)/.test(head);
};

// split "รับงานต่อ" into items: returns the line range of the section and the list of items { start, end, items: [{ from, to, closed }] }
function parseSection(lines) {
  const s = lines.findIndex((l) => /^## รับงานต่อ/.test(l));
  if (s < 0) return null;
  let e = lines.findIndex((l, i) => i > s && /^## /.test(l));
  if (e < 0) e = lines.length;
  const items = [];
  for (let i = s + 1; i < e; i++) {
    if (!/^-\s/.test(lines[i])) continue;
    let to = i + 1;
    while (to < e && /^\s+\S/.test(lines[to])) to++;
    items.push({ from: i, to, closed: isClosed(lines[i]) });
    i = to - 1;
  }
  return { start: s, end: e, items };
}

export function countClosed(text) {
  const sec = parseSection(text.split("\n"));
  return sec ? sec.items.filter((x) => x.closed).length : 0;
}

export function archive(contextPath, date = today()) {
  const lines = readFileSync(contextPath, "utf8").split("\n");
  const sec = parseSection(lines);
  const closed = sec ? sec.items.filter((x) => x.closed) : [];
  if (!closed.length) return { moved: 0, left: sec ? sec.items.length : 0 };
  const moved = closed.flatMap((x) => lines.slice(x.from, x.to));
  const drop = new Set(closed.flatMap((x) => Array.from({ length: x.to - x.from }, (_, k) => x.from + k)));
  // write the archive first · if it cannot be written CONTEXT.md is untouched and no item is lost
  const arch = join(dirname(contextPath), "CONTEXT-archive.md");
  let old = existsSync(arch) ? readFileSync(arch, "utf8") : "";
  if (old && !old.endsWith("\n")) old += "\n";
  const lastHead = old.split("\n").filter((l) => /^## /.test(l)).at(-1);
  const head = lastHead === `## ${date}` ? "" : `${old ? "\n" : ""}## ${date}\n`;
  writeFileSync(arch, `${old}${head}${moved.join("\n")}\n`);
  writeFileSync(contextPath, lines.filter((_, i) => !drop.has(i)).join("\n"));
  return { moved: closed.length, left: sec.items.length - closed.length };
}

// ── CLI ─────────────────────────────────────────────────────────────────
function main(argv) {
  const [cmd, ...rest] = argv;
  const opt = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : undefined; };
  if (cmd === "draft") { console.log(draftCard(resolve(opt("--root") ?? process.cwd()))); return 0; }
  if (cmd === "archive") {
    const given = opt("--context");
    const ctx = given ? resolve(given) : [".claude/superuser/CONTEXT.md", "CONTEXT.md"].map((p) => resolve(p)).find((p) => existsSync(p));
    if (!ctx || !existsSync(ctx)) { console.error("CONTEXT.md not found (use --context <path>)"); return 1; }
    const { moved, left } = archive(ctx);
    console.log(`moved ${moved} items · ${left} items left`);
    return 0;
  }
  console.error("usage: pickup.mjs draft [--root <dir>] | archive [--context <path>]");
  return 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
