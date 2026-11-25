# Governance, verification and review

## Normative relevance and existing authority

Research can explain a risk, challenge an assumption, identify a specification
gap, suggest a domain-specific policy, or preserve valuable knowledge without
changing the Core. First ask: is the proposed behavior financially meaningful,
portable, deterministic, sufficiently defined and within current scope? Does it
align with CoreDoc, already exist, conflict with a requirement, or depend on a
deferred topic? State affected actors, observable outcomes, failure effects,
assumptions and contexts in which it should not apply.

Possible outcomes are no normative relevance, existing requirement explained,
educational guidance, further research, deferred proposal, rejected proposal,
clarification candidate or behavioral change candidate. Research readiness or
specialist support alone accepts none of these as a financial requirement.

The following gates are **established** in [CONTRIBUTING](../../../CONTRIBUTING.md),
[root instructions](../../../AGENTS.md) and
[specification conventions](../../../spec/conventions.md). This package proposes
no competing approval process:

| Existing gate | Required relationship to research; limitation |
| --- | --- |
| Domain problem and CoreDoc alignment | Explain the financial/control problem and foundation obligation. Later evidence mapping is not proof of the original requirement's historical origin. |
| Precise specification with stable IDs | Define observable semantics, assumptions, scope, invariants, portable errors and compatibility. An undefined behavior is a gap, not permission to infer from a fixture. |
| Derived conformance and traceability | Add appropriate positive, negative, boundary, invariant and defect-sensitive cases; keep manifest discovery and exact portable data. Cases cannot become a second specification. |
| Agentic consistency where applicable | Update canonical operation semantics/effects/errors without inventing servers, transports or aliases. |
| Coordinated review and local verification | Update affected guidance/tools; verify artifacts and examine financial objections. Pending specialist consultation is recorded honestly, not a blanket development/publication prerequisite. |
| Maintainer acceptance and compatibility | `@willgittens` retains final integration authority. Real demonstrated blocking defects require repair or explicit exclusion; bounded maintainer acceptance does not imply specialist sign-off. |
| Stable publication | Separate release gate on disposable proposed-release tree and actual final tree, as documented in tools guidance. Not applicable to this documentation milestone. |

