# Collection index and content findings

## Canonical record routes

| Collection | Record-level discovery and exact selection | What its content adds |
| --- | --- | --- |
| Code Evidence | [Library catalog](../../../experts/code-evidence/repositories.json): `libraries[*].editions[*]`; [family files](../../../experts/code-evidence/rules/): `evidence[*].id`; [local comparison curation](../../../experts/code-evidence/traceability.json): `records[*].id`; [navigation](../../../experts/code-evidence/traceability.md). | Policy differences, path applicability, exactness boundaries, scoped results and unresolved candidates. |
| Research | [Publication identities](../../../experts/research/allPublications.json), [reading history](../../../experts/research/allSeen.json), [findings](../../../experts/research/allFindings.json), [critical notebook](../../../experts/research/allFindings.md), [curation](../../../experts/research/traceability.json). Select `is_current` review/evidence records; retain older versions. | A distinction between source text, reviewer interpretation, negative findings and financial applicability. |
| Legacy | [Interview index](../../../experts/legacy/README.md#interviews), [curation](../../../experts/legacy/traceability.json), generated [mapping view](../../../experts/legacy/traceability.md). | Operational memory, confidentiality practice and modernization lessons, including historical value independent of the Core. |
| Reviews | [Report index](../../../experts/reviews/README.md), [ER-0001](../../../experts/reviews/reports/001-vandeir-silva.md), [local curation](../../../experts/reviews/traceability.json). | A banking-operations perspective, 22 answer locations, nine comparisons and ten bindings to nine CoreDoc rules. |
| CoreDoc | [Five principles and 19 rules](../../coreDoc/core-doc.md), with rationale, interpretation, boundaries and specification links. | Financial meaning understandable before implementation detail: money, controlled state, history, approvals and identity/context. |
| Specification | [Domain index](../../../spec/README.md), [conventions](../../../spec/conventions.md), [glossary](../../../spec/glossary.md) and domain documents. | 447 requirement IDs, exact semantics and 32 cataloged portable error codes; no application architecture mandated. |
| Conformance | [Manifest](../../../conformance/manifest.json), [traceability](../../../conformance/traceability.md), [consumer guide](../../../conformance/consumer-guide.md). Discovery only through `suites[*].vectorFiles`, then `vectors[*].id`. | Portable inputs, expected values/errors and required post-state; applicability, paired controls and metadata cannot establish execution. |
| Agentic | [Registry](../../../agentic/operations.md), [effects](../../../agentic/effects.md), [safety](../../../agentic/safety.md), examples/discovery documentation. | 20 canonical operations; descriptors explain inputs, failures, effects and preconditions independently of transport. |
| Cross-collection navigation | [Experts index](../../../experts/traceability.md), [JSON](../../../experts/traceability.json): record keys preserve local collection identities. | 431 navigation comparisons and 278 bindings, including limited/pending material. Not a new evidence authority. |
| Institutional / engineering | [Accepted identity](../README.md), [contribution workflow](../../../CONTRIBUTING.md), [maintenance tools](../../tools/README.md), [release history](../../releases/README.md). | Scope decisions, compatibility discipline, artifact checks and attribution that explain how the knowledge is maintained. |
| Network | [Existing page source](../../../learn/network.html), participation routes and [qualified remote coverage](baseline-and-coverage.md#remote-github-coverage). | Invitations, an actual scoped public dialogue and planned-program boundaries; not membership, adoption or funding metrics. |

## Implementation knowledge

The code library contains 115 distinct repository entries and 115 pinned edition
entries at this baseline. Reading states are 38 complete, 17 partial and 60
not_started. A complete **scoped reading** is not complete independent financial
validation of an entire project. The 403 observations occupy 43 rule families:
nine concern existing Core subjects, while 34 are candidate families, including
topics outside current Core scope.

The findings are deliberately heterogeneous: alternative policy, suspected
defect, potential conflict, partial support, open question and unreviewed
candidate are different qualifications. Local curation holds 356 comparison
records, including 253 not_mapped dispositions. Shared navigation exports 374
Code Evidence records under its own compatibility/selection model. These are
not alternative counts of independently validated findings.

The saved shared index reports `current`, but optional read-only synchronization
finds inherited Research/Legacy contract-revision metadata staleness. The
[coverage note](baseline-and-coverage.md#coverage-vocabulary-and-method) identifies
the sole local JSON field difference. Counts remain explicitly scoped persisted
metadata; no fresh passing global-index check or renewed validation is claimed.

Significant examples include allocation residual ownership, intermediate scale
versus integer-minor rounding, native JSON shape versus decimal precision, and
the limit of inferring public behavior from a helper branch. CE-FINDING-0402
adds an important control: outbox payload transport is not a complete Audit
implementation. The 117 stored conformance-summary objects are bounded source
records, not 117 independent studies, guaranteed executions or certified libraries.
Their denominators include their stated unsupported/conditional limits. Do not
sum finding ratios or infer executable dispatch from a family title.

## Research knowledge

The 876 bibliographic identities are discovery/catalog units, not independent
studies. Recorded best reading extent is 462 abstract_only, 126 partial_text,
one full_text_reviewed, 168 metadata_only and 119 inaccessible. Those extents
are preserved notebook reports; this milestone did not independently repeat
source access. The original 39 current findings lead to 38 current critical
considerations and 38 current evidence records. There are 114 stored review
versions; counting all of them as current findings would triple the unit.

Useful themes include explicit scale, evidence versus control, local versus
global guarantees, response versus financial effect, snapshot freshness and
what a proof or finite case set actually establishes. REV-0011 is valuable
because it records a proposed conflict the source did not support. The
readiness distribution (23 evidence_ready, 14 needs_more_evidence, one
not_recommended) is editorial metadata, never scientific approval of FinKore.
All source findings retain their existing pending-validation limitations.

The consolidated text mentions the older 1,823-vector baseline in REV-0025.
That is contextual historical research material, not a reason to alter it or a
current manifest count. Any new explanation should use the inventory baseline
and retain the notebook's dated limits.

## Professional and specialist knowledge

Elaine Richardson's published interview covers COBOL/mainframe support,
overflow, meaningful diagnostics, rollback and batch dependencies. These are
first-person accounts and professional opinions, including a generalization
about real-time processing that must remain qualified. A supplementary account
was withheld; nothing in this inventory reconstructs it.

Otilia Borges's interview covers mainframe/COBOL work, a reported 1990 policy
change, a reporting incident, modernization and AI-assisted development. The
historical events and personal credentials remain her statements, not new
independent historical or professional verification. Questions 4–5 have value
for readers interested in preserving business knowledge without adopting Core.

Vandeir Silva's report provides a banking-operations/reconciliation/adjustment
perspective. Analyst comparisons connect completion, validation, identity,
approval, attribution and external facts to CoreDoc. Answers and comparison
text are distinct; the profile was supplied by the maintainer and the displayed
interview is an editorial translation. No formal audit, regulatory assessment,
institutional endorsement or complete independent validation is established.
Existing Learn presentation does not silently settle `publication_status:
not_recorded` in comparison records for new reuse.

## Technical formalization and verification knowledge

Current financial domains are Money, Workflow, Audit, Approvals and Financial
Entities. The CoreDoc's principles make those obligations meaningful before
readers meet schemas or vector formats. Exact monetary values, explicit
rounding, rejection with unchanged state, context-bound approval, preserved
history and stable identity provide concrete entry points.

The six conformance suites cover shared portable timestamps plus the five
domains. Their 47 files contain 1,874 vectors with 35 operation labels: 20
canonical Agentic operations and 15 conformance-local labels. The traceability
inventory has 363 COVERED, five PARTIAL and 79 NOT DIRECTLY TESTABLE requirements.
Coverage is case existence, not observed PASS. Money exactness uses no epsilon;
paired negative DOWN/FLOOR cases can distinguish a plausible mode substitution.
Failure-observation knowledge concerns complete requested post-state, not just
an error label.

Explicit guard dependencies, native ownership and diagnostics expose boundaries
that isolated portable JSON cannot fully verify. No general idempotency,
distributed concurrency, accounting finality, FX sourcing, Tax or ledger-posting
contract is inferred from nearby examples or evidence candidates.

Agentic documentation provides discoverable, understandable and governable
semantics with canonical IDs. Example descriptors are not demonstrated running
agent workflows; consumer transports, authorization and actual evaluation remain
external. The inventory contains no evidence that AI-generated financial code
is generally correct or that agents receive special permission.

## Historical implementations and current participation

Git history and pre-transition release entries preserve TypeScript, Python and
Java implementation work and its historical verification claims. Those trees
are outside current maintenance scope and were not reconstructed for this
inventory. There are zero current repository-maintained financial implementations
or runners. An externally owned implementation referenced in a public discussion
is a discussion reference, not a FinKore-maintained reference implementation.

Network offers current contribution and interest routes. The Legacy interviews
and specialist account demonstrate scoped contributions; the accessible public
dialogue demonstrates participation by its attributed speakers. Club organized
activities are being shaped, Contests has no open event, and Angel has no funding
or applications. Source invitations about accounting/legal/audit topics do not
establish that specialists in all those categories have completed reviews.
