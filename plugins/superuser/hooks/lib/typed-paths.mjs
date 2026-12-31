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
const NO = new RegExp([
  "ห้าม|อย่า(?!ง)|งด|(?<!วัน)หยุด|เลิก|เว้น|เลี่ยง|(ทิ้ง|ปล่อย|เก็บ)(มัน)?ไว้|(ดู|อ่าน|อ้างอิง)(ได้)?(อย่างเดียว|เท่านั้น|เฉยๆ|เฉย ๆ)|แค่(ดู|อ่าน|อ้างอิง)|(ถาม|ขอ|บอก)(ผม|ฉัน|เรา|พี่)?ก่อน|พักไว้|(ไว้|รอ|เดี๋ยว|พอ)ก่อน|พอ(แล้ว|แค่)|ช้าก่อน|^\\s*พอ\\s*$|ไม่อนุญาต|ไว้(ทีหลัง|คราวหน้า|วันหลัง)|ไม่(ต้อง|เอา|ให้)[^\\n]{0,20}แล้ว|(ผม|ฉัน|เรา|พี่|หนู|เดี๋ยว)[^\\n]{0,12}(ทำ|แก้|จัดการ)เอง",
  String.raw`\b(do|must|should|shall|may|can)( not|n['’]?t)\b|\bcannot\b|\b(can|sha)n?['’]?t\b|\b(never|leave|leaving|stop|avoid|refrain|hands[- ]off|no (more|need)|not (that|this|those|these)|myself|later|wait|hold (off|on)|cancel|off[- ]limits?|(read|view|reference)[- ]?only|(only|just) (read|look)|(read|look) only|ask (me )?(first|before))\b`,
  "ไม่|นอกจาก|คง(ไว้|เดิม|สภาพ)|เหมือนเดิม|ข้าม|(ทำ|แก้|จัดการ)เอง",
  String.raw`\b(no|nope|enough|not|nor|none|nothing|without|keep|except|exclud\w+|but|other than|apart from|besides|ignore|skip|stay|remain|freeze|preserve|for reference|unchanged|untouched|unmodified|frozen|locked|as[- ]is)\b|n['’]t\b|\b(do|does|did|is|are|was|were|should|must|could|would|wo|might|need|ought|has|have|had)nt\b`,
].join("|"), "i");
const GIVES_LEAVE = new RegExp([
  "(อย่า|ห้าม|ไม่ต้อง)(เพิ่ง)?หยุด|เว้น(บรรทัด|วรรค|ระยะ)|ไม่ต้อง(มา)?(ถาม|ขออนุญาต|ยืนยัน)|อย่าลืม(ช่วย|ไป)?(?=แก้|อัปเดต|อัพเดต|ปรับ|เพิ่ม|ใส่|เขียน|ลบ)",
  "(เทสต์?|เทส|test|tests|build|login|ล็อกอิน|CI)\\s*(ก็|มัน|ยัง)?ไม่ผ่าน",
  "(ยังไม่(ผ่าน|หาย|ได้ผล|สำเร็จ)|ไม่ได้ผล)(?=เลย|อยู่|\\s*(นะ|ครับ|ค่ะ|คะ)*\\s*($|[,.]|ลอง|แก้))",
  "(เปิด|รัน|โหลด|ใช้งาน|ใช้|กด|บันทึก|เซฟ|ทำงาน)ไม่(ได้|ติด|ออก|ขึ้น)|ไม่ทำงาน|(ปุ่ม|หน้า|จอ|รูป|ภาพ|เมนู|ข้อมูล|ข้อความ)[^\\s]{0,12}ไม่(ขึ้น|แสดง|โชว์|โหลด|ตรง)",
  String.raw`\b(do not|don['’]?t) (ask|stop(?! (at|on|in))|forget to (fix|edit|update|change|add|write|delete|remove))\b|\bwithout (breaking|asking)\b|\bleave (a|an|some) (comment|note|log|message)s?\b|\b(is|are|does)( not|n['’]?t) (work|pass)(ing)?\b(?! (on|in|at|with|there|here))|\b(so|and) (that )?(it|they) no longer \w+|\b(it|page|app|site|screen|button|form|server|build|tests?|image|menu|dialog|window|program|script)( still| just)? (won['’]?t|will not) (load|open|start|run|build|render|compile|save|show|close|connect)\b(?! (on|in|at|with|there|here|any\w*))|\bdoes( not|n['’]?t) (load|open|start|run|build|render|compile)\b|\b(but )?keep (going|it (simple|short))\b`,
].join("|"), "gi");
// Only in a line that names no path: what people say about the work itself, not about where it may go
const SMALL_TALK = /ไม่ต้อง(รีบ|รอ|ห่วง|กังวล|เกรงใจ)|\b(do not|don['’]?t) (worry|wait|hesitate)\b/gi;
const COMPLAINT = new RegExp([
  "ไม่(เป็นไร|เข้าใจ|แน่ใจ(?!ว่า)|ผ่าน|สำเร็จ|สวย|พอดี|เจอ|ครบ|ตรง|ชัด|ได้ผล)|ยังไม่(ได้(?=เลย|\\s+(?!ครับ|ค่ะ|คะ|นะ|จ้า)\\S)|หาย|ถูก(?!เวลา)|เรียบร้อย)|(มัน)?ยังเหมือนเดิม",
  String.raw`\bstill (not|isn['’]?t|doesn['’]?t|does not) (work|pass|fix|right|correct|load|show|open|build)\w*\b|\b(not|isn['’]?t) (right|correct|working|fixed|passing)\b(?! now)|\b(did not|didn['’]?t) (work|help)\b|\bwhy (does|do|is|did|has|wo|ca)(n['’]?t| not) (it|this|that|they)\b|^\s*(no|nope),? (still )?(the )?same (error|problem|issue|thing|result)\b|^\s*no,? the other (one|button|page|screen|file|tab|option)\b`,
].join("|"), "gi");
// "หัวหน้าไม่ผ่านให้แก้" is about leave after all · "แก้ให้ที" is a request, so it does not count as such a word
const REQUEST = /(แก้|ปรับ|ทำ|ลอง)(ให้)?(ที|หน่อย|ต่อ|ด้วย|ใหม่|อีก)/g;
const ABOUT_LEAVE = /ให้|อยาก|ต้องการ|อนุมัติ|อนุญาต|แก้|แตะ|ยุ่ง|เปลี่ยน|ลบ|เขียน|กว่า|ต้อง|ควร|คง|\b(edit|chang|touch|modif|updat|delet|writ|if|should|allow)\w*/i;
const withoutTalk = (line) => { const rest = plainWords(line).replace(SMALL_TALK, " "); return ABOUT_LEAVE.test(rest.replace(REQUEST, " ")) ? rest : rest.replace(COMPLAINT, " "); };
const FILE_NAME = /(?<![\w-])[\w-]+\.[a-z]\w{0,4}\b/i;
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
      else if (saysNo(line)) endsAll ||= FILE_NAME.test(line) || (!opens && !hasPath && NO.test(withoutTalk(line)));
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
