#!/usr/bin/env node
/**
 * check-mermaid-theme.mjs — every ```mermaid block must start with the theme line %%{init
 *
 * Usage:
 *   node check-mermaid-theme.mjs docs                 scans every .md file in the folder (skips node_modules · .git · .workspace)
 *   node check-mermaid-theme.mjs docs/srs.md README.md
 *   node check-mermaid-theme.mjs --self-test          proves the checker still catches problems
 *
 * exit 0 = every block has the theme · exit 1 = a block without it was found (reports file:line) or no mermaid block was found at all
 * No external dependency
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const SKIP = new Set(['node_modules', '.git', '.workspace', '_to_delete', 'dist']);

/** Returns a list of { line, first } for blocks whose first line (blank lines not counted) is not %%{init */
export function findBadBlocks(text) {
  const lines = text.split(/\r?\n/);
  const bad = [];
  let blocks = 0;
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*(```|~~~)\s*mermaid\b/.test(lines[i])) continue;
    blocks++;
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === '') j++;
    const first = (lines[j] ?? '').trim();
    if (!first.startsWith('%%{init')) bad.push({ line: i + 1, first: first.slice(0, 40) });
    while (j < lines.length && !/^\s*(```|~~~)\s*$/.test(lines[j])) j++;   // skip to the end of the block
    i = j;
  }
  return { blocks, bad };
}

function walk(p) {
  if (statSync(p).isFile()) return p.endsWith('.md') ? [p] : [];
  return readdirSync(p).filter((n) => !SKIP.has(n)).flatMap((n) => walk(join(p, n)));
}

function selfTest() {
  const good = '```mermaid\n%%{init: {"theme":"base"}}%%\nflowchart LR\n  A --> B\n```\n';
  const bad = 'text\n\n```mermaid\nflowchart LR\n  A --> B\n```\n';
  const blank = '```mermaid\n\n%%{init: {}}%%\nsequenceDiagram\n```\n';
  const cases = [
    ['a block with the theme passes', findBadBlocks(good).bad.length === 0],
    ['a block without the theme is caught at line 3', findBadBlocks(bad).bad[0]?.line === 3],
    ['a blank line before %%{init still counts as having the theme', findBadBlocks(blank).bad.length === 0],
    ['counts 2 of 2 blocks', findBadBlocks(good + bad).blocks === 2],
  ];
  for (const [name, ok] of cases) console.log(`${ok ? '✓' : '✗'} ${name}`);
  const fail = cases.filter((c) => !c[1]).length;
  console.log(fail ? `✗ self-test FAIL ${fail}/${cases.length}` : `✓ self-test PASS ${cases.length}/${cases.length}`);
  process.exit(fail ? 1 : 0);
}

const args = process.argv.slice(2);
if (args[0] === '--self-test') selfTest();
if (!args.length || args.includes('--help')) {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n\/\*\*?/, ''));
  process.exit(args.length ? 0 : 1);
}

let total = 0;
const errors = [];
for (const a of args) {
  if (!existsSync(a)) { console.error('not found: ' + a); process.exit(1); }
  for (const file of walk(a)) {
    const { blocks, bad } = findBadBlocks(readFileSync(file, 'utf8'));
    total += blocks;
    for (const b of bad) errors.push(`${relative(process.cwd(), file)}:${b.line} missing the theme line %%{init — the first line is "${b.first}"`);
  }
}

// checking zero items = a wrong path, not a pass
if (total === 0) { console.error('✗ no mermaid block found — is the path right?'); process.exit(1); }
if (errors.length) {
  console.error(`✗ FAIL — ${errors.length} of ${total} blocks have no theme (the theme line is in software-diagrams/assets/mermaid-theme.md)`);
  for (const e of errors) console.error('  ✗ ' + e);
  process.exit(1);
}
console.log(`✓ PASS — all ${total} mermaid blocks have the theme line`);
