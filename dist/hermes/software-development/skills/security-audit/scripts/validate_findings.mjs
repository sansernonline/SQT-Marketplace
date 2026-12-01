#!/usr/bin/env node
/**
 * validate_findings.mjs — checks security-audit findings.json against the data contract and the semantic rules
 * Usage: node validate_findings.mjs <findings.json> [--ledger ledger.json] · node validate_findings.mjs --self-test
 * exit 0 pass · 1 fail · 2 wrong usage · pass means the format and consistency are right, not that the vulnerability is real
 */
import { validateFiles, report } from './audit_lib.mjs';
import { runValidatorSelfTest } from './self_test.mjs';

const args = process.argv.slice(2);
if (args[0] === '--self-test') process.exit(runValidatorSelfTest('validate_findings', 'findings'));

const at = args.indexOf('--ledger');
const ledgerFile = at >= 0 ? args[at + 1] : undefined;
const rest = at < 0 ? args : args.filter((_, i) => i !== at && i !== at + 1);
if (rest.length !== 1 || rest[0].startsWith('--') || (at >= 0 && !ledgerFile)) {
  console.error('Usage: node validate_findings.mjs <findings.json> [--ledger ledger.json] | --self-test');
  process.exit(2);
}
process.exit(report('validate_findings', validateFiles({ findingsFile: rest[0], ledgerFile })));
