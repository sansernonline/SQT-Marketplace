#!/usr/bin/env node
// รวมหลักคิด (principles) ของทุก plugin ไว้ที่เดียวใน docs/PRINCIPLES.md พร้อมบอกว่า playbook ไหนใช้ข้อไหน
//   node scripts/sync/sync-principles.mjs          → เขียน docs/PRINCIPLES.md ใหม่
//   node scripts/sync/sync-principles.mjs --check  → ตรวจอย่างเดียว · ไม่ตรง → exit 1
//   node scripts/sync/sync-principles.mjs --self-test
// ต้นฉบับคือ plugins/<plugin>/principles/ และบรรทัด "Main principles:" ใน playbooks/ · แก้ที่นั่น ไม่แก้ในเอกสาร
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const OUT = 'docs/PRINCIPLES.md';
const CORE = 'superuser';
const CORE_SKILL = `plugins/${CORE}/principles/work-principles`;
const read = (root, rel) => readFileSync(join(root, rel), 'utf8').replace(/\r\n/g, '\n');
const link = (rel) => posix.relative('docs', rel);
const cell = (s) => s.replace(/\|/g, '\\|');

// ไฟล์หลักคิด 1 ไฟล์ → ชื่องาน · สรุปบรรทัดเดียว · หัวข้อหลักคิดทุกข้อ
export function parsePrinciple(text) {
  const title = (text.match(/^# (.+)$/m)?.[1] ?? '').replace(/^Principle\s*·\s*/, '');
  const summary = text.match(/^> (.+)$/m)?.[1] ?? '';
  const good = text.split(/^## /m).find((s) => s.startsWith('What good')) ?? '';
  const items = [...good.matchAll(/^\d+\. \*\*(.+?)\*\*/gm)].map((m) => m[1].replace(/\.$/, ''));
  return { title, summary, items };
}

// ไฟล์ที่ playbook อ้างในบรรทัด Main principles แยกเป็นไฟล์หลักคิดกับไฟล์ประกอบ · null = ไม่มีบรรทัดนี้
// ดูจาก path เต็ม ไม่ดูแค่ชื่อไฟล์ เพราะ logo.md มีทั้งใน principles/ และใน skill
export function citedFiles(text, bookDir) {
  const line = text.match(/^Main principles:(.+)$/m)?.[1];
  if (!line) return null;
  const rels = [...line.matchAll(/\]\(([^)#\s]+\.md)/g)].map((m) => posix.join(bookDir, m[1]));
  if (line.includes('work-principles`')) rels.push(...[...line.matchAll(/`(references\/[\w-]+\.md)`/g)].map((m) => `${CORE_SKILL}/${m[1]}`));
  const files = [...new Set(rels)].filter((r) => !r.endsWith('/SKILL.md'));
  const isPrinciple = (r) => /^plugins\/[^/]+\/principles\//.test(r);
  return { principles: files.filter(isPrinciple), others: files.filter((r) => !isPrinciple(r)) };
}

// ตาราง "หลักคิดที่ใช้กับทุกงาน" ใน work-principles · แปลงลิงก์ให้เริ่มจาก docs/
export function everyJobTable(text, skillDir) {
  const rows = text.match(/^\| Principle \| Where \|\n(?:\|.*\n)+/m)?.[0];
  if (!rows) throw new Error('ไม่พบตาราง | Principle | Where | ใน work-principles/SKILL.md');
  return rows.trim().replace(/\]\((?!https?:)([^)]+)\)/g, (_, p) => `](${link(posix.join(skillDir, p))})`);
}

function pluginSection(root, plugin) {
  const base = `plugins/${plugin}`;
  const skill = readdirSync(join(root, base, 'principles')).sort()[0];
  const skillDir = `${base}/principles/${skill}`;
  const files = readdirSync(join(root, skillDir, 'references')).filter((f) => f.endsWith('.md')).sort();
  const books = readdirSync(join(root, base, 'playbooks')).filter((f) => /^playbook-(?!template).+\.md$/.test(f)).sort()
    .map((f) => ({ name: f.slice(9, -3), rel: `${base}/playbooks/${f}`, cites: citedFiles(read(root, `${base}/playbooks/${f}`), `${base}/playbooks`) }));
  const out = [`## ${plugin}`, '', `skill หลักคิด: [\`${skill}\`](${link(`${skillDir}/SKILL.md`)})`, ''];
  if (plugin === CORE) out.push('หลักคิดที่ใช้กับทุกงานในทุก plugin:', '', everyJobTable(read(root, `${skillDir}/SKILL.md`), skillDir), '');
  let count = 0;
  for (const f of files) {
    const rel = `${skillDir}/references/${f}`;
    const { title, summary, items } = parsePrinciple(read(root, rel));
    if (!title) throw new Error(`${rel} ไม่มีหัวข้อ #`);
    count += items.length;
    const users = books.filter((b) => b.cites?.principles.includes(rel)).map((b) => `\`${b.name}\``);
    out.push(`### [${title}](${link(rel)})`, '');
    if (summary) out.push(`> ${summary}`, '');
    if (items.length) out.push(...items.map((t, i) => `${i + 1}. ${t}`), '');
    else out.push('ไฟล์นี้เป็นตารางหรือเกณฑ์อ้างอิง ไม่ได้เขียนเป็นข้อ เปิดอ่านจากลิงก์ที่หัวข้อ', '');
    out.push(`playbook ที่ใช้: ${users.join(' · ') || 'ไม่มี playbook ที่อ้างไฟล์นี้โดยตรง'}`, '');
  }
  out.push(`### playbook ของ ${plugin} ใช้หลักคิดไหน`, '', '| playbook | ไฟล์หลักคิดที่อ้าง | ไฟล์ประกอบใน skill |', '|---|---|---|');
  const links = (rels) => rels.map((r) => `[\`${posix.basename(r, '.md')}\`](${link(r)})`).join(' · ');
  for (const b of books) {
    const cites = b.cites === null ? 'ยังไม่มีบรรทัด Main principles' : links(b.cites.principles) || 'อ้างที่ตัว skill หลักคิดหรือหลักคิดกลาง';
    out.push(`| [\`${b.name}\`](${link(b.rel)}) | ${cell(cites)} | ${links(b.cites?.others ?? []) || '-'} |`);
  }
  return { text: out.join('\n'), files: files.length, count, books: books.length };
}

export function render(root) {
  const plugins = readdirSync(join(root, 'plugins')).filter((p) => existsSync(join(root, 'plugins', p, 'principles')))
    .sort((a, b) => (b === CORE) - (a === CORE) || a.localeCompare(b, 'en'));
  const parts = plugins.map((p) => ({ plugin: p, ...pluginSection(root, p) }));
  return [
    '<!-- สร้างโดย scripts/sync/sync-principles.mjs · แก้ที่ plugins/<plugin>/principles/ ไม่แก้ที่นี่ -->', '',
    '# หลักคิดของทุก plugin', '',
    'หลักคิดบอกว่างานที่ดีเป็นอย่างไร playbook บอกลำดับงานและคนทำ ส่วน skill บอกวิธีทำ เอกสารนี้รวมหลักคิดทุกข้อไว้ที่เดียว และบอกว่า playbook ไหนใช้ไฟล์ไหน', '',
    'ข้อหลักคิดเป็นภาษาอังกฤษตามต้นฉบับ เหตุผล วิธีตรวจ และแหล่งอ้างอิงของแต่ละข้ออยู่ในไฟล์ที่ลิงก์ไว้', '',
    '| plugin | ไฟล์หลักคิด | จำนวนข้อ | playbook |', '|---|---|---|---|',
    ...parts.map((p) => `| [\`${p.plugin}\`](#${p.plugin}) | ${p.files} | ${p.count} | ${p.books} |`), '',
    parts.map((p) => p.text).join('\n\n'), '',
  ].join('\n');
}

function selfTest() {
  const p = parsePrinciple('# Principle · Buying\n> Short.\n\n## What good work looks like\n1. **Compare cost.** Why.\n2. **Ask first** — why\n\n## Common mistakes\n1. **Not me** x\n');
  assert.deepEqual(p, { title: 'Buying', summary: 'Short.', items: ['Compare cost', 'Ask first'] });
  assert.deepEqual(citedFiles('x\nMain principles: [`s`](../principles/s/SKILL.md) · [`logo.md`](../principles/s/references/logo.md) · [`logo.md`](../skills/d/references/logo.md) · `superuser:work-principles` (`references/x.md`)\n', 'plugins/p/playbooks'),
    { principles: ['plugins/p/principles/s/references/logo.md', `${CORE_SKILL}/references/x.md`], others: ['plugins/p/skills/d/references/logo.md'] });
  assert.equal(citedFiles('no line'), null);
  assert.match(everyJobTable('| Principle | Where |\n|---|---|\n| A | [f](references/f.md) |\n', 'plugins/x/principles/y'), /\]\(\.\.\/plugins\/x\/principles\/y\/references\/f\.md\)/);
  assert.throws(() => everyJobTable('none', 'x'));
  console.log('sync-principles self-test ผ่าน');
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('/sync-principles.mjs')) {
  if (process.argv.includes('--self-test')) { selfTest(); process.exit(0); }
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const text = render(root);
  const same = existsSync(join(root, OUT)) && read(root, OUT) === text;
  if (process.argv.includes('--check')) {
    console.log(same ? `${OUT} ตรงต้นฉบับ` : `${OUT} ไม่ตรง · รัน node scripts/sync/sync-principles.mjs`);
    process.exit(same ? 0 : 1);
  }
  if (!same) writeFileSync(join(root, OUT), text);
  console.log(same ? `${OUT} ตรงอยู่แล้ว` : `เขียน ${OUT}`);
}
