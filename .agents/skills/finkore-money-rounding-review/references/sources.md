# Pinned source map

Paths below are relative to the FinKore source repository, not this reference
directory. Resolve them at the verified financial source commit. They are
locators, not copied rules or an alternative catalog. Load relevant sections
progressively; the table does not require full-file/full-corpus prompt loading.

Default source commit: `6dab106bc2f5c6690d6dc0817b5e48d029bc39dd`.
Core: 2.1.0. Manifest and vector-file formats: 0.1 each.

## Authority and source paths

| Source path | Sections / use |
| --- | --- |
| `docs/coreDoc/core-doc.md` | CORE-001.1 and CORE-001.2, including their boundaries; foundation before precise behavior. |
| `spec/money/rounding.md` | Requirements, Portable Rounding Modes, Invariants and Errors. Examples remain illustrations. |
| `spec/conventions.md` | Normative Language, Portable Values and Error Codes as needed. |
| `spec/money/representation.md` | Exact amount, numeric meaning and presentation context. |
| `spec/money/errors.md` | The applicable failure and unchanged-operand obligations; do not invent error precedence. |
| `spec/money/serialization.md` | Portable encoding and Presentation scale when serialized values are discussed. |
| `spec/money/README.md` | Domain scope and Non-Goals when routing a request. |
| `docs/where-to-start.md` | Existing consumer adoption/verification route when a next step is needed. |
| `conformance/manifest.json` | Sole vector-file discovery entry point. |
| `conformance/vector.schema.json` | Schema declared by that manifest. |
| `conformance/money/rounding.json` | Read only after discovery through the manifest; select the relevant IDs below. |
| `conformance/traceability.md` | Requirement mapping and coverage limitations; do not upgrade mappings from an observation alone. |
| `conformance/conventions.md` | Canonical values and published artifact conventions. |
| `conformance/operations.md` | Money operations: requested observation spelling and post-state context, not a production API. |
| `conformance/consumer-guide.md` | Discovery and validation, expected observations and Making a conformance claim. |
| `agentic/operations.md` | Only the `finkore.money.round` descriptor and relevant traceability. |
| `agentic/safety.md` | Policy boundaries when authorization or autonomous action is raised. |
| `docs/institutional/website/knowledge.md` | Optional: existing selection ownership/permission boundaries when broad evidence loading is requested. |

## Case-selection branches

Read the owning clauses before these expectations. Include each selected case's
actual requirements and observations; the branches do not imply exhaustive coverage.

| Question | Existing vector IDs in the manifest-listed rounding file |
| --- | --- |
| Negative direction | `money.round.down.negative-001`, `money.round.floor.negative-001` |
| Tie handling | `money.round.half-up.tie-positive-001`, `money.round.half-even.tie-even-down-001`, `money.round.half-even.tie-odd-up-001` |
| Explicit target scale | `money.round.explicit-scale-001` |
| No discarded value | `money.round.no-discard-001` |
| Invalid mode/scale | `money.round.invalid-mode-001`, `money.round.invalid-scale-001` |
| Precision/intermediate rounding | `money.round.scale-50-half-even-001`, `money.round.near-half-no-double-round-001` |

The two invalid-policy cases include unchanged operand observations but declare
MONEY-ERROR-006 and MONEY-ROUNDING-001, not MONEY-ERROR-007. Consult the latter
obligation directly when discussing failure atomicity; do not add a claimed
vector mapping. The baseline separately marks MONEY-ROUNDING-005 and
MONEY-ROUNDING-007 as not directly testable. Preserve their declared modalities
and coverage states instead of treating policy declaration as an executed case.

For a citation, combine the verified source commit, original path and the actual
clause/section or vector ID. Verify an anchor before emitting it. Prefer local
path/commit/ID citations when remote availability is unverified: having a commit
locally does not establish that its GitHub blob URL is accessible. Keep vector
monetary payloads at the source unless the user needs a specific excerpt.
