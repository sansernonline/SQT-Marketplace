// Takes passwords, keys and personal numbers out of a text before it is written to a log or a note
// Lives here, not in hooks/: save-state.mjs is also shipped to tools that get the skills without the hooks
const MAX_TARGET = 2000;
const MAX_INPUT = 50_000;   // the result is cut to a few thousand characters anyway

const NAME = "password|passwd|pwd|secret|token|api[ _-]?key|access[ _-]?key|(?<![A-Za-z])pw|โทเค็?น|คีย์ api";
const QUOTED = `"[^"\\n]*"|'[^'\\n]*'`;
// "หน้าลืมรหัสผ่าน" is a screen, not a password being told
const THAI = "(?:รหัสผ่าน|พาสเวิร์ด)";
const ASKED = `(?:(?<!(?:หน้า|ปุ่ม|ช่อง|ฟอร์ม)(?:ลืม|เปลี่ยน|ตั้ง|รีเซ็ต|ใส่|กรอก)?)${THAI}|\\bpassword\\b)`;
const NOT_FILE = "(?!\\S*\\.(?:[cm]?[jt]sx?|py|md|json|html?|css|cs|sql)\\b)";
const LIKE_SECRET = `(?=[^\\s/\\\\]*[\\d!@#$%^&*])(?!\\S*[/\\\\])${NOT_FILE}`;

// "token: ใช้ JWT" and "api key: (รอยืนยัน)" tell nothing; any other Thai word there may be the password itself
const SAYS_NOTHING = "\\([ก-๙ ]+\\)(?:\\s|$)|(?:ใช้|ห้าม|ไม่|ยัง|ต้อง|ใส่|กรอก|ว่าง|ลืม|หาย|ผิด|ถูก|รอ(?!ย)|อย่า|ควร|เก็บ|อยู่|ให้|แก้|เปลี่ยน|ตั้ง|คือ|จาก|เป็น|สำหรับ)[ก-๙]*(?:\\s|$)";

