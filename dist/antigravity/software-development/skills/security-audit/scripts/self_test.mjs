/**
 * self_test.mjs — shared helper for the --self-test of all 3 scripts
 * 3 good fixture sets are in fixtures/good-* · bad cases are in fixtures/bad-cases.json (good-full edited one spot at a time)
 */
import { mkdtempSync, readFileSync, writeFileSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateFiles, MAX_BYTES } from './audit_lib.mjs';

export const FIXTURES = fileURLToPath(new URL('./fixtures/', import.meta.url));
export const GOOD = ['good-full', 'good-confirmed-only', 'good-empty'];
export const tempDir = () => mkdtempSync(join(tmpdir(), 'security-audit-'));

// Set a value by a path like "findings.0.trace.1.file" · unset = delete the field
function apply(doc, path, value, remove) {
  const keys = path.split('.');
  const last = keys.pop();
  const parent = keys.reduce((o, k) => o[k], doc);
  if (remove) delete parent[last]; else parent[last] = value;
}

// Write good-full edited per case into a temp folder · returns the paths of findings.json and ledger.json
export function writeCase(c, dir) {
  const docs = {
    findings: JSON.parse(readFileSync(join(FIXTURES, 'good-full', 'findings.json'), 'utf8')),
    ledger: JSON.parse(readFileSync(join(FIXTURES, 'good-full', 'ledger.json'), 'utf8')),
  };
  for (const [p, v] of Object.entries(c.set ?? {})) apply(docs[c.target], p, v, false);
  for (const p of c.unset ?? []) apply(docs[c.target], p, null, true);
  const findingsFile = join(dir, 'findings.json'), ledgerFile = join(dir, 'ledger.json');
  writeFileSync(findingsFile, JSON.stringify(docs.findings));
  writeFileSync(ledgerFile, JSON.stringify(docs.ledger));
  return { findingsFile, ledgerFile };
}

// Run every good fixture + the target's bad cases + file-level cases (too large · symlink) · returns the exit code
export function runValidatorSelfTest(name, target) {
  let failed = 0, total = 0;
  const check = (label, ok, detail = '') => {
    total++;
    if (!ok) failed++;
    console.log(`${ok ? 'ok' : 'FAIL'} · ${label}${ok ? '' : ` · ${detail}`}`);
  };
  for (const g of GOOD) {
    const r = validateFiles({ findingsFile: join(FIXTURES, g, 'findings.json'), ledgerFile: join(FIXTURES, g, 'ledger.json') });
    check(`good ${g}`, r.errors.length === 0, r.errors.map((e) => e.rule).join(','));
  }
  const dir = tempDir();
  try {
    const { cases } = JSON.parse(readFileSync(join(FIXTURES, 'bad-cases.json'), 'utf8'));
    for (const c of cases.filter((x) => x.target === target)) {
      const r = validateFiles(writeCase(c, dir));
      const rules = r.errors.map((e) => e.rule);
      check(`bad ${c.name} → ${c.expect}`, rules.includes(c.expect), `found ${rules.join(',') || 'no error'}`);
    }
    const big = join(dir, 'big.json');
    writeFileSync(big, `{"pad":"${'x'.repeat(MAX_BYTES)}"}`);
    const sizeRule = validateFiles({ [`${target}File`]: big }).errors[0]?.rule;
    check('bad file over 5 MB → file-size', sizeRule === 'file-size', `found ${sizeRule}`);
    const link = join(dir, 'link.json');
    try {
      symlinkSync(join(FIXTURES, 'good-full', `${target}.json`), link, 'file');
      const linkRule = validateFiles({ [`${target}File`]: link }).errors[0]?.rule;
      check('bad symlink → file-symlink', linkRule === 'file-symlink', `found ${linkRule}`);
    } catch (e) {
      console.log(`skip · cannot create a symlink on this machine (${e.code}) — Windows needs Developer Mode on`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`${name} --self-test: ${failed ? 'FAIL' : 'PASS'} ${total - failed}/${total}`);
  return failed ? 1 : 0;
}
