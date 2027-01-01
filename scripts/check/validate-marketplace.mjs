#!/usr/bin/env node
/**
 * validate-marketplace.mjs — ตรวจความถูกต้องของ skill/agent/plugin ทั้ง marketplace
 *
 *   node scripts/check/validate-marketplace.mjs            ตรวจทั้งหมด
 *   node scripts/check/validate-marketplace.mjs --warn     ให้ warning นับเป็น error ด้วย
 *   node scripts/check/validate-marketplace.mjs --self-test พิสูจน์ว่าตัวตรวจยังจับ bug ได้จริง
 *
 * ออก exit code 1 เมื่อเจอ error — ใช้เป็น gate ใน CI ได้
 *
 * ไม่ใช้ dependency ภายนอก
 */
import { plan as planSuperuser, rulesCopyAction, rulesHeader } from '../sync/sync-superuser.mjs';
import { plan as planPromptRules, PROMPT_DIR } from '../sync/sync-prompt-rules.mjs';
import { installedOlder, unbumpedPlugins, listingOverBudget, regressionNeverSeen, undatedClaims, promptTestLine, bigSkills, decisionRows, loneCR, expiredFacts, localToday, badPluginRefs, changelogOrder, iconLines, yamlEscapeTraps, misplacedContextKeys } from './lesson-checks.mjs';
import { skillTestDocs, internalTerms, internalTermScope, loadTerms, invisibleChars, shoutingWords, bigSkillsNoSub, skillsWithoutEvals, caseTags } from './content-checks.mjs';
import { checkManifests } from './validate-manifests.mjs';
import { plan as planIncludes, expand as expandIncludes } from '../sync/sync-includes.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { join, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.argv.find(a => a.startsWith('--root='))?.slice(7)
          ?? join(dirname(fileURLToPath(import.meta.url)), '..', '..');   // fileURLToPath ไม่งั้น path ที่มีช่องว่างจะกลายเป็น %20
const STRICT = process.argv.includes('--warn');

const errors = [];
const warns  = [];
// คำอธิบายทุกตัวโหลดทุก session: agent เตือนเกิน 120 · เกิน 160 = error (D14 · R4)
// skill เตือนเกิน 70 · รายการ skill ทั้งหมดต้องไม่เกินงบตั้งต้น 30,000 ตัวอักษรของ Claude Code (275 skill × ~90 ตัวต่อบรรทัด · ผู้ใช้สั่ง 2026-11-15)
const DESC_HARD_MAX = 160, SKILL_DESC_SOFT = 70, AGENT_DESC_SOFT = 120, COMMAND_DESC_SOFT = 150, SKILL_DESC_MIN = 20;
function checkDescLength(file, len, soft) {
  if (len > DESC_HARD_MAX) err(file, `description ยาว ${len} ตัว เกิน ${DESC_HARD_MAX} — ตัดให้เหลือ "ใช้เมื่อไหร่" + งานหลัก`);
  else if (len > soft) warn(file, `description ยาว ${len} ตัว เกิน ${soft}`);
}
// claude.ai ไม่รับ plugin ที่ description ใน plugin.json ยาวเกิน 500 ตัว (ทดสอบอัปโหลด 2026-10-08: ≤488 ผ่าน · ≥516 ไม่ผ่าน)
const PLUGIN_DESC_MAX = 500;
function checkPluginDescription(file, description) {
  if (description && description.length > PLUGIN_DESC_MAX)
    err(file, `description ยาว ${description.length} ตัว เกิน ${PLUGIN_DESC_MAX} — claude.ai ไม่รับ plugin นี้ตอนอัปโหลด`);
}
let inspected = 0;
// รายการใน marketplace.json ประกาศ mcpServers เองได้ — checkPlugin ตรวจด้วย (อ่านก่อนเรียก checkPlugin · JSON พังรายงานตอนตรวจ marketplace)
let mpEntries = [];

const err  = (file, msg) => errors.push(`${file}\n      ${msg}`);
const warn = (file, msg) => warns.push(`${file}\n      ${msg}`);

// ---------------------------------------------------------------- frontmatter
/**
 * ตรวจ frontmatter แบบเจาะจงปัญหาที่เกิดจริง ไม่ได้ parse YAML เต็มรูปแบบ
 * กับดักตัวใหญ่ที่สุด: ค่าที่ไม่ได้ครอบด้วยเครื่องหมายคำพูดแล้วมี ": " อยู่ข้างใน
 * YAML จะ parse ทั้งบล็อกไม่ผ่าน → loader ทิ้ง field ทั้งหมด → skill ไม่เคยถูกเรียกเลย
 * และไม่มี error ให้เห็น
 */
