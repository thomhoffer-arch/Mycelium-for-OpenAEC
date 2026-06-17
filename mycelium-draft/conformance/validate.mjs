// SPDX-License-Identifier: Apache-2.0
// Connective Spine conformance checker — validates MUST-keys on a spine record.

const MUST_KEYS = ['source', 'sourceLocalId', 'projectKey'];

/**
 * Check that a spine record carries all required identity keys.
 * @param {{ identity: object, freshness: object }} record
 * @returns {{ conformant: boolean, violations: string[] }}
 */
export function checkConformance(record) {
  const violations = [];
  for (const key of MUST_KEYS) {
    if (record.identity?.[key] == null || record.identity[key] === '') {
      violations.push(`identity.${key} is required`);
    }
  }
  if (!record.freshness?.confidence) {
    violations.push('freshness.confidence is required');
  }
  return { conformant: violations.length === 0, violations };
}
