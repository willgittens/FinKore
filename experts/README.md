# FinKore Experts

Financial software knowledge lives in implementation choices, publications and
people's experience. FinKore Experts investigates and preserves that knowledge so
readers can examine assumptions, learn from past systems and ask better questions.
You can start with a story or an open question without adopting the Core.

| Collection | What you can explore |
| --- | --- |
| [Code Evidence](code-evidence/README.md) | How public implementations choose rounding, allocation, state and failure behavior. |
| [Academic Research](research/README.md) | What source readings support, what they leave unresolved and which initial interpretations did not hold. |
| [Legacy Archive](legacy/README.md) | Approved accounts of mainframes, migrations, failures and preserving business knowledge. |
| [Expert Reviews](reviews/README.md) | Specialist experience with reconciliation, accounting adjustments and financial controls. |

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

These collections are non-normative. The
[methodology](../docs/institutional/research-methodology/README.md) explains existing
controls and a proposed common framework awaiting acceptance. Scope, uncertainty,
negative findings and attribution remain attached to the original records.
To suggest a source, share experience or challenge a finding, use
[knowledge contribution routes](../CONTRIBUTING.md#contribute-knowledge).

## Traceability and maintenance

Start from the [unified rule index](traceability.md#by-rule) when comparing a
particular Core obligation with retained evidence. The saved index is navigation;
its optional freshness check currently has
[documented inherited metadata staleness](../docs/institutional/research-methodology/current-practices.md#demonstrated-controls-and-their-limits).
Use collection-local records for exact claims and limitations.

The [global JSON index](traceability.json) is generated from local curation using
one comparison model. Each collection retains its source-specific validation;
shared utilities and commands live in [tools/](tools/README.md). Use
`npm run experts:build` to refresh the indexes and `npm run experts:check` to
check them without writing. An unavailable collection remains explicit.

Evidence does not create a requirement, establish implementation conformance or
imply specialist approval of an entire release. Proposed financial changes follow
the existing [specification-first workflow](../CONTRIBUTING.md).
