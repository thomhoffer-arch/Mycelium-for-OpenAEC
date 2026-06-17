# Mycelium-for-OpenAEC

**The open backbone** (see [`../../BACKBONE.md`](../../BACKBONE.md)). Brings **OpenAEC Foundation
Studio tools** onto the Connective Spine so a user with **zero commercial software** still gets
value. Implements the
[connective-spine contract](https://github.com/thomhoffer-arch/Mycelium/blob/main/spec/connective-spine.md).

> OpenAEC tools are open (LGPL-3.0), local-first apps. This connector talks to them only over their
> open **formats** (IFCX, BCF) or as **separate processes** — never by linking their code, so there
> is **no LGPL copyleft entanglement**.

## What it connects
- **Source:** OpenAEC Studio tools — BCF Manager (issues), BIM Validator (data quality), Open Field
  Studio (observations), any **IFCX** export (model elements).
- **Direction:** read (snapshot now; live-engine invoke later).
- **Transport:** file/format readers (`.bcfzip`, `.ifcx`, validator/field exports). FUTURE:
  headless/WASM engine calls.

## Identity & freshness
- **Join key:** `ifcGuid` (OpenAEC/IFC is IFC-GUID native).
- **MUST-keys:** `source` / `sourceLocalId` / `projectKey`.
- **Freshness:** `{ source, revisionId, confidence: "snapshot" }`.

## Spine mapping
| OpenAEC source | → Spine record | Join |
|---|---|---|
| BCF Manager topic | identity + provenance `issue_observed` | `ifcGuid` |
| BIM Validator finding | identity + provenance `dq_finding` | `ifcGuid` |
| Open Field observation | identity | `ifcGuid` |
| IFCX element | identity [+ `classification`] | `ifcGuid` / `classification` |

## First reader to wire
`manage-issues` (BCF): lift Loam's proven `.bcfzip` reader (`core/bcf_ingest.js`) into
`readOpenAecExports()`. Highest-value join (issues → clashes via `ifcGuid`).

## Auth (future)
When **OpenAEC's unified SSO** lands, this connector authenticates **once** to the whole OpenAEC
stack (one open/EU identity provider — not Autodesk/Microsoft SSO). One credential → every
capability.

## Status
🧪 experimental (draft). Needs the `ifcGuid` adapter patch
([`../../PATCH-spine-adapter-ifcguid.md`](../../PATCH-spine-adapter-ifcguid.md)). **License:** Apache-2.0.
