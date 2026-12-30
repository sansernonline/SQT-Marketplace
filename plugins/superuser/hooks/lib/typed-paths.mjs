// Paths the person typed in a message (owner 2026-12-29: "อยากให้เวลาพิมพ์แล้วส่ง path ให้ allow ให้อัตโนมัติ").
// Naming a file or folder counts as leave to edit it with the edit tools for the rest of that chat; lib/permit.mjs reads this list.
// Shell commands there still ask: too many of them can reach another place or run code
// Only the person's own typing counts: a path inside a paste, a worker report or a notice grants nothing
import { realpathSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, parse, resolve } from "node:path";
import { readJson, writeAtomic } from "./util.mjs";

const MAX_PATHS = 40;
const isWindows = process.platform === "win32";
// A slash or ~ opens a path only after a space, quote or bracket, so "งาน/x" and "(old)/src" stay part of the path they sit in
const START = isWindows
  ? /(?<![A-Za-z0-9\\/])[A-Za-z]:[\\/]|(?<=^|[\s"'`“‘(<[*])(?:~[\\/]|\/[a-z]\/)/gim
  : /(?<=^|[\s"'`“‘(<[*])(?:~\/|\/(?=[^\s/]))/gm;
const NAME_GOES_ON = /^[A-Za-z0-9&(_+-]/;
const CLOSING = { '"': '"', "'": "'", "`": "`", "“": "”", "‘": "’" };
const SYSTEM = isWindows
  ? /^[a-z]:\/(windows|program files( \(x86\))?|programdata|\$recycle\.bin|system volume information)(\/|$)|\/appdata(\/|$)/i
  : /^\/(etc|usr|bin|sbin|var|lib|lib64|opt|boot|dev|proc|sys|run|root|System|Library|private)(\/|$)/;

const slashed = (path) => path.replace(/\\/g, "/");
const kindOnDisk = (path) => { try { return statSync(path).isDirectory() ? "dir" : "file"; } catch { return null; } };

// Git Bash writes C:/x as /c/x
const nativePath = (path) => (isWindows ? path.replace(/^\/([a-z])(\/|$)/i, (_, drive) => `${drive.toUpperCase()}:/`) : path);

// Where a path really leads: links, junctions and short names (PROGRA~1) resolved, for a new file by its nearest existing folder
export function realPath(path) {
  try { return realpathSync.native(path); } catch { /* not there yet */ }
  const parent = dirname(path);
  return parent === path ? path : join(realPath(parent), basename(path));
}

// A drive, the home folder or anything above it, a dot folder (.ssh, .claude) and system folders are never opened by naming them
function isTooBroad(path, home) {
  const p = slashed(path), h = slashed(resolve(home)) + "/";
  return parse(path).root === path || h.toLowerCase().startsWith(p.toLowerCase().replace(/\/?$/, "/")) || SYSTEM.test(p) || p.split("/").some((part) => part.startsWith("."));
}

// A path named to be left alone grants nothing. In doubt it counts as forbidden: the cost is one question, not a wrong edit
const FORBIDS = new RegExp([
  "ห้าม|อย่า(?!ง)|งด|ละเว้น|ยกเว้น|ไม่(ต้อง|ให้|ควร|เอา|อยาก|แก้|แตะ|ยุ่ง|เปลี่ยน|ลบ|เขียน)|(ดู|อ่าน)(อย่างเดียว|เท่านั้น|เฉยๆ|เฉย ๆ)|แค่(ดู|อ่าน)|ข้าม",
  String.raw`\b(do|must|should|may|shall|please|ought)( not|n['’]?t)\b|\bdont\b|\b(can|could)( ?not|n['’]?t) (be |edit|change|touch|modify|write|delete)`,
  String.raw`\b(never|not to|no (changes|edits)|as is|except|avoid|ignore|skip|hands off|off[- ]limits|read[- ]?only|(only|just) (read|look)|(read|look) only)\b|\bleave\b.*\b(alone|as is|as it is|untouched|unchanged)\b|\bwithout (touching|changing|editing|modifying)\b`,
].join("|"), "i");
// These hold a forbidding word but give leave: "ไม่ต้องถาม แก้ได้เลย" · "อย่าลืมแก้"
const NOT_FORBIDS = /ไม่ต้อง(มา)?(ถาม|ขอ|รอ|ยืนยัน|กังวล|ห่วง|เกรงใจ)|อย่าลืม|\b(do not|don['’]?t) (forget|ask|wait|worry|hesitate)\b/gi;
const forbids = (line) => FORBIDS.test(line.replace(NOT_FORBIDS, " "));
const FILE_NAME = /[\w-]+\.[a-z]\w{0,4}\b/i;
const namesPath = (line) => line.match(START) !== null;
// Two lines speak for others: one that ends with ":" for the lines under it, one that names no path for its whole paragraph
function splitForbidden(text) {
  const parts = { allowed: [], forbidden: [] };
  let opensNext = false;   // "ห้ามแก้:" then an empty line, then the list
  for (const paragraph of String(text ?? "").replaceAll("\r", "").split(/\n[ \t]*\n/)) {
    const lines = paragraph.split("\n");
    let carries = opensNext || lines.some((line) => forbids(line) && !namesPath(line));
    for (const line of lines) {
      const isForbidden = carries || forbids(line);
      if (isForbidden && /:\s*$/.test(line)) carries = true;
      parts[isForbidden ? "forbidden" : "allowed"].push(line);
    }
    opensNext = forbids(lines.at(-1)) && /:\s*$/.test(lines.at(-1));
  }
  return [parts.allowed.join("\n"), parts.forbidden.join("\n")];
}
const overlaps = (a, b) => [[a, b], [b, a]].some(([x, y]) => `${slashed(x)}/`.toLowerCase().startsWith(`${slashed(y)}/`.toLowerCase()));

/** [{ path, isDir }] · an unquoted path may hold spaces, so the longest part of the line that exists wins */
export function typedPaths(text, options = {}) {
  const [allowed, forbidden] = splitForbidden(text), refused = pathsIn(forbidden, options);
  return pathsIn(allowed, options).filter((entry) => !refused.some((r) => overlaps(entry.path, r.path)));
}

function pathsIn(text, { kind = kindOnDisk, home = homedir(), real = realPath } = {}) {
  const raw = String(text ?? "").replace(/\bhttps?:\/\/\S+/g, " "), found = new Map();
  const starts = [...raw.matchAll(START)].map((m) => m.index);
  const read = (written, mayBeNew = false) => {
    const path = resolve(nativePath(written.replace(/^~(?=[\\/])/, home)));
    const type = kind(path) ?? (mayBeNew && kind(dirname(path)) === "dir" ? "file" : null);
    return type && { path: real(path), isDir: type === "dir" };
  };
  const add = (entry) => { if (entry && !isTooBroad(entry.path, home)) found.set(entry.path, entry); };
  starts.forEach((at, i) => {
    const closing = CLOSING[raw[at - 1]];
    const line = raw.slice(at, starts[i + 1]).split("\n")[0];
    if (closing && line.includes(closing)) { add(read(line.slice(0, line.indexOf(closing)), true)); return; }
    // Thai words may follow a path with no space
    const ends = [...line.matchAll(/\s+|$|(?<=[\x21-\x7e])(?=[ก-๙])/g)].map((m) => m.index).reverse();
    for (const end of ends) {
      const rest = line.slice(end).trim();
      if (/[\\/]/.test(rest)) return;   // still the same path: a shorter part would be another folder
      const part = line.slice(0, end).trim();
      const entry = read(part) || read(part.replace(/(:\d+)*[)\]>}*"'`”’,.;:!?]*$/, ""));
      if (!entry) continue;
      if (!entry.isDir || !NAME_GOES_ON.test(rest)) add(entry);   // "my proj": the next word may belong to the name, so "my" is not opened
      return;
    }
    const first = line.split(/\s/)[0];
    if (!NAME_GOES_ON.test(line.slice(first.length).trim())) add(read(first, true));
  });
  return [...found.values()];
}

// Kept outside the project, so the edit tools and shell commands that would add a path ask first (a script the agent runs still could)
const listFile = (configDir, session) => join(configDir, "superuser", "typed-paths", `${String(session).replace(/[^\w-]/g, "_")}.json`);
export const readTypedPaths = (configDir, session) => readJson(listFile(configDir, session), []).filter((entry) => !isTooBroad(entry.path, homedir()));
export function rememberTypedPaths(configDir, session, text) {
  const [, forbidden] = splitForbidden(text), fresh = typedPaths(text), refused = pathsIn(forbidden);
  // "อย่าแก้ config.json" does not say which folder it is in: every earlier leave ends
  const isUnclear = forbidden.split("\n").some((line) => forbids(line) && !namesPath(line) && FILE_NAME.test(line));
  if (!session || !(fresh.length || refused.length || isUnclear)) return;
  const earlier = isUnclear ? [] : readTypedPaths(configDir, session).filter((entry) => !refused.some((r) => overlaps(entry.path, r.path)));   // "leave it alone" also takes back an earlier leave
  const paths = new Map([...earlier, ...fresh].map((entry) => [entry.path, entry]));
  writeAtomic(listFile(configDir, session), JSON.stringify([...paths.values()].slice(-MAX_PATHS)));
}
