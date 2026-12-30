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
export const nativePath = (path) => (isWindows ? path.replace(/^\/([a-z])(\/|$)/i, (_, drive) => `${drive.toUpperCase()}:/`) : path);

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

// Any word that says no makes the paths named with it forbidden, unless a phrase below shows it is about something else.
// People forbid in more ways than a list can hold, so this side is wide and the exceptions are narrow: a mistake costs one question, not a wrong edit
const SAYS_STOP = [   // an order to keep off
  "ห้าม|อย่า(?!ง)|งด|(?<!วัน)หยุด|เลิก|เว้น|เลี่ยง|(ทิ้ง|ปล่อย|เก็บ)(มัน)?ไว้|(ดู|อ่าน)(อย่างเดียว|เท่านั้น|เฉยๆ|เฉย ๆ)|แค่(ดู|อ่าน)|(ถาม|ขอ|บอก)(ผม|ฉัน|เรา|พี่)?ก่อน|พักไว้|(ไว้|รอ|เดี๋ยว)ก่อน|พอแล้ว|ไม่อนุญาต|ไว้(ทีหลัง|คราวหน้า|วันหลัง)|ไม่(ต้อง|เอา|ให้)[^\\n]{0,20}แล้ว|(ผม|ฉัน|เรา|พี่|หนู|เดี๋ยว)[^\\n]{0,12}(ทำ|แก้|จัดการ)เอง",
  String.raw`\b(do|must|should|shall|may|can)( not|n['’]?t)\b|\bcannot\b|\b(can|sha)n?['’]?t\b|\b(never|leave|leaving|stop|avoid|refrain|hands[- ]off|no (more|need)|not (that|this|those|these)|myself|later|wait|hold (off|on)|cancel|off[- ]limits|(read|view)[- ]?only|(only|just) (read|look)|(read|look) only|ask (me )?(first|before))\b`,
].join("|");
const SAYS_NO = [     // any other word that says no or sets something apart
  "ไม่|นอกจาก|คง(ไว้|เดิม|สภาพ)|เหมือนเดิม|ข้าม|(ทำ|แก้|จัดการ)เอง",
  String.raw`\b(no|not|nor|none|nothing|without|keep|except|exclud\w+|but|other than|apart from|besides|ignore|skip|stay|remain|freeze|preserve|for reference|unchanged|untouched|unmodified|frozen|locked|as[- ]is)\b|n['’]t\b|\b(do|does|did|is|are|was|were|should|must|could|would|wo|might|need|ought|has|have|had)nt\b`,
].join("|");
const STOP = new RegExp(SAYS_STOP, "i"), NO = new RegExp(`${SAYS_STOP}|${SAYS_NO}`, "i");
const GIVES_LEAVE = new RegExp([
  "(อย่า|ห้าม|ไม่ต้อง)(เพิ่ง)?หยุด|ทำไม[^\\n]{0,20}หยุด|เว้น(บรรทัด|วรรค|ระยะ)|ไม่ต้อง(มา)?(ถาม|ขออนุญาต|ยืนยัน)|อย่าลืม(ช่วย|ไป)?(?=แก้|อัปเดต|อัพเดต|ปรับ|เพิ่ม|ใส่|เขียน|ลบ)",
  "(เปิด|รัน|โหลด|ใช้งาน|ใช้|กด|บันทึก|เซฟ|ทำงาน)ไม่(ได้|ติด|ออก|ขึ้น)|ไม่ทำงาน|(ปุ่ม|หน้า|จอ|รูป|ภาพ|เมนู|ข้อมูล|ข้อความ)[^\\s]{0,12}ไม่(ขึ้น|แสดง|โชว์|โหลด|ตรง)",
  String.raw`\b(do not|don['’]?t) (ask|stop|forget to (fix|edit|update|change|add|write|delete|remove))\b|\bwithout (breaking|asking)\b|\bleave (a|an|some) (comment|note|log|message)s?\b|\b(is|are|do|does)( not|n['’]?t) (work|pass)(ing)?\b|\bdoes( not|n['’]?t) (load|open|start|run|build|render|compile)\b|\bkeep (going|it (simple|short))\b`,
].join("|"), "gi");
const SMALL_TALK = /ไม่ต้อง(รีบ|รอ|ห่วง|กังวล|เกรงใจ)|\b(do not|don['’]?t) (worry|wait|hesitate)\b/gi;   // only in a line that names no path
const FILE_NAME = /[\w-]+\.[a-z]\w{0,4}\b/i, EDIT_WORD = /แก้|ปรับ|แตะ|ยุ่ง|เปลี่ยน|ลบ|เขียน|edit|touch|chang|modif|writ|delet/i;
// A folder called "no-name" says nothing about leave: the paths come out first
const PATH_TEXT = /(["'`])(?:[a-z]:[\\/]|~[\\/]|\/).*?\1|(?:\b[a-z]:|(?<=^|\s)~|(?<=^|\s))[\\/][\x21-\x7e]*/gi;
const plainWords = (line) => line.replace(PATH_TEXT, " ").replace(GIVES_LEAVE, " ");
const saysNo = (line) => NO.test(plainWords(line));
const namesPath = (line) => line.match(START) !== null;

/**
 * allowed and forbidden: the paths of each kind · endsAll: something is forbidden, but which path is not clear, so no leave holds
 * A line that says no and names no path speaks for its paragraph · one that ends with ":" also for the next paragraph
 */
function readLeave(text, options) {
  const allowed = [], forbidden = [];
  let opensNext = false, endsAll = false;
  for (const paragraph of String(text ?? "").replaceAll("\r", "").split(/\n[ \t]*\n/)) {
    const lines = paragraph.split("\n"), opens = saysNo(lines.at(-1)) && /:\s*$/.test(lines.at(-1)), hasPath = lines.some(namesPath);
    if (opensNext && !hasPath) endsAll = true;
    let carries = opensNext || lines.some((line) => saysNo(line) && !namesPath(line));
    for (const line of lines) {
      const isForbidden = carries || saysNo(line);
      if (isForbidden && /:\s*$/.test(line)) carries = true;
      if (!isForbidden) { allowed.push(line); continue; }
      const paths = pathsIn(line, { ...options, isForbidden });
      forbidden.push(...paths);
      if (namesPath(line)) endsAll ||= !paths.length;
      else if (saysNo(line)) endsAll ||= FILE_NAME.test(line) || (!opens && !hasPath && (EDIT_WORD.test(line) || STOP.test(plainWords(line).replace(SMALL_TALK, " "))));
    }
    opensNext = opens;
  }
  return { allowed: pathsIn(allowed.join("\n"), options), forbidden, endsAll: endsAll || opensNext };
}
const overlaps = (a, b) => [[a, b], [b, a]].some(([x, y]) => `${slashed(x)}/`.toLowerCase().startsWith(`${slashed(y)}/`.toLowerCase()));

/** [{ path, isDir }] · an unquoted path may hold spaces, so the longest part of the line that exists wins */
export function typedPaths(text, options = {}) {
  const { allowed, forbidden, endsAll } = readLeave(text, options);
  return endsAll ? [] : allowed.filter((entry) => !forbidden.some((r) => overlaps(entry.path, r.path)));
}

function pathsIn(text, { kind = kindOnDisk, home = homedir(), real = realPath, isForbidden = false } = {}) {
  const raw = String(text ?? "").replace(/\bhttps?:\/\/\S+/g, " "), found = new Map();
  const starts = [...raw.matchAll(START)].map((m) => m.index);
  const read = (written, mayBeNew = false) => {
    const path = resolve(nativePath(written.replace(/^~(?=[\\/])/, home)));
    const type = kind(path) ?? (mayBeNew && kind(dirname(path)) === "dir" ? "file" : null);
    return type && { path: real(path), isDir: type === "dir" };
  };
  const add = (entry) => { if (entry && (isForbidden || !isTooBroad(entry.path, home))) found.set(entry.path, entry); };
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
  const { forbidden, endsAll } = readLeave(text), fresh = typedPaths(text);
  if (!session || !(fresh.length || forbidden.length || endsAll)) return;
  const earlier = endsAll ? [] : readTypedPaths(configDir, session).filter((entry) => !forbidden.some((r) => overlaps(entry.path, r.path)));   // "leave it alone" also takes back an earlier leave
  const paths = new Map([...earlier, ...fresh].map((entry) => [entry.path, entry]));
  writeAtomic(listFile(configDir, session), JSON.stringify([...paths.values()].slice(-MAX_PATHS)));
}
