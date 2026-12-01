#!/usr/bin/env node
/**
 * fingerprint.mjs — computes a finding fingerprint that is stable across rounds (same formula validate_findings checks)
 * Usage: node fingerprint.mjs <class> <location.file> <location.symbol or -> <entrypoint>
 * Example: node fingerprint.mjs idor src/orders/order-service.js getOrder "src/routes/orders.js#GET /orders/:id"
 */
import { fingerprintOf } from './audit_lib.mjs';

const args = process.argv.slice(2);
if (args.length !== 4) {
  console.error('Usage: node fingerprint.mjs <class> <location.file> <location.symbol or -> <entrypoint>');
  process.exit(2);
}
const [cls, file, symbol, entrypoint] = args;
console.log(fingerprintOf(cls, file, symbol === '-' ? null : symbol, entrypoint));