For a candidate, link original question → source observations → bounded finding
and counterevidence → review → attributable acceptance/rejection/defer decision →
CoreDoc/spec IDs → manifest vectors/traceability → Agentic operation as applicable.
Use existing collection curation and ordinary contributor artifacts. Do not create
retrospective originating approvals, backdate a review or require migration of
every accepted requirement. Where the historical chain is missing, label current
rationale support and the provenance gap, as in [Case D](cases.md#case-d-knowledge-and-verifiable-behavior).

## Verification boundaries

| Activity | What it can show | What it cannot show |
| --- | --- | --- |
| Schema/link/traceability checks | Published shapes, references, discovery and consistency satisfy checked rules. | Financial outcomes are correct or an implementation conforms. |
| Static source investigation | Inspected code defines a bounded mechanism at a pinned edition. | The public operation executes that path for all inputs/configurations. |
| Consumer-owned conformance execution | Specified cases produce matching normalized observations in that environment. | Exhaustive correctness, every MUST/SHOULD, legal sufficiency or universal applicability. |
| Defect-sensitive vector design | Inputs/observations distinguish plausible wrong operators, modes, guards, state effects or IDs. | That an actual mutation campaign was executed or a mutation score obtained. |
| Consumer mutation testing/equivalent | Recorded injected defects were detected within stated scope and exclusions. | Financial truth of expectations, absence of all defects or comparable cross-profile scores. |
| Specialist consultation | A person reviewed a stated subject using relevant expertise. | A whole-project audit, certification or institutional endorsement. |

The current repository maintains artifacts and neutral tooling, not a financial
implementation, runner or adapter API. Consumers own dispatch, execution,
normalization, comparison and reporting. Preserve original report dates and
environments for retained execution summaries; a current docs check does not
refresh them. Where a requirement is SHOULD, record applicability and justified
exceptions according to the conventions; do not silently advertise every SHOULD
as an unconditional MUST. State tested obligations and omitted requirements.

When feedback reveals a mismatch, distinguish implementation defect, incompatible
profile, invalid observation, fixture error, ambiguous specification and wrong
financial premise. Check sources in order, retain unchanged-state observations
for non-mutating failures, and reopen the right layer. Never alter expected data
simply to improve a pass count. Money comparisons use exact decimal semantics;
neither approximate float tolerances nor host defaults resolve uncertainty.

## Review levels

The following proportionate review recommendations are **proposed** under
METH-D002, not an assertion of available staffing or a new universal expert gate.

| Intended use | Minimum record/review | Decision and handling of missing review |
| --- | --- | --- |
| Routine investigation | Question/scope, locatable source, access extent, observation/inference and limits; investigator self-check. | Retain in the existing record with true local status; unresolved work is useful. |
| Public finding | Above plus claim, contrary evidence, attribution/rights, translation extent, reviewer identity/date/scope and accountable human editorial review. | Maintainer decides that bounded publication; hold unsupported wording or restricted material. |
| Consequential financial claim | Above plus financial/control impact, applicability, dependence, material alternatives and appropriate competent human review. | If needed expertise is unavailable, qualify or hold that claim; do not imply independent validation. |
| Normative candidate | Existing specification-first gates, explicit semantics, compatibility, coordinated artifacts and maintainer decision; document specialist consultation and objections as applicable. | Real blocking defect resolved or excluded; ongoing consultation alone is not a global veto. |

Review categories are source identity/quotation, translation, technical/static,
execution/reproducibility, financial-domain, methodological, editorial/rights,
normative governance, and adversarial challenge. Name the scope actually done.
A participant approving an interview is not reviewing the financial contract.
An analyst's recheck, another AI agent or another model can help detect errors but
does not constitute independent human validation. External review needs an actual
reviewer and attributable bounded record; do not invent it to complete a worksheet.

## Roles and responsibility

Roles are functions, not staffed departments. One person may hold several roles;
disclose overlaps and conflicts instead of implying separation of duties.

| Activity | Investigator / analyst | Source contributor / specialist | Reviewer | Maintainer / founder | AI assistant |
| --- | --- | --- | --- | --- | --- |
| Scope and selection | Proposes question, exclusions and source plan. | Offers relevant context voluntarily. | Challenges bias and applicability. | Owns priority and consequential scope decisions. | Suggests queries and alternatives. |
| Observation and extraction | Records exact source, scope and interpretation. | Owns original statements; confirms only within agreed scope. | Checks identity, wording and limits. | Assigns accountable handling. | Navigates, extracts and drafts with traceable references. |
| Assessment and contradiction | Compares support/opposition and unknowns. | Clarifies expertise/context; disagreement retained. | Tests alternatives and review needs. | Decides intended institutional use, not source truth by decree. | Provides labeled counteranalysis. |
| Publication and rights | Supplies references and permission uncertainty. | Grants/withholds applicable permission, not presumed. | Checks attribution, translation and claims. | Owns publication authorization/editorial selection. | Prepares copy; cannot authorize release/contact. |
| Normative acceptance | Prepares bounded proposal and traceability. | Provides scoped input, not automatic endorsement. | Reviews affected financial/technical scope. | Retains existing final integration authority. | Assists coordinated artifacts without accepting requirements. |
| Correction and method change | Records trigger, impact and proposed remedy. | Can challenge representation. | Rechecks corrected scope. | Owns correction decision; founder accepts consequential method changes. | Locates dependents; cannot refresh approvals automatically. |

The founder's demonstrated responsibilities include initiating/publishing questions,
curating institutional direction and maintaining integration, evidenced by
[M01 attribution](../founder-positioning.md) and
[M02 portfolio](../knowledge-inventory/founder-contributions.md). Do not attribute
specialist conclusions, independent review or every AI-drafted analysis personally
to the founder. No independent methods committee or funded review team is demonstrated.

## Criticism and correction

Existing GitHub Discussions and the contributor workflow accept questions and
proposals; findings can be challenged with a source/claim ID, exact objection,
context and counterevidence. Use [SECURITY](../../../SECURITY.md) for private security
reports and keep confidential participant information out of public threads.
Do not promise response times or contact external people without authorization.

The common correction protocol is **proposed** under METH-D003: acknowledge the
specific claim challenged; preserve the original and evidence; classify factual,
interpretive, attribution, translation, rights, normative or presentation issue;
assess impact and suspend only materially unsupported use; assign a reviewer;
record the dated resolution, rationale, remaining uncertainty and successor;
update dependent publication through its actual authorization path. Escalate
financial behavior changes through the existing compatibility process. A typo
needs a routine edit, not an institutional incident procedure. Serious rights or
privacy issues may require restricting access while preserving lawful history.

The [review checklist](templates.md#research-review) and
[correction worksheet](templates.md#research-correction) support this protocol.
No automatic takedown, notification system, external message or historical
migration is implemented here. Transparency improves inspectability; it does not
alone establish correctness or independent assurance.