const SECRET_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(-----END [A-Z ]*PRIVATE KEY-----|$)/g, "[ตัดคีย์ลับ]"],
  [/\b(Bearer|Basic)\s+[A-Za-z0-9._~+\/=-]{8,}/gi, "$1 [ตัด]"],
  [/\b(sk|pk|rk)-[A-Za-z0-9_-]{16,}/g, "[ตัด]"],
  [/\b(ghp|gho|ghs|ghu|github_pat|xox[abpr]|glpat)[-_][A-Za-z0-9_-]{10,}/g, "[ตัด]"],
  [/\bAKIA[0-9A-Z]{16}\b/g, "[ตัด]"],
  [/\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, "[ตัด JWT]"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/g, "[ตัด]"],
  [/(--?(?:password|passwd|token|secret|api-key|apikey))(=|\s+)\S+/gi, "$1$2[ตัด]"],
  [/(\b(?:mysql|mysqldump|mariadb)\b[^\n]{0,2000}?\s-p)(?!\s)("[^"\n]*"|'[^'\n]*'|\S+)/g, "$1[ตัด]"],
  [/(\bsshpass\s+-p\s*)("[^"\n]*"|'[^'\n]*'|\S+)/g, "$1[ตัด]"],
  [/(\bcurl\b[^\n]{0,300}?\s(?:-u|--user)[\s=]*["']?[^\s:"']+:)[^\s"']+/g, "$1[ตัด]"],
  // name = value or name: value · no pattern may start with a free run of letters: on a long text without spaces that takes the square of its length
  [new RegExp(`((?:${NAME})["']?\\s*=\\s*)(${QUOTED}|[^\\s;&|'"]+)`, "gi"), "$1[ตัด]"],
  [new RegExp(`((?:${NAME})["']?\\s*:\\s*)(?!${SAYS_NOTHING})(${QUOTED}|[^\\s'"]+)`, "gi"), "$1[ตัด]"],
  [new RegExp(`(${THAI}[ก-๙]{0,12}\\s*[:=](?![\\\\/])(?!(?<=\\d:)\\d\\d\\b)\\s*)(?!https?:|[a-z]:[\\\\/])(${QUOTED}|[\\x21-\\x7e]+)`, "gi"), "$1[ตัด]"],
  // other words before the colon: "รหัสผ่าน wifi: …" but not "หน้ารหัสผ่าน ไฟล์: src/login.ts"
  [new RegExp(`(${ASKED}[^\\n:=]{1,40}[:=]\\s*)${LIKE_SECRET}[\\x21-\\x7e]{6,}`, "gi"), "$1[ตัด]"],
  [new RegExp(`(${ASKED}[^\\n]{0,24}?คือ\\s*)(?!https?:|[a-z]:[\\\\/])${NOT_FILE}(${QUOTED}|[\\x21-\\x7e]+)`, "gi"), "$1[ตัด]"],
  // no colon: only a word with a digit or a sign, and never a path, a link or a file name
  [new RegExp(`(${ASKED}(?:\\s*[ก-๙]{1,12})?\\s+["']?)${LIKE_SECRET}[\\x21-\\x7e]{6,}`, "gi"), "$1[ตัด]"],
  [/(\b(?:password|passcode)\b[^\n:=]{0,30}?\s(?:is|คือ)\s+["']?)(?=\S*\d)(?!https?:|\S*[/\\]\S*\.\w)[\x21-\x7e]{6,}/gi, "$1[ตัด]"],
  // a key is long, letters and digits mixed: "token is GPT4-turbo" and "secret is v5.10.2" stay
  [/((?:\b(?:token|secret|api[ _-]?key|access[ _-]?key)|โทเค็?น|คีย์)[^\n:=]{0,30}?\s(?:is|คือ)\s+["']?)(?:(?=\w*\d)(?=\w*[A-Za-z])\w{12,}|[0-9a-f-]{32,})/gi, "$1[ตัด]"],
  [/(\bpassword\s+is\s+)(?=\S*\d)\S+/gi, "$1[ตัด]"],
  [/(\bpassword\s+is\s+)(?!(?:not|wrong|incorrect|correct|invalid|required|optional|missing|empty|blank|weak|strong|hidden|visible|shown|always|undefined|different|plaintext|\w+(?:ed|ing))\b)[a-z]{6,}(?![\w-])/gi, "$1[ตัด]"],
  // a slash inside: "Zx9/qwerTy" but not "src/auth2"
  [new RegExp(`(${ASKED}\\s+)(?=\\S*\\d)(?=\\S*[a-z])(?=\\S*[A-Z])(?!\\S*\\.)[^\\s/\\\\]+/[^\\s/\\\\]+(?!\\S)`, "g"), "$1[ตัด]"],
  // "token abc…": long, letters and digits mixed, no hyphen, so model names and counts stay
  [/((?:\b(?:token|secret|api[ _-]?key|access[ _-]?key)|โทเค็?น|คีย์)\s+)(?=[A-Za-z_]*\d)(?=\d*[A-Za-z])\w{12,}/gi, "$1[ตัด]"],
  [/((?<![A-Za-z])(?:pass|พาส)["']?\s*[:=]\s*["']?)(?!v?\d+(?:\.\d+)+\b)(?=\S*\d)(?=\S*[A-Za-z!@#$%^&*])[\x21-\x7e]{6,}/gi, "$1[ตัด]"],
  // on a screen for passwords only a word that can be nothing else: "ช่องใส่รหัสผ่านใส่ Zx9!…"
  [new RegExp(`(${THAI}[ก-๙]{0,12}\\s+)(?=\\S{0,80}\\d)(?=\\S{0,80}[A-Za-z])(?=\\S{0,80}[!@#$%^&*])(?!\\S*[/\\\\])[\\x21-\\x7e]{6,}`, "g"), "$1[ตัด]"],
  // "pass …" is also what tests do: a digit, a letter and a sign together
  [/((?<![A-Za-z])(?:pass|pwd?|พาส)\s+)(?![-/\\])(?=\S*\d)(?=\S*[A-Za-z])(?=\S*[!@#$%^&*])\S{6,}/gi, "$1[ตัด]"],
  // รหัส alone also means a product or a requirement code (FR-012): only with small letters and digits, a sign, or for wifi
  [/((?<![ก-๙])รหัส\s*[:=]\s*)(?=\S*[!@#$%^&*]|(?=[A-Z]*[a-z])[A-Za-z]*\d|\d+[a-z])[\x21-\x7e]{8,}/g, "$1[ตัด]"],
  [/(รหัส\s*(?:wi-?fi|ไวไฟ)\s*(?:คือ|[:=])?\s*)(?=\S*\d)[\x21-\x7e]{6,}/gi, "$1[ตัด]"],
  [/(@[\w.-]{1,80}(?:\s*[/|]\s*|:))(?!\S{1,80}@[\w-]+\.\w|\/)(?=\S{0,80}\d)(?=\S{0,80}[A-Za-z])(?=\S{0,80}[!@#$%^&*])[\x21-\x7e]{6,}/g, "$1[ตัด]"],
  [/:\/\/([^:\/\s@]{1,200}):([^@\s]{1,1000})@/g, "://$1:[ตัด]@"],
];

// เลขส่วนตัวในข้อความผู้ใช้ (log เก็บข้อความผู้ใช้ด้วย) · ตัดเลขบัตรประชาชนก่อน แล้วเลขบัตรจ่ายเงิน แล้วเลขบัญชีหรือเบอร์โทร
export function luhn(digits) {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return sum % 10 === 0;
}

const PERSONAL_PATTERNS = [
  // เลขประจำตัวประชาชน 13 หลัก มีหรือไม่มีขีด (1-2345-67890-12-3)
  [/(?<!\d)\d-?\d{4}-?\d{5}-?\d{2}-?\d(?!\d)/g, "[ตัดเลขประจำตัว]"],
  // เลขบัตรเครดิตหรือเดบิต 13–19 หลัก คั่นด้วยเว้นวรรคหรือขีดได้ · ตัดเฉพาะที่ผ่าน Luhn จะได้ไม่ตัดตัวเลขทั่วไป
  [/(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/g, (m) => (luhn(m.replace(/\D/g, "")) ? "[ตัดเลขบัตร]" : m)],
  // เลขบัญชีธนาคาร 10 หลักแบบ xxx-x-xxxxx-x และตัวเลขติดกัน 10–12 หลัก (เลขบัญชี เบอร์โทร)
  [/(?<!\d)\d{3}-\d-\d{5}-\d(?!\d)/g, "[ตัดเลขบัญชี]"],
  [/(?<![\d-])\d{10,12}(?![\d-])/g, "[ตัดเลขบัญชี]"],
];

export function redact(text, max = MAX_TARGET) {
  let out = String(text ?? "").slice(0, Math.max(MAX_INPUT, max * 2));
  // แต่ละแบบพังได้โดยไม่ทำให้ทั้งบรรทัดหาย
  for (const [pattern, replacement] of [...SECRET_PATTERNS, ...PERSONAL_PATTERNS]) {
    try { out = out.replace(pattern, replacement); } catch { /* ข้ามแบบนี้ */ }
  }
  return out.length > max ? out.slice(0, max) + "…" : out;
}
