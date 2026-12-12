# Current practices and methodological gaps

This assessment records demonstrated practice at the original investigation
baseline, before [consolidated maintainer acceptance](../decision-log.md#consolidated-maintainer-acceptance).
METH-D001–003 are now accepted as methodology 0.1.0, effective 2026-11-25.
Historical mechanism labels below do not claim retrospective compliance; operational
implementation and source validation remain separate from method adoption.

This is a repository assessment at the [baseline](README.md#baseline-and-dependencies),
not an independent audit. **Established** means a mechanism and concrete records
were found; it does not mean every record satisfies an ideal method.
**Partially established** means material coverage or review is incomplete;
**Inconsistently established** means comparable activities use different controls;
**Proposed** means described here for future adoption; **Not supported** means
the claimed practice was not demonstrated; **Pending decision** identifies founder
choices. These labels describe mechanisms, not replacement catalog enums.

## Investigation boundaries

Read the accepted institutional documents, M02's twelve guides and structured
inventory, root instructions, contribution and licensing governance, collection
instructions, schemas, actual findings, local traceability curation, generated
views, maintenance scripts, agent workflows, CoreDoc evidence/context, specification,
manifest-discovered vectors, Agentic metadata, verification and Learn workflows.
M02 supplies the broader source inventory; this assessment samples actual records
to test methodological conclusions, rather than rereading every original source.

The [cases](cases.md) identify each inspected record. The inspected tool paths
below supply mechanisms beyond README descriptions. Repository history confirms
the institutional commits and dated financial baseline; it does not establish
undocumented originating research or human approvals. Historical release records
are context, not current implementation capabilities.

Two public Discussions were retrieved through web cached views on 2026-11-25:
[29](https://github.com/willgittens/FinKore/discussions/29), an exploratory
idempotency/concurrency question with practitioner dialogue, and
[42](https://github.com/willgittens/FinKore/discussions/42), an invitation to preserve
legacy experience. These demonstrate question formation and participation routes,
not accepted guarantees or completed reviews. Cached retrieval is not a complete
live GitHub audit. No new upstream code execution, original-paper validation,
interview, consultation or external contact was performed.

## Collection comparison

| Method step | Code Evidence | Academic Research | Legacy Archive | Expert Reviews |
| --- | --- | --- | --- | --- |
| Origin | Financial question/rule family and repository edition. | Topic discovery and findings needing critical review. | Practitioner knowledge preservation and five-question interview. | Operational problems and numbered specialist answers. |
| Selection | Explicit project catalog; rationale varies by edition. | Discovery manifests/imported catalog; availability biases persist. | Available participants; no representative sampling. | Available specialist's relevant operational experience. |
| Identity | CE repository, edition, full commit, function paths/lines. | Work identifiers, DOI where known, imported snapshots and review versions. | Registered interview, participant, section and approval wording. | ER report, question and comparison anchors, language metadata. |
| Scope | Reading status and per-finding functions; optional dated execution subset. | Metadata/abstract/partial/full/inaccessible reading extent. | Personal account, period/system as stated, omissions preserved. | Subject and explicit rationale comparisons, not whole-contract review. |
| Observations | Function descriptions with evidence IDs. | Source locators/quotes, origin findings, evidence records. | Original approved answers. | Complete displayed answers, separated analysis. |
| Interpretation | Relationship, qualification and compact explanation. | Analyst findings versus reviewer considerations and source statement. | Curated interpretation distinct from speaker's words. | Comparison explains risk/support and unsupported implication. |
| Classification | CE family, evidence and comparison disposition; candidate vs existing Core scope. | Assessment, readiness, progress and version/current flags. | Section role, evidence role and mapped/unmapped comparisons. | Rationale/illustration and explicit target bindings. |
| Limits | Function reachability, reading completeness, language/edition, execution exclusions. | Access, context, equations, venue/version and financial validation limits. | Memory, confidentiality, consent and unverified incidents. | Translation, participant background, missing lifecycle facts. |
| Contradictions | Alternate policies and nonmapped/deferred reasons retained. | Negative assessments and historical versions retained. | Qualifying contextual comparisons; no standard common dispute log. | Limits on what answers establish; no independent dispute board. |
| Review | Analyst/date/fingerprints; not independent specialist validation. | Critical AI-assisted review; pending financial validation remains. | Analyst comparison; participant publication approval distinct. | Analyst mapping and freshness checks; no blanket specialist endorsement. |
| Connections | Explicit Core/spec/vector/operation references when justified. | MAP bindings and related considerations. | LGC bindings and bounded related-research links. | ER bindings to exact Core clauses and numbered answers. |
| Updates | Canonical JSON; builds do not renew reviewed fingerprints. | Catalog consolidation preserves snapshot/version identity; deliberate semantic recheck. | Curation updates; changed text/clauses trigger recheck. | Report/interview/clause fingerprints and answer-set checks. |
| Visibility | Explicit historical Learn selections, not every new comparison. | Local views and selected Learn evidence. | Only explicitly registered approved public interviews. | Reader registration and editorial selection separate from report registration. |
| Normative influence | Candidate comparison, then existing specification-first workflow. | Non-normative proposal; readiness is not acceptance. | Educational preservation can stand alone. | Scoped consultation can inform rationale without accepting requirements. |

## Demonstrated controls and their limits

| State | Mechanism and inspected artifact | What it establishes; remaining limit |
| --- | --- | --- |
| Established | [Code schemas](../../../experts/code-evidence/schemas/rule.schema.json), [validator](../../../experts/code-evidence/tools/evidence.js), CE-FINDING-0001 and CE-COMPARISON-0001. | Schema identity, pinned functions, explicit target references, fingerprints and dated bounded result summary. Static review and later execution are separate; validation does not reproduce the execution. |
| Established | [Research consolidator](../../../experts/research/tools/consolidate_research.py), [catalog schema](../../../experts/research/schemas/catalog.schema.json), [traceability builder](../../../experts/research/tools/build_traceability.py), REV-0001/0011. | Imported source snapshots, current and historical versions, queued new reviews, quote/target/fingerprint checks; review can reject an initial inference. Does not independently verify equations or paper quality. |
| Established | [Legacy builder](../../../experts/legacy/tools/build_legacy_traceability.py), [schema](../../../experts/legacy/schemas/traceability.schema.json), interviews 001/002 and LGC-0001. | Explicit approval wording, attributed public paths, section inventory and speaker-excerpt checks. A maintainer-confirmed publication approval is distinct from direct participant approval and incident verification. |
| Established | [Reviews builder](../../../experts/reviews/tools/build_review_traceability.py), [schema](../../../experts/reviews/schemas/traceability.schema.json), ER-0001-F07. | Unique numbered answers, excerpts found in answers, language consistency and report/interview/clause freshness. Displayed-text matching does not validate translation or professional credentials. |
| Established | [Shared tools](../../../experts/tools/README.md), [common reader](../../../experts/tools/expert_common.py), [profiles](../../../experts/tools/evidence_profiles.py). | Separate curation, freshness, independent validation, publication authorization and editorial eligibility; grouped sources help navigation. Group identity does not establish independence. |
| Partially established | CoreDoc Evidence/Context and collection-to-clause bindings. | Bounded rationale support is inspectable; many mappings are later comparisons, not dated causal provenance of original rule acceptance. |
| Established | [Contribution workflow](../../../CONTRIBUTING.md), [compatibility](../../../spec/conventions.md#compatibility-policy), [tools guidance](../../tools/README.md). | Maintainer acceptance and coordinated financial artifacts; ongoing consultation is not a blanket prerequisite. No new methodological acceptance board is needed. |
| Established | [Verification workflow](../../../.github/workflows/verify.yml), [Learn deployment](../../../.github/workflows/deploy-learn.yml), root npm scripts and tool tests. | Local/CI artifact verification with the same command; separate authorized Learn deployment. No current financial execution or maintained adapter API. |
| Partially established | [Analyst](../../../.agents/skills/research-analyst/SKILL.md) and [reviewer](../../../.agents/skills/research-reviewer/SKILL.md) instructions. | Source reopening, bounded extraction, negative assessment and pending validation. Some entry wording assumes staging manifests while collection instructions now accept imported catalog/snapshots. No universal model/run disclosure or independent human review record was found. |
| Inconsistently established | Code dispositions, research readiness, Legacy pending validation, Reviews publication metadata. | Rich local semantics exist; “reviewed”, “ready” and “published” cannot safely be flattened into one maturity level. |
| Not supported | Representative industry sampling, scientific endorsement, independent full-Core financial validation, regulatory certification. | No basis for institutional claims of these capabilities. Absence of documentation is not proof nobody informally reviewed a topic. |
| Proposed / Pending decision | Common question/claim worksheets, risk-proportionate review, correction and method version protocol. | Useful common layer, subject to METH-D001–003; no catalog migration or automated enforcement in this milestone. |

The inherited optional shared Experts check is stale for Research/Legacy generated
contract-revision metadata; [M02 validation](https://github.com/willgittens/FinKore/blob/775f9e027ddc53ae9a6ad82602418e75351c9dc6/docs/institutional/knowledge-inventory/milestone-02-report.md)
records the narrow diagnosis. Stored revision `55dd866ff52bae25f126fd08ad83e197803e6fe0`
differs from computed `b36794da5893e4170186adc416003e104f684170` in
`resolved.contract.repository_revision`. This is not evidence that the financial
clauses or curator fingerprints were newly reviewed. M03's read-only previews
reconfirmed this sole JSON difference in each collection, with curation and binding
content unchanged. M03 preserves the outputs and records a separate maintenance
proposal. Normal verification is independent.

## What to preserve and improve

Preserve canonical IDs, exact source pins, original dates, independent status
axes, negative records, compact code observations, immutable research snapshots,
participant voice, curated rather than lexical bindings, and optional evidence
maintenance outside normative verification. Do not create a second source catalog.

Improve selection rationales and dependence disclosure, human accountability for
consequential claims, translation/permission visibility, common question closure
and reopening, historical provenance honesty, and public explanation of execution
limits. The complete [gap register](decisions-and-improvements.md#improvement-backlog)
distinguishes clarification, proposal, future implementation and optional migration.
