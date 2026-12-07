#!/usr/bin/env node
// pickup.mjs — draft the "รับงานต่อ" (pick-up) card and move closed items to CONTEXT-archive.md
//   node pickup.mjs draft [--root <dir>]
//   node pickup.mjs archive [--context <path to CONTEXT.md>]
//   node pickup.mjs decisions [--context <path>] [--keep 20] [--dry-run]   (old decision rows -> HISTORY.md)
//   node pickup.mjs old --before YYYY-MM-DD [--context <path>] [--dry-run] (old pickup items -> CONTEXT-archive.md)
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

// ── decisions / old: move text out of CONTEXT.md without deleting any ───
const readKeepEol = (p) => { const t = readFileSync(p, "utf8"); const eol = t.includes("\r\n") ? "\r\n" : "\n"; return { lines: t.split(eol), eol }; };
const sectionRange = (lines, test) => {
  const a = lines.findIndex(test);
  if (a < 0) return null;
  const b = lines.findIndex((l, i) => i > a && /^## /.test(l));
  return { a, b: b < 0 ? lines.length : b };
};
const NEWEST_FIRST = (x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : x.i - y.i);   // date desc · same date keeps file order
const DECISION_HEAD = ["| วันที่ | เลือก | ไม่เลือก | เพราะ |", "|---|---|---|---|"];

export function decisions(contextPath, keep = 20, date = today(), dryRun = false) {
  const { lines, eol } = readKeepEol(contextPath);
  const sec = sectionRange(lines, (l) => l.startsWith("## การตัดสินใจ") && !l.startsWith("## การตัดสินใจเก่า"));
  const rows = [];
  if (sec) for (let i = sec.a + 1; i < sec.b; i++) if (lines[i].startsWith("| 20")) rows.push({ i, date: lines[i].slice(2, 12), line: lines[i] });
  const movedRows = [...rows].sort(NEWEST_FIRST).slice(keep).sort(NEWEST_FIRST);
  if (!movedRows.length || dryRun) return { moved: movedRows.length, kept: rows.length - movedRows.length };
  // write HISTORY.md first · if it cannot be written CONTEXT.md is untouched and no row is lost
  const hisPath = join(dirname(contextPath), "HISTORY.md");
  const his = existsSync(hisPath) ? readKeepEol(hisPath) : { lines: [], eol };
  const hs = sectionRange(his.lines, (l) => l.startsWith("## การตัดสินใจเก่า"));
  const moved = movedRows.map((r) => r.line);
  if (!hs) {
    if (his.lines.length && his.lines.at(-1) !== "") his.lines.push("");
    his.lines.push("## การตัดสินใจเก่า", "", ...DECISION_HEAD, ...moved, "");
  } else {
    const sep = his.lines.findIndex((l, i) => i > hs.a && i < hs.b && /^\|\s*-{3}/.test(l));
    if (sep >= 0) his.lines.splice(sep + 1, 0, ...moved);
    else his.lines.splice(hs.a + 1, 0, "", ...DECISION_HEAD, ...moved);
  }
  writeFileSync(hisPath, his.lines.join(his.eol));
  const drop = new Set(movedRows.map((r) => r.i));
  const out = lines.filter((l, i) => !drop.has(i) && !DECISION_NOTE.test(l));
  const h = out.findIndex((l) => l.startsWith("## การตัดสินใจ") && !l.startsWith("## การตัดสินใจเก่า"));
  const note = `การตัดสินใจเกิน ${keep} แถวย้ายไป \`HISTORY.md\` หัวข้อ "การตัดสินใจเก่า" (ย้าย ${moved.length} แถว ${date})`;
  out.splice(h + 1, 0, note, ...(out[h + 1] === "" ? [] : [""]));
  writeFileSync(contextPath, out.join(eol));
  return { moved: moved.length, kept: rows.length - moved.length };
}

const OLD_NOTE = /^- 20\d\d-\d\d-\d\d · รายการก่อน .* ย้ายไป `CONTEXT-archive\.md` หัวข้อ "รับงานต่อเก่า"/;
const DECISION_NOTE = /^การตัดสินใจเกิน \d+ แถวย้ายไป `HISTORY\.md`/;

export function oldPickup(contextPath, before, date = today(), dryRun = false) {
  const { lines, eol } = readKeepEol(contextPath);
  const sec = parseSection(lines);
  // the notice line this command writes also starts with a date · it mentions CONTEXT-archive.md and is never moved
  // an item still open (ทำอยู่ · ติด · กำลังทำ · ค้างอยู่ · รอ…) stays however old it is: moving it would drop work from
  // the pickup card (reviewer 2026-12-07) · `(รอยืนยัน · ผู้ใช้: …)` is the usual open tag · รอบ · รอง · รอด · รอย and a รอ inside
  // a word (กรอก · ปรอท) are other words; a few extra keeps (รอก) only leave an item in place, which loses nothing
  const isOpen = (x) => /ทำอยู่|ติด(?!ตั้ง|ต่อ|ตาม)|กำลังทำ|ค้างอยู่|ยังไม่เสร็จ|รอยืนยัน|(?<![ก-ฮ])รอ(?![บงดย])/.test(lines.slice(x.from, x.to).join(" ")) && !isClosed(lines[x.from]);
  const dated = sec ? sec.items.filter((x) => /^- 20\d\d-\d\d-\d\d/.test(lines[x.from]) && lines[x.from].slice(2, 12) < before && !lines[x.from].includes("CONTEXT-archive.md")) : [];
  const hit = dated.filter((x) => !isOpen(x)), keptOpen = dated.length - hit.length;
  if (!hit.length || dryRun) return { moved: hit.length, keptOpen };
  const moved = hit.flatMap((x) => lines.slice(x.from, x.to));
  const arch = join(dirname(contextPath), "CONTEXT-archive.md");
  const a = existsSync(arch) ? readKeepEol(arch) : { lines: [], eol };
  const at = a.lines[0]?.startsWith("# ") ? (a.lines[1] === "" ? 2 : 1) : 0;   // newest section first, under the file's title
  a.lines.splice(at, 0, `## รับงานต่อเก่า (ย้ายจาก CONTEXT.md ${date} · ก่อน ${before})`, ...moved, "");
  writeFileSync(arch, a.lines.join(a.eol));   // archive first · a failure leaves CONTEXT.md untouched
  const drop = new Set(hit.flatMap((x) => Array.from({ length: x.to - x.from }, (_, k) => x.from + k)));
  // one notice line, not one per run: an earlier one is replaced (reviewer 2026-12-07)
  const out = lines.filter((l, i) => !drop.has(i) && !OLD_NOTE.test(l));
  const h = out.findIndex((l) => /^## รับงานต่อ/.test(l));
  out.splice(h + 1, 0, `- ${date} · รายการก่อน ${before} (${hit.length} รายการ) ย้ายไป \`CONTEXT-archive.md\` หัวข้อ "รับงานต่อเก่า" แล้ว ตรวจกับของจริงก่อนหยิบมาทำ`);
  writeFileSync(contextPath, out.join(eol));
  return { moved: hit.length, keptOpen };
}

// ── CLI ─────────────────────────────────────────────────────────────────
function main(argv) {
  const [cmd, ...rest] = argv;
  const opt = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : undefined; };
  if (cmd === "draft") { console.log(draftCard(resolve(opt("--root") ?? process.cwd()))); return 0; }
  if (["archive", "decisions", "old"].includes(cmd)) {
    const given = opt("--context");
    const ctx = given ? resolve(given) : [".claude/superuser/CONTEXT.md", "CONTEXT.md"].map((p) => resolve(p)).find((p) => existsSync(p));
    if (!ctx || !existsSync(ctx)) { console.error("CONTEXT.md not found (use --context <path>)"); return 1; }
    const dry = rest.includes("--dry-run");
    if (cmd === "decisions") {
      const keep = opt("--keep") === undefined ? 20 : Number(opt("--keep"));
      if (!Number.isInteger(keep) || keep < 0) { console.error("--keep must be a whole number"); return 1; }
      const { moved, kept } = decisions(ctx, keep, today(), dry);
      console.log(`${dry ? "dry-run: would move" : "moved"} ${moved} decision rows · ${kept} rows kept`);
      return 0;
    }
    if (cmd === "old") {
      const before = opt("--before");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(before ?? "")) { console.error("--before YYYY-MM-DD is required"); return 1; }
      const { moved, keptOpen } = oldPickup(ctx, before, today(), dry);
      console.log(`${dry ? "dry-run: would move" : "moved"} ${moved} items older than ${before}${keptOpen ? ` · ${keptOpen} older items kept because they are still open` : ""}`);
      return 0;
    }
    const { moved, left } = archive(ctx);
    console.log(`moved ${moved} items · ${left} items left`);
    return 0;
  }
  console.error("usage: pickup.mjs draft [--root <dir>] | archive [--context <path>] | decisions [--context <path>] [--keep 20] [--dry-run] | old --before YYYY-MM-DD [--context <path>] [--dry-run]");
  return 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
