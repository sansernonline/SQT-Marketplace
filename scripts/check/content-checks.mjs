#!/usr/bin/env node
/**
 * content-checks.mjs — ตัวตรวจเนื้อหาไฟล์ 6 ข้อ (ใช้จาก validate-marketplace.mjs) · ข้อ 4–6 ดูที่ฟังก์ชัน
 *   1. skillTestDocs   · ใต้ skills/ ห้ามมี CREATION-LOG.md · pressure-test*.md · test-*.md ที่รากโฟลเดอร์ skill (references/ และ assets/ มี test-*.md ของเนื้อหาจริงได้ เช่น test-case-template)
 *                        agent ที่โหลด skill อ่านข้อความสถานการณ์ทดสอบเป็นคำสั่งจริง · ย้ายไป plugins/<plugin>/evals/
 *   2. internalTerms   · คำภายในของ skill (Phase N · Criterion N · UAT) ห้ามโผล่ในไฟล์ที่ส่งมอบ: โค้ด เทสต์ README ราก และข้อความ commit
 *                        รายการคำอยู่ใน scripts/check/internal-terms.json (แก้ที่นั่น ไม่แก้ในสคริปต์)
 *   3. invisibleChars  · อักขระล่องหนใน markdown นอกบล็อกโค้ดและ `inline code` ที่ลินเตอร์ markdown มองไม่เห็น
 *                        error: ตัวควบคุมทิศทาง (bidi) · BOM กลางไฟล์ · ตัวคั่นบรรทัด U+2028/2029
 *                        warning: zero-width · NBSP · soft hyphen (ตั้งใจใส่ในคำไทยได้ แต่ควรรู้ว่ามี)
 * ทุกฟังก์ชันรับข้อความเข้าและคืนรายการปัญหา {at, msg} ไม่อ่านไฟล์เอง
 *
 * ตรวจข้อความ commit (ให้ hook เรียก):
 *   node scripts/check/content-checks.mjs --commit-msg .git/COMMIT_EDITMSG     พบคำภายใน → exit 1
 *   node scripts/check/content-checks.mjs --self-test
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

// 1. relPaths = path แบบ / ที่ขึ้นต้นจากราก repo
const TEST_DOC = /^plugins\/[^/]+\/(?:skills|principles)\/(?:[^/]+\/test-[^/]*\.md|.+\/(?:CREATION-LOG|pressure-test[^/]*)\.md)$/i;
export function skillTestDocs(relPaths) {
  return relPaths.filter((p) => TEST_DOC.test(p)).map((p) =>
    `${p} · agent ที่โหลด skill นี้จะอ่านสถานการณ์ทดสอบในไฟล์เป็นคำสั่งจริง · ย้ายไป plugins/<plugin>/evals/ (นอก skills/) หรือลบ`);
}

// 2. cfg = เนื้อ internal-terms.json { terms: [{ pattern, why }], codeExts, readmes, allow: [regex ของ path] }
export function loadTerms(path = join(HERE, 'internal-terms.json')) {
  return JSON.parse(readFileSync(path, 'utf8'));
}
export function internalTermScope(rel, cfg) {
  if (cfg.allow.some((a) => new RegExp(a).test(rel))) return false;
  if (/(^|\/)(node_modules|dist|\.workspace|_to_delete)\//.test(rel)) return false;
  return cfg.readmes.includes(rel) || cfg.codeExts.some((x) => rel.endsWith(x));
}
export function internalTerms(text, cfg) {
  const out = [];
  const res = cfg.terms.map((t) => [new RegExp(t.pattern), t]);
  text.split('\n').forEach((line, i) => {
    for (const [re, t] of res) {
      const m = line.match(re);
      if (m) out.push({ at: i + 1, msg: `คำภายใน "${m[0]}" โผล่ในไฟล์ที่ส่งมอบ — ${t.why}` });
    }
  });
  return out;
}

// 3. ซ่อนโค้ดทั้งบล็อกและ inline code ด้วยช่องว่าง (คงตำแหน่งบรรทัด) แล้วหาอักขระล่องหนในที่เหลือ
const INVISIBLE = [
  { re: /[\u202A-\u202E\u2066-\u2069]/, level: 'error', what: 'ตัวควบคุมทิศทางข้อความ (bidi) — ซ่อนข้อความจริงหรือสลับลำดับที่ตาเห็นได้' },
  { re: /[\u2028\u2029]/, level: 'error', what: 'ตัวคั่นบรรทัด/ย่อหน้า Unicode — editor ส่วนใหญ่ไม่เห็นว่าขึ้นบรรทัดใหม่' },
  { re: /[\u200B-\u200D\u2060]/, level: 'warn', what: 'zero-width character — มองไม่เห็นแต่ทำให้ค้นหาและเทียบชื่อไม่ตรง' },
  { re: /\u00A0/, level: 'warn', what: 'NBSP (เว้นวรรคที่ไม่ใช่ช่องว่างจริง) — แยกคำและ YAML อ่านเพี้ยน' },
  { re: /\u00AD/, level: 'warn', what: 'soft hyphen — มองไม่เห็นแต่ค้นหาไม่เจอ' },
];
const hex = (ch) => 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
export function invisibleChars(text) {
  const out = [];
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  let fence = false;
  lines.forEach((raw, i) => {
    if (/^\s*(```|~~~)/.test(raw)) { fence = !fence; return; }
    if (fence) return;
    const line = raw.replace(/`[^`\n]*`/g, (s) => ' '.repeat(s.length));
    for (const { re, level, what } of INVISIBLE) {
      const m = line.match(new RegExp(re.source, 'g'));
      if (m) out.push({ at: i + 1, level, msg: `${hex(m[0])} × ${m.length} · ${what}` });
    }
    // BOM: ต้นไฟล์ได้ (บางเครื่องมือใส่) · กลางไฟล์ไม่ได้
    if (/\uFEFF/.test(i === 0 ? line.slice(1) : line))
      out.push({ at: i + 1, level: 'error', msg: 'U+FEFF (BOM) กลางไฟล์ — ต้นไฟล์ได้ กลางไฟล์เกิดจากต่อไฟล์ผิดวิธี' });
  });
  return out;
}

// 4. คำบังคับตัวพิมพ์ใหญ่ (MUST · NEVER · ALWAYS …) ในไฟล์ที่ model อ่าน · skill-authoring ขั้น 3 "no capitals for shouting"
//    ที่มา: คู่มือ prompt ของ Anthropic บอกว่า model รุ่นใหม่ทำตามเกินเหตุเมื่อเจอคำบังคับแรง (เปิดอ่าน 2026-12-03)
//    ข้ามบล็อกโค้ด · inline code · บรรทัดที่อธิบายคำตาม RFC 2119 (ตั้งใจเขียนตัวใหญ่)
const SHOUT = /\b(?:MUST|NEVER|ALWAYS|IMPORTANT|CRITICAL|REQUIRED|DO NOT|DON'T)\b/g;
export function shoutingWords(text, min = 3) {
  let fence = false;
  const hits = [];
  text.replace(/\r\n/g, '\n').split('\n').forEach((raw, i) => {
    if (/^\s*(```|~~~)/.test(raw)) { fence = !fence; return; }
    if (fence || /RFC ?2119|\bSHALL\b/.test(raw)) return;
    const n = (raw.replace(/`[^`\n]*`/g, '').match(SHOUT) || []).length;
    for (let k = 0; k < n; k++) hits.push(i + 1);
  });
  return hits.length >= min
    ? [{ at: hits[0], msg: `คำบังคับตัวพิมพ์ใหญ่ ${hits.length} คำ (บรรทัด ${[...new Set(hits)].slice(0, 5).join(' ')}) · เขียนเป็นคำสั่งธรรมดาพร้อมเหตุผล 1 บรรทัด (skill-authoring ขั้น 3)` }]
    : [];
}

// 5. SKILL.md ใหญ่กว่า 8 KB แต่ไม่มีโฟลเดอร์ย่อย (references · parts · scripts · assets · templates) · ทุกครั้งที่เปิดต้องโหลดทั้งก้อน
//    ที่มา: PluginEval ของ wshobson/agents ใช้เกณฑ์ 8 KB (เปิดอ่าน 2026-12-03) · sizes = [{ rel, bytes, hasSub }]
export function bigSkillsNoSub(sizes, limit = 8192) {
  return sizes.filter((s) => s.bytes > limit && !s.hasSub)
    .map((s) => `${s.rel} ${s.bytes} ไบต์ ไม่มีไฟล์ย่อย · ย้ายส่วนที่ใช้บางครั้งไป references/<หัวข้อ>.md (skill-authoring ขั้น 3)`);
}

// 6. skill ที่ยังไม่มีเคส eval เลย · นับเคสเมื่อชื่อโฟลเดอร์ขึ้นต้น <skill>- หรือ tags มีชื่อ skill
//    skills = ['ชื่อ'] · cases = [{ name, tags: ['…'] }] · คืนรายชื่อที่ไม่มีเคส
export function skillsWithoutEvals(skills, cases) {
  return skills.filter((s) => !cases.some((c) => c.name.startsWith(`${s}-`) || c.tags.includes(s)));
}
// อ่านเฉพาะรูปบรรทัดเดียว `tags: [a, b]` ที่ทุกเคสใน repo ใช้ (2026-12-03) · รูปหลายบรรทัด (`tags:` ตามด้วย `- a`) จะได้ [] และนับจากชื่อโฟลเดอร์อย่างเดียว
export function caseTags(yamlText) {
  const m = yamlText.match(/^tags:\s*\[([^\]]*)\]/m);
  return m ? m[1].split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : [];
}

// ---------------------------------------------------------------- self-test
function selfTest() {
  const cfg = { terms: [{ pattern: '\\bPhase \\d+\\b', why: 'x' }, { pattern: '\\bUAT\\b', why: 'y' }], codeExts: ['.mjs', '.py'], readmes: ['README.md'], allow: ['^plugins/p/skills/s/scripts/ok\\.py$'] };
  const checks = [
    ['ไฟล์ทดสอบใต้ skills/ โดนจับ · evals/ และ SKILL.md ไม่โดน',
      skillTestDocs(['plugins/a/skills/x/CREATION-LOG.md', 'plugins/a/skills/x/test-academic.md', 'plugins/a/skills/x/pressure-test-1.md',
        'plugins/a/evals/x/test-1.md', 'plugins/a/skills/x/SKILL.md', 'plugins/a/skills/x/references/test-data-strategies.md', 'plugins/a/skills/x/assets/test-case.md']).length === 3],
    ['คำภายในในโค้ดโดนจับ · allow list · ที่ไม่ใช่โค้ด ไม่อยู่ในขอบเขต',
      internalTerms('// Phase 2: เช็ก\nconst a = 1; // UAT', cfg).length === 2 && internalTerms('ใช้ตัวแปร phase2 และ Phases', cfg).length === 0
      && internalTermScope('scripts/a.mjs', cfg) && internalTermScope('README.md', cfg) && !internalTermScope('plugins/p/skills/s/scripts/ok.py', cfg)
      && !internalTermScope('docs/a.md', cfg) && !internalTermScope('dist/x/a.mjs', cfg)],
    ['อักขระล่องหนนอกโค้ดโดนจับ (error: bidi LS BOM กลางไฟล์ · warn: zero-width NBSP) · ในบล็อกโค้ดและ inline code ไม่โดน · BOM ต้นไฟล์ผ่าน',
      (() => {
        const r = invisibleChars('ปกติ\u202Eซ่อน\nบรรทัด\u2028สอง\nคำ\u200Bไทย a\u00A0b\n```\nz\u200Bw \u202E\n```\nมี `a\u200Bb` ในโค้ด\nก\uFEFFข');
        const lv = r.map((x) => `${x.at}${x.level[0]}`).join(',');
        return lv === '1e,2e,3w,3w,8e' && invisibleChars('\uFEFFหัวเรื่อง\nปกติ').length === 0 && invisibleChars('Phase 2 ปกติ ไทยล้วน\n').length === 0;
      })()],
    ['คำบังคับตัวใหญ่ 3 คำขึ้นไปโดนเตือน · ในโค้ด · inline code · บรรทัด RFC 2119 ไม่นับ · 2 คำไม่เตือน',
      (() => {
        const r = shoutingWords('You MUST read it.\nNEVER skip.\nok\nALWAYS check.');
        return r.length === 1 && r[0].at === 1 && r[0].msg.includes('3 คำ')
          && shoutingWords('MUST a\n```\nNEVER ALWAYS MUST\n```\nuse `NEVER` and `MUST`\n| MUST, REQUIRED, SHALL | ต้อง |\nRFC 2119: MUST NOT').length === 0
          && shoutingWords('MUST a\nNEVER b').length === 0 && shoutingWords('must never always').length === 0;
      })()],
    ['SKILL.md เกิน 8 KB ที่ไม่มีโฟลเดอร์ย่อยโดนเตือน · มีโฟลเดอร์ย่อยหรือเล็กกว่าไม่โดน',
      (() => {
        const r = bigSkillsNoSub([{ rel: 'a', bytes: 9000, hasSub: false }, { rel: 'b', bytes: 9000, hasSub: true }, { rel: 'c', bytes: 8000, hasSub: false }]);
        return r.length === 1 && r[0].startsWith('a 9000');
      })()],
    ['skill ที่ไม่มีเคสโดนนับ · ชื่อโฟลเดอร์ขึ้นต้น <skill>- หรือ tags มีชื่อ นับว่ามี',
      (() => {
        const cases = [{ name: 'code-craft-trigger', tags: [] }, { name: 'misc-1', tags: caseTags('tags: [trigger, "stack-sql"]\n') }];
        return skillsWithoutEvals(['code-craft', 'stack-sql', 'stack-python'], cases).join(',') === 'stack-python' && caseTags('name: x\n').length === 0;
      })()],
  ];
  let ok = 0;
  for (const [name, pass] of checks) { console.log(`  ${pass ? 'ผ่าน' : 'ล้ม'} ${name}`); if (pass) ok++; }
  console.log(`\nself-test ${ok}/${checks.length} ผ่าน`);
  process.exit(ok === checks.length ? 0 : 1);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('/content-checks.mjs')) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) selfTest();
  const i = args.indexOf('--commit-msg');
  if (i >= 0) {
    const text = readFileSync(args[i + 1], 'utf8').split('\n').filter((l) => !l.startsWith('#')).join('\n');
    const hits = internalTerms(text, loadTerms());
    for (const h of hits) console.log(`  commit บรรทัด ${h.at}: ${h.msg}`);
    process.exit(hits.length ? 1 : 0);
  }
  console.error('ใช้: --self-test หรือ --commit-msg <ไฟล์ข้อความ commit>');
  process.exit(2);
}
