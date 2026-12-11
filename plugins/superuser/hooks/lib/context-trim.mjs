// ── context_trim: keep CONTEXT.md short at SessionStart (owner 2026-12-11) ──
// The decision table keeps its newest KEEP_DECISIONS rows; older ones move to HISTORY.md "การตัดสินใจเก่า", newest first.
// Progress rows whose status starts with "เสร็จ" and whose last date is over DONE_DAYS old move to CONTEXT-archive.md.
// "รับงานต่อ" and every other section are never touched. Rows move, never vanish: the target file is written first.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const KEEP_DECISIONS = 20, DONE_DAYS = 14, MAX_LINES = 150;
const DATE = /\b(\d{4}-\d{2}-\d{2})\b/g;
const isRow = (l) => /^\s*\|/.test(l) && !/^\s*\|[\s|:-]+\|\s*$/.test(l);
const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const lastDate = (s) => [...String(s).matchAll(DATE)].map((m) => m[1]).sort().pop() ?? "";

// The table under "## <title>": { head: [header, separator] line numbers, rows: [line numbers] }
function tableOf(lines, title) {
  const h = lines.findIndex((l) => l.startsWith(`## ${title}`));
  if (h < 0) return null;
  let i = h + 1;
  while (i < lines.length && !/^\s*\|/.test(lines[i]) && !lines[i].startsWith("## ")) i++;
  if (i + 1 >= lines.length || !/^\s*\|/.test(lines[i]) || !/^\s*\|[\s|:-]+\|\s*$/.test(lines[i + 1])) return null;
  const rows = [];
  for (let k = i + 2; k < lines.length && /^\s*\|/.test(lines[k]); k++) if (isRow(lines[k])) rows.push(k);
  return { header: lines[i], sep: lines[i + 1], at: i + 2, rows };
}

// Put rows (newest first) right under the header of "## <title>" in file, or add that section at the end
function addRows(file, title, header, sep, rows, nl) {
  const text = existsSync(file) ? readFileSync(file, "utf8") : "";
  if (text) nl = text.includes("\r\n") ? "\r\n" : "\n";               // keep the target file's own line ends
  const lines = text ? text.split(/\r?\n/) : [];
  const t = tableOf(lines, title);
  if (t) {
    const at = t.at;
    lines.splice(at, 0, ...rows);
  } else {
    if (lines.length && lines[lines.length - 1] !== "") lines.push("");
    lines.push(`## ${title}`, "", header, sep, ...rows, "");
  }
  writeFileSync(file, lines.join(nl));
}

export function trimContext(teamDir, { now = new Date(), keep = KEEP_DECISIONS, doneDays = DONE_DAYS, maxLines = MAX_LINES } = {}) {
  const file = join(teamDir, "CONTEXT.md");
  if (!existsSync(file)) return "";
  const text = readFileSync(file, "utf8"), nl = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/), drop = new Set(), said = [];

  const dec = tableOf(lines, "การตัดสินใจ");
  if (dec && dec.rows.length > keep) {
    const dated = dec.rows.map((k, n) => ({ k, n, d: lastDate(cells(lines[k])[0]) || lastDate(lines[k]) }));
    const desc = dated[0].d > dated[dated.length - 1].d;              // newest-first table → a lower line on the same day is newer
    const byAge = dated.sort((a, b) => a.d.localeCompare(b.d) || (desc ? b.n - a.n : a.n - b.n));
    const old = byAge.slice(0, dec.rows.length - keep).reverse();    // newest of the old first
    addRows(join(teamDir, "HISTORY.md"), "การตัดสินใจเก่า", dec.header, dec.sep, old.map((r) => lines[r.k]), nl);
    old.forEach((r) => drop.add(r.k));
    said.push(`${old.length} decision row(s) → HISTORY.md`);
  }

  const prog = tableOf(lines, "ความคืบหน้า");
  if (prog) {
    const cut = new Date(now.getTime() - doneDays * 864e5).toISOString().slice(0, 10);
    const done = prog.rows.filter((k) => { const c = cells(lines[k]); const d = lastDate(lines[k]); return /^เสร็จ/.test(c[1] ?? "") && d && d < cut; });
    if (done.length) {
      const day = now.toISOString().slice(0, 10);
      addRows(join(teamDir, "CONTEXT-archive.md"), `ความคืบหน้าเก่า (ย้ายอัตโนมัติ ${day})`, prog.header, prog.sep, done.map((k) => lines[k]), nl);
      done.forEach((k) => drop.add(k));
      said.push(`${done.length} finished progress row(s) older than ${doneDays} days → CONTEXT-archive.md`);
    }
  }

  const kept = drop.size ? lines.filter((_, k) => !drop.has(k)) : lines;
  if (drop.size) writeFileSync(file, kept.join(nl));
  const over = kept.length > maxLines
    ? `CONTEXT.md still has ${kept.length} lines (over ${maxLines}) — move finished items of "รับงานต่อ" to CONTEXT-archive.md and keep the section to what the next session needs` : "";
  const moved = said.length ? `moved ${said.join(" · ")} (rows moved, nothing deleted)` : "";
  return moved || over ? `Context trim (SuperUser): ${[moved, over].filter(Boolean).join(" · ")}` : "";
}
