// ── claim_check: claims in the final answer need evidence seen in this session (owner 2026-12-11) ──
// Research + 3-voter vote 2026-12-11 (D157): a rule-based Stop check, no model call, blocks once, skip line allowed.
// Two checks: (1) "tests pass / CI ผ่าน" with no test or check command run since the person's last request,
// (2) a URL that never appeared in a tool result, a person's message or a worker report in this session.
import { TEST_CMD } from "./rules.mjs";

export const SKIP_CLAIM = /(^|\n)\s*(ข้ามตรวจข้ออ้าง|Claim check skipped)\s*:\s*\S/i;
const VERIFY = new RegExp(`${TEST_CMD.source}|\\bgh\\s+(?:pr\\s+checks|run\\s+(?:view|watch|list))\\b|--(?:check|self-test)\\b|\\bvalidate\\b`, "i");
// "รอ CI ผ่าน" · "after tests pass" describe a condition, not a result
// "ไม่รู้ว่าเทสต์ผ่านไหม" · "make sure tests pass" · "so the tests pass" admit or ask, they do not claim (reviewer 2026-12-11)
// English words need a word edge ("also" is not "so") and may have up to 2 of that/the/all before the noun
const NOT_RESULT = "(?<!(?:รอ|หลัง|ถ้า|เมื่อ|จน|ให้|ต้อง|ไม่รู้ว่า|แน่ใจว่า|ดูว่า|เช็กว่า|ตรวจว่า|ตรวจสอบว่า|ยังไม่)\\s*|\\b(?:until|after|once|if|when|must|should|make sure|ensure|so|whether|check|verify|to see if)\\s+(?:(?:that|the|all)\\s+){0,2})";
const NOT_ASK = "(?!\\s*(?:ไหม|มั้ย|หรือไม่|หรือเปล่า|รึเปล่า|หรือยัง|\\?))";
const PASS_CLAIM = new RegExp(`(?:${NOT_RESULT}(?:เทสต์|เทสท์|เทส|\\btests?|self-test|\\bCI)\\s*(?:ทั้งหมด|ทุกตัว|ทุกข้อ|\\d+\\s*(?:ข้อ|ตัว|/\\s*\\d+))?\\s*ผ่าน`
  + `|${NOT_RESULT}\\b(?:all\\s+)?(?:\\d+\\s+)?(?:unit\\s+)?tests?\\s+(?:all\\s+)?(?:pass(?:ed|es)?|are\\s+passing|green)\\b`
  + `|${NOT_RESULT}\\bCI\\s+(?:is\\s+)?(?:green|passe[sd]|passing)\\b|\\bself-test\\s+ok\\b)${NOT_ASK}`, "i");
const URL_RE = /https?:\/\/[^\s"'`\\<>)\]|\u0E00-\u0E7F]+/g;   // Thai right after a link is not part of it
const LOCAL = /^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|[^/]*\bexample\.(?:com|org|net))(?:[:/]|$)/i;
const URL_KEEP = 300;

export function normUrl(u) {
  let s = String(u).replace(/[.,;:!?*_]+$/, "").split("#")[0].replace(/\/+$/, "");
  const m = s.match(/^(https?:\/\/)([^/?]+)(.*)$/i);
  return m ? m[1].toLowerCase() + m[2].toLowerCase() + m[3] : s;
}

// One transcript line: a person's request moves lastHuman · URLs in anything not written by the lead count as seen
export function foldClaimLine(s, line, i) {
  s.urls ??= [];
  const assistant = line.includes('"role":"assistant"');
  if (!assistant && line.includes("http")) {
    for (const u of line.match(URL_RE) ?? []) { const n = normUrl(u); if (!s.urls.includes(n)) s.urls.push(n); }
    if (s.urls.length > URL_KEEP) s.urls = s.urls.slice(-URL_KEEP);
  }
  if (assistant || !line.includes('"type":"user"') || line.includes('"tool_result"') || line.includes("<task-notification>")) return s;
  let o; try { o = JSON.parse(line); } catch { return s; }
  if (o.isSidechain || o.isMeta || o.isCompactSummary || o.isVisibleInTranscriptOnly) return s;
  const c = o.message?.content;
  const text = typeof c === "string" ? c : Array.isArray(c) ? c.map((b) => b?.type === "text" ? b.text : "").join("") : "";
  if (text.trim() && !/^\s*<(?:command-|local-command|system-reminder)/.test(text)) s.lastHuman = i;
  return s;
}

// One tool call of the lead: a test or check command moves lastVerify
// A link the lead opened itself (WebFetch, curl, gh) counts as seen: the result rarely repeats the address
export function foldVerify(s, name, inp, i) {
  const cmd = String(inp.command ?? "");
  if ((name === "Bash" || name === "PowerShell") && VERIFY.test(cmd)) s.lastVerify = i;
  const opened = name === "WebFetch" ? String(inp.url ?? "") : /\b(?:curl|wget|gh|Invoke-WebRequest|iwr)\b/.test(cmd) ? cmd : "";
  for (const u of opened.match(URL_RE) ?? []) { s.urls ??= []; const n = normUrl(u); if (!s.urls.includes(n)) s.urls.push(n); }
  if ((s.urls?.length ?? 0) > URL_KEEP) s.urls = s.urls.slice(-URL_KEEP);
  return s;
}

const HOW = "run the check now and quote its result line, or drop the claim · a worker's or reviewer's report is their claim: rerun one key check yourself or say whose report it is · to skip, put the line `ข้ามตรวจข้ออ้าง: <reason>` (English reply: `Claim check skipped: <reason>`) in the final answer";

export function claimGate(s, text) {
  const t = String(text ?? "");
  if (!t.trim() || SKIP_CLAIM.test(t)) return "";
  const prose = t.replace(/```[\s\S]*?```/g, "");
  const claim = prose.match(PASS_CLAIM)?.[0];
  if (claim && (s.lastVerify ?? -1) < (s.lastHuman ?? -1))
    return `Claim check (SuperUser): the answer says "${claim.trim()}" but no test or check command ran since the person's last request — ${HOW}`;
  const seen = s.urls ?? [];
  const unseen = [...new Set((t.match(URL_RE) ?? []).map(normUrl))].filter((u) => !LOCAL.test(u)
    && !seen.some((v) => v === u || v.startsWith(`${u}/`) || v.startsWith(`${u}?`)));
  if (unseen.length) return `Claim check (SuperUser): ${unseen.length} link(s) in the answer never appeared in a tool result, a message from the person or a worker report this session: ${unseen.slice(0, 3).join(" · ")} — open each one (WebFetch, gh, curl) and keep it only if it loads with the content you describe, otherwise remove it · ${HOW}`;
  return "";
}
