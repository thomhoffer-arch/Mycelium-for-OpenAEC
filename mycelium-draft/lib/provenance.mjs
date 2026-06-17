// SPDX-License-Identifier: Apache-2.0
// Append-only provenance ledger — JSONL format, one event per line.
import fs from 'node:fs';
import path from 'node:path';

/**
 * Append one provenance event to the ledger file (creates it if absent).
 * @param {string} ledgerPath  Path to the .jsonl ledger file.
 * @param {object} event       Provenance event payload.
 */
export function append(ledgerPath, event) {
  const dir = path.dirname(ledgerPath);
  if (dir && dir !== '.') fs.mkdirSync(dir, { recursive: true });
  const line = JSON.stringify({ ...event, recordedAt: new Date().toISOString() }) + '\n';
  fs.appendFileSync(ledgerPath, line, 'utf8');
}
