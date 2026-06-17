#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Mycelium-for-OpenAEC (v0.1 DRAFT) — Apache-2.0 (Mycelium open ecosystem; NOT Loam's proprietary license).
// THE OPEN BACKBONE (see ../../BACKBONE.md). Brings OpenAEC Foundation Studio output
// onto the Connective Spine so a user with ZERO commercial software still gets value.
//
// OpenAEC tools are local, open (LGPL-3.0) apps that interop via FILES (IFCX + BCF) — so this
// is a FORMAT READER -> spine now, and a (future) ENGINE INVOKER later. We talk to OpenAEC
// only over open formats / separate processes, never by linking its code (no LGPL entanglement).
//
// Join key: ifcGuid (OpenAEC/IFC is IFC-GUID native).
import { stamp, SPINE_VERSION } from '../../lib/spine-adapter.mjs';
import { checkConformance } from '../../conformance/validate.mjs';
import { append } from '../../lib/provenance.mjs';

const SOURCE = 'openaec';
const LEDGER = process.env.MYC_LEDGER || './openaec.provenance.jsonl';

// One normalised OpenAEC record -> a spine record. ifcGuid is the join key.
// (Until the spine-adapter ifcGuid patch lands — ../../PATCH-spine-adapter-ifcguid.md —
// we set identity here explicitly. After the patch, this can use runAdapter().)
function toSpine(rec) {
  const identity = {
    source: SOURCE,
    sourceLocalId: String(rec.id),        // BCF topic GUID / validator finding id / observation id
    projectKey: rec.projectKey,           // from the export / tool project / file name
    ifcGuid: rec.ifcGuid || undefined,    // THE join edge (element the item points at)
    ...(rec.classification ? { classification: rec.classification } : {}),
    ...(rec.zone ? { zone: rec.zone } : {}),
  };
  const freshness = stamp({
    source: SOURCE,
    revisionId: rec.revision || rec.exportedAt,
    asOf: rec.exportedAt || null,
    confidence: 'snapshot',               // file export -> snapshot, never live
  });
  return { identity, freshness, payload: rec };
}

// CAPABILITY PROVIDERS (see BACKBONE.md). Each returns normalised records.
// NOW: file readers (no OpenAEC runtime needed). FUTURE: invoke the engine headlessly.
//   validate-model  -> BIM Validator     (report)   [stub]
//   manage-issues   -> BCF Manager Studio (.bcfzip)  [lift Loam's core/bcf_ingest.js here]
//   parse-model     -> IFCX reader        (.ifcx)    [stub]
//   field-observe   -> Open Field Studio  (export)   [stub]
async function readOpenAecExports() {
  // shape each tool/capability normalises to:
  return [
    { tool: 'bcf-manager',  id: 'B-031', projectKey: 'demo', ifcGuid: 'IFCGUID-SAMPLE-A',
      title: 'Door 042 clearance', status: 'Open',
      revision: 'export-2026-06-15', exportedAt: '2026-06-15T09:00:00Z' },
    { tool: 'bim-validator', id: 'V-1007', projectKey: 'demo', ifcGuid: 'IFCGUID-SAMPLE-B',
      finding: 'missing classification', severity: 'warn',
      revision: 'export-2026-06-15', exportedAt: '2026-06-15T09:00:00Z' },
  ];
}

const rows = await readOpenAecExports();
const records = rows.map(toSpine).map((r) => ({ ...r, ...checkConformance(r) }));

for (const r of records) {                 // each issue/finding -> one provenance event
  if (!r.conformant) continue;
  append(LEDGER, {
    source: SOURCE,
    action: r.payload.tool === 'bim-validator' ? 'dq_finding' : 'issue_observed',
    result: 'triaged',
    projectKey: r.identity.projectKey,
    targetKeys: { ifcGuid: r.identity.ifcGuid },
    actor: `service:${r.payload.tool}`,     // pseudonymous service actor
    after: r.payload,
  });
}

console.log(JSON.stringify({ source: SOURCE, spineVersion: SPINE_VERSION,
  conformant: records.every((r) => r.conformant), records }, null, 2));
process.exit(records.every((r) => r.conformant) ? 0 : 1);
