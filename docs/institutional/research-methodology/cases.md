# Practical methodology demonstrations

These five retrospective demonstrations inspect existing repository records at
the [M03 baseline](README.md#baseline-and-dependencies). They are not new upstream
investigations, reproduced financial executions, independent expert reviews or
changes to source assessments. Case labels METH-CASE-A–E are navigation labels,
not source or requirement IDs. Claim statuses used here describe this demonstration
only; original local statuses, dates, approvals and unknowns remain unchanged.

## Case A: Financial behavior

**Question:** Does conserving an allocated amount establish equivalence to Core's
recipient-order policy? **Origin/domain:** Money allocation; CE-RULE-0001's existing
question, not a newly opened research record.

**Sources:** [CE-FINDING-0001](../../../experts/code-evidence/rules/CE-RULE-0001.json),
[CE-COMPARISON-0001](../../../experts/code-evidence/traceability.json), and
[edition registry](../../../experts/code-evidence/repositories.json). Money PHP
v4.9.0, CE-REPO-0001 / CE-EDITION-0001, full commit
`d49ee625c6ba79b9d7a228ce153b02fc1032152b`; collected 2026-11-18.
Functions include `Money::allocate`, `allocateTo` and selected calculator helpers,
with exact paths/lines in the original finding. Identity is pinned; upstream code
was not reopened in M03. The registered complete reading status describes that
edition's recorded scope, not a claim of complete financial verification.

**Observation:** The retained static reading identifies signed integer-minor base
shares and largest-fractional-loss correction, source order breaking equal ranks.
**Interpretation:** This can conserve an amount under its profile while choosing
different recipients from Core's declared-order policy. The existing example uses
1000 minor units and weights `[3,2,1]` to distinguish the policies. Do not convert
an alternative documented policy into a generic upstream defect.

| Claim / evidence | Context and relationship | Independence, completeness and review |
| --- | --- | --- |
| “Conservation alone implies Core allocation equivalence” / CE-FINDING-0001 | Counterexample: recipient selection differs. Local `counterpoint` / `alternative_policy`; claim contradicted within the compared policy scope. | One pinned implementation, selected paths. CE-COMPARISON-0001 records Codex review on 2026-11-21 and later bounded applicability/audit notes, not independent human validation. |
| Retained execution summary on the same finding | 2026-11-23, PHP 8.3.37 BCMath/GMP, native allocation profile: 8 matched / 12 selected, 3 mismatched, 1 unsupported. Negative equal-remainder case gives the residual to a different position. | A later execution layer, not part of the original static observation and not a new independent source. M03 did not rerun it or inspect a complete external harness. |
| CE-COMPARISON-0001 → CORE-001.4, MONEY-ALLOCATION-007–011, declared-order vector, `finkore.money.allocate` | Explicit current comparison context; source reference alone would not prove a vector ran. Here the separate result summary lists selected test IDs. | Preserve original context, dates and exclusions; no whole-library conformance percentage. |

**Uncertainty:** Binary ranking, fixed-14 intermediates, calculator configuration
and unsupported source scale bound extrapolation. **Outcome:** Keep an educational
policy counterpoint and existing comparison, with no new requirement. Future
verification would need its actual harness, profile, inputs and state observations.
**Reopening trigger:** Different edition/calculator or demonstrated counterexample.

**Integrity control:** [CE-FINDING-0085](../../../experts/code-evidence/rules/CE-RULE-0025.json)
is a static decimal-helper observation. Without public-path/reachability or execution
evidence, a helper-level concern cannot be presented as an executed public defect.
This reinforces the method boundary without revising that finding.

## Case B: Complementary perspectives

**Question:** What do retained sources establish about exact monetary meaning
and deliberate precision reduction? **Sources:**
[REV-0001 / EVD-0001](../../../experts/research/allFindings.md#rev-0001),
[MAP-0001](../../../experts/research/traceability.json),
[Elaine Richardson, interview 001, question 3](../../../experts/legacy/interviews/001-elaine-richardson.md),
and [LGC-0001](../../../experts/legacy/traceability.json).
The LGC→MAP relationship already exists as `complements`; it was not inferred
solely to fill this demonstration. Source locators, authors/version and original
publication URLs remain in EVD-0001; M03 reused those records without reopening
the paper or validating equations.

| Evidence / direct statement or observation | Interpretation and claim relationship | Independence, limits and review |
| --- | --- | --- |
| REV-0001 retains a paper's application-level common-quantum model. | Supports explicitly agreed precision at a boundary; does not justify a universal currency calculation scale. | `supported_with_limits`, `reviewed`, `evidence_ready`; equations/worked calculations not independently validated. Academic source quality is not certified by these labels. |
| Elaine's approved account reports a numeric-field magnitude incident. | Illustrates damage from losing significant digits, distinct from deliberate rounding. | Publication approved by interviewee 2026-11-12; remembered incident not independently verified. Operational context, not an experimental replication of the paper. |
| MAP-0001 / LGC-0001 compare existing CORE-001.2 and Money rounding obligations. | Current bounded rationale support, `already_addressed` where curated; no universal storage or precision limit inferred. | Existing non-normative comparisons remain pending financial validation. No historical causal claim or new acceptance. |

**Claim assessment:** Supported within the retained interpretive scope that these
sources offer complementary reasons to make precision choices explicit. They do
not independently corroborate one mathematical result, establish industry prevalence
or prove every FinKore rule correct. Separate primary origins do not by themselves
demonstrate analytical independence of the AI-curated comparisons.

**Specialist boundary control:** In the separate
[ER-0001-F07](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f07)
comparison, Vandeir Silva's answer 15 identifies accounts, cost centers, amounts
and descriptions presented for management approval. It supports an identifiable
subject/content. Answer 16 concerns already processed entries; it does not establish
changes between approval and execution or revalidation after changed facts.
Original/displayed-language and editorial-translation limits remain in the report
and curation. This is not a third independent confirmation of the precision claim.

**Outcome:** Educational cross-source explanation, existing links retained, no
new normative effect or specialist sign-off. **Gap:** Numerical validation,
recollections and translation review cannot be supplied by catalog checks.

## Case C: A proposed conflict not supported

**Question:** Does a source's editing convenience imply destructive rewriting
of committed history? **Sources:**
[REV-0011 / EVD-0011](../../../experts/research/allFindings.md#rev-0011), origin
`60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0011` and its retained snapshot;
current mutability/audit requirements linked by that review. Origin kind is
`open_question`; the original possible-conflict interpretation remains in history.

**Observation:** The retained source passage's lifecycle status is unspecified.
**Interpretation under challenge:** “Editing” could mean a legitimate draft edit;
it does not demonstrate destruction of committed history. A terminal state alone
also does not make every field immutable in FinKore.

| Claim / evidence | Relationship and justified assessment | Limits and decision |
| --- | --- | --- |
| Proposed source/Core conflict / EVD-0011 | The retained passage does not substantiate that conflict; REV-0011 records `not_supported` for the proposed conflict, progress `limited`. | Source context/DOI unresolved; not a judgment that the paper itself is false. |
| Core declared mutability and append-only history | Explains why lifecycle status matters; it cannot fill missing source facts. | Existing CORE-002.4 / CORE-003.2 and related requirements unchanged. |
| Positive editorial use as demonstrated conflict | `not_recommended` in the original review. | A methodological lesson could be useful, but requires current source/context and rights review before a new publication. |

**Contradiction class:** Missing lifecycle context and overextended inference.
**Outcome:** Preserve the negative assessment, uncertainty, origin and reason;
withdraw the positive conflict claim from intended use rather than accuse the
study of destroying history. This demonstration does not alter the source record.
**Reopening trigger:** Reliable edition identity and a passage establishing whether
the record was draft, committed or corrected through preserved evolution.

This is a useful rejection of a hypothesis, not a failed research activity. The
later review visibly narrows the original interpretation; M03 does not claim an
external reviewer made that correction.

## Case D: Knowledge and verifiable behavior

**Question:** How is an explicit rounding obligation represented as inspectable
technical expectations? **Nature:** A reconstruction of current traceability,
not proof of the original historical research-to-acceptance chain.

| Layer / exact record | Existing content and relationship | Boundary |
| --- | --- | --- |
| [CoreDoc CORE-001.2](../../coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding) | Exact calculation and explicit rounding foundation. | Foundation metadata/dates untouched. |
| [Money rounding specification](../../../spec/money/rounding.md) | MONEY-ROUNDING-001 requires explicit target scale/mode; -003 defines portable modes; -004 forbids silent currency-scale substitution. | Specification defines the obligation; later research comparisons do not create it. |
| [Manifest](../../../conformance/manifest.json) → [rounding vectors](../../../conformance/money/rounding.json) | `money.round.half-up.tie-positive-001`: 10.005 EUR, scale 2, HALF_UP → 10.01 EUR. `money.round.half-even.tie-even-down-001`: same value/scale, HALF_EVEN → 10.00 EUR. Both preserve the operand and currency. | These vectors directly reference MONEY-ROUNDING-002/-003/-008, not every clause discussed above. Expected observations are published artifacts, not run results. |
| [Agentic operations](../../../agentic/operations.md) | Canonical `finkore.money.round`, aligned with the specification. | Metadata, not an executable server or prescribed consumer API. |
| Later evidence: REV-0001 / MAP-0001, LGC-0001 | Bounded rationale/context for explicit precision and avoiding silent value loss. | No complete dated originating research→governance acceptance record was located. Do not infer causation from these later links. |
| Repository verification | Schema, IDs, traceability, operation consistency and tool checks. | No financial execution; no maintained implementation or runner. |

**Mutation-sensitive design:** The paired
[rounded division vectors](../../../conformance/money/rounded-division.json)
`money.divide.negative-down-001` and `money.divide.negative-floor-001` expect
-0.33 USD and -0.34 USD respectively for -1/3 at scale 2. They distinguish DOWN
from FLOOR on a negative input. Their pairing/guards document a plausible defect
to detect; this milestone performed no mutation campaign or financial run.

**Claim assessment:** Supported as a description of current artifact relationships.
No claim of original research provenance, implementation conformance or universal
financial/legal correctness follows. **Outcome:** A concrete teaching route for
knowledge-to-contract work, plus an explicit historical provenance gap. Consumer
execution feedback could reopen a fixture/specification discrepancy under existing
governance; this milestone changes none of these layers.

## Case E: Valuable non-normative knowledge

**Question:** What knowledge deserves preservation even without a portable rule?
**Source:** [Otilia Borges, interview 002](../../../experts/legacy/interviews/002-otilia-borges.md),
especially questions 4–5; [LGC-0008 / LGC-0010](../../../experts/legacy/traceability.json)
provide existing contextual comparisons. Publication approval was confirmed by the
maintainer on 2026-11-17; do not relabel it as a newly obtained direct participant
sign-off or independent incident verification.

**Reported perspective:** Modernizing financial systems requires preserving
business knowledge beyond translating COBOL into Java; evaluating AI assistance
also requires understanding the system. **Interpretation:** These accounts offer
educational and historical value about knowledge transfer, assumptions and engineering
judgment. They do not prove a particular migration preserved behavior, establish
AI correctness or demand that a new Core requirement be created.

**Assessment profile:** Attributed professional experience; original approved text
locatable; remembered context, selection and verification limits retained; no
representative sampling, new interview or independent corroboration. Privacy
omissions remain omissions. **Outcome:** Preserve archival/educational value with
bounded attribution; no normative destination required. Reopen if the participant
corrects the account or new historical evidence materially changes its meaning.

## Gaps exposed by the demonstrations

The cases expose execution reproducibility limits (A), complementary rather than
independent support and unvalidated calculations (B), missing source context (C),
incomplete historical causal provenance (D), and memory/consent/selection boundaries
(E). These become [improvement proposals](decisions-and-improvements.md#improvement-backlog),
not repairs to original evidence. None is resolved by increasing citation, project,
test or specialist counts.
