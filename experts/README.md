# FinKore Experts

FinKore Experts investigates implementation choices, reads research and preserves
professional experience. Start with a financial engineering question and follow
the evidence to its source. Use the [Core specification](../spec/README.md)
for requirements and [Learn](../learn/evidence.html#engineering-questions) for
public reading paths.

| Collection | What you can explore |
| --- | --- |
| [Code Evidence](code-evidence/README.md) | How public implementations choose rounding, allocation, state and failure behavior. |
| [Academic Research](research/README.md) | What source readings support, what they leave unresolved and which initial interpretations did not hold. |
| [Legacy Archive](legacy/README.md) | Approved accounts of mainframes, migrations, failures and preserving business knowledge. |
| [Expert Reviews](reviews/README.md) | Specialist experience with reconciliation, accounting adjustments and financial controls. |

The [research methodology](../docs/institutional/research-methodology/README.md)
describes the accepted common framework, version 0.1.0.

## Follow a question

### Amounts and calculation

- **Does an amount keep its currency when mapped?** Check value and currency together. A published invoice example kept the number and changed its currency label. [Invoice mapping](research/allFindings.md#rev-0082) · [CORE-001.1](../docs/coreDoc/core-doc.md#core-0011-amount-and-currency-are-inseparable)
- **Where does addition depend on conversion?** Joda-Money checks currency compatibility. An opt-in QuantLib path selects a conversion currency and can round. [Implementation choices](code-evidence/README.md#where-does-currency-conversion-happen) · [CORE-001.3](../docs/coreDoc/core-doc.md#core-0013-incompatible-currencies-are-not-combined-or-compared)
- **When should rounding happen?** Require explicit scale and mode. Check construction and arithmetic separately when an implementation may quantize on admission. [Quantization cases](code-evidence/README.md#when-does-quantization-change-the-amount) · [MONEY-ROUNDING-001](../learn/spec-money-rounding.html#money-rounding-001)
- **Who gets the remaining cent?** Assert the exact total and the ordered result. MoneyPHP's fractional-loss priority and Brick Money's input-order option may conserve the same total. [Allocation policies](code-evidence/README.md#who-receives-the-remaining-cent) · [MONEY-ALLOCATION-010](../learn/spec-money-allocation.html#money-allocation-010)
- **Can a split return the residual separately?** Test who owns the remainder when it is a separate output. Brick Money exposes options for this application policy. [CE-FINDING-0093](code-evidence/traceability.md#ce-finding-0093)
- **Can storage silently lose magnitude?** Test the full numeric range and persisted value. Elaine Richardson recounts a production truncation that dropped the most significant digit. [LGC-0001](legacy/traceability.md#lgc-0001) · [CORE-001.2](../docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding)
- **What happens to an annuity formula at zero rate?** Include the limiting case and check the time convention. The NumPy path and its declared port share a mechanism. [CE-FINDING-0018](code-evidence/traceability.md#ce-finding-0018)
- **What date does a reused encoded value mean?** Preserve the governing cycle or epoch when interpreting a boleto's date factor. [CE-FINDING-0470](code-evidence/traceability.md#ce-finding-0470)

### Effects, failure and retry

- **Can validation mutate its input?** Observe state before and after the check. Moov ACH may initialize controls before comparing totals. [CE-FINDING-0411](code-evidence/traceability.md#ce-finding-0411) · [CORE-002.2](../docs/coreDoc/core-doc.md#core-0022-validation-is-complete-fact-based-and-non-mutating)
- **What can survive a rejected transition or batch?** Assert the state at rejection. A QuantLib batch can retain observations before failure. Later repair answers a separate question. [Partial batch effects](code-evidence/traceability.md#ce-finding-0480) · [Operational recovery account](reviews/reports/001-vandeir-silva.md#er-0001-f03) · [WORKFLOW-TRANSITION-006](../learn/spec-workflow-transitions.html#workflow-transition-006)
- **Did authentication cause a financial effect?** Identify which result proves each stage. The reported financial process distinguished acceptance from remittance. [Scoped account](reviews/reports/001-vandeir-silva.md#er-0001-f01)
- **Does batch success settle each document's status?** Check the protocol for the individual document. The NF-e client reading concerns decoded statuses within a batch. [CE-FINDING-0474](code-evidence/traceability.md#ce-finding-0474)
- **Can a retry repeat the effect?** A stored response and listener invocation have different boundaries. Test request identity, local commit and the downstream effect separately. [CE-FINDING-0482](code-evidence/traceability.md#ce-finding-0482) · [Local outbox study](research/allFindings.md#rev-0154)
- **Can a failed attempt reserve its identifier?** Test identifier reuse separately from rolled-back writes. TigerBeetle illustrates a reservation after a scoped failure. [CE-FINDING-0483](code-evidence/traceability.md#ce-finding-0483)
- **Does a financial preview persist anything?** Check persisted state and external effects alongside the preview. The Formance path rolls back proposed local writes. [CE-FINDING-0481](code-evidence/traceability.md#ce-finding-0481)
- **When can a checkpoint advance?** Test recovery between the business write and the checkpoint. The study distinguishes shared and separate transaction stores. [REV-0189](research/allFindings.md#rev-0189)
- **Can reporting change accounting records?** Observe side effects. Generating a trial balance in the investigated prototype can complete pending postings. [REV-0161](research/allFindings.md#rev-0161)

### Obligations, authority and history

- **Which obligations did a payment cover?** Preserve item-level invoice references for a remittance spanning several obligations. A matching total leaves the item allocation unknown. [REV-0121](research/allFindings.md#rev-0121)
- **Which record authorizes movement?** Separate mirror entries from the system empowered to move assets. Project Ion's investigated pilot illustrates that boundary. [REV-0051](research/allFindings.md#rev-0051)
- **Is funds availability the same event as settlement?** Compare the actors, clocks and scheme. An example in the study permits recipient use before inter-provider settlement. [REV-0307](research/allFindings.md#rev-0307)
- **Was the edited record already committed?** Recover its lifecycle stage before interpreting an edit as history replacement. The evidence in this case omitted that stage. [REV-0011](research/allFindings.md#rev-0011) · [CORE-003.2](../docs/coreDoc/core-doc.md#core-0032-committed-history-is-not-destructively-rewritten)
- **How can we reconstruct a correction?** Preserve the original and the link from the adjustment, and observe compensating amounts separately. [Linked adjustment account](reviews/reports/001-vandeir-silva.md#er-0001-f06) · [Implementation cases](code-evidence/README.md#what-survives-a-correction-or-a-failed-refresh) · [CORE-003.3](../docs/coreDoc/core-doc.md#core-0033-corrections-and-related-evolution-preserve-original-facts)
- **Where does the integrity proof start?** Identify who produced and captured each event. T-ETL's proof covers data from a defined ingestion commitment. [REV-0225](research/allFindings.md#rev-0225)
- **Does a stable ID rule out a duplicate financial effect?** Keep the continuing subject's identity stable and compare instructions, remittances and effects separately. [Reconciliation account](reviews/reports/001-vandeir-silva.md#er-0001-f04) · [Stable budget record](research/allFindings.md#rev-0304) · [CORE-005.1](../docs/coreDoc/core-doc.md#core-0051-continuing-financial-subjects-retain-stable-identity)
- **What should survive modernization?** Record business rules, exceptions and provenance before replacing a system. The practitioner account gives context for equivalence checks. [Otilia Borges's account](legacy/interviews/002-otilia-borges.md) · [CORE-005.3](../docs/coreDoc/core-doc.md#core-0053-evaluation-follows-declared-facts-and-context)

### Approvals, policies and evidence

- **What did an approval cover, and do those facts still match?** Record the subject and approved facts. A reimbursement study illustrates a later amount change and leaves current effectiveness unobserved. [REV-0265](research/allFindings.md#rev-0265) · [Scoped approval account](reviews/reports/001-vandeir-silva.md#er-0001-f07) · [APPROVAL-VALIDITY-003](../learn/spec-approvals-validity.html#approval-validity-003)
- **What happens if an approval fact is missing?** Test an unavailable required fact separately from a present false or null value. See the [open evidence question](#open-evidence-questions) and [APPROVAL-CONDITION-006](../learn/spec-approvals-conditions.html#approval-condition-006).
- **Is a document match permission to release?** Observe the matching result and the authorized release decision separately. The study models a voucher before certification. [REV-0299](research/allFindings.md#rev-0299)
- **Did the formal property establish a deadline for every case?** Check the quantifier and named event. A witnessed path supports a possibility under the model. [REV-0281](research/allFindings.md#rev-0281)
- **Who established the financial category being predicted?** Trace the label to its source. Agreement with a teacher model measures reproduction of that model's labels. [REV-0217](research/allFindings.md#rev-0217)
- **Which decisions belong to consumer policy?** Identify the declared business facts, approval policy and allowed state changes. The requirements govern effects in their documented scope. [Responsibility matrix](../learn/responsibilities.html#boundary-matrix)

Use the [Knowledge Explorer](../learn/knowledge.html) to follow selected public
relationships. Each entry leads to a source, its scope and any related rule.

## Evidence, method and participation

These collections are non-normative. Read each record with its scope, uncertainty,
negative findings and attribution.
To suggest a source, share experience or challenge a finding, use
[knowledge contribution routes](../CONTRIBUTING.md#contribute-knowledge).

### Open evidence questions

- **Missing facts and chain state.** The current index has no direct comparison
  for `CORE-004.2` or `CORE-004.4`. The contract specifies the outcomes for
  missing required facts and an earlier pending stage. The Code Evidence case
  observes approver configuration. Evidence of an evaluation with a missing
  fact or a later rejection while a predecessor is pending remains open.
  [Approval conditions](../spec/approvals/conditions.md#requirements) ·
  [Approval chains](../spec/approvals/chains.md#requirements) ·
  [CE-FINDING-0403](code-evidence/traceability.md#ce-finding-0403).
- **Approval after relevant facts change.** The
  validity requirements tie current effectiveness to the relevant facts. The
  research case describes a value changed after approval. Re-evaluation against
  the changed facts remains unobserved in that source.
  [Approval validity](../spec/approvals/validity.md#requirements) ·
  [REV-0265](research/allFindings.md#rev-0265).
- **Redaction of committed history.** The contract requires declared authority,
  preserved event evidence and a record of the redaction action. The Code
  Evidence case shows display-time masking. Evidence of the full history
  behavior remains open. [Audit redaction](../spec/audit/redaction.md#requirements) ·
  [CE-FINDING-0462](code-evidence/traceability.md#ce-finding-0462).
- **Atomicity across external effects.** The research case describes a shared
  local transaction for state and outbox recording. The Code Evidence probe
  shows payload serialization at the transport boundary. Relay delivery,
  consumer effects and recovery across those boundaries require their own
  observations. [REV-0154](research/allFindings.md#rev-0154) ·
  [CE-FINDING-0402](code-evidence/traceability.md#ce-finding-0402).

## Traceability and maintenance

Start from the [unified rule index](traceability.md#by-rule) when comparing a
Core obligation with retained evidence. The index shows availability and links to
collection-local records for exact claims and limitations. The
[methodology baseline](../docs/institutional/research-methodology/current-practices.md#demonstrated-controls-and-their-limits)
records the metadata staleness observed during that earlier assessment.

The [global JSON index](traceability.json) is generated from local curation.
The [shared tooling guide](tools/README.md) owns build and check instructions.
Each collection retains its source-specific validation.

Evidence informs proposals through the
[specification-first workflow](../CONTRIBUTING.md). Specialist review applies
within its recorded scope. Consumers own implementation conformance evidence.
