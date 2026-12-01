#!/usr/bin/env node
/**
 * check-design-tokens.mjs — the design system's gatekeeper
 *
 * Checks 3 things:
 *   1. component code has no raw colours (#rrggbb / rgb() / rgba() / hsl()) — it must cite var(--token)
 *   2. every var(--x) that is cited is really defined in the token file (catches typos)
 *   3. the core tokens are all present as the contract requires
 *
 * Usage:
 *   node check-design-tokens.mjs <token file> <folder to check> [options]
 *
 *   node check-design-tokens.mjs src/styles.css src/app
 *   node check-design-tokens.mjs src/theme.css src --ext ts,tsx,jsx,vue,svelte,html,css
 *   node check-design-tokens.mjs src/styles.css src/app --ignore src/app/vendor
 *   node check-design-tokens.mjs src/theme.css src --require --bg,--ink,--signal
 *   node check-design-tokens.mjs mockup/ABC-mockup.html mockup --ext html   (a single-file mockup: the tokens are embedded in the file itself)
 *   node check-design-tokens.mjs --self-test      proves the checker still catches the right things and flags nothing wrongly
 *
 * Put in package.json:  "lint:tokens": "node tools/check-design-tokens.mjs src/styles.css src/app"
 * then wire it into CI — without machine enforcement the design system breaks within three weeks
 *
 * exit 0 = pass · exit 1 = a violation was found
 */

import { readFileSync, readdirSync, statSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/* -------------------------------------------------------------- read the arguments */
const argv = process.argv.slice(2);
if (argv[0] === '--self-test') selfTest();
if (argv.length < 2 || argv.includes('--help')) {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0].replace(/^\/\*\*?/, ''));
  process.exit(argv.length < 2 ? 1 : 0);
}

const opt = (name, fallback) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const TOKENS_FILE = resolve(argv[0]);
const SRC_DIR = resolve(argv[1]);
const EXT = opt('ext', 'ts,tsx,js,jsx,vue,svelte,html,css,scss').split(',');
const IGNORE = opt('ignore', 'node_modules,dist,.git').split(',');

/** Core tokens that must exist — the default is web-app-design's set.
    Other design systems have different tokens; pass your own through --require
      --require --bg,--surface,--ink,--signal,--r-card */
const DEFAULT_REQUIRED = [
  '--brand', '--brand-2', '--brand-50', '--brand-100',
  '--bg', '--surface', '--line', '--line-strong', '--shadow', '--radius',
  '--text', '--text-body', '--text-muted', '--text-faint',
  '--sidebar-w', '--topbar-h', '--content-max',
];
const REQUIRED = opt('require', '') ? opt('require', '').split(',') : DEFAULT_REQUIRED;

/** Dividing line: inside the token file itself, raw colours are allowed only "before" this line */
const BASE_MARKER = opt('marker', '=========================== base');

