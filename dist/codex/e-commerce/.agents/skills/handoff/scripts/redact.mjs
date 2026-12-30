// Takes passwords, keys and personal numbers out of a text before it is written to a log or a note
// Lives here, not in hooks/: save-state.mjs is also shipped to tools that get the skills without the hooks
const MAX_TARGET = 2000;

const SECRET_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(-----END [A-Z ]*PRIVATE KEY-----|$)/g, "[ตัดคีย์ลับ]"],
  [/\b(Bearer|Basic)\s+[A-Za-z0-9._~+\/=-]{8,}/gi, "$1 [ตัด]"],
  [/\b(sk|pk|rk)-[A-Za-z0-9_-]{16,}/g, "[ตัด]"],
  [/\b(ghp|gho|ghs|ghu|github_pat|xox[abpr]|glpat)[-_][A-Za-z0-9_-]{10,}/g, "[ตัด]"],
  [/\bAKIA[0-9A-Z]{16}\b/g, "[ตัด]"],
  [/\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, "[ตัด JWT]"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/g, "[ตัด]"],
  [/(--?(?:password|passwd|token|secret|api-key|apikey))(=|\s+)\S+/gi, "$1$2[ตัด]"],
  [/(\b(?:mysql|mysqldump|mariadb)\b[^\n]*?\s-p)(?!\s)\S+/g, "$1[ตัด]"],
  [/([A-Za-z0-9_-]*(?:password|passwd|pwd|secret|token|api[_-]?key|access[_-]?key)["']?\s*[=:]\s*)("[^"]*"|'[^']*'|[^\s;&|'"]+)/gi, "$1[ตัด]"],
  [/((?:รหัสผ่าน|พาสเวิร์ด)[ก-๙]{0,12}\s*[:=](?![\\/])(?!(?<=\d:)\d\d\b)\s*)(?!https?:|[a-z]:[\\/])[\x21-\x7e]+/gi, "$1[ตัด]"],
  // other words before the colon: "รหัสผ่าน wifi: …" but not "หน้ารหัสผ่าน ไฟล์: src/login.ts"
  [/((?:รหัสผ่าน|พาสเวิร์ด|\bpassword\b)[^\n:=]{1,40}[:=]\s*)(?=[^\s/\\]*[\d!@#$%^&*])(?!\S*[/\\]|\S*\.(?:[cm]?[jt]sx?|py|md|json|html?|css|cs|sql)\b)[\x21-\x7e]{6,}/gi, "$1[ตัด]"],
  [/((?:รหัสผ่าน|พาสเวิร์ด|\bpassword)[^\n]{0,24}?คือ\s*)(?!https?:|[a-z]:[\\/])[\x21-\x7e]+/gi, "$1[ตัด]"],
  // no colon: only a word with a digit or a sign, and never a path, a link or a file name
  [/((?:รหัสผ่าน|พาสเวิร์ด|\bpassword)(?:\s*[ก-๙]{1,12})?\s+["']?)(?=[^\s/\\]*[\d!@#$%^&*])(?!\S*[/\\]|\S*\.(?:[cm]?[jt]sx?|py|md|json|html?|css|cs|sql)\b)[\x21-\x7e]{6,}/gi, "$1[ตัด]"],
  [/(\bpassword\s+is\s+)(?=\S*\d)\S+/gi, "$1[ตัด]"],
  [/:\/\/([^:\/\s@]+):([^@\s]+)@/g, "://$1:[ตัด]@"],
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
  let out = String(text ?? "");
  // แต่ละแบบพังได้โดยไม่ทำให้ทั้งบรรทัดหาย
  for (const [pattern, replacement] of [...SECRET_PATTERNS, ...PERSONAL_PATTERNS]) {
    try { out = out.replace(pattern, replacement); } catch { /* ข้ามแบบนี้ */ }
  }
  return out.length > max ? out.slice(0, max) + "…" : out;
}