function parseFrontmatter(file, text) {
  text = text.replace(/\r\n/g, '\n'); // Windows checkouts use CRLF — same file, not a broken one
  if (!text.startsWith('---\n')) { err(file, 'ไม่มี frontmatter (ต้องขึ้นต้นด้วย ---)'); return null; }
  const end = text.indexOf('\n---', 3);
  if (end === -1) { err(file, 'frontmatter ไม่มีบรรทัดปิด ---'); return null; }

  const fields = {};
  let currentKey = null;

  for (const line of text.slice(4, end).split('\n')) {
    if (!line.trim()) continue;
    const m = line.match(/^([A-Za-z][\w-]*):\s?(.*)$/);
    if (!m) {                                   // บรรทัดต่อของค่าเดิม
      if (currentKey) fields[currentKey] += ' ' + line.trim();
      else err(file, `frontmatter บรรทัดนี้ไม่ใช่ key: value → ${line.slice(0, 60)}`);
      continue;
    }
    currentKey = m[1];
    const value = m[2];
    const quoted = /^".*"$/.test(value) || /^'.*'$/.test(value);
    if (!quoted && /:\s/.test(value)) {
      err(file, `YAML พัง: "${currentKey}" มี ": " อยู่ในค่าที่ไม่ได้ครอบด้วยเครื่องหมายคำพูด\n` +
                `      → YAML parse ไม่ผ่าน ทุก field หายหมด skill จะไม่ถูกเรียกเลยโดยไม่มี error\n` +
                `      แก้: เปลี่ยน ": " เป็น " — " หรือครอบค่าทั้งหมดด้วย "..."`);
    }
    if (!quoted && /^[\[{*&!%@`]/.test(value)) {
      err(file, `YAML พัง: "${currentKey}" ขึ้นต้นด้วย ${value[0]} โดยไม่มีเครื่องหมายคำพูด\n` +
                `      → YAML อ่านเป็น list/object หรือ parse ไม่ผ่าน (เช่น [month|year-end] [--x]) · claude.ai ไม่รับ plugin นี้\n` +
                `      แก้: ครอบค่าด้วย '...' เช่น ${currentKey}: '${value.slice(0, 30)}'`);
    }
    if (!quoted && /^[>|]/.test(value)) warn(file, `"${currentKey}" ใช้ block scalar — loader บางตัวอ่านไม่ได้`);
    fields[currentKey] = quoted ? value.slice(1, -1) : value;
  }
  return fields;
}

// ---------------------------------------------------------------- skill
// skill ที่ตั้ง model ต่างจาก session แล้วรันใน context หลัก = สลับ model กลาง session แล้ว prompt cache แตกทั้งก้อน
// ("that turn is also a model switch" · code.claude.com/docs/en/prompt-caching ดู 2026-11-11) · ใส่ context: fork คู่กันให้รันใน subagent
const MODEL_NO_FORK = 'ตั้ง model: โดยไม่มี context: fork — skill จะสลับ model ใน context หลักแล้ว prompt cache แตก · ใส่ context: fork หรือเอา model ออก';
const modelWithoutFork = (fm) => Boolean(fm?.model) && String(fm.context ?? '') !== 'fork';
const listingEntries = [];   // skill ที่ model เลือกเองได้ ใช้ตรวจงบรายการ skill (lesson-checks ข้อ 13)
function checkSkill(dir) {
  const file = join(dir, 'SKILL.md');
  const slug = basename(dir);
  if (!existsSync(file)) { err(dir, 'ไม่มี SKILL.md'); return; }
  inspected++;

  const text = readFileSync(file, 'utf8');
  const fm = parseFrontmatter(file, text);
  if (!fm) return;

  const { name, description } = fm;

  if (!name) err(file, 'ไม่มี name');
  else {
    if (name !== slug)                       err(file, `name "${name}" ไม่ตรงกับชื่อโฟลเดอร์ "${slug}"`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) err(file, `name "${name}" ต้องเป็น a-z 0-9 และ - เท่านั้น ห้ามขึ้นหรือลงท้ายด้วย -`);
    if (name.length > 64)                    err(file, `name ยาว ${name.length} ตัว เกิน 64`);
    if (/anthropic|claude/i.test(name))      err(file, `name ห้ามมีคำว่า anthropic หรือ claude`);
  }

  if (!description) err(file, 'ไม่มี description');
  else {
    if (description.length > 1024) err(file, `description ยาว ${description.length} ตัว เกิน 1024 — จะถูกตัด`);
    // คำอธิบายทุกตัวถูกโหลดเข้า context ทุก session — ยาวเกินจะดันตัวอื่นตกโควตา
    // คำสั่งที่ผู้ใช้พิมพ์เอง (disable-model-invocation: true) — Claude ไม่ได้ใช้ description เลือก จึงไม่ต้องบอก "ใช้เมื่อไหร่" และไม่อยู่ในรายการ skill
    const userOnly = String(fm['disable-model-invocation']) === 'true';
    // รุ่น lite ใช้แทนตัวเต็ม ไม่เปิดพร้อมกัน และมีไม่เกิน 10 ตัว จึงไม่นับในงบรายการ และใส่คำไทยที่คนพิมพ์จริงได้ยาวกว่า
    const isLite = basename(dirname(dirname(dir))).endsWith('-lite');
    checkDescLength(file, description.length, userOnly || isLite ? COMMAND_DESC_SOFT : SKILL_DESC_SOFT);
    if (userOnly) { /* ตรวจแค่ความยาวกับแท็กด้านบนและล่าง */ }
    else if (description.length < SKILL_DESC_MIN)   warn(file, `description สั้นแค่ ${description.length} ตัว — บอก "ใช้เมื่อไหร่" ให้ครบ ไม่งั้น skill จะไม่ถูกเรียก`);
    if (/<[a-zA-Z/]/.test(description)) err(file, 'description มีแท็ก < > — ไม่อนุญาต');
    // คำขึ้นต้นที่ใช้จริงทั้ง 115 ตัว (นับ 2026-11-30): Use when 85 · for 18 · before 9 · to 3 · ทุกแบบถูกเรียกได้ถ้าตามด้วยงานที่คนขอ
    // หมายเหตุ: \b ใช้กับอักษรไทยไม่ได้ใน JavaScript regex — ตรวจแบบไม่มี word boundary
    if (!userOnly && !/^(use (when|for|to|before)\s|ใช้เมื่อ)/i.test(description)) warn(file, 'description ไม่ได้ขึ้นต้นด้วย "Use when / for / to / before …" หรือ "ใช้เมื่อ …" ตามด้วยงานที่คนขอ');
    if (!userOnly && !isLite) listingEntries.push({ name: `${basename(dirname(dirname(dir)))}:${slug}`, description });
  }

  if (modelWithoutFork(fm)) err(file, MODEL_NO_FORK);

  const bodyLines = text.slice(text.indexOf('\n---', 3) + 4).split('\n').length;
  if (bodyLines > 500) err(file, `เนื้อหา ${bodyLines} บรรทัด เกิน 500 — แยกไป references/`);
  else if (bodyLines > 400) warn(file, `เนื้อหา ${bodyLines} บรรทัด ใกล้เพดาน 500 แล้ว`);

  // ไฟล์อ้างอิงยาว ๆ ควรมีสารบัญ ไม่งั้นจะถูกอ่านแค่บางส่วน
  // เฉพาะ references/ — ไฟล์ที่ตั้งใจให้อ่านเป็นส่วน ๆ
  // assets/ คือของที่ตั้งใจให้คัดลอกไปทั้งไฟล์ สารบัญจะกลายเป็นขยะติดไปด้วย
  for (const sub of ['references']) {
    const d = join(dir, sub);
    if (!existsSync(d)) continue;
    for (const f of readdirSync(d)) {
      if (!f.endsWith('.md')) continue;
      const p = join(d, f);
      const n = readFileSync(p, 'utf8').split('\n').length;
      if (n > 100 && !/^\s*(\||-|\d+\.).*\[.*\]\(#/m.test(readFileSync(p, 'utf8')))
        warn(p, `${n} บรรทัดแต่ไม่มีสารบัญ — ไฟล์ยาวจะถูกอ่านแค่บางส่วน`);
    }
  }
}

// ---------------------------------------------------------------- agent
function checkAgent(file, soft = AGENT_DESC_SOFT) {
  inspected++;
  const stem = basename(file, '.md');
  const fm = parseFrontmatter(file, readFileSync(file, 'utf8'));
  if (!fm) return;
  if (!fm.name) err(file, 'ไม่มี name');
  else if (fm.name !== stem) err(file, `name "${fm.name}" ไม่ตรงกับชื่อไฟล์ "${stem}"`);
  if (!fm.description) err(file, 'ไม่มี description');
  else checkDescLength(file, fm.description.length, soft);
  // agent ใช้คีย์ tools: ส่วน skill/command ใช้ allowed-tools: — ใส่ผิดคีย์ loader จะเงียบ ๆ ไม่สนใจ
  if (fm['allowed-tools']) err(file, 'agent ต้องใช้คีย์ "tools:" ไม่ใช่ "allowed-tools:" — ใส่ผิดคีย์จะถูกเมินเงียบ ๆ');
}

// ---------------------------------------------------------------- plugin
function checkPlugin(dir) {
  const slug = basename(dir);
  const pj = join(dir, '.claude-plugin', 'plugin.json');
  if (!existsSync(pj)) { err(dir, 'ไม่มี .claude-plugin/plugin.json'); return; }
  inspected++;
  let j;
  try { j = JSON.parse(readFileSync(pj, 'utf8')); }
  catch (e) { err(pj, `JSON พัง: ${e.message}`); return; }
  if (j.name !== slug) err(pj, `name "${j.name}" ไม่ตรงกับชื่อโฟลเดอร์ "${slug}"`);
  if (!/^\d+\.\d+\.\d+$/.test(j.version ?? '')) err(pj, `version "${j.version}" ต้องเป็น x.y.z`);
  if (!j.description) warn(pj, 'ไม่มี description');
  checkPluginDescription(pj, j.description);

  for (const sub of ['skills', 'principles', 'agents', 'commands']) {
    const d = join(dir, sub);
    if (!existsSync(d)) continue;
    const isSkillDir = sub === 'skills' || sub === 'principles';
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      if (isSkillDir && statSync(p).isDirectory()) checkSkill(p);
      if (!isSkillDir && e.endsWith('.md')) checkAgent(p, sub === 'agents' ? AGENT_DESC_SOFT : COMMAND_DESC_SOFT);
    }
  }
  const rels = (d, pre = '') => existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? rels(join(d, e.name), `${pre}${e.name}/`) : [`${pre}${e.name}`]) : [];
  const layoutFiles = ['skills', 'principles', 'playbooks'].flatMap((s) => rels(join(dir, s), `${s}/`));
  for (const m of layoutProblems(layoutFiles, j)) err(`plugins/${slug}/${m.split(': ')[0]}`, m.slice(m.indexOf(': ') + 2));

  // MCP server มาได้ 3 ทาง: .mcp.json · "mcpServers" ใน plugin.json (object หรือ path ไปไฟล์ JSON) · รายการใน marketplace.json
  const local = (rel) => { const p = join(dir, rel.replace(/^\.\//, '')); return existsSync(p) ? readFileSync(p, 'utf8') : null; };
  const pins = {};
  const mcp = join(dir, '.mcp.json');
  if (existsSync(mcp)) { inspected++; Object.assign(pins, checkMcpConfig(mcp, readFileSync(mcp, 'utf8'), local)); }
  const inline = [[pj, j.mcpServers], ...mpEntries.filter(e => e?.name === slug).map(e => [`marketplace.json → ${slug}`, e.mcpServers])];
  for (const [where, value] of inline)
    for (const ref of [].concat(value ?? [])) {
      inspected++;
      if (typeof ref === 'string') {
        const body = local(ref);
        if (body === null) err(where, `"mcpServers" ชี้ไป ${ref} ที่ไม่มีอยู่ใน plugin`);
        else Object.assign(pins, checkMcpConfig(join(dir, ref), body, local));
      } else Object.assign(pins, checkMcpServers(`${where} → mcpServers`, ref, local));
    }
  if (Object.keys(pins).length) checkPinnedVersions(pins, markdownFiles(dir).map(([rel, text]) => [join(ROOT, rel), text]));
}

// ---------------------------------------------------------------- MCP server ของ plugin
// .mcp.json เปิด server ทุกครั้งที่เริ่ม session · npx ที่ไม่ล็อกรุ่นหรือใช้ @latest = ดึงโค้ดใหม่จาก npm ทุกรอบโดยไม่มีใครตรวจ
const RUNNERS = /^(npx|bunx|pnpx|uvx)(\.cmd|\.exe)?$/i;
const PINNED = /^(@[\w.-]+\/)?[\w.-]+@\d+\.\d+\.\d+$/;
const FLOATING = /@(latest|next|canary|beta)\b/;
// คืน { แพ็กเกจ: รุ่น } ที่ล็อกไว้ เพื่อตรวจว่าไฟล์อื่นใน plugin อ้างรุ่นเดียวกัน
function checkMcpConfig(file, text, readLocal) {
  let j;
  try { j = JSON.parse(text); } catch (e) { err(file, `JSON พัง: ${e.message}`); return {}; }
  const servers = j?.mcpServers;
  if (!servers || typeof servers !== 'object') { err(file, 'ไม่มี "mcpServers" — Claude Code จะไม่เปิด server ใดเลย'); return {}; }
  return checkMcpServers(file, servers, readLocal);
}
// ตัด comment ของ JavaScript ออก (/* */ และ // ที่ต้นบรรทัดหรือหลังช่องว่าง — ไม่ตัด https://) แล้วเหลือแค่ string literal
const codeStrings = (body) => [...body.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1')
  .matchAll(/(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g)].map(m => m[2]);
// <แพ็กเกจ>@<รุ่น> ใน string · ซ้ายต้องไม่ใช่ตัวอักษร @ / . - เพื่อไม่จับกลางชื่ออื่น
const PKG_SPEC = /(?<![\w@/.-])((?:@[\w.-]+\/)?[a-z0-9][\w.-]*)@([^\s"'`,)\]]*)/gi;
const EXACT = /^\d+\.\d+\.\d+$/;
function checkMcpServers(file, servers, readLocal) {
  const pins = {};
  if (!servers || typeof servers !== 'object') { err(file, '"mcpServers" ต้องเป็น object หรือ path ไปไฟล์ JSON'); return pins; }
  for (const [name, s] of Object.entries(servers)) {
    if (!s?.command && !s?.url) { err(file, `server "${name}" ไม่มี command หรือ url`); continue; }
    const argv = [s.command, ...(s.args ?? [])].filter(a => typeof a === 'string');
    for (const a of argv) if (FLOATING.test(a)) err(file, `server "${name}" ใช้ "${a}" — ห้ามรุ่นลอย ล็อกเลขรุ่น x.y.z`);
    const at = argv.findIndex(a => RUNNERS.test(basename(a)));
    if (at >= 0) {
      const spec = argv.slice(at + 1).find(a => !a.startsWith('-'));
      if (!spec || !PINNED.test(spec)) err(file, `server "${name}" รัน ${basename(argv[at])} "${spec ?? ''}" โดยไม่ล็อกรุ่น — เขียนเป็น <แพ็กเกจ>@x.y.z`);
      else { const i = spec.lastIndexOf('@'); pins[spec.slice(0, i)] = spec.slice(i + 1); }
    }
    // script ของ plugin ที่ server เรียก (launcher) ต้องมีจริง และต้องล็อกรุ่นเหมือนกัน
    for (const a of argv) {
      const m = a.match(/^\$\{CLAUDE_PLUGIN_ROOT\}\/(.+)$/);
      if (!m) continue;
      const body = readLocal(m[1]);
      if (body === null) { err(file, `server "${name}" เรียก ${m[1]} ที่ไม่มีอยู่ใน plugin`); continue; }
      let found = 0;
      for (const str of codeStrings(body))
        for (const [, pkg, ver] of str.matchAll(PKG_SPEC)) {
          if (EXACT.test(ver)) { pins[pkg] = ver; found++; }
          else err(file, `${m[1]} อ้าง "${pkg}@${ver}" — ห้ามรุ่นลอยหรือช่วงรุ่น (@latest · @^ · @~ · @* · @6 · @6.5) ล็อกเลขรุ่น x.y.z`);
        }
      if (!found) err(file, `${m[1]} ไม่มี "<แพ็กเกจ>@x.y.z" ในโค้ด — launcher ต้องล็อกรุ่น`);
    }
  }
  return pins;
}
// เอกสารและคำสั่งใน plugin ที่อ้าง <แพ็กเกจ>@x.y.z ต้องเป็นรุ่นเดียวกับที่ server ใช้
function checkPinnedVersions(pins, files) {
  for (const [pkg, ver] of Object.entries(pins)) {
    const re = new RegExp(`(?<![\\w@/.-])${pkg.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}@(\\d+\\.\\d+\\.\\d+)`, 'g');
    for (const [file, text] of files)
      for (const [, other] of text.matchAll(re))
        if (other !== ver) err(file, `อ้าง ${pkg}@${other} แต่ server ล็อกไว้ที่ ${pkg}@${ver} — แก้ให้ตรงกัน`);
  }
}

// ---------------------------------------------------------------- shared facts
function checkFacts(facts, read) {
  for (const [id, fact] of Object.entries(facts)) {
    for (const rel of fact.files) {
      const body = read(rel);
      if (body === null) { err(rel, `${id}: ไม่มีไฟล์นี้ — ลบออกจาก scripts/check/facts.json หรือแก้ path`); continue; }
      for (const v of [].concat(fact.value))
        if (!body.includes(v)) err(rel, `${id}: ไม่มีค่าปัจจุบัน "${v}" (ตรวจล่าสุด ${fact.checked}) — แก้ไฟล์นี้ หรือแก้ scripts/check/facts.json`);
    }
  }
}

// ---------------------------------------------------------------- retired words
// คำที่เลิกใช้แล้ว (facts.json → retired) ห้ามค้างในไฟล์ที่คนและ agent อ่าน · แจ้งทุกไฟล์ที่เจอในครั้งเดียว ไม่ให้ตามแก้ทีละไฟล์
function checkRetired(retired, files) {
  for (const r of retired) {
    const hits = files.filter(([, text]) => text.includes(r.old)).map(([rel]) => rel);
    if (hits.length) err(hits.join('\n      '), `คำที่เลิกใช้ "${r.old}" ยังค้าง ${hits.length} ไฟล์ — ใช้ ${r.new} (${r.why})`);
  }
}

// ---------------------------------------------------------------- slash commands in the user guides
// คำสั่ง /ชื่อ และ /plugin:ชื่อ ในคู่มือผู้ใช้ต้องพิมพ์ได้จริง
// บทเรียน 2026-12-25: ยุบ skill เมื่อ 2026-11-27 แล้ว USAGE.md ยังสอนคำสั่งเก่า 15 ตัว
// ชื่อเดี่ยวตรวจเฉพาะชื่อ skill ที่ถูกยุบ เพราะ /doctor ของ Claude Code และ /health ของ API เขียนหน้าตาเหมือนกัน
function deadCommands(text, isSkill, isMerged) {
  const out = [];
  text.replace(/\r\n/g, '\n').split('\n').forEach((line, i) => {
    // ต้นบรรทัด หลังเลขข้อ หรือหลัง backtick เท่านั้น · path (/api/x · /tmp/) และช่องเติม (/role-<ชื่อ>) ไม่นับ
    for (const [, name] of line.matchAll(/(?:^\s*(?:\d+\.\s+)?|`)\/([a-z][a-z0-9-]*(?::[a-z][a-z0-9-]*)?)(?=[\s`]|$)/g)) {
      const [plugin, skill] = name.split(':');
      // /skill:ชื่อ เป็นรูปแบบคำสั่งของ Kimi ไม่ใช่ชื่อ plugin
      const dead = skill ? plugin !== 'skill' && !isSkill(plugin, skill) : isMerged(name);
      if (dead) out.push({ at: i + 1, msg: `คู่มือสอนคำสั่ง /${name} ที่ไม่มีจริง — ใช้ชื่อ skill ปัจจุบัน /<plugin>:<skill>` });
    }
  });
  return out;
}

// ---------------------------------------------------------------- markdown tables
// ทุกแถวมีจำนวนช่องเท่าหัวตาราง · แถวที่ขึ้นต้นด้วย | ต้องอยู่ใต้หัวและแถวคั่น |---| (แถวหลุดเพราะบรรทัดว่างคั่นจะแสดงเป็นข้อความ)
// ตาม GFM | ใน `code` ก็คั่นช่อง ต้องเขียน \|
const cellCount = (row) => row.replace(/\\\|/g, '').trim().replace(/^\||\|$/g, '').split('|').length;
function checkTables(file, text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const isRow = (l) => /^\s*\|/.test(l ?? '');
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) { inFence = !inFence; continue; }   // ไม่รู้จัก: โค้ดย่อหน้า 4 ช่อง · HTML comment · ตารางใน blockquote · fence 4 backtick ที่มี ``` ข้างใน
    if (inFence || !isRow(lines[i]) || isRow(lines[i - 1])) continue;
    if (!/^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? '')) { err(`${file}:${i + 1}`, 'แถวตารางไม่มีหัวและแถวคั่น |---| — มักเป็นแถวที่หลุดเพราะมีบรรทัดว่างคั่น'); continue; }
    const want = cellCount(lines[i]);
    for (let j = i + 1; isRow(lines[j]); j++)
      if (cellCount(lines[j]) !== want) err(`${file}:${j + 1}`, `แถวมี ${cellCount(lines[j])} ช่อง แต่หัวตารางมี ${want} ช่อง`);
  }
}