/** HTML entities (&#9734; · &#128193;) and in-page links (href="#add") do not count as colours */
const RAW_COLOUR = /(?<!&|href=["'])#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[\d.]|\bhsla?\(\s*[\d.]/g;
const VAR_USE = /var\(\s*(--[a-zA-Z0-9-]+)/g;

/**
 * Delete the "inside" of comments but keep the line count the same.
 * This is essential; otherwise a comment that explains the rule (e.g. "must use var(--token)")
 * would be reported as a violation itself — and people would stop trusting the result at once
 */
function stripComments(src) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  return src
    .replace(/\/\*[\s\S]*?\*\//g, blank)        // /* ... */  (CSS + JS)
    .replace(/<!--[\s\S]*?-->/g, blank)          // <!-- ... --> (HTML)
    .replace(/(^|[^:])\/\/[^\n]*/g, (m, p1) => p1 + blank(m.slice(p1.length)));  // // ... (does not eat https://)
}

/* -------------------------------------------------------------- check the files */
if (!existsSync(TOKENS_FILE)) { console.error('token file not found: ' + TOKENS_FILE); process.exit(1); }
if (!existsSync(SRC_DIR)) { console.error('folder not found: ' + SRC_DIR); process.exit(1); }

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (IGNORE.some((ig) => p.includes(sep + ig) || name === ig)) continue;
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (EXT.some((e) => p.endsWith('.' + e))) out.push(p);
  }
  return out;
}

const tokensCss = readFileSync(TOKENS_FILE, 'utf8');
const defined = new Set([...tokensCss.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((m) => m[1]));
const errors = [];
const ROOT = process.cwd();

/* (3) core tokens present */
for (const t of REQUIRED) {
  if (!defined.has(t)) errors.push(`core token ${t} is missing from ${relative(ROOT, TOKENS_FILE)}`);
}

/* (1) + (2) scan every file in the target folder */
const files = walk(SRC_DIR).filter((f) => resolve(f) !== TOKENS_FILE);
for (const file of files) {
  const rel = relative(ROOT, file);
  stripComments(readFileSync(file, 'utf8')).split('\n').forEach((line, i) => {
    for (const m of line.matchAll(RAW_COLOUR)) {
      errors.push(`${rel}:${i + 1} hardcoded colour "${m[0]}" — use var(--token)`);
    }
    for (const m of line.matchAll(VAR_USE)) {
      if (!defined.has(m[1])) errors.push(`${rel}:${i + 1} cites an undefined token ${m[1]}`);
    }
  });
}

/* the token file itself: raw colours only in the definition block above */
{
  const rel = relative(ROOT, TOKENS_FILE);
  const idx = tokensCss.indexOf(BASE_MARKER);
  if (idx < 0) {
    errors.push(`${rel}: dividing line "${BASE_MARKER}" not found — cannot split the token block ` +
                `(add a divider comment or give --marker)`);
  } else {
    const before = tokensCss.slice(0, idx).split('\n').length - 1;
    stripComments(tokensCss.slice(idx)).split('\n').forEach((line, i) => {
      for (const m of line.matchAll(RAW_COLOUR)) {
        errors.push(`${rel}:${before + i + 1} hardcoded colour "${m[0]}" outside the token block`);
      }
      for (const m of line.matchAll(VAR_USE)) {
        if (!defined.has(m[1])) errors.push(`${rel}:${before + i + 1} cites an undefined token ${m[1]}`);
      }
    });
  }
}

/* -------------------------------------------------------------- summary */
if (errors.length) {
  console.error(`✗ FAIL — found ${errors.length} items ` +
                `(checked ${files.length} files, ${defined.size} tokens)`);
  for (const e of errors) console.error('  ✗ ' + e);
  process.exit(1);
}
console.log(`✓ PASS — checked ${files.length} files, no hardcoded colour, all ${defined.size} tokens are cited`);

/* -------------------------------------------------------------- --self-test */
function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-test-'));
  const run = (files, tokenFile) => {
    rmSync(join(dir, 'src'), { recursive: true, force: true });
    mkdirSync(join(dir, 'src'));
    for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
    return spawnSync(process.execPath, [fileURLToPath(import.meta.url), join(dir, tokenFile), join(dir, 'src'),
      '--require', '--bg'], { encoding: 'utf8' });
  };
  const tokens = ':root { --bg: #ffffff; }\n/* =========================== base */\nbody { background: var(--bg); }\n';
  const oneFile = `<style>${tokens}</style>\n<a href="#s-add">เพิ่ม</a> <p>&#9734;</p>`;
  const cases = [
    ['an HTML entity is not a colour', { 'tokens.css': tokens, 'src/a.html': '<p>&#9734; &#128193; &#xE710;</p>' }, 'tokens.css', 0, ''],
    ['href="#add" is not a colour', { 'tokens.css': tokens, 'src/a.html': '<a href="#add">เพิ่ม</a>' }, 'tokens.css', 0, ''],
    ['single-file mockup with tokens embedded', { 'src/m.html': oneFile }, 'src/m.html', 0, ''],
    ['a raw colour must be caught', { 'tokens.css': tokens, 'src/a.css': '.x { color: #abc; }' }, 'tokens.css', 1, '#abc'],
    ['a misspelled token must be caught', { 'tokens.css': tokens, 'src/a.css': '.x { color: var(--bgg); }' }, 'tokens.css', 1, '--bgg'],
  ];
  let fail = 0;
  for (const [name, files, tokenFile, code, needle] of cases) {
    const r = run(files, tokenFile);
    const ok = r.status === code && (r.stderr + r.stdout).includes(needle);
    if (!ok) fail++;
    console.log(`${ok ? '✓' : '✗'} ${name} (exit ${r.status})`);
  }
  rmSync(dir, { recursive: true, force: true });
  console.log(fail ? `✗ self-test FAIL ${fail}/${cases.length}` : `✓ self-test PASS ${cases.length}/${cases.length}`);
  process.exit(fail ? 1 : 0);
}
