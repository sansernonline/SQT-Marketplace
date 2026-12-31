// The project's working folder for temporary files, and what a delete command may touch in it
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const HOMES = [".workspace", "_to_delete"];   // the second is its name before 2026-12-31: older projects still hold tasks there

// The hook writes this file only into a .workspace/ it made itself. sweep.mjs looks for the first line:
// without it the folder may be the user's own, so a folder no tracker names is not cleared there
export const MARKER = "# SuperUser work folder: agents keep temporary files here and clear them. This file keeps them out of git.\n*\n";
export function isOurs(root, home) {
  if (home !== HOMES[0]) return true;
  try { return readFileSync(join(root, home, ".gitignore"), "utf8").startsWith(MARKER.split("\n")[0]); } catch { return false; }
}

/** Inside one task of a working folder: never the whole folder, a wildcard over the tasks, or a way back out with .. */
export function isInsideTask(path) {
  const parts = path.replace(/\$\{\w+\}/g, "$").replaceAll("\\", "/").split("/").filter((p) => p && p !== ".");
  const at = parts.findIndex((p) => HOMES.includes(p.toLowerCase())), [task = "", ...rest] = parts.slice(at + 1);
  return at >= 0 && !parts.slice(0, at).some((p) => p.includes("{")) && /^[\p{L}\p{N}_][\p{L}\p{M}\p{N}_ .-]*$/u.test(task)
    && ![task, ...rest].some((p) => p.includes("..") || /^\..*[?*[{]/.test(p));
}

const REDIRECT = /(?:\d|&)?(?:>{1,2}|<(?![<(]))\s*(?:&\d|"[^"]*"|'[^']*'|[^\s;|&"'()<>]+)/y;
const BASH = { gap: /(?:[^\S\n]|\\\r?\n)+/y, piece: /"((?:\\[^]|[^"\\])*)"|'([^']*)'|((?:\\[^]|[^\s;|&()<>"'\\])+)/y };
const POWERSHELL = { gap: /(?:[^\S\n]|,\s*|`\r?\n)+/y, piece: /"([^"]*)"|'([^']*)'|([^\s,;|&(){}<>"'`]+)/y };
const MAX_DELETES = 200, MAX_HEREDOCS = 1000;   // a command past these would take seconds to read
const PROJECT_ROOT = /^\$\((?:pwd|git rev-parse --show-toplevel)\)(?=\/)/;   // the two common ways to write it
const TAKES_VALUE = /^-(?:ErrorAction|EA|WarningAction|WA)$/i;
const unescapeQuoted = (text) => text.replace(/\\(["\\$`])/g, "$1");

/** Where the quoted texts of a command are · one never closed runs to the end · comments and heredoc bodies are skipped, their quote marks open nothing */
function quotesIn(cmd) {
  const TOKEN = /\\[^]|"(?:\\[^]|[^"\\])*"?|'[^']*'?|<<<|<<(?:-[ \t]*\\?(['"]?)([\w.-]+)\1[^\n]*\n(?:[^]*?\n)??\t*\2|[ \t]*\\?(['"]?)([\w.-]+)\3[^\n]*\n(?:[^]*?\n)??\4)(?=\r?\n|$)|(?<!\S)#[^\n]*|[^]/g;
  return [...cmd.matchAll(TOKEN)].filter((m) => /^["']/.test(m[0])).map((m) => ({ start: m.index, end: m.index + m[0].length, mark: m[0][0], isClosed: m[0].length > 1 && m[0].endsWith(m[0][0]) }));
}

/** What a delete command names, read from the text after it · null = something here cannot be read, such as $(...) */
function targetsIn(text, isBash) {
  const { gap, piece } = isBash ? BASH : POWERSHELL, targets = [];
  let at = 0, flagsEnded = false;
  const take = (re) => { re.lastIndex = at; const m = re.exec(text); if (m) at = re.lastIndex; return m; };
  const word = () => {
    let value = "", isQuoted = false;
    for (let m, first = true; (m = take(piece)); first = false) {
      if (m[3] === undefined && first) isQuoted = true;
      value += isBash ? (m[1] !== undefined ? unescapeQuoted(m[1]) : m[2] ?? m[3].replace(/\\([^])/g, "$1")) : m[1] ?? m[2] ?? m[3];
    }
    return { value: value.replace(PROJECT_ROOT, "$"), isQuoted };
  };
  for (;;) {
    const isListOpen = take(gap)?.[0].includes(",");   // PowerShell: the list goes on after its last comma
    if (isListOpen && text[at] === "#") return null;
    if (at >= text.length || /[;|)\n#]/.test(text[at]) || (!isBash && text[at] === "}") || (text[at] === "&" && text[at + 1] !== ">")) return targets;
    if (take(REDIRECT)) continue;
    const start = at, { value, isQuoted } = word();
    if (at === start || /\$\(|`/.test(value) || text[at] === "(") return null;
    if (isBash && value === "--") { flagsEnded = true; continue; }
    if (isQuoted || flagsEnded || !value.startsWith("-")) targets.push(value);
    else if (!isBash && TAKES_VALUE.test(value)) { take(gap); word(); }
    else if (!isBash && /^-(?:Literal)?Path:./i.test(value)) targets.push(value.slice(value.indexOf(":") + 1));
  }
}

/** Every delete command the rule finds names only things inside a task · one that cannot be read = no */
export function deletesOnlyInTasks(cmd, rule) {
  const found = [...cmd.matchAll(new RegExp(rule, "gi"))];
  if (!found.length || found.length > MAX_DELETES || cmd.split("<<").length > MAX_HEREDOCS) return false;
  const quotes = quotesIn(cmd);
  return found.every((m) => {
    if (/\bxargs\b(?:[^;|&\n]|\\\r?\n)*$/.test(cmd.slice(0, m.index))) return false;   // xargs adds targets of its own
    let text = cmd.slice(m.index + m[0].length);
    const quote = quotes.find((q) => q.start < m.index && m.index < q.end);
    if (quote) {   // bash -c "rm ..." · text glued on after the closing mark still belongs to the command
      if (!quote.isClosed || /[^\s;|&)<>]/.test(cmd[quote.end] ?? "")) return false;
      text = cmd.slice(m.index + m[0].length, quote.end - 1);
      if (quote.mark === '"') text = unescapeQuoted(text);
    }
    const targets = targetsIn(text, /^rm\b/i.test(m[0]));
    return targets?.length > 0 && targets.every(isInsideTask);
  });
}
