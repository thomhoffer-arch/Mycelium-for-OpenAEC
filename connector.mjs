#!/usr/bin/env node
// mycelium-for-openaec — OpenAEC Studio (IFCX/BCF) → spine records.
// IFCX elements already carry an IFC GlobalId, so ifcGuid is the natural
// cross-tool join key.
import { runAdapter } from 'mycelium-sdk';

const config = {
  source: 'openaec',
  identity: {
    uniqueId: 'openaec:{elementGuid}',
    projectKey: '{project}',
    localIdField: 'elementGuid',
  },
  freshness: {
    revisionId: '{modified}',
    asOf: '{modified}',
    confidence: 'snapshot',
  },
};

async function fetchSource() {
  // Replace with a real OpenAEC Studio IFCX/BCF call.
  return [
    {
      elementGuid: '2gggggkxlCpDtTxkxkxkxl',
      project: 'horizons',
      ifcGuid: '2gggggkxlCpDtTxkxkxkxl',
      classification: [{ system: 'NL-SfB', code: '23.22' }],
      modified: '2026-06-17T09:00:00Z',
    },
  ];
}

const result = await runAdapter(config, { fetchSource });
console.log(JSON.stringify(result, null, 2));
process.exit(result.conformant ? 0 : 1);
