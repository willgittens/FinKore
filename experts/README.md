# FinKore Experts

FinKore Experts investigates implementation choices, reads research and preserves
professional experience. Use these collections to examine a financial decision
and understand the evidence and questions behind it.

| Collection | What you can explore |
| --- | --- |
| [Code Evidence](code-evidence/README.md) | How public implementations choose rounding, allocation, state and failure behavior. |
| [Academic Research](research/README.md) | What source readings support, what they leave unresolved and which initial interpretations did not hold. |
| [Legacy Archive](legacy/README.md) | Approved accounts of mainframes, migrations, failures and preserving business knowledge. |
| [Expert Reviews](reviews/README.md) | Specialist experience with reconciliation, accounting adjustments and financial controls. |

The [research methodology](../docs/institutional/research-methodology/README.md)
describes the accepted common framework, version 0.1.0.

## Follow a question

- **Can two allocation policies both conserve an amount?** Start with
  [MoneyPHP's allocation observation](code-evidence/rules/CE-RULE-0001.json).
  Different residual ordering is an alternative policy, not whole-library failure.
- **Does an edit destroy committed history?**
  [REV-0011](research/allFindings.md#rev-0011) explains why missing lifecycle
  context prevents that conclusion.
- **What should survive modernization?** Read
  [Otilia Borges's account](legacy/interviews/002-otilia-borges.md).
- **What content did management approve?** Read
  [Vandeir Silva's scoped comparison](reviews/reports/001-vandeir-silva.md#er-0001-f07).

For a supported cross-collection route,
[LGC-0001](legacy/traceability.md#lgc-0001) complements
[REV-0001](research/allFindings.md#rev-0001): operational loss of significant
digits and an academic precision model illuminate different aspects of exactness.
They are not independent numerical corroboration. The
[demonstration](../docs/institutional/research-methodology/cases.md#case-b-complementary-perspectives)
preserves that distinction.

## Evidence, method and participation

These collections are non-normative. Read each record with its scope, uncertainty,
negative findings and attribution.
To suggest a source, share experience or challenge a finding, use
[knowledge contribution routes](../CONTRIBUTING.md#contribute-knowledge).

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
