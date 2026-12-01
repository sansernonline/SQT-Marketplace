#!/usr/bin/env node
/**
 * validate_ledger.mjs — checks security-audit ledger.json (the coverage table) · remaining pending rows are warnings
 * Usage: node validate_ledger.mjs <ledger.json> [--findings findings.json] · node validate_ledger.mjs --self-test
 * exit 0 pass · 1 fail · 2 wrong usage · pass means the format and consistency are right, not that the vulnerability is real
 */
import { validateFiles, report } from './audit_lib.mjs';
import { runValidatorSelfTest } from './self_test.mjs';

const args = process.argv.slice(2);
if (args[0] === '--self-test') process.exit(runValidatorSelfTest('validate_ledger', 'ledger'));

const at = args.indexOf('--findings');
const findingsFile = at >= 0 ? args[at + 1] : undefined;
const rest = at < 0 ? args : args.filter((_, i) => i !== at && i !== at + 1);
if (rest.length !== 1 || rest[0].startsWith('--') || (at >= 0 && !findingsFile)) {
  console.error('Usage: node validate_ledger.mjs <ledger.json> [--findings findings.json] | --self-test');
  process.exit(2);
}
process.exit(report('validate_ledger', validateFiles({ ledgerFile: rest[0], findingsFile })));
