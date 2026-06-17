// SPDX-License-Identifier: Apache-2.0
// Connective Spine adapter helpers — shared by all Mycelium connectors.

export const SPINE_VERSION = '0.1';

/**
 * Stamp a freshness block for a spine record.
 * @param {{ source: string, revisionId?: string, asOf?: string|null, confidence: string }} opts
 */
export function stamp({ source, revisionId, asOf, confidence }) {
  return {
    spineVersion: SPINE_VERSION,
    source,
    revisionId: revisionId ?? null,
    asOf: asOf ?? null,
    confidence,
    stampedAt: new Date().toISOString(),
  };
}
