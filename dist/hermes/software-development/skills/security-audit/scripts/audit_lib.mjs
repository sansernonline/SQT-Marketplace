/**
 * audit_lib.mjs — rules that check findings.json and ledger.json of the security-audit skill (used by validate_findings · validate_ledger · render_report)
 * Every check function returns a list of { rule, at, msg } · rule is the rule code (self-test compares against it) · at is the id of the finding/row and the field
 * The full data shape is in ../assets/findings.schema.json
 */
import { lstatSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const MAX_BYTES = 5 * 1024 * 1024;
const VERDICTS = ['confirmed', 'needs_validation', 'rejected'];
export const SEVERITIES = ['critical', 'high', 'medium', 'low', 'info'];
export const STATUSES = ['pending', 'checked', 'not_applicable', 'blocked'];

// Read JSON without following symlinks and with a size limit · Windows has no O_NOFOLLOW, so check with lstat before opening
function readJson(file) {
  let st;
  try { st = lstatSync(file); } catch { return { error: { rule: 'file-missing', at: file, msg: 'file not found' } }; }
  if (st.isSymbolicLink()) return { error: { rule: 'file-symlink', at: file, msg: 'is a symlink — not read, pass the real file' } };
  if (!st.isFile()) return { error: { rule: 'file-not-regular', at: file, msg: 'not a regular file' } };
  if (st.size > MAX_BYTES) return { error: { rule: 'file-size', at: file, msg: `${st.size} bytes, over 5 MB` } };
  try { return { data: JSON.parse(readFileSync(file, 'utf8').replace(/^﻿/, '')) }; }
  catch (e) { return { error: { rule: 'json-parse', at: file, msg: `cannot read JSON: ${e.message}` } }; }
}

// fingerprint is stable across rounds: sha256 of class · location.file · location.symbol · entrypoint joined by \n (symbol null = empty), cut to 16 hex
export const fingerprintOf = (cls, file, symbol, entrypoint) =>
  createHash('sha256').update([cls, file, symbol ?? '', entrypoint].join('\n')).digest('hex').slice(0, 16);

// entrypoint is written as "<path>" or "<path>#<entry>", for example "src/routes/user.js#POST /users/:id"
const entrypointFile = (ep) => String(ep).split('#')[0];

// a repo-relative path using / · no .. · does not start with / ~ or a drive letter · no \ or :
const isSafePath = (p) =>
  typeof p === 'string' && p !== '' && p.trim() === p && !/[\\:\0]/.test(p) && !/^[/~]/.test(p)
  && p.split('/').every((s) => s !== '' && s !== '.' && s !== '..');

const SECRET_PATTERNS = [
  [/AKIA[0-9A-Z]{16}/, 'AWS access key'],
  [/gh[pousr]_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [/xox[abposr]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/[sr]k_live_[A-Za-z0-9]{10,}/, 'Stripe live key'],
];

const isText = (v) => typeof v === 'string' && v.trim() !== '';
const matches = (re) => (v) => typeof v === 'string' && re.test(v);
const isNullOr = (v, test) => v === null || v === undefined || test(v);
const isPosInt = (v) => Number.isInteger(v) && v > 0;
const isStrList = (v) => Array.isArray(v) && v.every((x) => typeof x === 'string');

// Type of each field · required = needed for every verdict · a non-required field may be null or absent, and the verdict rules enforce it later
const FINDING_FIELDS = {
  id: [true, matches(/^F-\d{3,}$/), 'format F-001'],
  fingerprint: [true, matches(/^[0-9a-f]{16}$/), '16 lowercase hex characters'],
  verdict: [true, (v) => VERDICTS.includes(v), VERDICTS.join('|')],
  severity: [false, (v) => SEVERITIES.includes(v), SEVERITIES.join('|')],
  title: [true, isText, 'non-empty text'],
  class: [true, isText, 'non-empty text'],
  owasp: [true, (v) => v === null || matches(/^A(0[1-9]|10)$/)(v), 'A01..A10 or null'],
  cwe: [true, (v) => v === null || matches(/^CWE-\d+$/)(v), 'CWE-n or null'],
  location: [true, (v) => v && typeof v === 'object' && !Array.isArray(v), 'object {file, line, symbol}'],
  entrypoint: [true, isText, 'non-empty text in the form path#entry'],
  trace: [true, Array.isArray, 'array of {file, line, note}'],
  preconditions: [false, isStrList, 'array of text'],
  impact: [false, (v) => typeof v === 'string', 'text'],
  owner_impact_th: [false, (v) => typeof v === 'string', 'text'],
  pdpa: [true, (v) => v && typeof v.personal_data === 'boolean' && isStrList(v.kinds), '{personal_data: bool, kinds: []}'],
  evidence: [true, (v) => typeof v === 'string', 'text'],
  missing: [false, (v) => typeof v === 'string', 'text'],
  check_plan: [false, (v) => typeof v === 'string', 'text'],
  reject_reason: [false, (v) => typeof v === 'string', 'text'],
  fix: [false, (v) => typeof v === 'string', 'text'],
  verified_by: [false, (v) => typeof v === 'string', 'text'],
  hunted_by: [true, isText, 'non-empty text'],
  coverage_ids: [true, (v) => isStrList(v) && v.length > 0, 'array of coverage_id, at least 1'],
};

function checkShape(obj, fields, at) {
  const out = [];
  for (const [key, [required, test, want]] of Object.entries(fields)) {
    const v = obj[key];
    if (v === undefined || (v === null && !required)) {
      if (required) out.push({ rule: 'field-missing', at: `${at}.${key}`, msg: `required field missing (${want})` });
    } else if (!test(v)) {
      out.push({ rule: 'field-type', at: `${at}.${key}`, msg: `wrong type or value, must be ${want}` });
    }
  }
  for (const key of Object.keys(obj)) if (!(key in fields)) out.push({ rule: 'field-unknown', at: `${at}.${key}`, msg: 'unknown field — misspelled or outside the contract' });
  return out;
}

// Look for secrets in every text of a finding (not only evidence)
function secretsIn(value, at, out) {
  if (typeof value === 'string') {
    for (const [re, kind] of SECRET_PATTERNS) if (re.test(value)) out.push({ rule: 'secret-in-text', at, msg: `contains a value that looks like ${kind} — cut it to the last 4 characters before writing the file` });
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) secretsIn(v, Array.isArray(value) ? `${at}[${k}]` : `${at}.${k}`, out);
  }
  return out;
}

function checkFinding(f, at) {
  const out = checkShape(f, FINDING_FIELDS, at);
  // main structure fields are wrong, so the semantic rules cannot be checked
  if (out.some((e) => /\.(verdict|class|location|entrypoint|trace|pdpa)$/.test(e.at))) return out;

  const loc = f.location;
  if (!isSafePath(loc.file)) out.push({ rule: 'path-unsafe', at: `${at}.location.file`, msg: 'must be a repo-relative path using /, no .., not starting with / or a drive letter' });
  if (!isNullOr(loc.line, isPosInt)) out.push({ rule: 'field-type', at: `${at}.location.line`, msg: 'must be a positive integer or null' });
  if (!isNullOr(loc.symbol, (v) => typeof v === 'string')) out.push({ rule: 'field-type', at: `${at}.location.symbol`, msg: 'must be text or null' });
  for (const key of Object.keys(loc)) if (!['file', 'line', 'symbol'].includes(key)) out.push({ rule: 'field-unknown', at: `${at}.location.${key}`, msg: 'unknown field' });
  if (!isSafePath(entrypointFile(f.entrypoint))) out.push({ rule: 'path-unsafe', at: `${at}.entrypoint`, msg: 'the path part before # must be a repo-relative path' });
  f.trace.forEach((t, i) => {
    if (!t || !isSafePath(t.file)) out.push({ rule: 'path-unsafe', at: `${at}.trace[${i}].file`, msg: 'must be a repo-relative path' });
    if (!t || !isPosInt(t.line)) out.push({ rule: 'field-type', at: `${at}.trace[${i}].line`, msg: 'must be a positive integer' });
    if (!t || typeof t.note !== 'string') out.push({ rule: 'field-type', at: `${at}.trace[${i}].note`, msg: 'must be text' });
  });

  const expected = fingerprintOf(f.class, loc.file, loc.symbol, f.entrypoint);
  if (f.fingerprint !== expected) out.push({ rule: 'fp-mismatch', at: `${at}.fingerprint`, msg: `does not match class+file+symbol+entrypoint, should be ${expected} (compute with fingerprint.mjs)` });

  if (f.pdpa.personal_data && f.pdpa.kinds.length === 0) out.push({ rule: 'pdpa-kinds', at: `${at}.pdpa.kinds`, msg: 'personal_data is true, so at least 1 data kind is required' });

  const has = (k) => isText(f[k]);
  if (f.verdict === 'confirmed') {
    if (!f.severity) out.push({ rule: 'confirmed-severity', at: `${at}.severity`, msg: 'confirmed needs a severity level' });
    if (!has('evidence')) out.push({ rule: 'confirmed-evidence', at: `${at}.evidence`, msg: 'confirmed needs evidence' });
    if (f.trace.length === 0) out.push({ rule: 'confirmed-trace', at: `${at}.trace`, msg: 'confirmed needs a trace of at least 1 step' });
    else if (f.trace[0]?.file !== entrypointFile(f.entrypoint)) out.push({ rule: 'trace-entry-file', at: `${at}.trace[0].file`, msg: `the first step must be the entrypoint file (${entrypointFile(f.entrypoint)})` });
    if (!has('verified_by') || f.verified_by === f.hunted_by) out.push({ rule: 'confirmed-verifier', at: `${at}.verified_by`, msg: 'confirmed needs a verifier who is not the same as hunted_by' });
    for (const k of ['impact', 'owner_impact_th', 'fix']) if (!has(k)) out.push({ rule: 'confirmed-text', at: `${at}.${k}`, msg: 'confirmed needs text in this field' });
  } else if (f.severity) {
    out.push({ rule: 'severity-not-allowed', at: `${at}.severity`, msg: `${f.verdict} must not have a severity (severity applies to confirmed only)` });
  }
  if (f.verdict === 'needs_validation') {
    for (const k of ['missing', 'check_plan']) if (!has(k)) out.push({ rule: 'nv-plan', at: `${at}.${k}`, msg: 'needs_validation must say what is missing and how it will be checked' });
  }
  if (f.verdict === 'rejected' && !has('reject_reason')) out.push({ rule: 'rejected-reason', at: `${at}.reject_reason`, msg: 'rejected must give the reason it was dropped' });

  return secretsIn(f, at, out);
}

function checkFindingsDoc(doc) {
  if (!doc || typeof doc !== 'object' || !Array.isArray(doc.findings) || !doc.audit || typeof doc.audit !== 'object')
    return [{ rule: 'doc-shape', at: '$', msg: 'must be { "audit": {...}, "findings": [...] }' }];
  const out = checkShape(doc.audit, {
    date: [true, matches(/^\d{4}-\d{2}-\d{2}$/), 'YYYY-MM-DD'],
    repo: [true, isText, 'non-empty text'],
    commit: [true, isText, 'non-empty text'],
    profile: [true, (v) => ['quick', 'standard', 'deep'].includes(v), 'quick|standard|deep'],
  }, 'audit');
  for (const k of Object.keys(doc)) if (k !== 'audit' && k !== 'findings') out.push({ rule: 'field-unknown', at: k, msg: 'unknown field' });
  const ids = new Set(), fps = new Set();
  doc.findings.forEach((f, i) => {
    if (!f || typeof f !== 'object') return out.push({ rule: 'field-type', at: `findings[${i}]`, msg: 'must be an object' });
    const at = typeof f.id === 'string' ? f.id : `findings[${i}]`;
    if (ids.has(f.id)) out.push({ rule: 'id-dup', at: `${at}.id`, msg: 'duplicate id' });
    if (fps.has(f.fingerprint)) out.push({ rule: 'fp-dup', at: `${at}.fingerprint`, msg: 'duplicate fingerprint — the same root cause must be merged into one finding' });
    ids.add(f.id); fps.add(f.fingerprint);
    out.push(...checkFinding(f, at));
  });
  return out;
}

const ROW_FIELDS = {
  coverage_id: [true, isText, 'non-empty text'],
  entrypoint: [true, isText, 'non-empty text in the form path#entry'],
  boundary: [true, isText, 'non-empty text'],
  class: [true, isText, 'non-empty text'],
  status: [true, (v) => STATUSES.includes(v), STATUSES.join('|')],
  finding_ids: [true, isStrList, 'array of id'],
  note: [false, (v) => typeof v === 'string', 'text'],
};

// Returns { errors, warnings } · remaining pending rows are warnings, not errors
function checkLedgerDoc(doc) {
  if (!doc || typeof doc !== 'object' || !Array.isArray(doc.rows)) return { errors: [{ rule: 'doc-shape', at: '$', msg: 'must be { "rows": [...] }' }], warnings: [] };
  const errors = [], warnings = [], seen = new Set();
  doc.rows.forEach((r, i) => {
    if (!r || typeof r !== 'object') return errors.push({ rule: 'field-type', at: `rows[${i}]`, msg: 'must be an object' });
    const at = isText(r.coverage_id) ? r.coverage_id : `rows[${i}]`;
    errors.push(...checkShape(r, ROW_FIELDS, at));
    if (seen.has(r.coverage_id)) errors.push({ rule: 'cov-dup', at: `${at}.coverage_id`, msg: 'duplicate coverage_id' });
    seen.add(r.coverage_id);
    if (isText(r.entrypoint) && !isSafePath(entrypointFile(r.entrypoint))) errors.push({ rule: 'path-unsafe', at: `${at}.entrypoint`, msg: 'the path part before # must be a repo-relative path' });
    if (['not_applicable', 'blocked'].includes(r.status) && !isText(r.note)) errors.push({ rule: 'ledger-note', at: `${at}.note`, msg: `status ${r.status} needs a reason in note` });
    if (r.status === 'pending') warnings.push({ rule: 'ledger-pending', at, msg: 'not checked yet — the report will count it as outstanding work' });
  });
  return { errors, warnings };
}

// Cross-file check: ids a row cites must exist · coverage_ids a finding cites must exist · links must point both ways
function crossCheck(findingsDoc, ledgerDoc) {
  const out = [];
  const findings = findingsDoc?.findings ?? [], rows = ledgerDoc?.rows ?? [];
  const byId = new Map(findings.map((f) => [f?.id, f]));
  const byCov = new Map(rows.map((r) => [r?.coverage_id, r]));
  for (const r of rows) for (const id of r?.finding_ids ?? []) {
    const f = byId.get(id);
    if (!f) out.push({ rule: 'ledger-finding-missing', at: `${r.coverage_id}.finding_ids`, msg: `cites ${id}, which is not in findings.json` });
    else if (!(f.coverage_ids ?? []).includes(r.coverage_id)) out.push({ rule: 'link-oneway', at: `${id}.coverage_ids`, msg: `row ${r.coverage_id} cites ${id} but ${id} does not cite this row back` });
  }
  for (const f of findings) for (const cov of f?.coverage_ids ?? []) {
    const r = byCov.get(cov);
    if (!r) out.push({ rule: 'finding-coverage-missing', at: `${f.id}.coverage_ids`, msg: `cites ${cov}, which is not in the ledger` });
    else if (!(r.finding_ids ?? []).includes(f.id)) out.push({ rule: 'link-oneway', at: `${cov}.finding_ids`, msg: `${f.id} cites this row but the row does not list ${f.id} in finding_ids` });
  }
  return out;
}

const formatIssue = (e) => `${e.at}: ${e.msg} [${e.rule}]`;

// Check real files · pass either file or both · both = cross-file check too · returns { errors, warnings, findings, ledger }
export function validateFiles({ findingsFile, ledgerFile }) {
  const errors = [], warnings = [];
  const load = (file) => {
    if (!file) return null;
    const r = readJson(file);
    if (r.error) errors.push(r.error);
    return r.data ?? null;
  };
  const findings = load(findingsFile), ledger = load(ledgerFile);
  if (findings) errors.push(...checkFindingsDoc(findings));
  if (ledger) {
    const r = checkLedgerDoc(ledger);
    errors.push(...r.errors); warnings.push(...r.warnings);
  }
  if (findings && ledger) errors.push(...crossCheck(findings, ledger));
  return { errors, warnings, findings, ledger };
}

// Print results the same way in every script · returns the exit code
export function report(name, { errors, warnings }) {
  for (const w of warnings) console.log(`warn ${formatIssue(w)}`);
  for (const e of errors) console.log(`error ${formatIssue(e)}`);
  console.log(`${name}: ${errors.length ? 'FAIL' : 'PASS'} · errors ${errors.length} · warnings ${warnings.length}`);
  return errors.length ? 1 : 0;
}