// ---------------------------------------------------------------- relative links
// ลิงก์ระหว่างไฟล์ (skill → reference · playbook → playbook · ../<skill>/SKILL.md) ต้องเปิดได้จริง — พังเงียบเวลาย้าย skill ข้าม plugin
// ตรวจเฉพาะปลายทาง .md · โฟลเดอร์ (ลงท้าย /) · หรือขึ้นต้นด้วย ../ · ลิงก์รูปและข้อความตัวอย่างไม่ตรวจ
// ไม่ตรวจ: ลิงก์ในโค้ด · http · mailto · # · ช่องเติม <…> {…} · ไฟล์ใน assets/ (แม่แบบที่ลิงก์ตามโปรเจกต์ของผู้ใช้)
function checkLinks(file, text, exists) {
  if (/(^|\/)assets\//.test(file)) return;
  const body = text.replace(/\r\n/g, '\n')
    .replace(/^(\s*)(```|~~~)[\s\S]*?^\1\2/gm, (m) => m.replace(/[^\n]/g, ' '))   // คงเลขบรรทัด
    .replace(/`[^`\n]*`/g, (m) => ' '.repeat(m.length));
  body.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const url = m[1];
      if (/^(https?:|mailto:|#|data:)/i.test(url) || /[<>{}]/.test(url)) continue;
      let p = url.split('#')[0].split('?')[0];
      try { p = decodeURI(p); } catch { /* คงตามที่เขียน */ }
      if (!p || !(/\.md$/i.test(p) || p.endsWith('/') || p.startsWith('../'))) continue;
      if (!exists(join(dirname(file), p))) err(`${file}:${i + 1}`, `ลิงก์ "${url}" เปิดไม่ได้ — ถ้าไฟล์อยู่คนละ plugin ให้เขียนชื่อ skill พร้อม plugin แทนลิงก์`);
    }
  });
}

// ---------------------------------------------------------------- playbook
// ทุกขั้นของ playbook บอก "ใคร:" · ชื่อ agent ใน backtick ต้องมีจริง · ขั้นตรวจต้องอยู่หลังขั้นสุดท้ายที่ลงมือทำ
// คนตรวจ = `reviewer` ตัวใหม่ · ผู้ตรวจเฉพาะทางตัวใหม่ที่บรรทัดเขียน READ_ONLY · ผู้ใช้อนุมัติ/ตรวจ (การเลือกทางไม่ใช่การตรวจ)
// คนทำที่ชื่ออยู่หลังคนตรวจในบรรทัดเดียวกัน = ยังไม่ได้ตรวจ · ขั้นของหัวหน้าทีมที่ขึ้นต้นด้วย แก้/เขียน/ร่าง/สร้าง = ลงมือ (ยกเว้นขั้นรายงาน/บันทึก)
// "ตัวเดิม" ได้เฉพาะ "ตัวเดิม (ถือ …)" ไม่เปลี่ยนระดับโมเดล · ผู้ใช้ไม่ทำขั้นกลางงานและไม่มีขั้นรอคำตอบ · ข้อความหลัง "ไม่ต้อง · ห้าม · ไม่ให้" ไม่นับ
const BUILTIN_AGENTS = new Set(['general-purpose', 'Explore', 'Plan']);
const SPECIALISTS = ['design-critic', 'brand-keeper', 'qa-tester', 'security-engineer', 'risk-manager'];
const READ_ONLY = 'อ่านอย่างเดียว · ไม่แก้ไฟล์';
const CHECKER_NAMES = ['reviewer', ...SPECIALISTS];
const CHECKER_TAIL = new RegExp('`(?:[\\w-]+:)?(' +CHECKER_NAMES.join('|') + ')`( ตัวใหม่)?([^·]*)', 'g');   // [1] ชื่อ · [3] คำหลังชื่อ
// งานลงมือ (สรุปผลตรวจให้หัวหน้าทีมเป็นงานของคนตรวจเอง จึงไม่อยู่ในรายการ)
// "จดผล" คือรายงานผลตรวจ · "ทำงาน/ทำตาม" คือสิ่งที่ถูกตรวจ จึงไม่นับ
const MAKE_VERBS = 'เขียน|ร่าง|แก้|เตรียม|คัด|ทิ้ง|จด(?!ผล)|สร้าง|ปรับ|เพิ่ม|ลบ|ทำ(?!งาน|ตาม)|ส่ง|ย้าย|อัปเดต|กรอก|นัด';
// playbook แปลเป็นอังกฤษแล้ว (2026-11-15) → กริยาชุดเดียวกันภาษาอังกฤษ · "record results" คือจดผลตรวจ จึงไม่นับ · ไม่มี "do" เพราะกว้างเกิน
const MAKE_EN = '(?:write|draft|fix|edit|prepare|select|discard|record(?! (?:the )?results?)|create|build|adjust|add|delete|remove|make(?! sure)|send|move|update|fill(?: in)?|schedule)(?:s|es|ed|ing)?\\b';
const REVIEWER_MAKES = new RegExp('(^|แล้ว|และ|ซึ่ง|ช่วย|\\(|\\s)(' + MAKE_VERBS + ')|(^|\\(|\\s)' + MAKE_EN, 'i');   // คำหลังชื่อคนตรวจ
const THEN_MAKES = new RegExp('(แล้ว|และ)\\s*(' + MAKE_VERBS + ')|\\b(then|and)\\s+' + MAKE_EN, 'i');   // ในเนื้อขั้น: "ตรวจ…แล้วเตรียม" (ไม่นับ "· นัด" ที่เป็นรายการคำนาม)
// ขั้นที่มีแต่คนตรวจ: ต้องมีงานตรวจใน 80 ตัวอักษรแรก (ตัดปลายทางลิงก์ออกก่อน) และไม่ขึ้นต้นด้วยงานลงมือ (รายการที่อนุญาต เพราะรายการที่ห้ามเลี่ยงด้วยการเลือกคำได้)
// ข้อจำกัดที่ยังเหลือ: คำกริยานอกรายการหลัง "แล้ว · และ" ยังหลุดได้ — reviewer ตัวใหม่เป็นด่านสุดท้าย
const CHECK_NEAR = /^.{0,80}(ตรวจ|พิสูจน์|รีวิว|ทวน|ยืนยัน|รัน|วัด|เทียบ|ทดสอบ|ให้คะแนน|สแกน|อ่าน|ลอง|กด|เช็ก|\b(?:check|prove|verify|review|re-?read|confirm|run|measure|compare|test|score|scan|read|try|press|click)\w*)/i;
const MAKE_START = /^\d+\. (\*\*)?((เขียน|ร่าง|แก้|เตรียม|คัด|ทิ้ง|จด|สร้าง|ปรับ|เพิ่ม|ลบ|ทำ|สรุป)|(?:do|drop|rewrite|write|draft|fix|edit|prepare|select|discard|record|create|build|adjust|add|delete|remove|make(?! sure)|summari[sz]e)\b)/i;   // ไม่มี "ส่ง · send" เพราะ "ส่ง `reviewer`" คือหัวหน้าทีมส่งงาน
const NEGATED = /(ไม่ต้อง|ห้าม|ไม่ให้|\bdon't\b|\bdo not\b|\bnever\b|\bno need to\b|\bmust not\b)[^·)]*/gi;
const USER_WAIT = /(?<!ไม่)รอ(คำตอบ|ผู้ใช้|ให้ผู้ใช้)|คำยืนยัน[^·]{0,15}(ไปต่อ|ค่อย)|(?<!คำ|ไม่)ถาม(?!รวม)[^·]{0,20}ผู้ใช้|\bwait(?:s|ing)? for (?:the )?(?:user|answer|reply)|\bask(?:s|ing)? (?:the )?user(?![^·]{0,40}\bonce (?:at|up)\b)/i;   // "ถามรวมครั้งเดียวตอนเริ่ม" · "ask … once at the start" ได้
const LEAD_MAKES = /^\d+\. (\*\*)?(แก้|เขียน|ร่าง|สร้าง|ปรับ|(?:fix|rewrite|write|draft|create|build|adjust|edit)\b)|ใคร: หัวหน้าทีม[\s—-]*(แก้|เขียน|ร่าง|สร้าง|ปรับ|(?:fix|rewrite|write|draft|create|build|adjust|edit)\b)/i;
const LEAD_RECORDS = /รายงาน|สรุป|บันทึก|CONTEXT\.md|BUILD-PLAN|IMPROVEMENTS|\blog\b|\breport|\bsummar|\brecord/i;
const RUNS_SCRIPT = /[\w-]+\.(?:mjs|py)\b/;
function checkPlaybook(file, text, hasAgent, hasBash = () => true) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  if (!lines.some(l => /^## ขั้นตอน/.test(l))) { err(file, 'playbook ไม่มีหัวข้อ "## ขั้นตอน"'); return; }
  let steps = 0, lastCheck = 0, lastWork = 0, inSteps = false, inFence = false;
  const userSteps = [];
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    if (/^## /.test(line)) { inSteps = /^## ขั้นตอน/.test(line); continue; }
    const m = inSteps && line.match(/^(\d+)\. /);
    if (!m) continue;
    steps++;
    const at = line.indexOf('ใคร:');
    if (at < 0) { err(file, `ขั้น ${m[1]} ไม่บอก "ใคร:" — ใส่ท้ายบรรทัด: หัวหน้าทีม · ผู้ใช้ · หรือ \`agent\``); continue; }
    const who = line.slice(at + 4);
    const said = who.replace(NEGATED, '');   // "(ไม่ต้องให้ผู้ใช้ตรวจ)" ไม่นับ
    const plain = line.replace(NEGATED, '');
    // คนตรวจอ่านอย่างเดียว: ขั้นที่มีแต่คนตรวจ หรือคำหลังชื่อคนตรวจ ต้องไม่ใช่งานลงมือ (คำในกลุ่ม "ตรวจ…" ไม่นับ เช่น "ตรวจร่าง")
    const isChecker = (n) => n === 'reviewer' || (SPECIALISTS.includes(n) && line.includes(READ_ONLY));
    const actors = [...plain.matchAll(/`([A-Za-z][\w-]*(?::[\w-]+)?)`/g)].map(a => a[1].split(':').pop()).filter(n => hasAgent(n) || BUILTIN_AGENTS.has(n));
    // agent ที่ไม่มี Bash รันสคริปต์ไม่ได้ ขั้นนั้นจะข้ามเงียบ ๆ (เจอ 2026-12-31: brand-keeper ใน icon-set กับ line-asset)
    if (RUNS_SCRIPT.test(line) && actors.length > 0 && !actors.some(hasBash) && !/หัวหน้าทีม/.test(said))
      err(file, `ขั้น ${m[1]}: สั่งรันสคริปต์ แต่ ${actors.join(' · ')} ไม่มี Bash — ให้หัวหน้าทีมรัน หรือใช้ agent ที่มี Bash`);
    const onlyCheckers = actors.length > 0 && actors.every(isChecker) && !/หัวหน้าทีม/.test(said);
    const checkerSays = [...said.matchAll(CHECKER_TAIL)].filter(t => isChecker(t[1])).map(t => t[3]).join(' ');
    const body = line.slice(0, at).replace(NEGATED, '').replace(/\]\([^)]*\)/g, ']');
    const afterCheck = checkerSays.replace(/ตรวจว่า[^·]*/g, '').replace(/ตรวจ(ร่าง|ผล|ซ้ำ)?/g, '')
      .replace(/\b(?:then |and )?the user (?!would\b)\w+[^,·]*/gi, '')   // "then the user sends it" = งานของผู้ใช้ ไม่ใช่ของคนตรวจ
      .replace(/\b(?:check|verif)\w* (?:that|whether)[^·]*/gi, '').replace(/\b(?:check|review|verif)\w*(?: (?:the )?(?:draft|results?))?/gi, '');   // หลัง "ตรวจว่า" คือสิ่งที่ถูกตรวจ · "ตรวจร่าง" คือตรวจ ไม่ใช่ร่าง
    if ((onlyCheckers && (MAKE_START.test(body) || !CHECK_NEAR.test(body) || THEN_MAKES.test(body))) || REVIEWER_MAKES.test(afterCheck))
      err(file, `ขั้น ${m[1]}: คนตรวจ (\`reviewer\` หรือผู้ตรวจเฉพาะทาง) ได้งานลงมือ — ขั้นที่มีแต่คนตรวจต้องเป็นงานตรวจ (ตรวจ · พิสูจน์ · รีวิว · รัน · วัด … ในต้นขั้น ไม่ขึ้นต้นด้วยงานลงมือ) และไม่มี "แล้ว/และ + ${MAKE_VERBS.replace(/\|/g, ' · ')}" · งานลงมือให้ agent สาขาทำ แล้วคนตรวจตรวจ`);
    let checkAt = said.search(/ผู้ใช้(อนุมัติ|ตรวจ)/), workAt = -1;
    if (/^\s*หัวหน้าทีม/.test(who) && LEAD_MAKES.test(plain) && !LEAD_RECORDS.test(plain)) workAt = 0;
    for (const a of said.matchAll(/`([A-Za-z][\w-]*(?::[\w-]+)?)`( ตัวใหม่)?/g)) {   // มีจุด = ชื่อไฟล์ ไม่ใช่ agent
      const name = a[1], base = name.split(':').pop();
      if (!BUILTIN_AGENTS.has(name) && !hasAgent(name)) err(file, `ขั้น ${m[1]}: ไม่มี agent "${name}" ใน plugin นี้`);
      if (name.includes(':') && !line.includes('ถ้าติดตั้ง')) warn(file, `ขั้น ${m[1]}: "${name}" อยู่ plugin อื่น — เขียน "(ถ้าติดตั้ง plugin …)" พร้อมทางสำรอง`);
      const reviews = a[2] && (base === 'reviewer' || (SPECIALISTS.includes(base) && line.includes(READ_ONLY)));
      if (reviews) checkAt = a.index; else workAt = a.index;
    }
    if (workAt >= 0) lastWork = steps;
    if (checkAt >= 0 && workAt < checkAt) lastCheck = steps;
    const kept = [...plain.matchAll(/ตัวเดิม(\s*\([^)]*\))?[^·]*/g)].map(k => k[0]);
    if (kept.some(k => !k.startsWith('ตัวเดิม (ถือ') || /opus|sonnet|haiku/.test(k)))
      err(file, `ขั้น ${m[1]}: "ตัวเดิม" — ใช้ตัวใหม่แล้วส่งงานต่อ ยกเว้นถือของที่ย้ายยาก "ตัวเดิม (ถือ …)" และห้ามเปลี่ยนระดับโมเดล`);
    if (/^\s*ผู้ใช้(?!อนุมัติ|ตรวจ)|ผู้ใช้ตอบ/.test(said) || USER_WAIT.test(plain)) userSteps.push(m[1]);
  }
  if (steps === 0) { err(file, 'playbook ไม่มีขั้นตอนแบบเลขข้อ'); return; }
  if (!lastCheck) err(file, `ไม่มีขั้นที่คนตรวจไม่ใช่คนทำ — ใส่ "ใคร: \`reviewer\` ตัวใหม่" (หรือผู้ตรวจเฉพาะทางที่เขียน "${READ_ONLY}") ในขั้นตรวจ`);
  else if (lastCheck < lastWork) err(file, `ขั้นตรวจสุดท้าย (ขั้น ${lastCheck}) อยู่ก่อนขั้นสุดท้ายที่ลงมือ (ขั้น ${lastWork}) — เพิ่ม "ใคร: \`reviewer\` ตัวใหม่" หลังขั้นนั้น`);
  for (const n of userSteps) err(file, `ขั้น ${n}: ผู้ใช้ทำขั้นกลางงานหรือขั้นนี้รอคำตอบผู้ใช้ — ถามรวมตอนเริ่ม หรือใส่ (รอยืนยัน) แล้วลง "รออนุมัติ" ตอนจบ`);
}

// อักขระควบคุมในไฟล์ .json และ .mjs (ไม่นับ tab และขึ้นบรรทัด) · .json ตรวจค่าที่ parse แล้วด้วย
// เหตุการณ์จริง 2026-10-26 ครั้งที่ 5: heredoc ทำ \\ หายใน skill-router.json · regex \\b กลายเป็น \b ซึ่ง JSON อ่านเป็นอักขระ backspace ขอบคำจึงไม่ทำงาน
const CTRL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/;
function controlChars(rel, text) {
  const out = [];
  text.split('\n').forEach((line, i) => { if (CTRL.test(line)) out.push(`${rel}:${i + 1} มีอักขระควบคุมดิบ — เขียนไฟล์ด้วยเครื่องมือแก้ไฟล์ ไม่ส่งผ่าน heredoc`); });
  if (!rel.endsWith('.json')) return out;
  let data; try { data = JSON.parse(text); } catch { return out; }   // JSON พัง ตัวตรวจอื่นรายงาน
  const walk = (v, path) => {
    if (typeof v === 'string') { if (CTRL.test(v)) out.push(`${rel} ที่ ${path || '(ราก)'} มีอักขระควบคุมหลัง parse (เช่น \\b กลายเป็น backspace) — ใน JSON ต้องเขียน \\\\ ให้ได้ \\ 1 ตัว`); }
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
  };
  walk(data, '');
  return out;
}

/** ชื่อ skill เปล่าใน prompt ที่ไม่มีจริง · คืน [{ at, msg }] · ข้ามบรรทัดในโค้ดบล็อก · ตรวจทุกชื่อในรายการที่คั่นด้วย " · " */
function badBareSkillRefs(text, skillExists, partExists) {
  const out = [];
  const names = (tail) => [...tail.matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
  const gone = (n) => `ไม่มี skill \`${n}\` — ถูกรวมหรือเปลี่ยนชื่อแล้ว ดู CHANGELOG ของ plugin`;
  let fenced = false;
  text.split('\n').forEach((line, i) => {
    if (/^\s*```/.test(line)) { fenced = !fenced; return; }
    if (fenced) return;
    // ชื่อที่ตามหลัง " · " อาจเป็น part อีกตัวของ skill เดียวกัน หรือ skill อื่น ("`ui-craft` part `windows-app-design` · `code-craft`") จึงยอมทั้ง 2 แบบ
    for (const m of line.matchAll(/`([a-z][a-z0-9-]+)` parts? `([a-z0-9-]+)`((?: · `[a-z0-9-]+`)*)/g)) {
      const [, sk, first, tail] = m;
      if (!skillExists(sk)) { out.push({ at: i + 1, msg: gone(sk) }); continue; }
      if (!partExists(sk, first)) out.push({ at: i + 1, msg: `ไม่มี part \`${first}\` ใน skill \`${sk}\`` });
      for (const n of names(tail))
        if (!partExists(sk, n) && !skillExists(n)) out.push({ at: i + 1, msg: `ไม่มีทั้ง part \`${n}\` ใน skill \`${sk}\` และ skill \`${n}\`` });
    }
    // ชื่อที่มี prefix ของ plugin นอก repo (เช่น anthropic-skills:xlsx) ไม่ใช่ของเรา ข้าม · prefix ของเราตรวจโดย badPluginRefs แล้ว
    for (const m of line.matchAll(/\bskills? `([a-z][a-z0-9-]+)`((?: · `[a-z0-9-]+`)*)/g))
      for (const n of [m[1], ...names(m[2])]) if (!skillExists(n)) out.push({ at: i + 1, msg: gone(n) });
  });
  return out;
}

// ---------------------------------------------------------------- 3 ชั้นแยกโฟลเดอร์
// หลักคิดอยู่ principles/<ชื่อ>-principles/ · playbook อยู่ playbooks/ · skill อยู่ skills/ (ผู้ใช้เลือก 2026-12-03)
// principles/ โหลดเป็น skill ได้ก็ต่อเมื่อ plugin.json มี "skills" ที่รวม ./principles/ — ขาดแล้วหลักคิดหายจากรายการเงียบ ๆ (ทดสอบ claude 2.1.335 วันที่ 2026-12-03)
export function layoutProblems(files, manifest) {
  const out = [];
  for (const f of files) {
    if (/^skills\/[^/]+-principles\//.test(f)) out.push(`${f}: หลักคิดต้องอยู่ใน principles/<ชื่อ>/ ไม่ใช่ skills/`);
    if (/^skills\/[^/]+\/references\/(lead-playbook|playbook-[^/]+)\.md$/.test(f)) out.push(`${f}: playbook ต้องอยู่ใน playbooks/ ไม่ใช่ references/ ของ skill`);
    if (/^principles\/[^/]+\.md$/.test(f)) out.push(`${f}: ไฟล์ใน principles/ ต้องอยู่ในโฟลเดอร์ <ชื่อ>-principles/ ที่มี SKILL.md`);
    if (/^principles\/[^/]+\/SKILL\.md$/.test(f) && !/^principles\/[^/]+-principles\//.test(f)) out.push(`${f}: โฟลเดอร์ใน principles/ ต้องชื่อ <ชื่อ>-principles`);
    if (/^playbooks\/[^/]+\//.test(f)) out.push(`${f}: playbook วางตรงใน playbooks/ ไม่ซ้อนโฟลเดอร์ย่อย`);
  }
  const paths = [].concat(manifest?.skills ?? []).map((s) => String(s).replace(/^\.\//, '').replace(/\/$/, ''));
  if (files.some((f) => f.startsWith('principles/'))) {
    if (!paths.includes('principles')) out.push('plugin.json: มีโฟลเดอร์ principles/ แต่ "skills" ไม่มี "./principles/" — หลักคิดจะไม่ถูกโหลด');
    if (!paths.includes('skills')) out.push('plugin.json: "skills" ต้องมี "./skills/" ด้วย เขียนครบทั้ง 2 โฟลเดอร์');
  }
  return out;
}

// ---------------------------------------------------------------- self-test
// กฎ: ตัวตรวจที่ไม่เคยเจออะไรเลย ต้องถือว่าพัง ไม่ใช่ผ่าน
// self-test พิสูจน์ว่ากฎแต่ละข้อยัง "ยิงโดน" เป้าของมันจริง ไม่ได้เขียว ๆ ไปวัน ๆ

function selfTest() {
  const cases = [
    ['YAML พัง',       '---\nname: x\ndescription: Use when foo: bar happens\n---\n', /YAML พัง/],
    ['name ไม่ตรง',     '---\nname: other\ndescription: Use when something happens in a project\n---\n', /ไม่ตรงกับชื่อโฟลเดอร์/],
    ['ไม่มี frontmatter','# hello\n', /ไม่มี frontmatter/],
    ['description ยาว', `---\nname: x\ndescription: Use ${'a'.repeat(1100)}\n---\n`, /เกิน 1024/],
    ['ค่าขึ้นต้นด้วย [', "---\nname: x\ndescription: Use when something happens in a project\nargument-hint: [month|year-end] [--x]\n---\n", /ขึ้นต้นด้วย \[/],
    ['ค่า [ ที่ครอบคำพูดผ่าน', "---\nname: x\ndescription: Use when something happens in a project\nargument-hint: '[--deep]'\n---\n", null],
    ['CRLF ไม่ใช่ error', '---\r\nname: x\r\ndescription: Use when something happens in a project\r\n---\r\n', null],
    ['model ไม่มี fork', '---\nname: x\ndescription: Use when something happens in a project\nmodel: haiku\n---\n', /context: fork/],
    ['model คู่ fork ผ่าน', '---\nname: x\ndescription: Use when something happens in a project\nmodel: haiku\ncontext: fork\n---\n', null],
  ];
  let ok = 0;
  for (const [label, text, expect] of cases) {
    errors.length = 0;
    const fm = parseFrontmatter('x/SKILL.md', text);
    if (fm) {
      if (fm.name && fm.name !== 'x') err('x/SKILL.md', `name "${fm.name}" ไม่ตรงกับชื่อโฟลเดอร์ "x"`);
      if (fm.description?.length > 1024) err('x/SKILL.md', `description ยาว ${fm.description.length} ตัว เกิน 1024`);
      if (modelWithoutFork(fm)) err('x/SKILL.md', MODEL_NO_FORK);
    }
    const hit = expect ? errors.some(e => expect.test(e)) : errors.length === 0;
    console.log(`  ${hit ? '✅' : '❌'} ${label}`);
    if (hit) ok++;
  }
  // facts: ไฟล์ที่ค่าเก่าค้างต้องโดนจับ ไฟล์ที่ค่าตรงต้องผ่าน
  const facts = { cap: { value: '17,500', checked: 'test', files: ['old.md', 'new.md'] } };
  errors.length = 0;
  checkFacts(facts, (rel) => (rel === 'old.md' ? 'ฐาน 15,000' : 'ฐาน 17,500'));
  const factHit = errors.length === 1 && errors[0].startsWith('old.md');
  console.log(`  ${factHit ? '✅' : '❌'} facts ค่าเก่าค้าง`);
  if (factHit) ok++;
  // plugin description: 516 ตัวต้องโดนจับ 488 ตัวต้องผ่าน
  errors.length = 0;
  checkPluginDescription('x/plugin.json', 'a'.repeat(516));
  checkPluginDescription('y/plugin.json', 'a'.repeat(488));
  const descHit = errors.length === 1 && errors[0].startsWith('x/');
  console.log(`  ${descHit ? '✅' : '❌'} plugin description เกิน 500`);
  if (descHit) ok++;
  // playbook: ขาด ใคร: · agent ไม่มีจริง · ไม่มีคนตรวจ ต้องโดนจับ · แบบถูกต้องต้องผ่าน
  const has = (n) => ['reviewer', 'developer', 'qa-tester', 'x:writer'].includes(n);
  const pb = (steps) => `# playbook\n\n## ขั้นตอน\n\n${steps}\n\n## จบเมื่อ\n`;
  const pbCases = [
    [pb('1. ทำ · ใคร: หัวหน้าทีม\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 0],
    [pb('1. ทำ\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `ghost`\n2. ตรวจ · ใคร: ผู้ใช้อนุมัติ'), 1],
    [pb('1. ทำ · ใคร: ผู้ใช้ให้ข้อมูล\n2. ตรวจ · ใคร: หัวหน้าทีม (ไม่ต้องให้ผู้ใช้ตรวจ · ไม่ต้องเรียก `reviewer` ตัวใหม่)'), 2],
    // ขั้นตรวจต้องอยู่หลังขั้นสุดท้ายที่ลงมือ · การเลือกทางไม่ใช่การตรวจ · ตัวเดิม · ผู้ใช้กลางงาน
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่\n3. แก้ต่อ · ใคร: `developer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่ · `reviewer` ตัวใหม่ตรวจ\n2. รายงาน · ใคร: หัวหน้าทีม'), 0],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. เลือกทาง · ใคร: หัวหน้าทีม (ผู้ใช้เลือก · ผู้ใช้ตัดสิน)'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวเดิม\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวเดิม (ถือ server ที่รันอยู่)\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 0],
    [pb('1. ทำ · ใคร: `developer` ตัวเดิม (ถือไฟล์ · `model: opus`)\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตั้งเป้า · ใคร: ผู้ใช้\n3. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: หัวหน้าทีม (ห้ามให้ผู้ใช้ตรวจ)\n2. ตรวจ · ใคร: หัวหน้าทีม (ไม่ให้ `reviewer` ตัวใหม่ดู)'), 1],
    [pb('1. ทำ · ใคร: หัวหน้าทีม\n   ```\n2. x\n   ```\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 0],
    [pb('1. ทำ · ใคร: หัวหน้าทีม\n2. ตรวจ · ใคร: หัวหน้าทีม'), 1],
    [pb('1. ทำ · ใคร: `general-purpose` ตัวใหม่\n2. ตรวจ · ใคร: หัวหน้าทีม'), 1],
    [pb('1. ทำ · ใคร: หัวหน้าทีม (ไม่ต้องถามผู้ใช้)\n2. ตรวจ · ใคร: หัวหน้าทีม'), 1],
    [pb('1. ทำ · ใคร: หัวหน้าทีม เขียน `CONTEXT.md`\n2. ตรวจ · ใคร: ผู้ใช้อนุมัติ'), 0],
    [pb('```\n1. ตัวอย่าง\n```\n1. ทำ · ใคร: หัวหน้าทีม\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 0],
    // ผู้ตรวจเฉพาะทางนับเมื่อเขียนว่าอ่านอย่างเดียว · คนทำหลังคนตรวจในบรรทัดเดียว · หัวหน้าทีมลงมือ · ตัวเดิม/รอผู้ใช้ทั้งบรรทัด
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. เขียน test · ใคร: `qa-tester` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. วัดผล · ใคร: `qa-tester` ตัวใหม่ (อ่านอย่างเดียว · ไม่แก้ไฟล์)'), 0],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจแล้วแก้ · ใคร: `reviewer` ตัวใหม่ตรวจ · `developer` ตัวใหม่แก้'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่\n3. แก้ตามผลตรวจ · ใคร: หัวหน้าทีม'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่\n3. เขียนรายงาน · ใคร: หัวหน้าทีม'), 0],
    [pb('1. ให้ `developer` ตัวเดิมแก้ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. เลือกทาง · ใคร: หัวหน้าทีม ถามผู้ใช้ให้เลือก แล้วรอคำตอบ\n3. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. รวมคำถาม · ใคร: หัวหน้าทีมถาม · ผู้ใช้ตอบ\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. คำถามที่ต้องให้ผู้ใช้ตอบลง "ค้างอยู่" · ใคร: หัวหน้าทีม (ถามรวมครั้งเดียวตอนเริ่ม)\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 0],
    // ช่องหลุดที่รอบตรวจ 2026-10-12 เจอ: กริยา "ปรับ" · ขีดหลัง "หัวหน้าทีม" · รอผู้ใช้แบบอ้อม
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่\n3. ปรับโค้ดตามผลตรวจ · ใคร: หัวหน้าทีม'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ตรวจ · ใคร: `reviewer` ตัวใหม่\n3. ปิดงาน · ใคร: หัวหน้าทีม — แก้ข้อที่เหลือ'), 1],
    [pb('1. ทำ · ใคร: `developer` ตัวใหม่\n2. ส่งให้ผู้ใช้ดู ได้คำยืนยันแล้วจึงไปต่อ · ใคร: หัวหน้าทีม\n3. ตรวจ · ใคร: `reviewer` ตัวใหม่'), 1],
    // playbook ภาษาอังกฤษ (2026-11-15): กติกาเดียวกันต้องจับได้
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่\n3. Fix what the review found · ใคร: หัวหน้าทีม'), 1],
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่\n3. Write the report · ใคร: หัวหน้าทีม'), 0],
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Pick a path · ใคร: หัวหน้าทีม asks the user, then waits for the answer\n3. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. Collect questions · ใคร: หัวหน้าทีม (ask the user once at the start)\n2. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่'), 0],
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Pick a path · ใคร: หัวหน้าทีม asks the user which one\n3. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่'), 1],
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่\n3. Rewrite the intro after review · ใคร: หัวหน้าทีม'), 1],
    [pb('1. Build it · ใคร: `developer` ตัวใหม่\n2. Check (ตรวจ) · ใคร: `reviewer` ตัวใหม่\n3. Fix the login bug · ใคร: หัวหน้าทีม'), 1],
  ];
  const pbHit = pbCases.every(([text, n]) => { errors.length = 0; checkPlaybook('p.md', text, has); return errors.length === n; });
  console.log(`  ${pbHit ? '✅' : '❌'} playbook ใคร: · agent มีจริง · มีคนตรวจ`);
  if (pbHit) ok++;
  // ขั้นที่รันสคริปต์ต้องมีคนที่รันได้
  const bashCases = [['`developer` ตัวใหม่', 1], ['`qa-tester` ตัวใหม่', 0], ['หัวหน้าทีมรัน · `developer` ตัวใหม่', 0]];
  const bashHit = bashCases.every(([who, n]) => {
    errors.length = 0;
    checkPlaybook('p.md', pb(`1. Run \`check.mjs\` · ใคร: ${who}\n2. ตรวจ · ใคร: \`reviewer\` ตัวใหม่`), has, (name) => name !== 'developer');
    return errors.length === n;
  });
  console.log(`  ${bashHit ? '✅' : '❌'} playbook ขั้นที่รันสคริปต์ต้องมีคนที่มี Bash`);
  if (bashHit) ok++;
  // agent ข้าม plugin ต้องเขียน "ถ้าติดตั้ง" (D13)
  const xpb = (who) => pb(`1. ทำ · ใคร: ${who}\n2. ตรวจ · ใคร: \`reviewer\` ตัวใหม่`);
  warns.length = 0; checkPlaybook('p.md', xpb('`x:writer` ตัวใหม่'), has);
  const xBad = warns.length === 1;
  warns.length = 0; checkPlaybook('p.md', xpb('`x:writer` ตัวใหม่ (ถ้าติดตั้ง plugin `x` ไม่มีก็ `general-purpose`)'), has);
  const xHit = xBad && warns.length === 0;
  console.log(`  ${xHit ? '✅' : '❌'} playbook agent ข้าม plugin ต้องบอก "ถ้าติดตั้ง"`);
  if (xHit) ok++;
  // description: agent เตือนเกิน 120 · skill เตือนเกิน 70 · command เตือนเกิน 150 · ทุกชนิด error เกิน 160
  errors.length = 0; warns.length = 0;
  checkDescLength('a', 121, AGENT_DESC_SOFT); checkDescLength('s', 71, SKILL_DESC_SOFT);
  checkDescLength('ok', 70, SKILL_DESC_SOFT); checkDescLength('cmd', 150, COMMAND_DESC_SOFT);
  checkDescLength('big', 161, COMMAND_DESC_SOFT);
  const lenHit = warns.length === 2 && errors.length === 1 && errors[0].startsWith('big');
  console.log(`  ${lenHit ? '✅' : '❌'} description agent 120 · skill 70 · command 150 · error 160`);
  if (lenHit) ok++;
  // บทเรียน 2026-10-12 — กรณีทดสอบคือข้อความจริงจากเหตุการณ์ ต้องล้มกับของเดิม และผ่านกับที่แก้แล้ว
  // คนตรวจได้งานลงมือ: warranty-claim ขั้น 3 · side-project ขั้น 3 (ข้อความก่อนแก้)
  const rv = (step) => { errors.length = 0; checkPlaybook('p.md', pb(`1. ทำ · ใคร: \`developer\` ตัวใหม่\n${step}`), has); return errors.some(e => /ได้งานลงมือ/.test(e)); };
  const rvHit = rv('2. ถ้าจะเคลม ให้ตรวจว่ายังอยู่ในประกัน อ่านเงื่อนไขยกเว้น แล้วเตรียมเอกสาร · ใคร: `reviewer` ตัวใหม่')
    && rv('2. เขียนนิยาม "เสร็จ" ที่ตรวจได้ 3–5 ข้อ · ใคร: `reviewer` ตัวใหม่')
    && !rv('2. เขียนนิยาม "เสร็จ" ที่ตรวจได้ 3–5 ข้อ · ใคร: `developer` ตัวใหม่เขียน · `reviewer` ตัวใหม่ตรวจว่าทุกข้อวัดได้')
    && !rv('2. ตรวจทั้งชุด — การแก้ที่เก็บ · ค่าดิบ · ใคร: `reviewer` ตัวใหม่')
    // ทางเลี่ยงที่ reviewer รอบ 1 ลองแล้วหลุด · และถ้อยคำตรวจที่ต้องไม่โดนจับ
    && rv('2. ทำเอกสารแจ้งศูนย์ · ใคร: `reviewer` ตัวใหม่')
    && rv('2. รอบตรวจ · ใคร: `reviewer` ตัวใหม่ตรวจแล้วแก้ไฟล์ที่ผิด')
    && rv('2. รอบตรวจ · ใคร: `reviewer` ตัวใหม่ตรวจและเขียนสรุปส่งผู้ใช้')
    && !rv('2. ตรวจว่ารายการที่ให้แก้ครบทุกข้อ · ใคร: `reviewer` ตัวใหม่')
    && !rv('2. รอบตรวจ · ใคร: `reviewer` ตัวใหม่ตรวจผลแล้วสรุปข้อที่เจอให้หัวหน้าทีม')
    // reviewer รอบ 2: จับเกินหลัง "ตรวจว่า" · ถ้อยคำตรวจที่เป็นธรรมชาติ · ทางเลี่ยงด้วยคำกริยาอื่น
    && !rv('2. รอบตรวจ · ใคร: `reviewer` ตัวใหม่ตรวจว่าแก้ครบ')
    && !rv('2. ลองกดทุกปุ่มใน mockup · ใคร: `reviewer` ตัวใหม่')
    && !rv('2. รันเทสต์แล้วจดผลลงตาราง · ใคร: `reviewer` ตัวใหม่')
    && rv('2. ตรวจเอกสาร แล้วส่งอีเมลถึงลูกค้า · ใคร: `reviewer` ตัวใหม่')
    && rv('2. รอบตรวจ · ใคร: `reviewer` ตัวใหม่ (เขียนไฟล์แก้เอง)')
    // ภาษาอังกฤษ (2026-11-15)
    && rv('2. Write the fix · ใคร: `reviewer` ตัวใหม่')
    && rv('2. Check (ตรวจ) the files, then fix what is wrong · ใคร: `reviewer` ตัวใหม่')
    && rv('2. Review round · ใคร: `reviewer` ตัวใหม่ checks and writes a summary for the user')
    && !rv('2. Check (ตรวจ) that every item is fixed · ใคร: `reviewer` ตัวใหม่')
    && !rv('2. Run the tests and record results in the table · ใคร: `reviewer` ตัวใหม่')
    && !rv('2. Draft the message · ใคร: หัวหน้าทีม drafts · `reviewer` ตัวใหม่ checks the draft, then the user sends it')
    && !rv('2. Review round · ใคร: `reviewer` ตัวใหม่ checks that every item is fixed')
    && rv('2. Review round · ใคร: `reviewer` ตัวใหม่ checks the page as the user would, then fixes the layout')
    && rv('2. Do the fixes, then check · ใคร: `reviewer` ตัวใหม่');
  console.log(`  ${rvHit ? '✅' : '❌'} คนตรวจได้งานลงมือ (warranty-claim · side-project)`);
  if (rvHit) ok++;
  // แถวหลุดตารางเพราะบรรทัดว่างคั่น: brainstormer แถว "ไม่ทำ" · จำนวนช่องไม่ตรงหัว
  const tb = (text) => { errors.length = 0; checkTables('t.md', text); return errors.length; };
  const head = '| ทาง | แรง |\n|---|---|\n| ก. | เล็ก |\n';
  const tbHit = tb(head + '\n| ไม่ทำ | ไม่มี |\n') === 1 && tb(head + '| ไม่ทำ | ไม่มี |\n') === 0
    && tb(head + '| ไม่ทำ |\n') === 1 && tb('```\n| a |\n```\n' + head) === 0 && tb('~~~\n| a |\n~~~\n' + head) === 0
    && tb('| `a\\|b` | x |\n|---|---|\n| 1 | 2 |\n') === 0 && tb('| `a|b` | x |\n|---|---|\n| 1 | 2 |\n') >= 1;   // GFM: | ใน code ก็คั่นช่อง
  console.log(`  ${tbHit ? '✅' : '❌'} ตาราง markdown แถวหลุด · จำนวนช่อง`);
  if (tbHit) ok++;
  // คำที่เลิกใช้: docs/USAGE.md ก่อนแก้ (commit 24dbac3) ต้องโดนจับ หลังแก้ต้องผ่าน
  errors.length = 0;
  checkRetired([{ old: '`ตรวจจริง` · `อนุมาน` · `เดา`', new: 'ป้าย 4 คำ', why: 'test' }], [
    ['old.md', '| คำตอบตอนจบ | ทุกข้ออ้างมีป้าย `ตรวจจริง` · `อนุมาน` · `เดา` · ข้อเสนอปรับปรุงไม่เกิน 3 ข้อ |'],
    ['new.md', '| คำตอบตอนจบ | ทุกข้ออ้างมีป้าย `ตรวจจริง` · `จากแหล่ง` · `อนุมาน` · `ยังไม่ตรวจ` |']]);
  const reHit = errors.length === 1 && errors[0].startsWith('old.md') && !errors[0].includes('new.md');
  console.log(`  ${reHit ? '✅' : '❌'} คำที่เลิกใช้ (ป้าย \`เดา\` ใน docs)`);
  if (reHit) ok++;
  // คำสั่งในคู่มือ: ชื่อที่ถูกยุบต้องโดนจับทั้งในตาราง โค้ดบล็อก และหลังเลขข้อ · คำสั่งจริงกับ path ต้องผ่าน
  const dead = deadCommands('| `/old-one x` |\n```\n/old-two\n3. /old-three y\n/dev:gone\n```\n/dev:real x\n`/pending` `/plugin` `/skill:any` `/api/health` POST /api\n`/role-<ชื่อ>`',
    (p, n) => p === 'dev' && n === 'real', (n) => n.startsWith('old-'));
  const deadHit = dead.map((d) => d.at).join() === '1,3,4,5';
  console.log(`  ${deadHit ? '✅' : '❌'} คำสั่งในคู่มือที่ไม่มีจริงโดนจับ · คำสั่งจริงและ path ผ่าน`);
  if (deadHit) ok++;
  // .mcp.json: @latest · npx ไม่ล็อกรุ่น · JSON พัง · launcher หาย/รุ่นลอย ต้องโดนจับ · แบบที่ล็อกรุ่นผ่าน launcher ต้องผ่าน · รุ่นในเอกสารต้องตรง
  const mcp = (servers, files = {}) => {
    errors.length = 0;
    const pins = checkMcpConfig('m/.mcp.json', typeof servers === 'string' ? servers : JSON.stringify({ mcpServers: servers }), (rel) => files[rel] ?? null);
    return [errors.length, pins];
  };
  const launcher = { 'scripts/l.mjs': 'export const P = "demo-mcp@6.5.0";' };
  const viaLauncher = { demo: { command: 'node', args: ['${CLAUDE_PLUGIN_ROOT}/scripts/l.mjs'] } };
  const pinErr = (text) => { errors.length = 0; checkPinnedVersions({ 'demo-mcp': '6.5.0' }, [['d.md', text]]); return errors.length; };
  const mcpHit = mcp({ demo: { command: 'npx', args: ['-y', 'demo-mcp@latest', 'mcp'] } })[0] >= 1
    && mcp({ demo: { command: 'npx', args: ['-y', 'demo-mcp', 'mcp'] } })[0] === 1
    && mcp({ demo: { command: 'cmd.exe', args: ['/d', '/c', 'npx', '-y', 'demo-mcp', 'mcp'] } })[0] === 1
    && mcp({ demo: { command: 'npx', args: ['-y', 'demo-mcp@6.5.0', 'mcp'] } })[0] === 0
    && mcp('{ "mcpServers": ')[0] === 1
    && mcp(viaLauncher)[0] === 1
    && mcp(viaLauncher, { 'scripts/l.mjs': 'spawn("npx", ["-y", "demo-mcp@latest"])' })[0] >= 1
    && mcp(viaLauncher, launcher)[0] === 0 && mcp(viaLauncher, launcher)[1]['demo-mcp'] === '6.5.0'
    && pinErr('npx -y demo-mcp@6.4.0 doctor') === 1 && pinErr('npx -y demo-mcp@6.5.0 doctor · ห้าม demo-mcp@latest') === 0;
  // ช่วงรุ่นและรุ่นไม่ครบ ต้องโดนจับทั้งใน .mcp.json (ทุก runner) และใน launcher · comment ไม่นับ · ชื่อที่ซ้อนในชื่ออื่นไม่นับ
  const ranged = ['^6.5.0', '~6.5.0', '*', '6', '6.5'];
  const rangeHit = ['npx', 'bunx', 'pnpx', 'uvx'].every(r => ranged.every(v => mcp({ s: { command: r, args: ['-y', `demo-mcp@${v}`] } })[0] === 1)
      && mcp({ s: { command: r, args: ['pkg-x@1.2.3'] } })[0] === 0 && mcp({ s: { command: r, args: ['-y', 'pkg-x'] } })[0] === 1)
    && ranged.every(v => mcp(viaLauncher, { 'scripts/l.mjs': `export const P = "demo-mcp@${v}";` })[0] === 2)   // ช่วงรุ่น + ไม่มีรุ่นที่ล็อก
    && mcp(viaLauncher, { 'scripts/l.mjs': 'spawn("npx", ["-y", "demo-mcp", "mcp"])' })[0] === 1
    && mcp(viaLauncher, { 'scripts/l.mjs': '// เดิมใช้ "demo-mcp@latest"\n/* "demo-mcp@^6" */\nconst P = "demo-mcp@6.5.0"; const r = "https://registry.npmjs.org/";' })[0] === 0
    && mcp(viaLauncher, { 'scripts/l.mjs': '// "demo-mcp@6.5.0"\nconst P = "demo-mcp";' })[0] === 1
    && pinErr('xdemo-mcp@6.4.0 · @scope/demo-mcp@6.4.0 · foo/demo-mcp@6.4.0') === 0;
  console.log(`  ${mcpHit && rangeHit ? '✅' : '❌'} .mcp.json ห้ามรุ่นลอยหรือช่วงรุ่น · launcher ต้องล็อกรุ่น (comment ไม่นับ) · รุ่นในเอกสารตรงกัน`);
  if (mcpHit && rangeHit) ok++;
  // mcpServers ที่ประกาศใน plugin.json (object และ path) และใน marketplace.json ต้องโดนตรวจเหมือน .mcp.json
  const tmp = mkdtempSync(join(tmpdir(), 'vm-'));
  const plug = (name, pj, files = {}) => {
    const d = join(tmp, name);
    mkdirSync(join(d, '.claude-plugin'), { recursive: true });
    writeFileSync(join(d, '.claude-plugin', 'plugin.json'), JSON.stringify({ name, version: '0.1.0', description: 'test', ...pj }));
    for (const [rel, body] of Object.entries(files)) writeFileSync(join(d, rel), body);
    errors.length = 0; checkPlugin(d); return errors.length;
  };
  const bad = { s: { command: 'npx', args: ['-y', 'demo-mcp@^6'] } }, good = { s: { command: 'npx', args: ['-y', 'demo-mcp@6.5.0'] } };
  let inlineHit;
  try {
    inlineHit = plug('p1', { mcpServers: bad }) === 1 && plug('p2', { mcpServers: good }) === 0
      && plug('p3', { mcpServers: './m.json' }, { 'm.json': JSON.stringify({ mcpServers: bad }) }) === 1
      && plug('p4', { mcpServers: './none.json' }) === 1;
    mpEntries = [{ name: 'p5', mcpServers: bad }];
    inlineHit = inlineHit && plug('p5', {}) === 1;
  } finally { mpEntries = []; rmSync(tmp, { recursive: true, force: true }); }
  console.log(`  ${inlineHit ? '✅' : '❌'} mcpServers ใน plugin.json และ marketplace.json โดนตรวจเหมือน .mcp.json`);
  if (inlineHit) ok++;
  // ลิงก์: ไฟล์ที่ไม่มีต้องโดนจับ · ลิงก์ในโค้ด แม่แบบใน assets/ ช่องเติม รูป และคำตัวอย่าง ต้องไม่โดน
  errors.length = 0;
  const have = new Set(['p/skills/a/references/r.md', 'p/skills/b/SKILL.md'].map((x) => join(x)));
  const exists = (p) => have.has(join(p));
  checkLinks('p/skills/a/SKILL.md', '[r](references/r.md) [b](../b/SKILL.md) [x](../gone/SKILL.md)\n`[c](../c/SKILL.md)` [f](figures/x.png) [t](<CODE>.md) [w](link)\n```\n[d](../d/SKILL.md)\n```\n', exists);
  checkLinks('p/skills/a/assets/t.md', '[s](srs.md)', exists);
  const linkHit = errors.length === 1 && errors[0].includes('../gone/SKILL.md') && errors[0].startsWith('p/skills/a/SKILL.md:1');
  console.log(`  ${linkHit ? '✅' : '❌'} ลิงก์ไปไฟล์ที่ไม่มีโดนจับ · โค้ด แม่แบบ ช่องเติม รูป ไม่โดน`);
  if (linkHit) ok++;
  // บทเรียนทีม 4 ข้อ (lesson-checks.mjs): ของเสียต้องโดนจับ ของดีต้องผ่าน
  const lt = mkdtempSync(join(tmpdir(), 'lesson-'));
  let lessonHit;
  try {
    const inst = join(lt, 'installed.json');
    writeFileSync(inst, JSON.stringify({ plugins: { 'a@sqt-marketplace': [{ version: '2.7.0' }], 'b@sqt-marketplace': [{ version: '1.0.0' }], 'c@other': [{ version: '0.1.0' }] } }));
    const old = installedOlder(inst, { a: '2.21.0', b: '1.0.0', c: '9.0.0' });
    lessonHit = old.length === 1 && old[0].includes('"a"') && installedOlder(join(lt, 'none.json'), { a: '2.21.0' }).length === 0;
  } finally { rmSync(lt, { recursive: true, force: true }); }
  console.log(`  ${lessonHit ? '✅' : '❌'} plugin ในเครื่องเก่ากว่า repo โดนเตือน · รุ่นเท่ากัน plugin ตลาดอื่น ไม่มีไฟล์ ไม่โดน`);
  if (lessonHit) ok++;
  const rg = regressionNeverSeen('x-regression', '# ยังไม่เคยเห็นจริง: รอบแดงผ่าน\nname: x\n').length === 1
    && regressionNeverSeen('x-guard', '# ยังไม่เคยเห็นจริง\n').length === 0
    && regressionNeverSeen('x-regression', '# อาการที่กัน: เห็นจริง 2026-10-24\n# (ยังไม่ได้เห็นจริง) อีกจุด\n').length === 0
    && regressionNeverSeen('x-regression', '# อาการเดิม (2026-10-23): agent เขียนผิด\n').length === 0
    && regressionNeverSeen('x-regression', '# อาการที่กันไว้ (2026-10-27): x\n').length === 1;
  console.log(`  ${rg ? '✅' : '❌'} -regression ที่ยังไม่เคยเห็นพลาดจริงโดนจับ · -guard และเคสที่เห็นจริงผ่าน`);
  if (rg) ok++;
  const dc = undatedClaims('| x | ✅ รันทดสอบแล้ว |\n').length === 1 && undatedClaims('| x | ✅ รันทดสอบแล้ว 2026-09-01 |\n').length === 0
    && undatedClaims('ต้องรันจริงก่อนส่ง\n- [ ] ตรวจจริงแล้ว\n').length === 0;
  console.log(`  ${dc ? '✅' : '❌'} อ้างว่าทดสอบจริงโดยไม่มีวันที่โดนเตือน · มีวันที่ กฎ และช่องติ๊กผ่าน`);
  if (dc) ok++;
  const pt = promptTestLine('# t\n\nยังไม่ได้ทดสอบจริง\n').length === 0 && promptTestLine('# t\n\nทดสอบจริง: 2026-10-24 · ฉบับ 1\n').length === 0
    && promptTestLine('# t\n\nข้อความ\n').length === 1;
  console.log(`  ${pt ? '✅' : '❌'} prompt ไม่มีบรรทัดสถานะทดสอบจริงโดนจับ · มีบรรทัดผ่าน`);
  if (pt) ok++;
  const bs = bigSkills([{ rel: 'a', bytes: 25000 }, { rel: 'b', bytes: 30000 }, { rel: 'c', bytes: 900 }]);
  const big = bs.length === 1 && bs[0].includes('2 ไฟล์') && bs[0].indexOf('b 30000') < bs[0].indexOf('a 25000') && bigSkills([{ rel: 'c', bytes: 900 }]).length === 0;
  console.log(`  ${big ? '✅' : '❌'} SKILL.md ใหญ่เกินเตือนบรรทัดเดียว เรียงใหญ่ก่อน · ไฟล์เล็กไม่โดน`);
  if (big) ok++;
  const ub = unbumpedPlugins(['plugins/a/SKILL.md', 'plugins/b/x.md', 'plugins/c/y.md', 'docs/z.md'], { a: '1.0.0', b: '2.0.0' }, { a: '1.0.0', b: '2.0.1', c: '0.1.0' });
  const bump = ub.length === 1 && ub[0].includes('"a"') && unbumpedPlugins([], { a: '1.0.0' }, { a: '1.0.0' }).length === 0;
  console.log(`  ${bump ? '✅' : '❌'} เนื้อเปลี่ยนไม่ขึ้นรุ่นโดนจับ · ขึ้นรุ่นแล้ว · plugin ใหม่ · ไฟล์นอก plugins ไม่โดน`);
  if (bump) ok++;
  const entry = (n) => ({ name: 'p:s', description: 'x'.repeat(n) });
  const lb = listingOverBudget([entry(3000), entry(3000)], 1000).length === 1 && listingOverBudget([entry(300)], 1000).length === 0;
  console.log(`  ${lb ? '✅' : '❌'} รายการ skill รวมเกินงบ token โดนเตือน · ไม่เกินไม่โดน`);
  if (lb) ok++;
  const table = (n) => `# t\r\n\r\n## การตัดสินใจ\r\n| วันที่ | เลือก |\r\n|---|---|\r\n${'| x | y |\r\n'.repeat(n)}\r\n## รอผู้ใช้\r\n| a | b |\r\n|---|---|\r\n| 1 | 2 |\r\n`;
  const dr = decisionRows(table(21)).length === 1 && decisionRows(table(20)).length === 0 && decisionRows('# t\n').length === 0;
  console.log(`  ${dr ? '✅' : '❌'} ตารางการตัดสินใจ 21 แถวโดนเตือน · 20 แถว · ตารางหัวข้ออื่น · ไม่มีตาราง ไม่โดน`);
  if (dr) ok++;
  // เหตุการณ์จริง 2026-10-25: แก้สำเนา core-rules.md แล้ว sync เขียนทับ · แถว IMPROVEMENTS ที่ \r กลายเป็น CR ดิบ
  const src = 'กฎ\n', newer = 'กฎ\nกฎใหม่ในต้นฉบับ\n';
  const rc = rulesCopyAction(rulesHeader(src) + src, src).problem === undefined
    && rulesCopyAction(src, src).write === true                                          // สำเนาเก่าที่ยังไม่มีหัว → เขียนได้
    && rulesCopyAction(rulesHeader(src) + src, newer).write === true                     // ต้นฉบับเปลี่ยน สำเนาไม่มีใครแตะ → เขียนได้
    && rulesCopyAction(rulesHeader(src) + 'กฎ\nที่แก้ในสำเนา\n', src).write === false     // แก้สำเนา (เหตุการณ์จริง)
    && rulesCopyAction(rulesHeader(src) + 'กฎ\nที่แก้ในสำเนา\n', newer).write === false;  // แก้สำเนาแล้วต้นฉบับถูกแก้ทีหลัง
  console.log(`  ${rc ? '✅' : '❌'} สำเนา core-rules.md ที่ถูกแก้มือ sync ไม่เขียนทับ แม้ต้นฉบับถูกแก้ทีหลัง · สำเนาที่ไม่มีใครแตะเขียนทับได้`);
  if (rc) ok++;
  const cr = loneCR('| 2026-10-25 | sync-docs ตัด \r ก่อนเทียบ |\r\n').length === 1 && loneCR('a\r\nb\r\n').length === 0 && loneCR('a\nb\n').length === 0;
  console.log(`  ${cr ? '✅' : '❌'} CR ดิบกลางบรรทัดโดนจับ · ไฟล์ CRLF และ LF ปกติไม่โดน`);
  if (cr) ok++;
  // เหตุการณ์จริง: Imagen 4 ปิด 2026-08-17 แต่ skill ยังแนะนำอยู่ เพราะไม่มีใครเตือนเมื่อเลยวัน
  const page = (f) => (f === 'a.md' ? 'Imagen 4 ปิด · tick เปลี่ยน · VAT ถึง 2570' : null);
  const ex = expiredFacts([
    { date: '2026-08-17', file: 'a.md', what: 'Imagen 4', quote: 'Imagen 4' },
    { date: '2026-11-10', file: 'a.md', what: 'ใกล้หมด', quote: 'tick เปลี่ยน' },
    { date: '2027-09-30', file: 'a.md', what: 'อีกนาน', quote: 'VAT ถึง 2570' },
    { date: '2027-01-01', file: 'gone.md', what: 'ไฟล์หาย', quote: 'x' },
    { date: '2027-1-1', file: 'a.md', what: 'วันผิดรูป', quote: 'x' },
    // เหตุการณ์จริง 2026-10-26: แถวอ้าง "ตรวจทุก 6 เดือน" แต่ไฟล์ไม่ได้เขียน
    { date: '2027-04-26', file: 'a.md', what: 'รอบตรวจ 6 เดือน', quote: 'ตรวจซ้ำทุก 6 เดือน' },
    { date: '2027-04-26', file: 'a.md', what: 'ไม่มี quote' },
  ], '2026-10-25', page);
  const d = new Date(2026, 9, 26, 0, 30);   // 00:30 ตามเวลาเครื่อง = ยังเป็นวันที่ 25 ใน UTC ถ้าเครื่องอยู่ไทย
  const exp = ex.warns.length === 2 && ex.warns[0].includes('หมดแล้ว') && ex.warns[1].includes('อีก 16 วัน') && ex.errors.length === 4
    && ex.errors.some((e) => e.includes('ตรวจซ้ำทุก 6 เดือน'))
    && localToday(d) === '2026-10-26'
    && expiredFacts([{ date: '2026-11-25', file: 'a.md', what: 'ขอบ 30 วัน', quote: 'VAT' }], '2026-10-26', page).warns.length === 1;
  console.log(`  ${exp ? '✅' : '❌'} ข้อเท็จจริงที่เลยวันหรือเหลือไม่ถึง 30 วันโดนเตือน · ไฟล์หาย วันผิดรูป ไม่มี quote และ quote ที่ไฟล์ไม่ได้เขียนโดนจับ · ที่ยังอีกนานไม่โดน`);
  if (exp) ok++;
  // เหตุการณ์จริง 2026-10-23: seller-tax-basics ย้ายไป thai-workplace แต่ยังมีตัวชี้ `e-commerce:seller-tax-basics`
  const owns = { 'e-commerce': ['pdpa-workflow'], 'personal-life': ['seller-tax-basics'], superuser: ['superuser'] };
  const ownsRef = (p, n) => (owns[p] ?? []).includes(n);
  const refs = badPluginRefs('ดู `e-commerce:seller-tax-basics` และ `e-commerce:pdpa-workflow`\n<!-- superuser:begin rules -->\nhttps://x.com/e-commerce:abc `superuser:superuser`', ['e-commerce', 'personal-life', 'superuser'], ownsRef);
  const pr = refs.length === 1 && refs[0].at === 1 && refs[0].msg.includes('e-commerce:seller-tax-basics');
  console.log(`  ${pr ? '✅' : '❌'} ตัวชี้ plugin:ชื่อ ที่ไม่มีใน plugin นั้นโดนจับ · ของที่มีจริง · เครื่องหมายบล็อกใน comment · URL ไม่โดน`);
  if (pr) ok++;
  const co = changelogOrder('## Unreleased\n## 1.2.0 — x\n## 1.1.0\n## ประวัติ\n## 1.0.0', '1.2.0').length === 0
    && changelogOrder('## 1.1.0\n## 1.2.0', '1.2.0').length === 2
    && changelogOrder('## 1.2.0\n## Unreleased', '1.2.0').length === 1
    && changelogOrder('## 1.1.0', '1.2.0').length === 1;
  console.log(`  ${co ? '✅' : '❌'} CHANGELOG เรียงผิด · Unreleased ไม่อยู่บนสุด · รุ่นบนสุดไม่ตรง plugin.json โดนจับ · ลำดับถูกผ่าน`);
  if (co) ok++;
  const ic = iconLines('- ❌ **ลบไฟล์ผู้ใช้**\nบรรทัด `⚠ แปลงไม่ครบ` จากสคริปต์\n```\n# ✅ ในโค้ด\n```\n| a | ✓ |').length === 1;
  console.log(`  ${ic ? '✅' : '❌'} ไอคอนในเนื้อหาโดนจับ · ใน backtick บล็อกโค้ด และ ✓ ✗ ในตารางไม่โดน`);
  if (ic) ok++;
  const ye = yamlEscapeTraps('pattern: "1280\\s*x"\n# "\\s ในคอมเมนต์"\npattern: \'1280\\s*x\'\npattern: "a\\\\sb \\n ok"\nx: "\u0008"\nprompt: |\n  ใน block a\\sb "x\\s"\n  เช่น a: b\nnext: "ok"\n    pattern: "(?i)contrast"\n    input_match: \'(?i)metformin\'\n    pattern: "(?:a|b)"\nexpected_outcome: คอมเมนต์ // simple: บอก\r\ndescription: เวลา 10:30 น. https://x.y # a: b\n    pattern: \'//\\s*simple:\'').length === 5;
  console.log(`  ${ye ? '✅' : '❌'} case.yaml ที่มี \\s ใน "..." อักขระควบคุม (?i) ใน pattern และ ": " ในค่าที่ไม่ครอบเครื่องหมายคำพูดโดนจับ · '...' คอมเมนต์ block scalar escape ที่ YAML รับ (?:…) เวลา 10:30 และ URL ไม่โดน`);
  if (ye) ok++;
  const mc = misplacedContextKeys('execution:\n  prompt: x\n  add_dirs: [resources]\n  scaffold_script: f.sh\ncontext:\n  add_dirs: [resources]\n  scaffold_script: f.sh').length === 2;
  console.log(`  ${mc ? '✅' : '❌'} case.yaml ที่วาง add_dirs หรือ scaffold_script ใต้ execution: โดนจับ · ใต้ context: ไม่โดน`);
  if (mc) ok++;
  // ตัวอย่าง 5 แบบ: แถว router 3 แถวของเหตุการณ์จริง (ไฟล์มี \b ตัวเดียว JSON อ่านเป็น backspace) · อักขระดิบใน .mjs · \u001b ใน JSON · แถวที่เขียน \\b ถูกต้องไม่โดน
  const cc = ['{"rows":[{"pattern":"\\bestate\\b"}]}', '{"rows":[{"pattern":"\\bflood\\b"}]}', '{"r":{"pattern":"\\bpregnancy\\b"}}']
    .every((t) => controlChars('a.json', t).length === 1)
    && controlChars('a.mjs', 'const a = 1;\u0008\n').length === 1 && controlChars('a.json', '{"a":"x\\u001b"}').length === 1
    && controlChars('a.json', '{"pattern":"\\\\bflood\\\\b","t":"a\\tb\\nc"}').length === 0 && controlChars('a.mjs', 'a\tb\r\n').length === 0;
  console.log(`  ${cc ? '✅' : '❌'} อักขระควบคุมใน .json (หลัง parse) และ .mjs โดนจับ 5 จาก 5 · \\\\b tab ขึ้นบรรทัด และ CRLF ไม่โดน`);
  if (cc) ok++;
  // ตัวตรวจใหม่ — ที่มา: superpowers (agent อ่านไฟล์ทดสอบเป็นคำสั่ง) · vsql (คำภายในหลุดเข้า deliverable) · ui5 (ตัวอักษรที่ลินเตอร์มองไม่เห็น) · vercel (ต้นฉบับเดียว) · postman (manifest ทุกเครื่องมือ)
  const tc = { terms: [{ pattern: '\\bPhase \\d+\\b', why: 'x' }], codeExts: ['.mjs'], readmes: [], allow: [] };
  const nt = skillTestDocs(['plugins/a/skills/x/CREATION-LOG.md', 'plugins/a/skills/x/SKILL.md', 'plugins/a/evals/x/test-1.md']).length === 1;
  console.log(`  ${nt ? '✅' : '❌'} CREATION-LOG.md / test-*.md ใต้ skills/ โดนจับ · SKILL.md และไฟล์ใน evals/ ไม่โดน`);
  if (nt) ok++;
  const it = internalTerms('// Phase 3: ตรวจ\nconst phase = 1;', tc).length === 1 && internalTerms('ปกติ', tc).length === 0 && internalTermScope('a.mjs', tc) && !internalTermScope('a.md', tc);
  console.log(`  ${it ? '✅' : '❌'} คำภายใน (Phase N) ในโค้ดโดนจับ · ชื่อตัวแปรคล้ายกันและไฟล์นอกขอบเขตไม่โดน`);
  if (it) ok++;
  const RLO = String.fromCharCode(0x202E), ZWSP = String.fromCharCode(0x200B);
  const ic2 = invisibleChars(`a${RLO}b\nz${ZWSP}w`).map((x) => x.level).join() === 'error,warn' && invisibleChars(`\`\`\`\na${RLO}b\n\`\`\`\n\`x${ZWSP}y\` ปกติ`).length === 0;
  console.log(`  ${ic2 ? '✅' : '❌'} อักขระล่องหนนอกโค้ดโดนจับ (bidi = error · zero-width = warning) · ในบล็อกโค้ดและ inline code ไม่โดน`);
  if (ic2) ok++;
  const mf = (() => {
    const tmp = mkdtempSync(join(tmpdir(), 'val-manifest-'));
    try {
      const put = (p, o) => { mkdirSync(dirname(join(tmp, p)), { recursive: true }); writeFileSync(join(tmp, p), JSON.stringify(o)); };
      put('.claude-plugin/marketplace.json', { name: 'm', owner: { name: 'o' }, plugins: [{ name: 'a', source: './plugins/a', description: 'd' }] });
      put('plugins/a/.claude-plugin/plugin.json', { name: 'a', version: '1.0.0', description: 'd' });
      const okRun = checkManifests(tmp, { dist: false });
      put('plugins/a/.claude-plugin/plugin.json', { name: 'a', version: 'x', description: 'd' });
      return okRun.problems.length === 0 && okRun.inspected === 2 && checkManifests(tmp, { dist: false }).problems.length === 1;
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  })();
  console.log(`  ${mf ? '✅' : '❌'} manifest ถูกต้องผ่านและนับว่าเปิดอ่านจริง · version ผิดรูปโดนจับ`);
  if (mf) ok++;
  const inc = (() => {
    const src = '# T\n## A\nใหม่\n';
    const r = expandIncludes('<!-- include: s.md#A -->\nเก่า\n<!-- /include -->\n', () => src);
    const bad = expandIncludes('<!-- include: s.md#Z -->\nเก่า\n<!-- /include -->\n', () => src);
    return r.text.includes('ใหม่') && !r.text.includes('เก่า') && r.problems.length === 0 && bad.problems.length === 1;
  })();
  console.log(`  ${inc ? '✅' : '❌'} marker include ดึงเนื้อหัวข้อจากต้นฉบับมาแทนที่ · หัวข้อที่ไม่มีโดนจับ`);
  if (inc) ok++;
  // เหตุการณ์จริง 2026-11-29: ยุบ skill แล้ว prompt ยังอ้างชื่อเก่า · ผู้ตรวจ PR #170 พบว่ารุ่นแรกตรวจแค่ชื่อแรกในรายการ
  const bare = badBareSkillRefs(
    'skill `family-care` · `ghost-skill`\n`family-care` parts `family-week` · `ghost-part`\n```\nskill `old-x`\n```\nskill `family-care` · agent `life-admin`\n`family-care` part `family-week` · `family-care`',
    (n) => n === 'family-care', (sk, p) => sk === 'family-care' && p === 'family-week');
  const br = bare.length === 2 && bare[0].at === 1 && bare[0].msg.includes('ghost-skill') && bare[1].at === 2 && bare[1].msg.includes('ghost-part');
  console.log(`  ${br ? '✅' : '❌'} ชื่อ skill และ part ที่ไม่มีจริงใน prompt โดนจับทุกชื่อในรายการ · ในโค้ดบล็อกไม่โดน · ชื่อ agent ไม่นับเป็น skill`);
  if (br) ok++;
  // 3 ชั้นแยกโฟลเดอร์ (2026-12-03): หลักคิดหรือ playbook ที่หลุดกลับไปใต้ skills/ และ plugin.json ที่ลืม ./principles/ ต้องโดนจับ
  const layGood = layoutProblems(['skills/a/SKILL.md', 'principles/x-principles/SKILL.md', 'playbooks/playbook-a.md'], { skills: ['./skills/', './principles/'] }).length === 0;
  const layBad = layoutProblems(['skills/x-principles/SKILL.md', 'skills/superuser/references/playbook-a.md', 'principles/loose.md', 'principles/y-principles/SKILL.md', 'principles/notes/SKILL.md', 'playbooks/old/playbook-b.md'], {});
  const lay = layGood && layBad.length === 7 && layBad.some((m) => m.includes('./principles/')) && layBad.some((m) => m.startsWith('principles/notes/')) && layBad.some((m) => m.startsWith('playbooks/old/'));
  console.log(`  ${lay ? '✅' : '❌'} หลักคิดและ playbook ใต้ skills/ โดนจับ · plugin.json ที่ไม่โหลด principles/ โดนจับ · โครงถูกผ่าน`);
  if (lay) ok++;
  errors.length = 0; warns.length = 0;
  const total = cases.length + 37;
  console.log(`\nself-test ${ok}/${total} ผ่าน`);
  process.exit(ok === total ? 0 : 1);
}

// ---------------------------------------------------------------- run
if (process.argv.includes('--self-test')) selfTest();

const pluginsDir = join(ROOT, 'plugins');
if (!existsSync(pluginsDir)) { console.error(`ไม่พบ ${pluginsDir}`); process.exit(1); }

const plugins = readdirSync(pluginsDir).filter(d => !d.startsWith('.') && statSync(join(pluginsDir, d)).isDirectory());
try { mpEntries = JSON.parse(readFileSync(join(ROOT, '.claude-plugin', 'marketplace.json'), 'utf8')).plugins ?? []; } catch { mpEntries = []; }
plugins.forEach(p => checkPlugin(join(pluginsDir, p)));
// รุ่น lite และส่วนเสริมที่ติดตั้งแยก ไม่นับรวมในตัวเลขของ README
const separate = ['plugins-lite', 'extension'].map(d => join(ROOT, d)).filter(existsSync)
  .flatMap(dir => readdirSync(dir).map(name => ({ name, path: join(dir, name) }))).filter(p => statSync(p.path).isDirectory());
separate.forEach(p => checkPlugin(p.path));
const separateNames = separate.map(p => p.name);

// marketplace.json ต้องมี plugin ครบทุกตัวที่มีอยู่จริง
const mp = join(ROOT, '.claude-plugin', 'marketplace.json');
if (existsSync(mp)) {
  inspected++;
  try {
    const j = JSON.parse(readFileSync(mp, 'utf8'));
    const listed = new Set((j.plugins ?? []).map(p => p.name));
    for (const p of [...plugins, ...separateNames]) if (!listed.has(p)) err(mp, `ไม่ได้ประกาศ plugin "${p}" ที่มีอยู่จริงในโฟลเดอร์`);
    for (const n of listed) if (!plugins.includes(n) && !separateNames.includes(n)) err(mp, `ประกาศ plugin "${n}" ที่ไม่มีโฟลเดอร์จริง`);
  } catch (e) { err(mp, `JSON พัง: ${e.message}`); }
} else err(mp, 'ไม่มี marketplace.json');

// playbook ของ superuser ทุก plugin — playbook-template เป็นแม่แบบ ไม่ตรวจ
for (const p of plugins) {
  const refDir = join(pluginsDir, p, 'playbooks');
  if (!existsSync(refDir)) continue;
  // actors ส่งชื่อที่ตัด plugin ออกแล้ว · หาไฟล์ใน plugin นี้ก่อน แล้ว superuser · ไม่เจอ = ไม่ตัดสิน
  const hasBash = (name) => {
    const path = [p, 'superuser'].map(plug => join(pluginsDir, plug, 'agents', `${name}.md`)).find(path => existsSync(path));
    const tools = path && readFileSync(path, 'utf8').match(/^tools:(.*)$/m);
    return !tools || /\bBash\b/.test(tools[1]);
  };
  const hasAgent = (name) => {
    const [plug, agent] = name.includes(':') ? name.split(':') : [p, name];
    // agent กลาง (reviewer · brainstormer · learning-reviewer) อยู่ใน superuser ที่เดียว · plugin อื่นได้มาทาง dependencies
    return existsSync(join(pluginsDir, plug, 'agents', `${agent}.md`)) || (!name.includes(':') && existsSync(join(pluginsDir, 'superuser', 'agents', `${agent}.md`)));
  };
  for (const f of readdirSync(refDir).filter(n => /^playbook-.+\.md$/.test(n) && n !== 'playbook-template.md')) {
    inspected++;
    checkPlaybook(join(refDir, f), readFileSync(join(refDir, f), 'utf8'), hasAgent, hasBash);
  }
}

// README ต้องพูดถึงทุก plugin ไม่งั้นคนหาไม่เจอว่ามีอะไรบ้าง
const readme = join(ROOT, 'README.md');
if (existsSync(readme)) {
  const t = readFileSync(readme, 'utf8');
  for (const p of plugins) if (!t.includes(p)) warn(readme, `ไม่ได้พูดถึง plugin "${p}"`);
}

// ข้อเท็จจริงที่ใช้ร่วมกันหลายไฟล์ (อัตราภาษี ฐานประกันสังคม ฯลฯ) — ไฟล์ที่ลงทะเบียนไว้ต้องมีค่าปัจจุบัน
// อัตราเปลี่ยน → แก้ค่าใน facts.json ที่เดียว แล้วตัวตรวจจะชี้ทุกไฟล์ที่ต้องตามแก้
const factsFile = join(ROOT, 'scripts', 'check', 'facts.json');
if (existsSync(factsFile)) checkFacts(JSON.parse(readFileSync(factsFile, 'utf8')).facts, (rel) => {
  const p = join(ROOT, rel);
  return existsSync(p) ? readFileSync(p, 'utf8') : null;
});

// ไฟล์ .md ที่คนและ agent อ่าน (ไม่นับ dist/ ซึ่ง build มาจากที่นี่ และ .workspace/) — ตรวจตาราง และคำที่เลิกใช้
function markdownFiles(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (['dist', '.workspace', '_to_delete', 'node_modules', '.git'].includes(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) markdownFiles(p, out);
    else if (e.name.endsWith('.md')) out.push([p.slice(ROOT.length + 1).replace(/\\/g, '/'), readFileSync(p, 'utf8')]);
  }
  return out;
}
const docFiles = ['plugins', 'prompt', 'docs', 'scripts/install'].filter(d => existsSync(join(ROOT, d))).flatMap(d => markdownFiles(join(ROOT, d)))
  .concat(existsSync(readme) ? [['README.md', readFileSync(readme, 'utf8')]] : []);
for (const [rel, text] of docFiles) {
  checkTables(rel, text);
  checkLinks(rel, text, (p) => existsSync(join(ROOT, p)));
}
const teamDir = join(ROOT, '.claude', 'superuser');
for (const [rel, text] of docFiles.concat(existsSync(teamDir) ? markdownFiles(teamDir) : []))
  for (const { at, msg } of loneCR(text)) err(`${rel}:${at}`, msg);
// ตัวชี้ plugin:ชื่อ ใน plugins/ และ prompt/ · CHANGELOG (ประวัติ) และเคสที่ตั้งใจพังของ review-recall ข้าม
const hasRef = (p, n) => ['skills', 'principles'].some((s) => existsSync(join(pluginsDir, p, s, n, 'SKILL.md'))) || existsSync(join(pluginsDir, p, 'agents', `${n}.md`));
for (const [rel, text] of docFiles)
  if (/^(plugins|prompt)\//.test(rel) && !/CHANGELOG\.md$|review-recall\/cases\//.test(rel))
    for (const { at, msg } of badPluginRefs(text, plugins, hasRef).concat(/human-writing\/SKILL\.md$/.test(rel) ? [] : iconLines(text))) err(`${rel}:${at}`, msg);
// คำบังคับตัวพิมพ์ใหญ่ในไฟล์ที่ model อ่าน (warning · content-checks ข้อ 4)
for (const [rel, text] of docFiles)
  if (/^plugins\/[^/]+\/(skills|principles|agents|playbooks)\//.test(rel))
    for (const { at, msg } of shoutingWords(text)) warn(`${rel}:${at}`, msg);
const anySkill = (n) => plugins.some((p) => ['skills', 'principles'].some((s) => existsSync(join(pluginsDir, p, s, n, 'SKILL.md'))));
// คู่มือที่คนใช้เปิดอ่าน (เอกสารวิจัยและแผนเก่าไม่ตรวจ)
const USER_GUIDES = ['README.md', 'docs/QUICK-START.md', 'docs/USAGE.md', 'docs/INSTALL.md', 'docs/REFERENCE.md', 'docs/CLI.md'];
// skill ที่ยุบแล้วทิ้งบรรทัด merged from skill `ชื่อ` ไว้ในไฟล์ที่รับเนื้อหาไป
const mergedNames = new Set(docFiles.flatMap(([, text]) => [...text.matchAll(/merged from skill `([a-z0-9-]+)`/g)].map((m) => m[1])));
for (const [rel, text] of docFiles)
  if (USER_GUIDES.includes(rel))
    for (const { at, msg } of deadCommands(text, hasRef, (n) => mergedNames.has(n) && !anySkill(n))) err(`${rel}:${at}`, msg);
if (existsSync(factsFile)) checkRetired(JSON.parse(readFileSync(factsFile, 'utf8')).retired ?? [], docFiles);
// ชื่อ skill แบบไม่มี plugin นำหน้าใน prompt/ (`skill `ชื่อ`` · `ชื่อ` part `ส่วน``) ต้องมีจริงใน plugin ใด plugin หนึ่ง
// บทเรียน 2026-11-29: ยุบ skill แล้ว prompt ของ graphic-design ยังอ้างชื่อเก่า 9 ชื่อ ตัวตรวจ plugin:ชื่อ ข้างบนจับไม่ได้
const anyPart = (s, n) => plugins.some((p) => ['skills', 'principles'].some((d) => existsSync(join(pluginsDir, p, d, s, 'parts', n))));
for (const [rel, text] of docFiles)
  if (/^prompt\/.+\/[^/]+-prompt\.md$/.test(rel))
    for (const { at, msg } of badBareSkillRefs(text, anySkill, anyPart)) err(`${rel}:${at}`, msg);

// skill กลางที่ต้องเหมือนกันทุก plugin (human-writing · agent-patterns) · ทุก agent ต้องชี้ไปที่ human-writing
// ของกลางของ SuperUser: ต้นฉบับอยู่ที่ plugins/superuser · ทุก plugin ต้องตรงกับต้นฉบับ (sync-superuser.mjs)
if (existsSync(join(pluginsDir, 'superuser'))) {
  const { problems } = planSuperuser(join(pluginsDir, '..'));
  for (const line of problems) err(line, 'ของกลาง SuperUser ไม่ตรงกับต้นฉบับ — แก้ที่ต้นฉบับ (plugins/superuser หรือไฟล์ที่ข้อความบอก) แล้วรัน node scripts/sync/sync-superuser.mjs');
}
// บล็อกกฎร่วมของ prompt/<plugin>/*-prompt.md ทุกโฟลเดอร์: ต้นฉบับคือ RULES_BY_PLUGIN ใน sync-prompt-rules.mjs
if (existsSync(join(pluginsDir, '..', PROMPT_DIR))) {
  const { problems } = planPromptRules(join(pluginsDir, '..'));
  for (const line of problems) err(line, 'บล็อกกฎร่วมของ prompt ไม่ตรงกับต้นฉบับ — แก้ RULES_BY_PLUGIN แล้วรัน node scripts/sync/sync-prompt-rules.mjs');
}
for (const shared of ['human-writing']) {
  if (shared === 'human-writing') for (const p of plugins) {
    const ad = join(pluginsDir, p, 'agents');
    if (!existsSync(ad)) continue;
    for (const a of readdirSync(ad).filter(n => n.endsWith('.md')))
      if (!readFileSync(join(ad, a), 'utf8').includes('human-writing')) err(join(ad, a), 'agent ไม่ได้ชี้ไปที่ human-writing — เพิ่มหัวข้อ ## Writing');
  }
}

// บทเรียนทีม: plugin ในเครื่องเก่ากว่า repo (warning) · eval -regression ที่ไม่เคยเห็นพลาดจริง · อ้างทดสอบจริงไม่มีวันที่ (warning) · prompt ไม่บอกสถานะทดสอบจริง
const repoVersions = {};
for (const p of plugins) {
  try { repoVersions[p] = JSON.parse(readFileSync(join(pluginsDir, p, '.claude-plugin', 'plugin.json'), 'utf8')).version; } catch { /* plugin.json พัง checkPlugin รายงานแล้ว */ }
}
for (const m of installedOlder(join(homedir(), '.claude', 'plugins', 'installed_plugins.json'), repoVersions)) warn('~/.claude/plugins/installed_plugins.json', m);
// เทียบกับ origin/main รวมไฟล์ที่ยังไม่ commit และไฟล์ใหม่ที่ยังไม่ add · ไม่มี git หรือ origin/main (clone ตื้น · --root ชั่วคราว) → ข้าม (CI เตือน)
// quotepath=false ไม่งั้นชื่อไฟล์ไทยถูกครอบด้วย " แล้ว regex ^plugins/ ไม่จับ
const git = (...args) => execFileSync('git', ['-c', 'core.quotepath=false', '-C', ROOT, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
let bumpBase = null;
try {
  // --root= ที่อยู่ใต้ repo อื่น git จะเจอ repo แม่ซึ่ง path ไม่ตรง จึงเทียบเฉพาะเมื่อ ROOT คือรากของ repo
  const sameRoot = (a, b) => a.replace(/\\/g, '/').replace(/\/$/, '').toLowerCase() === b.replace(/\\/g, '/').replace(/\/$/, '').toLowerCase();
  if (sameRoot(git('rev-parse', '--show-toplevel'), ROOT)) bumpBase = git('merge-base', 'HEAD', 'origin/main');
} catch { /* ไม่มีฐานให้เทียบ */ }
if (!bumpBase && process.env.CI) warn('plugin.json', 'ไม่มี origin/main ให้เทียบ จึงไม่ได้ตรวจว่าเนื้อเปลี่ยนแล้วขึ้นเลขรุ่นหรือยัง · ตั้ง fetch-depth: 0 ใน actions/checkout');
if (bumpBase) {
  const baseVersions = {};
  for (const p of plugins) {
    try { baseVersions[p] = JSON.parse(git('show', `${bumpBase}:plugins/${p}/.claude-plugin/plugin.json`)).version; } catch { /* plugin ใหม่ */ }
  }
  const changed = [git('diff', '--name-only', bumpBase), git('ls-files', '--others', '--exclude-standard', 'plugins')].join('\n').split('\n');
  for (const m of unbumpedPlugins(changed, baseVersions, repoVersions)) err('plugin.json', m);
}
for (const m of listingOverBudget(listingEntries)) warn('plugins/*/skills/*/SKILL.md', m);
for (const p of plugins) {
  const cl = join(pluginsDir, p, 'CHANGELOG.md');
  if (existsSync(cl)) for (const m of changelogOrder(readFileSync(cl, 'utf8').replace(/\r\n/g, '\n'), repoVersions[p])) err(`plugins/${p}/CHANGELOG.md`, m);
}
function walkFiles(dir, exts, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!(e.name === 'cases' && basename(dir) === 'review-recall')) walkFiles(p, exts, out); }
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}
const relOf = (f) => f.slice(ROOT.length + 1).replace(/\\/g, '/');
const skillSizes = [];
const SUB_DIRS = ['references', 'parts', 'scripts', 'assets', 'templates'];
for (const p of plugins) {
  const evals = join(pluginsDir, p, 'evals');
  const cases = [];
  if (existsSync(evals)) for (const f of walkFiles(evals, ['.yaml', '.yml', '.md'])) {
    const text = readFileSync(f, 'utf8');
    if (basename(f) === 'case.yaml') cases.push({ name: basename(dirname(f)), tags: caseTags(text) });
    if (basename(f) === 'case.yaml') for (const m of regressionNeverSeen(basename(dirname(f)), text)) err(relOf(f), m);
    if (basename(f) === 'case.yaml') for (const { at, msg } of yamlEscapeTraps(text)) err(`${relOf(f)}:${at}`, msg);
    if (basename(f) === 'case.yaml') for (const { at, msg } of misplacedContextKeys(text)) err(`${relOf(f)}:${at}`, msg);
    for (const { at, msg } of undatedClaims(text)) warn(`${relOf(f)}:${at}`, msg);
  }
  const names = [];
  for (const skills of [join(pluginsDir, p, 'skills'), join(pluginsDir, p, 'principles')]) if (existsSync(skills)) for (const f of walkFiles(skills, ['SKILL.md'])) {
    const text = readFileSync(f, 'utf8');
    if (dirname(dirname(f)) === skills) names.push(basename(dirname(f)));
    skillSizes.push({ rel: relOf(f), bytes: Buffer.byteLength(text.replace(/\r\n/g, '\n')), hasSub: SUB_DIRS.some((d) => existsSync(join(dirname(f), d))) });
    for (const { at, msg } of undatedClaims(text)) warn(`${relOf(f)}:${at}`, msg);
  }
  // skill ที่ยังไม่มีเคส eval (warning · content-checks ข้อ 6 · skill-authoring ขั้น 8 ให้มี 3 เคสต่อ skill)
  const noCase = skillsWithoutEvals(names, cases);
  if (noCase.length) warn(`plugins/${p}/evals`, `skill ${noCase.length} ตัวยังไม่มีเคส eval: ${noCase.join(' · ')}`);
}
for (const m of bigSkills(skillSizes)) warn('plugins/*/skills/*/SKILL.md', m);
for (const m of bigSkillsNoSub(skillSizes)) warn('plugins/*/skills/*/SKILL.md', m);
for (const d of ['plugins', 'scripts'].filter((x) => existsSync(join(ROOT, x))))
  for (const f of walkFiles(join(ROOT, d), ['.json', '.mjs']).filter((x) => !/[\\/](node_modules|dist|\.workspace|_to_delete)[\\/]/.test(x)))
    for (const m of controlChars(relOf(f), readFileSync(f, 'utf8'))) err(m.split(' ')[0], m.slice(m.indexOf(' ') + 1));
const contextFile = join(ROOT, '.claude', 'superuser', 'CONTEXT.md');
if (existsSync(contextFile)) for (const m of decisionRows(readFileSync(contextFile, 'utf8'))) warn('.claude/superuser/CONTEXT.md', m);
const expiryFile = join(ROOT, 'scripts', 'check', 'expiry.json');
if (existsSync(expiryFile)) {
  const { warns: ew, errors: ee } = expiredFacts(JSON.parse(readFileSync(expiryFile, 'utf8')).facts ?? [], localToday(),
    (f) => (existsSync(join(ROOT, f)) ? readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n') : null));
  for (const m of ew) warn('scripts/check/expiry.json', m);
  for (const m of ee) err('scripts/check/expiry.json', m);
}
// manifest ของทุกเครื่องมือ (ต้นฉบับ · dist ตรวจแยกด้วย validate-manifests.mjs เพราะ dist เก่าเป็นเรื่องของ build-targets --check)
for (const m of checkManifests(ROOT, { dist: false }).problems) err('manifest', m);
// ไฟล์ทดสอบ/สถานการณ์ทดสอบใต้ skills/ · อักขระล่องหนใน markdown · marker include ที่เนื้อไม่ตรง skill ต้นฉบับ
for (const m of skillTestDocs(docFiles.map(([rel]) => rel))) err('skills/', m);
for (const [rel, text] of docFiles) for (const { at, level, msg } of invisibleChars(text)) (level === 'error' ? err : warn)(`${rel}:${at}`, msg);
for (const m of planIncludes(ROOT).problems) err('marker include', `${m} — รัน node scripts/sync/sync-includes.mjs`);
// คำภายในของ skill ในโค้ด เทสต์ และ README ราก (รายการอยู่ใน internal-terms.json)
const termCfg = loadTerms();
for (const d of ['plugins', 'scripts'].filter((x) => existsSync(join(ROOT, x))))
  for (const f of walkFiles(join(ROOT, d), termCfg.codeExts)) if (internalTermScope(relOf(f), termCfg))
    for (const { at, msg } of internalTerms(readFileSync(f, 'utf8'), termCfg)) err(`${relOf(f)}:${at}`, msg);
if (existsSync(readme)) for (const { at, msg } of internalTerms(readFileSync(readme, 'utf8'), termCfg)) err(`README.md:${at}`, msg);
for (const [rel, text] of docFiles) if (rel.startsWith('prompt/') && /-prompt\.md$/.test(basename(rel))) for (const m of promptTestLine(text)) err(rel, m);

// ---------------------------------------------------------------- report
console.log();
if (inspected === 0) {
  // ตรวจไม่เจออะไรเลย = ตัวตรวจพัง ไม่ใช่ทุกอย่างเรียบร้อย
  console.error('❌ ไม่ได้ตรวจอะไรเลย — path ผิดหรือตัวตรวจพัง (ไม่ใช่ว่าไม่มีปัญหา)');
  process.exit(1);
}
for (const w of warns)  console.log(`  ⚠  ${w}`);
for (const e of errors) console.log(`  ❌ ${e}`);
console.log();
console.log(`  ตรวจ ${inspected} รายการ · error ${errors.length} · warning ${warns.length}`);
console.log();

// ตัวเลขนับในเอกสารต้องตรงกับของจริง — sync-docs.mjs เป็นเจ้าของเรื่องนี้
let docsOutOfDate = false;
try {
  execFileSync(process.execPath, [join(ROOT, 'scripts', 'sync', 'sync-docs.mjs'), '--check'], { stdio: 'pipe' });
} catch {
  docsOutOfDate = true;
  console.log('  ⚠  เอกสารไม่ตรงกับของจริง — รัน: node scripts/sync/sync-docs.mjs');
  console.log();
}

const failed = errors.length > 0 || docsOutOfDate || (STRICT && warns.length > 0);
process.exit(failed ? 1 : 0);
