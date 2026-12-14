# FinKore research review — consolidated considerations

These considerations describe what a source can support about a financial engineering decision. Each record links to the passage and original research notebook, including the edition, reported reading extent and limitations. Original findings remain `pending_validation`. The [FinKore specification](../../spec/README.md) defines the contract.

## Reviewed considerations

Start with the observation that changes the design or the test.

- **Amounts and obligations.** [Calculation scale](#rev-0001), [currency identity in mapped invoices](#rev-0082),
  [remittance references per invoice](#rev-0121) and [reporting that posts pending entries](#rev-0161).
- **Failure and retries.** [Request identity and content](#rev-0002), [what a local outbox commits](#rev-0154),
  [where a checkpoint advances](#rev-0189), and [how a recovered copy becomes available](#rev-0090).
- **Decision facts and authorization.** [Signatures by credit scope](#rev-0044),
  [a changed fact after approval](#rev-0265), and [document matching before release](#rev-0299).
- **Financial history, authority and timing.** [Editing before or after commitment](#rev-0011),
  [the boundary of an integrity proof](#rev-0225), [parallel records and asset movement](#rev-0051),
  and [availability to the recipient versus inter-provider settlement](#rev-0307).
- **Scope of verification.** [Which actor outcomes the formula tests](#rev-0070),
  [a possible versus universal deadline](#rev-0281), [who produced the labels](#rev-0217),
  and [which comparison a reported percentage supports](#rev-0306).

<a id="rev-0280"></a>

### How far do delivery guarantees and reported benchmarks extend?

Read [REV-0031 on producer idempotence and application effects](#rev-0031) with
[the later benchmark attribution check](#evd-0283). Both readings concern the
same Gurramula paper. Its qualitative boundary remains useful. The reviewed
citation chain and passages leave the reported latency and duplicate-payment
figures unsupported as joint measurements of all four patterns. Test the claimed
effect and identify the deployment and observation window for each metric.

<a id="rev-0075"></a>

[The verified safety repair is supporting evidence for the scope of a proof](#rev-0070).

<a id="rev-0282"></a>
<a id="rev-0294"></a>
<a id="rev-0315"></a>

[Compare reported rates, measured outcomes and baselines together](#rev-0306).

## Open research questions

The December 13 campaign is complete. These sources have a specific reason to
remain available for a future investigation. Their recorded reading limits still apply.

- **Missing approval facts and mandatory stages.** Does *Modeling and Checking
  Business Process Compliance Rules in the Financial Sector* show an observable
  outcome when a required fact or stage is missing? The abstract-only record
  (`work:6c3ad5a8-2279-535e-b99d-358a7e93b33e`) provides a lead for
  `CORE-004.2` and `CORE-004.4`.
- **Migration replay and reconciliation.** Does *Enterprise-Scale Data
  Architecture for Global Migrations* distinguish an external financial effect
  from local recognition, replay and a checkpoint? The abstract-only record
  (`work:5fb47bd1-780c-5aeb-92da-532a6fc1cdea`) can guide a targeted check.
- **Source version and modernization claims.** Would the journal and Zenodo
  versions of *An Architectural and Strategic Analysis of Enterprise-Scale
  Re-Engineering Approaches* support the same claims about financial behavior
  preserved during migration? The journal abstract
  (`work:7d3bddd5-ec7a-5e2b-8e4a-4cefa8966363`) and deposit metadata
  (`work:5e840e34-8ab4-5986-907a-77ab57643ab7`) leave version equivalence unresolved.

## Scope and coverage

The campaign closed after 504 of 876 registered publication identities were
reassessed. These are historical totals. The retained considerations below
include distinct mechanisms, alternative policies, material counterexamples and
unresolved questions. The original report and retired records are recoverable
from commit `69e0644f8c3cf6d690463ee96912c251cfcee058`.

Reading extents describe recorded access to a specified edition. A scoped reading
or a checked quotation has its own limits. Further review, financial acceptance
and permission to reuse a source each depend on their respective records. See
[withdrawn source authority](#rev-0029) and the [research guide](README.md).

## Earlier considerations cited by Learn

<a id="rev-0001"></a>
### REV-0001 — Exact monetary meaning does not require a universal currency-wide calculation scale

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0001`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `candidate_rule`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0001](#evd-0001). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [CORE-001.2](../../docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding), [MONEY-REPRESENTATION-002/006](../../spec/money/representation.md), [MONEY-ROUNDING-001/004/005/007](../../spec/money/rounding.md) and [MONEY-ARITHMETIC-007/008](../../spec/money/arithmetic.md) preserve exact values and explicit policy without selecting one storage or calculation scale. Manifest-listed `money.divide.rounded-third-half-up-001` in [rounded division](../../conformance/money/rounded-division.json) tests an explicit scale; [Agentic operations](../../agentic/operations.md) exposes `finkore.money.round` and `finkore.money.divide` with those semantics.

**Brief benefit to FinKore.** Explain why a currency’s usual display precision is not an implicit rounding instruction.

**Conditions, risk and counterpoints.** The paper’s common quantum is an application architecture. Applying it everywhere could reduce exact intermediate values prematurely. The reviewer did not validate its equations or worked financial calculations.

**Final reviewer consideration.** Retain the finding only as support for explicitly agreed precision at an operation boundary. It does not justify a new global currency scale, mandatory decimal storage format, or silently rounded exact arithmetic.

**Learn reuse:** `evidence_ready`. Suggested angle: “Choose and identify rounding policy where precision is deliberately reduced.” Separate the author’s proposed architecture from current Core obligations.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0002"></a>
### REV-0002 — Idempotent request identity includes content and an explicitly bounded effect

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0002`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `candidate_rule`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0002](#evd-0002). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `application_policy` and `deferred_scope`: [CORE-002.3](../../docs/coreDoc/core-doc.md#core-0023-rejected-actions-have-no-partial-financial-effect) addresses rejected domain actions, while [AUDIT-APPEND-003](../../spec/audit/append-only.md) rejects a previously committed event ID. `audit.actor.precedence-relationship-001` in [Audit vectors](../../conformance/audit/history.json) checks duplicate rejection and unchanged history. [Agentic registry scope](../../agentic/operations.md) expressly excludes generic idempotency metadata and transport retries. **This behavior is not currently defined by FinKore Core.** This refers to a general distributed retry/key contract.

**Brief benefit to FinKore.** Prevent readers from treating duplicate-event rejection as a promise to replay an earlier command result.

**Conditions, risk and counterpoints.** Reviewer scenario: a lost response leads to retrying with the same key but a changed amount. Treating this as the same financial instruction can suppress a legitimate change or misidentify the result. Atomic key storage is the paper’s design; a key alone does not coordinate every external effect.

**Final reviewer consideration.** The source supports a conditional application design principle, not a universal Core rule or new portable error. At-most-once effect and eventual processing remain separate obligations.

**Learn reuse:** `evidence_ready`. Suggested angle: “Define what makes a retry the same instruction.” Name the application’s effect boundary and avoid claiming exactly-once end-to-end execution.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0003"></a>
### REV-0003 — Declared Audit ordering is different from an infrastructure-wide causal or total order

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0003`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0004](#evd-0004). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `deferred_scope` for coordination; `already_addressed` for preserved recorded relationships under [CORE-003.2](../../docs/coreDoc/core-doc.md#core-0032-committed-history-is-not-destructively-rewritten) and [AUDIT-APPEND-002/006](../../spec/audit/append-only.md). The latter expressly excludes vector clocks and distributed consensus. Traceability classifies the arbitrary-order obligation separately from directly executable cases; no vector was found that proves distributed temporal consistency. [Agentic operations](../../agentic/operations.md) does not advertise a global ordering operation. **This behavior is not currently defined by FinKore Core.** This refers to a universal distributed ordering protocol.

**Brief benefit to FinKore.** Keep future Learn discussions precise about recorded precedence versus delivery and storage order.

**Conditions, risk and counterpoints.** The inspected abstract announces a Temporal Sequence Barrier with vector clocks and selective replication, but does not expose enough protocol assumptions to verify linearizability/availability claims. The distinction is a contract reading, not a demonstrated theorem of this study.

**Final reviewer consideration.** The notebook’s question is useful; the study cannot yet be used to recommend its algorithm or prove that FinKore needs it. Source publication date and full protocol remain unverified.

**Learn reuse:** `needs_more_evidence`. Use the current specification to explain the boundary; obtain the complete paper before using its technical claims as evidence.

**Next action.** Retrieve primary full text and a bounded exact supporting passage; check failure model and whether ordering is per related entity or global.

<a id="rev-0004"></a>
### REV-0004 — Monitoring evidence is not an eligible business approval

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0004`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0005](#evd-0005). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [CORE-004.1](../../docs/coreDoc/core-doc.md#core-0041-approval-requirements-state-subject-eligibility-and-outcome) and [APPROVAL-REQUIREMENT-005/006](../../spec/approvals/requirements.md) distinguish pending approval and eligible decision-makers from technical access. `approval.decision.ineligible-actor-001` in [Decision vectors](../../conformance/approvals/decisions.json) rejects ineligible actors without appending history. [Agentic safety](../../agentic/safety.md) grants agents no bypass; Approval labels remain conformance-local in the registry. Segregation-of-duties and monitoring programs are `application_policy`.

**Brief benefit to FinKore.** Explain why an alert dashboard, access role or quiet monitoring system does not satisfy an applicable approval requirement.

**Conditions, risk and counterpoints.** A product can combine these controls in one interface, but their evidentiary questions differ. The review is a synthesis, not a causal test of any particular approval implementation.

**Final reviewer consideration.** The distinction is defensible as a bounded explanatory comparison with the contract. Do not claim the paper defines FinKore approval semantics or mandates a universal human approval workflow.

**Learn reuse:** `evidence_ready`. Suggested angle: “Permission, approval and detection answer different control questions.” Preserve organizational and jurisdictional limits.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0005"></a>
### REV-0005 — Organizational audit-trail associations cannot establish portable conformance

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0005`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0006](#evd-0006). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `application_policy` for public disclosure; `already_addressed` for minimum event evidence in [CORE-003.1](../../docs/coreDoc/core-doc.md#core-0031-a-committed-event-preserves-essential-evidence) and [AUDIT-EVENT-001](../../spec/audit/events.md). [SPEC-CONFORMANCE-001/002](../../spec/conventions.md) and the [conformance claim model](../../conformance/README.md#claim-model) require applicable behavior, not favorable questionnaire scores. [Agentic operations](../../agentic/operations.md) says registry inclusion does not establish conformance.

**Brief benefit to FinKore.** Help Learn distinguish motivations for controls from evidence that an implementation preserves specified financial behavior.

**Conditions, risk and counterpoints.** No study replication was performed. Purposive choices and self-reported constructs limit generalization; different studies/populations are not direct replications. Publication issue metadata is inconsistent.

**Final reviewer consideration.** Retain the methodological caution and the reported study design. Do not use the correlation as causal proof of a technology, a universal disclosure deadline, or FinKore compliance.

**Learn reuse:** `needs_more_evidence`. Suggested angle: “A useful control study is not a conformance test.” Reconcile issue metadata before a formal bibliography.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0006"></a>
### REV-0006 — Balanced totals do not establish the validity of an economic event

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0006`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0003](#evd-0003). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `deferred_scope` for ledger posting: [CoreDoc scope](../../docs/coreDoc/core-doc.md#scope) and [specification scope](../../spec/README.md#scope-discipline-non-normative) define no ledger. [ENTITY-IDENTITY-001/002](../../spec/entities/identity.md) concerns stable subjects, not double-entry validity. No published posting vector or Agentic posting operation is established by the manifest/registry. **This behavior is not currently defined by FinKore Core.** This refers to concrete accounting/posting validity.

**Brief benefit to FinKore.** Provide a careful discussion of why a single conservation test cannot establish correct identity, authorization and economic meaning.

**Conditions, risk and counterpoints.** The paper explicitly notes balanced errors but cites Ellerman; the original cited account has not been checked. A reviewer-created duplicate posting can preserve totals, but is not a Core operation or a financial test executed here.

**Final reviewer consideration.** Use as a bounded warning about sufficiency, with ledger scope explicitly deferred. Do not import the paper’s full ledger model or claim that current Entity validators implement accounting recognition.

**Learn reuse:** `evidence_ready`. Suggested angle: “Necessary invariants can still be insufficient.” The quotation supports the caution; accounting-domain examples need specialist review.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0007"></a>
### REV-0007 — Self-reported cybersecurity compliance is not evidence of a particular approval

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0007`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0007](#evd-0007). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `application_policy` for training and organizational metrics; `already_addressed` for eligible effective approval under [CORE-004.1](../../docs/coreDoc/core-doc.md#core-0041-approval-requirements-state-subject-eligibility-and-outcome) and [APPROVAL-REQUIREMENT-005/006](../../spec/approvals/requirements.md). The ineligible-actor vector and Agentic safety boundary cited in REV-0004 apply; neither uses an awareness score as approval evidence.

**Brief benefit to FinKore.** Keep population-level evidence separate from the facts required to evaluate one financial decision.

**Conditions, risk and counterpoints.** A self-report scale can inform training policy while failing to establish who approved a specific subject. The source explicitly acknowledges measurement and causal limits; coauthor/version discrepancies are unresolved.

**Final reviewer consideration.** The original caution is warranted, but this preprint is not yet a publication-ready positive justification. Do not use its correlations to infer effective authorization or approval.

**Learn reuse:** `needs_more_evidence`. Possible angle: “Good awareness metrics do not answer who approved this operation.” Reconcile the primary preprint and authors before reuse.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0008"></a>
### REV-0008 — Protected content and preserved event evidence are compatible goals

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0008`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0008](#evd-0008). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [CORE-003.4](../../docs/coreDoc/core-doc.md#core-0034-redaction-preserves-evidence-of-history) and [AUDIT-REDACTION-001/002/003/006/007](../../spec/audit/redaction.md) preserve identity, distinguish redaction from original absence, and require evidence of the redaction. `audit.redaction.preserve-evidence-001` in [Audit history](../../conformance/audit/history.json) preserves the source and appends evidence. [Agentic registry scope](../../agentic/operations.md) keeps `audit.redact` conformance-local.

**Brief benefit to FinKore.** Explain why confidentiality need not mean pretending an event never existed.

**Conditions, risk and counterpoints.** The study’s organizational constructs do not prove this technical redaction design. Its panel identification and publication dates need reconciliation. Redaction policy also does not authenticate authority or establish privacy-law compliance.

**Final reviewer consideration.** The contract supports the technical distinction directly. The study supplies only a broad contextual claim, not an empirical validation of FinKore redaction; downgrade its role accordingly.

**Learn reuse:** `needs_more_evidence`. Use the specification for the mechanism. Do not use this article’s reported effect as proof of redaction effectiveness until its empirical basis is checked.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0009"></a>
### REV-0009 — Non-significance is not permission to remove a mandatory control

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0009`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0009](#evd-0009), [EVD-0006](#evd-0006). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [SPEC-CONFORMANCE-001/002](../../spec/conventions.md) defines applicable mandatory and recommended obligations; [CoreDoc control principles](../../docs/coreDoc/core-doc.md#controlled-financial-state) do not depend on questionnaire significance. [Conformance claim guidance](../../conformance/README.md#claim-model) requires implementation-specific evidence. No Agentic rule waives controls on this basis.

**Brief benefit to FinKore.** Help Learn explain why organizational studies cannot waive a deterministic financial contract.

**Conditions, risk and counterpoints.** The source’s literal “does not affect” wording is stronger than its observational evidence warrants. Failure to cross a significance threshold is not an equivalence test. Positive results in EVD-0006 concern different settings and do not directly refute this study.

**Final reviewer consideration.** Keep the reviewer’s inferential caution; do not repeat the causal-sounding quotation as an accepted scientific conclusion. The paper is usable as a clearly criticized example of overinterpretation.

**Learn reuse:** `evidence_ready`. Suggested angle: “Not statistically detected is different from proved unnecessary.” Any formal statistical teaching example should receive methodological review.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0010"></a>
### REV-0010 — Fast responses do not establish that the relevant facts are current

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0010`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `failure_scenario`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0010](#evd-0010). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `application_policy` for integration freshness; [CORE-005.3](../../docs/coreDoc/core-doc.md#core-0053-evaluation-follows-declared-facts-and-context) and [WORKFLOW-GUARD-001/004](../../spec/workflow/guards.md) concern supplied facts and declared dependencies. [ENTITY-IMPORT-007](../../spec/entities/import.md) compares supplied observations, not a live remote source. `entity.import.expected-state-conflict-001` in [import vectors](../../conformance/entities/import.json) shows that bounded comparison; the [Agentic registry](../../agentic/operations.md) does not promote Entity import. WORKFLOW-GUARD-004 remains PARTIAL in traceability.

**Brief benefit to FinKore.** Show why latency, consistency and freshness need distinct evidence.

**Conditions, risk and counterpoints.** The source reports synchronization issues, not a measured stale-snapshot control failure. The financial scenario in the original finding is reviewer-created. Historical reports may intentionally use old observations.

**Final reviewer consideration.** Retain the risk as conditional application reasoning. No Core freshness SLA, remote lookup or required provenance field follows from the case. **This behavior is not currently defined by FinKore Core.** This refers to a universal freshness limit.

**Learn reuse:** `evidence_ready`. Suggested angle: “A quick answer can still use an old observation.” Attribute the case report narrowly and state which decision’s freshness policy matters.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0011"></a>
### REV-0011 — An editing convenience does not establish permission to rewrite committed history

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0011`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `open_question`.
- **Evidence assessment:** `not_supported` (for the proposed conflict). **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0011](#evd-0011). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed` for declared mutability under [CORE-002.4](../../docs/coreDoc/core-doc.md#core-0024-mutability-is-declared-by-state-and-field) and [ENTITY-MUTABILITY-001/002/004/006](../../spec/entities/mutability.md), and preservation under [CORE-003.2](../../docs/coreDoc/core-doc.md#core-0032-committed-history-is-not-destructively-rewritten) and [AUDIT-APPEND-001](../../spec/audit/append-only.md). The complete-result mutation vector preserves old data on rejection; [Agentic operations](../../agentic/operations.md) distinguishes ordinary mutation from evidence-producing evolution.

**Brief benefit to FinKore.** Clarify draft correction, permitted mutation and later historical evolution without accusing a study of a defect it never describes.

**Conditions, risk and counterpoints.** The source leaves record status unspecified and may be discussing entirely legitimate draft editing. A terminal state alone does not make every field immutable in FinKore.

**Final reviewer consideration.** Reclassify the original `possible_conflict` as an unresolved illustration, not a demonstrated conflict. The article cannot substantiate a claim that its software destroys history.

**Learn reuse:** `not_recommended` as a positive justification for a source/FinKore conflict. Possible angle: “What does edit mean at this lifecycle stage?” Resolve article DOI and source context before citing the study as positive support.

**Dated assessment (2026-11-16).** The source’s unspecified editing context does not substantiate destructive rewriting of committed history. This negative disposition concerns that proposed conflict; the contract’s distinction between permitted mutation and preserved history remains valid.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0012"></a>
### REV-0012 — Timestamp precedence cannot replace the defined aggregation of effective approvals

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0012`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `failure_scenario`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0012](#evd-0012). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [CORE-004.3](../../docs/coreDoc/core-doc.md#core-0043-decisions-remain-tied-to-their-facts-and-history), [APPROVAL-REQUIREMENT-008](../../spec/approvals/requirements.md) and [AUDIT-APPEND-001](../../spec/audit/append-only.md). `approval.requirement.rejection-precedence-reject-first-001` in [stronger-contract vectors](../../conformance/approvals/stronger-contract.json) retains rejection despite a later approval. The registry explicitly leaves Approval operations conformance-local.

**Brief benefit to FinKore.** Explain a concrete reason why the latest record is not necessarily the effective business decision.

**Conditions, risk and counterpoints.** The example assumes both opposing Decisions are valid and still effective. Legitimate withdrawal/supersession differs from timestamp overwrite. LWW may still suit a cache or application value whose declared semantics permit it.

**Final reviewer consideration.** No universal ban on LWW is warranted. A consumer must preserve the required complete effective set and historical evidence at the domain boundary, regardless of storage design.

**Learn reuse:** `evidence_ready`. Suggested angle: “Newest is not the same as governing.” Use the current approval case as contract evidence and the source as a bounded storage caution.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0013"></a>
### REV-0013 — Late information can revise a projection without rewriting an occurrence

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0013`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0013](#evd-0013). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed`: [CORE-003.1/003.2](../../docs/coreDoc/core-doc.md#financial-history-and-evolution), [AUDIT-EVENT-005](../../spec/audit/events.md) and [AUDIT-APPEND-001/006](../../spec/audit/append-only.md) preserve occurrence meaning and reject arbitrary retrieval order as domain proof. Traceability does not make distributed order a covered protocol. [Agentic Audit operations](../../agentic/operations.md) preserve events and do not prescribe a broker or event sourcing.

**Brief benefit to FinKore.** Separate event occurrence, receipt and derived-view revision in educational explanations.

**Conditions, risk and counterpoints.** The application must define whether and how a projection may change. A historical result and a retrospective recomputation answer different questions. The paper’s timing discussion does not establish a portable lateness bound.

**Final reviewer consideration.** Retain the distinction; no new Core event-time pipeline or watermark rule follows. **This behavior is not currently defined by FinKore Core.** This refers to streaming windows and lateness policy.

**Learn reuse:** `needs_more_evidence`. Suggested angle: “Received later does not mean occurred later.” Complete the bibliography before formal source reuse.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0014"></a>
### REV-0014 — A changed prediction is a changed fact basis, not necessarily nondeterministic condition evaluation

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0014`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0014](#evd-0014). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `application_policy` for model generation; [CORE-005.3](../../docs/coreDoc/core-doc.md#core-0053-evaluation-follows-declared-facts-and-context), [APPROVAL-CONDITION-003/005](../../spec/approvals/conditions.md) and [WORKFLOW-GUARD-004](../../spec/workflow/guards.md) distinguish relevant context from condition application. Fact/condition retention is SHOULD, not a universal model-version MUST. Guard dependency representation remains PARTIAL in [traceability](../../conformance/traceability.md#interpreting-the-five-partial-requirements). Agentic safety grants no model-specific override.

**Brief benefit to FinKore.** Explain reproducibility without prohibiting adaptive models or inventing a model-serving contract.

**Conditions, risk and counterpoints.** Reviewer scenario: a later model recomputes a different risk estimate; this does not reproduce the earlier supplied estimate. Whether that estimate is material and retained depends on the declared policy.

**Final reviewer consideration.** The architectural boundary is a reviewer inference consistent with the contract, not a rule proved by the review paper. Hidden changes to evaluation basis should not be called the same inputs.

**Learn reuse:** `evidence_ready`. Suggested angle: “Reproduce the decision basis, not just today’s prediction.” Keep implementation and retention choices explicitly conditional.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0015"></a>
### REV-0015 — Successful integration does not establish equivalent financial meaning

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0015`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0015](#evd-0015). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** `already_addressed` for portable value semantics under [CORE-001.1/001.2](../../docs/coreDoc/core-doc.md#monetary-integrity), [SPEC-DECIMAL-001/002 and SPEC-ERROR-001/004](../../spec/conventions.md); `application_policy` for transport. The rounded-division case demonstrates an explicit semantic outcome, while [Agentic safety](../../agentic/safety.md) requires consumer bindings to preserve preconditions, results and failures. API connectivity is not a conformance claim.

**Brief benefit to FinKore.** Explain why exchanging valid messages is insufficient evidence of exact monetary behavior.

**Conditions, risk and counterpoints.** The study supports only its interface description; the semantic caution is reviewer reasoning. A schema or successful response can be correct at its own boundary yet omit a business distinction.

**Final reviewer consideration.** No defect in a specific API was demonstrated and no new transport protocol is needed. Preserve the conceptual distinction while resolving the source’s bibliographic chronology.

**Learn reuse:** `needs_more_evidence`. Possible angle: “Connected systems still need an agreed financial meaning.” Do not repeat unverified IFRS claims.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0016"></a>
### REV-0016 — Compensation and failure atomicity concern different boundaries

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0016`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0016](#evd-0016). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` for non-mutating failures in [Entity Errors](../../spec/entities/errors.md) (`ENTITY-ERROR-001`) and [Workflow Transitions](../../spec/workflow/transitions.md) (`WORKFLOW-TRANSITION-006/007`); `deferred_scope` for distributed coordination. CoreDoc `CORE-002.3` requires explicit failure semantics.

**Acceptance and machine-client scope.** The unchanged-state rejection case `workflow.transition.reverse-not-implied-001` in [transition vectors](../../conformance/workflow/transitions.json) illustrates a local boundary, not Saga recovery. [Agentic effects](../../agentic/effects.md) makes no distributed idempotency or accounting-finality promise.

**Brief benefit to FinKore.** Explain why a later compensating action does not establish that a rejected operation left its original observation unchanged.

**Conditions, risk and counterpoints.** This is a reviewer inference. A Saga may intentionally expose intermediate effects and later compensate; that is not automatically a defect. Identify the operation boundary, observations and irreversible external effects first.

**Final reviewer consideration.** Retain as a discussion, not a ban on Saga or a new portable error. A universal compensation protocol is not currently defined by FinKore Core.

**Learn reuse:** `needs_more_evidence`. Use only after resolving source chronology and reading the recovery protocol.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

- **Merged origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0003`.

**Follow-up on 2026-12-13.**
[EVD-0042](#evd-0042) describes a separate simulated banking comparison and its
domain-specific compensation step. Source methods and results establish bounded
context for the difference between compensating a visible effect and a rejected
action whose observable financial state is preserved. The simulator report gives
no direct production assurance and leaves verification of the original
EVD-0016 publication limited. Maintain the existing deferred scope and specialist
question about irreversible or already observed effects.

<a id="rev-0017"></a>
### REV-0017 — Authorize the action that is actually executed

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0017`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `failure_scenario`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0017](#evd-0017). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-004.1/004.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` for approval scope and eligibility: [Approval Decisions](../../spec/approvals/decisions.md) `APPROVAL-DECISION-002/003/013` and [Validity](../../spec/approvals/validity.md) `APPROVAL-VALIDITY-001/003`; [Agentic Safety](../../agentic/safety.md) preserves caller authority boundaries. `application_policy` for tools, parameter binding and human gates.

**Acceptance and machine-client scope.** `approval.decision.ineligible-actor-001` in [decision vectors](../../conformance/approvals/decisions.json) checks eligibility, not an external gateway’s parameter binding. `APPROVAL-DECISION-002` remains PARTIAL for external history association. Approval operations remain conformance-local; Agentic safety does not add a human-signature protocol.

**Brief benefit to FinKore.** Give Learn a concrete reason to separate an agent’s proposal from an authorized domain action.

**Conditions, risk and counterpoints.** Binding a human decision to the executed parameters is the reviewer’s application-level inference. The inspected architecture does not prove freedom from time-of-check/time-of-use faults. Not every FinKore action requires a human signature.

**Final reviewer consideration.** Retain the bounded security discussion. No MCP, OPA, cryptographic approval protocol or new Agentic operation is mandated.

**Learn reuse:** `evidence_ready`. Explain proposal, eligibility, scope and execution with an explicitly hypothetical changed-amount example.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0018"></a>
### REV-0018 — Observed input still needs the applicable business validation

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0018`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `candidate_rule`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0018](#evd-0018). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed`: [Entity Validation](../../spec/entities/validation.md) `ENTITY-VALIDATION-001/002/003` and [Entity Import](../../spec/entities/import.md) `ENTITY-IMPORT-002`. `deferred_scope` for accounting recognition and journal posting; `application_policy` for sensors, middleware and XBRL.

**Acceptance and machine-client scope.** `entity.validation.complete-result-001` in [Entity vectors](../../conformance/entities/behavior.json) addresses complete-result validation, not IoT truth or accounting recognition. The registry lists `finkore.entity.mutate`; it adds no sensor operation.

**Brief benefit to FinKore.** Explain why successful data transmission or authenticated origin cannot substitute for the declared financial predicate.

**Conditions, risk and counterpoints.** This transfer is reviewer inference, not a rule formulated by the authors for FinKore. A sensor’s inventory observation alone does not establish a sale. Cleaning data must not silently invent business facts.

**Final reviewer consideration.** Keep the validation boundary, without adopting the architecture or treating its interview findings as causal evidence.

**Learn reuse:** `evidence_ready`. Illustrate structural validity, business validity and externally supplied facts separately.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0019"></a>
### REV-0019 — Successful import does not authenticate a complete historical record

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0019`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0019](#evd-0019). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.1/003.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed`: [Entity Import](../../spec/entities/import.md) `ENTITY-IMPORT-002/003/006/008/012`, explicitly stating empty supplied history is not proof of no earlier revisions; [Workflow Import](../../spec/workflow/import.md) `WORKFLOW-IMPORT-005` creates no transition or Audit evidence.

**Acceptance and machine-client scope.** `entity.import.history097.omitted` in [import history vectors](../../conformance/entities/import-history.json) returns empty supplied history without proving historical completeness. Entity/Workflow import remain conformance-local in the registry.

**Brief benefit to FinKore.** Prevent Learn from presenting an import result as a certification of the legacy system’s provenance or completeness.

**Conditions, risk and counterpoints.** A post-migration consistency check can find violated relations but is limited by the predicates and data it covers. Source authentication, omitted history and external reconciliation are separate application responsibilities.

**Final reviewer consideration.** Keep the source’s practical motivation with a narrower reviewer conclusion. Do not infer a historical replay requirement or a global registry.

**Learn reuse:** `evidence_ready`. Contrast validation of the supplied observation with evidence about facts that were never supplied.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0020"></a>
### REV-0020 — Historical reconstruction and recalculation under a new policy differ

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0020`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0020](#evd-0020). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` for lifecycle binding: [Workflow Versioning](../../spec/workflow/versioning.md) `WORKFLOW-VERSION-003/008/009/011`. `application_policy` for other calculation versions; historical replay and migration remain `deferred_scope`.

**Acceptance and machine-client scope.** `workflow.transition.bound-older-version-001` in [versioning vectors](../../conformance/workflow/versioning.json) retains version 1 despite version 2 being available; `WORKFLOW-VERSION-009` is COVERED. `finkore.workflow.transition` retains that precondition; generic replay is not registered.

**Brief benefit to FinKore.** Help Learn distinguish what was decided under the then-bound workflow from a comparison under a later policy.

**Conditions, risk and counterpoints.** The broader calculation discussion is reviewer inference. Current Workflow requirements prevent silent rebinding; they do not define an execution engine for all historical financial calculations. Regulatory claims were not independently checked.

**Final reviewer consideration.** Retain the distinction; do not turn hypothetical recalculation into a correction of committed history or permission to migrate.

**Learn reuse:** `evidence_ready`. Show original facts plus original declared version versus a separately labeled counterfactual.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0021"></a>
### Authority for a predicted financial label

The earlier free-text example and its version caveat are now supporting material
in [REV-0217](#rev-0217).

<a id="rev-0022"></a>
### REV-0022 — Counting controls does not establish independent assurance

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0022`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0022](#evd-0022). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for control-dependence and risk models. [CoreDoc](../../docs/coreDoc/core-doc.md) foundation obligations and [Conformance guidance](../../conformance/README.md) retain their scope: artifact checks do not certify a consumer implementation.

**Acceptance and machine-client scope.** [Conformance claim guidance](../../conformance/README.md#claim-model) and the [vector schema](../../conformance/vector.schema.json) contain no quantitative risk score or independence theorem. Agentic registry membership is not implementation assurance; no operation applies this Markov model.

**Brief benefit to FinKore.** Encourage Learn to ask which failure a control detects and whether two controls share the same weak input.

**Conditions, risk and counterpoints.** The shared-input example is reviewer inference. Correlation modeling in the abstract motivates the question; it does not quantify FinKore risk or prove a universal optimal control policy. A risk model does not waive an applicable MUST.

**Final reviewer consideration.** Retain a qualitative, attributed discussion only. A quantitative recommendation requires the complete model and assumptions.

**Learn reuse:** `evidence_ready`. Use as motivation for independent evidence, not a numerical assurance score.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0023"></a>
### REV-0023 — A missing response does not establish financial failure

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0023`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `failure_scenario`.
- **Merged origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0009`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Same claim and conditions; REV-0034 stays reserved.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0023](#evd-0023). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.3/005.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `deferred_scope` for timeout recovery and distributed payment state. [Workflow Conflicts](../../spec/workflow/conflicts.md) `WORKFLOW-CONFLICT-008` defines no distributed protocol; [Agentic Operations](../../agentic/operations.md) defines domain observations, not HTTP finality.

**Acceptance and machine-client scope.** No timeout/recovery protocol is declared by the conformance manifest or Agentic registry. The local unchanged-state cases apply only when a domain failure is established; missing transport observations do not supply that fact.

**Brief benefit to FinKore.** Prevent a future Learn page from treating a transport timeout as a portable rejection or permission to repeat an external effect.

**Conditions, risk and counterpoints.** After a response is lost, neither success nor failure follows from the missing response alone. Recovery needs application evidence. UNKNOWN is the source framework’s state, not a FinKore State or portable error.

**Final reviewer consideration.** Consolidated with session bf4b60b9-dd02-476c-b256-9578112b0504/FND-0009 (reserved REV-0034): identical work, claim and conditions. Original source status remains pending_validation; normative proposals would be pending_maintainer_decision.

**Learn reuse:** `needs_more_evidence`. Reuse after source date/protocol reconciliation; no unverified performance claims.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0024"></a>
### REV-0024 — Locally valid states do not imply a global serial order

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0024`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0024](#evd-0024). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `deferred_scope` for multi-entity isolation and coordination. [Entity Validation](../../spec/entities/validation.md) validates the declared result; [Workflow Conflicts](../../spec/workflow/conflicts.md) `WORKFLOW-CONFLICT-008` does not define database isolation.

**Acceptance and machine-client scope.** Local cases such as `entity.validation.complete-result-001` in [Entity vectors](../../conformance/entities/behavior.json) do not test arbitrary global histories. Agentic effects deliberately leaves financial finality unspecified; no isolation protocol is registered.

**Brief benefit to FinKore.** Explain the boundary between per-operation invariants and a separately declared cross-operation ordering property.

**Conditions, risk and counterpoints.** A global serial order is not required for every application. The source intentionally offers weaker isolation with potential throughput benefits; this is not a hidden defect. Financial implications depend on the composing policy.

**Final reviewer consideration.** Keep the semantic distinction. This review does not choose a database isolation level or certify an implementation of PSAC.

**Learn reuse:** `evidence_ready`. Use the authors’ explicit limitation and a labeled qualitative example, without reproducing unverified diagram arithmetic.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0025"></a>
### REV-0025 — Passing a finite suite has a defined evidential scope

- **Origin:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0025`; [original notebook](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0025](#evd-0025). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` in [Conformance guidance](../../conformance/README.md): repository checks validate artifacts; consumers execute implementations. [Agentic Operations](../../agentic/operations.md) is metadata, not a runner. `application_policy` for additional implementation verification.

**Acceptance and machine-client scope.** The manifest lists 1,823 cases, not a universal proof. [Traceability](../../conformance/traceability.md) separately reports COVERED, PARTIAL and NOT DIRECTLY TESTABLE. The repository checks structure and mappings; it does not execute a consumer implementation.

**Brief benefit to FinKore.** Support accurate Learn wording about what portable cases demonstrate and what remains untested.

**Conditions, risk and counterpoints.** The passage concerns ACID benchmark testing; applying the epistemic limit to FinKore is reviewer inference. Strong cases remain useful. The source’s benchmark requirements do not become FinKore requirements.

**Final reviewer consideration.** Retain this caution without diminishing mutation-sensitive and boundary cases or adding a repository runner.

**Learn reuse:** `evidence_ready`. Contrast a demonstrated case, traceability coverage and a universal correctness claim.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0026"></a>
### REV-0026 — A default cannot silently replace a required business fact

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0001`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `candidate_rule`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0026](#evd-0026). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-004.2/005.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed`: [Approval Conditions](../../spec/approvals/conditions.md) `APPROVAL-CONDITION-006/007`, [Approval Decisions](../../spec/approvals/decisions.md) `APPROVAL-FACT-002`, and [Agentic Safety](../../agentic/safety.md) distinguish declared facts from manufactured context.

**Acceptance and machine-client scope.** `approval.condition.missing-fact-001` in [decision vectors](../../conformance/approvals/decisions.json) prevents an exemption from absence; it does not certify an imputed present value. Approval labels remain conformance-local; no generic imputation operation is registered.

**Brief benefit to FinKore.** Explain why filling a required field does not establish the fact required for an applicability decision.

**Conditions, risk and counterpoints.** The generalization is reviewer inference. Defaults with an explicitly declared equivalent domain meaning can be legitimate. Missing, explicit null and a real default are not automatically interchangeable; a well-formed but false supplied fact is a separate trust problem.

**Final reviewer consideration.** Retain a narrow explanation of existing requirements; do not introduce a universal ban on defaults or claim verified settlement semantics.

**Learn reuse:** `needs_more_evidence`. Compare absent evidence with an invented amount or flag, after reconciling versions.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0027"></a>
### REV-0027 — Changing the representation does not establish equivalent control

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0002`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0027](#evd-0027). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` for declared validation and approval eligibility: [Entity Validation](../../spec/entities/validation.md) `ENTITY-VALIDATION-001/002/003` and [Approval Requirements](../../spec/approvals/requirements.md) `APPROVAL-REQUIREMENT-006`. `application_policy` for invoice matching, procurement and document forms.

**Acceptance and machine-client scope.** `approval.decision.ineligible-actor-001` and `entity.validation.complete-result-001` in their [Approval](../../conformance/approvals/decisions.json) and [Entity](../../conformance/entities/behavior.json) files illustrate bounded checks, not invoice-matching equivalence. No invoice-payment operation is in the Agentic registry.

**Brief benefit to FinKore.** Give Learn a historical example of preserving the financial predicate when a paper process becomes software.

**Conditions, risk and counterpoints.** The transfer to FinKore is reviewer inference. The article’s legal assertions, Just-In-Time process and document package are not verified as current or universal. A syntactically valid message does not itself establish payment eligibility.

**Final reviewer consideration.** Retain the control-equivalence question. Do not mandate a four-document package or add accounts-payable behavior to Core.

**Learn reuse:** `evidence_ready`. Explain predicate and evidence preservation across a format change.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0028"></a>
### REV-0028 — Detecting a violation afterward does not satisfy a preventive guard

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0003`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0028](#evd-0028). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed`: [Workflow Transitions](../../spec/workflow/transitions.md) `WORKFLOW-TRANSITION-004/006/007` and [Entity Validation](../../spec/entities/validation.md) `ENTITY-VALIDATION-003`. `application_policy` for monitoring and alerts.

**Acceptance and machine-client scope.** `workflow.transition.reverse-not-implied-001` in [transition vectors](../../conformance/workflow/transitions.json) and `entity.validation.complete-result-001` in [Entity vectors](../../conformance/entities/behavior.json) observe rejection/state boundaries. Agentic safety preserves those failures; no alert-monitoring operation is registered.

**Brief benefit to FinKore.** Explain why an alert after a prohibited mutation does not demonstrate the required rejection without mutation.

**Conditions, risk and counterpoints.** The temporal distinction is reviewer inference, supported by the source’s separation of components rather than an experiment. Detection and correction still have value. An uncertain alert need not automatically reject a valid action.

**Final reviewer consideration.** Retain the conceptual distinction; do not cite this paper as demonstrated prevention efficacy or compliance certification.

**Learn reuse:** `needs_more_evidence`. Resolve chronology and inspect control assumptions before positive source reuse.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0029"></a>
### REV-0029 — Preserved evidence can faithfully preserve an invalid financial assertion

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0004`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `not_supported` for reuse of the cited copy as published evidence. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0029](#evd-0029) records the historical locator and current source-authority limitation.

**FinKore comparison.** Foundation context: [CoreDoc CORE-003.1/002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed`: [Audit Events](../../spec/audit/events.md) `AUDIT-EVENT-001/007`, [Append-only Audit](../../spec/audit/append-only.md) `AUDIT-APPEND-001`, and [Entity Validation](../../spec/entities/validation.md) `ENTITY-VALIDATION-001/002/003`. `application_policy` for cryptography.

**Acceptance and machine-client scope.** `audit.redaction.preserve-evidence-001` in [Audit vectors](../../conformance/audit/history.json) and `entity.validation.complete-result-001` in [Entity vectors](../../conformance/entities/behavior.json) exercise distinct properties. Neither proves cryptographic security. No quantum-security operation exists in the registry.

**Brief benefit to FinKore.** Prevent a Learn page from using tamper resistance as proof that the original classification or business fact was correct.

**Conditions, risk and counterpoints.** A wrongly classified input can remain perfectly preserved; this is a reviewer illustration. Security can be essential without replacing domain validation. The historical copy and its third-party references have no current evidentiary standing under this review. The classification example is reviewer reasoning.

**Final reviewer consideration.** Retain the conceptual distinction; no quantum technology, blockchain or event-sourcing requirement follows.

**Learn reuse:** `not_recommended`. Reassess the registered work when an authorized version and its technical evidence can be verified.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0030"></a>
### REV-0030 — A correlated score is not an independent conformity test

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0005`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0030](#evd-0030). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for score-based decisions. [Specification Conventions](../../spec/conventions.md) `SPEC-CONFORMANCE-001/002` identifies applicable obligations; [Conformance guidance](../../conformance/README.md) separates artifact verification from implementation execution.

**Acceptance and machine-client scope.** The [conformance schema](../../conformance/vector.schema.json) records exact expected observations and requirement references, not ESG scores. Agentic inclusion itself does not establish conformance; no score-based exemption exists.

**Brief benefit to FinKore.** Help Learn identify a metric’s measured construct before using it as assurance that a financial predicate holds.

**Conditions, risk and counterpoints.** Applying this study to FinKore is reviewer inference. The study does not discredit all ESG measurement or ML, nor demonstrate an actual FinKore violation. Shared measurement processes can explain correlations; alternative model-design explanations remain possible.

**Final reviewer consideration.** Retain a narrow methodological caution, not a claim that a high score proves or disproves compliance.

**Learn reuse:** `evidence_ready`. Ask what independent facts and expected observations support the particular obligation.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0031"></a>
### REV-0031 — Producer idempotence does not settle application-effect uniqueness

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0006`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0031](#evd-0031). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `deferred_scope` for message processing and distributed delivery. [Audit Append](../../spec/audit/append-only.md) `AUDIT-APPEND-003` rejects duplicate event identities; it does not promise cached command results or once-only external effects. [Agentic Operations](../../agentic/operations.md) contains no broker protocol.

**Acceptance and machine-client scope.** `audit.actor.precedence-relationship-001` in [Audit vectors](../../conformance/audit/history.json) exercises duplicate rejection and preserved history. It cannot establish broker/application exactly-once behavior, which Agentic effects expressly leaves unspecified.

**Brief benefit to FinKore.** Explain where a delivery guarantee ends and a financial-effect claim needs further evidence.

**Conditions, risk and counterpoints.** The crash-after-effect-before-acknowledgement scenario is reviewer inference. Broker guarantees have a useful defined scope. Application deduplication still needs defined keys, retention, durable recovery and a consistent effect boundary; the abstract does not establish those details.

**Final reviewer consideration.** Retain the scoped distinction only. Do not adopt 4PF, Kafka settings, “exactly once” performance claims or the source’s unverified legal assertions.

**Learn reuse:** `evidence_ready`. Use a conceptual boundary diagram or example, labeled as consumer architecture.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0032"></a>
### REV-0032 — Preventing an invalid state does not guarantee eventual completion

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0007`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0032](#evd-0032). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.1](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` for rejection semantics: [Workflow Transitions](../../spec/workflow/transitions.md) `WORKFLOW-TRANSITION-004/006/007`. `application_policy` for queue progress and service expectations; `deferred_scope` for scheduling and distributed coordination.

**Acceptance and machine-client scope.** `workflow.transition.reverse-not-implied-001` in [transition vectors](../../conformance/workflow/transitions.json) checks a rejected transition, not fairness or eventual service. No conformance/Agentic scheduler or global deadline is declared.

**Brief benefit to FinKore.** Suggest a Learn discussion that asks separately whether a valid request can finish and whether an invalid transition is prevented.

**Conditions, risk and counterpoints.** This is methodological transfer from healthcare, not a financial rule demonstrated by that study. Fairness, resource availability and admissible requests matter. An intentionally terminal state is not a deadlock defect; statistical confidence is not an unconditional proof for arbitrary executions.

**Final reviewer consideration.** Retain this bounded distinction without adding a scheduler, deadline or universal liveness requirement to Core.

**Learn reuse:** `evidence_ready`. Compare safety, deadlock freedom and per-request progress under explicit assumptions.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0033"></a>
### REV-0033 — A proof can establish a property different from the intended rule

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0008`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0033](#evd-0033). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for translation and verification methods. [Specification Conventions](../../spec/conventions.md) `SPEC-REQUIREMENT-005` and [Conformance traceability](../../conformance/traceability.md) map cases to authoritative requirements; fixture or generated-formula success cannot redefine the requirement.

**Acceptance and machine-client scope.** Traceability and a vector’s `requirements` field establish a reviewable reference, not semantic equivalence of a generated formula. The registry and safety document do not define an LLM translator or ATL verifier.

**Brief benefit to FinKore.** Help Learn explain why formalization and its evidence need review against the original financial obligation.

**Conditions, risk and counterpoints.** A changed ordering example is reviewer inference; the source reports a particular assistant/model interaction. No general LLM error rate or superiority of a prompting strategy is established here. Formulas and figures were not independently inspected visually.

**Final reviewer consideration.** Retain the author-reported caution. FinKore does not require ATL, APEX or a particular proof system.

**Learn reuse:** `evidence_ready`. Use a before/after-condition scenario and explicit intended observation; preserve the formal-verification limitation.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0035"></a>
### REV-0035 — Snapshot coherence and freshness are separate properties

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0010`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0035](#evd-0035). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for freshness and accepted observations; `deferred_scope` for caching and isolation. [Workflow Guards](../../spec/workflow/guards.md) `WORKFLOW-GUARD-004` requires external facts explicitly; [Workflow Conflicts](../../spec/workflow/conflicts.md) defines comparisons against supplied observations, not live remote freshness.

**Acceptance and machine-client scope.** `entity.import.expected-state-conflict-001` in [import vectors](../../conformance/entities/import.json) compares supplied values and does not prove they are fresh. External fact declaration remains PARTIAL under `WORKFLOW-GUARD-004`; no Agentic cache operation supplies the missing infrastructure guarantee.

**Brief benefit to FinKore.** Explain how individually recent values can still form an incoherent decision input, and how a coherent old snapshot can be too old for a particular policy.

**Conditions, risk and counterpoints.** These financial scenarios are reviewer inferences. A consistent snapshot can be appropriate within an application’s bound. TxCache does not remove the database’s anomalies or establish universal safe staleness for financial authorization.

**Final reviewer consideration.** Retain the distinction. No cache architecture, automatic refresh, global clock or fixed TTL becomes Core behavior.

**Learn reuse:** `evidence_ready`. Ask separately which observation is coherent and whether its age satisfies the composing policy.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0036"></a>
### REV-0036 — Preserving collected traces does not prove capture of required events

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0011`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0036](#evd-0036). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-003.1](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for identifying mandatory occurrences and testing coverage; `deferred_scope` for distributed capture. [Audit Events](../../spec/audit/events.md) `AUDIT-EVENT-003/007` defines domain event identity and per-event completeness; [Audit Append](../../spec/audit/append-only.md) `AUDIT-APPEND-001` preserves committed history. [Entity Evolution](../../spec/entities/evolution.md) `ENTITY-EVOLUTION-029/033` already requires corresponding atomic Audit evidence for those operations.

**Acceptance and machine-client scope.** `entity.evolution.reverse.missing-audit-event-001` in [evolution regressions](../../conformance/entities/readiness-regressions.json) rejects the portable evolution when required evidence is missing, retaining original observations. Agentic evolution operations mark audit production required. Neither establishes capture coverage for all application activity.

**Brief benefit to FinKore.** Prevent overclaiming that a tamper-evident collection proves nothing was omitted; also avoid overlooking Core’s existing evolution-specific audit obligation.

**Conditions, risk and counterpoints.** A separate expected workload can test coverage if it is independent of the collector. This is not a mandate to record every request or collect sensitive content indiscriminately. A diagnostic retry trace is not itself a unique financial effect.

**Final reviewer consideration.** Retain the conceptual distinction. A universal capture protocol is undefined; operation-specific required Audit evidence is already normative and cannot be called wholly deferred.

**Learn reuse:** `evidence_ready`. Use present-record integrity, occurrence coverage and reconstruction as separate questions; retain the source’s conceptual status.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0037"></a>
### REV-0037 — A stable error category and useful diagnostic location serve different needs

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0012`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0037](#evd-0037). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-005.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `already_addressed` in [Specification Conventions](../../spec/conventions.md) `SPEC-ERROR-001/002` and [Entity Validation](../../spec/entities/validation.md) `ENTITY-VALIDATION-005`; [Entity Errors](../../spec/entities/errors.md) `ENTITY-ERROR-002` recommends safe diagnostics. Both Entity diagnostic SHOULDs remain PARTIAL in traceability. `application_policy` for presentation/protocol.

**Acceptance and machine-client scope.** `entity.validation.complete-result-001` in [Entity vectors](../../conformance/entities/behavior.json) illustrates a domain path, while traceability leaves `ENTITY-VALIDATION-005` and `ENTITY-ERROR-002` PARTIAL. `SPEC-ERROR-003/004/005` separately allows details while preserving code meaning and privacy; Agentic safety adds no diagnostic envelope.

**Brief benefit to FinKore.** Correct the original finding’s implication that diagnostics are wholly outside the current contract: safe diagnostic guidance already exists.

**Conditions, risk and counterpoints.** A long invalid message can need offending-item context while preserving the same portable category. That is reviewer inference. Diagnostic queries should describe the checked observation and respect privacy; lexical locations are not stable domain identities.

**Final reviewer consideration.** Retain this as explanation of existing recommendations and optional consumer detail, not a new error envelope or portable code.

**Learn reuse:** `needs_more_evidence`. Resolve the author/edition discrepancy before reusing this as attribution for the manifest’s ACM publication.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0038"></a>
### REV-0038 — Individually checked rules need not establish a composed result

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0013`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0038](#evd-0038). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-002.2](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for rule-program composition; `deferred_scope` for BRMS scheduling and distributed coordination. [Workflow Transitions](../../spec/workflow/transitions.md) `WORKFLOW-TRANSITION-004/006/007` governs one transition boundary; [Entity Evolution](../../spec/entities/evolution.md) `ENTITY-EVOLUTION-033` governs its required Audit coupling, not arbitrary multi-operation processes.

**Acceptance and machine-client scope.** The local rejection cases and evolution/Audit coupling case are bounded operations, not a BRMS composition test. No rule-program executor or global atomic process appears in the manifest or Agentic registry.

**Brief benefit to FinKore.** Motivate checking shared state and preconditions when combining individually valid financial steps.

**Conditions, risk and counterpoints.** A rule calculating eligibility before another rule changes the amount is a reviewer scenario, not a thesis experiment. Non-interfering rules may compose safely under suitable obligations. No universal sequential execution policy follows.

**Final reviewer consideration.** Retain the compositionality question; do not claim an audited proof or prescribe a rule engine.

**Learn reuse:** `needs_more_evidence`. Read the complete proof obligations and reconcile the dissertation with the manifest book before edition-specific reuse.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

<a id="rev-0039"></a>
### REV-0039 — Convergence does not by itself promise permanence after a response

- **Origin:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0014`; [original notebook](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz). Original kind: `discussion`.
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0039](#evd-0039). Author names, exact text, URL and page/section are in those catalog entries.

**FinKore comparison.** Foundation context: [CoreDoc CORE-003.3](../../docs/coreDoc/core-doc.md); these obligations do not establish the additional research hypothesis. `application_policy` for provisional/final responses; `deferred_scope` for coordination and concrete reversal effects. [Audit Append](../../spec/audit/append-only.md) `AUDIT-APPEND-001` protects committed history. [Entity Evolution](../../spec/entities/evolution.md) `ENTITY-EVOLUTION-011/012/015/029/033` preserves source facts and requires Audit evidence when its portable reversal is used.

**Acceptance and machine-client scope.** `entity.evolution.reverse.missing-audit-event-001` in [evolution regressions](../../conformance/entities/readiness-regressions.json) observes required audit coupling; it does not test No-Op replication. Agentic evolution requires Audit evidence but declares no legal/accounting irreversibility or distributed confirmation protocol.

**Brief benefit to FinKore.** Explain why eventual invariant-preserving state does not alone settle what an already-observed response authorizes a consumer to do.

**Conditions, risk and counterpoints.** An external action triggered by a later-discarded result is reviewer inference. A clearly provisional response may be appropriate. The source explicitly acknowledges the limitation; this review does not declare its framework generally unsuitable or its proofs invalid.

**Final reviewer consideration.** Retain the response-semantics question. Converging state does not authorize erasing committed Audit history or rewriting preserved financial facts.

**Learn reuse:** `evidence_ready`. Contrast response loss (REV-0023) with a received response whose effect is later discarded; these have different conditions.

**Undefined extension.** This behavior is not currently defined by FinKore Core. This statement applies only to the application/infrastructure extensions identified above, not the existing obligations also cited.

**Next action.** Check source/version and current contract again before publication; no normative change is accepted here.

## Monetary meaning, reporting and recorded identity

<a id="rev-0049"></a>
### REV-0049 — An unmatched classification can be retained as an explicit outcome

- **Origin:** `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0003`. [Findings notebook](catalog/snapshots/7932b16ec23af65e2d9b2a8242348605e48c48e80ed5e98d3e929d887fe5767c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0052](#evd-0052).
- **Learn reuse:** `needs_more_evidence`. The reported example clarifies output semantics. It leaves broad reconciliation claims unverified.

The described rule layer assigns an accounting code when a recognized
pattern is found. An input with no recognized pattern receives an
explicit status. The authors illustrate manual code selection and a
planned feedback step that can make a similar future input classifiable.

**FinKore comparison.** `application_policy` context for [CORE-005.2](../../docs/coreDoc/core-doc.md#core-0052-materially-distinct-conditions-remain-distinguishable).
Retaining the unresolved classification preserves a useful distinction.
The paper's example concerns accounting codes. Approval applicability and
reconciliation completeness have their own evidence boundaries.

**Conditions, risk and counterpoints.** The inspected results do not
establish a balance check or a labeled internal-record match. A match can
show that a description selected a category within the rule set. Evidence
for transaction reconciliation needs a declared identity and coverage
scope beyond that category result.

<a id="rev-0077"></a>
### REV-0077 — One recorded transaction can contribute to several financial statements

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0001`. [Findings notebook](catalog/snapshots/3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0080](#evd-0080).
- **Learn reuse:** `needs_more_evidence`.

Several report entries can validly trace to the same economic event. Evidence for the result should preserve the link to that event and show how each relevant reporting view treats it, including cash and accrual timing where applicable. Counting each appearance as a separate event would misstate the relationship. Shared agreement about the transfer alone leaves the reporting treatment to be justified.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The source illustrates household accounts derived from survey information and discusses distributed ledger designs. It is not a recognition standard, an executed cross-party reconciliation test or a requirement for any particular ledger design.

**Conditions, risk and counterpoints.** Can the same identified event be traced through each relevant statement without counting its multiple representations as separate economic occurrences?

<a id="rev-0080"></a>
### REV-0080 — A recorded journal entry and its XBRL reporting fact require separate checks

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0004`. [Findings notebook](catalog/snapshots/3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0083](#evd-0083).
- **Learn reuse:** `needs_more_evidence`.

Preserving the identity or contents of a recorded entry can help trace the source of a report. Correct presentation still depends on what that entry means under the chosen reporting taxonomy. A useful exercise would observe the expected entry and resulting XBRL facts independently, since a syntactically valid tag or instance need not represent the intended account, entity or period.

**FinKore comparison.** deferred_scope for concrete journal recognition and reporting semantics. CORE-003.1 in docs/coreDoc/core-doc.md gives context for preserving declared financial event identity and type. This behavior is not currently defined by FinKore Core. The proposed ledger-to-report controls carry no accepted FinKore requirement.

**Conditions, risk and counterpoints.** Can a reviewer recover the selected taxonomy, mappings and expected report facts from independently determined entries, including any authorized manual adjustments?

<a id="rev-0081"></a>
### REV-0081 — Workflow data can support cost-centre attribution while report exchange preserves a different observation

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0005`. [Findings notebook](catalog/snapshots/3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0084](#evd-0084).
- **Learn reuse:** `needs_more_evidence`.

The workflow can identify what activity occurred and supply a basis for attribution. Choosing the appropriate centre and amount is a separate accounting decision, while publishing the result in XBRL is a reporting observation. Faster integration alone gives no basis for comparing two competing treatment choices.

**FinKore comparison.** deferred_scope for the accounting allocation and reporting semantics described here. This behavior is not currently defined by FinKore Core. Context from the Scope and deferred topics section of docs/coreDoc/core-doc.md distinguishes concrete ledger effects from current Core. A cost-centre attribution is an accounting application and does not establish a Money allocation obligation.

**Conditions, risk and counterpoints.** Which process facts and effective attribution rules would a report consumer need to distinguish a changed cost-centre decision from a changed report mapping?

<a id="rev-0082"></a>
### REV-0082 — The published invoice mapping changes a currency label while preserving the amount

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0001`. [Findings notebook](catalog/snapshots/21f9191696d8c5c4691ad4e08cefbaa3265fb5277158ab5655cd2f41644b7040.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0085](#evd-0085).
- **Learn reuse:** `needs_more_evidence`.

If a mapping preserves a number while changing its unit, successful routing or a matching number cannot establish that the transferred record retains its monetary meaning. Verification would compare amount and currency against the source together and establish the basis for any intended conversion. The example exposes an inconsistency in the published description. It does not show whether the discrepancy was an editorial error or occurred in the implementation.

**FinKore comparison.** application_policy. The paper presents a reporting integration architecture. The documented mismatch is in its illustration, and does not establish a production defect, payment, or loss of funds. FinKore's normative Money contract is separate from the illustrated ETL and subsidiary-ledger processes.

**Conditions, risk and counterpoints.** Can the reporting trace establish that the paired amount and currency agree with the source, or identify the authorized conversion when they differ?

<a id="rev-0085"></a>
### REV-0085 — An API payload can retain its shape while the vocabulary for interpreting it changes

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0004`. [Findings notebook](catalog/snapshots/21f9191696d8c5c4691ad4e08cefbaa3265fb5277158ab5655cd2f41644b7040.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0088](#evd-0088).
- **Learn reuse:** `needs_more_evidence`.

For a financial status, two successfully delivered fields with the same shape can assert different things under different vocabulary versions. Keeping the applicable version helps a reviewer distinguish a new financial observation from a changed interpretation of a previous message. The independent ledger or counterparty observation needed for reconciliation remains a separate question.

**FinKore comparison.** application_policy for interpreting external status messages. CORE-003.1 in docs/coreDoc/core-doc.md distinguishes declared event type from a technical label. This behavior is not currently defined by FinKore Core for versioned external vocabularies or reconciliation. The study does not prescribe a FinKore protocol or a financial rule.

**Conditions, risk and counterpoints.** Which vocabulary version and financial context accompanied the asserted state, and what independent record would show that the assertion matched the underlying financial action?

<a id="rev-0097"></a>
### REV-0097 — Sevillana's accounting-system transition had early data defects alongside reported treasury improvements

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0001`. [Findings notebook](catalog/snapshots/9bcfcda3d8f4e40f42e51b3a4ff8c7bfbd901e1aed46842869dc5e4bdd6ed56e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0100](#evd-0100).
- **Learn reuse:** `needs_more_evidence`.

In this case, reported process improvement accompanies evidence that the change initially presented data-integrity problems. Evidence about processing effort and evidence about whether records are complete and correctly coded answer distinct questions.

**FinKore comparison.** The longitudinal case follows one Spanish electricity company within Endesa and draws on 52 interviews, observations, documents and examination of treasury software with employees. The authors report categories of defects and employee descriptions of benefits. They give no transaction denominator or reconciled financial outcome for those observations.

**Conditions, risk and counterpoints.** Which data-integrity problems did the case record during the transition, and what evidence supports the separate reports of process improvement?

<a id="rev-0113"></a>
### REV-0113 — Single-case workflow soundness leaves cross-case identity as a separate condition

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0003`. [Findings notebook](catalog/snapshots/113db0fb7422cb1998cb2d9454765000fad2c5541dbac0a818d175eaa969fb78.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0116](#evd-0116).
- **Learn reuse:** `needs_more_evidence`.

A model can show that a single payment case reaches its designated sink while the shared implementation still needs to demonstrate that each approval and effect belongs to that same payment. The payment example illustrates the modeled meaning of a sink token. A settlement observation would require separate evidence of the corresponding financial action.

**FinKore comparison.** application_policy for consumer workflow implementation and verification. The thesis provides a formal model boundary and does not specify a FinKore rule for concurrent execution, payment delivery or settlement.

**Conditions, risk and counterpoints.** When two cases are active at once, what observation would show that their approvals and financial effects remain attached to their own case as each reaches completion?

<a id="rev-0121"></a>
### REV-0121 — A single remittance can cover several invoices and needs item-level references

- **Origin:** `c1b7d1c4-97db-48c4-a5af-2f5e8f9c6cba/FND-0002`. [Findings notebook](catalog/snapshots/8ad1180fa9fdba5bb8b7a37ccfcd32df15cb467a0a8404eae1b8c508ccb6e1b4.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0124](#evd-0124).
- **Learn reuse:** `needs_more_evidence`.

The same payment total alone cannot identify its component invoices. The authors establish this as an information requirement in their conceptual example. They specify no allocation algorithm, partial-payment behavior or validation result.

**FinKore comparison.** outside_scope. The example concerns invoice application within an accounting process; it creates no FinKore requirement.

**Conditions, risk and counterpoints.** What information does this conceptual payment flow require when one remittance pays several invoices?

<a id="rev-0124"></a>
### REV-0124 — The reference-data function inventory leaves control authority and financial correctness unverified

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0003`. [Findings notebook](catalog/snapshots/f99c0b8df52ec1ccdb261052db757b6e526f9607560fe4da5bf928232c2e385e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0127](#evd-0127).
- **Learn reuse:** `needs_more_evidence`.

A function inventory can identify the need to retain master-data changes. It does not specify which recorded source wins when two values conflict or which as-of value authorized a prior financial decision, and it reports no observed financial comparison. Similar model structure across the two sources gives no basis to count the later publication as independent validation.

**FinKore comparison.** application_policy for consumer handling of reference data. The catalogued article supplies a design description and provenance limitation. It establishes no norm for authoritative external references, effective dating or FinKore financial operations.

**Conditions, risk and counterpoints.** Which authorized value was applicable to the observed financial decision, and what test would distinguish a change-tracking capability from correct historical resolution?

<a id="rev-0157"></a>
### REV-0157 — A consolidação descrita depende de identificadores externos e da hierarquia societária

- **Origin:** `0ae2c6db-9aa4-4e6e-babc-21180ba24161/FND-0001`. [Findings notebook](catalog/snapshots/8283c7455e47f283a83af986a387d2bfe2dc1ca3defc1e051e27b5436c4e6ab2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0160](#evd-0160).
- **Learn reuse:** `needs_more_evidence`.

Para reproduzir o agrupamento de um período anterior, importa saber quais identificadores e vínculos foram usados naquele período. Isso é uma pergunta de investigação que decorre do exemplo, sem atribuir um mecanismo de versões ao autor.

**FinKore comparison.** Descrição de fluxo de normalização em capítulo de síntese. A seção não apresenta dados de reexecução de fechamentos ou um protocolo validado para reconstrução histórica.

**Conditions, risk and counterpoints.** Qual versão dos vínculos de propriedade e da correspondência entre identificadores seria usada para repetir uma consolidação depois de uma aquisição?

<a id="rev-0161"></a>
### REV-0161 — A preparação do balancete no protótipo pode completar lançamentos pendentes

- **Origin:** `ee44d5d3-749c-4a17-b846-6e1824dd4952/FND-0001`. [Findings notebook](catalog/snapshots/404ec618a8bc42c46ddf276f9eb4559f5c185902205d97293f8e0426047dcfcd.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0164](#evd-0164).
- **Learn reuse:** `needs_more_evidence`.

Uma operação nomeada por seu relatório pode carregar efeitos sobre a postagem que a precede. A observação de estado precisa considerar esses lançamentos e o resultado gerado.

**FinKore comparison.** Estudo de implementação em AspectJ para um sistema contábil modelado. As seções descrevem a intenção e o desenho reportado. A leitura não inclui execução de testes, fronteira atômica observada ou preservação independente do histórico.

**Conditions, risk and counterpoints.** O que permanece registrado no ledger e na tabela de balancete se a geração é interrompida depois de completar uma postagem pendente?

<a id="rev-0167"></a>
### REV-0167 — A equação impressa não reproduz o primeiro valor do exemplo de carteira

- **Origin:** `928b7cca-a8a2-47f2-9174-dfd69799e287/FND-0002`. [Findings notebook](catalog/snapshots/20803dfb7d57335bf5ae377de46e1f2ffc4e009e2858ee8d05b868200027a469.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0170](#evd-0170).
- **Learn reuse:** `not_recommended`.

O exemplo como impresso não demonstra recuperação dos valores declarados. A propriedade matemática de uma interpolação correta e a validação independente dos dados de origem são questões distintas.

**FinKore comparison.** Pré-publicação teórica. O teste corresponde à substituição direta de um ponto declarado na fórmula publicada, sem executar código externo ou avaliar uma implementação.

**Conditions, risk and counterpoints.** Um polinômio que reproduza os quatro pontos e preserve as unidades foi demonstrado na edição que se pretende citar?

<a id="rev-0168"></a>
### REV-0168 — A apresentação discricionária de sinergias no pro forma inclui efeitos desfavoráveis relacionados

- **Origin:** `d8c52f7e-97d8-4466-9923-881f1be2a7dc/FND-0001`. [Findings notebook](catalog/snapshots/f516a895fd4306a7f2ab1ddece726b782102c9d6f1bb370ba1e119b8948ec795.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0171](#evd-0171).
- **Learn reuse:** `needs_more_evidence`.

O exemplo preserva a categoria, a opção de apresentação e a condição vinculada a essa opção. A origem dos efeitos estimados importa para distinguir projeções da administração de ajustes contábeis da transação na leitura histórica.

**FinKore comparison.** Comentário jurídico publicado em 2021 sobre a adoção do Regulation S-X Article 11. O recorte não determina o regime vigente de um arquivamento atual nem avalia o efeito contábil de uma transação real.

**Conditions, risk and counterpoints.** Um registro de relatório pro forma consegue identificar quais efeitos estimados e suas premissas integram a mesma opção de divulgação, inclusive os efeitos desfavoráveis relacionados?

<a id="rev-0174"></a>
### REV-0174 — Um número presente no relatório pode responder à rubrica financeira errada

- **Origin:** `96f21dd1-e01b-45b4-b49c-d44b3e17f868/FND-0001`. [Findings notebook](catalog/snapshots/1ade6b679c3946fec5af53bd08de504525d976460c7005c44618b48c01394592.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0177](#evd-0177).
- **Learn reuse:** `needs_more_evidence`.

A presença de um número na fonte recuperada não valida a vinculação desse valor à entidade financeira, ao período e à rubrica pedida. O erro pode passar por uma checagem que apenas procura o número no documento.

**FinKore comparison.** outside_scope. A conclusão se limita ao tipo de erro relatado no conjunto do artigo. As notas manuais combinadas não fornecem taxa isolada de exatidão numérica, prova de controle ou comparação contemporânea entre modelos.

**Conditions, risk and counterpoints.** Que divergência uma checagem de presença na fonte pode perder ao extrair valores de relatórios financeiros?

<a id="rev-0175"></a>
### REV-0175 — A comparação de relatórios de pacotes contábeis pode omitir o lançamento de transações

- **Origin:** `96f21dd1-e01b-45b4-b49c-d44b3e17f868/FND-0002`. [Findings notebook](catalog/snapshots/1ade6b679c3946fec5af53bd08de504525d976460c7005c44618b48c01394592.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0178](#evd-0178).
- **Learn reuse:** `needs_more_evidence`.

Comparar saídas disponíveis evidencia cobertura de relatórios e de tratamentos. Exercitar a entrada do mesmo caso evidencia outro percurso, cujo resultado ainda requer critério de correção.

**FinKore comparison.** Capítulo de desenho de exercícios universitários de sistemas de informação contábil. O material examinado não apresenta uma verificação de saldos, dados de produção ou resultado experimental de aprendizagem.

**Conditions, risk and counterpoints.** Quais atividades a comparação de dois pacotes contábeis efetivamente exige que o participante realize?

<a id="rev-0178"></a>
### REV-0178 — Nas empresas de gestão contratada, o back office reportava exposição à direção e à mesa

- **Origin:** `a19bc055-5012-457a-999b-c844922cb602/FND-0002`. [Findings notebook](catalog/snapshots/d5e79d26904e80c54d6aeb840082cf356cb9de4bf9ad79cd3fa68573ac848a08.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0181](#evd-0181).
- **Learn reuse:** `needs_more_evidence`.

O arranjo observado torna distinguíveis o agente que negocia, quem consolida a exposição e os destinatários do controle. A descrição identifica o fluxo de reporte e permite formular perguntas de verificação sobre sua operação efetiva.

**FinKore comparison.** outside_scope. A amostra de 19 profissionais é qualitativa, de acesso restrito, e inclui relatos sobre organizações semelhantes. O artigo não estima efeito causal do mecanismo, desempenho preditivo de VaR ou benefício para empresas fora desse recorte.

**Conditions, risk and counterpoints.** Quais papéis e destinatários aparecem no controle de exposição relatado por empresas com gestão profissional contratada?

<a id="rev-0184"></a>
### REV-0184 — A comparação de custo usa a razão operacional da empresa

- **Origin:** `e2241833-6892-4d18-b257-84bfe10e655e/FND-0002`. [Findings notebook](catalog/snapshots/6f6825929389854a9af8b0969c41ff5d61a8df3b08a34be08cc5dd4ca1a8e5d0.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0187](#evd-0187).
- **Learn reuse:** `needs_more_evidence`.

A razão operacional cobre a operação da empresa, de modo que sua diferença não mede isoladamente o custo do sistema contábil ou a exatidão das informações processadas. Demonstrações auditadas são a origem dos componentes, e a verificação de controles do sistema seria uma observação separada.

**FinKore comparison.** outside_scope. A comparação é de duas operadoras e cinco pares de anos. O artigo não identifica na Tabela 7 custos do sistema em separado nem vincula as diferenças a testes de implementação ou a um efeito causal.

**Conditions, risk and counterpoints.** A razão operacional reportada mede o sistema contábil ou o desempenho mais amplo das operadoras?

<a id="rev-0193"></a>
### REV-0193 — A integração operacional do ERP deixa em aberto necessidades de controle gerencial

- **Origin:** `8c949e50-c7f8-494d-939a-c1aaeb5a8b5a/FND-0001`. [Findings notebook](catalog/snapshots/e3f1640eaf709477600630f93426c3c5973af64d88758b594638b475e20ecc9b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0196](#evd-0196).
- **Learn reuse:** `needs_more_evidence`.

O texto preserva dois contextos de uso dos mesmos dados, com critérios de suficiência próprios. O fato de os registros estarem integrados para operação é insuficiente para inferir adequação a uma decisão gerencial específica.

**FinKore comparison.** Capítulo editorial em coletânea de pesquisas de sistemas contábeis. A observação enquadra as contribuições da coletânea e não é estimativa de desempenho ou validação de ferramenta.

**Conditions, risk and counterpoints.** Quais restrições do registro operacional permanecem ao extrair dados para medidas gerenciais que variam por organização ou período?

<a id="rev-0211"></a>
### REV-0211 — A captura de parcelas e depósitos no caso Mekaar precede a verificação no back-office

- **Origin:** `ee4ccc71-7c89-4d1e-aa18-a33a232dff0c/FND-0003`. [Findings notebook](catalog/snapshots/d14774ee88401d26f98a23e6dc6314e786b9fbd6a4d7836fe465ea5eaacc3140.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0214](#evd-0214).
- **Learn reuse:** `needs_more_evidence`.

O desenho descrito atribui a captura e a verificação a atividades e papéis específicos. A descrição não demonstra que o valor capturado, o verificado e o consolidado coincidiram para cada transação.

**FinKore comparison.** Caso de uma instituição de microfinanças com observação prática e entrevistas, relacionado ao Technology Acceptance Model; avaliação local.

**Conditions, risk and counterpoints.** Que papéis e etapas separam o registro em campo da verificação dos valores?

<a id="rev-0221"></a>
### REV-0221 — Conferência periódica de vendas é descrita sem verificação populacional da completude

- **Origin:** `6b586452-8501-4027-831a-0bceeb6658a4/FND-0002`. [Findings notebook](catalog/snapshots/5883e7deb18845a69c2bb482c8edc9fe09c28d5fd0411b05c621579bd7aaea5b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0224](#evd-0224).
- **Learn reuse:** `needs_more_evidence`.

O caso documenta a prática descrita de controle, com unidades e frequência em termos gerais. Não quantifica a cobertura das transações ou as inconsistências encontradas, nem fornece reexecução independente da verificação.

**FinKore comparison.** outside_scope. A descrição de vendas em uma empresa não determina obrigações de integridade do FinKore Core.

**Conditions, risk and counterpoints.** Que observação sustenta a completude de lançamentos em um caso de vendas?

<a id="rev-0239"></a>
### REV-0239 — A concordância de modelos no fechamento diário não se estende ao exemplo intradiário

- **Origin:** `89260345-0fdf-4686-a687-f034246bc37b/FND-0001`. [Findings notebook](catalog/snapshots/4920e2673ab2f50d60ef4e88931b86e1e68c016004d43d80b0a0d819d1bdad51.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0242](#evd-0242).
- **Learn reuse:** `needs_more_evidence`.

A semelhança no fechamento diário coexiste com diferença entre os modelos na observação intradiária desse ativo. A figura ilustra sensibilidade à escala temporal e não estabelece superioridade geral em mercados, preços ou horizontes novos.

**FinKore comparison.** outside_scope. Negócios observados e trajetórias simuladas não equivalem a liquidação, exatidão de valores ou garantia de cobertura transacional.

**Conditions, risk and counterpoints.** Em que escala temporal a proximidade entre dois modelos foi observada no exemplo com dados de mercado?

<a id="rev-0246"></a>
### REV-0246 — A empresa do exemplo manteve o ERP adquirido e adaptou o BI à partilha local de receita

- **Origin:** `5ef0b1f2-f648-45f5-8c80-b7eeaa67482a/FND-0001`. [Findings notebook](catalog/snapshots/77c4138e610627c7e9d7ebde32f933154f5850d3711fdf60423a31aa9b6d179c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0249](#evd-0249).
- **Learn reuse:** `needs_more_evidence`.

O exemplo descreve personalização localizada em uma camada de planejamento de uma empresa. Não mede o desempenho da arquitetura nem revela a fórmula, os termos contratuais, as regras de arredondamento ou os lançamentos da partilha.

**FinKore comparison.** outside_scope. A arquitetura ocupa uma decisão organizacional; a política concreta de partilha de receita permanece separada da semântica financeira do FinKore.

**Conditions, risk and counterpoints.** Que parte de um sistema contábil foi adaptada no caso de partilha de receitas com arranjos locais diferentes?

<a id="rev-0251"></a>
### REV-0251 — O mesmo par de percentuais é atribuído à acurácia e à disponibilidade de relatórios

- **Origin:** `ef2718ad-a6cc-404a-a1e5-75164f99f9ba/FND-0002`. [Findings notebook](catalog/snapshots/5d99692fe948da49be82121caec0da4faf3ab524c2c182aad3d2e12045945fea.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0254](#evd-0254).
- **Learn reuse:** `not_recommended`.

A coincidência dos valores não identifica o mesmo desfecho nem permite recuperar a amostra, denominador ou critério de acerto. O trecho sustenta a diferença entre os rótulos impressos; não resolve se as duas medidas foram calculadas separadamente.

**FinKore comparison.** Discussão de recursos da plataforma SAP BTP e exemplos de resultados. As frases são recuperáveis no PDF editorial e os valores não foram atribuídos a validação independente.

**Conditions, risk and counterpoints.** É possível atribuir a mudança de 75% para 98% a uma medida bem definida de correção dos relatórios?

<a id="rev-0252"></a>
### REV-0252 — A reconciliação automática descrita no artigo depende da edição do Tally ERP 9

- **Origin:** `07b18f50-1f01-4194-8fa6-457e37d1896f/FND-0001`. [Findings notebook](catalog/snapshots/b82faf79b9777b13937832fe2f0b2764a2ecf20283e01712a803cb1ff3788847.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0255](#evd-0255).
- **Learn reuse:** `needs_more_evidence`.

A lista genérica de recursos não caracteriza toda edição. A diferença aparece no relato de 2017; a disponibilidade atual e a exatidão da reconciliação não foram medidas no artigo.

**FinKore comparison.** outside_scope. A comparação descritiva de versões não estabelece requisitos de reconciliação ou um teste concludente de integridade financeira.

**Conditions, risk and counterpoints.** A presença de uma função na lista geral de recursos se aplica a todas as edições identificadas pelo artigo?

<a id="rev-0253"></a>
### REV-0253 — A categoria residual da base principal inclui alguns relatórios com auditoria

- **Origin:** `08590925-f4da-4454-a7d5-ef19962c6f72/FND-0001`. [Findings notebook](catalog/snapshots/0f078bee090edc986a822ef5da31b09f2b11012baadf78cc5493d16a11cb705b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0256](#evd-0256).
- **Learn reuse:** `needs_more_evidence`.

Para reproduzir o indicador, é necessário documentar as categorias observáveis na fonte. Medir a proporção de pareceres sem ressalvas e medir toda auditoria externa exigem denominadores e marcações explícitas.

**FinKore comparison.** Resultado documental sobre a mensuração no manuscrito anterior à revisão por pares. O indicador é recebido no contexto de crédito comercial e não é teste da correção contábil de lançamentos.

**Conditions, risk and counterpoints.** Que indicador pode ser comparado entre fontes quando cada uma agrupa pareceres de forma distinta?

<a id="rev-0255"></a>
### REV-0255 — A localização dos dados na proposta inclui armazenamento e trânsito, com terceirização em aberto

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0001`. [Findings notebook](catalog/snapshots/ef3ed5a39eac8b3b2194cb92da06a7d86d61ba2cb88ef60e26f97741e04165fe.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0258](#evd-0258).
- **Learn reuse:** `needs_more_evidence`.

O escopo pretendido acompanha o dado, inclusive ao sair da infraestrutura local. A pergunta dos autores mostra que a aplicação ao provedor externo ainda exigia esclarecer responsabilidades e fronteiras.

**FinKore comparison.** Proposta histórica de política internacional discutida em working paper de 2017. O texto não comprova adoção, obrigação jurídica vigente ou eficácia de proteção.

**Conditions, risk and counterpoints.** Como uma descrição operacional distinguiria a custódia interna das etapas com terceiros que processam ou transportam dados?

<a id="rev-0271"></a>
### REV-0271 — Uma proposta de acionistas pode promover divulgação sem padronizar o reporte entre emissores

- **Origin:** `a6a8e376-593b-4982-93d6-de4530fa7692/FND-0002`. [Findings notebook](catalog/snapshots/3821d9aeef965c0c1106a9cba8f67d6647417b45042b142ba8a3b1665dcac5f2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0274](#evd-0274).
- **Learn reuse:** `needs_more_evidence`.

A fonte oferece uma distinção entre solicitar informação para um caso e definir uma base comum de reporte. É argumento jurídico da autora sobre seu recorte histórico, sem medição de melhora na comparação de dados ou atualização jurídica.

**FinKore comparison.** Discussão acadêmica de 2019 sobre propostas de acionistas e divulgação ESG nos Estados Unidos.

**Conditions, risk and counterpoints.** Pedido de divulgação de um emissor e padronização interempresarial são evidências do mesmo resultado de transparência?

<a id="rev-0275"></a>
### REV-0275 — A unidade declarada na metodologia diverge da unidade das tabelas de resultados

- **Origin:** `a0c4dcc2-2f77-4753-b2aa-6b4cd0b15809/FND-0002`. [Findings notebook](catalog/snapshots/30ef5340d997d034ab463125e922544b52e298b4cedc8bc2cf009b39bfa2c4d8.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0278](#evd-0278).
- **Learn reuse:** `not_recommended`.

O R² publicado descreve o ajuste entre escores da pesquisa e o desfecho medido no levantamento. As tabelas não identificam observações transacionais, denominadores de classificação ou perdas confirmadas. Assim, esses resultados não sustentam eficácia comprovada sobre uma população de transações.

**FinKore comparison.** outside_scope. A leitura delimita evidência empírica secundária para pesquisa, sem aprovar regra de detecção.

**Conditions, risk and counterpoints.** A regressão publicada quantifica detecção sobre transações individuais conforme a unidade declarada na metodologia?

<a id="rev-0300"></a>
### REV-0300 — A atribuição da acurácia de 98,9% a um campo de identificador requer confirmação

- **Origin:** `eaa8cf5b-8c5f-419a-841e-07e8316eb3de/FND-0002`. [Findings notebook](catalog/snapshots/2ff837a51573baa093658deee5c928096ba463bfc27bb0cf8bbffaa89f7fc98c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0303](#evd-0303).
- **Learn reuse:** `needs_more_evidence`.

O índice editorial confirma a acurácia de integração de 98,9%. A leitura registrada atribuiu o número ao identificador do projeto orçamentário, mas a conferência posterior não conseguiu reabrir na fonte a passagem que especificaria o campo. A atribuição permanece em investigação. A própria métrica de integração não valida cada valor financeiro importado.

**FinKore comparison.** Plataforma de auditoria interna universitária com integração, detecção e avaliações separadas.

**Conditions, risk and counterpoints.** Qual campo e qual etapa correspondem aos 98,9% descritos no resumo?

<a id="rev-0301"></a>
### REV-0301 — A tabela didática distingue verificabilidade, completude e autorização

- **Origin:** `1cf68289-b961-4c67-9a08-5090ffc4b286/FND-0001`. [Findings notebook](catalog/snapshots/b223895a0dda618d6d6e8969ed29992b18e2efec3b5694d60b1def6d5b996d83.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0304](#evd-0304).
- **Learn reuse:** `needs_more_evidence`.

A reprodução de um resultado por avaliadores independentes examina uma dimensão própria. As outras linhas levam a verificar eventos omitidos e atos autorizados por critérios distintos. O capítulo usa a taxonomia didática e exemplos históricos em vez de uma avaliação empírica desses atributos em um sistema.

**FinKore comparison.** outside_scope. A taxonomia informa comparação de evidências e não aceita regras de domínio ou controles específicos.

**Conditions, risk and counterpoints.** No texto didático, a reprodução independente da informação é tratada como medida de cobertura ou autorização?

<a id="rev-0304"></a>
### REV-0304 — O mesmo identificador de uma linha de orçamento persiste mesmo quando seus fatos são editados

- **Origin:** `bb054a54-37f6-4a61-b815-5be3c946273e/FND-0002`. [Findings notebook](catalog/snapshots/7bccea9ffe9095ca5ff6958d0c891d7a5364e3811f792418b5c95e04e0478078.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0307](#evd-0307).
- **Learn reuse:** `needs_more_evidence`.

Identidade estável da linha permite localizar seu estado atual, e o teste relatado não estabelece preservação dos valores anteriores. A obrigação AUDIT-APPEND-001 se aplica a eventos comprometidos no histórico lógico, artefato diferente da linha atual descrita.

**FinKore comparison.** Protótipo local de orçamento pessoal sem ensaio publicado de histórico lógico de eventos. Relação já coberta para eventos de auditoria em spec/audit/append-only.md.

**Conditions, risk and counterpoints.** Um identificador preservado na atualização sustenta a reconstrução dos valores que existiam antes?

<a id="rev-0309"></a>
### REV-0309 — O desfecho de confiabilidade dos relatórios é um índice de conservadorismo

- **Origin:** `fe6d6785-be92-4946-9c66-b26b873e9b96/FND-0001`. [Findings notebook](catalog/snapshots/f9d74c9a2b7dccf647a8dbc14d002a1df3a0e0acd00b4a62ca9418dbcb245a36.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0312](#evd-0312).
- **Learn reuse:** `needs_more_evidence`.

A regressão caracteriza a associação com o indicador. Aderência dos relatórios aos registros de origem e correção de lançamentos são resultados que exigem outras observações.

**FinKore comparison.** Estudo observacional de empresas industriais listadas na Indonésia em 2012–2014. A amostra tem 171 casos completos na Tabela 2, com número de firmas e de observações a reconciliar no texto.

**Conditions, risk and counterpoints.** Qual indicador com evidência de origem poderia complementar o proxy de conservadorismo ao avaliar confiabilidade de informação?

<a id="rev-0310"></a>
### REV-0310 — O desenho de vendas à vista usa a fatura paga como entrada de relatórios contábeis

- **Origin:** `fe6d6785-be92-4946-9c66-b26b873e9b96/FND-0002`. [Findings notebook](catalog/snapshots/f9d74c9a2b7dccf647a8dbc14d002a1df3a0e0acd00b4a62ca9418dbcb245a36.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0313](#evd-0313).
- **Learn reuse:** `needs_more_evidence`.

O modelo indica o caminho de dados do pedido e pagamento para relatórios. Diagramas não demonstram momento de registro persistente, estado após falha, duplicação ou exatidão da escrituração.

**FinKore comparison.** outside_scope. A evidência de desenho local não estabelece regras financeiras ou globais de contabilização.

**Conditions, risk and counterpoints.** No fluxo descrito, que artefato é encaminhado à contabilidade depois da etapa de pagamento?

## Failure, retries and the boundary of commitment

<a id="rev-0041"></a>
### REV-0041 — A reconciliation comparison needs a shared recorded position

- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0002`; [findings notebook](catalog/snapshots/d954f0784d826927ae12b7fd448b06983e3151a45ac2f289db4cbbf564b40a0d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0041](#evd-0041).
- **Learn reuse:** `needs_more_evidence`. Domain review is pending.

**Source result.** The authors propose comparing a derived view with its
authoritative journal projection at the same position. Their condition keeps
monetary discrepancy, identifier coverage and delay separate. They give a
separate per-currency balancing condition and explain how a balanced erroneous
entry can pass it.

**FinKore comparison.** `deferred_scope` for reconciliation and posting. This
behavior is not currently defined by FinKore Core. [REV-0036](#rev-0036)
adds a distinct completeness question. Matching the integrity of presented data
cannot establish that required evidence was captured. The journal proposal is
complementary context for retained facts and controlled comparison, with no
direct Audit or Money target mapping.

**Conditions and continuation.** The design relies on a meaningful journal
position and a known projection. A set of identifiers cannot itself distinguish
multiple occurrences of one identical identifier. The model separately relies
on uniqueness of the idempotency key to control reprocessing. Establishing completeness
requires a policy for duplication, correction, missing observations and permitted
delay, plus specialist judgment on financial finality. Source grounding covers
the proposed condition and its prose, with no reported production test.

<a id="rev-0048"></a>
### REV-0048 — Transaction integrity claims depend on the states actually observed

- **Origins:** `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0001` and `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0002`. [Findings notebook](catalog/snapshots/7932b16ec23af65e2d9b2a8242348605e48c48e80ed5e98d3e929d887fe5767c.gz).
- **Evidence assessment:** `supported_with_limits` for the evaluation distinctions. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0050](#evd-0050) and [EVD-0051](#evd-0051).
- **Learn reuse:** `needs_more_evidence`. The article examples bound a measurement; the findings leave financial correctness unverified.

The MongoDB and Riak study reports a transactional benchmark and a separate
count of reads that might encounter an ongoing update. That count does
not measure definite changes to financial balances. FORTRESS lists recovery,
compensation and consistency metrics, but the inspected body supplies no run
observations to support the performance improvements claimed in its abstract.

**FinKore comparison.** `application_policy` context for [CORE-002.3](../../docs/coreDoc/core-doc.md#core-0023-rejected-actions-have-no-partial-financial-effect).
Failure atomicity depends on the effects observable at the boundary of the
rejected action. The benchmark result and the proposed metric list leave that
observation open. REV-0042 concerns placement of a verification check.

**Conditions, risk and counterpoints.** Separate a concurrent read, the
post-rejection snapshot and the retained effect history. Reusing an
operational result requires the transaction scope, observer configuration,
input cohort and domain invariant it actually exercised.

<a id="rev-0054"></a>
### REV-0054 — Observed snapshot guarantees depend on deployment topology

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0001`. [Findings notebook](catalog/snapshots/d411bfbec7855e53209d167bbca536e4905b4e2d7b302964d256845c6c0297bc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0057](#evd-0057).
- **Learn reuse:** `needs_more_evidence`.

An observation about transaction visibility needs the deployment mode, measurement rule and clock tolerance alongside the claimed guarantee.

**FinKore comparison.** This supplies methodological context for consumer-owned evaluation of State consistency. This behavior is not currently defined by FinKore Core.

**Conditions, risk and counterpoints.** The author tests concern MongoDB 4.4.5 and WiredTiger 3.3.0 under the model and workloads stated in the paper. Neither the reported tolerance nor the classifications are portable defaults.

<a id="rev-0055"></a>
### REV-0055 — Rejecting a schedule and completing it are different observations

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0002`. [Findings notebook](catalog/snapshots/d411bfbec7855e53209d167bbca536e4905b4e2d7b302964d256845c6c0297bc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0058](#evd-0058).
- **Learn reuse:** `needs_more_evidence`.

A test report that collapses the four outcomes into a single category loses the difference between rejection and success.

**FinKore comparison.** The distinction helps explain why portable error and unchanged-state observations have separate value in FinKore conformance. Database scheduling policy remains consumer-owned.

**Conditions, risk and counterpoints.** The reported outcomes are for the observed workload and configurations. The table cannot establish identical behavior for a consumer transaction or establish failure atomicity in a financial integration.

<a id="rev-0056"></a>
### REV-0056 — Adaptive replica coordination and observed staleness changed together under simulated high latency

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0003`. [Findings notebook](catalog/snapshots/d411bfbec7855e53209d167bbca536e4905b4e2d7b302964d256845c6c0297bc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0059](#evd-0059).
- **Learn reuse:** `needs_more_evidence`.

Measuring both the policy behavior and the client observation reveals the change in operating mode. A completed-read freshness ratio concerns a single version comparison to a primary. Transaction-level financial integrity would require an additional observation of the relevant invariant and authority, including what unsuccessful or unobservable operations count for.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The experiments involve simulated database replication rather than financial records or settlement. The study discloses simplified failure behavior, a primary-replica reference assumption and intentionally moderate scale. The simulation does not establish a production latency threshold, an upper bound on stale reads or a financial correctness guarantee.

**Conditions, risk and counterpoints.** When one read-dependent financial decision spans several records, how do policy fallback and unsuccessful or stale observations change the evidence for the invariant during slower replication?

<a id="rev-0059"></a>
### REV-0059 — Disjoint writes can admit a nonserializable trace in the modeled causal semantics

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0003`. [Findings notebook](catalog/snapshots/a21e0a59465a0db280babdd5d64ee73b7f136a227563e0809d8923e2a7ae4a38.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0062](#evd-0062).
- **Learn reuse:** `needs_more_evidence`.

A same-record write conflict check would find no shared write in this example. The guarantee depends on the read dependencies as well as the write targets. An application can evaluate the specific observations on which coupled decisions depend, including whether their joint result is reachable in its reference execution.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The example uses two abstract variables and the paper's transaction and visibility semantics. It cannot establish any particular database configuration's behavior, a failure of a specified financial invariant or a requirement for global serializability.

**Conditions, risk and counterpoints.** Can decisions that write separate financial records jointly observe values that could not coexist under the application's required ordering, and which read dependencies determine that result?

<a id="rev-0062"></a>
### REV-0062 — The Zeus Smallbank throughput comparison depends on an imposed remote-write mix

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0001`. [Findings notebook](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0065](#evd-0065).
- **Learn reuse:** `needs_more_evidence`.

A transactional benchmark can exercise several updated objects without establishing how often a target workload places those objects on different nodes. The measured Zeus throughput and the comparative crossover points therefore depend on the imposed ownership-change mix and the basis used to compare against other systems.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The reported crossover figures concern a benchmark on the presented datastore and hardware, with baseline values measured elsewhere. The Venmo analysis describes locality under the authors' chosen partition. The prototype performance experiment did not validate the financial correctness of Venmo payments or transport the TLA+ claims to financial application invariants.

**Conditions, risk and counterpoints.** When active records move between owners, how much of the observed workload actually incurs a remote write, and how does that rate affect throughput under equivalent comparison conditions?

<a id="rev-0063"></a>
### REV-0063 — The measured saga failure path includes separate compensation transactions

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0002`. [Findings notebook](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0066](#evd-0066).
- **Learn reuse:** `needs_more_evidence`.

An outcome observed when the payment step fails and a state observed after the compensations have run concern different points in this design. Checking the financially visible consequence would require observing the affected records at those points and establishing what happens if a compensation is delayed or unsuccessful.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. CORE-002.3 addresses relevant observable financial state and committed history following rejection, with exceptions for a governing rule's explicit failure effects. This experiment provides context for consumer coordination policy and gives no financial invariant or guarantee of unchanged committed history.

**Conditions, risk and counterpoints.** How would a consumer observe the affected financial records if a failure is reported before all compensations have completed?

<a id="rev-0064"></a>
### REV-0064 — A replicated commit decision and progress toward applying it have separate proof obligations

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0003`. [Findings notebook](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0067](#evd-0067).
- **Learn reuse:** `needs_more_evidence`.

Evidence that refinements preserve the model's invariants and evidence that work can continue toward a terminal outcome address different properties. A coordinator state also leaves replica application as a separately observed effect. The more concrete model identifies those steps explicitly, with progress dependent on the interleaving and conditions modelled.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. This is a formal distributed coordination model and source-reported proof framing, with no demonstrated financial ledger behavior or general requirement for a total order of audit events.

**Conditions, risk and counterpoints.** Which observations establish that the coordinator decided and that participants subsequently applied the decision under the failure and scheduling assumptions of a consumer protocol?

<a id="rev-0065"></a>
### REV-0065 — A replicated commit decision and a later explicit status write establish different observations

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0004`. [Findings notebook](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0068](#evd-0068).
- **Learn reuse:** `needs_more_evidence`.

The explicit status update may lag the commit predicate. A system that relies on replaying a business command after an uncertain response needs a separate way to associate the retry with the original operation and its durable outcome. A database's proof and performance experiments answer different questions from that application contract.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. WORKFLOW-CONFLICT-008 in spec/workflow/conflicts.md keeps domain conflict preconditions separate from database isolation and distributed coordination. The paper describes SQL and recovery behavior outside that requirement.

**Conditions, risk and counterpoints.** Which durable application-level receipt binds a retry to the original financial action when a database commit happened and the application response was lost? The paper's measured outcomes are throughput and median latency for the given workload.

<a id="rev-0066"></a>
### REV-0066 — One-time application of redo records leaves the coordinator outcome and client retries separate

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0005`. [Findings notebook](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0069](#evd-0069).
- **Learn reuse:** `needs_more_evidence`.

Re-executing a known redo record during storage recovery and accepting a fresh client submission after an uncertain result are different cases. The benchmark measures concurrency-control work under its chosen conditions. It does not show deduplication at the financial command boundary or that prepared partitions always learn the result promptly.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The Scope and deferred topics section of docs/coreDoc/core-doc.md leaves distributed coordination outside current scope, and spec/workflow/conflicts.md excludes automatic retries and storage coordination.

**Conditions, risk and counterpoints.** Which durable identifiers and decision records would let an application distinguish checkpoint recovery from a second submission of the same financial instruction after the coordinator becomes unavailable?

<a id="rev-0067"></a>
### REV-0067 — The Fabric benchmark counts proposal mismatches and validation conflicts as separate abort causes

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0001`. [Findings notebook](catalog/snapshots/5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0070](#evd-0070).
- **Learn reuse:** `needs_more_evidence`.

An aggregate abort count can combine operations that never passed proposal with operations invalidated at a later check. A financial observer needs the stage and the separately established application result to distinguish those histories. The benchmark figures estimate the distribution of storage-side outcomes under this configuration.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. All-peer endorsement was a benchmark condition. The benchmark used synthetic updates and did not verify an application's financial rule, settlement, or a portable default for endorsement or retry.

**Conditions, risk and counterpoints.** Can the observed result distinguish an attempt stopped before endorsement from a later invalidation and from an application rule declining a financial operation?

<a id="rev-0069"></a>
### REV-0069 — The quantified latency result concerns the router cited by the barrier paper

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0003`. [Findings notebook](catalog/snapshots/5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0072](#evd-0072).
- **Learn reuse:** `needs_more_evidence`.

The router comparison estimates a routing benefit at the reported load. Quantifying the cost of waiting for predecessor events calls for a comparison where the routing implementation, workload and other conditions are held fixed and the barrier’s effects are directly observed. A causal ordering claim under failure likewise calls for inspecting the resulting histories.

**FinKore comparison.** outside_scope. These are measurements and proposed coordination behavior for a particular architecture. They furnish no general throughput, latency, financial correctness or audit completeness guarantee.

**Conditions, risk and counterpoints.** What latency and terminal-state outcomes result when the same routed workload is run with and without the predecessor barrier under identical fault schedules?

<a id="rev-0071"></a>
### REV-0071 — A swap model's redemption-order check does not establish eventual exchange for both parties

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0005`. [Findings notebook](catalog/snapshots/5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0074](#evd-0074).
- **Learn reuse:** `needs_more_evidence`.

An existential state query can be true during an intermediate step even when both transfers later complete. Conversely, ruling out one particular order gives no guarantee that every execution eventually reaches mutual completion or recovery. A terminal fairness claim would need to define which balances and recoveries count, and how timeout and each storage system's finality are represented.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The Scope and deferred topics section of docs/coreDoc/core-doc.md leaves settlement and distributed coordination outside current scope. Cross-ledger finality and modeled fairness remain distinct from the participant state flags used in this paper.

**Conditions, risk and counterpoints.** Under which assumptions does each initiated exchange terminate in both authoritative transfers or in defined recovery, and who bears costs when it terminates without an exchange?

<a id="rev-0090"></a>
### REV-0090 — HARBOR distinguishes current committed replica state from full participation in pending writes

- **Origin:** `1a4fbb67-fe53-4be0-8ccd-36c1bccd2270/FND-0001`. [Findings notebook](catalog/snapshots/41c9f791c4310e0bdf82e0f11836143598a2b2ac9121ffa7ee6977196a98f01d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0093](#evd-0093).
- **Learn reuse:** `needs_more_evidence`.

In this protocol a usable copy for new reads, a checkpoint scoped to a historical cutoff and full online status describe different recovery observations. A throughput trace may document how recovery affected activity without establishing which business events or external effects have been reconstructed.

The source describes a specific tuple and coordinator protocol with a surviving recovery source and bounded workload measurements. It supplies a recovery milestone example, with financial event completeness and external settlement unobserved.

**FinKore comparison.** HARBOR's replicated, versioned data warehouse prototype. Section 5.3 reports continuous inserts into a 1 GB table on two workers during one worker crash and return. The reported throughput dip at approximately 83–86 seconds coincides with the final catch-up locks in that workload.

**Conditions, risk and counterpoints.** Which observation distinguishes committed data that is usable for reads from the point at which a recovering worker is fully online for the protocol?

<a id="rev-0106"></a>
### REV-0106 — A distributed log can leave an order-dependent verdict unresolved

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0005`. [Findings notebook](catalog/snapshots/78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0109](#evd-0109).
- **Learn reuse:** `needs_more_evidence`.

Two complete executions could give the monitor the same available evidence while differing in whether an approval preceded its effect. This is a hypothetical illustration of the survey's boundaries. An order claim requires a source for the relevant ordering and enough captured data to recognize the approval and effect, with the verdict limited by any remaining ambiguity.

**FinKore comparison.** application_policy for what a consumer monitor can observe about a workflow. A finding about a trace has the scope of its collected facts and monitored property. The survey establishes no FinKore requirement for distributed audit ordering or equivalence of implementations.

**Conditions, risk and counterpoints.** Could executions with different authorization outcomes yield the same available trace, and which authoritative observation would make the monitored property decidable in that case?

<a id="rev-0107"></a>
### REV-0107 — A trace reduction preserves behavior up to the stated action dependencies

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0006`. [Findings notebook](catalog/snapshots/78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0110](#evd-0110).
- **Learn reuse:** `needs_more_evidence`.

The reduction's preservation result depends on the modeled dependency relation and the class of observations it supports. As a hypothetical workflow example, approval and posting could not be treated as interchangeable actions if the approval enables the posting or the monitored property distinguishes their order. A proof about a reduced transition system does not establish that a workflow's financial dependencies were correctly specified.

**FinKore comparison.** application_policy for analyzing a consumer workflow model. The probe-set result preserves the modeled comparison under stated hypotheses and does not authorize reordering financial events or imply equivalent implementations under FinKore.

**Conditions, risk and counterpoints.** Which ordering, enabling and disabling relations must the workflow model retain so that a reduced state-space analysis can still distinguish financially different outcomes?

<a id="rev-0111"></a>
### REV-0111 — The transaction simulation measures useful progress separately from steps of aborted attempts

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0001`. [Findings notebook](catalog/snapshots/113db0fb7422cb1998cb2d9454765000fad2c5541dbac0a818d175eaa969fb78.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0114](#evd-0114).
- **Learn reuse:** `needs_more_evidence`.

The simulation gives a concrete case where an improvement in completion-related work accompanies a much larger amount of discarded effort. Concurrent work and progress can be assessed with independent numerators.

**FinKore comparison.** The 1985 simulation maintained fixed concurrency, used otherwise parallel unit-time processing and uniformly sampled exclusive object accesses, and modeled delay only from conflicts. An aborted transaction could start a new incarnation with the same access sequence. The reported counts refer to simulated steps, with end-to-end financial workflow completion unobserved.

**Conditions, risk and counterpoints.** How did the authors distinguish work leading to completion from aborted and waiting work, and what trade-off did the selected run illustrate?

<a id="rev-0122"></a>
### REV-0122 — The SAP monitoring example measures completion of logged stages and distinguishes the gateway response

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0001`. [Findings notebook](catalog/snapshots/f99c0b8df52ec1ccdb261052db757b6e526f9607560fe4da5bf928232c2e385e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0125](#evd-0125).
- **Learn reuse:** `needs_more_evidence`.

The schema distinguishes a response from the modeled final stage. Its completion fraction measures how many workflows reached the source's terminal stage under its event accounting. Confirmation of an actual movement of funds would require checking the origin and authority of the terminal observation.

**FinKore comparison.** Illustrative schema and simulated processing for a journal proposal. The example does not document bank-side reconciliation or link the fraction's numerator and denominator to the same initiation cohort across windows.

**Conditions, risk and counterpoints.** Which observation counts as a completed pipeline in this model, and what evidence exists beyond the recorded workflow events?

<a id="rev-0137"></a>
### REV-0137 — The reported persistence guarantee assumes a consistent relay-chain state

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0002`. [Findings notebook](catalog/snapshots/ca2cdbd495c1747ad2208ddb9a699f7844bd4730810374fbbf546b7a75721f4c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0140](#evd-0140).
- **Learn reuse:** `needs_more_evidence`.

The reported candidate persistence guarantee is specific to the stated abstraction and explored model. It supplies no guarantee of production fork-resilient finality or asset-transfer completion.

**FinKore comparison.** outside_scope. A bounded consensus model does not add FinKore workflow, coordination or settlement behavior.

**Conditions, risk and counterpoints.** Can the reported candidate persistence result be extended to fork-resilient finality?

<a id="rev-0138"></a>
### REV-0138 — Fixed-length checks cover a bounded approximation of smart-contract progress

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0003`. [Findings notebook](catalog/snapshots/ca2cdbd495c1747ad2208ddb9a699f7844bd4730810374fbbf546b7a75721f4c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0141](#evd-0141).
- **Learn reuse:** `needs_more_evidence`.

A result on those traces speaks to the chosen approximation and model. A claim of eventual financial completion additionally needs justified progress assumptions and a separate account of external settlement or recognition.

**FinKore comparison.** Literature survey on specification and verification, not a new experiment on payment execution or a proof that financial obligations settle. The source explicitly describes the gap between a contract and its model abstraction.

**Conditions, risk and counterpoints.** What trace length, environment assumptions and state mapping were used, and which progress claims extend beyond that formal scope?

<a id="rev-0147"></a>
### REV-0147 — Nalar recovery preserves serving while exposing component-level failures

- **Origin:** `99a9d7ae-a362-4edf-a2c0-0681a7c3ed15/FND-0002`. [Findings notebook](catalog/snapshots/ca63ef24ed077400fd42062e07506972bde39cc25f8b247debae96e187c98e12.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0150](#evd-0150).
- **Learn reuse:** `needs_more_evidence`.

Controller continuity measures continued workflow serving. Its evidence does not establish whether an externally submitted financial effect committed before a failed invocation or was executed once if retried.

**FinKore comparison.** Figures and evaluation in §§6.1 and 6.2.4 use distinct workloads. FinQA supports a financial-question latency workload; the recovery illustration denotes a router workload. Neither reports ledger balances or durable operation effects.

**Conditions, risk and counterpoints.** After a component reports an invocation failure, what independent evidence would determine the authoritative disposition of any financial operation it submitted?

<a id="rev-0154"></a>
### REV-0154 — A transação local do outbox persiste o lançamento e o registro de saída

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0001`. [Findings notebook](catalog/snapshots/438ae70c890a5b945095364f535e1b0597110dfd6e3ab2fc1bcdea079b548d8d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0157](#evd-0157).
- **Learn reuse:** `needs_more_evidence`.

A proposta protege a coexistência entre a mutação local e sua representação de saída. A aplicação do evento em outro serviço depende da fronteira e da identificação usadas pelo consumidor.

**FinKore comparison.** Esse desenho pressupõe transação local comum e registro durável. A seção não valida serviço externo, recebimento final de uma instrução de pagamento ou efeito financeiro ponta a ponta.

**Conditions, risk and counterpoints.** Como distinguir, após interrupção, o evento duravelmente registrado, as tentativas do relay e o efeito já aplicado pelo consumidor?

<a id="rev-0155"></a>
### REV-0155 — Uma confirmação explícita pode expor estado antes do fim do grupo de transações

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0002`. [Findings notebook](catalog/snapshots/438ae70c890a5b945095364f535e1b0597110dfd6e3ab2fc1bcdea079b548d8d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0158](#evd-0158).
- **Learn reuse:** `needs_more_evidence`.

A unidade atômica é cada commit, e escritas de uma transação do grupo já podem estar visíveis quando outra falha. O artigo não transporta essa regra para efeitos financeiros externos.

**FinKore comparison.** outside_scope. A visibilidade de memória não define atomicidade de uma operação FinKore.

**Conditions, risk and counterpoints.** Em que limite as escritas de um grupo passam a ser visíveis no modelo TCC?

<a id="rev-0156"></a>
### REV-0156 — A consistência transacional do Plurix abrange o histórico de operações no heap compartilhado

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0003`. [Findings notebook](catalog/snapshots/438ae70c890a5b945095364f535e1b0597110dfd6e3ab2fc1bcdea079b548d8d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0159](#evd-0159).
- **Learn reuse:** `needs_more_evidence`.

O modelo delimita quais efeitos o mecanismo pode reverter ou reordenar ao resolver colisões. Um pagamento, lançamento ou outra consequência fora do heap exigiria evidência própria para estabelecer o resultado de uma tentativa abortada e repetida.

**FinKore comparison.** Análise formal do Plurix em memória distribuída. A conclusão deixa para trabalho futuro a política de escolha justa de transações para abortar.

**Conditions, risk and counterpoints.** Quais efeitos pertencem ao estado restaurável, e quais efeitos exigem confirmação de uma fonte financeira externa antes de repetir a operação?

<a id="rev-0163"></a>
### REV-0163 — Grupos de transações separam visibilidade interna de publicação ao grupo pai

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0001`. [Findings notebook](catalog/snapshots/57b2b02a4503f3e0e68abeb95c45a3917a8704615119f83eab3f16a5f42778f8.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0166](#evd-0166).
- **Learn reuse:** `needs_more_evidence`.

O modelo encena dois públicos com fronteiras de observação distintas. A visibilidade de uma alteração para colaboradores não demonstra que o estado do grupo já está disponível ao observador externo.

**FinKore comparison.** Revisão histórica de modelos de edição cooperativa com exemplo ilustrativo. Os autores atribuem o modelo ObServer ao trabalho citado. A conclusão se restringe ao exemplo e ao protocolo escolhido, e não mede recuperação distribuída ou efeitos contábeis.

**Conditions, risk and counterpoints.** Quais observadores podem ver estado intermediário e qual evidência determina quando esse estado passa a ser publicável a cada observador?

<a id="rev-0164"></a>
### REV-0164 — NMSI admite write skew embora exclua escritas conflitantes independentes

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0002`. [Findings notebook](catalog/snapshots/57b2b02a4503f3e0e68abeb95c45a3917a8704615119f83eab3f16a5f42778f8.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0167](#evd-0167).
- **Learn reuse:** `needs_more_evidence`.

A separação entre conflito sobre a mesma versão e invariante entre objetos limita o alcance da garantia de isolamento. Snapshot consistente por dependências não estabelece a preservação de um invariante financeiro que cruza objetos escritos separadamente.

**FinKore comparison.** outside_scope. A definição e a comparação referem-se ao modelo de histórico dos autores. A avaliação mede latência e vazão de protocolos em um mapa em memória e não verifica exatidão financeira ou recuperação de desastre.

**Conditions, risk and counterpoints.** Quais conflitos são excluídos pela consistência declarada e quais invariantes precisam ser verificados entre objetos?

<a id="rev-0165"></a>
### REV-0165 — O experimento de isolamento adaptativo usa contadores e registradores em caminhos distintos

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0003`. [Findings notebook](catalog/snapshots/57b2b02a4503f3e0e68abeb95c45a3917a8704615119f83eab3f16a5f42778f8.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0168](#evd-0168).
- **Learn reuse:** `needs_more_evidence`.

O experimento mostra a viabilidade relatada para essa divisão de operações. O estudo reserva como trabalho futuro permitir que ambos os mecanismos modifiquem o mesmo item. Falta evidência para transferir os resultados a operações financeiras com invariantes partilhadas entre esses caminhos.

**FinKore comparison.** Prova de conceito com quatro nós lógicos em um servidor e 96 threads na carga mista. A taxa de abortos não mede perdas ou duplicidade financeira.

**Conditions, risk and counterpoints.** Quais dados podem receber gravações por ambas as classes e quais invariantes precisam ser verificadas nesse cruzamento?

<a id="rev-0171"></a>
### REV-0171 — O modelo TCC condiciona a leitura externa à permissão de commit

- **Origin:** `5d00aef0-2275-4510-a216-28bf429aefcc/FND-0001`. [Findings notebook](catalog/snapshots/48413416b7df39cefaf3d11b0fac9ae5b87198aa02d714a0876361bc7b0d972a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0174](#evd-0174).
- **Learn reuse:** `needs_more_evidence`.

O modelo diz quando uma transação pode cruzar a fronteira de entrada ou saída sem rollback especulativo. A permissão não mede entrega a uma contraparte, persistência de efeito financeiro ou recuperação de falha externa.

**FinKore comparison.** Proposta para memória compartilhada e hardware multiprocessador. O modelo experimental da §5 simula rastros de execução e inclui SPECjbb, sem medir resultados contábeis.

**Conditions, risk and counterpoints.** Qual componente fornece evidência autoritativa do efeito quando uma operação cruza a fronteira de memória e o resultado externo ainda não é conhecido?

<a id="rev-0172"></a>
### REV-0172 — A referência citada para a replicação do protótipo BpTPS descreve outro estudo

- **Origin:** `b896a4cb-6e73-41e7-8a2d-353f8659d258/FND-0001`. [Findings notebook](catalog/snapshots/64050d7260b33cfae341792c68e4a73e72d7c1b9685a6ee554a7c5923ae8131f.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0175](#evd-0175).
- **Learn reuse:** `not_recommended`.

A trilha citada não sustenta a atribuição da replicação nem transfere para o protótipo evidência de privacidade, completude ou desempenho.

**FinKore comparison.** outside_scope. A objeção é restrita à atribuição feita em §4.8.1. O desenho bibliométrico e os demais tópicos podem ser avaliados pelas respectivas fontes.

**Conditions, risk and counterpoints.** A citação indicada permite verificar a replicação alegada para o protótipo blockchain?

<a id="rev-0177"></a>
### REV-0177 — O broker do estudo pode rejeitar uma combinação de precisão e prazo

- **Origin:** `a19bc055-5012-457a-999b-c844922cb602/FND-0001`. [Findings notebook](catalog/snapshots/d5e79d26904e80c54d6aeb840082cf356cb9de4bf9ad79cd3fa68573ac848a08.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0180](#evd-0180).
- **Learn reuse:** `needs_more_evidence`.

No desenho proposto, estimar um preço e admitir o pedido são decisões distintas. O exemplo preserva a condição solicitada e deixa observar uma recusa, sem presumir que alguma estimativa tenha sido entregue.

**FinKore comparison.** Proposta SaaS de precificação de opções com arquitetura e carga sintética de CloudSim. A análise avalia tempo e tráfego para a configuração descrita, sem teste de conformidade contábil, adequação do investimento ou regras de arredondamento monetário.

**Conditions, risk and counterpoints.** Um relato desse serviço discrimina os pedidos recusados por restrição conjunta e a precisão efetivamente obtida nos pedidos processados?

<a id="rev-0179"></a>
### REV-0179 — Cenários simulados descritos não sustentam garantia de 100% de atomicidade

- **Origin:** `b83265c1-9608-4fe2-84ac-521fe6e4a386/FND-0001`. [Findings notebook](catalog/snapshots/cfd4174d0ab0e16ebdfa2183d91b05777b5c61610eaecd0a7600c5d3dd5dc579.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0182](#evd-0182).
- **Learn reuse:** `not_recommended`.

O texto permite atribuir esses números ao relato dos autores. A documentação não permite distinguir cobertura de cenários, garantia formal e êxito observado sob uma carga específica.

**FinKore comparison.** outside_scope. A avaliação é da sustentação da alegação de atomicidade na publicação. Ela não conclui que o protocolo falha nem valida comportamento financeiro, recuperação ou propriedades de um serviço real.

**Conditions, risk and counterpoints.** Que estados e condições de falha foram verificados antes de afirmar atomicidade integral?

<a id="rev-0187"></a>
### REV-0187 — A gravação em múltiplos nós deixa em aberto o estado das demais réplicas

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0001`. [Findings notebook](catalog/snapshots/84def01a0d28eb3a949c71d61a4e5df7ef23cb5846de32adb87fdc1fbba3f407.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0190](#evd-0190).
- **Learn reuse:** `not_recommended`.

Para justificar a segunda afirmação seria preciso vincular todos os membros e leitores relevantes ao critério de confirmação. A descrição em prosa deixa esse vínculo e a interpretação da durabilidade em aberto.

**FinKore comparison.** Revisão narrativa com exemplos de arquitetura financeira. O recorte não tem teste de falha delimitado nem especificação de protocolo que sustente a afirmação universal. Isso não decide as garantias de configurações concretas citadas em outras fontes.

**Conditions, risk and counterpoints.** Quais réplicas precisam tornar o registro durável antes da resposta e quais podem aceitar leituras após uma falha?

<a id="rev-0189"></a>
### REV-0189 — A atomicidade do lote depende do limite comum entre a escrita e o checkpoint

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0003`. [Findings notebook](catalog/snapshots/84def01a0d28eb3a949c71d61a4e5df7ef23cb5846de32adb87fdc1fbba3f407.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0192](#evd-0192).
- **Learn reuse:** `needs_more_evidence`.

Uma gravação de negócio confirmada e um marcador de progresso pertencem ao mesmo resultado atômico apenas sob a condição descrita. Um marcador durável em repositório separado, por si só, não prova a aplicação de todos os efeitos indicados.

**FinKore comparison.** Análise conceitual de Spring Batch e PostgreSQL com exemplo de relevância para conciliação financeira. O artigo reserva medições representativas de produção para trabalho futuro.

**Conditions, risk and counterpoints.** Quando o progresso registrado e os dados do lote são confirmados juntos?

<a id="rev-0195"></a>
### REV-0195 — A verificação de épocas opera sobre tempo discreto do modelo

- **Origin:** `a96085e3-c39c-4e00-b748-71dfd425d349/FND-0001`. [Findings notebook](catalog/snapshots/88403afa53dc5a0aa07aa7696e42d0fce251aabade40911c49bc136bd09b86fa.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0198](#evd-0198).
- **Learn reuse:** `needs_more_evidence`.

As propriedades descritas podem se referir à ordem de estados do modelo. Uma afirmação sobre tempo decorrido requer evidência que relacione esses estados ao relógio e à execução.

**FinKore comparison.** Estudo de modelagem formal PROMELA/SPIN de processamento de épocas. Rede e primitivas criptográficas também são abstraídas. O recorte não estabelece finalização de pagamentos nem reproduz comportamento de deployment.

**Conditions, risk and counterpoints.** Que relação entre estado discreto modelado e evento observado seria necessária para sustentar uma afirmação sobre prazo operacional?

<a id="rev-0196"></a>
### REV-0196 — Vivacidade plausível afirma a existência de uma continuação, não o progresso de toda execução

- **Origin:** `a96085e3-c39c-4e00-b748-71dfd425d349/FND-0002`. [Findings notebook](catalog/snapshots/88403afa53dc5a0aa07aa7696e42d0fce251aabade40911c49bc136bd09b86fa.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0199](#evd-0199).
- **Learn reuse:** `needs_more_evidence`.

Uma prova existencial de que há uma continuação admissível exclui um impasse inevitável no recorte modelado. Ela deixa em aberto se quaisquer execuções justas progridem, o tempo até o resultado e o efeito financeiro do evento finalizado.

**FinKore comparison.** outside_scope. A revisão mapeia propriedades do protocolo. A leitura não reproduziu as provas e uma propriedade de finalização não equivale a teste da implementação em produção ou garantia financeira.

**Conditions, risk and counterpoints.** A prova de vivacidade abrange todas as continuações admissíveis ou a existência de pelo menos uma?

<a id="rev-0198"></a>
### REV-0198 — A referência de consenso não mede a liquidação transfronteiriça afirmada na revisão

- **Origin:** `cca3a9d3-0d25-4c59-a5c6-0912345a218d/FND-0001`. [Findings notebook](catalog/snapshots/38dd7d73bcdb72f745f334775b5d8b831950ed4396dffe91e9962b8d27bf611b.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0201](#evd-0201).
- **Learn reuse:** `not_recommended`.

A referência citada informa sobre incentivos e condições de consenso no modelo. Para sustentar a alegação específica de tempo de liquidação transfronteiriça seriam necessárias observações que incluíssem o início do pagamento, a conclusão dos efeitos e uma comparação temporal adequada.

**FinKore comparison.** outside_scope. A constatação se restringe à relação entre a afirmação e a referência bibliográfica indicada. Não avalia a possibilidade de um arranjo específico liquidar rapidamente.

**Conditions, risk and counterpoints.** A citação indicada sustenta a redução operacional de latência de pagamentos transfronteiriços?

<a id="rev-0200"></a>
### REV-0200 — A latência de 4× no exemplo FaaSSI depende da variante e da carga

- **Origin:** `61196eca-6937-43d3-bcca-6e79ddf250bb/FND-0002`. [Findings notebook](catalog/snapshots/08286243e299ead577f470302e4f7aa6efea95f4d2b43624b825d073fdcb02f2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0203](#evd-0203).
- **Learn reuse:** `needs_more_evidence`.

O cenário reúne um nível de isolamento, um protocolo de leitura intermediário e um padrão de acesso. A diferença publicada não separa o custo de impor isolamento do custo particular dessa implementação e configuração.

**FinKore comparison.** outside_scope. A conclusão se limita ao denominador da comparação de latência na referência 34. O protótipo rodou em Grid’5000 e a comparação não testa invariantes financeiros.

**Conditions, risk and counterpoints.** Qual configuração e qual base experimental geraram a razão de latência atribuída ao isolamento por snapshot?

<a id="rev-0206"></a>
### REV-0206 — Fortalecer a consistência em execução depende do estado já acessado

- **Origin:** `9d6470a9-24b7-4288-9e4f-00705bd8756c/FND-0001`. [Findings notebook](catalog/snapshots/40ca02dadf148697ae24bdd37b1236eed1a9354f6a7226e6b44bc69f12ebc9bb.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0209](#evd-0209).
- **Learn reuse:** `needs_more_evidence`.

Uma mudança de política requer examinar quais pressupostos valem para o estado já observado. O requisito novo não prova conformidade retroativa do histórico anterior.

**FinKore comparison.** Proposta conceitual de critérios adaptáveis de consistência para objetos distribuídos em ambientes móveis. O trecho é da cópia de autoria. A edição IEEE e suas diferenças de texto permanecem por conferir, e a proposta não valida uma coordenação financeira específica.

**Conditions, risk and counterpoints.** Qual informação do estado e do histórico está disponível no ponto em que uma operação passa a exigir o critério mais forte?

<a id="rev-0238"></a>
### REV-0238 — A variante CRUD mais rápida foi ensaiada sob hipótese distinta de segurança de threads

- **Origin:** `609a0617-f272-4aa0-9c1a-834e9831af13/FND-0001`. [Findings notebook](catalog/snapshots/e9afad3c22272d2d548ad8c653c67bea6486b65b8510f0518f1fafd329dc5c05.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0241](#evd-0241).
- **Learn reuse:** `needs_more_evidence`.

A comparação temporiza a variante experimental com sua hipótese de uso. Equivalência dos efeitos concorrentes e das garantias financeiras exigiria observações de estado e falha sob condições próprias.

**FinKore comparison.** Benchmark de quatro SGBDs relacionais e três frameworks Java, incluindo fase de aquecimento JMH e perfilamento.

**Conditions, risk and counterpoints.** Um ganho de tempo após a troca do gerenciador transacional estabelece equivalência das garantias sob concorrência?

<a id="rev-0240"></a>
### REV-0240 — A prova de conceito QRBee confirma o fluxo sem integrar transações reais de cartão

- **Origin:** `89260345-0fdf-4686-a687-f034246bc37b/FND-0002`. [Findings notebook](catalog/snapshots/4920e2673ab2f50d60ef4e88931b86e1e68c016004d43d80b0a0d819d1bdad51.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0243](#evd-0243).
- **Learn reuse:** `not_recommended`.

O cenário exercita o intercâmbio QR e o caminho aplicativo–servidor, com acesso do comerciante ao servidor. A integração financeira externa permanece proposta no desenho.

**FinKore comparison.** Aplicativo QRBee para pagamento por aproximação, com cliente sem conectividade durante o pagamento e servidor acessível ao comerciante.

**Conditions, risk and counterpoints.** Um fluxo QR exercitado no protótipo demonstra transações reais de cartão confirmadas pelo serviço financeiro externo?

<a id="rev-0247"></a>
### REV-0247 — O diagrama ativo-ativo não verifica continuidade sob falhas severas

- **Origin:** `d7c93dac-9a2d-4785-b3c0-3212e9181b59/FND-0001`. [Findings notebook](catalog/snapshots/26430a73294e0c8d26ac15342b691df5e29c0915b7a8373f672ef8c704323cb4.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0250](#evd-0250).
- **Learn reuse:** `not_recommended`.

A figura documenta um padrão de arquitetura. Continuidade percebida, recuperação de estado e preservação de operações confirmadas seriam resultados separados a serem medidos.

**FinKore comparison.** outside_scope. A arquitetura e o desempenho de recuperação pertencem à implantação e a fonte não verifica obrigações regulatórias nem requisitos financeiros do FinKore.

**Conditions, risk and counterpoints.** Que observação sustenta a continuidade anunciada para a arquitetura híbrida?

<a id="rev-0262"></a>
### REV-0262 — A revisão distingue no Chiron dependência de todos os dados e início por blocos

- **Origin:** `d2d32ed6-7cfa-4447-96f2-da9e4e02d9f3/FND-0001`. [Findings notebook](catalog/snapshots/0da6b355672d5de4388e8eacc97138875c0bd5fec00bd3487d8da79ad8c2518a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0265](#evd-0265).
- **Learn reuse:** `needs_more_evidence`.

O início de uma tarefa consumidora pode anteceder a produção de toda a saída sob a política de pipeline descrita. A revisão não apresenta esse início como término do produtor nem como confirmação de uma transação.

**FinKore comparison.** outside_scope. A descrição de orquestração científica não verifica ordenação final ou atomicidade financeira.

**Conditions, risk and counterpoints.** Que condição habilita o início de uma tarefa cuja entrada depende de outra no caso descrito?

<a id="rev-0263"></a>
### REV-0263 — A prova de consultas de um banco em memória não cobre as propriedades ACID

- **Origin:** `d2d32ed6-7cfa-4447-96f2-da9e4e02d9f3/FND-0002`. [Findings notebook](catalog/snapshots/0da6b355672d5de4388e8eacc97138875c0bd5fec00bd3487d8da79ad8c2518a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0266](#evd-0266).
- **Learn reuse:** `needs_more_evidence`.

A correção da execução ou otimização de uma consulta é relativa à semântica modelada. A serialização não fornece, por esse resultado, evidência de atomicidade de transações nem de durabilidade sob falhas.

**FinKore comparison.** Protótipo verificado em Coq e Ynot com álgebra relacional e árvores B+.

**Conditions, risk and counterpoints.** Que propriedades financeiras de persistência e concorrência estão fora da prova de correção de consultas?

<a id="rev-0285"></a>
### REV-0285 — A repetição de um cálculo puro deixa em aberto os efeitos de uma operação persistente

- **Origin:** `2777358e-464a-4d9d-afb3-208d45df944d/FND-0001`. [Findings notebook](catalog/snapshots/875cee642a2e6690dd355e3d5f712a4c30485dd27211e96d58840d7780f5cc0d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0288](#evd-0288).
- **Learn reuse:** `needs_more_evidence`.

Uma tentativa repetida de computação pura pode reproduzir o mesmo valor. A propriedade de aplicar várias vezes uma ação sem efeitos adicionais depende da ação e de seu limite de observação. O argumento da seção não cobre confirmação ambígua, reenvio de uma operação com efeitos ou prevenção de um segundo registro. A leitura de uma computação pura como operação repetível permanece compatível com o recorte descrito.

**FinKore comparison.** outside_scope. A distinção conceitual não especifica política financeira de recuperação ou protocolo de coordenação.

**Conditions, risk and counterpoints.** A mesma saída em nova tentativa prova idempotência para a ação com efeito persistente?

<a id="rev-0292"></a>
### REV-0292 — O exemplo de invariante contábil do capítulo exclui falhas de comunicação

- **Origin:** `d3efca01-3f57-4836-86ab-e042f700d14c/FND-0002`. [Findings notebook](catalog/snapshots/bcecfb909f4fd2cc3abae6697de9f5476a5a903a5f74aa4b16479ba9f54bb67c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0295](#evd-0295).
- **Learn reuse:** `needs_more_evidence`.

O modelo oferece uma formulação da relação entre os dois efeitos em comunicações mediadas. O exemplo não demonstra atomicidade, recuperação após confirmação perdida ou completude de lançamentos em presença de falhas de entrega.

**FinKore comparison.** outside_scope. A evidência é de um capítulo identificado e de seu modelo ilustrativo, sem aceitação de regra de lançamentos.

**Conditions, risk and counterpoints.** A formulação do exemplo cobre as mesmas garantias sob falhas de comunicação?

## Eligibility, material facts and release

<a id="rev-0042"></a>
### REV-0042 — Where a verification check observes the action determines what it can enforce

- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0004`; [findings notebook](catalog/snapshots/d954f0784d826927ae12b7fd448b06983e3151a45ac2f289db4cbbf564b40a0d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0043](#evd-0043).
- **Learn reuse:** `needs_more_evidence`. Contextual engineering evidence from a bounded case.

The authors report offline processing of existing logs in two industrial
proofs of concept and describe a later quasi-synchronous design that can
invoke a compensating action after detecting a violation. Under that design,
the original execution may advance before the check detects a problem.
A guard at the financial operation boundary and a monitor that detects a
problem after the boundary answer different control questions.

**FinKore comparison.** `application_policy` for verification placement.
[REV-0016](#rev-0016) concerns compensation itself. [REV-0036](#rev-0036)
concerns which events a monitor can observe. The chapter adds evidence
about the operational choice between inline enforcement and later detection.
It does not supply a matching native Core operation or justify substituting
monitoring for CORE-002.3 rejection behavior.

**Conditions and continuation.** The experience reports are qualitative.
A consumer needs to identify the relevant event, the action's visible effect
boundary, evidence available to the verifier, and whether a late remedy
can restore the required outcomes.

<a id="rev-0044"></a>
### REV-0044 — Required credit signatures depend on the scope of the request

- **Origin:** `9148a915-1704-4412-988d-97b0882e6d3e/FND-0003`. [Findings notebook](catalog/snapshots/27c7260e942a13abfabd2727a71cea97163557ba88b7d0df73dd938911be96d6.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0046](#evd-0046).
- **Learn reuse:** `needs_more_evidence`. Corroboration and page-image review are pending.

The bank case used a different registration path when a request was within
branch autonomy. In the case assigned to separate resolution bodies,
the credit office followed the amount-dependent sequence and registered
the credit when the required signatures had been collected. The software
pilot concerns overdraft handling and supports a narrower claim about
integration and decision support.

**FinKore comparison.** `application_policy` context for [CORE-004.4](../../docs/coreDoc/core-doc.md#core-0044-chain-status-follows-declared-requirements-and-decisions)
and [APPROVAL-CHAIN-005/006/010](../../spec/approvals/chains.md). The case
illustrates a business process requiring collective completion. The Core
rules separately define applicable requirements, pending state and
sequential actionability under effective decisions. Those outcomes are
outside the reported evaluation.

**Conditions, risk and counterpoints.** The OCR interleaves columns. Keep
the case description separate from the overdraft pilot and from any modern
policy. The paper does not cover changed amounts after a signature, stale
facts, effective rejection or reuse of a decision.

<a id="rev-0045"></a>
### REV-0045 — External reference data is part of the rule evaluation context

- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0001`. [Findings notebook](catalog/snapshots/105788ac9b29ed80425aad086ec4e82ab4864205a9e3f56d8ce177876006d966.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0047](#evd-0047).
- **Learn reuse:** `needs_more_evidence`. The report supports a design example with unresolved proceedings equivalence.

The commercial message-validation example delegates a lookup to a
customer-supplied runtime operation. A replay could use a different code
list even with the same message and rule text. The paper describes
the integration point and one use of it.

**FinKore comparison.** `application_policy` context for [CORE-005.3](../../docs/coreDoc/core-doc.md#core-0053-evaluation-follows-declared-facts-and-context).
[Approval condition evaluation](../../spec/approvals/conditions.md) separately distinguishes unavailable
required facts from a valid determination of applicability. The paper does
not report an approval evaluation under either observation. EVD-0037
covers the same workshop report's diagnostics discussion.

**Conditions, risk and counterpoints.** The reported integration does
not identify a code-list edition, unavailable-provider outcome, or replay
test. A consumer comparison can specify the exact fact snapshot and
check explicit nonmembership and unavailable facts under the applicable policy.

<a id="rev-0047"></a>
### REV-0047 — A control breach can warrant investigation without establishing fraud

- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0003`. [Findings notebook](catalog/snapshots/105788ac9b29ed80425aad086ec4e82ab4864205a9e3f56d8ce177876006d966.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0049](#evd-0049).
- **Learn reuse:** `needs_more_evidence`. One historical case report with no independent access to its records.

The authors report that an alert led to an extended review of available
records. They describe duties that one role could perform in combination,
and changes to the profiles after the investigation. The recorded result
for the focal user was that investigators found no evidence of material
fraud.

**FinKore comparison.** `application_policy` for investigation evidence
and control design. [CORE-004.1](../../docs/coreDoc/core-doc.md#core-0041-approval-requirements-state-subject-eligibility-and-outcome)
concerns declared approval requirements. The investigated access profiles
and retrospective evidence do not demonstrate the evaluation of a particular
FinKore approval requirement. REV-0036 discusses the broader limits of
capture and coverage.

**Conditions, risk and counterpoints.** Record the alert, breached
control and conclusion as distinct observations, each with its own scope.
The case does not measure sensitivity or specificity and depends on the
integrity and coverage of the available records.

<a id="rev-0057"></a>
### REV-0057 — A verified graph path depends on how approval nodes are identified

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0001`. [Findings notebook](catalog/snapshots/a21e0a59465a0db280babdd5d64ee73b7f136a227563e0809d8923e2a7ae4a38.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0060](#evd-0060).
- **Learn reuse:** `needs_more_evidence`.

The optional path-coverage check in Appendix A, Lemma 7, concerns paths to explicitly named sensitive tools and uses nodes classified as human. A separate evidence source must establish the approval act, its actor, its subject and which graph version governed the executed path.

**FinKore comparison.** This is methodological context for assessing approval receipts in consumer software. FinKore Core's approved behavior remains defined by its own Requirements and observations.

**Conditions, risk and counterpoints.** The benchmark has 18 author-constructed workflows. Extraction heuristics, changing graph structure and actual authorization at execution time bound transfer to a financial workflow.

<a id="rev-0060"></a>
### REV-0060 — Audit exception coverage depends on the data supplied to the monitoring system

- **Origin:** `3de4abe4-4b71-47f9-b393-ec262a574f56/FND-0001`. [Findings notebook](catalog/snapshots/e87483e91b8ea97afea3365e3c5086446126fcca8e5bdf12fc1c1f253cfaf617.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0063](#evd-0063).
- **Learn reuse:** `needs_more_evidence`.

An exception count has meaning only for the business population and control observed by the particular feed. An organization can use more than one operating layer, each with a different source population.

**FinKore comparison.** The evidence supplies application-policy context for consumer audit integrations. It offers an architectural question about evidence coverage outside the FinKore history model.

**Conditions, risk and counterpoints.** This is a research agenda with illustrative cases. A financial control claim needs source population coverage and a recorded action for exceptions, including when a source becomes unavailable.

<a id="rev-0061"></a>
### REV-0061 — A preserved risk label leaves the rule behind it to be verified separately

- **Origin:** `3de4abe4-4b71-47f9-b393-ec262a574f56/FND-0002`. [Findings notebook](catalog/snapshots/e87483e91b8ea97afea3365e3c5086446126fcca8e5bdf12fc1c1f253cfaf617.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0064](#evd-0064).
- **Learn reuse:** `needs_more_evidence`.

Recomputing a digest over the same inputs can check that the presented label matches the retained digest. Re-evaluating the historical label also depends on the event facts, the policy effective at the time and, where model output influenced the result, the pertinent model and configuration. This distinction concerns the basis of an observed decision independently of how completely the stream was captured.

**FinKore comparison.** application_policy. A financial application may need to preserve the evidence for why it classified an event or allowed an action. This proposed architecture was evaluated on simulated events and does not demonstrate a valid financial decision, an independently verified policy binding or production audit coverage.

**Conditions, risk and counterpoints.** Can a reviewer recover the governing policy and model used for a preserved risk label after those rules or model inputs have changed?

<a id="rev-0072"></a>
### REV-0072 — Shorter service time can coexist with longer waits for workflow authorization

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0001`. [Findings notebook](catalog/snapshots/31317fd9136d27dc6bd0d6d1095b49b114ea8167c9ab60d7f410e294b0d8b6ab.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0075](#evd-0075).
- **Learn reuse:** `needs_more_evidence`.

Service time describes the work spent processing a case. Lead time also reflects time the case remains pending. In this case the two measures moved in opposite directions after the workflow change. Whether the added authorization step delivered the intended control would be a different observation involving the decisions and their basis.

**FinKore comparison.** application_policy. This is one administrative personnel-record process in a Dutch organization. The direct changes of roughly +79% lead time and −75% service time are separate from the simulations' +147% and −77% under the reported comparison. The observations do not isolate a universal effect of introducing an authorization step or establish financial control effectiveness.

**Conditions, risk and counterpoints.** Can the workflow show time spent awaiting authorization separately from active work, and can it identify whether the decision followed the applicable policy?

<a id="rev-0073"></a>
### REV-0073 — The published high-load progress query observes allocation for a subset of requests

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0002`. [Findings notebook](catalog/snapshots/31317fd9136d27dc6bd0d6d1095b49b114ea8167c9ab60d7f410e294b0d8b6ab.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0076](#evd-0076).
- **Learn reuse:** `needs_more_evidence`.

As written, the displayed query observes one bounded event involving the room-count-indexed requests. It leaves later-indexed requests and the Finished state outside that predicate. A statistical estimate applies to the sampled property and modeled traces. A whole-workflow terminal result would need a predicate covering the intended requests, terminal outcomes and assumptions, with the verification mode and time horizon retained.

**FinKore comparison.** application_policy. This is a distinction between modeled predicates and the scope of source-reported results. Workflow transition validity and terminal-state declarations do not supply scheduling progress or service-time bounds. No medical operations or deployed financial workflow were assessed.

**Conditions, risk and counterpoints.** Do the property’s quantified requests, observed state, time horizon and model parameters match the business outcome being reported?

<a id="rev-0086"></a>
### REV-0086 — The reported effectiveness of a control applies at its modeled task locations

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0001`. [Findings notebook](catalog/snapshots/37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0089](#evd-0089).
- **Learn reuse:** `needs_more_evidence`.

A control may be effective at the modeled locations where it runs while leaving another source of the same error to separate observation. Assessing coverage requires an explicit mapping from error sources and paths to the controls that actually examine them. The 89% estimate describes a modeled variance effect and cannot be read as the number of cases correctly processed.

**FinKore comparison.** application_policy. This is a calibrated model and computational evaluation for a revenue realization process at one company. The source does not establish that the policy ran in production, that the selected control covers all origins of a wrong-period event, or that a statistical estimate replaces a deterministic financial obligation.

**Conditions, risk and counterpoints.** Which steps can introduce the same wrong-period error, and which observed control or direct check covers each source before the accounting result is relied upon?

<a id="rev-0087"></a>
### REV-0087 — Public-sector audit interviews cover two practitioner roles and establish shared perceptions

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0002`. [Findings notebook](catalog/snapshots/37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0090](#evd-0090).
- **Learn reuse:** `needs_more_evidence`.

Including general auditors and specialist auditors exposes the analysis to perspectives from both roles. Evidence of corroboration for a specific audit output would require linking what the specialist delivered to what its recipient examined and to the underlying artifact. The available sections establish interview-based perceptions and give no basis for such engagement-level verification.

**FinKore comparison.** outside_scope. The initial explanation theory describes public-sector financial audit practice in the four study countries. The accessible article material provides no demonstrated verification of a software audit record, test of recipient-side reconstruction or result on an operational control's effectiveness.

**Conditions, risk and counterpoints.** Were receiving audit teams asked about the same engagement and specific evidence that specialists described, and did the study verify what those teams could independently establish from it?

<a id="rev-0088"></a>
### REV-0088 — Control owners' shared risk assessment and auditors' control tests have distinct evidence

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0003`. [Findings notebook](catalog/snapshots/37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0091](#evd-0091).
- **Learn reuse:** `needs_more_evidence`.

A workshop can identify who asserts that a control works and what risk it addresses. A later test adds a different observation under the auditor's procedure and sample. Linking the two preserves the source of each conclusion, while the article's account of organizational practice does not independently establish correctness of an individual invoice, receipt, or cost allocation.

**FinKore comparison.** application_policy for audit assurance and control ownership. CORE-003.1 in docs/coreDoc/core-doc.md gives context for preserving declared financial event identity and responsible actor. The study's control assessment is institutional case evidence, with audit methodology and financial verification outside that requirement.

**Conditions, risk and counterpoints.** Could a reader distinguish what operational owners attested from what an auditor examined, and recover the scope and underlying financial records for a specific finding?

<a id="rev-0089"></a>
### REV-0089 — A qualitative audit case can compare reported figures without establishing project-wide data correctness

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0004`. [Findings notebook](catalog/snapshots/37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0092](#evd-0092).
- **Learn reuse:** `needs_more_evidence`.

Three sources can corroborate an account of how audit information is used and expose differences. Agreement between an informant and a system-derived report still does not determine whether every report figure matches an independent underlying financial fact. The study can support a bounded account of observed practices, with financial accuracy or risk reduction requiring separate measurement.

**FinKore comparison.** application_policy for triangulation and the provenance of financial monitoring evidence. CORE-003.1 in docs/coreDoc/core-doc.md supplies context for distinguishing who asserted an observation and what it concerns. The case does not establish a Core requirement for audit sampling or reconciliation.

**Conditions, risk and counterpoints.** For a particular project cost or payment, which system and source record could establish correctness independently of the informant and the report derived from the same system?

<a id="rev-0092"></a>
### REV-0092 — VeriPlan checks constraints selected by the user from a translated rule set

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0001`. [Findings notebook](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0095](#evd-0095).
- **Learn reuse:** `needs_more_evidence`.

The user confirmation workflow and the model-checking result answer different questions. A validity result is scoped to the encoded plan and the rules included in its check. Completeness and fidelity of modeled constraints require evidence about the upstream representation.

**FinKore comparison.** An ablation with 12 participants and three hypothetical planning scenarios separated perceived output quality, usefulness, ease of use and satisfaction. The full system scored significantly higher than the version without the rule translator on perceived performance, usefulness and satisfaction. Suitability for an actual financial control was outside the evaluated population and outcomes.

**Conditions, risk and counterpoints.** Technical documentation and a bounded human study support the confirmation and checking distinction. The study measures perceived outcomes and the authors acknowledge a limited expressible constraint set. Authority and completeness of financial rules, outcomes of executing the plans and assurance in financial workflows remain unobserved. Which rules enter VeriPlan's formal check, and what did the user evaluation establish about that selection workflow?

<a id="rev-0096"></a>
### REV-0096 — Forecast risk metrics and recorded model decisions provide different evidence

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0005`. [Findings notebook](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0099](#evd-0099).
- **Learn reuse:** `needs_more_evidence`.

Agreement with historical return characteristics answers a dataset-specific question about a forecast, while the illustrated decision trace shows which model changes influenced an experimental result. For a financial operation, claims about the correctness of inputs, authorization and resulting state would need separately specified observations and evidence. A logged rationale is useful for tracing model construction within the experiment.

**FinKore comparison.** application_policy for evaluating agent-assisted financial analytics. The experiment concerns prediction and generation of price series. The observed outputs are distinct from a decision under FinKore’s financial contract, and this work establishes no Core obligation or proof of conformance.

**Conditions, risk and counterpoints.** Which measured differences evaluate the modeled time series, and which observed records would separately support a specific assertion about a financial operation?

<a id="rev-0099"></a>
### REV-0099 — The case reports unclear authority limits and gives no traced approval case

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0003`. [Findings notebook](catalog/snapshots/9bcfcda3d8f4e40f42e51b3a4ff8c7bfbd901e1aed46842869dc5e4bdd6ed56e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0102](#evd-0102).
- **Learn reuse:** `needs_more_evidence`.

The qualitative report identifies a local concern about how authority was documented and applied. Multiple stated collection methods leave open which sources corroborate particular results. A recorded approval, its applicable authorization limits and evidence of the resulting effect would support an assessment of an actual control decision.

**FinKore comparison.** outside_scope. The case concerns one company and describes its control environment. The article gives no independently checkable rate of unauthorized approvals, financial misstatements attributable to delegation, or evidence that software alone would resolve the reported problems.

**Conditions, risk and counterpoints.** For a sampled approval, which authority rule and actor were in effect, and which observation or record corroborated the outcome?

<a id="rev-0100"></a>
### REV-0100 — Approval workflow visibility and transaction correctness require different observations

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0004`. [Findings notebook](catalog/snapshots/9bcfcda3d8f4e40f42e51b3a4ff8c7bfbd901e1aed46842869dc5e4bdd6ed56e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0103](#evd-0103).
- **Learn reuse:** `needs_more_evidence`.

A timestamp and actor record can show that a step took place and help explain a delay. Correctness of the entry depends on comparing its actual financial fields with the authoritative evidence and the applicable rule. The observed staff encounters and policy documents are evidence about how controls were used in these units.

**FinKore comparison.** application_policy for assessing workflow operation. An application can investigate timing and authorization alongside separate evidence for the economic content of an entry. The case does not establish a FinKore rule for local approval design or correctness of particular postings.

**Conditions, risk and counterpoints.** For a sampled journal entry, how can the reviewer recover the sequence of approvals, the responsible actors, and the independent source used to verify what was posted?

<a id="rev-0112"></a>
### REV-0112 — Claiming a case grouped its manual work while automatic progress remained less visible

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0002`. [Findings notebook](catalog/snapshots/113db0fb7422cb1998cb2d9454765000fad2c5541dbac0a818d175eaa969fb78.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0115](#evd-0115).
- **Learn reuse:** `needs_more_evidence`.

The case shows how assignment can preserve ownership of manual work across steps, alongside a distinct information need about automatic step outcomes. Case ownership alone gives insufficient evidence to determine the status of an automated action or its external financial effect.

**FinKore comparison.** outside_scope. These are reported work practices in the two historical banking projects. They provide no specified behavior for competing claims, identity-based approval, rollback, or authoritative financial settlement.

**Conditions, risk and counterpoints.** What information available to the worker corroborates the state of both manual and automatic activities for the particular case?

<a id="rev-0125"></a>
### REV-0125 — The reimbursement example counts 117 process variants and 17 conventional role models

- **Origin:** `60acb552-f281-4357-a283-80f2ab37f634/FND-0001`. [Findings notebook](catalog/snapshots/94f864510c20c9bbddaf41cdc95d1510f4c68d3aa60642dbf6b2400fac41befc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0128](#evd-0128).
- **Learn reuse:** `needs_more_evidence`.

The source's task is to represent variants with fewer definitions. Counts of variants and definitions give evidence about representation size, while preservation of each approval constraint requires separate evidence.

**FinKore comparison.** Illustrative reimbursement model for a single enterprise. Page 1217 is accessible. The later figures and proposed model results were unavailable in this review, leaving the comparative reduction and any runtime policy assurance unverified.

**Conditions, risk and counterpoints.** What kinds of variation are counted in the case, and what does the documented baseline establish?

<a id="rev-0141"></a>
### REV-0141 — The ERP case reports operational outcomes and describes approval controls separately

- **Origin:** `f0876be1-bcb2-4387-becd-edbef4389d35/FND-0001`. [Findings notebook](catalog/snapshots/36fe1092fe4b45486c0e8ae6cf6cde7da96aa15d97a206b41ac7498ef153bf78.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0144](#evd-0144).
- **Learn reuse:** `needs_more_evidence`.

The reported operating outcomes concern costs and processing time. They establish neither that a specific control caused the reported changes nor that its authorization or integrity checks operated effectively.

**FinKore comparison.** Illustration from one joint-venture enterprise in China with no identified comparison periods or independently documented outcomes in the inspected sections. The reported numbers have not been independently reanalyzed or attributed to a specific ERP control.

**Conditions, risk and counterpoints.** Which outcomes does the adoption example report, and which proposed control behaviors remain unobserved?

<a id="rev-0160"></a>
### REV-0160 — A proposta grava mudanças de configuração depois da aprovação

- **Origin:** `43333beb-0d0a-47ed-8c59-6b687d1f1854/FND-0002`. [Findings notebook](catalog/snapshots/eabfeed2ccfb83954261be2cced3f419c6b781a983b0ec3f89ec8d1b3cf1c82f.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0163](#evd-0163).
- **Learn reuse:** `needs_more_evidence`.

O modelo distingue preservação dos registros presentes e cobertura de todas as solicitações. Um auditor que precise observar recusas ou tentativas pendentes teria de examinar a fonte desses eventos e como eles são ligados aos registros aprovados.

**FinKore comparison.** Modelo conceitual para configurações de infraestrutura em nuvem, informado por revisão de literatura. O texto apresenta ganhos previstos e não mede a cobertura ou a correção de registros financeiros.

**Conditions, risk and counterpoints.** Que observação permite contar solicitações recebidas, aprovadas, rejeitadas e remetidas para correção na mesma população?

<a id="rev-0173"></a>
### REV-0173 — As fontes citadas sobre Clara não documentam eficácia medida em auditorias de robo-advisory

- **Origin:** `b896a4cb-6e73-41e7-8a2d-353f8659d258/FND-0002`. [Findings notebook](catalog/snapshots/64050d7260b33cfae341792c68e4a73e72d7c1b9685a6ee554a7c5923ae8131f.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0176](#evd-0176).
- **Learn reuse:** `not_recommended`.

As páginas confirmam que a plataforma e certas funcionalidades foram anunciadas. Elas não sustentam usar o exemplo como demonstração empírica de efeito em auditoria de um robo-advisor.

**FinKore comparison.** Capítulo didático com exemplos e exercícios. A comparação se refere apenas às fontes vinculadas no capítulo, e não a eventual evidência externa de outras auditorias.

**Conditions, risk and counterpoints.** Quais auditorias, métricas e resultados independentes comprovariam a efetividade específica do sistema?

<a id="rev-0176"></a>
### REV-0176 — A prova de término no modelo UniSUF inclui a interrupção por vencimento

- **Origin:** `c917f500-b70f-4f21-9036-5e64c925c436/FND-0001`. [Findings notebook](catalog/snapshots/f472cb8cd63a6a362ed974f7f8fa944cf14314bf4ee479896b9727f418602518.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0179](#evd-0179).
- **Learn reuse:** `needs_more_evidence`.

Uma propriedade de término que inclui expiração pode assegurar que a execução cesse sem oferecer garantia de que o efeito da atualização foi concluído. A definição do estado terminal determina a interpretação da prova.

**FinKore comparison.** outside_scope. A conclusão refere-se ao manuscrito aceito e ao modelo automotivo. O pós-estado de relatórios de instalação e logs ficou fora da modelagem e o trabalho não mede operação em produção ou conformidade financeira.

**Conditions, risk and counterpoints.** Quais resultados contam como término no modelo e qual mecanismo assegura esse término?

<a id="rev-0244"></a>
### REV-0244 — A proposta de cache distingue regras, perfis e pontuações pela necessidade de atualização

- **Origin:** `74b14374-ea50-4db1-bc3e-5e49e111a455/FND-0002`. [Findings notebook](catalog/snapshots/ea29a5d1d9273ca5bc0cd4966fcd29bbf0c405734a23865b293c05d752fd71c0.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0247](#evd-0247).
- **Learn reuse:** `needs_more_evidence`.

Trata-se de um cuidado de projeto dependente da categoria de dado. A fonte não estabelece intervalos numéricos, uma configuração ensaiada nem a frequência real de erros.

**FinKore comparison.** outside_scope. A discussão de arquitetura não estabelece os requisitos de conformidade de uma aplicação ou do FinKore Core.

**Conditions, risk and counterpoints.** Como distinguir eficiência de processamento da atualidade dos dados em decisões automatizadas?

<a id="rev-0248"></a>
### REV-0248 — Uma mudança material na plataforma encerra a validade dos perfis dependentes na proposta

- **Origin:** `cab57e0b-a182-414b-b7f8-05d4890c73b6/FND-0001`. [Findings notebook](catalog/snapshots/d8c53eebde75ea0d1fc35767d03c5e3633b5aae14c45ae5a5bc9ae0351dfc02d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0251](#evd-0251).
- **Learn reuse:** `needs_more_evidence`.

A evidência reaproveitada de uma plataforma tem uma dependência explicitável. A validade do perfil subordinado depende de a plataforma evidenciada continuar dentro das condições declaradas.

**FinKore comparison.** Proposta conceitual de assurance em preprint. O texto reconhece risco residual entre observações e não demonstra cobertura dos gatilhos em uma implantação real.

**Conditions, risk and counterpoints.** Quais mudanças observáveis invalidariam simultaneamente evidência de base e evidência que dela depende?

<a id="rev-0270"></a>
### REV-0270 — O protótipo da clínica descreve atribuição de exclusões e aprovação de relatórios no projeto

- **Origin:** `a6a8e376-593b-4982-93d6-de4530fa7692/FND-0001`. [Findings notebook](catalog/snapshots/3821d9aeef965c0c1106a9cba8f67d6647417b45042b142ba8a3b1665dcac5f2.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0273](#evd-0273).
- **Learn reuse:** `needs_more_evidence`.

O modelo distingue atribuição de ações sobre transações e aprovação de um relatório por papel. A afirmação de que toda ação fica documentada carece de observações de execução, casos de teste ou trilhas apresentadas. A descrição também não estabelece atomicidade, retenção de valores anteriores ou resultado contábil de uma exclusão.

**FinKore comparison.** outside_scope. Projeto e interface de um sistema local de uma clínica, sem comportamento financeiro aceito.

**Conditions, risk and counterpoints.** Que atributos o esquema descrito liga ao usuário e qual evidência sustenta sua cobertura?

<a id="rev-0278"></a>
### REV-0278 — A arquitetura discutida atribui pontuação, conformidade e autorização a funções distintas

- **Origin:** `9dfa4c0a-701d-4c85-a1a5-132c24503ce9/FND-0001`. [Findings notebook](catalog/snapshots/8e7251d9bdbfe958d8d963d7d5a73b4ddf4465ca9c0ae8dea02e8d53a2dc9328.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0281](#evd-0281).
- **Learn reuse:** `needs_more_evidence`.

Uma classificação de risco pode ser entrada para a decisão. A evidência de conformidade e da decisão autorizada precisa ser atribuída aos controles que as verificam.

**FinKore comparison.** Discussão arquitetural e de governança em revisão; os papéis foram recuperados como desenho, sem avaliação independente de acerto ou eficácia operacional.

**Conditions, risk and counterpoints.** Que observação comprovaria o vínculo entre a pontuação calculada, a verificação de conformidade e a autorização realmente emitida?

<a id="rev-0283"></a>
### REV-0283 — A codificação distingue risco potencial de acesso de problema de integridade relatado

- **Origin:** `f5655443-fa8e-4bcd-aa89-cbfae9e64dde/FND-0001`. [Findings notebook](catalog/snapshots/d487c4e7d7c66807ec54826568a6138986b439a275bb14b78fdb4d12db0c339f.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0286](#evd-0286).
- **Learn reuse:** `needs_more_evidence`.

A variável observa a categoria da divulgação. É necessário considerar a cobertura documental para interpretar a ausência dessa categoria como evidência.

**FinKore comparison.** Estudo observacional em divulgações de controles e previsões gerenciais. O trecho delimita a distinção de codificação; não confirma a inexistência de problemas não divulgados nem valida um mecanismo operacional.

**Conditions, risk and counterpoints.** Que fato observável distingue exposição do dado de um problema de integridade ocorrido e registrado?

<a id="rev-0299"></a>
### REV-0299 — A correspondência de compra gera comprovante antes da certificação da liberação

- **Origin:** `eaa8cf5b-8c5f-419a-841e-07e8316eb3de/FND-0001`. [Findings notebook](catalog/snapshots/2ff837a51573baa093658deee5c928096ba463bfc27bb0cf8bbffaa89f7fc98c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0302](#evd-0302).
- **Learn reuse:** `needs_more_evidence`.

A fórmula relaciona os valores apresentados ao verificador, enquanto o comprovante agrupa documentos e trilha de decisão. A certificação descrita é um passo posterior. O texto não demonstra integridade do pacote ou controle do total acumulado de valores já certificados e liquidados em execução observada.

**FinKore comparison.** outside_scope. A regra descrita corresponde a uma proposta de fluxo local e não aceita requisitos de pagamento.

**Conditions, risk and counterpoints.** No modelo publicado, que estado do fluxo é alcançado quando os três documentos correspondem?

## History, source authority and external effects

<a id="rev-0043"></a>
### REV-0043 — Payload retention and retained integrity evidence are separate design choices

- **Origins:** `9148a915-1704-4412-988d-97b0882e6d3e/FND-0001` and `9148a915-1704-4412-988d-97b0882e6d3e/FND-0002`. [Findings notebook](catalog/snapshots/27c7260e942a13abfabd2727a71cea97163557ba88b7d0df73dd938911be96d6.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0044](#evd-0044) and [EVD-0045](#evd-0045).
- **Learn reuse:** `needs_more_evidence`. Context on payload placement and comparison scope.

Regueiro and colleagues retain owner-supplied data in the ledger and
provide a view of prior updates. Their prototype omits deletion of recorded
data. Oakley and colleagues keep the detailed changelog in an institutional
store and retain hashes with metadata separately. Their prototype compares
available changelog entries with the retained hashes.

**FinKore comparison.** `application_policy` context for [CORE-003.4](../../docs/coreDoc/core-doc.md#core-0034-redaction-preserves-evidence-of-history)
and [Audit Redaction](../../spec/audit/redaction.md). Core's successful
redaction preserves the committed source, returns a protected
representation and appends an evidence event. The studied systems answer
where details and integrity evidence can reside. The reported tests leave
open policy authorization, distinguishable redaction and preservation of
protected provenance after redaction.

**Conditions, risk and counterpoints.** A digest requires access to the
corresponding original content for recomputation. Event identity and
provenance need their own comparison when content is withheld. The claimed
completeness of the changelog requires separate coverage of the producer,
as discussed in [REV-0036](allFindings.md#rev-0036). No regulated deployment or legal
retention conclusion follows from either prototype.

<a id="rev-0050"></a>
### REV-0050 — The preserved abstract predates a withdrawal notice

- **Origin:** `f0c88fb7-c48d-44f4-a8d8-d230bfabae5e/FND-0001`. [Findings notebook](catalog/snapshots/5d1bf6daef17203204a0d736722598165db94a7cce22955bcc6402888328618e.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0053](#evd-0053).
- **Learn reuse:** `not_recommended`.

The withdrawal notice changes the evidence disposition of the historical abstract. Its performance claims should not be used as evidence for the design or fraud-scoring result.

**FinKore comparison.** Evidence governance and source currency. The withdrawal record does not support a Core rule or a technical result.

**Conditions, risk and counterpoints.** The notice does not specify which methods or findings were affected. A new review requires a separately identified source and an independent inspection of its results.

<a id="rev-0051"></a>
### REV-0051 — A parallel settlement record has a different evidentiary scope from asset movement

- **Origin:** `f0c88fb7-c48d-44f4-a8d8-d230bfabae5e/FND-0002`. [Findings notebook](catalog/snapshots/5d1bf6daef17203204a0d736722598165db94a7cce22955bcc6402888328618e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0054](#evd-0054).
- **Learn reuse:** `needs_more_evidence`.

In a parallel deployment the new record can capture an observed workload while the existing infrastructure retains authority and executes movement. A project benefit asserted by the review requires separate evidence of the system, dates and event that fulfilled the obligation. This does not adjudicate later implementations.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. Clearing and settlement are outside the current foundation contract. The finding is a distinction between the visibility of an observation, an authoritative effect and deployment status.

**Conditions, risk and counterpoints.** Which operating system and record prove completion for the relevant dated production interval, including disagreements between contemporaneous records?

<a id="rev-0052"></a>
### REV-0052 — A cash withdrawal investigation can compare physical cash and journal evidence

- **Origin:** `51f4eb29-9413-4641-ac94-4754707b87f3/FND-0001`. [Findings notebook](catalog/snapshots/235811d207056f29728f9649aab5926dc6d9b482b7703ec51fd6a0e4e9812e38.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0055](#evd-0055).
- **Learn reuse:** `needs_more_evidence`.

A posting or a terminal record leaves the state of physical delivery open. The reported controls use distinct observations to resolve that discrepancy before choosing an accounting correction.

**FinKore comparison.** Deferred cash reconciliation and settlement. This behavior is not currently defined by FinKore Core. CORE-003.3 describes preserving the original relationship, without prescribing these banking effects.

**Conditions, risk and counterpoints.** Single-branch descriptive study with no controlled failed-transaction cohort, outcome accuracy or delivery-failure rate. Which evidence identifies the same withdrawal and movement in each record?

<a id="rev-0053"></a>
### REV-0053 — Operational process logs need economic context for accounting use

- **Origin:** `51f4eb29-9413-4641-ac94-4754707b87f3/FND-0002`. [Findings notebook](catalog/snapshots/235811d207056f29728f9649aab5926dc6d9b482b7703ec51fd6a0e4e9812e38.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0056](#evd-0056).
- **Learn reuse:** `needs_more_evidence`.

A workflow log can help identify the situation to evaluate. An accounting observation should also locate the governing recognition policy and facts such as resource consumption, amount and reporting period. A logged task or elapsed transition can be meaningful process evidence even when its financial consequence remains unevaluated.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. Translating process observations into posting and recognition is application design outside current Core. The distinction does not endorse a BPMS architecture or map an operational log to a Core Audit event.

**Conditions, risk and counterpoints.** Can the same operational state be observed when recognized costs differ or remain unresolved, and which authoritative observations distinguish those cases?

<a id="rev-0058"></a>
### REV-0058 — Reproducibility signatures answer different questions depending on the included facts

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0002`. [Findings notebook](catalog/snapshots/a21e0a59465a0db280babdd5d64ee73b7f136a227563e0809d8923e2a7ae4a38.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0061](#evd-0061).
- **Learn reuse:** `needs_more_evidence`.

A digest is evidence about the fields and comparison rule used to calculate it. A result-level comparison can agree while stronger evidence about the computation or its environment differs.

**FinKore comparison.** This is context for provenance of consumer conformance results. Approximate scientific signal comparisons do not supply Money equality semantics.

**Conditions, risk and counterpoints.** The findings are based on the partial reading of the separately identified author manuscript and its small scientific demonstration. The same historical session consulted only the journal abstract. Matching digests establish neither financial rule coverage nor the authenticity of unobserved evidence.

<a id="rev-0076"></a>
### REV-0076 — Laboratory results need a separate link to the delivered executable and operating configuration

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0005`. [Findings notebook](catalog/snapshots/31317fd9136d27dc6bd0d6d1095b49b114ea8167c9ab60d7f410e294b0d8b6ab.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0079](#evd-0079).
- **Learn reuse:** `needs_more_evidence`.

A result supports a tested behavior for the available build and environment. Asserting that result for a deployment also depends on the relationship between the tested artifact and the delivered executable, and evidence about material configuration and integration differences. The report locates these checks at different phases.

**FinKore comparison.** application_policy. The Relationship with specifications section of docs/coreDoc/core-doc.md separates normative requirements from portable acceptance evidence. The NIST report describes a broader software assurance process; FinKore's published vectors do not by themselves establish deployment identity or site acceptance.

**Conditions, risk and counterpoints.** What receipt ties the selected financial observations to the delivered binary or image, its operational configuration, and any dependencies that differed in the test environment?

<a id="rev-0102"></a>
### REV-0102 — The publisher retracted the university financial accounting study

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0001`. [Findings notebook](catalog/snapshots/78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0105](#evd-0105).
- **Learn reuse:** `not_recommended`.

The original identity and earlier assessment are retained for provenance. The retraction changes whether its claimed accounting-system effectiveness can be used as evidence in the campaign.

**FinKore comparison.** outside_scope. The notice supports a source-use decision. It supplies no tests of a FinKore operation or of the article’s claimed financial effects.

**Conditions, risk and counterpoints.** An independent study with identified accounting outcomes would need its own evidence record. The notice identifies no finding about the author’s awareness or participation.

<a id="rev-0108"></a>
### REV-0108 — NIST's historical monitoring guide separates control test transactions from live accounting effects

- **Origin:** `4b519e4e-c326-45af-934f-43175216ee48/FND-0001`. [Findings notebook](catalog/snapshots/2c1bd29a63009481ea8872ca5ff9f7fa337a960e552725a6face4827b3666c6c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0111](#evd-0111).
- **Learn reuse:** `needs_more_evidence`.

In the proposed facility, exercising representative processing and keeping the test-origin data outside live financial records are separately observable properties. The proposal distinguishes comparison of the test result from assurance that reporting and application boundaries preserve real accounting data.

**FinKore comparison.** Appendix C of a 1996 manager's guide describes a proposed way to evaluate monitoring tools and system controls. Its examples concern selected transactions in a particular facility with access and data separation safeguards. They provide no measured coverage or success rate and carry historical guidance authority.

**Conditions, risk and counterpoints.** How does the proposed facility preserve test fidelity and protect live accounting records, reporting and downstream applications?

<a id="rev-0109"></a>
### REV-0109 — Auditors reported rejecting some government accounting records they could not corroborate

- **Origin:** `4b519e4e-c326-45af-934f-43175216ee48/FND-0002`. [Findings notebook](catalog/snapshots/2c1bd29a63009481ea8872ca5ff9f7fa337a960e552725a6face4827b3666c6c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0112](#evd-0112).
- **Learn reuse:** `needs_more_evidence`.

A report can be available in the accounting system while the auditor lacks adequate evidence of provenance or agreement with independent inputs. This case documents different evidentiary situations in particular audits. Estimating coverage or control effectiveness would require enumerating the records that should have been produced and reporting what was examined and corroborated.

**FinKore comparison.** outside_scope. The findings concern a qualitative historical study of Botswana's Government Accounting and Budgeting System. They give no checked error rate, independent verification of each account or transaction, or demonstrated outcome from applying the proposed framework.

**Conditions, risk and counterpoints.** Which independent input or process records corroborate the audited outputs, and which expected records fall outside that comparison?

<a id="rev-0114"></a>
### REV-0114 — The chapter treats event-log construction as part of the external auditor's evidence review

- **Origin:** `ba694547-7d43-4d40-b52c-5fe02876fb1c/FND-0001`. [Findings notebook](catalog/snapshots/950f0ee1fc4a18a4cdc90cc17965cc97ed0a78b24ebe9a6619ee8b1b3913816b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0117](#evd-0117).
- **Learn reuse:** `needs_more_evidence`.

Every log-based count and conformance result depends on the records selected and linked before analysis. An external reviewer needs evidence about those steps to determine which events and cases the analysis could cover and what conclusions the output supports.

**FinKore comparison.** outside_scope. The claim is methodological guidance in one chapter of an edited book. The examples illustrate audit techniques and do not establish completeness for an actual financial integration or authorize a FinKore requirement.

**Conditions, risk and counterpoints.** Which independent records establish the population of expected events, and which of those events were retained by the extraction and join rules?

<a id="rev-0118"></a>
### REV-0118 — Nextflow prototype checks validity at task boundaries and leaves global monitoring outside those checks

- **Origin:** `62f0d216-d56e-48a3-9681-ce708e1323c9/FND-0001`. [Findings notebook](catalog/snapshots/475980120ac6063bf4a8d956779db4b83f4d5c78e12b1afe3ab3704216cff27d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0121](#evd-0121).
- **Learn reuse:** `needs_more_evidence`.

A passing task check supplies evidence about its selected inputs, outputs or node at the configured execution point. Whole-workflow lineage or continuous conditions would require observations beyond that task-level result.

**FinKore comparison.** The article illustrates a proof of concept in scientific data-analysis workflows. Its §6 discussion of validating provenance graph properties is conceptually separate from the task contract prototype. The case scope and runtime figures establish neither financial-data correctness nor portability without the relevant checks.

**Conditions, risk and counterpoints.** Which validity claims can the prototype evaluate at the task boundary, and which depend on evidence beyond that boundary?

<a id="rev-0119"></a>
### REV-0119 — Published workflow examples can contain substitutes for original inputs

- **Origin:** `62f0d216-d56e-48a3-9681-ce708e1323c9/FND-0002`. [Findings notebook](catalog/snapshots/475980120ac6063bf4a8d956779db4b83f4d5c78e12b1afe3ab3704216cff27d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0122](#evd-0122).
- **Learn reuse:** `needs_more_evidence`.

A published workflow can expose data dependencies and demonstrate how cases are executed using available inputs. Reproducing the original run requires identifying the specific alternatives, original and replacement inputs and model configuration. The paper does not report comparison of the outputs of the original and modified inputs.

**FinKore comparison.** outside_scope. The examples concern energy-system simulation and optimization. They provide no independent financial data lineage, transaction completeness or runtime assurance.

**Conditions, risk and counterpoints.** For the published run in question, which input values and source artifacts were original, which were substituted, and what outcome was checked against the original run?

<a id="rev-0132"></a>
### REV-0132 — The proposed transaction proof example hides counterparties and amounts from the verifier

- **Origin:** `11fb56c9-958e-44c9-a776-9b0ed3b5b0ef/FND-0001`. [Findings notebook](catalog/snapshots/cc06467dd404c24a4922ab3602f1c5ce1b6e9d67725bc343ada31ceedb73e524.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0135](#evd-0135).
- **Learn reuse:** `needs_more_evidence`.

The verification claim is scoped to the encoded predicate. A receipt for that claim gives a different observation from access to the underlying facts needed for an audit of parties, amounts or transaction coverage.

**FinKore comparison.** A design illustration in the publisher-indexed introduction of a 2018 transaction-processing proposal. The detailed semantics of 'valid', the proof inputs and performance conditions remain outside the excerpt reviewed. The finding preserves the stated visibility example, with production audit adequacy unobserved.

**Conditions, risk and counterpoints.** What information can the verifier check by proof in the example, and which details does the example withhold?

<a id="rev-0140"></a>
### REV-0140 — Shared transaction authentication alone does not establish accounting validity

- **Origin:** `39fbeaa7-221f-4ba1-9539-e5671ebe3b5b/FND-0002`. [Findings notebook](catalog/snapshots/8c6ba044adb676c0b4de7d5a88f627f68ad4cf57a58295fe9c4dc821f5dbd2cf.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0143](#evd-0143).
- **Learn reuse:** `not_recommended`.

The source does not support relying on a shared transaction record alone to validate the correctness, recognition or amount of payment in accounting. The cited argument and authors’ explicit absence of empirical testing limit the result to a conceptual distinction.

**FinKore comparison.** The article compiles potential applications and obstacles. Its conclusion discloses the absence of actual-data testing, a case study and a questionnaire. The critique of sufficiency is reported from previous literature.

**Conditions, risk and counterpoints.** What independent facts and approved accounting treatment would verify that the authenticated payment belongs in the relevant ledger and reporting period?

<a id="rev-0151"></a>
### REV-0151 — Reported violation-detection percentages use a different denominator from the SME count

- **Origin:** `8cc5b338-6124-4d01-852b-e721ffba0d1d/FND-0001`. [Findings notebook](catalog/snapshots/c9c5aef3473964ffa3aca163dd83319fcdf4d2d732c7aa846c0517f1bbaa3aff.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0154](#evd-0154).
- **Learn reuse:** `needs_more_evidence`.

The reported metric is coverage of violations in the described test. It provides a historical detection claim with a limited scope and leaves overall classification performance and financial reporting assurance open.

**FinKore comparison.** The 100 denotes organizations in the authors’ account. The reviewed method and results give no enumerated labelled violation total, false-alert count or independent ground-truth protocol. The 25-point difference should retain the two original denominators as described, without assuming one violation per SME.

**Conditions, risk and counterpoints.** How many labelled violations and compliant transactions were evaluated, how were labels independently adjudicated, and how were alerts counted across both methods?

<a id="rev-0204"></a>
### REV-0204 — A edição datada de 2022 inclui estudos de 2023 e 2024 em sua meta-análise

- **Origin:** `2d78e3bb-77ec-4c7d-9b78-e418324eb9e4/FND-0001`. [Findings notebook](catalog/snapshots/04dc9eb3ded51f5d584d489fcd70e80b540605a65bd46bba4110b0a856a64880.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0207](#evd-0207).
- **Learn reuse:** `not_recommended`.

A data registrada e o corpus documentado não sustentam atribuir a síntese e seus efeitos ao estado da literatura em 2022. A versão que produziu as estimativas e a cronologia da inclusão precisam ser verificadas.

**FinKore comparison.** Estudo apresenta uma meta-análise de reengenharia de processos sobre precisão e eficiência de reporte. Uma possível revisão posterior não foi estabelecida pelas representações examinadas.

**Conditions, risk and counterpoints.** Os estudos incluídos podem ser localizados no período documentado de aceitação e publicação?

<a id="rev-0216"></a>
### REV-0216 — Um fluxo de dados financeiros pode atravessar regimes setoriais e gerais

- **Origin:** `e63f11c4-fc5d-4dca-ae59-b3c920640ac3/FND-0002`. [Findings notebook](catalog/snapshots/9535ceb8040f717275e401d18f406bcc53641575c3d62d910784010c23185b2a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0219](#evd-0219).
- **Learn reuse:** `needs_more_evidence`.

Para descrever uma política de dados num sistema financeiro, a natureza do dado e a etapa do fluxo importam junto com o domínio financeiro. O capítulo oferece uma classificação comparativa para formular a questão regulatória.

**FinKore comparison.** outside_scope. A comparação é histórica e conceitual. Ela não confirma vigência atual, nem determina obrigação universal de residência, retenção ou disponibilização para FinKore.

**Conditions, risk and counterpoints.** Que conjuntos de obrigações podem incidir sobre o mesmo fluxo de dados financeiros em uma análise jurisdicional?

<a id="rev-0225"></a>
### REV-0225 — A prova de integridade do arquivo T-ETL começa no compromisso de ingestão

- **Origin:** `a8f92536-b5e8-4cc1-ada5-5fc5d60364a0/FND-0001`. [Findings notebook](catalog/snapshots/658426e6c114d5d51c2c908a9d4a2069ee1dc7eae7a014564979de2997ada371.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0228](#evd-0228).
- **Learn reuse:** `needs_more_evidence`.

Uma correspondência é evidência de conservação a partir do compromisso registrado, sob as premissas usuais do hash e da custódia da referência. A população de origem, a exatidão do conteúdo originalmente registrado e o funcionamento dos controles exigem evidência adicional.

**FinKore comparison.** outside_scope. A proposta técnica e a ilustração não verificam uma implantação nem interpretam a legislação aplicável ao FinKore.

**Conditions, risk and counterpoints.** Que parte da integridade dos dados é determinada ao verificar uma versão arquivada de um conjunto de dados?

<a id="rev-0228"></a>
### REV-0228 — A regressão de prontidão financeira não se reconstitui a partir da correlação e do modelo descritos

- **Origin:** `cd8de429-77cb-4dc9-b801-b66adb5ecf1f/FND-0003`. [Findings notebook](catalog/snapshots/0c90c7b8761d027c6e3324e8ee2b49270ab5eb867224bf05c53b9a2461047085.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0231](#evd-0231).
- **Learn reuse:** `not_recommended`.

Em regressão ordinária de um preditor com intercepto, usando as mesmas observações, o R² coincide com o quadrado da correlação. Sem outra amostra ou especificação documentada, a magnitude reportada não é reconstruível a partir das tabelas. Os desfechos são escores de questionário.

**FinKore comparison.** Estudo transversal com amostragem intencional de profissionais em organizações usuárias de ERP. A verificação é algébrica, sem base individual ou reexecução do modelo.

**Conditions, risk and counterpoints.** As tabelas de correlação e regressão permitem reconstruir a variância explicada pelo modelo de um preditor publicado?

<a id="rev-0284"></a>
### REV-0284 — A fonte citada para práticas de firmas de auditoria examinou um modelo de auditoria de software

- **Origin:** `f5655443-fa8e-4bcd-aa89-cbfae9e64dde/FND-0002`. [Findings notebook](catalog/snapshots/d487c4e7d7c66807ec54826568a6138986b439a275bb14b78fdb4d12db0c339f.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0287](#evd-0287).
- **Learn reuse:** `not_recommended`.

O caso demonstra o alcance da avaliação descrita na fonte, centrada em opiniões de especialistas sobre software. A citação não confirma experimentos de auditoria financeira nas firmas referidas nem redução observada do custo de auditoria financeira.

**FinKore comparison.** Conferência entre uma revisão de controle interno e o estudo de caso que ela cita.

**Conditions, risk and counterpoints.** A citação indicada documenta diretamente o uso e o efeito financeiro do controle nas firmas mencionadas?

<a id="rev-0287"></a>
### REV-0287 — A métrica de detecção em PaySim tem fonte distinta da finalidade medida na cadeia

- **Origin:** `ae1c4e51-95ba-4f15-b521-50cf3be71f86/FND-0001`. [Findings notebook](catalog/snapshots/09b99e08e1f435d9f76cdd8ae573f50cda659ebadac276c4bc2f454bc70af32b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0290](#evd-0290).
- **Learn reuse:** `needs_more_evidence`.

O desfecho de classificação depende do conjunto rotulado, enquanto a finalidade da camada diz respeito ao protocolo no ambiente descrito. A equivalência a resultado econômico exige evidência própria ligada à transação observada.

**FinKore comparison.** Estudo de arquitetura com resultados relatados por camada e corpora públicos. Não foi conferida execução independente dos experimentos ou observação de liquidação em produção.

**Conditions, risk and counterpoints.** Que identificadores e estados permitiriam vincular uma classificação e o evento final do protocolo a um mesmo resultado financeiro observável?

<a id="rev-0298"></a>
### REV-0298 — A revisão distingue interoperabilidade de mensagens, liquidação e conciliação

- **Origin:** `bd02d522-c765-4a10-bbe0-d80fe6520505/FND-0001`. [Findings notebook](catalog/snapshots/52fd11ae6a3ca435c8f3546692ca94c192b32a611a0cde52a5962fc12f2a4f6b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0301](#evd-0301).
- **Learn reuse:** `needs_more_evidence`.

A confirmação de compatibilidade de formato ou transporte cobre uma parte da integração. Verificar liquidação e conciliação exige observar seus próprios eventos e estados.

**FinKore comparison.** Discussão de arquitetura e revisão de fontes. A passagem não prova que uma combinação de serviços preserve valores e estados sob falha.

**Conditions, risk and counterpoints.** Quais eventos e estados de cada fronteira precisam ser observados para distinguir mensagens interoperáveis de uma liquidação conciliada?

<a id="rev-0307"></a>
### REV-0307 — A estimativa em segundos não sustenta a generalização para a liquidação entre prestadores

- **Origin:** `317f3b2f-f34c-453b-88f8-2c7a20a2d61d/FND-0001`. [Findings notebook](catalog/snapshots/cea65c9ee5cb4d2ae95b12eb5d67e98c51f6a2d756183f302efccebfb48b06be.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0310](#evd-0310).
- **Learn reuse:** `not_recommended`.

Para comparar evidência, é necessário nomear o evento cronometrado. A generalização temporal da primeira passagem não pode ser aplicada à liquidação interinstitucional de todos os sistemas rápidos.

**FinKore comparison.** outside_scope. A distinção histórica é arquitetura de pagamentos, sem fixar comportamento de liquidação do Core.

**Conditions, risk and counterpoints.** No panorama, a disponibilidade rápida ao beneficiário implica liquidação entre prestadores no mesmo intervalo?

<a id="rev-0308"></a>
### REV-0308 — A cobertura de 100% citada tem como unidade os arquivos de dados do período

- **Origin:** `11b970be-fea1-4130-bc97-c20d89c59f54/FND-0001`. [Findings notebook](catalog/snapshots/9f01e81b376424f689dbe8b98d66d8ceaa3b770531530bf27d10f9dd25868519.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0311](#evd-0311).
- **Learn reuse:** `needs_more_evidence`.

Ler todos os arquivos fornecidos representa cobertura do insumo definido. Avaliar completude na origem, execução dos procedimentos e validade dos fatos exige evidência adicional que essa contagem de arquivos não contém.

**FinKore comparison.** Discussão de técnicas de auditoria assistidas por computador e da documentação usada na revisão.

**Conditions, risk and counterpoints.** Qual população está coberta quando a ferramenta analisa os arquivos do período inteiro?

## Verification properties, labels and measurements

<a id="rev-0040"></a>
### REV-0040 — End-to-end evaluation needs the original mandate

- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0001`; [findings notebook](catalog/snapshots/d954f0784d826927ae12b7fd448b06983e3151a45ac2f289db4cbbf564b40a0d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0040](#evd-0040).
- **Learn reuse:** `needs_more_evidence`. Investigate transfer to financial software knowledge interfaces separately from portfolio evaluation.

**Source result.** The final checker scored the original mandate. With autonomous
handoffs the final portfolio met it in zero of 33 runs, even as the four mean local
risk-control scores reached 1.000 under stage-conditional evaluation. The
teacher-forced comparison supplies clean upstream inputs at every stage and
achieved 33 of 33. Those are two precisely defined modes in a single probe.

**FinKore comparison.** `application_policy` for consumer or knowledge-interface
evaluation. [REV-0033](#rev-0033) identifies a complementary form of oracle
mismatch in a workflow model. Here the local oracle adopts a distorted input,
while in REV-0033 a formula checks a different property. Both motivate testing
against independently retained canonical facts and applicable obligations. The
portfolio benchmark has no direct Core rule mapping.

**Conditions and continuation.** The authors report a noncanonical parse and
limits the optimizer could not express. A parse-only effect, prevalence across
workflows and replication remain open. For a future interface evaluation, include
an input that drops a material condition and compare the final decision against
the original condition. Hold model, accessible truth sources, tool permissions
and scorer versions constant before interpreting score changes.

<a id="rev-0046"></a>
### REV-0046 — A zero-violation claim needs reconciled benchmark observations

- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0002`. [Findings notebook](catalog/snapshots/105788ac9b29ed80425aad086ec4e82ab4864205a9e3f56d8ce177876006d966.gz).
- **Evidence assessment:** `not_supported` for the zero-violation conclusion. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0048](#evd-0048).
- **Learn reuse:** `not_recommended` as evidence of zero violations.

The publisher's table reports a zero rate for each domain shown. The
adjacent summary reports 2.8% on 500 trials across two domains.
The distinction is present in HTML and PDF. The paper does not resolve
which observations and configurations belong to each statement. A third
domain referenced elsewhere has no row in this table.

**FinKore comparison.** `application_policy` for evidence evaluation.
A formal property, its expression by an evaluation system and the measured
outcomes of the reported trials need explicit scope. This benchmark provides
no direct target binding. REV-0040 addresses a different empirical failure
mode involving the facts used by an oracle.

**Conditions, risk and counterpoints.** Reconciliation would require
the trial populations, denominators, run configurations and definition of a
counted violation for each statement. Use this example only to document
the current limits of the source's claims.

<a id="rev-0070"></a>
### REV-0070 — A single decision value cannot by itself test agreement among validators

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0004`. [Findings notebook](catalog/snapshots/5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0073](#evd-0073) and supporting case [EVD-0078](#evd-0078).
- **Learn reuse:** `needs_more_evidence`.

The prohibited conjunction is false for any single scalar value, irrespective of how validators voted. More explored states therefore cannot give that formula evidence about two independently observed finalizations. This criticism applies to the formula as published. It leaves the protocol's actual agreement behavior and the separately expressed persistence check as different questions.

The industrial safety repair documented in the supporting case illustrates a different proof boundary. A check of safe API use can pass while the order of workflow checks and commitment remains unexamined. Agreement between actors and a universal timing bound each need their own property. [The timing example](#rev-0281) isolates the effect of the quantifier.

**FinKore comparison.** deferred_scope. This behavior is not currently defined by FinKore Core. The Scope and deferred topics section of docs/coreDoc/core-doc.md leaves distributed coordination and settlement outside current scope. A model's block decision does not classify an obligation as paid, settled, or irrevocable under the applicable financial rules.

**Conditions, risk and counterpoints.** Do distinct validators or observers have independently represented finalization outcomes in the checked model, and what would connect an agreed block to the financially authoritative effect?

<a id="rev-0078"></a>
### REV-0078 — The published bookkeeping test rate counts DAO result rows

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0002`. [Findings notebook](catalog/snapshots/3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0081](#evd-0081).
- **Learn reuse:** `needs_more_evidence`.

The published result characterizes the tested operations at their reported observation boundary. Establishing the accounting result of an order update would require value-level expectations for amounts and history, plus a link to the reports affected by the transaction.

**FinKore comparison.** outside_scope. The findings concern a DAO implementation and its reported unit tests. That evidence supplies no accounting model, financial correctness score or assessment of FinKore conformance.

**Conditions, risk and counterpoints.** Which exact ledger and report values follow a successful or failed operation on the order data?

<a id="rev-0084"></a>
### REV-0084 — The reported payment error rate lacks a defined transaction-level event

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0003`. [Findings notebook](catalog/snapshots/21f9191696d8c5c4691ad4e08cefbaa3265fb5277158ab5655cd2f41644b7040.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0087](#evd-0087).
- **Learn reuse:** `needs_more_evidence`.

The rate communicates a reported before-and-after association for the study's adopters. Comparing payment-data quality across integrations would require the same error categories, collection rules and denominators before and after the change. Establishing control effectiveness would also require independently observable failure or reconciliation outcomes.

**FinKore comparison.** outside_scope. The numerical results describe a reported adoption study. They do not establish which financial events were captured correctly or identify a causal effect of a specific implementation.

**Conditions, risk and counterpoints.** Which transaction events were counted as errors in each period, and were both periods evaluated against the same source records?

<a id="rev-0093"></a>
### REV-0093 — The stated tail bound fails for the four-stage verification model

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0002`. [Findings notebook](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0096](#evd-0096).
- **Learn reuse:** `not_recommended`.

The chain's survival probability has a polynomial factor multiplying its geometric decay. The algebraic discrepancy is confined to the constant-times-(1−δ)^k claim. The same transition model still gives almost-sure absorption and mean 4/δ from the first stage. The reported Monte Carlo results sample that model and give finite-run estimates.

**FinKore comparison.** outside_scope. The claim concerns iteration counts for a synthetic verification pipeline with fixed stage success probabilities. The study provides no measured runtime guarantee for a concrete verifier or evidence about adequacy of financial proof obligations.

**Conditions, risk and counterpoints.** What deadline probability follows from the model's actual survival function, and what measured evidence supports its applicability to a real verification workflow?

<a id="rev-0094"></a>
### REV-0094 — AutoProof discharged 22 of 38 generated enrolment obligations in the reported case

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0003`. [Findings notebook](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0097](#evd-0097).
- **Learn reuse:** `needs_more_evidence`.

The discharge count refers to obligations generated from the annotated implementation and tool assumptions. The two unresolved categories distinguish an unsuccessful proof attempt from a tool error. A complete assessment of the intended behavior would require a trace from original requirements to generated obligations and separate evidence for any omitted behavior.

**FinKore comparison.** outside_scope. This static verification study uses a partial Eiffel adaptation of a non-financial benchmark. The reduced bank account in §2.2 illustrates contracts and is separate from the reported Tokeneer run.

**Conditions, risk and counterpoints.** Which specified behaviors were represented by each obligation, and which behaviors fell beyond the annotated adaptation or the tool's modeled fragment?

<a id="rev-0095"></a>
### REV-0095 — A reported model-checking bound depends on the modeled environment and on numerical precision

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0004`. [Findings notebook](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0098](#evd-0098).
- **Learn reuse:** `needs_more_evidence`.

A sound abstraction lets the modeled property be bounded when its conditions hold. A client benchmark can demonstrate that the analysis returns a useful interval under stated assumptions even when no field failure rate has been measured. A result printed near one still needs its interval, numerical limits and model scope attached before a reader can use it in a claim about a different system.

**FinKore comparison.** application_policy for evidence about an automated workflow implementation. The result concerns reachability of modeled targets. Applying it to a financial obligation would require its precise normative observation, a justified relationship between the software and the model, and evidence about environmental assumptions. The thesis establishes no FinKore financial requirement.

**Conditions, risk and counterpoints.** Which target property, service and input assumptions, and numerical tolerances support a particular claimed bound, and what direct observations would test those assumptions?

<a id="rev-0105"></a>
### REV-0105 — District audit opinions provide context for a respondent-level regression

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0004`. [Findings notebook](catalog/snapshots/78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0108](#evd-0108).
- **Learn reuse:** `needs_more_evidence`.

A district-level opinion and an employee-level rating have different units, and a single district context cannot independently validate the score used for each observation. The regression indicates which questionnaire associations met its decision threshold in this sample. It cannot establish the absence of an accounting-system or internal-control effect or prove the correctness of financial statements and transactions.

**FinKore comparison.** outside_scope. The study describes one Indonesian regional government and uses a purposive personnel survey. It does not evaluate financial software conformance or provide externally verified control decisions.

**Conditions, risk and counterpoints.** Which independently reviewed financial statements and underlying records were matched to each office's survey observations, if any?

<a id="rev-0115"></a>
### REV-0115 — Bakker et al. report indirect path products under a moderation title

- **Origin:** `37369337-aada-4ad2-ba4c-cedb41c3130a/FND-0001`. [Findings notebook](catalog/snapshots/5f99e7f6ddd0b889668aadebf5f24c43cf1f5aacd6c97a373410fbeb4c7c6390.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0118](#evd-0118).
- **Learn reuse:** `needs_more_evidence`.

The reported calculations follow an intermediate-variable path. They do not establish that the systems-to-report-quality association varies with the level of internal control. The products alone provide descriptive estimates with no reported uncertainty for the indirect quantities.

**FinKore comparison.** Questionnaires from 56 purposively selected financial employees in the Regional Revenue Agency of North Central Timor Regency. The source studies survey constructs, with control execution and financial report correctness outside the evidence examined. The X2 result is identified by its factors and the matching discussion on p. 481 because p. 480 ends its explanation with an inconsistent X1 label.

**Conditions, risk and counterpoints.** Which parameter do the published tables compute, and do they include a test of moderation?

<a id="rev-0116"></a>
### REV-0116 — The published internal-control t statistic does not support its reported p-value

- **Origin:** `37369337-aada-4ad2-ba4c-cedb41c3130a/FND-0002`. [Findings notebook](catalog/snapshots/5f99e7f6ddd0b889668aadebf5f24c43cf1f5aacd6c97a373410fbeb4c7c6390.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0119](#evd-0119).
- **Learn reuse:** `not_recommended`.

The table cannot establish the stated 0.05 significance result for its stated nondirectional hypothesis. The observed discrepancy leaves the underlying coefficient test unresolved, rather than identifying which published number is wrong. The predictor and outcome are questionnaire measures, so a corrected association would still be specific to the study design and sample.

**FinKore comparison.** outside_scope. The analysis concerns ratings by staff in one municipality. It establishes no control correctness, audit opinion effect, or causal change in reporting quality.

**Conditions, risk and counterpoints.** Which degrees of freedom, test sidedness and raw coefficient output account for the relationship between the reported t statistic and p-value?

<a id="rev-0120"></a>
### REV-0120 — The P2P payment study's review counts do not reconcile to its stated corpus

- **Origin:** `c1b7d1c4-97db-48c4-a5af-2f5e8f9c6cba/FND-0001`. [Findings notebook](catalog/snapshots/8ad1180fa9fdba5bb8b7a37ccfcd32df15cb467a0a8404eae1b8c508ccb6e1b4.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0123](#evd-0123).
- **Learn reuse:** `needs_more_evidence`.

The total and per-product counts are printed observations with an unresolved denominator discrepancy. Even a reconciled corpus would count public reviews in this platform and date window, without measuring completed or attempted fund transfers.

**FinKore comparison.** Spanish-language Google Play reviews dated 2015–2021, extracted in January 2022. Both the publisher PDF and a matching university deposit show the same three Table 2 counts. Source data were not reprocessed.

**Conditions, risk and counterpoints.** Does the reported per-product table exhaust the stated review corpus, and what does a review count represent in this study?

<a id="rev-0123"></a>
### REV-0123 — The reported exception-rate reduction compares generated review periods

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0002`. [Findings notebook](catalog/snapshots/f99c0b8df52ec1ccdb261052db757b6e526f9607560fe4da5bf928232c2e385e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0126](#evd-0126).
- **Learn reuse:** `needs_more_evidence`.

These rates show how the monitoring measure works within the supplied synthetic cohort. They do not measure pricing accuracy, market integrity or the effect of deploying the framework. Creation of the assumed July–December period does not document live events in those months.

**FinKore comparison.** outside_scope. Reference-data and pricing-control monitoring provides empirical research context without defining FinKore behavior.

**Conditions, risk and counterpoints.** Which observation unit and denominator support the article's headline change in exception rates?

<a id="rev-0127"></a>
### REV-0127 — Aggregate audit-opinion trends do not identify a direct effect of controls

- **Origin:** `41377f0a-a6d1-48ae-be91-ca91b338e583/FND-0001`. [Findings notebook](catalog/snapshots/975970f449705a21193f75edd7f7372abfc81b7c9ab94fe9070e2feb0630130f.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0130](#evd-0130).
- **Learn reuse:** `not_recommended`.

The described aggregate trends admit multiple explanations. The claim that internal-control improvements directly caused better audit outcomes is not supported by this comparison, and audit opinions do not verify individual payroll calculations.

**FinKore comparison.** outside_scope. Historical public-sector reporting evidence does not establish a FinKore accounting or control requirement.

**Conditions, risk and counterpoints.** Can the article's comparison establish that adopting internal-control changes caused better agency audit opinions?

<a id="rev-0128"></a>
### REV-0128 — The audit-trail prototype specifies separate report and log checks on synthetic inputs

- **Origin:** `41377f0a-a6d1-48ae-be91-ca91b338e583/FND-0002`. [Findings notebook](catalog/snapshots/975970f449705a21193f75edd7f7372abfc81b7c9ab94fe9070e2feb0630130f.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0131](#evd-0131).
- **Learn reuse:** `needs_more_evidence`.

The narrative supports the distinction between an accounting result and an audit observation. The paper's aggregate success claims lack per-scenario denominators, benchmark values and paired outputs needed to independently verify financial statement accuracy, complete activity capture, or PSAK conformance.

**FinKore comparison.** Controlled prototype simulation for a proposed accrual system. Counts of financial transactions and individual user interactions are different populations.

**Conditions, risk and counterpoints.** Can each simulated financial outcome be traced both to an independently specified accounting expectation and to the expected attributable history?

<a id="rev-0130"></a>
### REV-0130 — The reliability example's loss estimate is conditional on modeled scenarios

- **Origin:** `96a65d07-c6a5-40f6-9604-a94416159691/FND-0002`. [Findings notebook](catalog/snapshots/288d70cb84554d25ca7800b803d3a139556a2676c85b85c828fff1448adbe2fb.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0133](#evd-0133).
- **Learn reuse:** `needs_more_evidence`.

The result quantifies a model under its specified usage and cost assumptions. It can illustrate how infrequent high-cost scenarios dominate an average. The calculation does not measure typical production losses, represent worst-case loss or validate financial transaction semantics.

**FinKore comparison.** outside_scope. A software-design cost model creates no obligation for FinKore Money or other operations.

**Conditions, risk and counterpoints.** What does the case study's approximately €6 estimate describe and how did the authors obtain it?

<a id="rev-0136"></a>
### REV-0136 — The Coq workflow excludes two Solidity source constructs from its formal coverage

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0001`. [Findings notebook](catalog/snapshots/ca2cdbd495c1747ad2208ddb9a699f7844bd4730810374fbbf546b7a75721f4c.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0139](#evd-0139).
- **Learn reuse:** `needs_more_evidence`.

The formal certificate concerns the representation and properties admitted into the checked model. Equivalence between segments requiring manual rewriting and the original source needs its own evidence before carrying any result across that boundary.

**FinKore comparison.** Exact IEEE version of record, §III.B. The authors' examples establish a modeled contract-checking workflow, with no demonstrated extension to the omitted source features or to financial outcomes of deployed contracts.

**Conditions, risk and counterpoints.** Which source-language constructs are outside the modeled subset, and to what translation does the stated consistency relation apply?

<a id="rev-0142"></a>
### REV-0142 — The survey model retained one of two information-quality factors

- **Origin:** `f0876be1-bcb2-4387-becd-edbef4389d35/FND-0002`. [Findings notebook](catalog/snapshots/36fe1092fe4b45486c0e8ae6cf6cde7da96aa15d97a206b41ac7498ef153bf78.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0145](#evd-0145).
- **Learn reuse:** `needs_more_evidence`.

The information-quality path in the reported model therefore represents a reduced survey construct. Associations involving that score do not verify the broader construct or an ERP's preservation of complete and accurate accounting data.

**FinKore comparison.** outside_scope. A perception-based firm-level result does not define a FinKore accounting or conformance requirement.

**Conditions, risk and counterpoints.** Which information-quality construct did the final ERP survey model actually test?

<a id="rev-0143"></a>
### REV-0143 — The report-quality regression and its prose give conflicting accounts of the regional system association

- **Origin:** `e1000843-860b-4add-9edd-8342fee1b15d/FND-0001`. [Findings notebook](catalog/snapshots/aa491e25e2a88f65fbac14e1a791e66baa20facb3b71e2dfc773b8b4911df5e7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0146](#evd-0146).
- **Learn reuse:** `needs_more_evidence`.

The printed estimate, explanation and conclusion cannot be treated as one directional result. This discrepancy matters before citing the article as evidence of improvement or deterioration.

**FinKore comparison.** Convenience-sampled questionnaire responses from government employees as reported by the article. Its methods do not describe the sample size or scoring sufficiently to reanalyze the model. The study does not directly observe operating controls or verify individual financial reports.

**Conditions, risk and counterpoints.** Can the direction of the regional information-system association be determined consistently from the published results?

<a id="rev-0146"></a>
### REV-0146 — The workflow experiment measures improvement by lower structural coupling

- **Origin:** `99a9d7ae-a362-4edf-a2c0-0681a7c3ed15/FND-0001`. [Findings notebook](catalog/snapshots/ca63ef24ed077400fd42062e07506972bde39cc25f8b247debae96e187c98e12.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0149](#evd-0149).
- **Learn reuse:** `needs_more_evidence`.

Lower coupling can describe a simpler model. It does not show preservation of lending guards, resources or financial outcomes. The authors discuss compliance monitoring as a distinct future extension.

**FinKore comparison.** outside_scope. A workflow simplification study does not create normative FinKore workflow behavior.

**Conditions, risk and counterpoints.** What did the financial-workflow example actually measure as an improvement?

<a id="rev-0153"></a>
### REV-0153 — The DVS study associates a calendar-period indicator with the readability of statement notes

- **Origin:** `8cc5b338-6124-4d01-852b-e721ffba0d1d/FND-0003`. [Findings notebook](catalog/snapshots/c9c5aef3473964ffa3aca163dd83319fcdf4d2d732c7aa846c0517f1bbaa3aff.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0156](#evd-0156).
- **Learn reuse:** `needs_more_evidence`.

The association concerns a textual metric for selected notes across periods. The paper does not verify each statement’s DVS acceptance or check amounts, reporting completeness or whether readability changed due to the verification process itself.

**FinKore comparison.** Unbalanced panel of 140 company-years for 36 listed Bangladeshi banks and insurers. Section on study limits notes surface-level wording and proposes a future pandemic-period control.

**Conditions, risk and counterpoints.** Can document-level verification, quantitative financial accuracy and narrative readability be observed independently before attributing an effect to the system?

<a id="rev-0166"></a>
### REV-0166 — A tabela de seleção e o texto não reconciliam a contagem de questionários

- **Origin:** `928b7cca-a8a2-47f2-9174-dfd69799e287/FND-0001`. [Findings notebook](catalog/snapshots/20803dfb7d57335bf5ae377de46e1f2ffc4e009e2858ee8d05b868200027a469.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0169](#evd-0169).
- **Learn reuse:** `needs_more_evidence`.

O total analisado reportado é 118. As linhas da tabela não permitem reconstruir uma única sequência de exclusões por subtração direta. Uma hipótese é que não-respostas bancárias e registros excluídos tenham bases de contagem distintas, sem confirmação no trecho.

**FinKore comparison.** Questionário a funcionários de bancos comerciais jordanianos listados em Amã em 2020 e dados financeiros de bolsa e relatórios anuais. O achado diz respeito à descrição da amostra e não demonstra eficácia de controles ou o viés resultante.

**Conditions, risk and counterpoints.** Quais são os denominadores de questionários enviados, não coletados, coletados e excluídos por dados ausentes, e quantas observações entram em cada desfecho?

<a id="rev-0169"></a>
### REV-0169 — A revisão de ESBMC identifica a cobertura de especificações geradas como questão em aberto

- **Origin:** `bc90343d-635c-4ac8-b060-f3853b3dd293/FND-0001`. [Findings notebook](catalog/snapshots/9466a6897808b2c68831a81ddfc19df0b9c0a0b8c0d3befd4c4b24563c936e86.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0172](#evd-0172).
- **Learn reuse:** `needs_more_evidence`.

A validade do resultado do verificador e a cobertura dos requisitos declarados exigem evidência própria. A ligação entre uma asserção e o requisito que ela representa continua relevante ao interpretar o resultado.

**FinKore comparison.** Pré-publicação de revisão técnica. A observação é sobre completude e escopo das propriedades analisadas. Ela não é uma medida direta de omissões em software financeiro ou uma validação dos estudos citados.

**Conditions, risk and counterpoints.** Que ligação entre requisito, propriedade e cenário demonstra a cobertura da afirmação examinada e quais condições permanecem sem modelo?

<a id="rev-0170"></a>
### REV-0170 — A taxa de resolução no SWE-bench e a verificação de 11 patches usam critérios distintos

- **Origin:** `bc90343d-635c-4ac8-b060-f3853b3dd293/FND-0002`. [Findings notebook](catalog/snapshots/9466a6897808b2c68831a81ddfc19df0b9c0a0b8c0d3befd4c4b24563c936e86.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0173](#evd-0173).
- **Learn reuse:** `needs_more_evidence`.

Os totais medem exigências diferentes. A verificação descrita se restringe aos contratos e funções examinados. O estudo não avalia se as propriedades de uma operação financeira foram especificadas nem se a operação produz o resultado financeiro correto.

**FinKore comparison.** Pré-publicação sobre correção de problemas em repositórios Python. O grupo de 500 casos Verified foi julgado solucionável antes do ensaio; o nome do subconjunto não certifica os resultados da ferramenta.

**Conditions, risk and counterpoints.** Quais propriedades foram especificadas externamente, quais passaram pelos testes e para quais foi obtida evidência de verificação?

<a id="rev-0181"></a>
### REV-0181 — A Tabela 6 não demonstra validade discriminante completa pelo critério de Fornell–Larcker

- **Origin:** `e5594162-a405-439e-b095-4ab11a95e8db/FND-0001`. [Findings notebook](catalog/snapshots/b0bc41f53f0d13658e817971f49678a874cbc315f6f0589049f0b0ab5e22ffea.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0184](#evd-0184).
- **Learn reuse:** `not_recommended`.

O limite de 0,85 aplicado no texto à correlação não substitui a comparação de cada diagonal com as correlações correspondentes. O par não passa o critério de Fornell–Larcker na própria tabela, embora passe o teste HTMT separado com o limiar adotado.

**FinKore comparison.** outside_scope. A objeção se restringe à alegação de validade discriminante completa pela Tabela 6. Os coeficientes da amostra descrevem relações entre construtos de respostas individuais e não verificam demonstrações nem o efeito causal de controles.

**Conditions, risk and counterpoints.** Que parte da distinção entre neutralidade do auditor e confiabilidade percebida é sustentada pelas tabelas do estudo?

<a id="rev-0188"></a>
### REV-0188 — A taxa de sucesso do resumo não é sustentada pelas contagens de teste publicadas

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0002`. [Findings notebook](catalog/snapshots/84def01a0d28eb3a949c71d61a4e5df7ef23cb5846de32adb87fdc1fbba3f407.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0191](#evd-0191).
- **Learn reuse:** `not_recommended`.

O percentual do resumo não pode ser atribuído à população numerada da Tabela 4. A distinção de populações e resultados terminais também importa quando compensações permanecem incompletas.

**FinKore comparison.** outside_scope. A conclusão se restringe ao suporte para o percentual do resumo no PDF de Adebayo et al. Trata-se de teste de protótipo com falhas simuladas, sem prova de propriedades de um serviço financeiro real.

**Conditions, risk and counterpoints.** Qual população de transações sustenta a taxa de sucesso apresentada no resumo?

<a id="rev-0190"></a>
### REV-0190 — A associação das atividades de controle muda de sinal na regressão reportada

- **Origin:** `4c8149ab-2d1d-4f50-b040-99d9b495aaf3/FND-0001`. [Findings notebook](catalog/snapshots/da953ef064a8266384c00958c5c7f829f710078d015b8df548ee13ef32f34e6d.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0193](#evd-0193).
- **Learn reuse:** `needs_more_evidence`.

O sinal da relação simples não se repete no ajuste reportado. O resultado multivariado para esse componente não é estatisticamente significativo no critério de 5% usado pelos autores. A leitura apoia a distinção entre as duas estatísticas.

**FinKore comparison.** Questionário em sete empresas de TIC em Abuja. O estudo é correlacional e não mede a eficácia de um controle transacional específico. Os números são os apresentados no artigo e não foram recalculados a partir de dados primários.

**Conditions, risk and counterpoints.** Um estudo com medidas independentes de resultados e dependência entre respostas da mesma empresa reproduz a relação para atividades de controle?

<a id="rev-0191"></a>
### REV-0191 — A referência indicada não permite verificar a redução de falsos positivos atribuída a JPMorgan

- **Origin:** `4c8149ab-2d1d-4f50-b040-99d9b495aaf3/FND-0002`. [Findings notebook](catalog/snapshots/da953ef064a8266384c00958c5c7f829f710078d015b8df548ee13ef32f34e6d.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0194](#evd-0194).
- **Learn reuse:** `not_recommended`.

O exemplo descreve um benefício alegado, sem trilha para verificar a população, a definição de falso positivo ou a comparação usada para o banco específico.

**FinKore comparison.** outside_scope. A constatação se restringe à sustentação da atribuição por essa referência. A discrepância cronológica é entre datas editoriais registradas e não explica por si só a história das versões.

**Conditions, risk and counterpoints.** A citação do caso oferece dados que permitam verificar a melhora de detecção atribuída à instituição?

<a id="rev-0201"></a>
### REV-0201 — A referência associada ao ganho operacional em faturas estuda erros escolares

- **Origin:** `61196eca-6937-43d3-bcca-6e79ddf250bb/FND-0003`. [Findings notebook](catalog/snapshots/08286243e299ead577f470302e4f7aa6efea95f4d2b43624b825d073fdcb02f2.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0204](#evd-0204).
- **Learn reuse:** `not_recommended`.

A referência não corrobora a realocação, a melhoria de qualidade de dados de faturas ou a correção de conciliação. A Tabela 5 descreve redução de erro qualitativamente e não expõe o conjunto de faturas avaliado.

**FinKore comparison.** Artigo sobre tecnologias de extração com narrativa ilustrativa de uma organização não identificada. A comparação verifica a referência expressamente ligada à afirmação, sem inferir a origem das outras métricas.

**Conditions, risk and counterpoints.** A referência dada sustenta o ganho operacional de extrair e conciliar faturas?

<a id="rev-0203"></a>
### REV-0203 — A regressão de questionário não resolve a alegação geral de moderação pela política governamental

- **Origin:** `c0f49cad-b44f-48dd-9636-a31d8b1589dd/FND-0002`. [Findings notebook](catalog/snapshots/80437f63557cd23976de84d417f35e7dd9e56470db3ffcc8da4fac19dd27bbb2.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0206](#evd-0206).
- **Learn reuse:** `not_recommended`.

As interações são associações entre construtos do questionário em certos componentes. Os termos reportados não estabelecem moderação para todo o sistema de controle nem mudanças medidas em saldos, operações ou resultados contábeis.

**FinKore comparison.** Estudo transversal em bancos de Bauchi South. O desempenho financeiro foi operacionalizado com cinco itens de questionário na Tabela 5; a base não é uma série histórica auditada de indicadores financeiros.

**Conditions, risk and counterpoints.** A afirmação sobre moderação do conjunto do sistema é sustentada pelas variáveis e pelos modelos reportados?

<a id="rev-0207"></a>
### REV-0207 — Cobertura de 88% na refatoração não estabeleceu equivalência funcional

- **Origin:** `9d6470a9-24b7-4288-9e4f-00705bd8756c/FND-0002`. [Findings notebook](catalog/snapshots/40ca02dadf148697ae24bdd37b1236eed1a9354f6a7226e6b44bc69f12ebc9bb.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0210](#evd-0210).
- **Learn reuse:** `needs_more_evidence`.

Contabilizar instruções exercitadas e representar componentes do original são métricas da execução e da estrutura dos testes. Equivalência funcional depende de comparar resultados para entradas definidas com uma referência independente.

**FinKore comparison.** outside_scope. A demonstração trata de um único notebook astronômico e não estima correção do software financeiro ou desempenho geral de agentes.

**Conditions, risk and counterpoints.** Que observação adicional separa a cobertura de uma suíte da preservação do efeito do programa após refatoração?

<a id="rev-0210"></a>
### REV-0210 — As métricas publicadas não se reconciliam com uma única matriz binária por método na mesma amostra

- **Origin:** `ee4ccc71-7c89-4d1e-aa18-a33a232dff0c/FND-0002`. [Findings notebook](catalog/snapshots/d14774ee88401d26f98a23e6dc6314e786b9fbd6a4d7836fe465ea5eaacc3140.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0213](#evd-0213).
- **Learn reuse:** `not_recommended`.

A mesma amostra deve ter a mesma proporção de erros rotulados para todos os classificadores. A comparação por matriz única não é verificável como descrita. Outra agregação poderia reconciliar as métricas, mas ela não é identificada junto à tabela.

**FinKore comparison.** outside_scope. A objeção se restringe à interpretação das métricas binárias da Tabela 10. Não reestima AUC nem conclui erro de dados ou vazamento das variáveis.

**Conditions, risk and counterpoints.** As medidas de precisão, recall e acurácia são compatíveis com o mesmo conjunto rotulado de teste?

<a id="rev-0213"></a>
### REV-0213 — A previsão de defeitos em TV2005 depende da deduplicação das falhas observadas

- **Origin:** `e855b973-77e9-45b2-82cd-ca9e568708dc/FND-0002`. [Findings notebook](catalog/snapshots/60a4c04ee6623f189b74c5303e913b5333729a2036fe08d78be7a03d84a3903e.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0216](#evd-0216).
- **Learn reuse:** `needs_more_evidence`.

O modelo não identifica por si só quantos defeitos distintos geraram manifestações repetidas. O denominador importa para interpretar projeções de esforço, estabilidade e cobertura observada.

**FinKore comparison.** outside_scope. A comparação é de três projetos de TV e o horizonte é a campanha de testes de estabilidade. Os valores não identificam todos os defeitos residuais em produção ou conformance financeira.

**Conditions, risk and counterpoints.** A estimativa representa ocorrências esperadas, causas distintas ou todos os defeitos de uma implementação?

<a id="rev-0217"></a>
### REV-0217 — A concordância com o classificador não mede se a categoria financeira foi estabelecida de forma independente

- **Origin:** `e63f11c4-fc5d-4dca-ae59-b3c920640ac3/FND-0003`. [Findings notebook](catalog/snapshots/9535ceb8040f717275e401d18f406bcc53641575c3d62d910784010c23185b2a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0220](#evd-0220) e [EVD-0021](#evd-0021).
- **Learn reuse:** `needs_more_evidence`.

Os escores dos substitutos avaliam fidelidade ao modelo que forneceu os rótulos. Mesmo com exemplos de transações reais, não medem validação independente da classificação contábil nem a correção de um lançamento.

A leitura anterior de outro trecho do mesmo manuscrito identifica texto livre que o próprio cliente pode fornecer. Verifique a origem do texto de entrada e dos rótulos de avaliação antes de usar a previsão em um controle financeiro. As passagens têm a mesma origem de estudo.

**FinKore comparison.** Manuscrito autoral sobre explicabilidade de classificação de transações, identificado no arXiv como relacionado ao DOI da comunicação de 2020. Nenhuma avaliação independente dos rótulos foi executada.

**Conditions, risk and counterpoints.** De onde vêm os rótulos usados para avaliar a árvore e a floresta substitutas?

<a id="rev-0222"></a>
### REV-0222 — A revisão apresenta como pontos percentuais um ganho que o estudo citado expressa em percentual

- **Origin:** `6b586452-8501-4027-831a-0bceeb6658a4/FND-0003`. [Findings notebook](catalog/snapshots/5883e7deb18845a69c2bb482c8edc9fe09c28d5fd0411b05c621579bd7aaea5b.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0225](#evd-0225).
- **Learn reuse:** `not_recommended`.

A unidade e o indicador não são intercambiáveis. A grandeza reproduzida pela revisão em pontos percentuais não está estabelecida pelo percentual informado na fonte, nem o estudo testa se publicar um registro efetua por si só sua conciliação.

**FinKore comparison.** Conferência de uma alegação quantitativa de revisão de AIS blockchain em relação a um estudo experimental citado. O estudo primário descreve grupos de 50 empresas e avalia compartilhamento de dados entre empresas.

**Conditions, risk and counterpoints.** A unidade de medida e o desfecho citados correspondem ao que o estudo primário descreve?

<a id="rev-0223"></a>
### REV-0223 — Rótulos operacionais e atrasados delimitam a validação de detecção de fraude

- **Origin:** `e9ec8dc0-2782-44ef-b600-d24a8587665e/FND-0001`. [Findings notebook](catalog/snapshots/40a7becd7fd7a76141c89c1de1f5096d0dd71c48fdee87ff46ce062cd504a7ad.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0226](#evd-0226).
- **Learn reuse:** `needs_more_evidence`.

Os testes verificam estabilidade interna em relação aos rótulos disponíveis. A cobertura de toda a fraude presente no momento da decisão dependeria de um processo adicional de verificação e maturação dos rótulos.

**FinKore comparison.** outside_scope. A estabilidade de classificação em um caso e as percepções do questionário não demonstram conformidade contábil nem um controle causal.

**Conditions, risk and counterpoints.** Que população de resultados é observável ao estimar o desempenho de um classificador?

<a id="rev-0224"></a>
### REV-0224 — O índice de adoção bancária combina oferta digital e participação de transações por banco-ano

- **Origin:** `e9ec8dc0-2782-44ef-b600-d24a8587665e/FND-0002`. [Findings notebook](catalog/snapshots/40a7becd7fd7a76141c89c1de1f5096d0dd71c48fdee87ff46ce062cd504a7ad.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0227](#evd-0227).
- **Learn reuse:** `needs_more_evidence`.

O regressor descreve um composto de adoção e uso digital por banco-ano. A regressão desse composto não identifica isoladamente o resultado de um sistema de IA ou de um controle específico aplicado a uma transação.

**FinKore comparison.** Painel de dez bancos sauditas listados em 2015–2024. Os desfechos de desempenho, estabilidade e ESG são indicadores do banco.

**Conditions, risk and counterpoints.** Que dimensão da adoção contribui para a variável usada nas regressões?

<a id="rev-0227"></a>
### REV-0227 — A tabela não sustenta a vantagem de latência relatada acima de 10.000 TPS

- **Origin:** `cd8de429-77cb-4dc9-b801-b66adb5ecf1f/FND-0002`. [Findings notebook](catalog/snapshots/0c90c7b8761d027c6e3324e8ee2b49270ab5eb867224bf05c53b9a2461047085.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0230](#evd-0230).
- **Learn reuse:** `not_recommended`.

A diferença de latência abaixo ou no limite pode ser descrita para a configuração apresentada. A alegação acima do limite não é verificável pelos resultados publicados nessa comparação.

**FinKore comparison.** outside_scope. A distinção de carga documentada não estabelece garantias de consistência financeira nem extrapola categorias de bases de dados.

**Conditions, risk and counterpoints.** Até que carga os resultados tabulados sustentam a comparação entre as classes de armazenamento?

<a id="rev-0230"></a>
### REV-0230 — FinBERT separa desempenho de classificação, previsibilidade diária e retorno simulado

- **Origin:** `f89b275d-c12f-4921-88ef-5494fca9beb5/FND-0002`. [Findings notebook](catalog/snapshots/13a70aaaecf682dae4275313356179ee5e1e8930c68f6de2ce070e16dc8104b7.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0233](#evd-0233).
- **Learn reuse:** `needs_more_evidence`.

O modelo pode obter F1 macro superior no conjunto anotado e um resultado histórico positivo para uma estratégia específica, enquanto o teste diário adotado deixa de detectar a relação preditiva. A validade prospectiva exigiria observações próprias.

**FinKore comparison.** Estudo de manchetes financeiras setoriais e preços históricos, com avaliação distinta de rotulagem, estudo de eventos e backtest.

**Conditions, risk and counterpoints.** Um resultado positivo em uma simulação histórica estabelece previsibilidade diária ou desempenho prospectivo?

<a id="rev-0232"></a>
### REV-0232 — Seleção por sobrevivência e uso prévio limita a inferência sobre adoção de software financeiro

- **Origin:** `11bc1180-0fca-4403-b33f-9dd8d64df760/FND-0002`. [Findings notebook](catalog/snapshots/849a9ab5e8e2ae550078ee41278d8e37bb02d5a63c8cb5d4d41ec2a69100d3c1.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0235](#evd-0235).
- **Learn reuse:** `not_recommended`.

O modelo descreve variação entre as respostas das empresas elegíveis. O desenho carece de contraste com não usuários e empresas que encerraram atividades, indispensável para atribuir diferenças de sobrevivência à adoção.

**FinKore comparison.** Inquérito com micro, pequenas e médias empresas em Banyumas, Indonésia.

**Conditions, risk and counterpoints.** A associação entre fatores de adoção e a variável de aplicativo permite estimar o efeito da adoção sobre a sobrevivência empresarial?

<a id="rev-0233"></a>
### REV-0233 — Os votos por hipótese usam os cinquenta estudos, inclusive fora do subconjunto temático

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0001`. [Findings notebook](catalog/snapshots/aae0a36f9d509c0b49c8a1506c162c46cadcec7946f33ee87d486d987b5ca905.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0236](#evd-0236).
- **Learn reuse:** `needs_more_evidence`.

O 3/50 descreve apoio identificado no conjunto incluído. Estimar a proporção entre estudos que testaram aquele mecanismo requer a identificação e o denominador do subconjunto pertinente.

**FinKore comparison.** Resultado documental da edição do periódico. A correspondência com o depósito Zenodo não foi conferida. A contagem atribui peso igual a estudos de diferentes desenhos, sem combinar magnitudes de efeito.

**Conditions, risk and counterpoints.** Quais estudos testaram diretamente cada mecanismo e qual proporção resultaria desse denominador específico?

<a id="rev-0234"></a>
### REV-0234 — A tabela de caminhos não sustenta a mediação completa descrita no resumo

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0002`. [Findings notebook](catalog/snapshots/aae0a36f9d509c0b49c8a1506c162c46cadcec7946f33ee87d486d987b5ca905.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0237](#evd-0237).
- **Learn reuse:** `not_recommended`.

O modelo reportado preserva um caminho direto estimado além do indireto. O resultado sustenta a descrição de mediação parcial nas respostas deste questionário. O valor 0,312 não representa uma estimativa de mediação completa nos resultados tabulados.

**FinKore comparison.** outside_scope. A pesquisa de percepções não examina registros transacionais, integridade contabilizada, controles de produção ou conformidade jurídica.

**Conditions, risk and counterpoints.** A mediação completa anunciada no resumo corresponde aos coeficientes e ao modelo publicados?

<a id="rev-0235"></a>
### REV-0235 — A média de latência publicada diverge das dez medições da própria tabela

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0003`. [Findings notebook](catalog/snapshots/aae0a36f9d509c0b49c8a1506c162c46cadcec7946f33ee87d486d987b5ca905.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0238](#evd-0238).
- **Learn reuse:** `not_recommended`.

As linhas sustentam o intervalo e o número de confirmações da amostra sintética apresentada. A média de latência impressa carece de base nas linhas visíveis; estimativas de latência em produção e validade financeira exigiriam medições próprias.

**FinKore comparison.** Protótipo de integridade em rede de teste Ethereum privada, com dados financeiros sintéticos.

**Conditions, risk and counterpoints.** As medições por transação reproduzem a média de latência indicada no artigo?

<a id="rev-0237"></a>
### REV-0237 — Questionários, companhias e observações financeiras têm denominadores distintos

- **Origin:** `6da2e7b1-6a4b-4e17-9950-8a07d532664c/FND-0002`. [Findings notebook](catalog/snapshots/4fa050a24c3291d07ac183c6c16fe5f4e595137b7629902ca0cc8e24eed72094.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0240](#evd-0240).
- **Learn reuse:** `not_recommended`.

O modelo é relatado sobre observações cuja unidade e vinculação às duas amostras não estão identificadas na tabela ou na descrição examinada. As 250 linhas tabuladas, por si sós, não fundamentam a contagem de 250 companhias com demonstrações verificadas.

**FinKore comparison.** Estudo de métodos mistos sobre segurança e qualidade de reporte financeiro.

**Conditions, risk and counterpoints.** Podem-se tomar as 250 observações tabuladas como 250 companhias com fatos confirmados nas demonstrações?

<a id="rev-0242"></a>
### REV-0242 — A regressão não sustenta a melhora percentual atribuída à qualidade dos dados

- **Origin:** `103a0f7f-9d58-4fc0-a2b1-33855c76af92/FND-0002`. [Findings notebook](catalog/snapshots/4e1deb1bf913f25502c5e2cb4aac722cb7ab2e37dfbbef8dd7a35f0facea02a8.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0245](#evd-0245).
- **Learn reuse:** `not_recommended`.

A regressão linear sobre escores apresenta uma associação condicional de sinal negativo para esse item no modelo. O coeficiente padronizado expressa desvios-padrão e o modelo apresentado não especifica uma elasticidade; a interpretação percentual positiva diverge tanto do sinal quanto da unidade.

**FinKore comparison.** outside_scope. Respostas de funcionários sobre as características da informação não verificam demonstrações contábeis nem equivalem a validação do IASB ou do FinKore.

**Conditions, risk and counterpoints.** A melhoria percentual de qualidade da informação é sustentada pelo coeficiente, pela unidade e pelas observações publicados?

<a id="rev-0245"></a>
### REV-0245 — A seleção descrita no método não sustenta a contagem de 127 estudos de integridade financeira

- **Origin:** `74b14374-ea50-4db1-bc3e-5e49e111a455/FND-0003`. [Findings notebook](catalog/snapshots/ea29a5d1d9273ca5bc0cd4966fcd29bbf0c405734a23865b293c05d752fd71c0.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0248](#evd-0248).
- **Learn reuse:** `not_recommended`.

O texto publicado deixa indeterminados os critérios e a composição do corpus financeiro. As contagens do resumo não dão suporte verificável à abrangência ou à eficácia financeira dos controles apresentados.

**FinKore comparison.** Revisão apresentada como PRISMA. A divergência é documentada no próprio PDF editorial, sem atribuição de causa.

**Conditions, risk and counterpoints.** Os critérios impressos identificam os 127 trabalhos como evidência sistemática de integridade financeira?

<a id="rev-0250"></a>
### REV-0250 — A ordem de livros e registros e de documentos e formulários não se reproduz pelos números publicados

- **Origin:** `ef2718ad-a6cc-404a-a1e5-75164f99f9ba/FND-0001`. [Findings notebook](catalog/snapshots/5d99692fe948da49be82121caec0da4faf3ab524c2c182aad3d2e12045945fea.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0253](#evd-0253).
- **Learn reuse:** `not_recommended`.

Sob a premissa declarada de mesmos escores e 185 casos na regressão e nos descritivos, a ordem desses dois fatores é invertida pela padronização calculada. Os valores publicados não se reconciliam por arredondamento usual. Uma eventual transformação ou população analítica diferente exigiria documentação adicional. A divergência não invalida por si só o conjunto do estudo.

**FinKore comparison.** outside_scope. A regressão em escores de questionário não testa transações, salvaguarda de ativos ou conformidade em operação.

**Conditions, risk and counterpoints.** Os coeficientes de regressão e a dispersão publicada sustentam a ordem explicativa de duas dimensões documentais?

<a id="rev-0254"></a>
### REV-0254 — Custo simulado zero resulta da premissa de uso gratuito da nuvem privada

- **Origin:** `08590925-f4da-4454-a7d5-ef19962c6f72/FND-0002`. [Findings notebook](catalog/snapshots/0f078bee090edc986a822ef5da31b09f2b11012baadf78cc5493d16a11cb705b.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0257](#evd-0257).
- **Learn reuse:** `needs_more_evidence`.

O zero é interpretável dentro do recorte de cobrança do modelo. Uma estimativa de custo econômico completo exigiria incluir os recursos privados e outras despesas fora do cenário de cobrança.

**FinKore comparison.** Simulação de escalonamento de fluxos científicos em nuvem híbrida, com prazos e configuração de recursos experimentais.

**Conditions, risk and counterpoints.** Que custos são abrangidos quando a simulação informa custo zero para uma execução?

<a id="rev-0256"></a>
### REV-0256 — A justificativa do probit descreve desfecho diferente da variável definida para o modelo

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0002`. [Findings notebook](catalog/snapshots/ef3ed5a39eac8b3b2194cb92da06a7d86d61ba2cb88ef60e26f97741e04165fe.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0259](#evd-0259).
- **Learn reuse:** `not_recommended`.

A regressão publicada não sustenta uma estimativa do engajamento empreendedor descrito nesse parágrafo. As associações tabuladas podem ser lidas somente em relação à intenção declarada de adoção, sob os limites da pesquisa.

**FinKore comparison.** outside_scope. A pesquisa de intenção não é uma avaliação de operações registradas, de segurança técnica de pagamentos ou de inclusão efetivamente observada.

**Conditions, risk and counterpoints.** Qual desfecho e quais covariáveis pertencem ao probit cujos coeficientes são reportados?

<a id="rev-0257"></a>
### REV-0257 — A comparação de erro entre rede convolucional e floresta mistura arquitetura e janela de observação

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0003`. [Findings notebook](catalog/snapshots/ef3ed5a39eac8b3b2194cb92da06a7d86d61ba2cb88ef60e26f97741e04165fe.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0260](#evd-0260).
- **Learn reuse:** `not_recommended`.

O contraste descreve dois pipelines nestas condições. A diferença não isola o efeito da arquitetura, pois janela de atributos e população elegível também variam; a proporção 8:1:1, por si só, não identifica um teste pareado.

**FinKore comparison.** Preprint de previsão de receitas trimestrais em fabricantes chineses, com dados financeiros e de opinião pública.

**Conditions, risk and counterpoints.** A melhoria reportada mede o efeito de trocar apenas a arquitetura preditiva?

<a id="rev-0259"></a>
### REV-0259 — O artigo publica duas comparações de acurácia sem identificar populações distintas

- **Origin:** `5ea89546-7bc5-48bd-a840-14260a9db4f1/FND-0001`. [Findings notebook](catalog/snapshots/da7be52470fcce283c75a7045eba0159151a7321213d5c7b7c066f4441b2e48c.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0262](#evd-0262).
- **Learn reuse:** `not_recommended`.

O PDF não sustenta uma estimativa comparativa única e verificável para detecção. As duas passagens poderiam corresponder a conjuntos ou condições diferentes, mas isso não é documentado no recorte. Detecção de anomalia e preservação íntegra de transações são desfechos separados.

**FinKore comparison.** outside_scope. A leitura não testa mecanismos de segurança, confiabilidade do sistema ou conformidade financeira.

**Conditions, risk and counterpoints.** Que população e qual comparador sustentam os efeitos de detecção de anomalias reportados?

<a id="rev-0265"></a>
### REV-0265 — A verificação final de reembolso pode alterar o valor após as aprovações anteriores

- **Origin:** `b090d9d6-8ea4-49da-beb1-b77723b5c59b/FND-0002`. [Findings notebook](catalog/snapshots/12412a77b334e3e51c6b34ee416f274c5f57c4997ce60f4470f1d70266e9b83a.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0268](#evd-0268).
- **Learn reuse:** `needs_more_evidence`.

O cenário expõe uma pergunta sobre a validade atual das decisões anteriores após mudança de valor. Quando o valor for fato relevante declarado, APPROVAL-VALIDITY-003 impede que uma decisão que deixou de corresponder aos fatos satisfaça ou rejeite o requisito; a fonte não define esse vínculo para o seu sistema.

**FinKore comparison.** Discussão de informatização de reembolso universitário. Relação already_addressed para fatos declarados, conforme spec/approvals/validity.md; nenhuma aprovação de regra adicional.

**Conditions, risk and counterpoints.** Que fato precisa corresponder ao valor após uma modificação na verificação final para que uma decisão anterior permaneça efetiva?

<a id="rev-0272"></a>
### REV-0272 — As porcentagens do estudo UPPAAL são razões contra limites assumidos

- **Origin:** `4e5709e1-f4cb-4da0-b886-dcfaa0a7db84/FND-0001`. [Findings notebook](catalog/snapshots/90a6af22d5e11485da7a03a7022a00d7aae26fb5e68d7477b61492c6a2d2f172.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0275](#evd-0275).
- **Learn reuse:** `needs_more_evidence`.

Os percentuais normalizam métricas de uma execução relatada. Os denominadores não são observações de outro sistema e o percentual de estados não mede cobertura do espaço alcançável. A ausência de violações relatada refere-se ao modelo e às propriedades TCTL especificadas, sob as hipóteses adotadas.

**FinKore comparison.** outside_scope. Evidência metodológica em caso de sistema autônomo, sem conteúdo financeiro normativo.

**Conditions, risk and counterpoints.** As porcentagens contam ganhos de desempenho comparados ou expressam uma normalização contra limites assumidos?

<a id="rev-0273"></a>
### REV-0273 — A probabilidade estimada a partir de requisitos pressupõe um perfil operacional já coletado

- **Origin:** `4e5709e1-f4cb-4da0-b886-dcfaa0a7db84/FND-0002`. [Findings notebook](catalog/snapshots/90a6af22d5e11485da7a03a7022a00d7aae26fb5e68d7477b61492c6a2d2f172.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0276](#evd-0276).
- **Learn reuse:** `needs_more_evidence`.

Uma formalização de condições de falha esclarece dependências e pode descobrir defeitos documentais. O valor calculado depende do perfil de uso e da modelagem escolhida e, por si só, não mede falhas de um sistema financeiro em operação.

**FinKore comparison.** Tese de 2009 sobre análise de grafos de causa e efeito e quantificação de confiabilidade em estágios iniciais.

**Conditions, risk and counterpoints.** Que insumo adicional permite transformar uma condição de falha em uma probabilidade estimada de ocorrência?

<a id="rev-0274"></a>
### REV-0274 — A preparação do experimento é apresentada no futuro e as tabelas carecem de origem observável

- **Origin:** `a0c4dcc2-2f77-4753-b2aa-6b4cd0b15809/FND-0001`. [Findings notebook](catalog/snapshots/30ef5340d997d034ab463125e922544b52e298b4cedc8bc2cf009b39bfa2c4d8.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0277](#evd-0277).
- **Learn reuse:** `not_recommended`.

O texto descreve uma proposta de avaliação e uma comparação numérica. Para tratar seus valores como desempenho medido, é necessária a evidência de que o experimento foi executado e de quais condições produziram cada observação.

**FinKore comparison.** Resultado documental sobre as seções de um artigo de 2025. Disponibilidade e vazão também não determinam, por si sós, recuperação correta do estado financeiro.

**Conditions, risk and counterpoints.** Quais dados e observações do experimento permitiriam reproduzir as tabelas e verificar o estado recuperado?

<a id="rev-0276"></a>
### REV-0276 — A revisão apresenta as camadas de assurance como hipóteses ainda sem avaliação

- **Origin:** `458b5142-b9d2-4740-b337-01c5d4b67a11/FND-0001`. [Findings notebook](catalog/snapshots/0c12d192fe8ea4199f6ecf9695e77c4347a29f532e1ac614529ce61224443d4f.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0279](#evd-0279).
- **Learn reuse:** `needs_more_evidence`.

A estrutura fornece questões diferentes para benchmark, revisão de defeitos e mudanças aceitas em produção. O artigo não dá um ensaio do quadro nem uma estimativa conjunta de redução de defeitos. A falta do fluxo de seleção também limita a reconstrução independente da cobertura exata do corpus.

**FinKore comparison.** outside_scope. Evidência metodológica para revisão de software, sem validação externa do quadro e sem requisito financeiro aceito.

**Conditions, risk and counterpoints.** A revisão avaliou empiricamente as camadas propostas de assurance de código gerado?

<a id="rev-0277"></a>
### REV-0277 — As somas de quadrados não sustentam o R² ajustado publicado para Nairobi City County

- **Origin:** `c8c5c9f6-9db5-4521-ab83-021da6c8d60f/FND-0001`. [Findings notebook](catalog/snapshots/d6f466bee51a5342a5de96cafd008efff91b33ce97208c18eb0cca45cae15048.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0280](#evd-0280).
- **Learn reuse:** `not_recommended`.

A diferença excede o arredondamento usual dos valores apresentados. O cálculo apenas confere compatibilidade das tabelas e não identifica o ajuste verdadeiro. A afirmação de que os cinco controles respondem por 78,5% da variação também não decorre causalmente da descrição associativa.

**FinKore comparison.** outside_scope. Conferência das tabelas de um levantamento, sem generalização nem aceitação de requisito financeiro.

**Conditions, risk and counterpoints.** O R² ajustado citado é compatível com a ANOVA publicada para o Modelo 1 com intercepto?

<a id="rev-0279"></a>
### REV-0279 — A predição de falhas de API usa rótulos produzidos pelas próprias variáveis sintéticas

- **Origin:** `9dfa4c0a-701d-4c85-a1a5-132c24503ce9/FND-0002`. [Findings notebook](catalog/snapshots/8e7251d9bdbfe958d8d963d7d5a73b4ddf4465ca9c0ae8dea02e8d53a2dc9328.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0282](#evd-0282).
- **Learn reuse:** `not_recommended`.

O particionamento testa recuperação de um critério de rotulagem construído em uma população simulada. O escore relatado não estabelece recuperação de falhas observadas em produção nem preservação de resultados financeiros. A tabela gráfica não confirma a comparação com o ensemble.

**FinKore comparison.** outside_scope. Evidência descritiva de um ensaio sintético, sem validação do comportamento financeiro de um serviço.

**Conditions, risk and counterpoints.** A avaliação do artigo compara previsões com defeitos de API rotulados de forma independente?

<a id="rev-0281"></a>
### REV-0281 — A propriedade de alcance existencial não sustenta um prazo máximo universal

- **Origin:** `8d55a868-60de-4d73-a90f-87f1fc231bc3/FND-0001`. [Findings notebook](catalog/snapshots/1a2090832e09622396b23cb8da93b213b39aac4fd8d174050c1cda3a9bb999dc.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0284](#evd-0284).
- **Learn reuse:** `not_recommended`.

O caminho testemunha que o estado pode ser alcançado no tempo estipulado no modelo. Para afirmar limite universal, a propriedade precisa excluir caminhos admissíveis que ultrapassem a condição.

**FinKore comparison.** Leitura estática de verificação publicada de modelo de bilheteria. O domínio, a configuração e o modelo limitam a inferência. O resultado não sustenta validação transacional financeira.

**Conditions, risk and counterpoints.** Como fazer o quantificador e as condições da propriedade corresponderem ao prazo de uma obrigação na especificação?

<a id="rev-0289"></a>
### REV-0289 — O exemplo de transferência marca Pass com resultado esperado em linguagem aberta

- **Origin:** `3656d0c0-614a-48db-ad60-64689174e308/FND-0001`. [Findings notebook](catalog/snapshots/c1edb83e323bed40545b337ad6a03e116a10c27447472534c9233b8fc0c41580.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0292](#evd-0292).
- **Learn reuse:** `needs_more_evidence`.

Para verificar o mesmo caso de forma independente, a descrição precisa apontar o estado esperado de cada conta e o registro da operação. A marca Pass sozinha não identifica esses predicados.

**FinKore comparison.** Resultado documental sobre a tabela de casos de amostra de um protótipo. A suíte e sua execução não foram reproduzidas neste recorte.

**Conditions, risk and counterpoints.** Quais diferenças exatas de estado e quais registros identificariam uma transferência corretamente observada no caso?

<a id="rev-0295"></a>
### REV-0295 — A média de defeitos tem sinal positivo no escore de avaliação da biblioteca de testes

- **Origin:** `f47fc2af-d3ce-4761-bb09-f20cca66928d/FND-0001`. [Findings notebook](catalog/snapshots/6743946e3cf4075b02dbff2197a411de5c0926f41732232619d26226026a4953.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0298](#evd-0298).
- **Learn reuse:** `needs_more_evidence`.

O escore valoriza a contagem de defeitos sob a codificação adotada, compatível com avaliação da capacidade de descoberta. Para conhecer qualidade do sistema e cobertura financeira, é preciso relacionar defeitos e testes aos respectivos comportamentos.

**FinKore comparison.** Estudo de melhoria de processo em um banco, com dados retrospectivos relatados e escore sensível à orientação e aos pesos dos indicadores. O resultado não equivale a uma medida de operações financeiramente corretas.

**Conditions, risk and counterpoints.** Como distinguir, entre os indicadores, capacidade de detectar defeitos e qualidade financeira dos comportamentos de fato testados?

<a id="rev-0297"></a>
### REV-0297 — Dois recortes temporais aparecem no método da revisão de fintech

- **Origin:** `975021ba-e8e4-405b-bc54-2d74b5d8b87d/FND-0001`. [Findings notebook](catalog/snapshots/ba643f84e2e88d17c0bcd48e6d678d60b17d1f2435863b63eb0034d7a713ccf9.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0300](#evd-0300).
- **Learn reuse:** `not_recommended`.

Uma busca ampla e um recorte de análise poderiam coexistir, mas o artigo não informa quais registros ou totais correspondem a cada recorte. A conclusão não sustenta a data final efetivamente coberta nem a representação de tendências pós-pandemia sem esclarecer o corpus.

**FinKore comparison.** outside_scope. A revisão não estabelece comportamento financeiro ou comprovação de tecnologias atuais.

**Conditions, risk and counterpoints.** O método permite verificar um único recorte temporal para os artigos sintetizados?

<a id="rev-0302"></a>
### REV-0302 — O teste de percepção compara a média das respostas ao ponto neutro da escala

- **Origin:** `1cf68289-b961-4c67-9a08-5090ffc4b286/FND-0002`. [Findings notebook](catalog/snapshots/b223895a0dda618d6d6e8969ed29992b18e2efec3b5694d60b1def6d5b996d83.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0305](#evd-0305).
- **Learn reuse:** `not_recommended`.

O desvio confirma a direção das respostas relatadas sob esse teste. Não compara a precisão observada de demonstrações antes e depois do uso do sistema nem testa um efeito causal. A troca de nome deixa a sub-hipótese com atribuição interna incerta.

**FinKore comparison.** Questionário com empregados de uma sede bancária no Iraque e análise descritiva das respostas.

**Conditions, risk and counterpoints.** O teste principal compara estados contábeis verificados ou a média de respostas com um ponto da escala?

<a id="rev-0306"></a>
### REV-0306 — O texto descreve 85% de melhora, enquanto a tabela mostra uma taxa final de 85%

- **Origin:** `4291651e-6194-4a16-ba37-efe07e50bfa5/FND-0002`. [Findings notebook](catalog/snapshots/0e7b0b2a6873451eb68e941d1401a6da5a17b4feaf05a5817767ea7b8c357798.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0309](#evd-0309), [EVD-0285](#evd-0285) e [EVD-0297](#evd-0297).
- **Learn reuse:** `not_recommended`.

O 85% funciona como taxa final na linha publicada. Os valores da tabela não sustentam essa mesma cifra como tamanho da melhora sem outra definição ou comparação. A conferência aritmética não verifica detecção de fraude em produção.

O estudo de teste preditivo usa uma acurácia simulada de 84% como melhoria sem identificar uma base comparável. No estudo das cooperativas, 65% representa a variação explicada do escore do questionário. Antes de usar um percentual para decidir sobre um controle financeiro, identifique o resultado observado, a unidade, a população e o valor de comparação. Um ganho de produtividade também exige medir os custos de revisão para fundamentar um retorno líquido.

**FinKore comparison.** Comparação apresentada em artigo de síntese sobre computação quântica financeira. A conferência se restringe à consistência das unidades no PDF.

**Conditions, risk and counterpoints.** Que grandeza o 85% representa no texto e na tabela de alerta precoce?

<a id="rev-0312"></a>
### REV-0312 — A função objetivo da busca mede a cobertura selecionada para geração de testes

- **Origin:** `a34aba2f-919e-4768-b740-a30fe75f11dc/FND-0001`. [Findings notebook](catalog/snapshots/89f0006a5511484b3cec1720123acdee6a3136ad32d741031862fff570e27ac9.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0315](#evd-0315).
- **Learn reuse:** `needs_more_evidence`.

O escore orienta escolha de entradas que atingem o objetivo de cobertura. Para verificar um comportamento financeiro, ainda é preciso observar o resultado exigido pela especificação correspondente.

**FinKore comparison.** Revisão metodológica de engenharia de software; a observação é conceitual e depende da representação e do critério escolhidos.

**Conditions, risk and counterpoints.** Que critério de cobertura informa a geração de casos e que observação separada estabelece o resultado financeiro esperado?

<a id="rev-0313"></a>
### REV-0313 — Gerar um monitor a partir de um teste financeiro exige explicitar a classe de entradas

- **Origin:** `a34aba2f-919e-4768-b740-a30fe75f11dc/FND-0002`. [Findings notebook](catalog/snapshots/89f0006a5511484b3cec1720123acdee6a3136ad32d741031862fff570e27ac9.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0316](#evd-0316).
- **Learn reuse:** `needs_more_evidence`.

O caso exercitado contém a observação para um valor. Generalizar o monitor precisa de documentação da classe, condições e resultados esperados; a faixa apresentada é hipótese ilustrativa e deixa a equivalência financeira em aberto.

**FinKore comparison.** Estudo de integração entre testes anteriores à execução e verificação em tempo de execução; exemplo ilustrativo, sem uma implementação financeira avaliada.

**Conditions, risk and counterpoints.** Que informação precisa acompanhar um caso de teste para publicar a intenção de generalização no monitor?

<a id="rev-0316"></a>
### REV-0316 — Redução de escalonamentos não determina a acurácia de detecção de risco

- **Origin:** `ced8e23d-ae7a-4027-8ede-65518701a0a7/FND-0001`. [Findings notebook](catalog/snapshots/4ee3428a38de105a723d32b8a638d65f84f4c912ba5f45347742660874d7f6ff.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0319](#evd-0319).
- **Learn reuse:** `needs_more_evidence`.

A métrica acompanha volume de revisão posterior a alertas. Precisa de rótulos independentes e denominadores para estimar acurácia, falsos negativos ou efeito sobre ilícitos.

**FinKore comparison.** Discussão de harmonização de monitoramento, prevenção de lavagem e ESG com exemplos institucionais anonimizados.

**Conditions, risk and counterpoints.** A queda de alertas encaminhados mede acerto do sistema, mudança de carga operacional ou ambos?

<a id="rev-0317"></a>
### REV-0317 — O estudo citado não sustenta a concordância entre revisores atribuída à adoção de blockchain

- **Origin:** `ab855df9-9263-4c92-93fa-e7edf0e6aec7/FND-0001`. [Findings notebook](catalog/snapshots/1f1d42b50e7b9e4222ab864e5d274989431b819e3e85ae28e7e605e1a891b188.gz).
- **Evidence assessment:** `not_supported`. **Progress:** `limited`.
- **Evidence for reuse:** [EVD-0320](#evd-0320).
- **Learn reuse:** `not_recommended`.

O 90% não pode ser atribuído ao desenho da referência citada. O tamanho da amostra do questionário e suas associações não preenchem essa lacuna de proveniência.

**FinKore comparison.** Revisão narrativa sobre aplicações de FinTech e blockchain em sistemas contábeis, com conferência da citação de uma métrica.

**Conditions, risk and counterpoints.** Qual fonte e qual procedimento documentam o acordo entre revisores atribuído à adoção de blockchain?

<a id="rev-0319"></a>
### REV-0319 — Em traços com um único valor, participantes substituíram uma variável por constante

- **Origin:** `e0d2acfc-3387-4422-950f-db5e7bcad830/FND-0001`. [Findings notebook](catalog/snapshots/af691f38a5b113375e5d431e9584a94761df8e9e3d6690d5c703424374842efc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0322](#evd-0322).
- **Learn reuse:** `needs_more_evidence`.

Uma família de exemplos que mantém um parâmetro fixo pode ocultar a diferença entre duas hipóteses sobre um invariante, ainda que o verificador trate essas hipóteses de modo diferente.

**FinKore comparison.** Estudo local de interação com um jogo de descoberta de invariantes. O autor sugeriu diversificar os traços, mas a seção não mede o resultado dessa intervenção nem a validade de controles financeiros.

**Conditions, risk and counterpoints.** Um conjunto de exemplos possibilita distinguir dependência em uma variável e coincidência com um valor fixo?

<a id="rev-0320"></a>
### REV-0320 — A semântica com ciclo implícito preserva a sequência e abstrai a duração

- **Origin:** `e0d2acfc-3387-4422-950f-db5e7bcad830/FND-0002`. [Findings notebook](catalog/snapshots/af691f38a5b113375e5d431e9584a94761df8e9e3d6690d5c703424374842efc.gz).
- **Evidence assessment:** `supported_with_limits`. **Progress:** `reviewed`.
- **Evidence for reuse:** [EVD-0323](#evd-0323).
- **Learn reuse:** `needs_more_evidence`.

O modelo de base permite avaliar a ordem cíclica das transições. Uma conclusão sobre um prazo em tempo real depende de uma representação temporal e de condições próprias, como as extensões temporizadas que a dissertação distingue para SFC.

**FinKore comparison.** Dissertação de doutorado sobre semântica e verificação de software para controladores programáveis, com modelos formais e recortes de linguagem.

**Conditions, risk and counterpoints.** Que parte do comportamento temporal é representada pelos modelos implícitos de ciclo?

## Evidence catalog

<a id="evd-0001"></a>
### EVD-0001 — An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems

- **Study:** *An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems*. **Authors (as verified in source):** Mikhaylov Bogdan; Omorov Akzholbek; Izripov Iusup. **Year/version:** 2026; European Journal of Technical and Natural Sciences, No. 4; DOI 10.29013/EJTNS-26-4-82-90.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0001`, `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0002`, `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0006`.
- **Venue/type in inspected version:** European Journal of Technical and Natural Sciences, No. 4; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-01 / `doi:10.29013/ejtns-26-4-82-90`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 5; printed p. 86, paragraph after equation (1).
- **Attribution and context:** The authors propose a currency quantum and common rounding configuration. This sentence distinguishes internal calculation accuracy from circulation units. The reviewed method is architectural synthesis, not an independent deployment trial.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Higher accuracy may be used for internal calculations.

**Limits/version notes:** Text extraction checked; page-image rendering was unavailable, so equations were not visually validated or transcribed. The currency-wide policy is the authors’ design, not an existing FinKore requirement.

<a id="evd-0002"></a>
### EVD-0002 — An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems

- **Study and authors:** same underlying work as [EVD-0001](#evd-0001); this is another passage, not independent evidence.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0002`.
- **Venue/type in inspected version:** same work as EVD-0001; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-01 / `doi:10.29013/ejtns-26-4-82-90`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 6; printed p. 87, paragraph after equation (3).
- **Attribution and context:** The quoted clause concerns reusing one request key with different normalized content. The passage also distinguishes at-most-one financial change from guaranteed processing.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> should lead to a conflict

**Limits/version notes:** Same architectural proposal as EVD-0001. The cited stream-processing reference was not independently checked; the clause is presented here as this paper’s recommendation.

<a id="evd-0003"></a>
### EVD-0003 — An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems

- **Study and authors:** same underlying work as [EVD-0001](#evd-0001); this is another passage, not independent evidence.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0006`.
- **Venue/type in inspected version:** same work as EVD-0001; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-01 / `doi:10.29013/ejtns-26-4-82-90`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 6; printed p. 87, paragraph after equation (2).
- **Attribution and context:** The paper expressly limits the sufficiency of per-currency balance. It cites Ellerman (2014); that underlying work was not independently verified.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> an erroneous or duplicate transaction can still appear balanced

**Limits/version notes:** Same work, not independent corroboration. Ledger recognition and posting remain outside Core scope; the quotation alone does not define accounting validity.

<a id="evd-0004"></a>
### EVD-0004 — Temporal Consistency Models for Financial Data Processing in Distributed Systems

- **Study:** *Temporal Consistency Models for Financial Data Processing in Distributed Systems*. **Authors (as verified in source):** Janardhan Reddy Chejarla. **Year/version:** null.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0003`.
- **Venue/type in inspected version:** International Journal of Computational and Experimental Science and Engineering; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-03 / `doi:10.22399/ijcesen.4967`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.ijcesen.com/index.php/ijcesen/article/view/4967); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph 2; physical page null; printed page null.
- **Attribution and context:** The abstract announces a model combining clocks and epochs. This is a claim about the proposed model; no protocol proof or availability assumption was independently established.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> linearizability of causally related transactions

**Limits/version notes:** DOI 10.22399/ijcesen.4967 verified on the page; publication date null in retrieved excerpt. The quotation is verifiable, but insufficient to establish the broader causal/total-order argument.

<a id="evd-0005"></a>
### EVD-0005 — Data analytics and internal controls in U.S. financial systems: A review of fraud detection and financial reporting integrity

- **Study:** *Data analytics and internal controls in U.S. financial systems: A review of fraud detection and financial reporting integrity*. **Authors (as verified in source):** Francesca Nyarkoa Kobla; Jessica Fosua Agyei. **Year/version:** 2026; Magna Scientia Advanced Biology and Pharmacy 18(02), 82–95; DOI 10.30574/msabp.2026.18.2.0060.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0004`.
- **Venue/type in inspected version:** Magna Scientia Advanced Biology and Pharmacy 18(02); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-02 / `doi:10.30574/msabp.2026.18.2.0060`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://msabp.magnascientiapub.com/sites/default/files/fulltext_pdf/MSABP-2026-0060.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 7; printed p. 88, §5.2.
- **Attribution and context:** The review distinguishes prevention, detection and correction. Its examples connect authorization and approval with prevention and exception monitoring with detection; these examples cite earlier literature not independently reviewed.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Preventive controls aim to minimize the risk of misconduct

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0006"></a>
### EVD-0006 — Audit trails, financial transparency, and internal control effectiveness in public financial management systems

- **Study:** *Audit trails, financial transparency, and internal control effectiveness in public financial management systems*. **Authors (as verified in source):** Oladapo Olatinsu; Cordilia Eke. **Year/version:** 2025; PDF header IJRM 7(2), 1352–1363; DOI 10.33545/26648792.2025.v7.i1n.556.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0005`, `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0009`.
- **Venue/type in inspected version:** International Journal of Research in Management 7(2) in PDF; issue path conflicts; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-04 / `doi:10.33545/26648792.2025.v7.i1n.556`; `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-08 / `doi:10.47191/jefms/v7-i1-50`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.managementpaper.net/archives/2025/vol7issue1/PartN/7-2-178-924.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 4; printed p. 1355, §2.4.
- **Attribution and context:** Cross-sectional questionnaire study of 420 officials in Nigeria, Kenya and Ghana. The source’s outcome measures are organizational constructs, not implementation execution results.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Primary data were collected using a structured,

**Limits/version notes:** The file path says vol7issue1 and DOI contains i1n while the PDF header says 7(2); issue identity needs editorial reconciliation. Sampling text does not independently establish causal identification.

**Quotation revision (2026-11-16):** shortened before an extraction-damaged hyphenated word; no missing glyph was reconstructed.

<a id="evd-0007"></a>
### EVD-0007 — Cybersecurity Awareness, Policy Compliance, and Financial Data Protection in Accounting Information Systems: Evidence from Somali Financial Institutions

- **Study:** *Cybersecurity Awareness, Policy Compliance, and Financial Data Protection in Accounting Information Systems: Evidence from Somali Financial Institutions*. **Authors (as verified in source):** Nasro Khalif Abdullahi; Abdullahi Salad Abdi (manuscript spelling). **Year/version:** 2026 preprint; DOI displayed 10.21203/rs.3.rs-10034791/v1.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0007`.
- **Venue/type in inspected version:** Research Square preprint, author manuscript viewed through ResearchGate; preprint/author manuscript. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-06 / `doi:10.21203/rs.3.rs-10034791/v1`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.researchgate.net/publication/408649730_Cybersecurity_Awareness_Policy_Compliance_and_Financial_Data_Protection_in_Accounting_Information_Systems_Evidence_from_Somali_Financial_Institutions); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** HTML full-manuscript transcription, §5.3, first limitation; printed label Page 17 follows §5.2. Physical PDF page null.
- **Attribution and context:** The preprint explicitly limits causal conclusions and reports self-reported protection rather than observed incidents or forensic evidence. This is the authors’ limitation, not an inference that training has no value.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the cross-sectional design prevents causal inference.

**Limits/version notes:** Research Square primary landing page was inaccessible. ResearchGate profile expands the second author to Abdullahi Salad Abdi Sh. Ahmed, unlike the displayed manuscript. Identity/version reconciliation remains pending; no claim of peer review.

<a id="evd-0008"></a>
### EVD-0008 — Impact of Data Privacy and Cybersecurity in Accounting Information Systems on Financial Transparency

- **Study:** *Impact of Data Privacy and Cybersecurity in Accounting Information Systems on Financial Transparency*. **Authors (as verified in source):** Hozyfa Shafa; Ashraful Islam. **Year/version:** 2025; International Journal of Scientific Interdisciplinary Research 6(1), 254–292; DOI 10.63125/xs0xt970.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0008`.
- **Venue/type in inspected version:** International Journal of Scientific Interdisciplinary Research 6(1); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-07 / `doi:10.63125/xs0xt970`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ijsir.org/index.php/IJSIR/article/download/30/30); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 1; printed p. 254, Abstract. Methods checked at physical pp. 18–20; printed pp. 271–273.
- **Attribution and context:** The abstract reports complementarity between organizational privacy/security maturity and transparency. The inspected methods describe a ten-year panel without identifying the actual years and organizations in that passage.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the interaction between privacy and cybersecurity demonstrated a complementary effect

**Limits/version notes:** Header says September 2025; first-page publication date says 14 October 2025. No redaction algorithm or FinKore event model is evaluated. Dataset/identification and broader results require further review.

<a id="evd-0009"></a>
### EVD-0009 — The Effects of Information Systems and the Utilization of Information Technology on the Quality of Financial Reports with Internal Control as Moderation

- **Study:** *The Effects of Information Systems and the Utilization of Information Technology on the Quality of Financial Reports with Internal Control as Moderation*. **Authors (as verified in source):** Cafriana Christin Bakker; Parawiyati; Dyah Ani Pangastuti. **Year/version:** 2024; Journal of Economics, Finance and Management Studies 7(1), 476–482; DOI 10.47191/jefms/v7-i1-50.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0009`.
- **Venue/type in inspected version:** Journal of Economics, Finance and Management Studies 7(1); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-08 / `doi:10.47191/jefms/v7-i1-50`; `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-04 / `doi:10.33545/26648792.2025.v7.i1n.556`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ijefm.co.in/v7i1/Doc/50.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 1/printed p. 476, Abstract; physical p. 4/printed p. 479, paragraph explaining internal-control significance.
- **Attribution and context:** This is the authors’ abstract wording. The body reports a direct-model significance value of 0.056 against 0.05 in a 56-respondent questionnaire study; that does not establish absence of a causal effect.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Internal control does not affect the quality of financial reports.

**Limits/version notes:** Numeric value was checked in explanatory prose rather than inferred from table layout. The title says moderation while the body also analyzes indirect paths; model interpretation needs care. No statistical reanalysis performed.

<a id="evd-0010"></a>
### EVD-0010 — Implementation of internal control and utilization of accounting information systems on the financial quality of PT. Misool Eco Resort (Case study in South Misol Islands, Raja Ampat Regency)

- **Study:** *Implementation of internal control and utilization of accounting information systems on the financial quality of PT. Misool Eco Resort (Case study in South Misol Islands, Raja Ampat Regency)*. **Authors (as verified in source):** Ruth Octaviani P. Wermasubun; Linjte Kalangi; Heince R. N. Wokas. **Year/version:** 2025; The Contrarian: Finance, Accounting, and Business Research 4(1), 37–46; DOI 10.58784/cfabr.230.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0010`.
- **Venue/type in inspected version:** The Contrarian: Finance, Accounting, and Business Research 4(1); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-09 / `doi:10.58784/cfabr.230`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://jurnal.ywnr.org/index.php/cfabr/article/download/230/292); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 1; printed p. 37, Abstract; corresponding discussion physical p. 6/printed p. 42.
- **Attribution and context:** A qualitative single-company case reports favorable system speed and usability alongside unresolved synchronization. It supplies no universal freshness bound or demonstrated stale-authorization incident.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> However, issues such as data synchronization between branches and headquarters remain.

**Limits/version notes:** PDF distinguishes acceptance on 28 May from online publication on 29 May; manifest date is 28 May. Author initials are retained as printed, not expanded.

<a id="evd-0011"></a>
### EVD-0011 — The Effect of Understanding of Accounting Standards and Internal Control Systems on the Quality of Financial Statements with the Application of Accounting Software as a Moderating Variable

- **Study:** *The Effect of Understanding of Accounting Standards and Internal Control Systems on the Quality of Financial Statements with the Application of Accounting Software as a Moderating Variable*. **Authors (as verified in source):** Desmia Rahmadani; Dwiyanjana Santyo Nugroho. **Year/version:** 2023; The ES Accounting and Finance 1(03), 135–142.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0011`.
- **Venue/type in inspected version:** The ES Accounting and Finance 1(03); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-14 / `doi:10.58812/esaf.v1i03.101`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://esj.eastasouth-institute.com/index.php/esaf/article/download/101/89); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 1; printed p. 135, Introduction.
- **Attribution and context:** The introduction presents editing/recalculation as a software convenience and cites prior literature. It does not identify whether the records are drafts or committed history.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the accountant only has to edit the wrong data

**Limits/version notes:** First-page DOI is issue-level 10.58812/esaf.v1.i03; full article DOI 10.58812/esaf.v1i03.101 remains the manifest identifier, not independently confirmed here. The cited prior work is not independently verified.

<a id="evd-0012"></a>
### EVD-0012 — Conflict Resolution Strategies in Financial Data Replication Systems

- **Study:** *Conflict Resolution Strategies in Financial Data Replication Systems*. **Authors (as verified in source):** Abhilash Katari. **Year/version:** PDF says January 2020, IJSR 9(1); DOI 10.21275/SR24926100330.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0012`.
- **Venue/type in inspected version:** International Journal of Science and Research 9(1) in PDF; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-16 / `doi:10.21275/sr24926100330`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.ijsr.net/archive/v9i1/SR24926100330.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 4; printed p. 1977, §5.1.2 Limitations.
- **Attribution and context:** The article describes the discard risk of LWW, while noting settings where selecting recent data is useful. It does not test FinKore approval aggregation.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Earlier changes may be overwritten, leading to potential data loss.

**Limits/version notes:** Date carried by the header is reported, not reconciled with DOI registration chronology. Architecture recommendations and case-study claims are not treated as verified deployments.

<a id="evd-0013"></a>
### EVD-0013 — Operationalizing AI-Ready Data Pipelines: Preparing Financial Data for Real-Time Machine Learning Systems

- **Study:** *Operationalizing AI-Ready Data Pipelines: Preparing Financial Data for Real-Time Machine Learning Systems*. **Authors (as verified in source):** Pavan Kumar Mantha. **Year/version:** 2023; IJFMR 5(3), identifier IJFMR230368684.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0013`.
- **Venue/type in inspected version:** International Journal for Multidisciplinary Research 5(3); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-20 / `doi:10.36948/ijfmr.2023.v05i03.68684`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.ijfmr.com/papers/2023/3/68684.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 9; printed p. 9, §5.2.
- **Attribution and context:** The article distinguishes event-time processing from consumption time and discusses lateness/window tradeoffs. Its streaming architecture preferences are not FinKore obligations.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> what time the event actually happened instead of the time the data was consumed

**Limits/version notes:** Full DOI from the manifest was not independently confirmed on the inspected first page. No regulatory claim or timing algorithm validated.

<a id="evd-0014"></a>
### EVD-0014 — Deep Learning Architectures for Sequential Decision-Making in Financial Systems: From Fraud Detection to Risk Management

- **Study:** *Deep Learning Architectures for Sequential Decision-Making in Financial Systems: From Fraud Detection to Risk Management*. **Authors (as verified in source):** Bingying Jiang; Jialei Cao; Yutong Tan; Shi Qiu. **Year/version:** 2025; Journal of Banking and Financial Dynamics 9(9), 1–11; DOI 10.55220/2576-6821.v9.631.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0014`.
- **Venue/type in inspected version:** Journal of Banking and Financial Dynamics 9(9); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-23 / `doi:10.55220/2576-6821.v9.631`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ecsenet.com/index.php/2576-6821/article/download/631/242); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 2; printed p. 2, Introduction, paragraph beginning “Despite these advances”.
- **Attribution and context:** The review identifies non-stationarity as a difficulty in financial modeling. It does not define a FinKore condition evaluation or prove that every prediction requires one retention architecture.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> statistical properties change over time due to evolving market conditions

**Limits/version notes:** Quoted concept is discussed with a citation to prior literature, not independently verified as a new result. Model performance and compliance statements were not audited.

<a id="evd-0015"></a>
### EVD-0015 — Application Programming Interface (API) And Management of Web-Based Accounting Information System (AIS): Security of Transaction Processing System, General Ledger and Financial Reporting System

- **Study:** *Application Programming Interface (API) And Management of Web-Based Accounting Information System (AIS): Security of Transaction Processing System, General Ledger and Financial Reporting System*. **Authors (as verified in source):** Olubunmi Omotayo Efuntade; Alani Olusegun Efuntade. **Year/version:** PDF volume 9(6), 2023; DOI 10.56201/jafm.v9.no6.2023.pg1.18.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0015`.
- **Venue/type in inspected version:** Journal of Accounting and Financial Management 9(6) in PDF; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-25 / `doi:10.56201/jafm.v9.no6.2023.pg1.18`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.iiardjournals.org/get/JAFM/VOL.%209%20NO.%206%202023/APPLICATION%20PROGRAMMING%20INTERFACE.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Abstract, printed p. 1; physical PDF page null (extractor provides no physical mapping).
- **Attribution and context:** The exploratory paper describes interface-based access and integration. This passage does not establish equivalent monetary or failure semantics between connected applications.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> an API is a contract between pieces of applications

**Limits/version notes:** The preceding notebook reports a 2026 landing-page date; that discrepancy remains unresolved. IFRS claims in the paper were not treated as authoritative accounting requirements.

<a id="evd-0016"></a>
### EVD-0016 — Reliable Distributed Transactions in Microservices-Based Payment Systems: Consistency, Fault Tolerance, and Scalability

- **Study:** *Reliable Distributed Transactions in Microservices-Based Payment Systems: Consistency, Fault Tolerance, and Scalability*. **Authors (as verified in source):** Divya Dadlani. **Year/version:** null.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0016`.
- **Venue/type in inspected version:** International Journal of Intelligent Systems and Applications in Engineering; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-58 / `openalex:W7218230801`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://ijisae.org/index.php/IJISAE/article/view/8476); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph 3; physical PDF page: null.
- **Attribution and context:** The author describes RDTF combining Saga orchestration, outbox and recovery. This is the abstract’s architectural claim, not independent verification of its experiments.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> automated compensation to guarantee eventual consistency

**Limits/version notes:** Manifest year 2022 was not reconciled with the text/version and later references. Full recovery protocol and experiment not inspected.

<a id="evd-0017"></a>
### EVD-0017 — From CRUD to Autonomous Agents: Formal Validation and Zero-Trust Security for Semantic Gateways in AI-Native Enterprise Systems

- **Study:** *From CRUD to Autonomous Agents: Formal Validation and Zero-Trust Security for Semantic Gateways in AI-Native Enterprise Systems*. **Authors (as verified in source):** Ignacio Peyrano. **Year/version:** April 2026 preprint.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0017`.
- **Venue/type in inspected version:** arXiv preprint; preprint/author manuscript. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-70 / `doi:10.48550/arxiv.2604.25555`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://arxiv.org/pdf/2604.25555); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 7, printed 7, §4.1, Policy Enforcement Point.
- **Attribution and context:** The proposed gateway places a policy check before execution; an adjacent human gate binds intent and parameters. The paper’s stronger claims about perfect traceability and isolation are not accepted here.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the proposed action, the target resource, and the generated parameters are evaluated deterministically

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0018"></a>
### EVD-0018 — From Sensors to Standardized Financial Reports: A Proposed Automated Accounting System Integrating IoT, Blockchain, and XBRL

- **Study:** *From Sensors to Standardized Financial Reports: A Proposed Automated Accounting System Integrating IoT, Blockchain, and XBRL*. **Authors (as verified in source):** Mohamed Nofel; Mahmoud Marzouk; Hany Elbardan; Reda Saleh; Aly Mogahed. **Year/version:** 2024.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0018`.
- **Venue/type in inspected version:** Journal of Risk and Financial Management 17(10), 445; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-96 / `doi:10.3390/jrfm17100445`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.mdpi.com/1911-8074/17/10/445); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** HTML §4.5, paragraph beginning “Next, edge computing”; PDF page: null.
- **Attribution and context:** A proposed IoT–blockchain–XBRL system applies checks before recording data. The design is informed by expert interviews; recommendations and participant statements are not deployment evidence.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> preliminary validation and filtering

**Limits/version notes:** DOI 10.3390/jrfm17100445 verified on the publisher page. Selected prose only; figures and technical validation not inspected.

<a id="evd-0019"></a>
### EVD-0019 — The Role of Data Authentication and Security in the Audit of Financial Statements

- **Study:** *The Role of Data Authentication and Security in the Audit of Financial Statements*. **Authors (as verified in source):** László Szívós; István Orosz. **Year/version:** 2014.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0019`.
- **Venue/type in inspected version:** Acta Polytechnica Hungarica 11(8); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-117 / `doi:10.12700/aph.11.08.2014.08.9`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://acta.uni-obuda.hu/Szivos_Orosz_54.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 13, printed 173, paragraph beginning “The most important usage”.
- **Attribution and context:** The authors place a consistency check after ERP migration and discuss relations, mappings and customization. Their conclusion’s much broader “perfect database” claim exceeds what the inspected control coverage establishes.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> after a successful import of data

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0020"></a>
### EVD-0020 — Demystifying Regulatory-Centric System Design in Financial Operations

- **Study:** *Demystifying Regulatory-Centric System Design in Financial Operations*. **Authors (as verified in source):** Sneha Nallapu. **Year/version:** 2025.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0020`.
- **Venue/type in inspected version:** Journal of Computer Science and Technology Studies 7(9); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-124 / `doi:10.32996/jcsts.2025.7.9.39`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://al-kindipublishers.org/index.php/jcsts/article/download/10816/9602); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 4, printed 331, §3.2, final paragraph.
- **Attribution and context:** The article recommends retaining transformation versions for reconstruction. This is an architectural recommendation, not a verified legal mandate or a demonstrated implementation.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> capabilities to execute historical rule sets for comparative analysis

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0021"></a>
### EVD-0021 — Towards Responsible AI for Financial Transactions

- **Study:** *Towards Responsible AI for Financial Transactions*. **Authors (as verified in source):** Charl Maree; Jan Erik Modal; Christian W. Omlin. **Year/version:** arXiv deposit 2022; conference DOI/2020 identity not independently reconciled.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0021`.
- **Venue/type in inspected version:** arXiv author manuscript; proceedings edition not reconciled; preprint/author manuscript. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-172 / `doi:10.1109/ssci47803.2020.9308456`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://arxiv.org/pdf/2206.02419); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 5, §VII, final paragraph; printed page number: null.
- **Attribution and context:** The authors report classifier sensitivity to text perturbations, consider merchant-generated text relatively stable, and identify customer-entered transfer text as a conditional risk if used for fraud detection.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> where customers may enter free text

**Limits/version notes:** No application-level control bypass was demonstrated in this review. Reported classifier experiments were not reproduced.

<a id="evd-0022"></a>
### EVD-0022 — Managing Data Quality Risk in Accounting Information Systems

- **Study:** *Managing Data Quality Risk in Accounting Information Systems*. **Authors (as verified in source):** Xue Bai; Manuel Nunez; Jayant R. Kalagnanam. **Year/version:** online 2011; volume 23(2), June 2012.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0022`.
- **Venue/type in inspected version:** Information Systems Research 23(2); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-162 / `doi:10.1287/isre.1110.0371`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://pubsonline.informs.org/doi/10.1287/isre.1110.0371); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph 3; PDF page: null.
- **Attribution and context:** The abstract describes a risk-constrained Markov decision approach with a revenue-process illustration. The full model, optimization assumptions and application were not reviewed.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> captures the correlated impact among control procedures

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0023"></a>
### EVD-0023 — Automated Validation of Transaction Consistency and Recovery in Distributed Payment Systems: Duplicate Transactions, Retries, Timeouts, and Recovery

- **Study:** *Automated Validation of Transaction Consistency and Recovery in Distributed Payment Systems: Duplicate Transactions, Retries, Timeouts, and Recovery*. **Authors (as verified in source):** Nikhil Singh; Sai Prasad Saladi; Manish Kumar. **Year/version:** null.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0023`, `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0009`.
- **Venue/type in inspected version:** International Journal of Advances in Signal and Image Sciences; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-191 / `doi:10.29284/9q3b2060`; `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-317 / `doi:10.29284/9q3b2060`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://xlescience.org/index.php/IJASIS/article/view/2187); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph 1; physical PDF page: null.
- **Attribution and context:** The abstract separates payment intent from technical attempts and proposes explicit uncertainty tracking. Its performance results and testbed were not independently examined.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> A response may be lost after the processor commits

**Limits/version notes:** DOI 10.29284/9q3b2060 verified; manifest year 2022 not independently reconciled. The two notebooks cite this same work and same uncertainty claim; they are one consideration.

<a id="evd-0024"></a>
### EVD-0024 — Path-Sensitive Atomic Commit: Local Coordination Avoidance for Distributed Transactions

- **Study:** *Path-Sensitive Atomic Commit: Local Coordination Avoidance for Distributed Transactions*. **Authors (as verified in source):** Tim Soethout; Tijs van der Storm; Jurgen J. Vinju. **Year/version:** arXiv v2; publication DOI 10.22152/programming-journal.org/2021/5/3.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0024`.
- **Venue/type in inspected version:** The Art, Science, and Engineering of Programming; arXiv v2 inspected; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-293 / `doi:10.22152/programming-journal.org/2021/5/3`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://arxiv.org/pdf/1908.05940v2); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 24, printed 3:24, §6.2, paragraph headed “psac is not Serializable”.
- **Attribution and context:** The authors explicitly distinguish their coordination-avoidance semantics from serializable schedules and explain an account-operation counterexample. The prose was checked; Figure 9 and formulas were not visually validated.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> psac does not guarantee serializability

**Limits/version notes:** Version chronology was not fully reconciled. No algorithm, proof or numeric example was independently executed.

<a id="evd-0025"></a>
### EVD-0025 — The LDBC Financial Benchmark

- **Study:** *The LDBC Financial Benchmark*. **Authors (as verified in source):** Shipeng Qi; Heng Lin; Zhihui Guo; Gábor Szárnyas; Bing Tong; Yan Zhou; Bin Yang; Jiansong Zhang; Zheng Wang; Youren Shen; Changyuan Wang; Parviz Peiravi; Henry Gabb; Ben Steer (arXiv author list). **Year/version:** arXiv v2, 30 June 2023; benchmark version 0.1.0.
- **Origins:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017/FND-0025`.
- **Venue/type in inspected version:** LDBC benchmark specification, arXiv v2; benchmark specification. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `60ae7dd3-c56f-4aa7-a6ac-23796248a017` / PUB-217 / `doi:10.48550/arxiv.2306.15975`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://arxiv.org/pdf/2306.15975v2); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 63, footer “Page 63 of 85”, §8.3.2 (ACID Compliance); earlier contents refer to ACID tests at 50.
- **Attribution and context:** FinBench states a limit of finite tests and explicitly attributes this passage to TPC-C. TPC-C was not independently read and is not counted as separate evidence.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> No finite series of tests can prove that the ACID properties are fully supported.

**Limits/version notes:** Author names cross-checked at https://arxiv.org/abs/2306.15975 . Actual extracted location is physical 63, not the earlier notebook’s 50–52; TOC and body pagination differ. Selected prose, not whole benchmark audit.

<a id="evd-0026"></a>
### EVD-0026 — Improving Data Accuracy and Financial Integrity in SAP-Centered Enterprise Transaction Systems

- **Study:** *Improving Data Accuracy and Financial Integrity in SAP-Centered Enterprise Transaction Systems*. **Authors (as verified in source):** Somasekharreddy Bogireddy. **Year/version:** 2026.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0001`.
- **Venue/type in inspected version:** Journal of Computational Analysis and Applications 35(1); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-01 / `doi:10.5281/zenodo.18485106`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://eudoxuspress.com/index.php/pub/article/download/4792/3580/10227); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 3, printed 758, Sources of Data Inconsistency, paragraph beginning “Incomplete settlement attributes”.
- **Attribution and context:** The article describes defaults being propagated as legitimate settlement information. This motivates a distinction between technical population of a field and obtaining the required fact; no independent effectiveness test was inspected.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Mandatory fields sometimes receive default values rather than validated business data.

**Limits/version notes:** Read version prints DOI 10.48047/jocaaa.2026.35.01.60. Manifest uses Zenodo DOI 10.5281/zenodo.18485106; deposit/edition equivalence is unresolved. Do not cite the deposit as the verified page source.

<a id="evd-0027"></a>
### EVD-0027 — IMPACT OF INFORMATION TECHNOLOGY INNOVATIONS ON FINANCIAL TRANSACTION PROCESSING

- **Study:** *IMPACT OF INFORMATION TECHNOLOGY INNOVATIONS ON FINANCIAL TRANSACTION PROCESSING*. **Authors (as verified in source):** Mysore Ramaswamy; Richard Calvasina; Eugene Calvasina; Gerald Calvasina. **Year/version:** 2011; Issues in Information Systems XII(1), 36–43.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0002`.
- **Venue/type in inspected version:** Issues in Information Systems XII(1); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-03 / `doi:10.48009/1_iis_2011_36-43`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://iacis.org/iis/2011/36-43_AL2011_1571.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 5, printed 40, Strategic Role of Information Technology.
- **Attribution and context:** The authors contrast traditional voucher documents with electronic checks of authorized vendors, contracted items and scheduled quantities. Their historical example motivates control preservation, not a universal document checklist.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> With the innovation, the need for control over cash payments is still necessary.

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0028"></a>
### EVD-0028 — Conceptual Model for Strategic Accounting Systems Strengthening Financial Transparency and Regulatory Compliance

- **Study:** *Conceptual Model for Strategic Accounting Systems Strengthening Financial Transparency and Regulatory Compliance*. **Authors (as verified in source):** Delali Bola-Sadipe; Chime Aliliele; Emmanuella Ebubechukwu Eboh. **Year/version:** PDF footer December 2019; manifest chronology unresolved.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0003`.
- **Venue/type in inspected version:** Iconic Research and Engineering Journals 3(6) in PDF; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-04 / `doi:10.64388/irev3i6-1715327`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.irejournals.com/formatedpaper/1715327.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 4, printed 538, §2.1, model construction paragraph.
- **Attribution and context:** The authors distinguish internal controls from monitoring in a proposed model and explicitly leave empirical operationalization for later. Faster detection is not evidence that a disallowed effect was prevented.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> a conceptual proposition rather than a tested causal diagram

**Limits/version notes:** DOI 10.64388/IREV3I6-1715327 and authors verified in PDF. No figures, causal efficacy or revision history verified.

<a id="evd-0029"></a>
### EVD-0029 — Quantum-Secured Accounting Information Systems: A New Paradigm for Financial Data Integrity and Assurance

- **Study:** *Quantum-Secured Accounting Information Systems: A New Paradigm for Financial Data Integrity and Assurance*. **Authors (as verified in source):** Fatemabibi Abubaker Salehbhai. **Year/version:** historical PDF label: 2026, 7(1), 700–706. Publication attribution withdrawn.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0004`.
- **Venue/type in inspected version:** The inspected PDF presented itself as an article in the Journal of African Development. The association and editorial board identify its host as unauthorized. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-05 / `doi:10.5281/zenodo.20063874`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** Historical copy at `afea-jad.com/article/download/pdf/209/`; accessed 2026-11-16. [Joint association and journal notice](https://www.linkedin.com/pulse/ajrob-special-dispatch-vol-5-issue-6uome). **Reading:** `partial_text`.
- **Locator:** Physical PDF page 4, printed 703, Traditional AIS Components, first paragraph.
- **Attribution and context:** The author discusses input quality alongside proposed cryptographic protection. The distinction between preserved bytes and valid financial meaning is the reviewer’s inference; the conceptual paper does not establish quantum-security guarantees.
- **Quotation check:** `verified`; the earlier textual check refers to the historical PDF only. Editorial attribution and deposit equivalence are unverified.

> errors at this level can propagate throughout the system and affect financial reporting

**Limits/version notes:** Reassessment on 2026-12-13 could not verify the Zenodo deposit or an authorized copy. The earlier reading extent is a historical record of the PDF consulted. The copy supplies no current source support or verified publication attribution.

<a id="evd-0030"></a>
### EVD-0030 — Machine Learning and Data Science for ESG Compliance Measurement in Financial Software Engineering Projects: A Single-Case Socio-Technical Systems Analysis

- **Study:** *Machine Learning and Data Science for ESG Compliance Measurement in Financial Software Engineering Projects: A Single-Case Socio-Technical Systems Analysis*. **Authors (as verified in source):** Kenneth David Strang; Narasimha Rao Vajjhala. **Year/version:** 14 August 2026; Systems 14(8), 990.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0005`.
- **Venue/type in inspected version:** Systems 14(8), 990; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-13 / `doi:10.3390/systems14080990`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.mdpi.com/2079-8954/14/8/990); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph on correlation analysis; physical and printed PDF pages: null.
- **Attribution and context:** The single-case study examines 207 archived project records. The authors bound method-based explanations and distinguish correlated ratings from validated distinct constructs. Weak exploratory classification is not proof of contradictory results or data leakage.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> descriptive property of the firm’s evaluation system

**Limits/version notes:** Abstract and metadata checked; detailed methods and numeric tables not audited. No FinKore conformance property was measured.

<a id="evd-0031"></a>
### EVD-0031 — Architecting Event-Driven Banking Systems For Real-Time Financial Transaction Processing

- **Study:** *Architecting Event-Driven Banking Systems For Real-Time Financial Transaction Processing*. **Authors (as verified in source):** Jyothirmai Gurramula. **Year/version:** publisher: 1 June 2026; IJAIML 6(4s), 910–919.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0006`.
- **Venue/type in inspected version:** International Journal of Artificial Intelligence and Machine Learning 6(4s); journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-84 / `doi:10.51483/ijaiml.6.4s.2026.910-919`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.svedbergopen.com/index.php/ijaiml/article/view/529); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph beginning “The first pattern”; PDF pages: null.
- **Attribution and context:** The abstract separates Kafka producer hardening from application deduplication and offset handling. Deployment metrics, persistence boundaries and legal claims were not independently verified.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> protecting against the redelivery failures that producer-side configuration cannot intercept

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0032"></a>
### EVD-0032 — Deadlock Verification of the Room Allocation Workflow in an EHR System Using UPPAAL

- **Study:** *Deadlock Verification of the Room Allocation Workflow in an EHR System Using UPPAAL*. **Authors (as verified in source):** Acep Taryana; Dieky Adzkiya; Muhammad Syifa’ul Mufid; Imam Mukhlash. **Year/version:** 13 August 2026; Computers, Materials & Continua 89(1), 91.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0007`.
- **Venue/type in inspected version:** Computers, Materials & Continua 89(1), 91; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-127 / `doi:10.32604/cmc.2026.082012`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.techscience.com/cmc/v89n1/68376/html); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** HTML §3.1, Deadlock-Freedom & Progress bullet; PDF pages: null.
- **Attribution and context:** The hospital workflow study states a separate eventual-completion property alongside safe allocation, timing and deadlock checks. This is an author-reported model result, not verified financial software or an independently reproduced proof.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> every valid request eventually reaches a completion state

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0033"></a>
### EVD-0033 — Formal Verification of Business Constraints in Workflow-Based Applications

- **Study:** *Formal Verification of Business Constraints in Workflow-Based Applications*. **Authors (as verified in source):** Florin Stoica; Laura Florentina Stoica. **Year/version:** 5 December 2024; Information 15(12), 778.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0008`.
- **Venue/type in inspected version:** Information 15(12), 778; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-169 / `doi:10.3390/info15120778`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.mdpi.com/2078-2489/15/12/778); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** HTML §5.1, paragraph immediately before §5.2; PDF pages: null.
- **Attribution and context:** The authors report a generated property failing to encode an intended ordering condition in their workflow example. This review checks their explanatory prose; it does not validate the formula, model checker or screenshot.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the business constraint is not correctly modeled by the ATL formula proposed by the AI assistant

**Limits/version notes:** Selected passages only; no experiment or proof reproduced. Corrections/retraction status is unverified beyond the source page inspected.

<a id="evd-0035"></a>
### EVD-0035 — Transactional consistency and automatic management in an application data cache

- **Study:** *Transactional consistency and automatic management in an application data cache*. **Authors (as verified in source):** Dan R. K. Ports; Austin T. Clements; Irene Zhang; Samuel Madden; Barbara Liskov. **Year/version:** 2010; OSDI paper.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0010`.
- **Venue/type in inspected version:** OSDI 2010; conference/workshop paper. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-356 / `doi:10.5555/1924943.1924963`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.usenix.org/events/osdi10/tech/full_papers/Ports.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 3, printed 3, §2.2, second paragraph.
- **Attribution and context:** TxCache permits bounded staleness for read-only transactions while providing a coherent snapshot. Read/write transactions bypass the cache and retain the underlying database’s guarantees and anomalies.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> regardless of the age of the snapshot, each transaction always sees a consistent view

**Limits/version notes:** PDF author list governs this cited version; bibliographic lists elsewhere differ. The cache design, implementation and performance were not independently evaluated.

<a id="evd-0036"></a>
### EVD-0036 — From Application Logs to Audit Evidence in Financial Microservices

- **Study:** *From Application Logs to Audit Evidence in Financial Microservices*. **Authors (as verified in source):** Surendra Kumar Valavala. **Year/version:** 2024 appears in the manifest and publisher DOI; exact publication date: null.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0011`.
- **Venue/type in inspected version:** International Journal of Research and Applied Innovations; journal article as presented by the inspected source. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-391 / `doi:10.15662/ijrai.2024.0704023`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://www.ijrai.org/index.php/ijrai/article/view/796); accessed 2026-11-16. **Reading:** `abstract_only`.
- **Locator:** HTML Abstract, paragraph 3; PDF pages: null.
- **Attribution and context:** The proposed framework uses business-state reconciliation as a separate completeness check. The abstract explicitly claims no deployment outcome, measured improvement or compliance certification.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> Mandatory audit events are retained independently of sampled diagnostic traces

**Limits/version notes:** DOI 10.15662/IJRAI.2024.0704023 verified on page. Selected conceptual statement only; no architecture or control effectiveness audit.

<a id="evd-0037"></a>
### EVD-0037 — Experiences using OCL for business rules on financial messaging

- **Study:** *Experiences using OCL for business rules on financial messaging*. **Authors (as verified in source):** David Garry (only author on the inspected workshop PDF). **Year/version:** OCL 2012 workshop preproceedings.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0012`.
- **Venue/type in inspected version:** OCL 2012 workshop preproceedings; conference/workshop paper. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-428 / `doi:10.1145/2428516.2428529`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://st.inf.tu-dresden.de/OCL2012/preproceedings/16.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 1, §2.1, paragraph after the constraint example; printed page label: null.
- **Attribution and context:** The experience report associates failure-triggered queries with constraints to provide useful context, including offending locations. It describes an implementation, not a comparative efficacy study; XML/OCL examples are historical.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the results of the queries are returned to the person troubleshooting the error

**Limits/version notes:** Manifest DOI 10.1145/2428516.2428529 lists David Garry and Tricia Balfe, whereas this PDF names only Garry. Exact equivalence with the ACM edition is unresolved; do not attribute this passage to Balfe without checking.

<a id="evd-0038"></a>
### EVD-0038 — Verification of Business Rules Programs

- **Study:** *Verification of Business Rules Programs*. **Authors (as verified in source):** Bruno Berstel – Da Silva. **Year/version:** dissertation 2012, version 1.0.1 built 12 July 2012.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0013`.
- **Venue/type in inspected version:** University of Freiburg dissertation summary; not the manifest book edition; dissertation summary. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-479 / `doi:10.1007/978-3-642-40038-4`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://swt.informatik.uni-freiburg.de/staff/berstel/phd-thesis-summarytoc.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 4, printed vi, Summary, first paragraph.
- **Attribution and context:** The dissertation summary identifies the compositionality problem and proposes a formal method with additional obligations concerning interference. Proofs were not read or reproduced; it does not claim composition is impossible.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> the gap between the local behavior of the single application of a rule and the global effect

**Limits/version notes:** This is an identified supplementary primary dissertation summary, related to the manifest’s 2013 Springer monograph DOI 10.1007/978-3-642-40038-4. Edition equivalence and book pagination remain unresolved.

<a id="evd-0039"></a>
### EVD-0039 — Ensuring Convergence and Invariants Without Coordination

- **Study:** *Ensuring Convergence and Invariants Without Coordination*. **Authors (as verified in source):** Dina Borrego; Nuno Preguiça; Elisa Gonzalez Boix; Carla Ferreira. **Year/version:** 2025; ECOOP, DOI 10.4230/LIPIcs.ECOOP.2025.4.
- **Origins:** `bf4b60b9-dd02-476c-b256-9578112b0504/FND-0014`.
- **Venue/type in inspected version:** ECOOP 2025, LIPIcs volume 333; conference/workshop paper. This describes the source, not peer-review or quality certification. **DOI/version verification:** identifiers explicitly verified in the text above or version notes govern; otherwise `null` (manifest identifiers below are unverified bibliographic leads).
- **Discovery provenance:** `bf4b60b9-dd02-476c-b256-9578112b0504` / PUB-578 / `doi:10.4230/lipics.ecoop.2025.4`. These are manifest identifiers, not a claim that unresolved editions are identical.
- **Source:** [primary text](https://drops.dagstuhl.de/storage/00lipics/lipics-vol333-ecoop2025/LIPIcs.ECOOP.2025.4/LIPIcs.ECOOP.2025.4.pdf); accessed 2026-11-16. **Reading:** `partial_text`.
- **Locator:** Physical PDF page 22, printed 4:22, §6.1, second paragraph.
- **Attribution and context:** The No-Op paper explicitly discusses this consequence and distinguishes applications tolerating reversals from those requiring coordination. It is a stated semantic tradeoff, not an undisclosed defect.
- **Quotation check:** `verified`; checked against the source passage; only display line wrapping is joined.

> The model may result in operations being discarded after a response has already been sent to the client.

**Limits/version notes:** Selected prose verified; proofs, artifact and experiments not reproduced. The paper’s extra application assumptions and policy variants require separate evaluation.

## Later source readings

<a id="evd-0040"></a>
### EVD-0040 — Knowledge or Calculator? Decomposing the Skill Premium in Verifiable Financial Agent Workflows

- **Study:** Jermyn Zhen Yong Bek, Zhuang Qiang Bok and Zhongtian Sun. arXiv preprint v1, 2026-10-02. DOI 10.48550/arXiv.2610.03564.
- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0001`.
- **Source:** [primary text](https://arxiv.org/html/2610.03564v1#S8.SS4); accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** §8.4, Tables 8–9, and §9. HTML, physical and printed pages null.
- **Quotation check:** `verified`; checked in the source.
- **Attribution and limits:** Codex /root, source claim independently checked by Codex /root/academic_workflow. The risk controls attained maximum scores against oracles fed the same stage inputs. Table 9 also contains a structural score of 0.500 for tool use and a failed autonomous construction stage. The canonical terminal evaluator observed zero adherence.

> the conditional oracle inherits the identical corruption.

<a id="evd-0041"></a>
### EVD-0041 — An architectural model for ensuring financial accuracy and consistency of data in distributed operating systems

- **Study:** Mikhaylov Bogdan, Omorov Akzholbek and Izripov Iusup. European Journal of Technical and Natural Sciences, 2026 no. 4, pp. 82–90. DOI 10.29013/EJTNS-26-4-82-90.
- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0002`.
- **Source:** [primary text](https://ppublishing.org/media/uploads/journals/article/EJT-4-26_p82-90.pdf#page=7); accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 7, printed p. 88, Equation (5) explanatory text and comparison paragraph; context on pp. 5–6, printed 86–87.
- **Quotation check:** `verified`; checked in the source.
- **Attribution and limits:** Codex /root, source claim independently checked by Codex /root/academic_workflow. The text defines a common journal position for the compared values; the proposal is architectural and its accounting and deployment applicability is open.

> Comparisons should be made for a single position w.

<a id="evd-0042"></a>
### EVD-0042 — Optimizing Distributed Transactions in Banking APIs: Saga Pattern vs. Two -Phase commit (2PC)

- **Study:** Kishore Subramanya Hebbar. The American Journal of Engineering and Technology 7(6), 157–169, 2025-06-21. DOI 10.37547/tajet/volume07issue06-18.
- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0003`.
- **Source:** [primary text](https://theamericanjournals.com/index.php/tajet/article/download/6297/5820/7917#page=11); accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.4, physical PDF p. 11, printed p. 167. Simulation method in §2.2, physical p. 4, printed p. 160.
- **Quotation check:** `verified`; checked in the source.
- **Attribution and limits:** Codex /root/academic_workflow, independently checked by Codex /root. The author describes application-specific compensation in a simulated banking setting. Protocol performance and accounting or regulatory coverage remain distinct.

> Each business operation must have a defined compensating transaction, requiring precise domain knowledge and additional logic to handle partial failures

<a id="evd-0043"></a>
### EVD-0043 — Industrial Experiences with Runtime Verification of Financial Transaction Systems: Lessons Learnt and Standing Challenges

- **Study:** Christian Colombo and Gordon J. Pace. Lectures on Runtime Verification, LNCS, 2018, publisher pp. 211–232. DOI 10.1007/978-3-319-75632-5_7.
- **Origin:** `daca28ad-8b5e-46b1-96e4-8e913490df2d/FND-0004`.
- **Source:** [primary text](https://inria.hal.science/hal-01762298/file/rv-book-editor-version.pdf#page=211); accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Editor-deposited manuscript, §3.2, Experience 3.5, physical PDF p. 211, chapter p. 10. Quotation from §5, physical p. 220, chapter p. 19.
- **Quotation check:** `verified`; checked in the source.
- **Attribution and limits:** Codex /root/code_money, independently checked by Codex /root. The chapter reports proof-of-concept monitoring experience and describes asynchronous detection with compensation, with no generalized measured effect.

> we have presented an anecdotal view of the use of runtime verification in an industrial setting.

<a id="evd-0044"></a>
### EVD-0044 — A Blockchain-Based Audit Trail Mechanism: Design and Implementation

- **Study:** Cristina Regueiro, Iñaki Seco, Iván Gutiérrez-Agüero, Borja Urquizu and Jason Mansell. Algorithms 14(12), 341, 2021. DOI 10.3390/a14120341.
- **Origin:** `9148a915-1704-4412-988d-97b0882e6d3e/FND-0001`.
- **Source:** [publisher article](https://www.mdpi.com/1999-4893/14/12/341). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** HTML §4.2.3 on data operations, §4.5 on histories, and §§5–6 on the demonstration. Physical and printed page numbers are unavailable in this reading.
- **Quotation check:** `verified`. The excerpt preserves the key wording of the authors' explanation.
- **Attribution and limits:** Codex /root, checked by Codex /root/academic_workflow. Owner-supplied values can be encrypted and updated. Prior updates remain visible through the history view. The prototype explicitly omits deletion of the chain-recorded data.

> the “delete” functionality has not been included.

<a id="evd-0045"></a>
### EVD-0045 — Scrybe: A Secure Audit Trail for Clinical Trial Data Fusion

- **Study:** Jonathan Oakley, Carl Worley, Lu Yu, Richard R. Brooks, Ilker Özçelik, Anthony Skjellum and Jihad S. Obeid. ACM Digital Threats: Research and Practice 4(2), June 2023 issue. DOI 10.1145/3491258.
- **Origin:** `9148a915-1704-4412-988d-97b0882e6d3e/FND-0002`.
- **Source:** [institutional article copy](https://avesis.ogu.edu.tr/yayin/73e13b8f-b74e-4373-999b-3acddb7cc3c9/0000-0002-7193-7779_109716805/document.pdf#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §§4.1–4.2, physical and printed pp. 8–9, and §5.5, p. 15. Quotation from §4.1, p. 9.
- **Quotation check:** `verified`. Short contiguous excerpt.
- **Attribution and limits:** Codex /root, checked by Codex /root/academic_workflow. The authors report checking available changelog entries against separately retained hashes and metadata in a prototype. Deletion of a clinical database record generates a new entry. The evaluation covers integrity of observed entries.

> The changelog is stored locally by the institution

<a id="evd-0046"></a>
### EVD-0046 — Workflow management systems for financial services

- **Study:** Thomas Schael and Buni Zeller. 1993 conference on Organizational computing systems, pp. 142–153. DOI 10.1145/168555.168569.
- **Origin:** `9148a915-1704-4412-988d-97b0882e6d3e/FND-0003`.
- **Source:** [indexed proceedings copy on Zeller's profile](https://www.academia.edu/113671882/Workflow_management_systems_for_financial_services). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Printed p. 145, The Credit Management Process, Workflow B-3 across the columns. Separate pilot description on pp. 150–152. The first printed page is 142.
- **Quotation check:** No quotation retained. OCR column order prevents relying on a continuous character transcription.
- **Attribution and limits:** Codex /root/academic_workflow, checked by Codex /root. The authors describe different resolution bodies signing in the sequence required for the request, registration after the relevant signatures, and a separate path within branch autonomy. Scope is one historical bank. The report does not trace a changed request through a prior authorization.

<a id="evd-0047"></a>
### EVD-0047 — Experiences using OCL for business rules on financial messaging

- **Study:** David Garry as named by the OCL 2012 workshop preproceedings. Registered ACM DOI 10.1145/2428516.2428529. Its version equivalence remains unresolved.
- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0001`.
- **Source:** [workshop preproceedings](https://st.inf.tu-dresden.de/OCL2012/preproceedings/16.pdf#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 2, §2.3 and Table 5. Printed page label unavailable.
- **Quotation check:** `verified`.
- **Attribution and limits:** Codex /root, checked by Codex /root/academic_workflow. The customer supplies the runtime implementation of type operations in the described commercial deployment. The example uses an external code list. The runtime response to unavailable or changing facts is outside the documented example.

> they can access customer-specific data sources.

<a id="evd-0048"></a>
### EVD-0048 — Verifiably Autonomous

- **Study:** Olakunle Olaniyi. Iconic Research and Engineering Journals 10(5), November 2026. DOI 10.64388/ire1724674.
- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0002`.
- **Source:** [publisher PDF](https://www.irejournals.com/formatedpaper/1724674.pdf#page=8) and [publisher HTML](https://www.irejournals.com/paperhtml/1724674/1724674.html). Accessed 2026-12-13. **Reading:** `partial_text` for the cited assessment.
- **Locator:** Physical PDF p. 8, printed p. 823, §5.3 Table 2 and its immediately following paragraph. §§5.1–5.4 describe the study scope and metrics.
- **Quotation check:** `verified`.
- **Attribution and limits:** Codex /root/academic_workflow, checked by Codex /root. Table 2 attributes 0.0% safety violations to the proposed system for each of the two domains shown. The following sentence reports a nonzero average across two domains. The publication does not identify a configuration or denominator that reconciles those results in §5.3.

> an average of 2.8% Safety Violation Rate

<a id="evd-0049"></a>
### EVD-0049 — Continuous Fraud Detection in Enterprise Systems through Audit Trail Analysis

- **Study:** Peter J. Best, Pall Rikhardsson and Mark Toleman. Journal of Digital Forensics, Security and Law 4(1), 39–60, 2009. DOI 10.15394/jdfsl.2009.1053.
- **Origin:** `5d475f43-6408-4dc8-9985-6d3e4417cc05/FND-0003`.
- **Source:** [Griffith Research Online authorized copy](https://research-repository.griffith.edu.au/bitstreams/86ef1d02-0308-58f6-b282-46bced54979d/download#page=18) and [journal identity](https://commons.erau.edu/jdfsl/vol4/iss1/2/). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Physical PDF p. 18, printed p. 55, §8. Scope and limitations in §§7–9.
- **Quotation check:** `verified`.
- **Attribution and limits:** Codex /root/academic_workflow, checked by Codex /root. The authors report segregation-of-duties breaches and a bounded negative investigation result. They separately identify audit-trail integrity as a condition of the investigation's usefulness.

> there was no evidence found of material fraud by that user.

<a id="evd-0050"></a>
### EVD-0050 — Transaction processing in consistency-aware user’s applications deployed on NoSQL databases

- **Study:** María Teresa González-Aparicio, Adewole Ogunyadeka, Muhammad Younas, Javier Tuya and Rubén Casado. Human-centric Computing and Information Sciences 7, article 7, 2017. DOI 10.1186/s13673-017-0088-3.
- **Origin:** `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0001`.
- **Source:** [publisher article](https://link.springer.com/article/10.1186/s13673-017-0088-3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** HTML sections on the transaction model, evaluation benchmark and analysis of data consistency. Quotation is in the Fig. 5 discussion. Pagination unavailable in the HTML reading.
- **Quotation check:** `verified`.
- **Attribution and limits:** Codex /root, checked by Codex /root/academic_workflow. The reported count concerns reads that may see concurrently updated data. The prototype and benchmark do not show what financial state a caller sees after a specified rejection.

> the data may or may not be correct as it is read from an ongoing transaction.

<a id="evd-0051"></a>
### EVD-0051 — FORTRESS: A framework for fault-tolerant transaction processing in multi-cloud E-commerce ecosystems

- **Study:** Vijaya Lakshmi Bhogireddy. World Journal of Advanced Research and Reviews 26(2), 2189–2196, 2025. DOI 10.30574/wjarr.2025.26.2.1830.
- **Origin:** `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0002`.
- **Source:** [publisher PDF](https://wjarr.com/sites/default/files/fulltext_pdf/WJARR-2025-1830.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Physical pp. 6–8, printed pp. 2194–2196, §5. Quotation was checked on physical p. 8, printed 2196, §5.4.
- **Quotation check:** `verified`.
- **Attribution and limits:** Codex /root. The abstract claims improvements from simulation. The cited body defines a set of evaluation approaches, and Table 3 does not report comparative results for those claims.

> The quantitative analysis typically measures success rates

<a id="evd-0052"></a>
### EVD-0052 — Natural Language Processing-Based Layered Reconciliation System for Financial Transaction Analysis

- **Study:** Dilara Hazırlar, Özlem Avcı, Mesut Tekir and Buket Doğan. Orclever Proceedings of Research and Development 7(1), 30–42, 2025. DOI 10.56038/oprd.v7i1.695.
- **Origin:** `5da3fe2d-3b7d-41c5-918c-f430290ed7e4/FND-0003`.
- **Source:** [publisher PDF](https://www.orclever.com/journals/oprd/article/natural-language-processing-based-layered-reconciliation-system-for-financial-transaction-analysis.pdf#page=10). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Physical pp. 10–11, printed pp. 39–40, §§2.3–2.4 and Table 1. Quotation appears on physical p. 10, printed p. 39 and is repeated in the example on p. 40.
- **Quotation check:** `verified`. The English gloss is “could not classify.”
- **Attribution and limits:** Codex /root/academic_workflow, checked by Codex /root. The paper describes an explicit unmatched-pattern result and a planned feedback layer where a human-selected accounting code can extend a rule. The worked example does not verify a bank-to-ledger identity match.

> Anlamlandırılamadı

<a id="evd-0053"></a>
### EVD-0053 — Satyavenkataramanarasimhareddy Bolledla, Real-Time Financial Transaction Processing, SSRN 7590319, written July 29, 2026. DOI 10.2139/ssrn.7590319.

- **Origin:** `f0c88fb7-c48d-44f4-a8d8-d230bfabae5e/FND-0001`.
- **Source:** [inspected source](https://papers.ssrn.com/sol3/Delivery.cfm?abstractid=7590319). Accessed 2026-12-13. **Reading:** `metadata_only`.
- **Locator:** SSRN unpaginated withdrawal record, notice and availability fields, posted 27 October 2026.
- **Attribution and limits:** Codex /root. SSRN's DOI-matched 27 October 2026 record marks the preprint withdrawn and the manuscript unavailable. The older indexed abstract is a record of what was previously displayed.

<a id="evd-0054"></a>
### EVD-0054 — Nipun Agarwal, Pornpit Wongthongtham, Neerajkumari Khairwal and Kevin Coutinho, Blockchain Application to Financial Market Clearing and Settlement Systems, Journal of Risk and Financial Management 16(10), 452 (20 October 2023). DOI 10.3390/jrfm16100452.

- **Origin:** `f0c88fb7-c48d-44f4-a8d8-d230bfabae5e/FND-0002`.
- **Source:** [inspected source](https://www.mdpi.com/1911-8074/16/10/452). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Unpaginated publisher HTML, §4.1 last substantive paragraph before the later-delay observation and §4.2. Supplementary sources: ASX announcement physical PDF p. 1, Key points; DTCC primer, unpaginated HTML, answers to “What is Project Ion?”
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. In §4.1 the review describes a successful transition and discusses reduced counterparty risk. ASX's November 2022 announcement (physical p. 1, Key points) reported a pause in replacement activity and continuation of existing CHESS, corroborated by the 2022–2023 RBA assessment. In §4.2 the review describes Project Ion's possible settling role while acknowledging its experimental status. DTCC's August 2022 release reported a parallel production workload and named classic DTC the authoritative record. In the 2022 operator primer, the answers to “What is Project Ion?” identify classic DTC as the system for actual cash and securities movement and Ion as the parallel book.

> it marked a successful transition to a more efficient and secure post-trade infrastructure

<a id="evd-0055"></a>
### EVD-0055 — Sarda, Masrullah, Putra and Anggraeni, Analysis Of Accounting Information System In Atm Transaction Process, Invoice 4(1), 2022. DOI 10.26618/inv.v4i1.7282.

- **Origin:** `51f4eb29-9413-4641-ac94-4754707b87f3/FND-0001`.
- **Source:** [inspected source](https://journal.unismuh.ac.id/index.php/invoice/article/download/7282/pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Publisher PDF, printed 66–67, results subsection c, Kegagalan Transaksi di ATM, and the physical cash and journal roll subsection.
- **Attribution and limits:** Codex /root. The failed-withdrawal section describes comparing physical cash to the terminal journal, checking time and account-related evidence, and applying a debit or credit after evaluation of the withdrawal outcome.

<a id="evd-0056"></a>
### EVD-0056 — António Trigo, Fernando Belfo and Raquel Pérez Estébanez, Accounting Information Systems: Evolving towards a Business Process Oriented Accounting, Procedia Computer Science 100 (2016), 987–994. DOI 10.1016/j.procs.2016.09.264.

- **Origin:** `51f4eb29-9413-4641-ac94-4754707b87f3/FND-0002`.
- **Source:** [inspected source](https://www.researchgate.net/publication/308970713_Accounting_Information_Systems_Evolving_towards_a_Business_Process_Oriented_Accounting). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 4 “Adjusting the world of Accounting to BPMS,” printed p. 991 (physical PDF page 5), paragraph beginning “BPMS records operational information.” Proposed architecture and Figure 2 discussion on printed p. 992 (physical PDF page 6).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 4 distinguishes the task and state-change information recorded by the process engine from the economic event details sought for accounting. The paper uses manufacturing to explain the value of more granular process information than aggregated costs and revenue. The Figure 2 discussion assigns the proposed BPMS an aggregation and filtering role and describes transactional systems that manage the financing, expenditure, payroll, production and revenue cycles. The introduction characterizes the paper as conceptual; the passage does not report a tested financial effect.

> This information is of operational nature and not of an economic nature

<a id="evd-0057"></a>
### EVD-0057 — Ouyang et al. on measuring snapshot isolation

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/pdf/2111.14946#page=17). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Author PDF, §6.2.2 and §7, PDF pp. 17–19.
- **Attribution and limits:** Codex /root. In §6.2.2 the authors classify standalone WiredTiger as StrongSI under their observation procedure, with a reported timing tolerance of about 25 ms for ReturnBefore. They classify the tested replica-set and sharded deployments differently. §7 places failures, recovery and interactions with other operations outside the model.

<a id="evd-0058"></a>
### EVD-0058 — Li, Chen and Li on transactional consistency evaluation

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/pdf/2206.14602#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Author PDF, §4 and Table 4 legend, PDF pp. 8–9.
- **Attribution and limits:** Codex /root. The Table 4 legend assigns P to completion without the modeled anomaly, R to a rollback caused by a rule, D to deadlock and T to timeout. The paper compares these outcomes over its chosen transaction patterns.

<a id="evd-0059"></a>
### EVD-0059 — A. V. Myrhorodskyi and O. V. Romaniuk, Metric-Based Evaluation of Adaptive Consistency Benefits in Distributed Database Management Systems, Scientific Papers of Donetsk National Technical University, Series Informatics, Cybernetics and Computing 1(42), 137–144 (2026). DOI 10.31474/1996-1588-2026-1-42-137-144.

- **Origin:** `5e21ba27-d751-498c-b987-903eac6ff76a/FND-0003`.
- **Source:** [inspected source](https://iktv.donntu.edu.ua/wp-content/uploads/2026/04/15_myrhorodskyi_romanyuk.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Simulation method, Equations 1 and 3 and Table 1 on printed p. 139 (physical PDF page 3). Results and Discussion, Tables 2 and 3 on printed p. 140 (physical PDF page 4). Limitations on printed p. 141 (physical PDF page 5).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Table 1 changes the baseline network-latency parameter from 5 to 15 simulated time units with a read ratio of 0.7 in both scenarios. In the adaptive regime, the proportion of completed reads with versions older than the designated primary rose from 0.0035 to 0.1979 (Equation 1 and Table 2). The mean number of replicas synchronized per write fell from 2.59 to 1.00 (Equation 3 and Table 3). The simulated policy uses stronger synchronization for hot keys under low observed load and otherwise completes at the coordinator with later propagation.

> A violation is recorded whenever a read returns a value whose version is lower than the current version at the primary reference replica.

<a id="evd-0060"></a>
### EVD-0060 — Xavier et al., Agentproof, arXiv:2603.20356v1

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/html/2603.20356v1#S9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Author HTML, §7.7 and §9.
- **Attribution and limits:** Codex /root. Sections 7.7 and 9 describe the use of naming conventions to identify human review nodes and 27 stub-based tests for extractor behavior. The authors distinguish verified topology and event stream properties from the semantics of output and warn that a changed graph needs re-verification.

<a id="evd-0061"></a>
### EVD-0061 — Pritchard and Wicenec, Formal definition and implementation of reproducibility tenets for computational workflows

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/pdf/2406.01146#page=14). Accessed 2026-12-13. **Reading:** `partial_text` of the author manuscript cited here. The original notebook records `abstract_only` for the journal edition and separately records reading §6 and Appendix A in this manuscript. The journal body was unavailable.
- **Locator:** Author manuscript, §6, PDF pp. 14–15, and Appendix A for the recorded signatures.
- **Attribution and limits:** Codex /root. The author manuscript’s §6 compares a lowpass filter with four implementations and presents different signatures for selected reproducibility criteria. Some trials across the tested methods showed consistent filter performance under the experiment’s chosen error measure. The paper reports different recomputation signatures and identifies the computing environment for the trials.

<a id="evd-0062"></a>
### EVD-0062 — Sidi Mohamed Beillahi, Ahmed Bouajjani and Constantin Enea, Robustness Against Transactional Causal Consistency, CONCUR 2019, LIPIcs 140, 30:1–30:18. DOI 10.4230/LIPIcs.CONCUR.2019.30.

- **Origin:** `56206be7-2af0-44d1-aa42-00eed7e3e0a7/FND-0003`.
- **Source:** [inspected source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol140-concur2019/LIPIcs.CONCUR.2019.30/LIPIcs.CONCUR.2019.30.pdf). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 3, Theorem 2, printed p. 30:6 (physical PDF page 6). Section 4.3, Definition 4, Figure 4b (Store Buffering), and the paragraph beginning “We discuss several examples”, printed p. 30:8 (physical PDF page 8).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 3 Theorem 2 equates executions across CC, CCv and CM for a program without write-write races. In the §4.3 Store Buffering example, one process writes x and subsequently reads y in a separate transaction, and the other writes y and subsequently reads x. The authors show that both reads can return the initial value 0 under CM and CCv when each process has yet to receive the other's write. The combined observation is impossible in a serial execution that preserves each process's order.

> These values are possible because the first transaction in each of the processes may not be delivered to the other process.

<a id="evd-0063"></a>
### EVD-0063 — Rikhardsson, Singh and Best, Exploring continuous auditing solutions and internal auditing

- **Origin:** `3de4abe4-4b71-47f9-b393-ec262a574f56/FND-0001`.
- **Source:** [inspected source](https://research.cbs.dk/files/60163817/pall_rikhardsson_et_al_exploring_continuous_publishersversion.pdf#page=15). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Version of record, §3.2 printed p. 621 and §§4.1, 4.3 printed pp. 627–628. PDF pp. 9, 15–16.
- **Attribution and limits:** Codex /root. Section 3.2 describes the reporting of exception alarms to auditors. Section 4.1 identifies underlying financial data as the basis for alarms and asks how integration with enterprise systems affects internal controls. Section 4.3 distinguishes hypothetical telecommunications assurance over service records, billing, sales subsidies and regulatory obligations.

<a id="evd-0064"></a>
### EVD-0064 — Md Jobayer Alam, Fahad Khayyam, Ehtesham Junaid and Moyeen Ahmed, Intelligent regulatory monitoring and audit trail information systems for enterprise risk and compliance management, International Journal of Science and Research Archive 19(3), 283–295 (2026). DOI 10.30574/ijsra.2026.19.3.1165.

- **Origin:** `3de4abe4-4b71-47f9-b393-ec262a574f56/FND-0002`.
- **Source:** [inspected source](https://ijsra.net/sites/default/files/fulltext_pdf/IJSRA-2026-1165.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 3.5, AI-Based Compliance Monitoring Model, printed p. 288 (physical PDF page 6). Section 3.6, Process Mining and Audit Trail Analysis, the unnumbered audit hash equation and its variable definitions on printed p. 289 (physical PDF page 7). Section 4.1, Table 3 on printed p. 291 (physical PDF page 9).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 3.5 derives monitoring outputs from policy checks and weighted anomaly attributes. Section 3.6 specifies the audit digest as H(E_t || U_i || T_s || R_c), identifying the enterprise event record, user identity, timestamp and compliance risk classification. The digest description does not identify a policy or model version among those named fields or state how the event payload identifies the exact decision basis. Section 4 reports simulated results.

> The audit integrity function is defined as

<a id="evd-0065"></a>
### EVD-0065 — Antonios Katsarakis et al., Zeus: Locality-aware Distributed Transactions, EuroSys 2021, 145–161. DOI 10.1145/3447786.3456234.

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/pdf/2104.01327v2#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Author arXiv v2, section 8 locality analysis on physical PDF page 10, experimental testbed and section 8.2 Smallbank with Figure 8 on physical page 11, and continuation of the section 8.2 throughput results on physical page 12.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 8.2 says Smallbank does not identify which users transact with each other. The authors separately estimate remote fractions on a partition of public Venmo records and vary the fraction of writes requiring an ownership change in the Smallbank prototype run. Figure 8 uses the percentage of remote writes as the horizontal axis. The section reports Zeus throughput falling as this percentage increases, with a reported advantage below 5% compared with FaSST and below 20% compared with DrTM in this setup. The comparison imports the baseline numbers from separate publications.

> Smallbank does not specify which pairs of users transact with each other, hence it cannot be used to infer real-world transaction locality.

<a id="evd-0066"></a>
### EVD-0066 — Artem Bashtovyi and Andrii Fechan, Distributed Transactions in Microservice Architecture: Informed Decision-making Strategies, Information Systems and Networks, issue 15, pp. 449–459 (2024). DOI 10.23939/sisn2024.15.449.

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0002`.
- **Source:** [inspected source](https://science.lpnu.ua/sites/default/files/journal-paper/2024/aug/35695/maket2402951-453-463.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Research results and their discussion, Experiment, printed p. 452 (physical PDF page 4), architecture and equation (2) on p. 453 (physical page 5), and second experiment, equation (3) and Fig. 4 on p. 454 (physical page 6). Quotation from printed page 453 (physical page 5).
- **Attribution and limits:** Codex /root/code_payments. The experimental order flow consists of local order, inventory and payment transactions. When the authors inject an error at payment, equation (3) describes compensating earlier local transactions in reverse sequence. The example reports two additional Kafka messages and two additional transactions on the order and inventory services. Equation (2) defines the measured distributed latency by subtracting summed service code-execution time from total time.

> Compensation transaction is executed asynchronously via Kafka message published to the respective topic with necessary data.

<a id="evd-0067"></a>
### EVD-0067 — Divakar Singh Yadav, Rigorous Design of Distributed Transactions, PhD thesis, University of Southampton, School of Electronics and Computer Science, February 2008, printed pp. 50 and 127–138. OpenAlex W49401767.

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0003`.
- **Source:** [inspected source](https://eprints.soton.ac.uk/265191/1/DivThesis.pdf#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Chapter 3 §3.4.9, Completing the Global Commit/Abort, printed p. 50. Chapter 7 §7.2.3, Enabledness Preservation, especially Figs. 7.8–7.9 and Proof Obligations for Enabledness Preservation, pp. 132–138, with property (7.14) on p. 136 and the quotation on p. 138.
- **Attribution and limits:** Codex /root/code_payments. The chapter 3 refinement distinguishes the coordinator's commit or abort decision from each site's execution of that decision. Chapter 7 §7.2.3 shows that enabling some refined action is too weak to establish a transaction's completion and that proposed conditions restricted to that transaction can fail when another interleaved transaction needs to make progress first. Property (7.14) admits such an interleaved step alongside the refined completion events. The chapter states that the B tools then in use did not generate enabledness-preservation obligations.

> The existing B tools do not generate proof obligations for enabledness preservation.

<a id="evd-0068"></a>
### EVD-0068 — Rebecca Taft et al., CockroachDB: The Resilient Geo-Distributed SQL Database, Proceedings of ACM SIGMOD 2020, pp. 1493–1509. DOI 10.1145/3318464.3386134.

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0004`.
- **Source:** [inspected source](https://www.cockroachlabs.com/pdf/cockroachdb-the-resilient-geo-distributed-sql-database-sigmod-2020.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Algorithm 1, lines 4–5 and 15–17, printed p. 1496 (PDF page 4). Section 3.1.1, Parallel Commits and Figure 2, printed p. 1497 (PDF page 5). Sections 3.2 and 3.4, printed p. 1498 (PDF page 6).
- **Attribution and limits:** Codex /root/code_tax. Algorithm 1 and §3.1.1 describe acknowledgement to the SQL layer after staging and the outstanding writes are replicated, with the explicit committed status recorded asynchronously. Section 3.2 recovers a staging transaction as committed when every write already replicated. The authors report TLA+ checks of atomicity and durability. Figure 2 reports up to 72% higher throughput and up to 47% lower p50 latency with secondary indexes in the stated microbenchmark.

<a id="evd-0069"></a>
### EVD-0069 — Evan Philip Charles Jones, Fault-Tolerant Distributed Transactions for Partitioned OLTP Databases, doctoral thesis, Massachusetts Institute of Technology, 2012. MIT handle 1721.1/71477.

- **Origin:** `ff15fa6a-8470-42c0-82aa-3b245591d42c/FND-0005`.
- **Source:** [inspected source](https://files.core.ac.uk/download/pdf/7372725.pdf#page=22). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Sections 2.2–2.3, printed pp. 22–23, especially the fault-tolerant log paragraphs. Section 2.6, printed pp. 31–32, final-decision logging and coordinator-failure discussion. Section 4.2, printed p. 50, measurement method. Section 4.2.3 with Figure 4-9, printed pp. 53–54. Section 4.2.5 with Figure 4-11, printed pp. 55–56.
- **Attribution and limits:** Codex /root/code_tax. Section 2.2 treats redo fragments as deterministic when replayed from consistent checkpoints. Sequence numbers and checkpoint boundaries allow individual logged operations to be non-idempotent while still being applied once in recovery. Section 2.6 describes coordinator failure after prepare and identifies replication of the coordinator's decision log as unimplemented in the prototype. Figure 4-9 measures throughput under selected abort rates. Section 4.2.5 reports 63% higher throughput for speculation than locking in the 20-warehouse, two-partition TPC-C setup.

<a id="evd-0070"></a>
### EVD-0070 — Pingcheng Ruan et al., Blockchains vs. Distributed Databases: Dichotomy and Fusion, SIGMOD 2021, 1504–1517. DOI 10.1145/3448016.3452789.

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0001`.
- **Source:** [inspected source](https://www.comp.nus.edu.sg/~ooibc/bcvsdb.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 4.2 Setup on published p. 1510 (physical PDF page 7). Section 5.3.2 Effect of operation count, paragraph starting “Figure 10b shows the abort rate,” published p. 1513 (physical PDF page 10 in the NUS copy).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. For the tested Fabric setup, §4.2 requires execution and endorsement by all peers. In §5.3.2 the authors vary the number of update operations with total transaction size fixed at 1,000 bytes. Different read results cause the client to abort in the proposal phase. A read-write conflict can invalidate the transaction at validation. At ten operations per transaction the paper reports these causes as 14% and 86% of Fabric aborts, respectively. These proportions use aborts as the denominator.

> This is because we mandate that each transaction proposal must be simulated and endorsed by all peers.

<a id="evd-0072"></a>
### EVD-0072 — Janardhan Reddy Chejarla, Temporal Consistency Models for Financial Data Processing in Distributed Systems, International Journal of Computational and Experimental Science and Engineering 12(1), pp. 1044–1050, published 26 February 2026. DOI 10.22399/ijcesen.4967. Supplementary check of cited reference [2], DOI 10.59256/indjcst.20260501006.

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0003`.
- **Source:** [inspected source](https://www.ijcesen.com/index.php/ijcesen/article/download/4967/1870/11747#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** TSB paper §3.2 p. 1046 (physical PDF page 3), §§5.1–5.2 pp. 1047–1048 (physical pages 4–5), Table 1 p. 1049 (physical page 6) and reference [2] p. 1050 (physical page 7). The cited router paper's §VI and Table 1 are on pp. 42–43 (physical pages 2–3).
- **Attribution and limits:** Codex /root/code_payments. The TSB paper’s §3.2 describes the wait for a missing predecessor and a sequencing exception after its wait duration. Section 5 describes a distributed testbed and makes a qualitative performance claim. Table 1 cites [1,2] and presents a 73.3% P50 improvement for the Intelligent Router, 50 backend shards and 15,000 transactions/s. Its reference [2], DOI 10.59256/indjcst.20260501006, gives the same shard count and rate in its §VI and the P50 comparison in its own Table 1. That paper compares the Intelligent Router with a stateless baseline, and describes its load as a simulation of a peak-load scenario.

> P50 Latency Improvement (Intelligent Router)

<a id="evd-0073"></a>
### EVD-0073 — Muhammad Rashid et al., Formal modeling and verification of GRANDPA finalization safety in polkadot, Scientific Reports 16, article 20943 (2026). DOI 10.1038/s41598-026-51047-3.

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0004`.
- **Source:** [inspected source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13338187/pdf/#page=23). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Formal modeling of GRANDPA finalization procedure, global variable declaration and first explanatory paragraph, printed p. 20. LTL formula for safety properties, No conflicting finalizations and the displayed no_conflict formula, printed p. 23. Irreversibility of finalization, Why safety over liveness, and Results, Table 7 and its discussion.
- **Attribution and limits:** Codex /root/code_tax. The model declaration has per-validator vote choices and one global scalar called decided. The displayed no_conflict formula compares that same scalar with two distinct block identifiers in each prohibited conjunction. Table 7 reports the check across bounded validator configurations. The separately displayed irreversibility check requires the chosen value to persist from one state to the next.

> The variable decided stores the finalized block outcome.

<a id="evd-0074"></a>
### EVD-0074 — Wang Fei, An Approach to Formal Verification of Atomic Swap Protocols, WINS 2024 proceedings. DOI 10.3311/WINS2024-010.

- **Origin:** `40ad861d-8b07-427b-8085-b39f0fc4a5e7/FND-0005`.
- **Source:** [inspected source](https://repozitorium.omikk.bme.hu/bitstreams/206cabb0-2da7-4f21-b904-00dca2726c9c/download#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section IV.B, Timed Automaton for Model Verification, physical PDF pp. 4–5. Table I, Verification Properties Table, rows 1, 3 and 4, physical PDF p. 5. Section V, Conclusion, physical PDF p. 5 continuing on p. 6.
- **Attribution and limits:** Codex /root/code_tax. Section IV.B uses two timed automata synchronized through shared model state. Table I rows 1 and 4 ask whether each one-sided redemption state can be reached and report different answers. Row 3 reports mutual failure as reachable. The article also acknowledges that a failed exchange can still incur fees and tie up time.

> We employ a global time variable t to simulate the timing lock for atomic swaps.

<a id="evd-0075"></a>
### EVD-0075 — H. A. Reijers, I. Vanderfeesten and W. M. P. van der Aalst, The effectiveness of workflow management systems: A longitudinal study, International Journal of Information Management 36(1), 126–141 (2016). DOI 10.1016/j.ijinfomgt.2015.08.003.

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0001`.
- **Source:** [inspected source](https://pure.tue.nl/ws/files/9120669/reijerseffectiveness2016.pdf#page=12). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Table 2, HRM record changes row, and Table 3 on printed p. 135 (physical PDF page 11 with the institutional cover). Section 5.1.2 Deviant developments on printed p. 136 (physical PDF page 12).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Table 2's operational before-and-after measures for HRM record changes in organization 6 show average service time falling from 22.86 to 5.66 minutes, while average lead time rises from 9.42 to 16.88 days. Average waiting time rises from 9.37 to 16.87 days. Section 5.1.2 describes the addition of a manager authorization step within a broader change in the data-entry process, periodic checks for pending work, and one observed case awaiting authorization for nearly six weeks. The paper says its prediction included the step but did not anticipate the delay.

> In one specific instance we observed a mutation that remained in a state awaiting authorization by a HRM manager for nearly 6 weeks.

<a id="evd-0076"></a>
### EVD-0076 — Acep Taryana, Dieky Adzkiya, Muhammad Syifa’ul Mufid and Imam Mukhlash, Deadlock Verification of the Room Allocation Workflow in an EHR System Using UPPAAL, Computers, Materials & Continua 89(1), article 91, 13 August 2026. DOI 10.32604/cmc.2026.082012.

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0002`.
- **Source:** [inspected source](https://cdn.techscience.press/files/cmc/2026/TSP_CMC-89-1/TSP_CMC_82012/TSP_CMC_82012.pdf#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 2.3, equation (3), printed p. 5. Section 3.3, printed pp. 12–14, specifically the exact-run boundary and Table 2, the displayed SMC reachability query on p. 13, and the note to Table 3 on p. 14. Sections 4.6–4.7, printed p. 23. Printed page labels coincide with physical PDF pages here.
- **Attribution and limits:** Codex /root/code_payments. Section 3.3 switches from exact checking of the deadlock predicate to statistical evaluation of a displayed reachability predicate over finite traces. The predicate searches for a state within 100 time units where Patient(i).Allocated holds for each i from 1 to N_ROOMS. In the queueing setup N_ROOMS is three as N rises, and the published prose separately claims transitions to Finished. The timing property for the scaled analysis also uses a 50-unit bound compared with the initial five-unit invariant.

> stochastic simulation cannot guarantee absolute deadlock freedom

<a id="evd-0078"></a>
### EVD-0078 — Pieter Philippaerts et al., Software verification with VeriFast: Industrial case studies, Science of Computer Programming 82, 77–97 (2014), DOI 10.1016/j.scico.2013.01.006. Institutional manuscript dated 29 January 2013.

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0004`.
- **Source:** [inspected source](https://lirias.kuleuven.be/retrieve/a11f715f-2a8b-4e73-a84d-021faf709249#page=26). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 4, Embedded Linux Network Management Software, Effort and Overhead paragraph, manuscript p. 26 (physical PDF page 26). Section 7, Absence of Run-Time Errors versus Functional Correctness, manuscript pp. 31–32.
- **Attribution and limits:** Codex /root/code_tax. The embedded gateway case in §4 reports re-verification of the changed component against the authors' API specifications. The authors distinguish exclusion of overlapping access from the intended execution order and leave the latter functional judgment to the industrial partner. Section 7 explains that specifications for the case studies often came from prose or existing implementations and that full functional correctness was beyond the case studies' scope.

> our fixes make the program safe with respect to our API specifications.

<a id="evd-0079"></a>
### EVD-0079 — Dolores R. Wallace and Roger U. Fujii, Software Verification and Validation: Its Role in Computer Assurance and Its Relationship with Software Project Management Standards, NIST Special Publication 500-165, September 1989. DOI 10.6028/NIST.SP.500-165.

- **Origin:** `0f077a2d-faae-44c4-8585-4ca30cbf4104/FND-0005`.
- **Source:** [inspected source](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-165.pdf#page=24). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 2.4.3, Requirements Analysis, printed pp. 12–13 (physical PDF pp. 22–23), test planning and testing types. Sections 2.4.6 and 2.4.7, Testing and Installation and Checkout Activities, printed p. 14 (physical PDF page 24).
- **Attribution and limits:** Codex /root/code_tax. Section 2.4.3 distinguishes system testing, which may use simulated or non-operational components, from the V&V team's limited acceptance tests in the final operating configuration. Section 2.4.6 distinguishes functional output tests and structural tests for faults that can remain hidden behind a correct observed result. Section 2.4.7 describes checking delivered executable identity, installation procedure and site-dependent configuration.

> certify that the verified and validated software is the same as the executable code delivered for installation.

<a id="evd-0080"></a>
### EVD-0080 — Robert M. Townsend, Ledgers as Financial Accounts, chapter 3 of Distributed Ledgers: Design and Regulation of Financial Infrastructure and Payment Systems, MIT Press (2020). DOI 10.7551/mitpress/13382.003.0005.

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0001`.
- **Source:** [inspected source](https://unglueit-files.s3.amazonaws.com/ebf/b6f087ec993a4c3fadd60a7806c9f256.pdf#page=48). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 3.2, Financial Accounts as Ledgers More Generally, printed pp. 38–40 (physical PDF pages 47–49 in the compiled indexed copy). The quoted paragraph and accounting-category example are on printed p. 39 (physical page 48).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. In §3.2 the author uses a baseline survey for opening assets and liabilities. Subsequent household transactions can affect more than one statement. The chapter distinguishes the accrued-income view from the cash-flow view and describes account-generation code that identifies the accounting category by which survey question the transaction answers. The shared-ledger discussion distinguishes agreeing on the record of a transfer from agreeing on its categorization.

> A key point to note is that a given transaction in the data can and typically will enter multiple times across individual statements.

<a id="evd-0081"></a>
### EVD-0081 — Ahlijati Nuraminah, Implementation of Data Access Object Pattern in Bookkeeping System Development, Internet of Things and Artificial Intelligence Journal 4(1), pp. 131–142 (2024). DOI 10.31763/iota.v4i1.712.

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0002`.
- **Source:** [inspected source](https://pubs.ascee.org/index.php/iota/article/download/712/323/2294#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 2.2, Functional Needs, printed p. 133 (physical PDF page 3). Section 3.3.2, Table 1, printed pp. 139–140 (physical pages 9–10), especially rows 7 and 17, with the discussion of the failed method on p. 141 (physical page 11). The abstract and PDF publication note are on p. 131 (physical page 1).
- **Attribution and limits:** Codex /root/code_payments. Section 2.2 lists operational and financial reports. Section 3.3.2 presents the PHPUnit results in 27 rows, of which 26 have PASS and one category change has FAIL. Order-update row 17 supplies subtotal, tax and total and reports OK for both expected and observed result. The table gives no monetary output values and has no separate report-result rows.

> Unit testing using PHPUnit on PHP is an approach to testing each program unit in isolation

<a id="evd-0083"></a>
### EVD-0083 — Mohamed Nofel et al., From Sensors to Standardized Financial Reports: A Proposed Automated Accounting System Integrating IoT, Blockchain, and XBRL, Journal of Risk and Financial Management 17(10), 445 (2024). DOI 10.3390/jrfm17100445.

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0004`.
- **Source:** [inspected source](https://www.mdpi.com/1911-8074/17/10/445). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 4.4.6, Transferring Data from Blockchain to XBRL, journal PDF pp. 20–21. Section 4.5, The Proposed System, downstream description following Figure 5, journal PDF p. 23. Section 5, Conclusions, paragraph delimiting empirical testing.
- **Attribution and limits:** Codex /root/code_tax. Section 4.5 describes rule-driven generation of entries from sensor and manual inputs, then extraction of the financial data for mapping to accounts and reporting tags, instance generation and final validation. Section 4.4.6 makes the taxonomy depend on the business and region and discusses technical and business checks at the XBRL stage. Section 5 describes this as a conceptual framework derived from interviews.

> map blockchain data to relevant financial accounts and XBRL tags

<a id="evd-0084"></a>
### EVD-0084 — Fernando Belfo and António Trigo, Accounting Information Systems: Tradition and Future Directions, Procedia Technology 9, 536–546 (2013). DOI 10.1016/j.protcy.2013.12.060.

- **Origin:** `60adfcba-4e70-440a-8e29-83a0bb16c593/FND-0005`.
- **Source:** [inspected source](https://www.researchgate.net/publication/259638678_Accounting_Information_Systems_Tradition_and_Future_Directions). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 1, Introduction, printed p. 537, three AIS subsystems and article scope. Section 3.6, Enterprise Architecture & Enterprise Application Integration, printed pp. 542–543. Section 3.7, Business Process Management, its last paragraph on printed p. 543. Section 4, Conclusions and future work, printed p. 544.
- **Attribution and limits:** Codex /root/code_tax. Section 1 separates transaction processing, ledger summarization and financial reporting. Section 3.6 places XBRL at the information-exchange boundary and links integrated systems with timely reporting. Section 3.7 brings non-financial workflow observations into accounting information systems and says process analysis can support attribution of costs and revenues to centres. Section 4 presents the technology correspondences as future research directions.

> helps the direct allocation of costs and revenues to specific cost or revenue centre.

<a id="evd-0085"></a>
### EVD-0085 — Noussair Fikri et al., An adaptive and real-time based architecture for financial data integration, Journal of Big Data 6, article 97 (2019). DOI 10.1186/s40537-019-0260-x.

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0001`.
- **Source:** [inspected source](https://link.springer.com/content/pdf/10.1186/s40537-019-0260-x.pdf). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Experiment, Inserts case, printed and physical PDF page 17; customer-payment-related change on page 18; warehouse conversion description page 19. Results begins on page 20.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The Experiment's insert example shows a source CSV invoice ending in 4320,00;MAD. The displayed intermediate HFO key/value pairs for that invoice retain 4320,00 in AMOUNT and give USD in CURRENCY. A later passage separately describes an amount transformation from USD into MAD for the warehouse path. The insert sequence does not explain the earlier difference in currency labels or show a conversion at that stage.

> 4320,00;MAD

<a id="evd-0087"></a>
### EVD-0087 — Allan A. Calderon, Digital Payments and their Role in Enhancing Financial Transactions Efficiency, International Journal of Economics and Financial Issues 15(1), pp. 182–189, online publication 6 December 2024, issue labeled 2025. DOI 10.32479/ijefi.17555.

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0003`.
- **Source:** [inspected source](https://mail.econjournals.com/index.php/ijefi/article/download/17555/8452/40933#page=4). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Sections 2–3, printed p. 185 (physical PDF page 4), which contains the quotation, the sample, method and reported rates. Sections 4–6, limitations on pp. 186–187 (physical pages 5–6) and conclusion and acknowledgment on p. 187 (physical page 6). Abstract p. 182 (physical page 1).
- **Attribution and limits:** Codex /root/code_payments. Sections 2–3 report de-identified data from 47 adopter firms, separate qualitative interviews with 20 participants, a paired comparison, and a decline from five to one recorded error per 1,000 transactions. The earlier metrics are described as coming from interview responses for time, cost and volume. The paper does not define the events counted as errors or supply the transaction populations and matching time windows used to calculate the rates. The acknowledgment identifies small-business participants in San Isidro, Nueva Ecija, and the discussion acknowledges adopter-selection bias.

> These data were removed from identification data for security purposes.

<a id="evd-0088"></a>
### EVD-0088 — Olubunmi Omotayo Efuntade and Alani Olusegun Efuntade, Application Programming Interface (API) And Management of Web-Based Accounting Information System (AIS): Security of Transaction Processing System, General Ledger and Financial Reporting System, Journal of Accounting and Financial Management 9(6), 1–18 (2023 issue). DOI 10.56201/jafm.v9.no6.2023.pg1.18.

- **Origin:** `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1/FND-0004`.
- **Source:** [inspected source](https://www.iiardjournals.org/get/JAFM/VOL.%209%20NO.%206%202023/APPLICATION%20PROGRAMMING%20INTERFACE.pdf). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 3.0, Adaptive Portals with Wireless Components, Resource Classification System for the WEB AIS passage, printed pp. 12–13. Section 4.0, Multidimensional XML, printed pp. 13–14. Section 5.0, Conclusion and Recommendations, printed p. 17. Physical PDF offsets were not established in the index.
- **Attribution and limits:** Codex /root/code_tax. Section 2.0 describes security for communicating data and controlling access. The Resource Classification passage in §3.0 gives protocol structure and meaning separate roles, with independently evolving vocabularies and a shared set of terms for action preconditions. Section 4.0 considers context-dependent information including different points in time. Section 5.0 describes a queryable accounting database and an intermediary API.

> many different (versioned) ontologies that can emerge and evolve independently of each other

<a id="evd-0089"></a>
### EVD-0089 — Xue Bai, Manuel Nunez and Jayant R. Kalagnanam, Managing Data Quality Risk in Accounting Information Systems, Information Systems Research 23(2), 453–473 (2012). DOI 10.1287/isre.1110.0371.

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/260098609_Managing_Data_Quality_Risk_in_Accounting_Information_Systems). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 5.1.3 and Table 5, printed pp. 464–465; §5.1.5 and Table 6, printed pp. 465–466; §5.2.1, printed p. 466. Exact quote from §5.1.5 on p. 465.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. In the revenue realization case, §5.1.3 and Table 5 assign wrong-period revenue errors to tasks 13, 19 and 21. Section 5.1.5 and Table 6 assign the illustrated control OBP010 to tasks 19 and 21 with the same estimated 89% effectiveness input. The authors define that parameter in terms of reduction in error variance and source these estimates from quarterly external testing reports. The paper separately varies the risk function and bound in computational trials using simulated monthly orders.

> each control procedure can be applied to a prespecified subset of tasks.

<a id="evd-0090"></a>
### EVD-0090 — Micheal Axelsen, Peter Green and Gail Ridley, Explaining the information systems auditor role in the public sector financial audit, International Journal of Accounting Information Systems 24, pp. 15–31 (February 2017). DOI 10.1016/j.accinf.2016.12.003.

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0002`.
- **Source:** [inspected source](https://www.sciencedirect.com/science/article/pii/S1467089515300154). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Elsevier indexed text, Introduction, and Section 4, Research approach and Research participants excerpts. The quotation is in Research participants, paragraph 2. The abstract describes transcript coding. Exact printed page of the excerpt not visible in indexed text.
- **Attribution and limits:** Codex /root/code_payments. The Research participants passage reports 36 auditors and 19 IS auditors interviewed in 2009–2010 and describes coding the offices A–J for anonymity. The Research approach excerpt says open-ended interviews explored participants' observations about the IS auditor role. The Introduction describes deriving common statements from the interview material, and the abstract specifies manual analysis of 23 transcripts with software-assisted extension to the rest.

> The sample consisted of 36 auditors and 19 IS auditors.

<a id="evd-0091"></a>
### EVD-0091 — Elena Cantù, Cecilia Langella and Ilaria Elisa Vannini, Making Sense of the Internal Audit Function: Toward Internal Controls Integration and Organizational Learning, Financial Accountability & Management 41(2), 262–273 (2025 issue, online 2024). DOI 10.1111/faam.12413.

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0003`.
- **Source:** [inspected source](https://onlinelibrary.wiley.com/doi/full/10.1111/faam.12413). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Wiley HTML §4.2, Research Methods, and §5, Findings, paragraphs from the intramoenia process map through audit tests and action plans. Wiley early-view physical PDF pp. 5–7 for the project and findings; control-testing and outstanding-expense discussion on page 7. Wiley HTML §6.3 records the case limitations.
- **Attribution and limits:** Codex /root/code_tax. The regional team mapped the intramoenia process, including invoicing, receipts, and allocation of fees. Regional criteria linked risks to control owners. The local workshops produced a collective assessment of remaining risk, after which internal auditors tested control effectiveness through documents, records or sampled items. The paper reports opportunities to improve controls around outstanding expenses among other issues, and action plans assigned responsibilities and times.

> After completing CRSA workshops, internal auditors performed audit tests to verify control effectiveness, thus confirming (or disconfirming) self-assessment results.

<a id="evd-0092"></a>
### EVD-0092 — Nurlillah Dwinda Wicaksono and Driana Leniwati, Internal Audit and Accounting Information System Integration for Construction Project Financial Risk Control: A Qualitative Case Study, Journal of Economic Education and Entrepreneurship Studies 7(4), 179–190 (2026). DOI 10.62794/je3s.v7i4.421.

- **Origin:** `d4c2d815-6019-4647-9449-989e457bdf43/FND-0004`.
- **Source:** [inspected source](https://pdfs.semanticscholar.org/1698/bd1fb3bb7dd2052c7dda2254347c99da656e.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methods, source triangulation paragraph, printed p. 183 (physical PDF page 5). Results and Discussion, source-attributed accounts on pp. 183–185 and Table 1 on pp. 185–186. Conclusions, printed p. 188 (physical PDF page 10).
- **Attribution and limits:** Codex /root/code_tax. The methods describe comparing questionnaire responses with observation and on-site review of audit, project finance and system reports. The review checked consistency of figures, dates and procedures reported by informants. The findings attribute faster monitoring and a clearer transaction trail to particular staff roles, while Table 1 also records delayed updates and inconsistent data entry. The conclusion says project financial risk outcomes were not directly measured.

> on-site document review was used to check the consistency of dates, figures, and procedures reported by informants

<a id="evd-0093"></a>
### EVD-0093 — HARBOR: A Hierarchical Recovery Protocol for Highly-Available Data Warehouses

- **Origin:** `1a4fbb67-fe53-4be0-8ccd-36c1bccd2270/FND-0001`.
- **Source:** [inspected source](https://www.vldb.org/conf/2006/p703-lau.pdf). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §§4.2–4.3.2, pp. 709–710, especially §4.3.2 p. 710; §5.3 and Fig. 8, pp. 712–713.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. In §4.2, historical queries rebuild an object up to a high-water mark without read locks and all-object catch-up to that point makes a checkpoint possible. In §§4.3.1–4.3.2, locked queries bring the recovered object up to the current committed state. New read-only work can then use it, while coordinators still need to forward applicable queued updates and add the worker to relevant pending transactions' commit protocol. The object becomes fully online when the coordinators have classified their pending transactions, the worker has begun joining the relevant ones, and the recovery locks have been released.

> At this point, there may still be some ongoing transactions that the recovering site S needs to join.

<a id="evd-0095"></a>
### EVD-0095 — VeriPlan: Integrating Formal Verification and LLMs into End-User Planning

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/html/2502.17898v1#S3.SS4.SSS1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** arXiv:2502.17898v1 §§3.4.1–3.6.1, §§4.2–4.4, §5.1 and §7. Quote from §3.4.1.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. VeriPlan extracts rules from a natural-language request, maps them to predefined temporal templates, converts them to formal properties and shows natural-language renderings for the user to confirm or ask to regenerate. The model checker evaluates the formal plan against the configured rules. The authors describe mandatory hard rules and weighted sampling of soft rules, for which a violation need not invalidate the plan.

> Only the rules with marked checkboxes will be included in the final set.

<a id="evd-0096"></a>
### EVD-0096 — Pierre Dantas, Lucas Cordeiro, Youcheng Sun and Waldir Junior, The 4/δ Bound: Designing Predictable LLM-Verifier Systems for Formal Method Guarantee, arXiv:2512.02080v3 (24 June 2026). DOI 10.48550/arXiv.2512.02080.

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/html/2512.02080v3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Version 3 HTML §4.2, Theorem 1, transition matrix and result 3, Tail Bound, with the quotation introducing the displayed inequality after substitution. Compare the proof's Part 3 and the simulation method in §5.2.2 and validity limitation in §6.2.2.
- **Attribution and limits:** Codex /root/code_payments. Theorem 1 of v3 assigns probability δ to advancement and 1−δ to retry at each of four stages. Part 3 claims P(τ>k | X₀=s₁) ≤ α(1−δ)^k for all k and a fixed α. For k≥3 and 0<δ<1, each path with exactly three advances remains transient after step k. Those paths contribute C(k,3)δ³(1−δ)^(k−3). Dividing that contribution by (1−δ)^k gives C(k,3)[δ/(1−δ)]³, which grows without bound, so no finite α satisfies the stated inequality.

> results in the following exponential bound:

<a id="evd-0097"></a>
### EVD-0097 — Mansur Khazeev, Victor Rivera, Manuel Mazzara and Alexander Tchitchigin, Usability of AutoProof: a case study of software verification, Proceedings of the Institute for System Programming of the RAS 28(2), pp. 111–126 (2016). DOI 10.15514/ISPRAS-2016-28(2)-7.

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0003`.
- **Source:** [inspected source](https://www.ispras.ru/proceedings/docs/2016/28/2/isp_28_2016_2_111.pdf#page=6). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Sections 2.3–3, printed pp. 116–120 (physical PDF pages 3–5). Section 4 and Figure 9, printed p. 121 (physical PDF page 6), with the quotation in the paragraph immediately after Figure 9.
- **Attribution and limits:** Codex /root/code_payments. Section 2.3 describes translation of annotated Eiffel to Boogie. Section 3 describes the selected enrolment adaptation, including initialization, an invariant for the displayed message and an annotation delimiting allowed state changes. Section 4 and Figure 9 report 22 automatic discharges among 38 generated obligations, eight unsatisfied conditions and eight internal errors associated chiefly with creating objects in contracts.

> In total there were 38 generated proofs.

<a id="evd-0098"></a>
### EVD-0098 — Mark Kattenbelt, Automated Quantitative Software Verification, University of Oxford DPhil thesis, Trinity Term 2010, DOI 10.5287/ora-y0bamqrpd.

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0004`.
- **Source:** [inspected source](https://qav.cs.ox.ac.uk/papers/mark-kattenbelt-phd.pdf#page=103). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.5.1, Experiments & Analysis, printed pp. 90–92 (physical PDF pp. 102–104), including Figure 5.9, NTP B, four probes. §§6.1–6.2 and §6.4.4, especially Theorem 6.18, printed pp. 110–112 and 126–127. Appendix C.1, Network Time Protocol, printed pp. 257–258 (physical PDF pp. 269–270).
- **Attribution and limits:** Codex /root/code_tax. The thesis develops sound intervals for selected reachability properties of Markov decision processes. The Chapter 5 experiments use adapted client code with assumptions about user inputs and kernel I/O failures. Appendix C.1 gives the concrete substitution for the NTP receive call and the properties evaluated. Figure 5.9 shows the approximate interval [0.999959, 1] for the maximum probability of receiving a reply with four probes. The thesis separately reports a 600-second experiment timeout and an absolute-error stopping tolerance of 10⁻⁴ for its refinement loop, and identifies the displayed bounds as numerical approximations.

> the bounds shown in Figure 5.9 are numerical approximations of the actual bounds

<a id="evd-0099"></a>
### EVD-0099 — Yihao Ang et al., Structured Agentic Workflows for Financial Time-Series Modeling with LLMs and Reflective Feedback, author preprint arXiv:2508.13915v1, submitted 19 August 2025. Related proceedings edition DOI 10.1145/3768292.3771251.

- **Origin:** `14227f13-2f7e-42c4-a1b4-f71da867f007/FND-0005`.
- **Source:** [inspected source](https://arxiv.org/html/2508.13915v1#S5.SS2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Author preprint §5.1, Experimental Setup, §5.2, Evaluation Measures and Table 2, §5.3, Evaluation Measures, and §5.4, Case Study and Figure 5. These locations are for the arXiv v1 HTML, with ACM pages unverified.
- **Attribution and limits:** Codex /root/code_tax. The preprint compares forecasting errors across exchange-rate, stock and cryptocurrency datasets. Its cryptocurrency forecasting comparison adds differences in Sharpe ratio, value at risk and expected shortfall between actual and prediction-implied returns, and reports a success rate over five runs per dataset. Table 2 compares performance across models and backbones. The study also shows, for a stock example, how model selection and candidate edits were recorded alongside forecast errors, including changes that did not improve the metric. The synthetic generation experiments report separate fidelity metrics.

> we additionally assess financial fidelity via risk/trading metrics computed on prediction-implied returns

<a id="evd-0100"></a>
### EVD-0100 — Changes in accounting and financial information system in a Spanish electricity company: A new institutional theory analysis

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0001`.
- **Source:** [inspected source](https://www.academia.edu/15618507/Changes_in_accounting_and_financial_information_system_in_a_Spanish_electricity_company_A_new_institutional_theory_analysis). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3, Table 1, p. 417 (case sources); §5.3, p. 426 (transition observations and quote).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The case authors report that the first months of the SAP R/3 change brought duplicates, problems with assigned data codes and some lost data. They describe the specialists and external consultants gradually resolving the problems. Treasury staff also highlighted improvements including automated transaction processing and shorter process execution time.

> the duplication of data, problems with the codes assigned to the data, and the loss of some data

<a id="evd-0102"></a>
### EVD-0102 — Ruth Octaviani P. Wermasubun, Linjte Kalangi and Heince R. N. Wokas, Implementation of internal control and utilization of accounting information systems on the financial quality of PT. Misool Eco Resort (Case study in South Misol Islands, Raja Ampat Regency), The Contrarian: Finance, Accounting, and Business Research 4(1), pp. 37–46 (29 May 2025). DOI 10.58784/cfabr.230.

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0003`.
- **Source:** [inspected source](https://jurnal.ywnr.org/index.php/cfabr/article/download/230/292#page=5). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Abstract, printed p. 37 (physical PDF page 1). Sections 1 and 3, printed pp. 38 and 40 (physical pages 2 and 4). Section 4, Internal control and discussion, printed pp. 41–42 (physical pages 5–6), with the quotation on p. 41.
- **Attribution and limits:** Codex /root/code_payments. The abstract identifies three collection methods and five informant roles. The introduction describes requisition, ordering and payment approval in the accounting system. Section 4 describes unclear authority limits and separately characterizes controller and finance-manager transaction checks as weak. The published results contain no example linking an approval decision to an applicable authority record, the actor, and a verified transaction outcome.

> limits of authority have not been clearly defined.

<a id="evd-0103"></a>
### EVD-0103 — Suziel Nchamaobari Obarieeh Epollo, Noraizah Abu Bakar and Nor Hafizah Abd Mansor, An Empirical Analysis of Internal Control Governance in Accounting Information Systems: Users’ Dilemmas, Strategic Trade-Offs and Operational Practices, JISTM 11(42), 354–369 (2026). DOI 10.35631/JISTM.1142021.

- **Origin:** `4c8d46a1-938f-4b3a-80be-96e0a0f18971/FND-0004`.
- **Source:** [inspected source](https://gaexcellence.com/jistm/article/download/7255/6501/23576#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methodology, Case Study Selection, Tables 1–2 and Data Collection, printed pp. 359–361 (physical PDF pp. 6–8). Findings and Discussion, Table 3, especially Process Visibility and Predictability, printed pp. 362–363 (physical PDF pp. 9–10), and Summary, printed p. 365 (physical PDF p. 12).
- **Attribution and limits:** Codex /root/code_tax. The researchers observed routine entry, approval and closing activities. Interview responses, internal policies, manuals and internal audit reports helped contextualize these observations. Table 3 describes timestamps as improving process visibility in one subsidiary, with continued deadline pressure. The Findings and Discussion summary describes participants reporting that multiple managerial approvals could delay routine journal entries during closing periods. The article does not enumerate those entries as a sample tested for correctness.

> including transaction entry, approval processing and financial closing procedures

<a id="evd-0105"></a>
### EVD-0105 — Hindawi retraction notice for Qianyi Wang’s Research on University Financial Accounting Management System Based on Big Data and Blockchain Data Fusion, DOI 10.1155/2023/9859031.

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0001`.
- **Source:** [inspected source](https://onlinelibrary.wiley.com/doi/10.1155/2023/9859031). Accessed 2026-12-13. **Reading:** `metadata_only`.
- **Locator:** Publisher retraction notice, paragraph following the list of indicators. Original DOI and publication date are identified in its linked article and reference 1.
- **Attribution and limits:** Codex /root/academic, negative finding curated by Codex /root. Wiley links the original article DOI 10.1155/2022/4118075 to a 9 August 2023 retraction. The notice reports evidence of one or more listed indicators and states its limitation concerning author awareness or involvement.

> this notice is intended solely to alert readers that the content of this article is unreliable.

<a id="evd-0108"></a>
### EVD-0108 — Anna Sumaryati, Eka Praptika Novitasari and Zaky Machmuddah, Accounting Information System, Internal Control System, Human Resource Competency and Quality of Local Government Financial Statements in Indonesia, The Journal of Asian Finance, Economics and Business 7(10), pp. 795–802 (October 2020). DOI 10.13106/jafeb.2020.vol7.n10.795.

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0004`.
- **Source:** [inspected source](https://koreascience.or.kr/article/JAKO202029062616700.pdf#page=4). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Section 3, printed p. 798 (physical PDF page 4), including the exact quotation and site selection. Section 4 and Table 2, printed p. 799 (physical page 5). Table 4 and §§4.1–4.2, printed p. 800 (physical page 6).
- **Attribution and limits:** Codex /root/code_payments. Section 3 says Grobogan was selected in part for its reported audit-opinion history and that the study's data came from questionnaires completed by individuals preparing financial statements. Section 4 reports 106 questionnaires from 20 offices, and its models use the survey's financial statement quality variable. The paper discusses unqualified district opinions but does not use them as a measured outcome for each respondent or match them to the reported quality score.

> The measurement of the questionnaire in this study is a 5-point Likert scale.

<a id="evd-0109"></a>
### EVD-0109 — César Sánchez et al., A Survey of Challenges for Runtime Verification from Advanced Application Domains (Beyond Software), Formal Methods in System Design 54, 279–335 (2019), corrected version. DOI 10.1007/s10703-019-00337-w.

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0005`.
- **Source:** [inspected source](https://research.chalmers.se/publication/536730/file/536730_Fulltext.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2.2, C 2.1 Distributed Specifications and C 2.3 Restricted Observability, printed p. 285 (physical PDF p. 8 in the Chalmers archive). §6.2, C 6.3 Expressiveness of Logs and C 6.4 Unification of Multiple System Huge Logs, printed p. 306 (physical PDF p. 29). §9, printed pp. 320–321.
- **Attribution and limits:** Codex /root/code_tax. Challenge C 2.1 explains how a partial order from distributed observations limits the verification of properties requiring a particular relative order. Challenge C 2.3 adds that confidentiality can limit which event facts reach a monitor. Challenge C 6.3 asks how logs express the intended semantics when comparing an application with a changed transaction interface. C 6.4 notes that combining logs creates a separate consistency problem.

> traces whose event data may be obfuscated or removed in order to preserve confidentiality

<a id="evd-0110"></a>
### EVD-0110 — Harmen Kastenberg, Graph-Based Software Specification and Verification, University of Twente PhD thesis, 2008, final published version. DOI 10.3990/1.9789036527347, ISBN 978-90-365-2734-7.

- **Origin:** `633b571e-51c8-4610-876b-6f9e7ca8f1dc/FND-0006`.
- **Source:** [inspected source](https://ris.utwente.nl/ws/portalfiles/portal/6039693/thesis_Kastenberg-versie_2.pdf#page=230). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §6.1, printed p. 212 (physical PDF p. 230), for the quoted description. §6.3, Definitions 6.4, 6.7 and 6.9, printed pp. 219–222. §6.4.3, Definition 6.21 and Theorem 6.22, printed pp. 231–232. §6.6 and §6.7.1, printed pp. 240–249, for the graph-production example and implementation boundary.
- **Attribution and limits:** Codex /root/code_tax. Chapter 6 defines a trace relation through permissible exchanges of actions, alongside the consistency and completeness conditions on modeled dependencies. The reduction definition preserves a representative extension under its weak-prefix relation. Theorem 6.22 proves reduction for a fair probing, whose definition accounts for missed actions and the eventual inclusion of enabled actions in some probe set. The author gives a manual graph-production example and states that this algorithm had yet to be implemented in that setting.

> modulo the permutation of independent actions

<a id="evd-0111"></a>
### EVD-0111 — A Manager's Guide for Monitoring Data Integrity in Financial Systems

- **Origin:** `4b519e4e-c326-45af-934f-43175216ee48/FND-0001`.
- **Source:** [inspected source](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-233.pdf#page=53). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Appendix C, Integrated Test Facility, printed pp. 46–48 (PDF pp. 52–54). Contiguous quote on printed p. 47 (PDF p. 53).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Appendix C proposes an Integrated Test Facility that sends a selected transaction through the ordinary input process against a fictitious entity and compares its outcome with a predetermined or precalculated result. It calls for separate controls keeping test data out of live production records, final reports and other applications. It describes a separate test database as one example that can share the structure and logic of the financial system.

> When using an ITF, additional controls must be established to ensure that test data are not posted to live production records.

<a id="evd-0112"></a>
### EVD-0112 — Olefhile Mosweu, A framework to authenticate records in a government accounting system in Botswana to support the auditing process, PhD thesis in Information Science, University of South Africa, Pretoria, December 2018, institutional handle 10500/25704.

- **Origin:** `4b519e4e-c326-45af-934f-43175216ee48/FND-0002`.
- **Source:** [inspected source](https://interparestrust.org/assets/public/dissemination/Mosweu_Final_Thesis.pdf#page=163). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** InterPARES PDF §4.3.2.6, Table 4.11, response IA4, printed p. 145 (physical PDF page 163). The summary of mixed responses is on printed p. 146 (physical page 164). Section 3.6.3 is on printed pp. 97–98 (physical pages 115–116) and Table 4.1 on printed pp. 108–109 (physical pages 126–127).
- **Attribution and limits:** Codex /root/code_payments. Section 4.3.2.6 presents answers to an interview question about rejected audit evidence. One internal auditor reports that GABS output in overtime audits could not be corroborated from input processes. Other answers cite incomplete records, rates applied incorrectly or omitted, and differences from manually prepared hard copies. Other auditors reported no known rejection or described relying on paper as supporting evidence. The table contains practitioner responses without the underlying audit files or a defined transaction population.

> Yes, during overtime audits, data from GABS could not be confirmed from input processes.

<a id="evd-0114"></a>
### EVD-0114 — Limitations of concurrency in transaction processing

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0001`.
- **Source:** [inspected source](https://citeseerx.ist.psu.edu/document?doi=b180c4b4717abd67e611b60fb205c110684bc526&repid=rep1&type=pdf#page=15). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.1, pp. 14–15 (exact quote p. 15); §3.3 p. 22, Figs. 6–7; §3.4 p. 22 (access assumptions).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 3.1 counts steps of completed transaction incarnations separately from steps performed by incarnations later aborted and steps spent waiting. On the chosen 1,000-object simulation at 80 concurrent transactions, the optimistic policy averaged 27.6% more useful work than running priority while performing 2.7 times as much wasted work. Both ratios are to the running-priority policy in this single setup.

> a useful step is an initialization, access, or completion step of an incarnation that completed.

<a id="evd-0115"></a>
### EVD-0115 — Steen Brahe and Kjeld Schmidt, The Story of a Working Workflow Management System, Proceedings of the 2007 ACM International Conference on Supporting Group Work (GROUP ’07), pp. 249–258, DOI 10.1145/1316624.1316661. Quotation from the publicly indexed primary manuscript.

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0002`.
- **Source:** [inspected source](https://citeseerx.ist.psu.edu/document?doi=63b6a29fb3da0fb25cd4a28823480db1bfba76b2&repid=rep1&type=pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Manuscript §3, Taking Control, passages beginning ‘Consequently, the back office requested a change’ and ‘In addition, the workers are able to monitor’, with the quote in the first of those passages. The CiteSeerX text reader identifies lines 800–816. §2.1 describes the study method.
- **Attribution and limits:** Codex /root/code_payments. In §3, staff describe losing case context when separate tasks were assigned independently. The authors report that the Customer Package workflow was changed so that claiming and performing the first manual task caused later manual tasks for the same package to be allocated to the same worker. The portal showed completed manual activities, and staff requested visibility into automatically completed ones. The manuscript also describes case-level grouping in Account Settlement through a different portal practice.

> all remaining manual tasks pertaining to the same package would be allocated to the same worker.

<a id="evd-0116"></a>
### EVD-0116 — Hajo Alexander Reijers, Design and Control of Workflow Processes: Business Process Management for the Service Industry, TU/e doctoral thesis, 2002, DOI 10.6100/IR557134.

- **Origin:** `61ccd0d0-06b5-4e67-813d-0b07f46fc75c/FND-0003`.
- **Source:** [inspected source](https://pure.tue.nl/ws/files/2173958/200212511.pdf#page=48). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2.4.3 Workflow Nets, discussion before Definition 2.14 plus the definition and payment illustration, printed p. 35 (physical PDF p. 48). §4.3.2 and Figure 4.13, printed pp. 114–115, give a separate interleaving example.
- **Attribution and limits:** Codex /root/code_tax. Section 2.4.3 explains that a shared uncolored Petri net can combine tokens from different cases at a transition. It presents two ways to preserve case separation, tokens carrying the case identifier with a matching precondition, or a separate net instance per case. It then restricts the soundness analysis to an isolated case. The conditions specify an available path to completion, proper completion and absence of dead transitions.

> we consider Petri nets which describe the life-cycle of a single case in isolation.

<a id="evd-0117"></a>
### EVD-0117 — Mieke Jans and Manal Laghmouch, Process Mining for Detailed Process Analysis, in Advanced Digital Auditing: Theory and Practice of Auditing Complex Information Systems and Technologies, Springer Cham, pp. 237–256, first online 30 October 2022. Chapter DOI 10.1007/978-3-031-11089-4_9 within volume DOI 10.1007/978-3-031-11089-4.

- **Origin:** `ba694547-7d43-4d40-b52c-5fe02876fb1c/FND-0001`.
- **Source:** [inspected source](https://link.springer.com/chapter/10.1007/978-3-031-11089-4_9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Publisher HTML §4.2, Process Mining Interaction Internal and External Audit, checklist item 2 following the sentence ‘If the event log is provided, the auditor should check the underlying script and’. Section 3.1, The Event Log, describes case and source selection.
- **Attribution and limits:** Codex /root/code_payments. Section 3.1 explains how the question under audit determines the choice of case and event-log joins across tables or systems. Section 4.2 tells an external auditor considering an existing process-mining analysis to check how the log was built, including extraction assumptions and filters, and to assess the originating systems and the subsequent algorithm, parameters and normative rules.

> check and take into account the underlying assumptions and filters used

<a id="evd-0118"></a>
### EVD-0118 — The Effects of Information Systems and the Utilization of Information Technology on the Quality of Financial Reports with Internal Control as Moderation

- **Origin:** `37369337-aada-4ad2-ba4c-cedb41c3130a/FND-0001`.
- **Source:** [inspected source](https://ijefm.co.in/v7i1/Doc/50.pdf#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §III pp. 478–479, §IV A–B Tables 1–3 pp. 479–480, and §IV C.6–7 p. 481. Exact quote from §III p. 479/PDF p. 4.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Model I predicts internal control from accounting information systems and IT utilization. Model II predicts reported financial report quality from those two variables and internal control. The indirect-effect subsection multiplies the standardized coefficients of each pair of paths, reporting 0.052 and 0.100. Neither reported regression includes an interaction term.

> Data analysis used in this research is path analysis.

<a id="evd-0119"></a>
### EVD-0119 — Novitasari Novitasari, Hafiduddin, Annisa Alifa Ramadhani, Selvia Hermonia Pardosi, Birrul Walidain and Mia Andika Sari, The Role of Internal Control System and Audit Opinion in Financial Reporting Accountability of Indonesian Local Governments, International Journal of Contemporary Accounting 8(1), pp. 41–62 (27 July 2026). DOI 10.25105/ijca.v8i1.26565.

- **Origin:** `37369337-aada-4ad2-ba4c-cedb41c3130a/FND-0002`.
- **Source:** [inspected source](https://e-journal.trisakti.ac.id/index.php/ijca/article/download/26565/14692#page=12). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** First alternative hypothesis, printed p. 45 (physical PDF page 5). Methodology and Equation 1, printed pp. 47–51 (physical pages 7–11). Table 6 and the paragraph immediately after it, printed p. 52 (physical page 12), contain the reported statistics and quotation. Table 7 is on printed p. 53 (physical page 13).
- **Attribution and limits:** Codex /root/code_payments. Equation 1 specifies an intercept and two predictors in a regression on 51 respondents. The first alternative hypothesis says there is a significant effect without specifying a direction. Table 6 and the paragraph beneath it give t=1.709 and p=0.034 for internal control. With 48 residual degrees of freedom, t=1.709 gives a two-sided p of approximately 0.094 and an upper-tail p of approximately 0.047. Neither matches 0.034, and the article supplies no explanation for the discrepancy.

> a t-value of 1.709, which exceeds the t-table of 1.670, accompanied by a significance level (p value) of 0.034

<a id="evd-0121"></a>
### EVD-0121 — Validity constraints for data analysis workflows

- **Origin:** `62f0d216-d56e-48a3-9681-ce708e1323c9/FND-0001`.
- **Source:** [inspected source](https://pure-oai.bham.ac.uk/ws/portalfiles/portal/253650950/1-s2.0-S0167739X24001079-main.pdf#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §7, pp. 92–93 (version-of-record PDF pp. 12–13, with university cover); Fig. 4 and selected quote on printed p. 93.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The prototype adds preconditions before task execution and postconditions after it. Figure 4 illustrates an input-format condition and postconditions for execution errors and retaining unmodified inputs. The authors describe checking file and current-node properties and explicitly set aside workflow-wide checks and continuous monitoring for another level.

> However, they cannot check properties for all nodes.

<a id="evd-0122"></a>
### EVD-0122 — Juha Kiviluoma, Fabiano Pallonetto, Manuel Marin et al., Spine Toolbox: A flexible open-source workflow management system with scenario and data management, SoftwareX 17, article 100967 (January 2022). DOI 10.1016/j.softx.2021.100967.

- **Origin:** `62f0d216-d56e-48a3-9681-ce708e1323c9/FND-0002`.
- **Source:** [inspected source](https://mural.maynoothuniversity.ie/id/eprint/15603/1/EP_spine.pdf#page=5). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Section 3, Illustrative examples, first paragraph, printed p. 5 (physical PDF page 5). Sections 2.1.1 and 2.3–2.3.1, pp. 3–5, provide scenario, editor and execution context.
- **Attribution and limits:** Codex /root/code_payments. Section 2 describes scenario alternatives, commit messages and workflow execution. Section 3 describes 13 project workflows used for case studies and discloses that some original inputs unavailable to the public were omitted or replaced. It illustrates the pipeline from preprocessing and import through model execution and result conversion in a Stockholm district heating example.

> some of the original data was not publicly available and has been omitted or replaced with dummy data.

<a id="evd-0123"></a>
### EVD-0123 — Exploring the determinants of the user experience in P2P payment systems in Spain: a text mining approach

- **Origin:** `c1b7d1c4-97db-48c4-a5af-2f5e8f9c6cba/FND-0001`.
- **Source:** [inspected source](https://jfin-swufe.springeropen.com/counter/pdf/10.1186/s40854-023-00496-0#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methodology, Data sample and Table 2, publisher PDF pp. 10–11. Exact quotation on p. 11.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The Data sample subsection describes Table 2 as the distribution of 16,048 Google Play reviews. The table lists 2,337 for Bizum, 6,543 for Twyp and 7,046 for Verse, which total 15,926. The remaining 122 reviews are not explained in the inspected methodology or table. The bank-app reviews grouped under Bizum also use a different acquisition frame from the standalone Twyp and Verse apps.

> Table 2 presents the distribution of the sample (n = 16,048 reviews on Google Play).

<a id="evd-0124"></a>
### EVD-0124 — Ramaswamy, M., Calvasina, R., Calvasina, E., and Calvasina, G. (2011). Impact of Information Technology Innovations on Financial Transaction Processing. Issues in Information Systems, XII(1), 36–43. doi:10.48009/1_iis_2011_36-43.

- **Origin:** `c1b7d1c4-97db-48c4-a5af-2f5e8f9c6cba/FND-0002`.
- **Source:** [inspected source](https://iacis.org/iis/2011/36-43_AL2011_1571.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Introduction, printed p. 36 (PDF p. 1), paragraph on divergence between accounts payable and accounts receivable
- **Attribution and limits:** Codex /root/code_payments. The introduction compares the buyer's accounts payable and seller's accounts receivable, then illustrates a many-invoice payment whose remittance information identifies the invoices covered.

> Multiple invoices, however, are often paid by a single payment. This requires information as to which specific invoices are covered by a remittance.

<a id="evd-0125"></a>
### EVD-0125 — Intelligent Workflow Monitoring for SAP Financial Transaction Processing

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0001`.
- **Source:** [inspected source](https://fsrap.com/index.php/NJUCIE/article/download/253/246#page=3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2, Table 1 and completion probability, p. 47/PDF p. 3 (quote); §3 p. 48/PDF p. 4.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The proposed log schema labels E05 as bank gateway response, with a sample status code, and E06 as settlement confirmation, with a sample elapsed time. The §2 completion fraction counts workflow-pipeline completions over initiations. The reported results in §3 come from simulated logs and concern throughput and delays.

> which estimates the likelihood that a financial transaction successfully completes all workflow stages.

<a id="evd-0126"></a>
### EVD-0126 — Sydney, J., Ganyani, L., Masunungure, M., and Mupa, M. N. (2026). From Reference Data to Market Integrity: A Control Framework for Security Master Data, End-of-Day Pricing, and Exception Management in Financial Operations. IRE Journals, 10(1), 2167–2182. doi:10.64388/IREV10I1-1719876.

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0002`.
- **Source:** [inspected source](https://www.irejournals.com/formatedpaper/1719876.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Sections V and VI, Tables 3 and 4, printed p. 2173 (PDF p. 7)
- **Attribution and limits:** Codex /root/code_payments. Tables 3–4 define a synthetic monthly review design and report 5,493 exceptions among 229,354 reviewed records in the baseline and 2,517 among 228,136 in the modeled post-framework period. Recalculation gives 23.95 and 11.03 exceptions per 1,000 reviewed records after rounding.

> The controlled demonstration dataset contains 8,010 exception records generated from 288 monthly asset-class and exception-type review cells.

<a id="evd-0127"></a>
### EVD-0127 — Manish Tomar and Jawaharbabu Jeyaraman, Reference Data Management: A Cornerstone of Financial Data Integrity, JKLST 2(1), 137–144 (2023), DOI 10.60087/jklst.vol2.n1.p144.

- **Origin:** `b8e4a45d-ec17-447f-9679-0d10db9f778b/FND-0003`.
- **Source:** [inspected source](https://jklst.org/index.php/home/article/download/127/102#page=7). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Research Approach and Process, printed pp. 138–139. Model Overview and group descriptions, pp. 141–143. Quoted scope limit in Conclusion, printed p. 143 (physical PDF p. 7). Comparative source is Otto et al., §4.2, Model overview, printed p. 404 (physical PDF p. 10). [RERO institutional repository copy](https://doc.rero.ch/record/318166/files/10257_2011_Article_178.pdf#page=10).
- **Attribution and limits:** Codex /root/code_tax. The article lists lifecycle management, metadata modeling, quality assurance, integration, supporting functions and administration. In its Administration group, change tracking is a named capability. The conclusion excludes control and organizational views. The earlier Springer article's model overview has the same six groups, 19 functions and 72 sub-functions, so the 2023 publication does not establish independent corroboration of that structure.

> primarily focusing on the business layer of MDQM and excluding other aspects such as control and organizational views.

<a id="evd-0128"></a>
### EVD-0128 — The Study and Application of Workflow Management System Based on Multi-Role Playing

- **Origin:** `60acb552-f281-4357-a283-80f2ab37f634/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/272633603_The_Study_and_Application_of_Workflow_Management_System_Based_on_Multi-Role_Playing). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Version-of-record p. 1217, Problem, last paragraph. Publisher preview on ResearchGate.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The exact publisher preview describes one enterprise where workflows vary by expense category and by department, including within the same expense type. It reports 117 reimbursement processes and says the conventional role-based approach can express those processes using 17 models.

> According to general workflow modeling method based on role, we can express the 117 reimbursement processes with 17 workflow models.

<a id="evd-0130"></a>
### EVD-0130 — Mensah, J. T., and Adukpo, T. K. (2026). Optimizing internal controls for U.S. public sector payroll and financial reporting. Finance & Accounting Research Journal, 8(5), 210–220. doi:10.51594/farj.v8i5.2267.

- **Origin:** `41377f0a-a6d1-48ae-be91-ca91b338e583/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/404595099_Optimizing_internal_controls_for_US_public_sector_payroll_and_financial_reporting). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Figure 3 discussion, printed p. 215, and Methodology and Results, printed p. 216
- **Attribution and limits:** Codex /root/code_payments. Figure 3's discussion describes CFO Act agency audit opinions improving as reported material weaknesses fall over FY2018–FY2023. The review describes no matched agency exposure groups or controls for underlying differences, and its Results present claims without effect estimates.

> This inverse relationship suggests that improvements in internal controls directly contribute to better audit outcomes.

<a id="evd-0131"></a>
### EVD-0131 — Pradhana and Kotama, Accrual-Based Accounting Information System Using the Audit Trail Method, ACSIE 5(1)

- **Origin:** `41377f0a-a6d1-48ae-be91-ca91b338e583/FND-0002`.
- **Source:** [inspected source](https://infoteks.org/journals/index.php/acsie/article/download/307/335#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2.1 printed p. 15, §2.5 printed p. 17 (quote), §3.2 printed p. 22
- **Attribution and limits:** Codex /root/code_tax. The authors specify a 500-record synthetic population containing five account categories. Their evaluation pairs manual benchmark agreement for recalculated balances with a separate check for the existence of logs. They report balanced debits and credits in the exercised scenarios, tested depreciation entries and recorded simulated interactions.

> a 100 percent match between the recalculated ledger balances and the manual accounting benchmarks

<a id="evd-0133"></a>
### EVD-0133 — Brosch, F., Gitzel, R., Koziolek, H., and Krug, S. (2010). Combining Architecture-based Software Reliability Predictions with Financial Impact Calculations. Electronic Notes in Theoretical Computer Science, 264(1), 3–17. doi:10.1016/j.entcs.2010.07.002.

- **Origin:** `96a65d07-c6a5-40f6-9604-a94416159691/FND-0002`.
- **Source:** [inspected source](https://www.academia.edu/3150154/Combining_Architecture_based_Software_Reliability_Predictions_with_Financial_Impact_Calculations). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 3.6 Results, printed pp. 13–14, with input estimation in §3.4, printed p. 12
- **Attribution and limits:** Codex /root/code_payments. Sections 2.5 and 3.4–3.6 multiply two scenario cost increments by their estimated probabilities. The paper's example uses 0.00011 times €35 and 0.0002 times €30,010, for approximately €6 per execution. Almost the entire estimate arises from the assumed lost-message downtime scenario.

> Given a single installation and a short time span, the actual average cost per call can differ vastly.

<a id="evd-0135"></a>
### EVD-0135 — Designing confidentiality-preserving Blockchain-based transaction processing systems

- **Origin:** `11fb56c9-958e-44c9-a776-9b0ed3b5b0ef/FND-0001`.
- **Source:** [inspected source](https://www.sciencedirect.com/science/article/abs/pii/S1467089518300794). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Publisher HTML Introduction, paragraph beginning 'To apply blockchain for accounting and auditing'. Section snippet 'Basic infrastructure' identifies the prototype.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. The introduction illustrates a verifier receiving proof of a transaction-validity statement while the initiator withholds both trading partner identities and transaction amounts. The opening of the implementation section says the authors built a prototype using MultiChain.

> without releasing the identity of the trading partners and transaction amounts.

<a id="evd-0139"></a>
### EVD-0139 — A Hybrid Formal Verification System in Coq for Ensuring the Reliability and Security of Ethereum-Based Service Smart Contracts

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/338985244_A_Hybrid_Formal_Verification_System_in_Coq_for_Ensuring_the_Reliability_and_Security_of_Ethereum-Based_Service_Smart_Contracts). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §III.B, 'Lolisa', printed p. 21417 (quote) and Eq. 8 in the same subsection; §§IV.B–V.A for formal verification scope.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section III.B describes Lolisa as formalizing much of Solidity 0.4. The authors explicitly omit inline assembly and explicit ether units and state that affected code requires manual rebuilding. The consistency relation in the same section has the precondition that translation produces a term within the modeled language.

> Currently, if a code segment includes inline assembly and explicit ether unit, the code needs to be rebuilt manually.

<a id="evd-0140"></a>
### EVD-0140 — Rashid, M., Qazi, A., Khan, L., Khan, M. Z., and Aljubayri, I. (2026). Formal modeling and verification of parachain candidate validation and inclusion in relay chain polkadot. Scientific Reports, Article in Press, posted 14 November 2026. doi:10.1038/s41598-026-78310-x.

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0002`.
- **Source:** [inspected source](https://www.nature.com/articles/s41598-026-78310-x_reference.pdf#page=36). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Scope and discussion and Limitations, accepted-manuscript PDF pp. 35–36
- **Attribution and limits:** Codex /root/code_payments. Scope and discussion ties the formal results to the bounded Polkadot v1 candidate workflow. The Limitations section states that concurrent relay-chain branches and GRANDPA fork resolution are outside this model and that candidate processing is modeled under a consistent relay-chain state.

> the persistence results do not establish fork-resilient finality

<a id="evd-0141"></a>
### EVD-0141 — Tolmach et al., A Survey of Smart Contract Formal Specification and Verification, DOI 10.1145/3464421; passage reviewed in the DOI-marked author copy and arXiv:2008.02712v3

- **Origin:** `6bdd2323-38f9-4edb-af26-3d841107e47a/FND-0003`.
- **Source:** [inspected source](https://personal.ntu.edu.sg/yi_li/files/Tolmach2021SSC.pdf#page=12). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.1.1, Temporal Logics, arXiv v3 p. 12 and DOI-marked author copy p. 1:12
- **Attribution and limits:** Codex /root/code_tax. The survey distinguishes invariant-style safety from liveness, such as a future permitted transfer, and reports that some authors use fixed-length traces to check approximations of liveness properties.

> under-approximations of liveness properties that are checked on traces of a fixed length.

<a id="evd-0143"></a>
### EVD-0143 — ALSaqa, Hussein and Mahmood, The Impact of Blockchain on Accounting Information Systems, JITM 11(3), 62–80 (2019)

- **Origin:** `39fbeaa7-221f-4ba1-9539-e5671ebe3b5b/FND-0002`.
- **Source:** [inspected source](https://jitm.ut.ac.ir/article_74301_7882312850822195e1223de5f5fee5fa.pdf#page=16). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.5(c)–(d), printed p. 77, PDF p. 16 (quote); §4, printed p. 78
- **Attribution and limits:** Codex /root/code_tax. The descriptive paper discusses a shared transaction entry that accompanies trading partners’ accounting. Its obstacles section attributes to Coyne and McMickle the need for additional checks, expressly including the possibility of inaccurate estimates or calculations for otherwise legitimate transactions.

> Blockchain authentication techniques are not adequate to verify the payment from an accounting point of view.

<a id="evd-0144"></a>
### EVD-0144 — Research on Internal Control of Financial Accounting Information System Under ERP Environment

- **Origin:** `f0876be1-bcb2-4387-becd-edbef4389d35/FND-0001`.
- **Source:** [inspected source](https://www.atlantis-press.com/article/125977081.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §§6.1–6.3, printed pp. 1048–1051. Quote in §6.3 p. 1050/PDF p. 7.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 6 separates SAP adoption and recommendations on authorization from the reported application effects. The effects reported include lower inventory cost and higher production efficiency, along with shorter checkout and summary reporting. The case does not give direct observations of the approval recommendations being exercised on transactions.

> Compared with before the ERP system was applied, the company after the application has reduced inventory costs by 28%.

<a id="evd-0145"></a>
### EVD-0145 — Daoud, H., and Triki, M. (2013). Accounting Information Systems in an ERP Environment and Tunisian Firm Performance. The International Journal of Digital Accounting Research, 13, 1–35. doi:10.4192/1577-8517-v13_1.

- **Origin:** `f0876be1-bcb2-4387-becd-edbef4389d35/FND-0002`.
- **Source:** [inspected source](https://www.uhu.es/ijdar/10.4192/1577-8517-v13_1.pdf#page=19). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Section 4.2.2, Table 4 and immediately following paragraph, printed p. 19 (PDF p. 19)
- **Attribution and limits:** Codex /root/code_payments. Exploratory analysis described a two-factor information-quality construct. Table 4 reports second-order loadings of 0.981 for Q1 and 0.285 for Q2, and the authors drop Q2 before testing structural relationships.

> The factor Q2 will, therefore, be eliminated from the analysis.

<a id="evd-0146"></a>
### EVD-0146 — Analysis of The Influence of Financial Information Systems, Internal Control Systems, and Information Technology on Quality of Financial Reports

- **Origin:** `e1000843-860b-4add-9edd-8342fee1b15d/FND-0001`.
- **Source:** [inspected source](https://pdfs.semanticscholar.org/cf65/73891e57c420e4d6745a33932c27c36b7f94.pdf#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3, p. 269/PDF p. 4, regression coefficients and quote; §4, p. 269, Conclusion.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 3 prints a regression coefficient of 0.5 for implementation of the regional financial management information system and then says quality will decline if implementation increases. Section 4 describes the relationship as beneficial. The reviewed account supplies no coefficient table or scale coding that would reconcile these passages.

> The regional financial management information system's implementation variable has a regression coefficient of 0.5.

<a id="evd-0149"></a>
### EVD-0149 — Koohi-Var, T., and Zahedi, M. (2018). Cross-domain similarity assessment for workflow improvement to handle Big Data challenge in workflow management. Journal of Big Data, 5, article 26. doi:10.1186/s40537-018-0135-6.

- **Origin:** `99a9d7ae-a362-4edf-a2c0-0681a7c3ed15/FND-0001`.
- **Source:** [inspected source](https://link.springer.com/article/10.1186/s40537-018-0135-6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Results and discussion, Workflow improvement, equation 4 and paragraph following Table 4, and Discussion
- **Attribution and limits:** Codex /root/code_payments. The paper picks a nearby workflow representation to help determine the revised activity order, then evaluates the change using its process-coupling statistic under the stated resource assumptions. The result is a structural measure on a model derived from event logs.

> The quality of the improved workflow is desirable in the sense that the cp value is lower after improvement.

<a id="evd-0150"></a>
### EVD-0150 — Agarwal et al., Nalar: Workflow-Aware Management of Agentic Applications, arXiv:2601.05109v2 (2026)

- **Origin:** `99a9d7ae-a362-4edf-a2c0-0681a7c3ed15/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/html/2601.05109v2#S5.SS3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.3 Component-Level Controller Failure (quote), §6.2.4 and Figure 12; compare §6.1 Figure 9(a)
- **Attribution and limits:** Codex /root/code_tax. At global-controller failure the authors report that component controllers continue with the last installed policies while the replacement rebuilds metadata. At component-level failure, the design propagates pending invocation failure and says active stateful sessions remain assigned and await recovery or fail.

> Pending invocations are marked as failed and the failure is propagated to the workflow

<a id="evd-0154"></a>
### EVD-0154 — Case-study data and a reported controlled comparative test using predefined financial scenarios. Sections 2.5 and 3.3 provide the characterization and headline rates.

- **Origin:** `8cc5b338-6124-4d01-852b-e721ffba0d1d/FND-0001`.
- **Source:** [inspected source](https://infoteks.org/journals/index.php/jsikti/article/download/311/340#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** JSIKTI 8(4), p. 62, §3.3 Impact on Financial Compliance; p. 59, §2.5 Stage Review
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Section 3.3 reports a controlled test with 100 SMEs and identification rates of 95% for the automated system and 70% for manual methods. The percentages describe identified violations. Section 2.5 describes predefined scenarios including revenue-recognition discrepancies and incorrect expense matching.

> In a controlled test with 100 SMEs, the system correctly identified 95% of compliance violations

<a id="evd-0156"></a>
### EVD-0156 — Khan and Tareq, Impact of Data Verification System on Financial Statements Readability, JIBM 15(02), 198–222

- **Origin:** `8cc5b338-6124-4d01-852b-e721ffba0d1d/FND-0003`.
- **Source:** [inspected source](https://journals.riphah.edu.pk/index.php/jibm/article/download/2538/1457/17802#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Research Method, pp. 207–208 (quote p. 208, PDF p. 11); Discussion and Table 6, pp. 212–213; limitations p. 218
- **Attribution and limits:** Codex /root/code_tax. The study assigns the pre-introduction years 2018–2019 the value 0 and the post-introduction years 2021–2022 the value 1 for every observed company-year. Its outcome is the StyleWriter Bog Index for 500-word English excerpts of selected statements’ notes. The reported preferred random-effects model estimates a reduction of 3.537 index points on the post-period indicator.

> Readability score of financial statements, as measured by Bog Index, is the dependent variable in this study.

<a id="evd-0157"></a>
### EVD-0157 — Idempotent Command Processing Patterns for High-Risk Financial Backend Operations

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0001`.
- **Source:** [inspected source](https://www.irejournals.com/formatedpaper/1714977.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção VII, Atomic Persistence and the Outbox Pattern, páginas impressas 715–716, físicas 6–7; trecho citado na página 716.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Análise conceitual de cenários de falha com padrão arquitetural proposto. A seção VII reúne a chave do comando, as entradas de ledger e o registro de saída em uma transação. Um relay publica depois e pode repetir a entrega; o autor recomenda que os consumidores suprimam efeitos duplicados pelo identificador.

> The relay mechanism responsible for publishing outbound events may retry delivery in case of transient failures.

<a id="evd-0158"></a>
### EVD-0158 — Programming with transactional coherence and consistency (TCC)

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0002`.
- **Source:** [inspected source](https://www.mavam.com/lance/publications/tcc_ASPLOS04.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.4 Performance Tuning, parágrafo final, PDF p. 7; mecanismo em §3.3, PDF p. 6
- **Attribution and limits:** Codex /root/code_payments. Hammond, L., Carlstrom, B. D., Wong, V., Hertzberg, B., Chen, M., Kozyrakis, C., and Olukotun, K. (2004). Programming with Transactional Coherence and Consistency (TCC). ASPLOS XI, 1–13. doi:10.1145/1024393.1024395. As §§3.3–3.4 descrevem um commit explícito que publica as escritas em memória compartilhada, cria um checkpoint e inicia a transação seguinte no mesmo processador.

> a t_commit can flush out new changes to the globally visible state at any point within a transactional group

<a id="evd-0159"></a>
### EVD-0159 — Optimistic Synchronization and Transactional Consistency

- **Origin:** `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d/FND-0003`.
- **Source:** [inspected source](https://coconucos.cs.uni-duesseldorf.de/forschung/plurix/publications/2002/sdsm2002.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.1, PDF p. 3; §4.2, PDF p. 5 (citação); conclusão, pp. 5–6
- **Attribution and limits:** Codex /root/code_tax. Wende et al., Optimistic Synchronization and Transactional Consistency, CCGrid/Software DSM, Berlim, 2002 As §§3.1 e 4.2 descrevem restauração por cópias e repetição posterior da transação abortada com sua entrada. A definição admite commit apenas quando as operações contribuem para um histórico sequencializável.

> allows only those transactions to commit which contribute to a sequentializable history.

<a id="evd-0160"></a>
### EVD-0160 — Workflow Orchestration Across Financial Operations

- **Origin:** `0ae2c6db-9aa4-4e6e-babc-21180ba24161/FND-0001`.
- **Source:** [inspected source](https://deepscienceresearch.com/dsr/catalog/download/499/2227/4202?inline=1#page=10). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Capítulo 6, §6.5.2 Data Transformation and Normalization, p. impressa 90 (PDF p. 10), parágrafo sobre entidades legais. A conferência da página corrigiu o localizador inicial.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Capítulo aplicado com exemplo conceitual de normalização e consolidação. A seção de normalização atribui a cada entidade um identificador proveniente de sistema externo. A relação com a controladora imediata é mantida em uma árvore, e o texto admite que o identificador pode mudar após mudanças de propriedade.

> As companies change ownership, the corresponding identifier may also change.

<a id="evd-0163"></a>
### EVD-0163 — Blockchain-Enabled Compliance and Audit Trail Model for Cloud Configuration Management

- **Origin:** `43333beb-0d0a-47ed-8c59-6b687d1f1854/FND-0002`.
- **Source:** [inspected source](https://www.multidisciplinaryfrontiers.com/uploads/archives/20251115121919_FMR-2025-2-143.1.pdf#page=3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2.1, p. 195, PDF p. 3 (citação); §2.2, p. 196
- **Attribution and limits:** Codex /root/code_tax. Oshoba, Hammed e Odejobi, Blockchain-Enabled Compliance and Audit Trail Model for Cloud Configuration Management, JFMR 1(1), 193–201 As etapas de validação e registro da §2.1 dizem que mudanças fora da política são sinalizadas, rejeitadas ou aguardam correção. A etapa seguinte grava mudanças verificadas com identidade do administrador, horário, configuração e resultado da validação. A descrição também afirma que uma mudança sinalizada fica fora desse registro até a correção.

> Verified changes are recorded on the blockchain, where a permanent, immutable record is created.

<a id="evd-0164"></a>
### EVD-0164 — Investigating the application of AOP methodology in development of Financial Accounting Software using Eclipse-AJDT Environment

- **Origin:** `ee44d5d3-749c-4a17-b846-6e1824dd4952/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/234900785_Investigating_the_application_of_AOP_methodology_in_development_of_Financial_Accounting_Software_using_Eclipse-AJDT_Environment). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** § IV, Identification of Aspects, F. Ledgerposting_before_trialbalance Aspect, p. impressa 225. G é contexto de apoio na mesma página.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo de projeto e implementação de uma aplicação contábil com aspectos transversais. A seção IV.F descreve um aspecto invocado antes de gerar o balancete, que completa lançamentos pendentes em ledger. A seção IV.G descreve separadamente a substituição dos registros anteriores da tabela de balancete.

> This aspect is invoked before trial balance generation.

<a id="evd-0166"></a>
### EVD-0166 — Concurrency control in advanced database applications

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0001`.
- **Source:** [inspected source](https://sites.cc.gatech.edu/computing/Database/readinggroup/articles/p269-barghouti.pdf#page=42). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §8.2.3 Transaction Groups, parágrafo do exemplo de TG1/TG2, p. impressa 310, figura 18 na p. 311.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão técnica de modelos de concorrência em aplicações de projeto e desenvolvimento colaborativo. No exemplo de ObServer, John e Mary compartilham alterações parciais a dois módulos relacionados. Bob, responsável pela documentação, está no grupo pai. O protocolo de saída só publica mudanças do subgrupo ao pai depois que cada transação do subgrupo tem commit ou aborto.

> only when all the transactions of TG2 have either committed or aborted.

<a id="evd-0167"></a>
### EVD-0167 — Non-monotonic Snapshot Isolation: Scalable and Strong Consistency for Geo-replicated Transactional Systems

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0002`.
- **Source:** [inspected source](https://www.lip6.fr/Marc.Shapiro/papers/2013/NMSI-SRDS-2013.pdf#page=3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** § III.A, Defs. 4–5, e § III.B(a), p. 165; Tabela II(a), p. 166; § V.A–B, p. 169.
- **Attribution and limits:** Codex /root/code_payments. Definição formal de critério de isolamento, tabela de anomalias e implementação comparada em benchmark distribuído. As Definições 4–5 excluem duas transações confirmadas e independentes que escrevam o mesmo objeto. A seção III.B(a) e a Tabela II(a) registram que write skew continua observável em NMSI.

> Write skew, the classical anomaly of SI, is observable under NMSI.

<a id="evd-0168"></a>
### EVD-0168 — Towards Adaptive Transactional Consistency for Georeplicated Datastores

- **Origin:** `feaf2cc0-8737-4ad2-8088-db5f620cea00/FND-0003`.
- **Source:** [inspected source](https://repositorio.inesctec.pt/bitstreams/9c4813e1-8425-444f-9422-258e07ff5048/download#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §§5.2–5.3, PDF pp. 10–11; Figura 3 e §7, PDF p. 13 (citação)
- **Attribution and limits:** Codex /root/code_tax. Braga, Pereira e Coelho, Towards Adaptive Transactional Consistency for Georeplicated Datastores, ACM SAC 2025, manuscrito depositado no INESC TEC A carga mista contém 95% de incrementos de contadores e 5% de test-and-set em registradores. A configuração adaptativa usa consistência causal nos contadores e uma camada de isolamento de snapshot nos registradores. A Figura 3 compara taxas de aborto nesse conjunto de operações.

> the next step would be to enable TCC and SI transactions to modify the same items

<a id="evd-0169"></a>
### EVD-0169 — The Role of Internal Control Systems in Ensuring Financial Performance Sustainability

- **Origin:** `928b7cca-a8a2-47f2-9174-dfd69799e287/FND-0001`.
- **Source:** [inspected source](https://www.mdpi.com/2071-1050/15/13/10206). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.1 Sample Selection, primeiro parágrafo e Table 1, Sample construction.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo observacional que combina questionário e dados financeiros publicados, com comparações e regressões. Em §3.1 o texto relata que quatro dos 16 bancos não participaram e que dois questionários foram eliminados, com 118 respondentes em 12 bancos. A tabela 1 exibe 120 observações iniciais, 42 sob Less e 118 na amostra final.

> the final sample included 12 commercial banks and 118 respondents received after eliminating two due to missing data.

<a id="evd-0170"></a>
### EVD-0170 — Polynomial Methods for Ensuring Data Integrity in Financial Systems

- **Origin:** `928b7cca-a8a2-47f2-9174-dfd69799e287/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/pdf/2409.07490v1#page=3). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** §3, exemplo de pegada de carbono, Eq. (13)–(17), p. 3 (citação); §4.2, p. 3; §9, p. 5
- **Attribution and limits:** Codex /root/code_tax. Brasca, Polynomial Methods for Ensuring Data Integrity in Financial Systems, arXiv:2409.07490v1 (2024) A §3 inclui o ponto (1, 300) para as emissões da primeira empresa. Substituir x = 1 na Eq. (17) resulta em 1/6 − 3/2 + 11/6 − 100 = −99,5. A §4.2 invoca o mesmo exemplo de carteira para descrever a recuperação.

> By interpolating these values, we can recover the original carbon footprint even if some data points are lost.

<a id="evd-0171"></a>
### EVD-0171 — SEC amends rules on financial reporting of business acquisitions and dispositions

- **Origin:** `d8c52f7e-97d8-4466-9923-881f1be2a7dc/FND-0001`.
- **Source:** [inspected source](https://www.hlc.com/-/media/hogan-lovells/global/knowledge/publications/files/2021/sec-amends-rules-on-financial-reporting-of-business-acquisitions-and-dispositions#page=10). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Parrino, seção Management Adjustments, p. impressa 118, parágrafo que começa Among the conditions; corroboração SEC Release 33-10786, §11-02(a)(7)(i)(C).
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Análise jurídica histórica corroborada pelo ato regulatório de adoção. Parrino descreve Management Adjustments como categoria discricionária sob a emenda. Ao incluí-los, a análise explica a necessidade de base razoável e de apresentar dis-synergies relacionadas. O texto de adoção da SEC de 2020 corrobora essa condição.

> Further, when synergies are presented, any related dis-synergies also must be presented.

<a id="evd-0172"></a>
### EVD-0172 — ESBMC: A Survey of Its Evolution, Integration, and Future Directions in Formal Software Verification

- **Origin:** `bc90343d-635c-4ac8-b060-f3853b3dd293/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/html/2605.26169v2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** arXiv v2, §11.2 Neurosymbolic Verification, parágrafo sobre completude.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão narrativa de verificação de software e agenda de pesquisa. Em §11.2 os autores descrevem como a tradução de requisitos informais em asserções pode omitir violações pretendidas. A seção explica que uma verificação pode ser válida para as asserções presentes mesmo com especificação incompleta.

> The second open problem is completeness in LLM-generated specifications.

<a id="evd-0173"></a>
### EVD-0173 — PatchPilot: A Cost-Efficient Software Engineering Agent with Early Attempts on Formal Verification

- **Origin:** `bc90343d-635c-4ac8-b060-f3853b3dd293/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/html/2502.02747v2#S1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Introdução, parágrafo Early attempts on verifiable patching (citação); §4.1, Tabela 1 e nota 1; §5
- **Attribution and limits:** Codex /root/code_tax. Li et al., PatchPilot, arXiv:2502.02747v2 (2025) A Tabela 1 informa 136 de 300 casos resolvidos no Lite e 268 de 500 no Verified na comparação principal com Claude. A §5 relata 11 patches classificados como verificados no Lite em ensaio com o3. A classificação considera os contratos gerados para funções modificadas e a busca por violações dessas pós-condições.

> Although we only verify eleven patches in SWE-bench Lite, this marks an early exploration of verifiable patching agents.

<a id="evd-0174"></a>
### EVD-0174 — Transactional memory coherence and consistency

- **Origin:** `5d00aef0-2275-4510-a216-28bf429aefcc/FND-0001`.
- **Source:** [inspected source](https://ppl.stanford.edu/papers/tcc_isca2004.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.4 I/O Handling, PDF p. 7 (citação); §5, pp. 7–8
- **Attribution and limits:** Codex /root/code_tax. Hammond et al., Transactional Memory Coherence and Consistency, ISCA 2004, manuscrito Stanford A §4.4 exige permissão de commit antes de ler entrada externa para impedir o rollback especulativo depois da leitura. Saídas que exigem ordenação podem propagar-se conforme escritas, enquanto outras podem ser aplicadas no commit com as escritas de memória.

> The input is only read after commit permission is obtained, when the transaction is guaranteed to never roll back.

<a id="evd-0175"></a>
### EVD-0175 — Navigating the Future: Blockchain’s Impact on Accounting and Auditing Practices

- **Origin:** `b896a4cb-6e73-41e7-8a2d-353f8659d258/FND-0001`.
- **Source:** [inspected source](https://www.mdpi.com/2071-1050/15/24/16887). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.8.1, parágrafo 1, e §4.3, Tabela 2 e referência 34; no DOI 10.1016/j.accinf.2017.12.002, resumo e trechos Research design e Regression models.
- **Attribution and limits:** Codex /root/code_payments. Revisão bibliométrica e de conteúdo, com confronto do DOI exato referenciado. A seção 4.8.1 atribui à referência 34 uma replicação via protótipo blockchain. A Tabela 2 e a bibliografia identificam a referência 34 como Wang, Wang e McLeod, DOI 10.1016/j.accinf.2017.12.002. O resumo e o trecho de método dessa edição descrevem regressões sobre despesas de TI, desempenho e produtividade em hospitais.

> The authors of [34] replicated the findings through the development of a blockchain-based transaction processing system (BpTPS).

<a id="evd-0176"></a>
### EVD-0176 — Robo-Advisory and Auditing: Internal and External Controls

- **Origin:** `b896a4cb-6e73-41e7-8a2d-353f8659d258/FND-0002`.
- **Source:** [inspected source](https://link.springer.com/chapter/10.1007/978-3-032-18109-1_9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5, AI’s Role in Automating Audit Processes and Detecting Anomalies, parágrafo sobre KPMG Clara (citação), e referências KPMG 2024 e 2025
- **Attribution and limits:** Codex /root/code_tax. Farahani e Nahidi, Robo-Advisory and Auditing: Internal and External Controls, Springer, pp. 197–220 (2026) A §5 atribui à plataforma Clara aplicações bem-sucedidas em fintech e robo-advisory e ganhos de qualidade. As duas páginas KPMG citadas descrevem funcionalidades, implantação e benefícios gerais. Elas não identificam auditorias de robo-advisory, quantidade de casos avaliados ou resultado verificado contra uma referência.

> This advanced auditing approach has been successfully applied to several fintech and robo-advisory clients

<a id="evd-0177"></a>
### EVD-0177 — Evaluating Retrieval-Augmented Generation Models for Financial Report Question and Answering

- **Origin:** `96f21dd1-e01b-45b4-b49c-d44b3e17f868/FND-0001`.
- **Source:** [inspected source](https://www.mdpi.com/2076-3417/14/20/9318). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.2.2–4.2.4; §5.1, Tabela 5; §5.3, Tabela 8 e parágrafo após a tabela; Apêndice A, Tabela A1, pergunta 4.
- **Attribution and limits:** Codex /root/code_payments. Experimento de design de três configurações RAG com avaliação manual em relatórios bancários. Na pergunta 4 do Apêndice A, a rubrica era o total de ativos no fim do primeiro semestre de 2023. A seção 5.3 relata notas baixas quando o sistema escolhia outro número presente no relatório, que pode listar também ativos ponderados por risco, de clientes ou líquidos de alta qualidade.

> the primary issue was selecting an incorrect but actually appearing number.

<a id="evd-0178"></a>
### EVD-0178 — TEACHING TRANSACTION PROCESSING USING TRIAL-VERSION SOFTWARE IN ACCOUNTING INFORMATION SYSTEMS COURSES

- **Origin:** `96f21dd1-e01b-45b4-b49c-d44b3e17f868/FND-0002`.
- **Source:** [inspected source](https://ndl.ethernet.edu.et/bitstream/123456789/18439/2/191.pdf.pdf#page=32). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Tabela 2, p. 7, linha Compare two or more transaction-processing packages; p. 8, expansão do projeto de processamento de uma empresa.
- **Attribution and limits:** Codex /root/code_tax. Descrição pedagógica com matriz de projetos e objetivos; considerações de uso relatadas pela autora. A Tabela 2 distingue a comparação sem entrada de transações do exercício de implantação e processamento. Na p. 8, a autora também propõe processar o mesmo caso em dois pacotes com arquivos de empresa separados.

> Students can only observe differences in reports and variety of treatments since projects do not require transaction input

<a id="evd-0179"></a>
### EVD-0179 — Towards a formal verification of secure vehicle software updates

- **Origin:** `c917f500-b70f-4f21-9036-5e64c925c436/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/html/2511.15479v1#S6.SS6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** arXiv:2511.15479v1, §§4.3.2 e 6.2.5, Tabela 15, §6.6, Lemma 6.2 e Corollary 6.2.1.
- **Attribution and limits:** Codex /root/code_payments. Modelo formal automotivo, sumário de verificação simbólica e prova textual de término. A seção 6.6 deriva término eventual da tarefa de encerramento antes do prazo ou da hipótese de que toda entidade para ao expirar a rodada (§4.3.2). A Tabela 15 do manuscrito diferencia essa prova textual das consultas verificadas em ProVerif.

> All entity executions terminate eventually. Each termination is either timely or late.

<a id="evd-0180"></a>
### EVD-0180 — Financial Application as a Software Service on Cloud

- **Origin:** `a19bc055-5012-457a-999b-c844922cb602/FND-0001`.
- **Source:** [inspected source](https://clouds.cis.unimelb.edu.au/papers/FinanceCloud2012.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Cópia University of Melbourne, §4.1 Phase 1 Algorithm Decision, página numerada 5, último parágrafo; §§5.1–5.3 em apoio.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Proposta de escalonamento com avaliação simulada e estimativas de execução em equipamento descrito pelos autores. As requisições incluem variáveis do instrumento, precisão demandada e prazo. A seção 4.1 usa duas tabelas de ordenação dos algoritmos, por precisão e tempo. O exemplo de alta precisão com prazo apertado é recusado.

> However, if a user needs high accuracy and has a tight deadline, the request is rejected.

<a id="evd-0181"></a>
### EVD-0181 — Financial risk monitoring and transaction costs in coffee & soybean trading companies and processors

- **Origin:** `a19bc055-5012-457a-999b-c844922cb602/FND-0002`.
- **Source:** [inspected source](https://www.scielo.br/scielo.php?lang=en&pid=S0103-20032003000100002&script=sci_arttext). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3 Methodology e §4 Results and Discussion, parágrafo sobre back office e a relação entre a direção e a mesa, antes da Figura 1.
- **Attribution and limits:** Codex /root/code_payments. Entrevistas abertas com agentes de comercialização e processamento de café e soja no Brasil. As entrevistas descritas em §4 atribuem a agentes distintos a execução e o monitoramento no grupo de gestão profissional contratada. Seu back office formalizava em relatórios a necessidade de hedge, limites de exposição e riscos dos contratos, com reporte periódico também à mesa de operações.

> These reports are periodically presented to the board of directors and the operations desk by the back office staff.

<a id="evd-0182"></a>
### EVD-0182 — Ensuring atomicity and concurrency in distributed database systems for high-performance applications

- **Origin:** `b83265c1-9608-4fe2-84ac-521fe6e4a386/FND-0001`.
- **Source:** [inspected source](https://frontiersrj.com/journals/ijfetr/sites/default/files/IJFETR-2024-0054.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5–5.5, pp. 88–89; §6, p. 89, parágrafo sobre o 2PC aprimorado.
- **Attribution and limits:** Codex /root/code_payments. Proposta arquitetural com relatos narrativos de cinco cenários simulados. As subseções 5.1–5.5 descrevem cinco cenários e reportam percentuais sem mostrar a população de ensaios, sua distribuição de falhas ou o método para detectar estados parciais. Em §6 os autores interpretam a redução relatada de latência como acompanhada de 100% de atomicidade.

> ensuring 100% atomicity even under high transaction loads.

<a id="evd-0184"></a>
### EVD-0184 — The Role of Internal Audit to Reduce the Effects of Creative Accounting on the Reliability of Financial Statements in the Jordanian Islamic Banks

- **Origin:** `e5594162-a405-439e-b095-4ab11a95e8db/FND-0001`.
- **Source:** [inspected source](https://www.mdpi.com/2227-7072/10/3/60). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §9, parágrafo imediatamente após a Tabela 6; Tabelas 3, 5 e 6; construtos Neutrality e Reduced Effects of Creative Accounting on the Reliability of Financial Statements.
- **Attribution and limits:** Codex /root/code_payments. Questionário Likert com análise de equações estruturais por mínimos quadrados parciais e verificação do critério a partir da tabela publicada. O texto descreve a Tabela 6 como teste de Fornell–Larcker e declara validade discriminante completa. Para o par neutralidade e redução dos efeitos da contabilidade criativa, a própria tabela mostra associação 0,772 e diagonal de 0,731 para o desfecho (a raiz de AVE=0,535 na Tabela 3). O par não satisfaz a comparação entre diagonal e correlação usual do critério de Fornell–Larcker, descrita por [Henseler et al.](https://link.springer.com/article/10.1007/s11747-014-0403-8). O parágrafo do artigo usa o corte 0,85 para correlações entre construtos exógenos. O limite 0,90 de HTMT é outra verificação.

> As a result, complete constructs’ discriminant validity is met.

<a id="evd-0187"></a>
### EVD-0187 — Evaluation of Efficiency of Accounting Information Systems: A Study on Mobile Telecommunication Companies in Bangladesh

- **Origin:** `e2241833-6892-4d18-b257-84bfe10e655e/FND-0002`.
- **Source:** [inspected source](https://i-proclaim.my/journals/index.php/gdeb/article/download/170/161#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** pp. 42, Methodology of the Study; pp. 50–51, Tabelas 6, 6.A e 7 e parágrafo após a Tabela 7.
- **Attribution and limits:** Codex /root/code_payments. Estudo comparativo de duas operadoras, pesquisa de opinião e razões extraídas de demonstrações anuais. As pp. 50–51 usam dois denominadores distintos: 100 opiniões para adequação do sistema e cinco exercícios por empresa para a razão entre custos e receitas operacionais. A Tabela 7 figura sob Cost Effectiveness e atribui os dados às demonstrações anuais auditadas de 2007–08 a 2011–12.

> the relation between total operating costs and operating revenues

<a id="evd-0190"></a>
### EVD-0190 — Understanding Distributed Databases in FinTech: Sharding, Replication, and Consistency

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0001`.
- **Source:** [inspected source](https://tijer.org/tijer/papers/TIJER2506031.pdf#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.1 Replication Strategies, p. a258, física 4, parágrafo sobre replicação síncrona.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Síntese descritiva sobre distribuição de dados e disponibilidade em aplicações financeiras. Em §4.1 o texto começa por condicionar a confirmação à gravação em múltiplos nós. A sentença seguinte afirma sincronismo perfeito de todas as réplicas, com perda evitada se o primário falhar.

> This approach guarantees that all replicas remain perfectly synchronized

<a id="evd-0191"></a>
### EVD-0191 — Adaptive Microservice Architecture for Reliable Distributed Transactions.

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0002`.
- **Source:** [inspected source](https://www.isteams.net/_files/ugd/185b0a_803424346ffc490c8d180ff1cc45d6cc.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Resumo, p. 61; Tabela 4, p. 71; §5, p. 76, primeiro parágrafo; para compensação, Tabela 7, p. 75.
- **Attribution and limits:** Codex /root/code_payments. Protótipo de Saga adaptativa, com teste de carga e falhas simuladas, e confronto aritmético das contagens publicadas. A Tabela 4 contém 1.932 sucessos e 68 falhas. A seção 5 confirma que a população é de 2.000 transações de teste, resultando em 96,6%. O resumo informa taxa superior a 98% e não identifica ali uma população diferente que sustente o número.

> Success rates exceeded 98%

<a id="evd-0192"></a>
### EVD-0192 — Batch Oriented Transactional Consistency Models for Spring Batch Pipelines Interfacing with Relational PostgreSQL Instances at Scale

- **Origin:** `40f89533-b05f-4b49-926e-19424ae508d3/FND-0003`.
- **Source:** [inspected source](https://ijctece.com/index.php/IJCTEC/article/download/715/650#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §IV, p. 1221; Tabela 2, p. 1222; §§XI–XII, p. 1228.
- **Attribution and limits:** Codex /root/code_tax. Comparação arquitetural qualitativa de topologias de execução e persistência de metadados; ausência declarada de benchmark empírico controlado. A seção IV descreve uma configuração com o progresso e os dados confirmados na mesma transação PostgreSQL. A Tabela 2 distingue essa configuração, o armazenamento separado, o repositório em memória e o checkpoint sujeito à conciliação posterior.

> ensuring that a chunk's business data commit and the corresponding metadata update recording that commit succeed or fail together

<a id="evd-0193"></a>
### EVD-0193 — Effect of internal control system on financial performance of ICT firms in Abuja

- **Origin:** `4c8149ab-2d1d-4f50-b040-99d9b495aaf3/FND-0001`.
- **Source:** [inspected source](https://britishjir.org/index.php/bjir/article/download/29/24#page=27). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Discussão da Tabela 1.2, pp. 72–73, e Panel Regression Analysis, pp. 74–75, Tabela 1.3. Trecho citado na p. impressa 74, física 27.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo correlacional com questionário, correlação de Pearson e regressão de cinco componentes. A discussão de correlação informa r=0,173 entre atividades de controle e desempenho. Na regressão com cinco componentes, os autores informam coeficiente de −1,222, p=0,230, para atividades de controle. A tabela 1.3 informa 40 observações.

> Control Activities (CA) has a coefficient of -1.222, with a p-value of 0.230.

<a id="evd-0194"></a>
### EVD-0194 — Enhancing Financial Integrity Through an Advanced Internal Audit Risk Assessment and Governance Model

- **Origin:** `4c8149ab-2d1d-4f50-b040-99d9b495aaf3/FND-0002`.
- **Source:** [inspected source](https://www.allmultidisciplinaryjournal.com/uploads/archives/20250329154826_MGE-2025-2-141.1.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.4, parágrafo 1, p. 785, e referência 21, p. 789; DOI 10.54660/.JAES.2021.1.2.55-63, p. 55 e seção 2.4.
- **Attribution and limits:** Codex /root/code_payments. Proposta conceitual com exemplos narrativos e confronto com a fonte editorial citada. O parágrafo 1 de §3.4 atribui o resultado de monitoramento do banco a Elumilade et al. A referência 21 é uma revisão de técnicas e aplicações cujo texto recuperado não identifica JPMorgan nem localiza métricas daquela instituição. O portal do artigo citante informa uma data editorial anterior à data impressa na referência citada.

> improved fraud detection rates and reduced false positives in transaction monitoring

<a id="evd-0196"></a>
### EVD-0196 — Trends in Accounting Information Systems

- **Origin:** `8c949e50-c7f8-494d-939a-c1aaeb5a8b5a/FND-0001`.
- **Source:** [inspected source](https://ndl.ethernet.edu.et/bitstream/123456789/18788/1/229.pdf.pdf#page=19). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4 Accounting Information Systems and Management Control, p. impressa 8, parágrafo sobre integração de financial e management accounting.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Introdução e síntese conceitual de coletânea sobre sistemas de informação contábil. A seção 4 aponta que dados adequados a decisões operacionais podem divergir das necessidades dos responsáveis por processos. Na integração com contabilidade gerencial, modelos e práticas variam por organização, e o capítulo descreve aplicações externas integradas para recuperar dados em alguns casos.

> management control is less formal and schematic than operational accounting or bookkeeping

<a id="evd-0198"></a>
### EVD-0198 — Formal verification of safety properties of epoch processing in Beacon Chain

- **Origin:** `a96085e3-c39c-4e00-b748-71dfd425d349/FND-0001`.
- **Source:** [inspected source](https://pmc.ncbi.nlm.nih.gov/articles/PMC12696112/pdf/#page=15). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção Algorithms, lista de abstrações, item Time representation, p. impressa 15 da edição final.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Modelagem e verificação de propriedades de segurança funcional em um modelo finito, com abstrações descritas pelos autores. A seção Algorithms afirma que slots e epochs são passos discretos sem relógio real exato. A seção Future work identifica a representação de tempo e o espaço de estados como limites para ampliar a verificação.

> Slot and epoch timing are modeled as discrete steps, ignoring exact wall-clock time.

<a id="evd-0199"></a>
### EVD-0199 — Systematization of Knowledge: Formal Verification of Consensus Protocols

- **Origin:** `a96085e3-c39c-4e00-b748-71dfd425d349/FND-0002`.
- **Source:** [inspected source](https://arxiv.org/html/2608.21935v1#S2.SS2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** arXiv:2608.21935v1, §2.2, parágrafo sobre plausible liveness; arXiv:2003.03052v3, §6, Theorem 6.1, e §7.
- **Attribution and limits:** Codex /root/code_payments. Revisão e classificação de provas formais, com confronto do enunciado original do exemplo de consenso. A seção 2.2 apresenta a vivacidade plausível como retomada possível da finalização após qualquer estado alcançável, sob participação honesta suficiente. Na formulação original de Gasper, o Teorema 6.1 dá a possibilidade com pelo menos dois terços do stake sob controle de validadores honestos; §7 formula condições separadas para resultados probabilísticos.

> from any reachable state there still exists a continuation in which checkpoints can again be finalized without violating slashing conditions

<a id="evd-0201"></a>
### EVD-0201 — FinTech: a literature review of emerging financial technologies and applications

- **Origin:** `cca3a9d3-0d25-4c59-a5c6-0912345a218d/FND-0001`.
- **Source:** [inspected source](https://link.springer.com/article/10.1186/s40854-024-00668-6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção Blockchains in the financial revolution, parágrafo sobre desintermediação; referência Saleh F (2021); DOI 10.1093/rfs/hhaa075, Abstract.
- **Attribution and limits:** Codex /root/code_payments. Revisão por tópico com confronto do escopo de uma referência teórica sobre consenso. A seção Blockchains in the financial revolution cita Saleh 2021 junto à afirmação de liquidação em tempo real. A bibliografia identifica uma única obra de Saleh, DOI 10.1093/rfs/hhaa075. Seu resumo editorial descreve um modelo econômico que estabelece quando proof-of-stake gera consenso.

> Blockchain enables real-time settlement and curtails the latency endemic to cross-border payments through more advanced mechanisms

<a id="evd-0203"></a>
### EVD-0203 — Distributed Transactions in Cloud Computing: A Review Reliability and Consistency

- **Origin:** `61196eca-6937-43d3-bcca-6e79ddf250bb/FND-0002`.
- **Source:** [inspected source](https://www.ijcs.net/ijcs/index.php/ijcs/article/download/3830/567#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** IJCS p. 3528 e Tabela 1, p. 3534, linha [34]; tese de Soares, §4.3, p. 50, e §4.4, Figura 4.8 e p. 56.
- **Attribution and limits:** Codex /root/code_payments. Revisão narrativa com confronto do benchmark de uma tese citada. A revisão apresenta 4× como efeito de aplicar isolamento por snapshot. Na referência 34, §4.4 e Figura 4.8 comparam várias técnicas sob a mesma referência de consistência eventual. No caso de leituras uniformes, aproximadamente 4× refere-se à variante FaaSSI-TPS, que implementa uma abordagem de leitura tipo CloudTPS. A solução principal é descrita como 71% acima da referência nesse cenário.

> enforcing snapshot isolation can lead to up to 4× the latency of the eventual consistent solution

<a id="evd-0204"></a>
### EVD-0204 — Table Extraction from Financial and Transactional Documents

- **Origin:** `61196eca-6937-43d3-bcca-6e79ddf250bb/FND-0003`.
- **Source:** [inspected source](https://inlibrary.uz/index.php/Ijiot/article/download/114073/115753/162749#page=18). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Successful Case Study, Results and Impact, p. 112; Tabela 5, p. 113; referência 1, p. 121; Abdullah et al., resumo editorial.
- **Attribution and limits:** Codex /root/code_tax. Comparação de afirmação e referência primária, com leitura dos resultados narrados e Tabela 5. Nas pp. 111–113, o caso não identifica a firma ao relatar automação de extração e conciliação. Em Results and Impact, a frase sobre realocação da equipe cita Abdullah et al. (2015), cuja página editorial mostra pesquisa sobre dificuldades de alunos em problemas de frações.

> The time savings freed up the Firm to redeploy staff to higher-order activities, such as financial analysis and strategic decisions

<a id="evd-0206"></a>
### EVD-0206 — INTERNAL CONTROL SYSTEM, GOVERNMENT POLICY, AND FINANCIAL PERFORMANCE OF COMMERCIAL BANKS IN NIGERIA

- **Origin:** `c0f49cad-b44f-48dd-9636-a31d8b1589dd/FND-0002`.
- **Source:** [inspected source](https://cambridgeresearchpub.com/ijmsbar/article/download/896/854#page=23). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Método e coleta, pp. 108–109; Tabela 5, p. 112; Tabela 8, pp. 114–115; Modelo 2, pp. 116–117; conclusão, p. 121.
- **Attribution and limits:** Codex /root/code_tax. Regressão observacional com autopercepção de controle e desempenho, com termos de interação por componente. A Tabela 8 do Modelo 2 reporta atividades de controle × política com β padronizado 0,128 (p=0,002) e monitoramento × política com β 0,080 (p=0,025); as outras três interações não são significativas. O parágrafo final também alterna uma negação ampla de moderação e uma afirmação específica sobre atividades de controle.

> government policy does not moderate the relationship between ICS and financial performance.

<a id="evd-0207"></a>
### EVD-0207 — A SYSTEMATIC REVIEW OF DATA-DRIVEN BUSINESS PROCESS REENGINEERING AND ITS IMPACT ON ACCURACY AND EFFICIENCY CORPORATE FINANCIAL REPORTING

- **Origin:** `2d78e3bb-77ec-4c7d-9b78-e418324eb9e4/FND-0001`.
- **Source:** [inspected source](https://ijbei-journal.org/index.php/ijbei/article/download/39/39/40#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Folha inicial p. 1, campos Accepted e Published e Abstract; seção descritiva p. 24; Tabela 6, p. 26.
- **Attribution and limits:** Codex /root/code_tax. Conferência da data editorial contra amostra dos estudos efetivamente incluídos, usando o PDF do mesmo DOI. A folha inicial informa aceitação em 16 de novembro de 2022 e publicação em 28 de dezembro de 2022, data confirmada pelo registro editorial. A Tabela 6 apresenta Johnson et al. (2023) e Silva et al. (2024) como exemplos do corpus incluído, e o texto repete o intervalo 2005–2024.

> empirical studies published between 2005 and 2024

<a id="evd-0209"></a>
### EVD-0209 — Adaptable transaction consistency for mobile environments

- **Origin:** `9d6470a9-24b7-4288-9e4f-00705bd8756c/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/2319763_Adaptable_Transaction_Consistency_for_Mobile_Environments). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Cópia do autor, §5.1.2 Changing dynamically the consistency criteria, primeiro parágrafo.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Framework proposto com critérios de consistência relativos e exemplos de qualidade de serviço. A cópia do autor descreve fortalecimento pela redução do número de vistas de atomicidade. Em seguida explica que o novo critério pode ser inviável quando os dados acessados ainda não o satisfazem.

> Consistency constraints can be relaxed or strengthened during an execution.

<a id="evd-0210"></a>
### EVD-0210 — Agents for astronomical software and astronomical software for agents: Bidirectional enhancement in development and scientific reliability

- **Origin:** `9d6470a9-24b7-4288-9e4f-00705bd8756c/FND-0002`.
- **Source:** [inspected source](https://www.sciencedirect.com/science/article/pii/S2213133726001265/pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2, Tabela 1; §5 Practical demonstration, p. 6, parágrafo da cobertura.
- **Attribution and limits:** Codex /root/code_payments. Inventário de publicações e demonstração de refatoração assistida em um caso astronômico. A demonstração de §5 migrou um notebook para um pacote, representando sete componentes do original e alcançando 88% de cobertura de instruções da suíte. Os autores deixam a confirmação da equivalência funcional completa pendente de validação com dados observacionais reais.

> Further validation against real observational data is required to establish full functional equivalence.

<a id="evd-0213"></a>
### EVD-0213 — AI-ENABLED FINANCIAL ACCURACY MODELS FOR IMPROVING ERROR DETECTION AND REPORTING INTEGRITY IN CORPORATE ACCOUNTING SYSTEMS

- **Origin:** `ee4ccc71-7c89-4d1e-aa18-a33a232dff0c/FND-0002`.
- **Source:** [inspected source](https://ajisresearch.com/index.php/ajis/article/download/91/89/102#page=26). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methods, Analytical Techniques and Statistical Procedures, pp. 159–160; Table 10, p. 166 e frase imediatamente após a tabela.
- **Attribution and limits:** Codex /root/code_payments. Estudo retrospectivo com holdout temporal declarado e reconciliação algébrica de métricas publicadas. A Tabela 10 usa precisão, recall e acurácia para a linha de regras (0,22, 0,54, 0,79) e a semissupervisionada (0,36, 0,70, 0,88). Para métricas binárias usuais calculadas em uma amostra por método, a prevalência dos positivos é (1 − acurácia) dividida por (1 − recall + recall × (1/precisão − 1)). Permitindo arredondamento de ±0,005, as linhas implicam intervalos disjuntos, cerca de 8,385–9,316% e 7,297–8,256%.

> Table 10 compared predictive performance across the rule-based baseline and model-based detection approaches using an identical holdout sample.

<a id="evd-0214"></a>
### EVD-0214 — Analysis of Accounting Information Systems on the Effectiveness of Transaction Processes and Reporting at PT. PNM Unit Mekaar

- **Origin:** `ee4ccc71-7c89-4d1e-aa18-a33a232dff0c/FND-0003`.
- **Source:** [inspected source](https://journal.formosapublisher.org/index.php/ijabm/article/download/5470/5934#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methodology p. 661; Result and Discussion, PKM Mobile e Back Office Aplikasi PKM Mobile, pp. 662–663; Constraints, p. 666.
- **Attribution and limits:** Codex /root/code_tax. Estudo descritivo de prática e entrevistas sobre cinco aplicações integradas ao BR.Net. Account Officers registram parcelas e valores de depósito em campo no PKM Mobile. O texto descreve o uso de PKM Back Office por FAO e chefes de agência para verificar a entrada e para a chefia atribuir grupos antes do uso em campo. Também registra entradas não sincronizadas no BR.Net.

> used by FAO and Branch Heads to verify installment money and deposit money that has been inputted by Account Officers in the field.

<a id="evd-0216"></a>
### EVD-0216 — Using Software Reliability Growth Models in Practice

- **Origin:** `e855b973-77e9-45b2-82cd-ca9e568708dc/FND-0002`.
- **Source:** [inspected source](https://pure.tue.nl/ws/files/1791551/Metis207438.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** pp. 86–87, Comparing estimation methods, fórmula Uniqueness ratio e Tabela 3 (t=260).
- **Attribution and limits:** Codex /root/code_payments. Comparação de quatro modelos de crescimento de confiabilidade e cinco estimativas de especialistas em testes de software embarcado. As curvas NHPP preveem ocorrências de falhas. Para estimar os defeitos a corrigir, os autores multiplicam as previsões pela razão entre falhas únicas e todas as falhas no ponto de estimativa. Em 260 horas, por exemplo, a razão 0,661 transforma as 88,3 falhas previstas pelo modelo PET em 58,4 defeitos estimados para o horizonte da Tabela 3.

> 103 stability failures were located, 57 of which were unique and classified as faults.

<a id="evd-0219"></a>
### EVD-0219 — The Emergence of Financial Data Governance and the Challenge of Financial Data Sovereignty

- **Origin:** `e63f11c4-fc5d-4dca-ae59-b3c920640ac3/FND-0002`.
- **Source:** [inspected source](https://academic.oup.com/book/55328/chapter/428797765/chapter-pdf/54024573/oso-9780197582794-chapter-9.pdf#page=10). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §III, pp. 182–183; transição de §III.B para §IV Open Banking, p. 187.
- **Attribution and limits:** Codex /root/code_payments. Capítulo de análise histórica e institucional comparada de governança de dados. A seção III distingue regras setoriais sobre geração, aquisição, uso e circulação de dados, estilos domésticos de governança geral e iniciativas de finanças digitais. No final de §III.B e início de §IV, os autores explicam que informações financeiras incluem dados pessoais e não pessoais, de modo que Open Banking evidencia a interseção entre regimes.

> financial data encompasses a variety of different classes of general data

<a id="evd-0220"></a>
### EVD-0220 — Towards Responsible AI for Financial Transactions

- **Origin:** `e63f11c4-fc5d-4dca-ae59-b3c920640ac3/FND-0003`.
- **Source:** [inspected source](https://arxiv.org/pdf/2206.02419#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §IV.A, p. física 2; §§V.A–V.B, p. física 3; §VI, primeiro e segundo parágrafos, p. física 4.
- **Attribution and limits:** Codex /root/code_tax. Avaliação de fidelidade de modelos substitutos com conjunto amostrado e rotulado pelo próprio classificador principal. As §§V.A–V.B indicam que o conjunto avaliado pelos modelos substitutos foi rotulado pelo classificador-alvo. A §VI reporta 95,9% para a árvore e 96,7% para a floresta sobre o exercício de substituição, em contraste com os 98,2% reportados para o classificador-base na própria divisão de dados.

> we trained a decision tree and a random forest as surrogate models on data labelled by the DNN.

<a id="evd-0224"></a>
### EVD-0224 — ANALYSIS OF APPLICATION OF ACCOUNTING INFORMATION SYSTEM IN PROCESSING SALES TRANSACTION AT PT. DAIHATSU ASTRA MOTOR SISINGAMANGARAJA

- **Origin:** `6b586452-8501-4027-831a-0bceeb6658a4/FND-0002`.
- **Source:** [inspected source](https://radjapublika.com/index.php/MORFAI/article/download/117/117#page=3). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** §2, p. 362; §3.3, Discussion, item b, e Supervision Continuous Monitoring Of Sales Activities, p. 363
- **Attribution and limits:** Codex /root/code_payments. Estudo de caso descritivo em uma unidade da Daihatsu Astra Motor. Nas pp. 362–363, o autor apresenta as verificações periódicas de caixa e finanças como evidência de que todas as transações válidas foram registradas. Também descreve supervisão gerencial no sistema e conferência de documentos físicos.

> this is evident from the checks between the cashier and financial staff on a regular basis

<a id="evd-0225"></a>
### EVD-0225 — Blockchain-integrated accounting information systems in critical financial infrastructure: A comprehensive review of cybersecurity frameworks and internal control innovation

- **Origin:** `6b586452-8501-4027-831a-0bceeb6658a4/FND-0003`.
- **Source:** [inspected source](https://msarr.magnascientiapub.com/sites/default/files/fulltext_pdf/MSARR-2026-0092.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Revisão, p. 226, parágrafo anterior a §4.2; Jiang (2024), Abstract e §4.4, Tabela 2.
- **Attribution and limits:** Codex /root/code_tax. Verificação da afirmação na revisão e nas seções de resumo e resultados do artigo primário que ela cita. Em §4, p. 226, a revisão atribui a Jiang 19,8 pontos percentuais de data accuracy. O resumo primário do PLOS One declara melhora de 19,8% nesse indicador; a Tabela 2 e §4.4 discutem separadamente ganho de seis pontos percentuais em accounting accuracy. O resumo primário situa o envio experimental depois da conciliação mensal.

> a 19.8 percentage point rise in data accuracy

<a id="evd-0226"></a>
### EVD-0226 — AN EMPIRICAL EVALUATION OF MACHINE LEARNING TECHNIQUES FOR FINANCIAL FRAUD DETECTION IN TRANSACTION-LEVEL DATA

- **Origin:** `e9ec8dc0-2782-44ef-b600-d24a8587665e/FND-0001`.
- **Source:** [inspected source](https://ajisresearch.com/index.php/ajis/article/download/94/92/105#page=37). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Tabela 8, p. 237; Limitation, terceiro ponto, p. 246, PDF editorial vinculado com variante de DOI
- **Attribution and limits:** Codex /root/code_payments. Estudo transversal em um ambiente, com questionário e avaliação interna por registros transacionais. A Tabela 8 relata consistência do desempenho do XGBoost em partições e alterações de limiar. A seção de limitações descreve rótulos vindos de investigações, disputas e confirmações de chargeback, com verificação desigual e atraso.

> not all suspicious transactions have been investigated with equal intensity and labels have often arrived after a delay

<a id="evd-0227"></a>
### EVD-0227 — From ESG to Financial Stability: Unpacking the Multi-Dimensional Impact of AI-Driven FinTech-Related Technology Adoption on Bank Performance

- **Origin:** `e9ec8dc0-2782-44ef-b600-d24a8587665e/FND-0002`.
- **Source:** [inspected source](https://www.mdpi.com/2227-7072/13/4/234). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.2.2, Tabela 1 e Tabela A1; §6.2, terceiro limite discutido.
- **Attribution and limits:** Codex /root/code_tax. Estudo observacional em painel com índice composto elaborado a partir de divulgações dos próprios bancos, documentos regulatórios e informações de oferta. A Tabela 1 inclui indicadores binários como oferta de transferência P2P e remessas em aplicativo, e uma variável contínua para a proporção de transações de varejo via dispositivos móveis. A seção 3.2.2 agrega esses indicadores com componentes que o artigo identifica como apoiados por IA.

> primarily captures quantitative indicators of digital service offerings

<a id="evd-0228"></a>
### EVD-0228 — Auditing Data Governance for AI/ML in Financial Institutions: Verifying the Integrity, Traceability, and Lineage of Training and Production Data under Regulatory Mandates

- **Origin:** `a8f92536-b5e8-4cc1-ada5-5fc5d60364a0/FND-0001`.
- **Source:** [inspected source](https://www.allmultidisciplinaryjournal.com/uploads/archives/20260428114024_MGE-2026-2-007.1.pdf#page=14). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.1, p. 50; Apêndice B.1, pp. 54–55, Tabela 1
- **Attribution and limits:** Codex /root/code_payments. Proposta conceitual de arquitetura e procedimentos com ilustração sintética. A §5.1 propõe recalcular o hash sobre a versão arquivada, e enumera cobertura e monitoramento de limiares de completude como objetivos distintos de auditoria. O Apêndice B.1 usa duas versões hipotéticas e compromissos abreviados.

> A match against the registered commitment provides mathematical proof that the dataset has not been altered since ingestion.

<a id="evd-0230"></a>
### EVD-0230 — OPTIMIZING DATA INTEGRITY AND CONSISTENCY IN DISTRIBUTED FINANCIAL REPORTING SYSTEMS: A COMPARATIVE ANALYSIS OF MODERN STORAGE TECHNIQUES

- **Origin:** `cd8de429-77cb-4dc9-b801-b66adb5ecf1f/FND-0002`.
- **Source:** [inspected source](https://www.irjmets.com/uploadedfiles/paper/issue_1_january_2025/66415/final/fin_irjmets1737524784.pdf#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.3.2, p. 3255; §4.1 e Tabela 1, pp. 3256–3257
- **Attribution and limits:** Codex /root/code_payments. Comparação de quatro classes de armazenamento em cenário distribuído simulado. A §3.3.2 delimita o parâmetro a 1.000–10.000 transações por segundo. Na §4.1, a Tabela 1 informa três cargas até 10.000 TPS, com valores NoSQL de 15, 25 e 50 ms. A afirmação textual sobre taxas acima de 10.000 não tem ponto correspondente na tabela.

> Overall, the NoSQL databases were significantly faster for the transaction rates of more than 10,000 TPS.

<a id="evd-0231"></a>
### EVD-0231 — ERP-Integrated Financial Analytics Systems for Corporate Financial Reporting, Cash Flow Analysis, and Strategic Investment Planning

- **Origin:** `cd8de429-77cb-4dc9-b801-b66adb5ecf1f/FND-0003`.
- **Source:** [inspected source](https://ajates-scholarly.com/index.php/ajates/article/download/89/84/103#page=18). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Equações p. 104; Methods p. 106; Tabela 7 p. 112; Tabela 8 p. 113; Limitations p. 124.
- **Attribution and limits:** Codex /root/code_tax. Conferência das equações e das estatísticas da mesma edição com cálculo algébrico sobre valores publicados. As equações da p. 104 apresentam um preditor com intercepto para cada desfecho. Na Tabela 7, a correlação de prontidão com o preditor é 0,750; seu quadrado é 0,5625. A Tabela 8 dá R²=0,490. Para reporte corporativo, a correlação 0,720 implicaria R²=0,5184, ante 0,460 na Tabela 8 sob a mesma condição.

> In these equations, β₀ represents the intercept

<a id="evd-0233"></a>
### EVD-0233 — Fine-Tuning and Explaining FinBERT for Sector-Specific Financial News: A Reproducible Workflow

- **Origin:** `f89b275d-c12f-4921-88ef-5494fca9beb5/FND-0002`.
- **Source:** [inspected source](https://www.mdpi.com/2079-9292/14/23/4680). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seções 4.4.1–4.4.2, tabelas 5–6 e seção 5.1.
- **Attribution and limits:** Codex /root/code_tax. Classificação supervisionada e avaliação retrospectiva de mercado. As seções 4.4.1–4.4.2 registram ausência de evidência no teste de Granger para o próximo dia e, no backtest líquido de custos, Sharpe de 1,88 e retorno anualizado de 33,7% para a estratégia long-short do setor de tecnologia.

> We therefore find no significant evidence that news sentiment Granger causes future returns.

<a id="evd-0235"></a>
### EVD-0235 — Antecedents of Using Financial Software Applications on MSME Sustainability in Banyumas Regency during the Covid-19 Pandemic

- **Origin:** `11bc1180-0fca-4403-b33f-9dd8d64df760/FND-0002`.
- **Source:** [inspected source](https://www.academia.edu/82772274/Antecedents_of_Using_Financial_Software_Applications_on_MSME_Sustainability_in_Banyumas_Regency_during_the_Covid_19_Pandemic). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 3.2, p. 6 de 12, e tabela 1, p. 7 de 12, resultados na p. 8.
- **Attribution and limits:** Codex /root/code_tax. Questionário com amostragem intencional e regressão múltipla. A seção 3.2 restringiu a amostra intencional às empresas de Banyumas que sobreviveram à pandemia e já usavam aplicativos financeiros. Dos 104 questionários distribuídos, 100 foram usados na análise da variável de aplicativos financeiros.

> the MSMEs who could survive during the Covid-19 pandemic and have used financial software applications

<a id="evd-0236"></a>
### EVD-0236 — Bridging Internal Audit, ERM, and Management Control System in SMEs: A Meta-Analytic Review (1999–2025)

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0001`.
- **Source:** [inspected source](https://www.revuefreg.fr/index.php/home/article/download/2846/2247/9391#page=13). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 213, método de síntese; pp. 214–215, Tabelas 7–8; p. 221, limitações
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão de 50 estudos, síntese de prevalência de códigos e contagem estruturada de votos As pp. 213–215 documentam o denominador 50 das prevalências e dos votos. Na Tabela 8, a mediação ERM–PMS recebe três votos favoráveis e mantém 50 no denominador; a p. 221 assinala que apenas um subconjunto procurou testar determinadas hipóteses.

> using the full-corpus denominator (N = 50).

<a id="evd-0237"></a>
### EVD-0237 — Blockchain Security and Financial Transaction Trust: The Mediating Role of Data Integrity and the Moderating Role of Regulatory Compliance

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0002`.
- **Source:** [inspected source](https://rjsaonline.org/index.php/ComputeX/article/download/371/534#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Resumo, p. 31; Measurement Instruments, pp. 34–35; Tabela 3, p. 37, e interpretação, p. 38
- **Attribution and limits:** Codex /root/code_payments. Questionário transversal com amostragem intencional e análise PLS-SEM. A Tabela 3 define 0,312 como coeficiente do caminho direto, com p<0,001 e intervalo informado de 0,187 a 0,437. O caminho indireto via integridade é 0,241 (intervalo informado de 0,147 a 0,335), 43,6% do efeito total de 0,553.

> or completely mediated (indirect effect β = 0.312, p < 0.001)

<a id="evd-0238"></a>
### EVD-0238 — Blockchain-Based Privacy-Preserving Data Integrity Framework for Financial Technology (FinTech) Systems

- **Origin:** `97cf05b0-f161-4221-9cca-0b190a3e9295/FND-0003`.
- **Source:** [inspected source](https://isarpublisher.com/download/1238#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 4.2, tabela 3 e figura 7, p. 109 impressa (sétima página do PDF).
- **Attribution and limits:** Codex /root/code_tax. Protótipo e ensaio de dez transações em ambiente controlado. As dez linhas na tabela 3 vão de 2.741,9 a 4.236,3 ms e somam 32.902,3 ms. A média aritmética é 3.290,23 ms, ante os 3.390,4 ms impressos. A média publicada de gás, 141.010,5 unidades, confere com as dez linhas.

> all ten test transactions have almost identical gas consumption while their confirmation times vary only moderately

<a id="evd-0240"></a>
### EVD-0240 — The impact of cybersecurity on financial reporting: Strengthening data integrity and regulatory compliance

- **Origin:** `6da2e7b1-6a4b-4e17-9950-8a07d532664c/FND-0002`.
- **Source:** [inspected source](https://ijsra.net/sites/default/files/fulltext_pdf/IJSRA-2025-0427.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seções 3.1 e 3.6.1–3.6.2, p. física 6 para a citação. Seção 5.1, Tabela 1, p. física 8.
- **Attribution and limits:** Codex /root/code_tax, reviewed by Codex /root/code_payments. Questionário, entrevistas, consulta a demonstrações e regressão múltipla. A seção 3.6.1 informa envio do questionário a 250 profissionais e a seção 3.6.2 descreve 50 companhias abertas atingidas por incidentes entre 2015 e 2023. A tabela 1 registra 250 observações para cada variável, inclusive investimento, incidência, qualidade e reapresentações. A descrição usa unidades firma-ano para algumas medidas e não explica a correspondência dos 250 registros a profissionais, companhias ou períodos.

> financial reports of 50 publicly listed companies that had experienced cyberattacks between 2015-2023 were examined

<a id="evd-0241"></a>
### EVD-0241 — Performance Analysis and Improvement for CRUD Operations in Relational Databases from Java Programs Using JPA, Hibernate, Spring Data JPA

- **Origin:** `609a0617-f272-4aa0-9c1a-834e9831af13/FND-0001`.
- **Source:** [inspected source](https://www.mdpi.com/2076-3417/14/7/2743). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 7, tabelas 2–3, e seção 8, parágrafo sobre o EntityManager clássico.
- **Attribution and limits:** Codex /root/code_tax. Benchmark de duração e intervenção exploratória sobre gerenciamento de transações. Após alterar o gerenciamento de transações no Spring Data JPA, o estudo mediu tempos para 50 mil registros por operação e SGBD. A conclusão reconhece que o gerenciador clássico usado na variante carece da segurança de threads, considerada desnecessária para esse ensaio.

> does not offer thread safety, but in the proposed experiment this is not necessary

<a id="evd-0242"></a>
### EVD-0242 — Bayesian semi-parametric estimation of compound inhomogeneous Poisson processes for ultra-high frequency financial transaction data

- **Origin:** `89260345-0fdf-4686-a687-f034246bc37b/FND-0001`.
- **Source:** [inspected source](https://www.tandfonline.com/doi/full/10.1080/10485252.2024.2324290). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §7, Figures 4 e 8, painéis 8A e 8B; §8, limites da investigação empírica
- **Attribution and limits:** Codex /root/code_payments. Modelagem semiparamétrica e simulação de preços com separação cronológica em dados Trade and Quote. As Figuras 4 e 8 usam UGI; a primeira informa 91.122 negócios em 60 dias. Na Figura 8, 5.000 trajetórias simuladas são comparadas com o modelo browniano e a série observada. O painel A usa 20 fechamentos diários reservados e o painel B usa amostras de 15 minutos do primeiro desses dias.

> while sampling 15 min time intervals shows greater deviation.

<a id="evd-0243"></a>
### EVD-0243 — Cloud Databased Contactless Mobile Payment System Framework: An Asymmetric Encryption Secured Financial Transactions Model

- **Origin:** `89260345-0fdf-4686-a687-f034246bc37b/FND-0002`.
- **Source:** [inspected source](https://irispublishers.com/sjrr/fulltext/cloud-databased-contactless-mobile-payment-system.ID.000600.php). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seções 4–5, descrição dos testes, limitações e tabela 2, pp. 14–15 de 16 no PDF.
- **Attribution and limits:** Codex /root/code_tax. Protótipo Android e relato de experimentos de intercâmbio. O modelo descreve uma resposta de gateway seguida do registro de status confirmado. Nas limitações, os autores informam ausência de gateway de cartões no protótipo e impedimento de executar transações reais de cartão; os testes descritos usaram emulador Android e dispositivos móveis.

> the absence of a card payment system gateway impedes the execution of real card transactions

<a id="evd-0245"></a>
### EVD-0245 — THE INFLUENCE OF ACCOUNTING SOFTWARE IN ACHIEVING THE INTERNATIONALACCOUNTING STANDARD BOARDS QUALITATIVE CHARACTERISTICS OF FINANCIAL INFORMATION

- **Origin:** `103a0f7f-9d58-4fc0-a2b1-33855c76af92/FND-0002`.
- **Source:** [inspected source](https://www.journalijar.com/uploads/2022/09/63315f4516019_IJAR-40537.pdf#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Population and Sampling Procedure, p. 32; Tabela 7, p. 35; Hypothesis Testing H4, pp. 35–36
- **Attribution and limits:** Codex /root/code_payments. Questionário quantitativo em duas universidades públicas, com 103 respostas e regressão linear múltipla. A Tabela 7 dá coeficiente bruto de −0,258 e padronizado de −0,198 para a variável de qualidade dos dados, com p=0,041. O texto H4 afirma que um aumento de 1% dessa qualidade melhora em 1,98% as características da informação financeira.

> a 1% increase in software data quality will enhance 1.98% qualitative characteristics of financial information

<a id="evd-0247"></a>
### EVD-0247 — Ethical AI-Augmented Compliance Systems: Architectural Innovations for Cloud-Native Financial and Insurance Data Integrity

- **Origin:** `74b14374-ea50-4db1-bc3e-5e49e111a455/FND-0002`.
- **Source:** [inspected source](https://jisem-journal.com/index.php/journal/article/download/14056/6695/24904#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5, Performance Optimization through Caching and Computational Efficiency, p. 148, Tabela 4
- **Attribution and limits:** Codex /root/code_payments. Discussão arquitetural narrativa com tabelas qualitativas. A Tabela 4 sugere retenção mais longa para regras, duração moderada para perfis e atualizações frequentes para scores de risco. O texto associa dados desatualizados a decisões potencialmente incorretas e discute problemas de coordenação de invalidação.

> It should be noted that a focus on performance and freshness of data will be critical for compliance processes

<a id="evd-0248"></a>
### EVD-0248 — CYBERSECURITY AND DATA INTEGRITY IN FINANCIAL SYSTEMS: A REVIEW OF RISK MITIGATION AND COMPLIANCE MODELS

- **Origin:** `74b14374-ea50-4db1-bc3e-5e49e111a455/FND-0003`.
- **Source:** [inspected source](https://ijsir.org/index.php/IJSIR/article/download/19/19/19#page=22). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Resumo, p. impressa 27, e Method, pp. impressas 48–49, início na página física 22.
- **Attribution and limits:** Codex /root/code_tax. Revisão de literatura com protocolo PRISMA declarado e comparação interna de resumo e método. O resumo atribui 127 trabalhos a temas de cibersegurança financeira. O método aplica critérios sobre fitoquímicos, diabetes e validação computacional, e atribui os mesmos 127 a essa seleção. Também informa janela até abril de 2023 para a edição que se apresenta como dezembro de 2022.

> articles that investigated phytochemicals derived from Mangifera indica with relevance to T2DM

<a id="evd-0249"></a>
### EVD-0249 — Accounting information systems

- **Origin:** `5ef0b1f2-f648-45f5-8c80-b7eeaa67482a/FND-0001`.
- **Source:** [inspected source](https://doras.dcu.ie/32605/1/Accounting%20information%20systems%20supporting%20business%20strategy.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Capítulo 18, subseção Differentiator and build, parágrafos 1–3; bibliografia, Paulsson (2013), manuscrito institucional, p. física 8 para a passagem
- **Attribution and limits:** Codex /root/code_payments. Quadro conceitual ilustrado por estudo de caso anterior citado pelos autores. Em Differentiator and build, Paulsson e Brady citam um caso de 2013 de uma empresa de bebidas. O ERP adquirido permanece como base e o BI desenvolvido internamente apoia o orçamento, pois a empresa descreve receitas compartilhadas com parceiros em condições que variam por país.

> To accommodate this complicated system of revenue sharing, the company decided to build its own customised BI.

<a id="evd-0250"></a>
### EVD-0250 — Hybrid Cloud Strategy for Mission-Critical Financial Software Applications

- **Origin:** `d7c93dac-9a2d-4785-b3c0-3212e9181b59/FND-0001`.
- **Source:** [inspected source](https://ijarcce.com/wp-content/uploads/2025/12/IJARCCE.2025.1412136-Hybrid.pdf#page=3). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** §II.A, p. 987, RPO/RTO; §III.D e Figura 2, p. 989; §V, p. 991
- **Attribution and limits:** Codex /root/code_payments. Análise narrativa de padrões e diagramas sem experimento de recuperação. A Figura 2 representa um balanceador global encaminhando tráfego a aplicações privadas e públicas. A §III.D atribui continuidade operacional a replicação, redundância e failover, mas não relata uma execução de recuperação nem o estado transacional depois da falha.

> ensure that financial services remain operational even under severe failure scenarios

<a id="evd-0251"></a>
### EVD-0251 — Agent Reliability Profiles in Financial Services

- **Origin:** `cab57e0b-a182-414b-b7f8-05d4890c73b6/FND-0001`.
- **Source:** [inspected source](https://arxiv.org/html/2610.04123v1#S5.SS3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.3 Validity and change control, parágrafo sobre platform-instantiated agents
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Proposta de artefato de evidência por implantação com exemplos As §§2 e 5.3 vinculam o perfil à implantação. A regra de controle de alterações da §5.3 faz a invalidação do perfil de base alcançar cada perfil ancorado quando a plataforma muda materialmente.

> a material change to the platform substrate voids the Platform Baseline Profile and, with it, every anchored Profile.

<a id="evd-0253"></a>
### EVD-0253 — The Role of the Governmental Accounting Information System in Achieving Internal Control Objectives: Evidence from Jordan

- **Origin:** `ef2718ad-a6cc-404a-a1e5-75164f99f9ba/FND-0001`.
- **Source:** [inspected source](https://journals.najah.edu/media/journals/full_texts/anujr_b-663..pdf#page=12). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Study Tool, p. 8; Tabela 3, pp. 9–10; Tabela 6, modelo 4, pp. 11–12; Discussion, p. 12
- **Attribution and limits:** Codex /root/code_payments. Questionário transversal com 185 auditores internos, regressão múltipla por seleção stepwise. A Tabela 6, modelo 4, reporta B=0,062 e β=0,166 em livros e registros; B=0,159 e β=0,144 em documentos e formulários. Dadas as dispersões correspondentes da Tabela 3 (0,32526 e 1,05111) e a dispersão do desfecho (0,35988), a relação usual β=B×DP(X)/DP(Y) resulta em aproximadamente 0,056 e 0,464, respectivamente.

> The books and records are the second most important sources of explanatory power in the context under discussion.

<a id="evd-0254"></a>
### EVD-0254 — Optimizing Financial Data Integrity with SAP BTP: The Future of Cloud-Based Financial Solutions

- **Origin:** `ef2718ad-a6cc-404a-a1e5-75164f99f9ba/FND-0002`.
- **Source:** [inspected source](https://eajournals.org/bjms/wp-content/uploads/sites/21/2025/05/Optimizing-Financial-Data-Integrity.pdf#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Texto após a Tabela 2, p. impressa 117 (física 8), e descrição da Figura 5, p. impressa 120 (física 11).
- **Attribution and limits:** Codex /root/code_tax. Análise documental de duas descrições quantitativas no mesmo artigo. O texto adjacente à tabela 2 atribui a mudança de 75% para 98% à acurácia de relatórios financeiros. Junto à figura 5, o texto atribui o mesmo par à disponibilidade dos relatórios. Ambos os trechos mencionam redução da duração de emissão de três semanas para duas horas.

> The availability of financial reports rose from 75% to 98%

<a id="evd-0255"></a>
### EVD-0255 — Applications of Computer Technology in Financial Accounting An Analysis of the Tally Accounting Software

- **Origin:** `07b18f50-1f01-4194-8fa6-457e37d1896f/FND-0001`.
- **Source:** [inspected source](https://urr.shodhsagar.com/index.php/j/article/download/466/446/887#page=4). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Applications of Tally, p. 432; Disadvantages and Limitations, p. 434
- **Attribution and limits:** Codex /root/code_payments. Descrição de produto e revisão narrativa. Applications of Tally inclui reconciliação bancária automática e sincronização. Disadvantages and Limitations atribui a ausência desses recursos, impressão de múltiplas contas e acesso remoto à edição gratuita.

> the free edition of Tally ERP 9 does not have all of the same functionality as the paid version

<a id="evd-0256"></a>
### EVD-0256 — Economic Growth and Financial Statement Verification

- **Origin:** `08590925-f4da-4454-a7d5-ef19962c6f72/FND-0001`.
- **Source:** [inspected source](https://mitsloan.mit.edu/shared/ods/documents?PublicationDocumentID=5264#page=17). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Manuscrito MIT, p. física 17, nota 14; p. física 27, análise com Sageworks; Apêndice A
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo observacional de relatórios coletados por bancos e verificação por base complementar de empresas O manuscrito usa parecer sem ressalvas como variável de interesse. A nota 14 explica que pareceres com ressalvas ficam em outros relatórios na base RMA. A análise de robustez com Sageworks combina pareceres com e sem ressalvas.

> “other” category includes qualified audit opinions

<a id="evd-0257"></a>
### EVD-0257 — Cost and makespan-aware workflow scheduling in hybrid clouds

- **Origin:** `08590925-f4da-4454-a7d5-ef19962c6f72/FND-0002`.
- **Source:** [inspected source](https://www.sciencedirect.com/science/article/pii/S1383762119302954/pdfft?md5=f03c6c21bc1b3159c8ab6c2a042b933c&pid=1-s2.0-S1383762119302954-main.pdf#page=3). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seções 3.2 e 3.4, e seção 7.1, figura 9(j) e parágrafo do caso Montage_25.
- **Attribution and limits:** Codex /root/code_tax. Formulação de custo de execução e comparação de algoritmos por simulação. As seções 3.2 e 3.4 modelam capacidade privada sem cobrança e tempo pago nas máquinas virtuais públicas. Na seção 7.1, a redução máxima reportada de 100% para Montage se apoia num caso Montage_25 com prazo de quatro vezes o mínimo, executado em capacidade privada e com custo modelado zero.

> The resources provided by the private cloud are free to use while the resources provided by the public cloud need to be rented.

<a id="evd-0258"></a>
### EVD-0258 — Toward a global norm against manipulating the integrity of financial data

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0001`.
- **Source:** [inspected source](https://www.econstor.eu/bitstream/10419/162579/1/890955921.pdf#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Economics Discussion Papers 2017-38, proposta de acordo e pergunta 4 sobre serviços em nuvem
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Working paper de proposta de norma internacional e questões de implementação As cláusulas propostas pelo working paper incluem dados e algoritmos onde estiverem armazenados ou enquanto estiverem em trânsito. A pergunta 4 da seção de questões abertas pede testar se essa redação cobre a terceirização de gestão de dados em nuvem.

> wherever they are stored or when in transit.

<a id="evd-0259"></a>
### EVD-0259 — Fintech and financial inclusion of Moroccan women working in the informal sector: An empirical analysis based on the Technology Acceptance Theory

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0002`.
- **Source:** [inspected source](https://www.businessperspectives.org/images/pdf/applications/publishing/templates/article/assets/22916/IMFI_2025_03_Hbibi.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §2.1 Model and data source, pp. 443–444, parágrafo sobre a ordinalidade e equação 1; Tabela 2, p. 449
- **Attribution and limits:** Codex /root/code_payments. Questionário transversal e regressão probit ordenada. Na §2.1, um parágrafo atribui o caráter ordinal do desfecho à prontidão para empreender e cita NORM, RESO, TRAD e MOBI. Na mesma seção a equação 1 usa IAFT (intenção de adotar fintech, escala de 1 a 5); essas quatro siglas não aparecem na equação ou na Tabela 2.

> representing the degree of readiness for entrepreneurship.

<a id="evd-0260"></a>
### EVD-0260 — Research on Revenue Forecasting Model of Automobile Manufacturing Enterprises Combining Public Opinion Data and Financial Data: A Case Study of Chinese Automobile Manufacturing Enterprises

- **Origin:** `255dd626-122d-4334-a469-48c1a5514840/FND-0003`.
- **Source:** [inspected source](https://assets-eu.researchsquare.com/files/rs-3179986/v1_covered_087e86b6-01ee-4d53-9e19-8e4c04e0dc5f.pdf?c=1690347491#page=22). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seções 3.2.2, Input Data Preparation; 3.3.1, Data Pre-processing; e 4.1, tabela de comparação dos modelos C, D e E. A citação está na p. física 22 e a tabela de comparação final (§4.1, Tabela 11) na p. física 24.
- **Attribution and limits:** Codex /root/code_tax. Comparação retrospectiva de modelos e de seus protocolos de preparo de dados. A rede com opinião pública usa quatro trimestres consecutivos de dados passados e tem 2.736 amostras elegíveis. A floresta usa o trimestre precedente e tem 3.492. A tabela de comparação final da seção 4.1 (Tabela 11) compara os dois RMSEs, 24,25 e 96,54, com redução reportada de 74,88%.

> the experiments in this section use features of the previous quarter to forecast the current quarter's revenues.

<a id="evd-0262"></a>
### EVD-0262 — Stream Processing Framework for Ensuring Data Integrity across High-Velocity Financial Data Pipelines

- **Origin:** `5ea89546-7bc5-48bd-a840-14260a9db4f1/FND-0001`.
- **Source:** [inspected source](https://www.ijlrp.com/papers/2025/3/1574.pdf#page=16). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §III.A Research Design, p. 9; seção de resultados, pp. 15–16; Description of Key Findings, pp. 16–17
- **Attribution and limits:** Codex /root/code_payments. Proposta de processamento de fluxos com avaliação quantitativa alegada e documentação incompleta dos casos. As pp. 15–16 relatam 93% para a estrutura e cerca de 80% para a comparação. Description of Key Findings, nas pp. 16–17, relata 92% contra cerca de 75%, valores repetidos na descrição do gráfico seguinte. O texto não vincula os pares a casos ou execuções que permitam identificar a diferença.

> anomaly detection accuracy within financial transactions reached 92%

<a id="evd-0265"></a>
### EVD-0265 — A Survey of Data-Intensive Scientific Workflow Management

- **Origin:** `d2d32ed6-7cfa-4447-96f2-da9e4e02d9f3/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/281567236_A_Survey_of_Data-Intensive_Scientific_Workflow_Management). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.2.5 Chiron, p. 33 no manuscrito autoral, parágrafo sobre blocking e pipeline
- **Attribution and limits:** Codex /root/code_payments. Revisão de arquitetura de fluxos científicos e de sistemas com paralelismo. A descrição do Chiron distingue políticas blocking e pipeline. Se B consome dados gerados por A, a primeira aguarda toda a saída de A e a segunda permite iniciar B quando alguns de seus blocos de entrada estiverem prontos.

> With the pipeline policy, B can start as soon as some of its input data chunks are ready.

<a id="evd-0266"></a>
### EVD-0266 — Toward a verified relational database management system

- **Origin:** `d2d32ed6-7cfa-4447-96f2-da9e4e02d9f3/FND-0002`.
- **Source:** [inspected source](https://dash.harvard.edu/bitstreams/7312037c-7396-6bd4-e053-0100007fdf3b/download#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 1 Motivation, primeira página do artigo, segunda página física da cópia DASH; seção de conclusão e trabalho futuro.
- **Attribution and limits:** Codex /root/code_tax. Formalização, implementação e prova de correção de um sistema gerenciador de banco de dados. As consultas de um subconjunto de SQL são interpretadas no modelo relacional formalizado em Coq, e o armazenamento em memória pode ser serializado em disco. A introdução explicita ausência de ACID para armazenamento persistente concorrente, e a conclusão trata concorrência, atomicidade, isolamento e armazenamento tolerante a falhas como objetivos posteriores.

> subset of SQL, over an in-memory relational store that can be [de]serialized to disk.

<a id="evd-0268"></a>
### EVD-0268 — A Brief Discussion on the Application of Financial Software in Higher Education Institutions

- **Origin:** `b090d9d6-8ea4-49da-beb1-b77723b5c59b/FND-0002`.
- **Source:** [inspected source](https://www.researchgate.net/publication/385922796_A_Brief_Discussion_on_the_Application_of_Financial_Software_in_Higher_Education_Institutions). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 2.8 Enhanced Financial Review Efficiency, p. impressa 162.
- **Attribution and limits:** Codex /root/code_tax. Descrição de fluxo e vantagens propostas, sem teste operacional de reaproveitamento de decisões. A seção 2.8 descreve revisão financeira inicial, nós seguintes e apresentação após todas as aprovações para verificação financeira. Nesse ponto, a equipe pode ajustar valores ou devolver o documento. O texto também descreve envio de dados ao sistema financeiro para gerar comprovantes.

> financial personnel can modify amounts (approve) or return documents to previous stages or to the reimbursees.

<a id="evd-0273"></a>
### EVD-0273 — Design Of Accounting Information System for Transaction Management and Financial Reports at the Medan Pratama Haji Clinic

- **Origin:** `a6a8e376-593b-4982-93d6-de4530fa7692/FND-0001`.
- **Source:** [inspected source](https://jurnal.devitara.or.id/index.php/komputer/article/download/310/244/1080#page=5). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** Results and Discussion, Database Design, Figura 4 e explicação itens 1–3, p. 23 (PDF p. 5)
- **Attribution and limits:** Codex /root/code_payments. Daeli, Lumbanbatu e Naibaho, PASCAL 3(1), pp. 19–26, versão editorial As Figuras 1–3 descrevem revisão do relatório pela gestão e gravação do estado. Na Figura 4, as relações de usuários com registros de entrada e saída identificam o autor do registro e da exclusão, e tbl_story liga um usuário a múltiplos registros de atividade.

> The username and deleted_by fields indicate the identity of the user recording and deleting the data.

<a id="evd-0274"></a>
### EVD-0274 — From Public Policy to Materiality: Non-Financial Reporting, Shareholder Engagement, & the Rule 14a-8 Ordinary Business Exception

- **Origin:** `a6a8e376-593b-4982-93d6-de4530fa7692/FND-0002`.
- **Source:** [inspected source](https://clsbluesky.law.columbia.edu/2019/11/12/how-sec-rule-14a-8-and-the-ordinary-business-exception-impede-esg-disclosure-reform/). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Artigo, seção I e sumário da seção III; exposição da autora, terceiro motivo da lista sobre reforma de disclosure.
- **Attribution and limits:** Codex /root/code_tax. Discussão jurídica com exemplos e proposta de reforma, apoiada na exposição da autora vinculada ao artigo. A introdução usa propostas climáticas aprovadas como exemplo de demanda. Na exposição autoral do artigo, Harper Ho argumenta que pedir formatos precisos pode enfrentar a objeção histórica de microgestão e discute a dificuldade resultante para comparabilidade e padronização.

> a poor tool for improving the comparability and standardization of ESG reporting.

<a id="evd-0275"></a>
### EVD-0275 — Formal Verification of Autonomous System Software

- **Origin:** `4e5709e1-f4cb-4da0-b886-dcfaa0a7db84/FND-0001`.
- **Source:** [inspected source](https://ijeret.org/index.php/ijeret/article/download/266/253#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.2 Performance Metrics, Tabela 1 e Figura 5, p. 101 (PDF p. 7), e explicação na p. 102 (PDF p. 8)
- **Attribution and limits:** Codex /root/code_payments. Anasuri, Formal Verification of Autonomous System Software, edição IJERET 3(1) identificada pelo DOI A Tabela 1/Figura 5 apresenta percentuais. O texto explica 12 s contra um máximo assumido de 60 s, cerca de 1,2 milhão de estados contra limite hipotético de 5 milhões, 200 MB contra limite assumido de 1.000 MB e quatro autômatos contra máximo estimado de dez.

> The verification time was 12 seconds, which comprised 20 percent of the benchmark maximum value (assumed at 60 seconds).

<a id="evd-0276"></a>
### EVD-0276 — Towards A Formal And Scalable Approach For Quantifying Software Reliability At Early Development Stages

- **Origin:** `4e5709e1-f4cb-4da0-b886-dcfaa0a7db84/FND-0002`.
- **Source:** [inspected source](https://api.drum.lib.umd.edu/server/api/core/bitstreams/2a77cdda-9e6c-4d69-962b-4212ec70c2f2/content). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 5.4.3 Operational Profile, p. impressa 111–112; seção 6.3, achados 6-5 e 6-7.
- **Attribution and limits:** Codex /root/code_tax. Formalização de método e dois casos de aplicação a especificações. A seção 5.4.3 assume probabilidades de ocorrência coletadas para as causas presentes nas entradas relevantes para falhas. Os dois casos do capítulo 6 estudam viabilidade e escala em documentos de requisitos, enquanto os achados 6-5 e 6-7 registram erros de interpretação manual e repetibilidade não garantida.

> this study assumes that the associated OP has already been collected

<a id="evd-0277"></a>
### EVD-0277 — Achieving High Availability and Performance in Financial Transaction Processing

- **Origin:** `a0c4dcc2-2f77-4753-b2aa-6b4cd0b15809/FND-0001`.
- **Source:** [inspected source](https://www.researchgate.net/publication/396213202_Achieving_High_Availability_and_Performance_in_Financial_Transaction_Processing). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 154, 4. Experimental Setup and Simulation; p. 157, Statistical Analysis / Performance Evaluation
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Proposta metodológica e tabelas comparativas com proveniência experimental não estabelecida Experimental Setup and Simulation descreve um ambiente a desenvolver, p. 154. Statistical Analysis apresenta vazão e latência por arquitetura, a partir da p. 157. Nas passagens consultadas, não aparece uma ligação rastreável entre cada valor e execuções identificadas.

> An experimental setup will be developed to simulate financial

<a id="evd-0278"></a>
### EVD-0278 — AI-Based Revenue Leakage Detection Models Using Transaction-Level Financial Data: A Review

- **Origin:** `a0c4dcc2-2f77-4753-b2aa-6b4cd0b15809/FND-0002`.
- **Source:** [inspected source](https://ijsir.org/index.php/IJSIR/article/download/77/75#page=16). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Methodology, Population and Unit of Analysis, pp. 51–52 (PDF pp. 15–16), e Findings, Tabelas 1, 7–8, pp. 54 e 59 (PDF pp. 18 e 23)
- **Attribution and limits:** Codex /root/code_payments. Fardous, AI-Based Revenue Leakage Detection Models Using Transaction-Level Financial Data: A Review, edição publicada em fevereiro de 2026 A metodologia declara registros individuais como unidade principal e descreve extratos de faturamento, pagamentos e sublivros. A Tabela 1 enumera 210 profissionais por função e setor, e as Tabelas 7–8 reportam a regressão de construtos, com R² = 0,62 e n = 210 na tabela de coeficientes.

> primary unit of analysis is the individual transaction record, defined at the most granular level available

<a id="evd-0279"></a>
### EVD-0279 — A Systematic Review of AI-Assisted Code Generation in Regulated Software Environments: Reliability, Governance, and Compliance Implications

- **Origin:** `458b5142-b9d2-4740-b337-01c5d4b67a11/FND-0001`.
- **Source:** [inspected source](https://imcra-az.org/uploads/public_files/2026-10/91-05-sei-imcra.pdf#page=12). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §9.3 Reading the frame, p. 12, com §§3.6 Extraction and synthesis e 3.7 Reproducibility, p. 5
- **Attribution and limits:** Codex /root/code_payments. Ozowara, SEI 9(10), versão editorial de outubro de 2026 O §9.3 qualifica como instrumento de síntese o quadro de cinco camadas, incluindo eficácia da revisão e prestação de contas. Os §§3.6–3.7 marcam a unidade de análise na extração, explicam a ausência de agregação quantitativa e omitem a contagem de triagem.

> GCAF is a synthesis instrument derived from the reviewed evidence, not an evaluated artefact.

<a id="evd-0280"></a>
### EVD-0280 — INTERNAL CONTROL SYSTEMS AND FINANCIAL GOVERNANCE OF NAIROBI CITY COUNTY, KENYA

- **Origin:** `c8c5c9f6-9db5-4521-ab83-021da6c8d60f/FND-0001`.
- **Source:** [inspected source](https://ajoeijournal.org/sys/index.php/ajoei/article/download/985/1125/2870#page=15). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Multiple Regression Analysis, Tables 4 Model Summary e 5 Analysis of Variance, p. 102 (PDF p. 15)
- **Attribution and limits:** Codex /root/code_payments. Billow e Musau, Internal Control Systems and Financial Governance of Nairobi City County, Kenya, edição publicada A Tabela 4 informa R² = 0,808 e R² ajustado = 0,785. Para o mesmo Modelo 1, a Tabela 5 traz 101,264 de soma de quadrados da regressão, 152,465 no total e 86/91 graus de liberdade de resíduo/total. No modelo declarado com intercepto, esses números implicam R² = 101,264 / 152,465 ≈ 0,664 e R² ajustado ≈ 0,645.

> Table 4 presented findings reveal 0.785 (78.5%) adjusted r-squared value

<a id="evd-0281"></a>
### EVD-0281 — AI-Driven Automation of Fraud Detection in Real-Time Financial Software

- **Origin:** `9dfa4c0a-701d-4c85-a1a5-132c24503ce9/FND-0001`.
- **Source:** [inspected source](https://jisem-journal.com/index.php/journal/article/download/14047/6690/25068#page=14). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 108, §6.2 Governance-by-Design; p. 109, Tabela 5
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão narrativa com modelo de arquitetura e governança A §6.2 organiza a governança em serviços com funções distintas de pontuação, verificação de conformidade e autorização de decisão. A Tabela 5 descreve impactos esperados por camada.

> individual services manage risk scoring, compliance validation, and decision authorization independently yet cohesively

<a id="evd-0282"></a>
### EVD-0282 — AI-Enhanced API Reliability Testing for Digital Banking: Improving Accuracy, Resilience, and Integrity in Financial Transaction Processing

- **Origin:** `9dfa4c0a-701d-4c85-a1a5-132c24503ce9/FND-0002`.
- **Source:** [inspected source](https://ijetcsit.org/index.php/ijetcsit/article/download/742/675#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.1 Dataset Simulation and Feature Engineering, p. 137 (PDF p. 2), §4.3 Python Implementation of the Predictive Ensemble, p. 138 (PDF p. 3), e §5/Figura 1, p. 139 (PDF p. 4)
- **Attribution and limits:** Codex /root/code_payments. Gunda, AI-Enhanced API Reliability Testing for Digital Banking, versão publicada Em §§4.1 e 4.3, os registros são simulados e o indicador de defeito é uma função determinística de três variáveis ainda incluídas nas entradas do treino e teste. A Figura 1 compara seis arquiteturas e dá o maior valor ao BERT entre as exibidas. O F1 de 0,94 do ensemble aparece em prosa, sem linha correspondente na figura.

> The empirical evaluation is based on a synthetic dataset designed to mirror the PC1 defect dataset and modern banking telemetry

<a id="evd-0283"></a>
### EVD-0283 — Architecting Event-Driven Banking Systems For Real-Time Financial Transaction Processing

- **Origin:** `9dfa4c0a-701d-4c85-a1a5-132c24503ce9/FND-0003`.
- **Source:** [inspected source](https://www.svedbergopen.com/index.php/ijaiml/article/download/529/410/1020#page=2). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Gurramula, resumo e seção 1, pp. 910–911, e conclusão p. 918; Chirukuri, seções de reconciliação e conclusão.
- **Attribution and limits:** Codex /root/code_tax. Síntese e confronto de atribuição de métricas com o estudo primário citado. O resumo e a conclusão de 2026 relatam liquidação abaixo de cinco segundos e zero eventos de pagamento duplicados em janelas monitoradas. A introdução atribui os benchmarks de vazão e latência a Chirukuri (2025) e padrões de aplicação a Deshpande (2025). No caso de Chirukuri, os trechos examinados descrevem arquitetura de reconciliação, sem localizar os mesmos números ou contagem de observações.

> supplied the throughput and latency benchmarks cited throughout this paper.

<a id="evd-0284"></a>
### EVD-0284 — A SYSTEMATIC APPROACH TO FORMAL VERIFICATION AND VALIDATION OF EMBEDDED SYSTEMS: ENHANCING RELIABILITY AND SAFETY

- **Origin:** `8d55a868-60de-4d73-a90f-87f1fc231bc3/FND-0001`.
- **Source:** [inspected source](https://kjmr.com.pk/kjmr/article/download/353/450#page=11). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.2.3, pp. 174–175, Tabelas 5.1–5.2 e interpretação de P1
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo de modelagem e verificação de propriedades de sistema embarcado A Tabela 5.1 descreve P1 como máximo de cinco unidades de tempo para leitura. Na p. 175, a Tabela 5.2 mostra P1 satisfeita na forma E[F …]. O manual PRISM define E como existência de caminho e F como alcance futuro.

> The correctness of the system depends on the aspect that the system will not exceed five time units in reading the card's information.

<a id="evd-0285"></a>
### EVD-0285 — AI-driven predictive testing: Enhancing software reliability in high-stakes financial systems

- **Origin:** `8d55a868-60de-4d73-a90f-87f1fc231bc3/FND-0002`.
- **Source:** [inspected source](https://wjarr.com/sites/default/files/fulltext_pdf/WJARR-2025-1451.pdf#page=6). Accessed 2026-12-13. **Reading:** `full_text_reviewed`.
- **Locator:** §5.1 High-Frequency Trading Platforms, p. 3796 (PDF p. 6), e Table 2 Performance Improvements from Predictive Testing in Finance, p. 3797 (PDF p. 7)
- **Attribution and limits:** Codex /root/code_payments. Palanisamy, AI-driven predictive testing, edição publicada em WJARR 26(1) O §5.1 atribui a sistemas de trading um ensaio com mais de 10.000 cenários sintéticos e diz que a acurácia de predição de desempenho foi 84%. A Tabela 2 registra o mesmo 84 em Algorithm Performance Prediction, na coluna Improvement (%).

> these simulations have shown 84% accuracy in predicting algorithmic performance under volatile market conditions

<a id="evd-0286"></a>
### EVD-0286 — The Consequences of Information Technology Control Weaknesses on Management Information Systems: The Case of Sarbanes–Oxley Internal Control Reports1

- **Origin:** `f5655443-fa8e-4bcd-aa89-cbfae9e64dde/FND-0001`.
- **Source:** [inspected source](https://www.ucipfg.com/Repositorio/MATI/MATI-10/BLOQUE-ACADEMICO/Unidad-04/lecturas/complementario/1.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 186, nota 8; p. 187, Research Models e definição de MFERROR
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Estudo observacional de fragilidades de controles de TI e erro de previsão gerencial A nota 8 na p. 186 explica que uma ameaça potencial ao dado, registrada como problema de acesso, não levou a codificação como problema de integridade quando o dado afetado não foi relatado.

> actual problem with data integrity was not reported by Dana, the firm is not coded as having a data integrity problem.

<a id="evd-0287"></a>
### EVD-0287 — Optimizing Internal Control Systems through Blockchain-Based Financial Reporting: Opportunities and Risks

- **Origin:** `f5655443-fa8e-4bcd-aa89-cbfae9e64dde/FND-0002`.
- **Source:** [inspected source](https://www.mdpi.com/2076-3417/13/6/3437). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** IJMOR, seção de exemplos de auditoria, e ref. 8; Assiri e Humayun, seções 4.3 e 5 Conclusions and Future Work.
- **Attribution and limits:** Codex /root/code_tax. Revisão narrativa com PRISMA proposto e confronto documental com o artigo citado. A seção de oportunidades em IJMOR cita Assiri e Humayun (2023) ao discutir experimentos de Deloitte e EY, tempo e precisão da auditoria financeira. A fonte citada descreve um estudo de caso de SSFTA voltado à auditoria de software, avaliado por questionário de especialistas, sem identificar essas firmas como instalações do modelo.

> The questionnaire was created to collect experts’ opinions on SSFTA

<a id="evd-0288"></a>
### EVD-0288 — FUNCTIONAL PROGRAMMING AND SOFTWARE RELIABILITY

- **Origin:** `2777358e-464a-4d9d-afb3-208d45df944d/FND-0001`.
- **Source:** [inspected source](https://mcs.beu.edu.az/server/api/articles/download/functional-programming-and-software-reliability_4WMWo_05_03_2026.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4.2 Fault Tolerance and Recovery, pp. 201–202 (PDF pp. 6–7), com §4.1 sobre estado explícito e §5.1 sobre determinismo
- **Attribution and limits:** Codex /root/code_payments. Hajiyeva, Functional Programming and Software Reliability, versão editorial 9(2) O §4.2 chama de idempotência reproduzir o resultado de uma computação com a mesma entrada. No sentido matemático de reaplicação a um resultado, o exemplo conceitual f(x) = x + 1 é determinístico e produz f(f(x)) = x + 2, diferente de f(x).

> a failed computation can simply be retried with the same input to reproduce the same result that is a property known as idempotence.

<a id="evd-0290"></a>
### EVD-0290 — Design of an Intelligent Cross-Layer Risk-Adaptive Zero-Knowledge Permissioned Blockchain Framework for Secure Intelligent Financial Transaction Processing

- **Origin:** `ae1c4e51-95ba-4f15-b521-50cf3be71f86/FND-0001`.
- **Source:** [inspected source](https://jidmis.org/index.php/jidmis/article/download/1973/838/3623#page=26). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 148, síntese dos resultados; pp. 152–153, Data Availability Statement
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Avaliação arquitetural com métricas de detecção e protocolo reportadas separadamente A síntese de p. 148 associa as métricas de classificação a PaySim e lista vazão, latência e finalidade entre resultados da camada blockchain. A declaração de dados identifica PaySim sintético e outros conjuntos públicos de referência.

> only publically accessible study repositories and benchmark databases were utilized.

<a id="evd-0292"></a>
### EVD-0292 — Enhancement of Cloud Based Financial Service: Security, Compliance and Transaction Processing

- **Origin:** `3656d0c0-614a-48db-ad60-64689174e308/FND-0001`.
- **Source:** [inspected source](https://iiardjournals.org/get/IJCSMT/VOL.%2012%20NO.%203%202026/ENHANCEMENT%20OF%20CLOUD%20BASED%2074-84.pdf#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 82, §4.6.4 Sample Test Cases, Tabela 6.4, linha TC003
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Artigo de protótipo com tabela de casos de teste de amostra A Tabela 6.4 registra TC003 como Pass e descreve saldo atualizado e transação registrada. A linha não expõe os valores que deveriam resultar em cada uma das duas contas.

> Balance updated, transaction recorded

<a id="evd-0295"></a>
### EVD-0295 — Integrity, internal control and security in information systems : connecting governance and technology : IFIP TC11/WG11.5 Fourth Working Conference on Integrity and Internal Control in Information Systems, November 15-16, 2001, Brussels, Belgium

- **Origin:** `d3efca01-3f57-4836-86ab-e042f700d14c/FND-0002`.
- **Source:** [inspected source](https://people.cs.rutgers.edu/~minsky/papers/IFIP01.pdf#page=14). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §4 Establishing Accounting Principles as Laws of a Financial Enterprise, parágrafo Discussion imediatamente antes de §5, manuscrito PDF p. 14
- **Attribution and limits:** Codex /root/code_payments. Naftaly H. Minsky, Establishing Accounting Principles as Invariants of Financial Systems, manuscrito autoral de 28 de março de 2001, capítulo da coletânea registrada O §4 descreve, em um caso ilustrativo, o decremento do saldo no envio e o incremento no recebimento de uma mensagem. A discussão ao final da seção declara que essa formulação não leva em conta falhas de comunicação e deixa tolerância a falhas fora do trabalho.

> it does not take into account possible faults of the system, such as communication failures.

<a id="evd-0297"></a>
### EVD-0297 — INFORMATION TECHNOLOGY AND UTILIZATION OF FINANCIAL INFORMATION SYSTEMS ON THE EFFECTIVENESS OF ACCOUNTING INFORMATION SYSTEMS IN COOPERATIVES

- **Origin:** `09d80e23-48a9-4ce4-9249-2e4a863f205f/FND-0001`.
- **Source:** [inspected source](https://journal.unpas.ac.id/index.php/jees/article/download/5407/2459#page=15). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Definição operacional, p. 126, teste do instrumento, p. 127, e tabela 8 Coefficient of Determination Results, p. 132.
- **Attribution and limits:** Codex /root/code_tax. Regressão múltipla de pesquisa quantitativa por questionários. A tabela 8 registra R = 0,806, R² = 0,650 e R² ajustado = 0,641 para duas variáveis explicativas em uma amostra de 80 gestores e trabalhadores da área financeira. O desfecho de efetividade é operacionalizado na pesquisa por itens de questionário, e sua definição menciona satisfação com o uso da informação.

> is 0.806 while the coefficient of determination is 0.650

<a id="evd-0298"></a>
### EVD-0298 — Research on Building and Optimizing Software Testing Asset Library for Financial Scenarios

- **Origin:** `f47fc2af-d3ce-4761-bb09-f20cca66928d/FND-0001`.
- **Source:** [inspected source](https://scholar-press.com/uploads/papers/D0auhhbXnaTyP6rOAudIgRJRGZEhDqEBUJ4jA5vQ.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. impressa 176 (física 8), discussão dos indicadores e Figura 3
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Avaliação retrospectiva de processo de testes por TOPSIS e pesos de entropia A avaliação TOPSIS trata o número médio de defeitos como indicador positivo e inverte a escala de indicadores como duração e recursos. A Figura 3 resume a evolução do escore agregado.

> For positive indicators such as the average number of defects

<a id="evd-0300"></a>
### EVD-0300 — Innovative disruption in financial technology and payment systems

- **Origin:** `975021ba-e8e4-405b-bc54-2d74b5d8b87d/FND-0001`.
- **Source:** [inspected source](https://goodwoodpub.com/index.php/ijfam/article/download/3133/1291/22152#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §3.2 Inclusion Criteria, p. 293 (PDF p. 5), §3.7 Search Process e §3.8 Article Selection Strategy, p. 294 (PDF p. 6)
- **Attribution and limits:** Codex /root/code_payments. Chatterjee, Innovative disruption in financial technology and payment systems, versão editorial de 2025 Os §§3.1–3.2 especificam busca e critério de inclusão de 2010 a 2024. O §3.7 e o resumo apontam estudos de 2014 a 2019. A relação dos dois recortes com os 153 artigos selecionados não fica descrita nos trechos do método.

> Articles from 2014 to 2019 were included to capture the developmental phase of fintech

<a id="evd-0301"></a>
### EVD-0301 — Microservices Architecture in Financial Services: Enabling Real-Time Transaction Processing and Enhanced Scalability

- **Origin:** `bd02d522-c765-4a10-bbe0-d80fe6520505/FND-0001`.
- **Source:** [inspected source](https://eajournals.org/ejcsit/wp-content/uploads/sites/21/2025/05/Microservices-Architecture.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 152, parágrafo sobre integração com redes de pagamento
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão narrativa de arquitetura de microsserviços e integração financeira Na passagem sobre redes de pagamento, a revisão apresenta formato da mensagem, compatibilidade do protocolo, alinhamento temporal da liquidação e conciliação como dimensões da integração.

> message format standardization, protocol compatibility, settlement timing alignment, and reconciliation processes

<a id="evd-0302"></a>
### EVD-0302 — Data-Driven Internal Controls and Budget Governance for Small Businesses and Nonprofit Institutions: A Practical Model for Audit Readiness and Financial Resilience

- **Origin:** `eaa8cf5b-8c5f-419a-841e-07e8316eb3de/FND-0001`.
- **Source:** [inspected source](https://www.irejournals.com/formatedpaper/1719493.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** §5.2 Digital Three-Way Matching implementation e §5.3 Electronic Payment-Voucher System, pp. 356–357 (PDF pp. 6–7)
- **Attribution and limits:** Codex /root/code_payments. Yelduora et al., Data-Driven Internal Controls and Budget Governance, versão editorial de julho de 2026 O §5.2 testa quantidade faturada ≤ quantidade recebida ≤ quantidade pedida e preço unitário faturado igual ao preço do pedido. O §5.3 aciona a geração de um pacote de comprovante e descreve a posterior certificação digital por quem libera recursos.

> The system will automatically generate a digital Payment Voucher once the 3-way match is validated.

<a id="evd-0303"></a>
### EVD-0303 — Design and Implementation of Internal Audit Information Platform System in Colleges and Universities

- **Origin:** `eaa8cf5b-8c5f-419a-841e-07e8316eb3de/FND-0002`.
- **Source:** [inspected source](https://www.sciencedirect.com/org/science/article/pii/S1040162825000230). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Abstract; seção de integração de campos de múltiplos sistemas; conclusão, parágrafo sobre os resultados experimentais.
- **Attribution and limits:** Codex /root/code_tax. Estudo de projeto e experimentos por campo e tarefa. O resumo diz acurácia de integração de 98,9%; a conclusão identifica o número do projeto orçamentário. O texto informa 95,4% de acurácia e 4,1% de omissões no campo de pagamento contratual, e a conclusão atribui 93,5% a detecção de risco em pedidos de compra.

> a data integration accuracy of 98.9% for the budget project number field.

**Source-location limit:** The original research notebook attributes the rate to the budget project number. The later evidence audit confirmed the article and the published 98.9% integration figure, but could not reopen the precise field-level passage. The attribution remains provisional.

<a id="evd-0304"></a>
### EVD-0304 — Accounting Information Systems [1st Australasian edition]

- **Origin:** `1cf68289-b961-4c67-9a08-5090ffc4b286/FND-0001`.
- **Source:** [inspected source](https://www.pearson.com/en-au/media/1027891/9781442542594_Accounting.pdf#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Capítulo 1 Accounting information systems: Theoretical foundation and overview, Table 1.1 Characteristics of useful information, p. 9 (PDF Pearson p. 8 e PDF institucional p. 30)
- **Attribution and limits:** Codex /root/code_payments. Romney et al., Accounting Information Systems, primeira edição australasiana, exemplar parcial de 2013 A Tabela 1.1 define verificabilidade como capacidade de pessoas independentes e conhecedoras produzirem a mesma informação. Em linhas separadas, completude trata omissões relevantes e validade trata processamento de transações e relatórios autorizados.

> Two independent, knowledgeable people can produce the same information.

<a id="evd-0305"></a>
### EVD-0305 — The Impact of Accounting Information Systems on Ensuring the Accuracy and Reliability of Financial

- **Origin:** `1cf68289-b961-4c67-9a08-5090ffc4b286/FND-0002`.
- **Source:** [inspected source](https://conf.zenithacademic.co.uk/index.php/zacsssh/article/download/29/16/25#page=8). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Research Population and Sample; Results of Hypothesis Testing, tabelas 6–7, p. física 8 para a passagem.
- **Attribution and limits:** Codex /root/code_tax. Pesquisa descritiva e teste t de uma amostra. A amostra planejada de 150 empregados de uma sede responde a itens Likert de cinco pontos. Na tabela 6, o teste t de uma amostra compara as respostas ao valor 3 e informa t de 34,16 com diferença de 1,29. A tabela 7 usa a mesma forma de teste, mas imprime Al-Rasheed em lugar de Al-Rafidain.

> a one-sample t-test was employed to compare the mean responses with the hypothetical value of 3.

<a id="evd-0307"></a>
### EVD-0307 — Development of Budget Management System Using Visual Basic .NET and MySQL Database: A Desktop Application for Personal Financial Tracking

- **Origin:** `bb054a54-37f6-4a61-b815-5be3c946273e/FND-0002`.
- **Source:** [inspected source](https://journal.msti-indonesia.com/index.php/jda/article/download/660/514#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 4.1, descrição dos botões Update e Delete p. 28 e testes p. 29, física 5–6.
- **Attribution and limits:** Codex /root/code_tax. Descrição de protótipo e relatório de testes unitários e funcionais. O artigo descreve a ação de atualizar detalhes sem trocar o identificador da transação e a ação de excluir a linha após confirmação. Reporta testes unitários de registro, alteração e exclusão com atualização da interface.

> allowing users to revise details without altering the transaction ID.

<a id="evd-0309"></a>
### EVD-0309 — Quantum Computing: Revolutionizing Cloud-Based Financial Transaction Processing

- **Origin:** `4291651e-6194-4a16-ba37-efe07e50bfa5/FND-0002`.
- **Source:** [inspected source](https://eajournals.org/bjms/wp-content/uploads/sites/21/2025/05/Quantum-Computing.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção Fraud Detection and Risk Management Systems e tabela 2, p. impressa 55, física 5.
- **Attribution and limits:** Codex /root/code_tax. Análise documental e comparação aritmética de porcentagens publicadas. A seção de detecção de fraude atribui à tabela 2 um ganho de 85% em alerta precoce. A linha da tabela imprime 15% para o sistema clássico, 85% para o quântico e fator de 5,67. O par equivale a uma diferença de 70 pontos percentuais e a aumento relativo de aproximadamente 466,7%.

> demonstrate an 85% improvement in early warning capability for fraudulent transactions

<a id="evd-0310"></a>
### EVD-0310 — Real-Time Revolution: The Evolution of Financial Transaction Processing Systems

- **Origin:** `317f3b2f-f34c-453b-88f8-2c7a20a2d61d/FND-0001`.
- **Source:** [inspected source](https://eajournals.org/ejcsit/wp-content/uploads/sites/21/2025/04/Real-Time-Revolution.pdf#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Technical Architecture and System Requirements, p. 89 (PDF p. 4), e Standardization Frameworks and Message Formats, p. 90 (PDF p. 5)
- **Attribution and limits:** Codex /root/code_payments. Mula, Real-Time Revolution, edição publicada em abril de 2025 Em Technical Architecture and System Requirements, o artigo agrupa validação, clearing, liquidação e notificação no intervalo de segundos. Na seção seguinte o mesmo artigo inclui liquidação líquida diferida. A descrição histórica do BIS distingue finalização da disponibilidade para o beneficiário e liquidação entre prestadores, com o segundo evento podendo ser diferido.

> transactions through multiple stages—validation, clearing, settlement, and notification—in seconds rather than hours or days

<a id="evd-0311"></a>
### EVD-0311 — Beyond Traditional Audits: The Implications of Information Technology on Auditing

- **Origin:** `11b970be-fea1-4130-bc97-c20d89c59f54/FND-0001`.
- **Source:** [inspected source](https://expert.taylors.edu.my/file/rems/publication/112685_16658_1.pdf#page=7). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 12.4 High Quality Audit Documentation, lista de atributos, e seções 13–14, p. física 7 para a citação.
- **Attribution and limits:** Codex /root/code_tax. Discussão bibliográfica e de práticas de auditoria, com exemplos de ferramentas. A seção 12.4 apresenta como benefício analisar todos os arquivos do período de auditoria. As seções de documentação e conclusão discutem separadamente evidência obtida e sua relação com a opinião do auditor.

> Audit 100% of data files. CAATs can analyze entire data for audit period and report thereon

<a id="evd-0312"></a>
### EVD-0312 — An Analysis o f Factors Affecting Reliability of Financial Report

- **Origin:** `fe6d6785-be92-4946-9c66-b26b873e9b96/FND-0001`.
- **Source:** [inspected source](https://buscompress.com/uploads/3/4/9/8/34980536/riber6-2_29k17-046_375-392.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** p. 380, definição da variável; p. 381, Tabela 1; p. 382, Reliability of Financial Report
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Regressão observacional com índice de conservadorismo como variável dependente As pp. 380–382 definem confiabilidade por accrual não operacional dividido pelos ativos totais. O artigo usa esse índice no modelo de fatores de governança.

> Dependent variable is proxied by conservatism index

<a id="evd-0313"></a>
### EVD-0313 — DESIGN OF ACCOUNTING INFORMATION SYSTEM SALES

- **Origin:** `fe6d6785-be92-4946-9c66-b26b873e9b96/FND-0002`.
- **Source:** [inspected source](https://repo.uum.edu.my/13636/1/135.pdf#page=5). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Context Diagram e Data Flow Diagram, Figuras 2–3, p. 139 de anais (PDF p. 5)
- **Attribution and limits:** Codex /root/code_payments. Firdaus, Design of Accounting Information System Sales, versão dos anais ICOCI 2011 As Figuras 2–3 apresentam aceitação de pedido, processo de faturamento após pagamento e criação de relatórios. A descrição encaminha dados da fatura integral para contabilidade, que prepara diário geral, razão e relatório de vendas.

> the process of report creation is the process of making general journal, ledger and sales reports.

<a id="evd-0315"></a>
### EVD-0315 — Reformulating software engineering as a search problem

- **Origin:** `a34aba2f-919e-4768-b740-a30fe75f11dc/FND-0001`.
- **Source:** [inspected source](https://bura.brunel.ac.uk/bitstream/2438/328/1/Reformulating%202003.pdf#page=1). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Manuscrito Brunel, §2.5 The Use of Metaheuristic Algorithms e §3.1 Testing
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Revisão de técnicas e aplicações de busca em engenharia de software As §§2.5 e 3.1 distinguem formulação da busca, representação dos candidatos e critério de adequação. A §3.1 descreve como cobertura de código ou de especificação pode compor a função objetivo.

> This coverage can be measured and incorporated into an objective function.

<a id="evd-0316"></a>
### EVD-0316 — Lifelong verification of software systems

- **Origin:** `a34aba2f-919e-4768-b740-a30fe75f11dc/FND-0002`.
- **Source:** [inspected source](https://www.um.edu.mt/library/oar/bitstream/123456789/27918/3/Lifelong_verification_of_software_systems_2014.pdf#page=4). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção III, parágrafo sobre desafios de migrar especificações, p. física 4.
- **Attribution and limits:** Codex /root/code_tax. Proposta metodológica, discussão de projetos anteriores e exemplo financeiro. A seção III ilustra um teste com um valor de US$ 1 que um engenheiro escolheu para representar hipoteticamente US$ 0,01 a US$ 999,99. O texto propõe registrar a escolha como parte da suíte para que o monitor possa considerar o domínio pretendido.

> such choices should be documented as part of the test suite

<a id="evd-0319"></a>
### EVD-0319 — Standardizing Compliance Practices across AML, ESG, and Transaction Monitoring for Financial Institutions

- **Origin:** `ced8e23d-ae7a-4027-8ede-65518701a0a7/FND-0001`.
- **Source:** [inspected source](https://www.multidisciplinaryfrontiers.com/uploads/archives/20250711144227_FMR-2025-1-229.1.pdf#page=9). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Seção 2.4 Case Studies and Comparative Analysis, caso do banco varejista, p. impressa 83 (p. física 9).
- **Attribution and limits:** Codex /root/code_tax. Quadro conceitual e comparação descritiva de casos. O caso anonimizado de banco varejista do Sudeste Asiático relata queda de 38% em transações sinalizadas que precisaram de escalonamento, e atribui a mudança a regras integradas. O trecho não informa contagem de eventos realmente irregulares ou de perdas de detecção.

> The number of flagged transactions requiring escalation fell by 38%,

<a id="evd-0320"></a>
### EVD-0320 — FinTech AND Blockchain in Accounting Information Systems: Implications for Financial Risk Management AND Auditability

- **Origin:** `ab855df9-9263-4c92-93fa-e7edf0e6aec7/FND-0001`.
- **Source:** [inspected source](https://media.neliti.com/media/publications/718860-fintech-and-blockchain-in-accounting-inf-999e063b.pdf#page=6). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Tufael, p. impressa 145, física 6, parágrafo da concordância; referência 19; Haque e Akter, Abstract e Methods.
- **Attribution and limits:** Codex /root/code_tax. Revisão narrativa e reconciliação de citação com estudo primário. O artigo reporta aproximadamente 90% de concordância entre revisores independentes e cita a referência 19. Essa referência, de Haque e Akter, descreve respostas de 257 profissionais sobre adoção e desempenho percebido de sistemas de alerta e colaboração. Os métodos examinados não descrevem processo de classificação com acordo entre revisores.

> achieved about 90 percent agreement on their findings

<a id="evd-0322"></a>
### EVD-0322 — Toward Gamification and Crowdsourcing of Software Verification

- **Origin:** `e0d2acfc-3387-4422-950f-db5e7bcad830/FND-0001`.
- **Source:** [inspected source](https://escholarship.org/content/qt6ng0q1n8/qt6ng0q1n8.pdf#page=70). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Capítulo 4, §4.3 Evaluation, Guidance from the Game, Constant/Variable substitution, página impressa 55, página 70 do PDF.
- **Attribution and limits:** Codex /root/academic, reviewed by Codex /root. Dissertação UC San Diego (2018), estudo de uso de FLOWGAME, seis especialistas e seis não especialistas. Na avaliação de FLOWGAME foram observados quatro de doze casos em que os participantes propuseram candidatos com a estrutura do invariante esperado, mas trocavam uma variável por uma constante ajustada aos traços apresentados. No nível ilustrativo, n aparecia sempre como 4 e houve candidatos x+y=4 em lugar de x+y=n.

> In 4 of the 12 cases we observed players entering the correct invariant modulo overfitted constants substituted for a variable.

<a id="evd-0323"></a>
### EVD-0323 — Software Verification for Programmable Logic Controllers

- **Origin:** `e0d2acfc-3387-4422-950f-db5e7bcad830/FND-0002`.
- **Source:** [inspected source](https://macau.uni-kiel.de/servlets/MCRFileNodeServlet/dissertation_derivate_00000726/d726.pdf). Accessed 2026-12-13. **Reading:** `partial_text`.
- **Locator:** Capítulo 4, seção 4.2.5, Our Models, parágrafo do ciclo implícito; seção 4.2.2, Scan Cycles, para a distinção de escopo.
- **Attribution and limits:** Codex /root/code_tax. Limite declarado do modelo formal de IL e SFC, descrito por seu autor. Na seção 4.2.5, Huuck usa o ciclo implícito nas duas semânticas de base, IL e SFC. O texto permite raciocinar sobre o ciclo atual e ciclos futuros, e deixa indeterminada a duração de um ciclo ou conjunto de instruções. A seção 4.2.2 já distingue a representação explícita da duração dessa abstração.

> For both semantics, IL and SFCs, we use an implicit scan cycle approach.

## Input sessions

Use these pinned manifests and notebooks to resolve a consideration's original
session and finding identifier. Earlier campaign administration remains in Git
history.

### Session `60ae7dd3-c56f-4aa7-a6ac-23796248a017`

[manifest.json](catalog/snapshots/ca6ea99f27f36fef1141c87ec08c4780839e39801deed47e32fca0d181dc303f.gz) · [findings.md](catalog/snapshots/0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75.gz)

- Input SHA-256 markers: `manifest.json`: `ca6ea99f27f36fef1141c87ec08c4780839e39801deed47e32fca0d181dc303f`; `findings.md`: `0cbffa5362e5a0ad34df5b57c1cb6f7d714971db36538241b262641f308ffe75`.

### Session `bf4b60b9-dd02-476c-b256-9578112b0504`

[manifest.json](catalog/snapshots/d8b58fd959108f2a842774a48227d494bfa367f84fcbcc9f43af87bf5c341839.gz) · [findings.md](catalog/snapshots/1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749.gz)

- Input SHA-256 markers: `manifest.json`: `d8b58fd959108f2a842774a48227d494bfa367f84fcbcc9f43af87bf5c341839`; `findings.md`: `1bfaa83d9fae1633856a87d7df542de9cb107e6df9443c83474cfff90dac3749`.

### Session `daca28ad-8b5e-46b1-96e4-8e913490df2d`

[manifest.json](catalog/snapshots/4dd9ff6d3ad39fe558ec049fdf5d17ccf96e7a49cab63722b71ebcb4f06bcdeb.gz) · [findings.md](catalog/snapshots/d954f0784d826927ae12b7fd448b06983e3151a45ac2f289db4cbbf564b40a0d.gz)

- Input SHA-256 markers: `manifest.json`: `4dd9ff6d3ad39fe558ec049fdf5d17ccf96e7a49cab63722b71ebcb4f06bcdeb`; `findings.md`: `d954f0784d826927ae12b7fd448b06983e3151a45ac2f289db4cbbf564b40a0d`.

### Session `9148a915-1704-4412-988d-97b0882e6d3e`

[manifest.json](catalog/snapshots/2b05593cce412d952dbaeecc4df1f5ca10f1e2bf65d076da554f5abecc172058.gz) · [findings.md](catalog/snapshots/27c7260e942a13abfabd2727a71cea97163557ba88b7d0df73dd938911be96d6.gz)

- Input SHA-256 markers: `manifest.json`: `2b05593cce412d952dbaeecc4df1f5ca10f1e2bf65d076da554f5abecc172058`; `findings.md`: `27c7260e942a13abfabd2727a71cea97163557ba88b7d0df73dd938911be96d6`.

### Session `5d475f43-6408-4dc8-9985-6d3e4417cc05`

[manifest.json](catalog/snapshots/1a60422640622454ce43b393d6340bbef87d403da2688faf0319efd248bba0c8.gz) · [findings.md](catalog/snapshots/105788ac9b29ed80425aad086ec4e82ab4864205a9e3f56d8ce177876006d966.gz)

- Input SHA-256 markers: `manifest.json`: `1a60422640622454ce43b393d6340bbef87d403da2688faf0319efd248bba0c8`; `findings.md`: `105788ac9b29ed80425aad086ec4e82ab4864205a9e3f56d8ce177876006d966`.

### Session `5da3fe2d-3b7d-41c5-918c-f430290ed7e4`

[manifest.json](catalog/snapshots/057dff463b40e7e19826781743ed1d69c8f884107d9646cf8cafcc56e6b9104c.gz) · [findings.md](catalog/snapshots/7932b16ec23af65e2d9b2a8242348605e48c48e80ed5e98d3e929d887fe5767c.gz)

- Input SHA-256 markers: `manifest.json`: `057dff463b40e7e19826781743ed1d69c8f884107d9646cf8cafcc56e6b9104c`; `findings.md`: `7932b16ec23af65e2d9b2a8242348605e48c48e80ed5e98d3e929d887fe5767c`.

### Session `f0c88fb7-c48d-44f4-a8d8-d230bfabae5e`

[manifest.json](catalog/snapshots/3e5a3ef34af70b450ab780c25acf77fadc2a9a46ba795747365c0f0c7c64017a.gz) · [findings.md](catalog/snapshots/5d1bf6daef17203204a0d736722598165db94a7cce22955bcc6402888328618e.gz)

- Input SHA-256 markers: `manifest.json`: `3e5a3ef34af70b450ab780c25acf77fadc2a9a46ba795747365c0f0c7c64017a`; `findings.md`: `5d1bf6daef17203204a0d736722598165db94a7cce22955bcc6402888328618e`.

### Session `51f4eb29-9413-4641-ac94-4754707b87f3`

[manifest.json](catalog/snapshots/80d13a883acbad776eb69de135073b64ada6d2a319b6e3b9b5bc7f5553e255ef.gz) · [findings.md](catalog/snapshots/235811d207056f29728f9649aab5926dc6d9b482b7703ec51fd6a0e4e9812e38.gz)

- Input SHA-256 markers: `manifest.json`: `80d13a883acbad776eb69de135073b64ada6d2a319b6e3b9b5bc7f5553e255ef`; `findings.md`: `235811d207056f29728f9649aab5926dc6d9b482b7703ec51fd6a0e4e9812e38`.

### Session `5e21ba27-d751-498c-b987-903eac6ff76a`

[manifest.json](catalog/snapshots/d797daa6c2d7c68240a73516180d1ec6676e431be671d6b1d40217bfc4b05440.gz) · [findings.md](catalog/snapshots/d411bfbec7855e53209d167bbca536e4905b4e2d7b302964d256845c6c0297bc.gz)

- Input SHA-256 markers: `manifest.json`: `d797daa6c2d7c68240a73516180d1ec6676e431be671d6b1d40217bfc4b05440`; `findings.md`: `d411bfbec7855e53209d167bbca536e4905b4e2d7b302964d256845c6c0297bc`.

### Session `56206be7-2af0-44d1-aa42-00eed7e3e0a7`

[manifest.json](catalog/snapshots/0c0dfb16b50d1a045ef2edc6839f569ac2e58b0efeff2dad677bd753b6deef2e.gz) · [findings.md](catalog/snapshots/a21e0a59465a0db280babdd5d64ee73b7f136a227563e0809d8923e2a7ae4a38.gz)

- Input SHA-256 markers: `manifest.json`: `0c0dfb16b50d1a045ef2edc6839f569ac2e58b0efeff2dad677bd753b6deef2e`; `findings.md`: `a21e0a59465a0db280babdd5d64ee73b7f136a227563e0809d8923e2a7ae4a38`.

### Session `3de4abe4-4b71-47f9-b393-ec262a574f56`

[manifest.json](catalog/snapshots/2a187e03bfce69bae6bd7ff9694bb540b3b717527f1e78f1967c5bda38faf973.gz) · [findings.md](catalog/snapshots/e87483e91b8ea97afea3365e3c5086446126fcca8e5bdf12fc1c1f253cfaf617.gz)

- Input SHA-256 markers: `manifest.json`: `2a187e03bfce69bae6bd7ff9694bb540b3b717527f1e78f1967c5bda38faf973`; `findings.md`: `e87483e91b8ea97afea3365e3c5086446126fcca8e5bdf12fc1c1f253cfaf617`.

### Session `ff15fa6a-8470-42c0-82aa-3b245591d42c`

[manifest.json](catalog/snapshots/7695341d3104a13ece6eb08528875ab58987065210ebd83cb7fb508cf80c3074.gz) · [findings.md](catalog/snapshots/7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2.gz)

- Input SHA-256 markers: `manifest.json`: `7695341d3104a13ece6eb08528875ab58987065210ebd83cb7fb508cf80c3074`; `findings.md`: `7106126dd4ec259bb5a58208bea183818da88bcb871826f927f365b86674cef2`.

### Session `40ad861d-8b07-427b-8085-b39f0fc4a5e7`

[manifest.json](catalog/snapshots/46fe4f75c8664bafb83174668a1a32ad66b06d5a583482d32b08abbb2d9d9660.gz) · [findings.md](catalog/snapshots/5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7.gz)

- Input SHA-256 markers: `manifest.json`: `46fe4f75c8664bafb83174668a1a32ad66b06d5a583482d32b08abbb2d9d9660`; `findings.md`: `5c7f08a5cac524befc6f7f5f77d42b71e66a2a0cb1642a266cfd88f0ddeb6cd7`.

### Session `0f077a2d-faae-44c4-8585-4ca30cbf4104`

[manifest.json](catalog/snapshots/50ebd6f79b7359439031bde49483bc5e4ea98539fe2de4bbd1d2e36fc42f727a.gz) · [findings.md](catalog/snapshots/31317fd9136d27dc6bd0d6d1095b49b114ea8167c9ab60d7f410e294b0d8b6ab.gz)

- Input SHA-256 markers: `manifest.json`: `50ebd6f79b7359439031bde49483bc5e4ea98539fe2de4bbd1d2e36fc42f727a`; `findings.md`: `31317fd9136d27dc6bd0d6d1095b49b114ea8167c9ab60d7f410e294b0d8b6ab`.

### Session `60adfcba-4e70-440a-8e29-83a0bb16c593`

[manifest.json](catalog/snapshots/66f8f80386ec29b0be81e2e100cfb034f7f5e1e634ebacadb8e17934aa581f68.gz) · [findings.md](catalog/snapshots/3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3.gz)

- Input SHA-256 markers: `manifest.json`: `66f8f80386ec29b0be81e2e100cfb034f7f5e1e634ebacadb8e17934aa581f68`; `findings.md`: `3687977bcaa8aa1ade26765b846d748f4ef90912bf345f0a19f99e930eae7ca3`.

### Session `bb5ab0dc-504f-49fe-a4e9-956aab3b9ff1`

[manifest.json](catalog/snapshots/d1723f37b76f0b670df9ca8d292ec3fb4c459978887dfca0f590c7a18a7db343.gz) · [findings.md](catalog/snapshots/21f9191696d8c5c4691ad4e08cefbaa3265fb5277158ab5655cd2f41644b7040.gz)

- Input SHA-256 markers: `manifest.json`: `d1723f37b76f0b670df9ca8d292ec3fb4c459978887dfca0f590c7a18a7db343`; `findings.md`: `21f9191696d8c5c4691ad4e08cefbaa3265fb5277158ab5655cd2f41644b7040`.

### Session `d4c2d815-6019-4647-9449-989e457bdf43`

[manifest.json](catalog/snapshots/3b0b63401745c403af7017cc0dbefa81a6184b4c77fbc03afec92f55ae1b3bf1.gz) · [findings.md](catalog/snapshots/37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1.gz)

- Input SHA-256 markers: `manifest.json`: `3b0b63401745c403af7017cc0dbefa81a6184b4c77fbc03afec92f55ae1b3bf1`; `findings.md`: `37ebc9cc0fd5807e9fe1d9ef9c945ad3626008321a80a73dc1c70610e7addba1`.

### Session `1a4fbb67-fe53-4be0-8ccd-36c1bccd2270`

[manifest.json](catalog/snapshots/6c61e67e0dba4b3215b64d90cac4eb7add86ed3c497803bc294edd506802a7d0.gz) · [findings.md](catalog/snapshots/41c9f791c4310e0bdf82e0f11836143598a2b2ac9121ffa7ee6977196a98f01d.gz)

- Input SHA-256 markers: `manifest.json`: `6c61e67e0dba4b3215b64d90cac4eb7add86ed3c497803bc294edd506802a7d0`; `findings.md`: `41c9f791c4310e0bdf82e0f11836143598a2b2ac9121ffa7ee6977196a98f01d`.

### Session `14227f13-2f7e-42c4-a1b4-f71da867f007`

[manifest.json](catalog/snapshots/9413270f2d3cead351dc1dc876ee39f8f64131dd03f61e2950cc0b0c11a7db03.gz) · [findings.md](catalog/snapshots/e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef.gz)

- Input SHA-256 markers: `manifest.json`: `9413270f2d3cead351dc1dc876ee39f8f64131dd03f61e2950cc0b0c11a7db03`; `findings.md`: `e59ad90640c05550d3f05f916683e599c355a421a8b4c51f576794bbaad5bdef`.

### Session `4c8d46a1-938f-4b3a-80be-96e0a0f18971`

[manifest.json](catalog/snapshots/3bd7e6ff4c0d996ae8c67faf436b23c3842901847accf8ed13fd555c7ac5f793.gz) · [findings.md](catalog/snapshots/9bcfcda3d8f4e40f42e51b3a4ff8c7bfbd901e1aed46842869dc5e4bdd6ed56e.gz)

- Input SHA-256 markers: `manifest.json`: `3bd7e6ff4c0d996ae8c67faf436b23c3842901847accf8ed13fd555c7ac5f793`; `findings.md`: `9bcfcda3d8f4e40f42e51b3a4ff8c7bfbd901e1aed46842869dc5e4bdd6ed56e`.

### Session `633b571e-51c8-4610-876b-6f9e7ca8f1dc`

[manifest.json](catalog/snapshots/e413cdf758e93dca617cc7fcb16b274a808a93575ae794342c03c407852d7a1f.gz) · [findings.md](catalog/snapshots/78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4.gz)

- Input SHA-256 markers: `manifest.json`: `e413cdf758e93dca617cc7fcb16b274a808a93575ae794342c03c407852d7a1f`; `findings.md`: `78cf654bb6dcc7b5f7afaa4ee75169eea37efe7e034bc3125494b47c9f0e79a4`.

### Session `4b519e4e-c326-45af-934f-43175216ee48`

[manifest.json](catalog/snapshots/5768faf42ad63fdbf9d441aca568a54e71e51b377b0855be2c124d395094293e.gz) · [findings.md](catalog/snapshots/2c1bd29a63009481ea8872ca5ff9f7fa337a960e552725a6face4827b3666c6c.gz)

- Input SHA-256 markers: `manifest.json`: `5768faf42ad63fdbf9d441aca568a54e71e51b377b0855be2c124d395094293e`; `findings.md`: `2c1bd29a63009481ea8872ca5ff9f7fa337a960e552725a6face4827b3666c6c`.

### Session `61ccd0d0-06b5-4e67-813d-0b07f46fc75c`

[manifest.json](catalog/snapshots/f9d6b0ab39a588aa9fbd74e9b4d628ee6fbc6f44b4ce512d63310c2b0405e11e.gz) · [findings.md](catalog/snapshots/113db0fb7422cb1998cb2d9454765000fad2c5541dbac0a818d175eaa969fb78.gz)

- Input SHA-256 markers: `manifest.json`: `f9d6b0ab39a588aa9fbd74e9b4d628ee6fbc6f44b4ce512d63310c2b0405e11e`; `findings.md`: `113db0fb7422cb1998cb2d9454765000fad2c5541dbac0a818d175eaa969fb78`.

### Session `ba694547-7d43-4d40-b52c-5fe02876fb1c`

[manifest.json](catalog/snapshots/27bb6a7c11971b341698ea9ed31248bc67e9d7444b90d7750f688fa7b9ef3379.gz) · [findings.md](catalog/snapshots/950f0ee1fc4a18a4cdc90cc17965cc97ed0a78b24ebe9a6619ee8b1b3913816b.gz)

- Input SHA-256 markers: `manifest.json`: `27bb6a7c11971b341698ea9ed31248bc67e9d7444b90d7750f688fa7b9ef3379`; `findings.md`: `950f0ee1fc4a18a4cdc90cc17965cc97ed0a78b24ebe9a6619ee8b1b3913816b`.

### Session `37369337-aada-4ad2-ba4c-cedb41c3130a`

[manifest.json](catalog/snapshots/bc88a58ff1a08b052b8cd252cec7e80ab35f91e76d396d5cfd3410ccb5fd76eb.gz) · [findings.md](catalog/snapshots/5f99e7f6ddd0b889668aadebf5f24c43cf1f5aacd6c97a373410fbeb4c7c6390.gz)

- Input SHA-256 markers: `manifest.json`: `bc88a58ff1a08b052b8cd252cec7e80ab35f91e76d396d5cfd3410ccb5fd76eb`; `findings.md`: `5f99e7f6ddd0b889668aadebf5f24c43cf1f5aacd6c97a373410fbeb4c7c6390`.

### Session `62f0d216-d56e-48a3-9681-ce708e1323c9`

[manifest.json](catalog/snapshots/f9865f76734d9e44076f31caca1251e6f39ef740d0059723a2ab4fc582793cf3.gz) · [findings.md](catalog/snapshots/475980120ac6063bf4a8d956779db4b83f4d5c78e12b1afe3ab3704216cff27d.gz)

- Input SHA-256 markers: `manifest.json`: `f9865f76734d9e44076f31caca1251e6f39ef740d0059723a2ab4fc582793cf3`; `findings.md`: `475980120ac6063bf4a8d956779db4b83f4d5c78e12b1afe3ab3704216cff27d`.

### Session `c1b7d1c4-97db-48c4-a5af-2f5e8f9c6cba`

[manifest.json](catalog/snapshots/e3801e4158db5b28ce6bd0124a77ab7d34972c67318d502b34563bff27d76bb1.gz) · [findings.md](catalog/snapshots/8ad1180fa9fdba5bb8b7a37ccfcd32df15cb467a0a8404eae1b8c508ccb6e1b4.gz)

- Input SHA-256 markers: `manifest.json`: `e3801e4158db5b28ce6bd0124a77ab7d34972c67318d502b34563bff27d76bb1`; `findings.md`: `8ad1180fa9fdba5bb8b7a37ccfcd32df15cb467a0a8404eae1b8c508ccb6e1b4`.

### Session `b8e4a45d-ec17-447f-9679-0d10db9f778b`

[manifest.json](catalog/snapshots/c094e0249cac3f4ab3c21ee96d9fd37a86566cab29ce0da16c3b502b6bd52a7a.gz) · [findings.md](catalog/snapshots/f99c0b8df52ec1ccdb261052db757b6e526f9607560fe4da5bf928232c2e385e.gz)

- Input SHA-256 markers: `manifest.json`: `c094e0249cac3f4ab3c21ee96d9fd37a86566cab29ce0da16c3b502b6bd52a7a`; `findings.md`: `f99c0b8df52ec1ccdb261052db757b6e526f9607560fe4da5bf928232c2e385e`.

### Session `60acb552-f281-4357-a283-80f2ab37f634`

[manifest.json](catalog/snapshots/46ffd1a4b20d1a8d704e3f2400f7daba7fbcb67f3176370af8399aaba9153b98.gz) · [findings.md](catalog/snapshots/94f864510c20c9bbddaf41cdc95d1510f4c68d3aa60642dbf6b2400fac41befc.gz)

- Input SHA-256 markers: `manifest.json`: `46ffd1a4b20d1a8d704e3f2400f7daba7fbcb67f3176370af8399aaba9153b98`; `findings.md`: `94f864510c20c9bbddaf41cdc95d1510f4c68d3aa60642dbf6b2400fac41befc`.

### Session `41377f0a-a6d1-48ae-be91-ca91b338e583`

[manifest.json](catalog/snapshots/7b129f5173eb45b06fd404724ffb0b489f13d7e9a8315dfd8bb6243cbc3ddeba.gz) · [findings.md](catalog/snapshots/975970f449705a21193f75edd7f7372abfc81b7c9ab94fe9070e2feb0630130f.gz)

- Input SHA-256 markers: `manifest.json`: `7b129f5173eb45b06fd404724ffb0b489f13d7e9a8315dfd8bb6243cbc3ddeba`; `findings.md`: `975970f449705a21193f75edd7f7372abfc81b7c9ab94fe9070e2feb0630130f`.

### Session `96a65d07-c6a5-40f6-9604-a94416159691`

[manifest.json](catalog/snapshots/459c315083ade71355d579918b4daac321cedb7e613f62393bc3f0829a2e0f11.gz) · [findings.md](catalog/snapshots/288d70cb84554d25ca7800b803d3a139556a2676c85b85c828fff1448adbe2fb.gz)

- Input SHA-256 markers: `manifest.json`: `459c315083ade71355d579918b4daac321cedb7e613f62393bc3f0829a2e0f11`; `findings.md`: `288d70cb84554d25ca7800b803d3a139556a2676c85b85c828fff1448adbe2fb`.

### Session `11fb56c9-958e-44c9-a776-9b0ed3b5b0ef`

[manifest.json](catalog/snapshots/297fb89568518e7c0ba2dba3a194043ffbf00cb3063d445a1ac52a352676da7d.gz) · [findings.md](catalog/snapshots/cc06467dd404c24a4922ab3602f1c5ce1b6e9d67725bc343ada31ceedb73e524.gz)

- Input SHA-256 markers: `manifest.json`: `297fb89568518e7c0ba2dba3a194043ffbf00cb3063d445a1ac52a352676da7d`; `findings.md`: `cc06467dd404c24a4922ab3602f1c5ce1b6e9d67725bc343ada31ceedb73e524`.

### Session `6bdd2323-38f9-4edb-af26-3d841107e47a`

[manifest.json](catalog/snapshots/1028c79dd8851fc18e40a302377e8f98bc479e644afddbef08e9b2a04a734221.gz) · [findings.md](catalog/snapshots/ca2cdbd495c1747ad2208ddb9a699f7844bd4730810374fbbf546b7a75721f4c.gz)

- Input SHA-256 markers: `manifest.json`: `1028c79dd8851fc18e40a302377e8f98bc479e644afddbef08e9b2a04a734221`; `findings.md`: `ca2cdbd495c1747ad2208ddb9a699f7844bd4730810374fbbf546b7a75721f4c`.

### Session `39fbeaa7-221f-4ba1-9539-e5671ebe3b5b`

[manifest.json](catalog/snapshots/8c0ff41d5703e22658b6e33de8c6e316fcd7a37b3d43791bf8112dd4e3d3547a.gz) · [findings.md](catalog/snapshots/8c6ba044adb676c0b4de7d5a88f627f68ad4cf57a58295fe9c4dc821f5dbd2cf.gz)

- Input SHA-256 markers: `manifest.json`: `8c0ff41d5703e22658b6e33de8c6e316fcd7a37b3d43791bf8112dd4e3d3547a`; `findings.md`: `8c6ba044adb676c0b4de7d5a88f627f68ad4cf57a58295fe9c4dc821f5dbd2cf`.

### Session `f0876be1-bcb2-4387-becd-edbef4389d35`

[manifest.json](catalog/snapshots/949d719d4792fcaf9dece4790b34ca172ddb2886416c0420634ecee9118d4080.gz) · [findings.md](catalog/snapshots/36fe1092fe4b45486c0e8ae6cf6cde7da96aa15d97a206b41ac7498ef153bf78.gz)

- Input SHA-256 markers: `manifest.json`: `949d719d4792fcaf9dece4790b34ca172ddb2886416c0420634ecee9118d4080`; `findings.md`: `36fe1092fe4b45486c0e8ae6cf6cde7da96aa15d97a206b41ac7498ef153bf78`.

### Session `e1000843-860b-4add-9edd-8342fee1b15d`

[manifest.json](catalog/snapshots/47170b6c3826b07c8c0969267543f892f6f47658108f6b9b2cc3e1ea8f5d5e9c.gz) · [findings.md](catalog/snapshots/aa491e25e2a88f65fbac14e1a791e66baa20facb3b71e2dfc773b8b4911df5e7.gz)

- Input SHA-256 markers: `manifest.json`: `47170b6c3826b07c8c0969267543f892f6f47658108f6b9b2cc3e1ea8f5d5e9c`; `findings.md`: `aa491e25e2a88f65fbac14e1a791e66baa20facb3b71e2dfc773b8b4911df5e7`.

### Session `99a9d7ae-a362-4edf-a2c0-0681a7c3ed15`

[manifest.json](catalog/snapshots/9de6b7979c201918d9e936b92d6bc14bb8ab90095202d96a6ed8272541d4bfdb.gz) · [findings.md](catalog/snapshots/ca63ef24ed077400fd42062e07506972bde39cc25f8b247debae96e187c98e12.gz)

- Input SHA-256 markers: `manifest.json`: `9de6b7979c201918d9e936b92d6bc14bb8ab90095202d96a6ed8272541d4bfdb`; `findings.md`: `ca63ef24ed077400fd42062e07506972bde39cc25f8b247debae96e187c98e12`.

### Session `8cc5b338-6124-4d01-852b-e721ffba0d1d`

[manifest.json](catalog/snapshots/005e6b10de8198abe9614f83ccaefaf00969612288454abf1d01566f1ec0738c.gz) · [findings.md](catalog/snapshots/c9c5aef3473964ffa3aca163dd83319fcdf4d2d732c7aa846c0517f1bbaa3aff.gz)

- Input SHA-256 markers: `manifest.json`: `005e6b10de8198abe9614f83ccaefaf00969612288454abf1d01566f1ec0738c`; `findings.md`: `c9c5aef3473964ffa3aca163dd83319fcdf4d2d732c7aa846c0517f1bbaa3aff`.

### Session `8dc29d91-385e-4bdd-aa68-3f00a28bcb8d`

[manifest.json](catalog/snapshots/66c240076f51e89ab73929c98910db1a3b61db64f2cdd80fa55fc7c954e28fa4.gz) · [findings.md](catalog/snapshots/438ae70c890a5b945095364f535e1b0597110dfd6e3ab2fc1bcdea079b548d8d.gz)

- Input SHA-256 markers: `manifest.json`: `66c240076f51e89ab73929c98910db1a3b61db64f2cdd80fa55fc7c954e28fa4`; `findings.md`: `438ae70c890a5b945095364f535e1b0597110dfd6e3ab2fc1bcdea079b548d8d`.

### Session `0ae2c6db-9aa4-4e6e-babc-21180ba24161`

[manifest.json](catalog/snapshots/4ece03115078e996be07fdcd45a31438e2e03698b31e95eb3a74df97cee39ab1.gz) · [findings.md](catalog/snapshots/8283c7455e47f283a83af986a387d2bfe2dc1ca3defc1e051e27b5436c4e6ab2.gz)

- Input SHA-256 markers: `manifest.json`: `4ece03115078e996be07fdcd45a31438e2e03698b31e95eb3a74df97cee39ab1`; `findings.md`: `8283c7455e47f283a83af986a387d2bfe2dc1ca3defc1e051e27b5436c4e6ab2`.

### Session `43333beb-0d0a-47ed-8c59-6b687d1f1854`

[manifest.json](catalog/snapshots/971fd4f97f1c87cde9349fa5005141e6b0df7ad720ecaf45d19aac0ba47b1707.gz) · [findings.md](catalog/snapshots/eabfeed2ccfb83954261be2cced3f419c6b781a983b0ec3f89ec8d1b3cf1c82f.gz)

- Input SHA-256 markers: `manifest.json`: `971fd4f97f1c87cde9349fa5005141e6b0df7ad720ecaf45d19aac0ba47b1707`; `findings.md`: `eabfeed2ccfb83954261be2cced3f419c6b781a983b0ec3f89ec8d1b3cf1c82f`.

### Session `ee44d5d3-749c-4a17-b846-6e1824dd4952`

[manifest.json](catalog/snapshots/2038bf62d53077a8b8c57538eadbff9f69488448a8729bea2bacc1da704fffe7.gz) · [findings.md](catalog/snapshots/404ec618a8bc42c46ddf276f9eb4559f5c185902205d97293f8e0426047dcfcd.gz)

- Input SHA-256 markers: `manifest.json`: `2038bf62d53077a8b8c57538eadbff9f69488448a8729bea2bacc1da704fffe7`; `findings.md`: `404ec618a8bc42c46ddf276f9eb4559f5c185902205d97293f8e0426047dcfcd`.

### Session `feaf2cc0-8737-4ad2-8088-db5f620cea00`

[manifest.json](catalog/snapshots/b3ad0c2fd683aa45d5d275fe4c264ce2cf2070e17f1f6aa9a64e625200111c92.gz) · [findings.md](catalog/snapshots/57b2b02a4503f3e0e68abeb95c45a3917a8704615119f83eab3f16a5f42778f8.gz)

- Input SHA-256 markers: `manifest.json`: `b3ad0c2fd683aa45d5d275fe4c264ce2cf2070e17f1f6aa9a64e625200111c92`; `findings.md`: `57b2b02a4503f3e0e68abeb95c45a3917a8704615119f83eab3f16a5f42778f8`.

### Session `928b7cca-a8a2-47f2-9174-dfd69799e287`

[manifest.json](catalog/snapshots/cb53ce3cffc2f51d928a7706d2e6cc9a59b7c71ab9d72f95960fdf13ef2edc16.gz) · [findings.md](catalog/snapshots/20803dfb7d57335bf5ae377de46e1f2ffc4e009e2858ee8d05b868200027a469.gz)

- Input SHA-256 markers: `manifest.json`: `cb53ce3cffc2f51d928a7706d2e6cc9a59b7c71ab9d72f95960fdf13ef2edc16`; `findings.md`: `20803dfb7d57335bf5ae377de46e1f2ffc4e009e2858ee8d05b868200027a469`.

### Session `d8c52f7e-97d8-4466-9923-881f1be2a7dc`

[manifest.json](catalog/snapshots/d6b053e973def47fd047ab5243a16aa7ec5c9f7391cf026abda3f008f43a4233.gz) · [findings.md](catalog/snapshots/f516a895fd4306a7f2ab1ddece726b782102c9d6f1bb370ba1e119b8948ec795.gz)

- Input SHA-256 markers: `manifest.json`: `d6b053e973def47fd047ab5243a16aa7ec5c9f7391cf026abda3f008f43a4233`; `findings.md`: `f516a895fd4306a7f2ab1ddece726b782102c9d6f1bb370ba1e119b8948ec795`.

### Session `bc90343d-635c-4ac8-b060-f3853b3dd293`

[manifest.json](catalog/snapshots/376512eadaec0bc7e23d9d4b7a956c7be08aebbff6da427b0f7c4dc904efc7eb.gz) · [findings.md](catalog/snapshots/9466a6897808b2c68831a81ddfc19df0b9c0a0b8c0d3befd4c4b24563c936e86.gz)

- Input SHA-256 markers: `manifest.json`: `376512eadaec0bc7e23d9d4b7a956c7be08aebbff6da427b0f7c4dc904efc7eb`; `findings.md`: `9466a6897808b2c68831a81ddfc19df0b9c0a0b8c0d3befd4c4b24563c936e86`.

### Session `5d00aef0-2275-4510-a216-28bf429aefcc`

[manifest.json](catalog/snapshots/547504e216f70a0df53e01c55deed29b9c99567dfe712582680e96e0f9a59cdc.gz) · [findings.md](catalog/snapshots/48413416b7df39cefaf3d11b0fac9ae5b87198aa02d714a0876361bc7b0d972a.gz)

- Input SHA-256 markers: `manifest.json`: `547504e216f70a0df53e01c55deed29b9c99567dfe712582680e96e0f9a59cdc`; `findings.md`: `48413416b7df39cefaf3d11b0fac9ae5b87198aa02d714a0876361bc7b0d972a`.

### Session `b896a4cb-6e73-41e7-8a2d-353f8659d258`

[manifest.json](catalog/snapshots/534909cc2f64cd36d0cbf8f033fd96304cd48d4eb8ca4156091918d818e3c21f.gz) · [findings.md](catalog/snapshots/64050d7260b33cfae341792c68e4a73e72d7c1b9685a6ee554a7c5923ae8131f.gz)

- Input SHA-256 markers: `manifest.json`: `534909cc2f64cd36d0cbf8f033fd96304cd48d4eb8ca4156091918d818e3c21f`; `findings.md`: `64050d7260b33cfae341792c68e4a73e72d7c1b9685a6ee554a7c5923ae8131f`.

### Session `96f21dd1-e01b-45b4-b49c-d44b3e17f868`

[manifest.json](catalog/snapshots/32837979987942eebe3d118377572ba2bf65557d198c3bc2eb09b3c7a534a509.gz) · [findings.md](catalog/snapshots/1ade6b679c3946fec5af53bd08de504525d976460c7005c44618b48c01394592.gz)

- Input SHA-256 markers: `manifest.json`: `32837979987942eebe3d118377572ba2bf65557d198c3bc2eb09b3c7a534a509`; `findings.md`: `1ade6b679c3946fec5af53bd08de504525d976460c7005c44618b48c01394592`.

### Session `c917f500-b70f-4f21-9036-5e64c925c436`

[manifest.json](catalog/snapshots/5ce6692292eaaac077308cb33cbe58e077935abe117dc7c0a2f47929bd264981.gz) · [findings.md](catalog/snapshots/f472cb8cd63a6a362ed974f7f8fa944cf14314bf4ee479896b9727f418602518.gz)

- Input SHA-256 markers: `manifest.json`: `5ce6692292eaaac077308cb33cbe58e077935abe117dc7c0a2f47929bd264981`; `findings.md`: `f472cb8cd63a6a362ed974f7f8fa944cf14314bf4ee479896b9727f418602518`.

### Session `a19bc055-5012-457a-999b-c844922cb602`

[manifest.json](catalog/snapshots/dc048544d6e007ba7d88413b6c7526fa7cc03e1f0c0e47a6d19c052c96613d9c.gz) · [findings.md](catalog/snapshots/d5e79d26904e80c54d6aeb840082cf356cb9de4bf9ad79cd3fa68573ac848a08.gz)

- Input SHA-256 markers: `manifest.json`: `dc048544d6e007ba7d88413b6c7526fa7cc03e1f0c0e47a6d19c052c96613d9c`; `findings.md`: `d5e79d26904e80c54d6aeb840082cf356cb9de4bf9ad79cd3fa68573ac848a08`.

### Session `b83265c1-9608-4fe2-84ac-521fe6e4a386`

[manifest.json](catalog/snapshots/65525e9a217962da2b5a693a933743256f114c37039aab266db584cf43d72b79.gz) · [findings.md](catalog/snapshots/cfd4174d0ab0e16ebdfa2183d91b05777b5c61610eaecd0a7600c5d3dd5dc579.gz)

- Input SHA-256 markers: `manifest.json`: `65525e9a217962da2b5a693a933743256f114c37039aab266db584cf43d72b79`; `findings.md`: `cfd4174d0ab0e16ebdfa2183d91b05777b5c61610eaecd0a7600c5d3dd5dc579`.

### Session `e5594162-a405-439e-b095-4ab11a95e8db`

[manifest.json](catalog/snapshots/775235c955a4b3eb1835c012f5d713a10dc9f30cac630c762697c840c94b656a.gz) · [findings.md](catalog/snapshots/b0bc41f53f0d13658e817971f49678a874cbc315f6f0589049f0b0ab5e22ffea.gz)

- Input SHA-256 markers: `manifest.json`: `775235c955a4b3eb1835c012f5d713a10dc9f30cac630c762697c840c94b656a`; `findings.md`: `b0bc41f53f0d13658e817971f49678a874cbc315f6f0589049f0b0ab5e22ffea`.

### Session `e2241833-6892-4d18-b257-84bfe10e655e`

[manifest.json](catalog/snapshots/29cbefb32dcd2c280fd7736d9745bd23a6c37e4ceed31ec439224943d8450e7e.gz) · [findings.md](catalog/snapshots/6f6825929389854a9af8b0969c41ff5d61a8df3b08a34be08cc5dd4ca1a8e5d0.gz)

- Input SHA-256 markers: `manifest.json`: `29cbefb32dcd2c280fd7736d9745bd23a6c37e4ceed31ec439224943d8450e7e`; `findings.md`: `6f6825929389854a9af8b0969c41ff5d61a8df3b08a34be08cc5dd4ca1a8e5d0`.

### Session `40f89533-b05f-4b49-926e-19424ae508d3`

[manifest.json](catalog/snapshots/54ec07ea173bc4dc1fff93fd52de5b76a6a66aaacd3e3b954c7daceaa6b8563d.gz) · [findings.md](catalog/snapshots/84def01a0d28eb3a949c71d61a4e5df7ef23cb5846de32adb87fdc1fbba3f407.gz)

- Input SHA-256 markers: `manifest.json`: `54ec07ea173bc4dc1fff93fd52de5b76a6a66aaacd3e3b954c7daceaa6b8563d`; `findings.md`: `84def01a0d28eb3a949c71d61a4e5df7ef23cb5846de32adb87fdc1fbba3f407`.

### Session `4c8149ab-2d1d-4f50-b040-99d9b495aaf3`

[manifest.json](catalog/snapshots/64970a99b8875866d2c8edca8e6ef754561b623d28117200b1d0a1275d5a204f.gz) · [findings.md](catalog/snapshots/da953ef064a8266384c00958c5c7f829f710078d015b8df548ee13ef32f34e6d.gz)

- Input SHA-256 markers: `manifest.json`: `64970a99b8875866d2c8edca8e6ef754561b623d28117200b1d0a1275d5a204f`; `findings.md`: `da953ef064a8266384c00958c5c7f829f710078d015b8df548ee13ef32f34e6d`.

### Session `8c949e50-c7f8-494d-939a-c1aaeb5a8b5a`

[manifest.json](catalog/snapshots/b657cf6d1776df357d4526986f9e23c32baedc132d5d1dcafa3b320bdac7a170.gz) · [findings.md](catalog/snapshots/e3f1640eaf709477600630f93426c3c5973af64d88758b594638b475e20ecc9b.gz)

- Input SHA-256 markers: `manifest.json`: `b657cf6d1776df357d4526986f9e23c32baedc132d5d1dcafa3b320bdac7a170`; `findings.md`: `e3f1640eaf709477600630f93426c3c5973af64d88758b594638b475e20ecc9b`.

### Session `a96085e3-c39c-4e00-b748-71dfd425d349`

[manifest.json](catalog/snapshots/8602c39826855cdc7af0f01b2d690256655689a8f7f6c239264871482e3a04e7.gz) · [findings.md](catalog/snapshots/88403afa53dc5a0aa07aa7696e42d0fce251aabade40911c49bc136bd09b86fa.gz)

- Input SHA-256 markers: `manifest.json`: `8602c39826855cdc7af0f01b2d690256655689a8f7f6c239264871482e3a04e7`; `findings.md`: `88403afa53dc5a0aa07aa7696e42d0fce251aabade40911c49bc136bd09b86fa`.

### Session `cca3a9d3-0d25-4c59-a5c6-0912345a218d`

[manifest.json](catalog/snapshots/daaa419ecc2ee8e81abf636a98e7d7f0ff00dd5cf5b89f4620f38c7b053b9bce.gz) · [findings.md](catalog/snapshots/38dd7d73bcdb72f745f334775b5d8b831950ed4396dffe91e9962b8d27bf611b.gz)

- Input SHA-256 markers: `manifest.json`: `daaa419ecc2ee8e81abf636a98e7d7f0ff00dd5cf5b89f4620f38c7b053b9bce`; `findings.md`: `38dd7d73bcdb72f745f334775b5d8b831950ed4396dffe91e9962b8d27bf611b`.

### Session `61196eca-6937-43d3-bcca-6e79ddf250bb`

[manifest.json](catalog/snapshots/283c6db94b2dca05e9fe33fc74e92fd4850683108ddf706a48296028a52008d7.gz) · [findings.md](catalog/snapshots/08286243e299ead577f470302e4f7aa6efea95f4d2b43624b825d073fdcb02f2.gz)

- Input SHA-256 markers: `manifest.json`: `283c6db94b2dca05e9fe33fc74e92fd4850683108ddf706a48296028a52008d7`; `findings.md`: `08286243e299ead577f470302e4f7aa6efea95f4d2b43624b825d073fdcb02f2`.

### Session `c0f49cad-b44f-48dd-9636-a31d8b1589dd`

[manifest.json](catalog/snapshots/c015b71049c246576062b177c65d5a2e3a85881d3fdb758fd10f84b7aacf235d.gz) · [findings.md](catalog/snapshots/80437f63557cd23976de84d417f35e7dd9e56470db3ffcc8da4fac19dd27bbb2.gz)

- Input SHA-256 markers: `manifest.json`: `c015b71049c246576062b177c65d5a2e3a85881d3fdb758fd10f84b7aacf235d`; `findings.md`: `80437f63557cd23976de84d417f35e7dd9e56470db3ffcc8da4fac19dd27bbb2`.

### Session `2d78e3bb-77ec-4c7d-9b78-e418324eb9e4`

[manifest.json](catalog/snapshots/7d982d0603098fa667eabd5b2e6c17bec0b12d7a8c67ffdc498350e072fa7d4d.gz) · [findings.md](catalog/snapshots/04dc9eb3ded51f5d584d489fcd70e80b540605a65bd46bba4110b0a856a64880.gz)

- Input SHA-256 markers: `manifest.json`: `7d982d0603098fa667eabd5b2e6c17bec0b12d7a8c67ffdc498350e072fa7d4d`; `findings.md`: `04dc9eb3ded51f5d584d489fcd70e80b540605a65bd46bba4110b0a856a64880`.

### Session `9d6470a9-24b7-4288-9e4f-00705bd8756c`

[manifest.json](catalog/snapshots/96e7bf6549344601d94f352128e84ec46b5e4df9b374668065a15a57e4733598.gz) · [findings.md](catalog/snapshots/40ca02dadf148697ae24bdd37b1236eed1a9354f6a7226e6b44bc69f12ebc9bb.gz)

- Input SHA-256 markers: `manifest.json`: `96e7bf6549344601d94f352128e84ec46b5e4df9b374668065a15a57e4733598`; `findings.md`: `40ca02dadf148697ae24bdd37b1236eed1a9354f6a7226e6b44bc69f12ebc9bb`.

### Session `ee4ccc71-7c89-4d1e-aa18-a33a232dff0c`

[manifest.json](catalog/snapshots/0e451aef7a4efd88ed6e11590cbad9ef130324788f11f2a91b30d62aa08b33df.gz) · [findings.md](catalog/snapshots/d14774ee88401d26f98a23e6dc6314e786b9fbd6a4d7836fe465ea5eaacc3140.gz)

- Input SHA-256 markers: `manifest.json`: `0e451aef7a4efd88ed6e11590cbad9ef130324788f11f2a91b30d62aa08b33df`; `findings.md`: `d14774ee88401d26f98a23e6dc6314e786b9fbd6a4d7836fe465ea5eaacc3140`.

### Session `e855b973-77e9-45b2-82cd-ca9e568708dc`

[manifest.json](catalog/snapshots/e8fae4437ecd6f207ea86b48fb3ac4237c2a05f9f07613478ff1e0e0435d32dc.gz) · [findings.md](catalog/snapshots/60a4c04ee6623f189b74c5303e913b5333729a2036fe08d78be7a03d84a3903e.gz)

- Input SHA-256 markers: `manifest.json`: `e8fae4437ecd6f207ea86b48fb3ac4237c2a05f9f07613478ff1e0e0435d32dc`; `findings.md`: `60a4c04ee6623f189b74c5303e913b5333729a2036fe08d78be7a03d84a3903e`.

### Session `e63f11c4-fc5d-4dca-ae59-b3c920640ac3`

[manifest.json](catalog/snapshots/0f3170fa25aea1648ebdd7a687ecba9d10e440e0f6247106587d2f47e434a7d9.gz) · [findings.md](catalog/snapshots/9535ceb8040f717275e401d18f406bcc53641575c3d62d910784010c23185b2a.gz)

- Input SHA-256 markers: `manifest.json`: `0f3170fa25aea1648ebdd7a687ecba9d10e440e0f6247106587d2f47e434a7d9`; `findings.md`: `9535ceb8040f717275e401d18f406bcc53641575c3d62d910784010c23185b2a`.

### Session `6b586452-8501-4027-831a-0bceeb6658a4`

[manifest.json](catalog/snapshots/868cb190b50aa79a8eda4116ee5dc4b1b63ef347db897df4f379f721051a5edb.gz) · [findings.md](catalog/snapshots/5883e7deb18845a69c2bb482c8edc9fe09c28d5fd0411b05c621579bd7aaea5b.gz)

- Input SHA-256 markers: `manifest.json`: `868cb190b50aa79a8eda4116ee5dc4b1b63ef347db897df4f379f721051a5edb`; `findings.md`: `5883e7deb18845a69c2bb482c8edc9fe09c28d5fd0411b05c621579bd7aaea5b`.

### Session `e9ec8dc0-2782-44ef-b600-d24a8587665e`

[manifest.json](catalog/snapshots/992b79b0ced29f6e3c4c656faa207af918212bd9d7b83168fd9d3db02a8cb5a1.gz) · [findings.md](catalog/snapshots/40a7becd7fd7a76141c89c1de1f5096d0dd71c48fdee87ff46ce062cd504a7ad.gz)

- Input SHA-256 markers: `manifest.json`: `992b79b0ced29f6e3c4c656faa207af918212bd9d7b83168fd9d3db02a8cb5a1`; `findings.md`: `40a7becd7fd7a76141c89c1de1f5096d0dd71c48fdee87ff46ce062cd504a7ad`.

### Session `a8f92536-b5e8-4cc1-ada5-5fc5d60364a0`

[manifest.json](catalog/snapshots/5575e9e87396135da4693a953029fb7b77dc77bf01b0793a60f31531b6473993.gz) · [findings.md](catalog/snapshots/658426e6c114d5d51c2c908a9d4a2069ee1dc7eae7a014564979de2997ada371.gz)

- Input SHA-256 markers: `manifest.json`: `5575e9e87396135da4693a953029fb7b77dc77bf01b0793a60f31531b6473993`; `findings.md`: `658426e6c114d5d51c2c908a9d4a2069ee1dc7eae7a014564979de2997ada371`.

### Session `cd8de429-77cb-4dc9-b801-b66adb5ecf1f`

[manifest.json](catalog/snapshots/36ac00ba3c101d82deba7f593b2718b47b12f088d26bb272663058e7b3691b10.gz) · [findings.md](catalog/snapshots/0c90c7b8761d027c6e3324e8ee2b49270ab5eb867224bf05c53b9a2461047085.gz)

- Input SHA-256 markers: `manifest.json`: `36ac00ba3c101d82deba7f593b2718b47b12f088d26bb272663058e7b3691b10`; `findings.md`: `0c90c7b8761d027c6e3324e8ee2b49270ab5eb867224bf05c53b9a2461047085`.

### Session `f89b275d-c12f-4921-88ef-5494fca9beb5`

[manifest.json](catalog/snapshots/53909901e797f9cbf3f763302eb003bee6b1e9378394f2485ca8e6756342d9ea.gz) · [findings.md](catalog/snapshots/13a70aaaecf682dae4275313356179ee5e1e8930c68f6de2ce070e16dc8104b7.gz)

- Input SHA-256 markers: `manifest.json`: `53909901e797f9cbf3f763302eb003bee6b1e9378394f2485ca8e6756342d9ea`; `findings.md`: `13a70aaaecf682dae4275313356179ee5e1e8930c68f6de2ce070e16dc8104b7`.

### Session `11bc1180-0fca-4403-b33f-9dd8d64df760`

[manifest.json](catalog/snapshots/ee9a6a6bb40d57c0f490c98e5f536a465646afe03bb07398248fbe436de1b156.gz) · [findings.md](catalog/snapshots/849a9ab5e8e2ae550078ee41278d8e37bb02d5a63c8cb5d4d41ec2a69100d3c1.gz)

- Input SHA-256 markers: `manifest.json`: `ee9a6a6bb40d57c0f490c98e5f536a465646afe03bb07398248fbe436de1b156`; `findings.md`: `849a9ab5e8e2ae550078ee41278d8e37bb02d5a63c8cb5d4d41ec2a69100d3c1`.

### Session `97cf05b0-f161-4221-9cca-0b190a3e9295`

[manifest.json](catalog/snapshots/efa06b93eaaab58952339b07535a46228d35775d8b3d25536d43d8c0aeb226e3.gz) · [findings.md](catalog/snapshots/aae0a36f9d509c0b49c8a1506c162c46cadcec7946f33ee87d486d987b5ca905.gz)

- Input SHA-256 markers: `manifest.json`: `efa06b93eaaab58952339b07535a46228d35775d8b3d25536d43d8c0aeb226e3`; `findings.md`: `aae0a36f9d509c0b49c8a1506c162c46cadcec7946f33ee87d486d987b5ca905`.

### Session `6da2e7b1-6a4b-4e17-9950-8a07d532664c`

[manifest.json](catalog/snapshots/4384427f5ce74f16b50b124c19e9f6949f28a59d2cac4b42eb3cb3964dbfdd88.gz) · [findings.md](catalog/snapshots/4fa050a24c3291d07ac183c6c16fe5f4e595137b7629902ca0cc8e24eed72094.gz)

- Input SHA-256 markers: `manifest.json`: `4384427f5ce74f16b50b124c19e9f6949f28a59d2cac4b42eb3cb3964dbfdd88`; `findings.md`: `4fa050a24c3291d07ac183c6c16fe5f4e595137b7629902ca0cc8e24eed72094`.

### Session `609a0617-f272-4aa0-9c1a-834e9831af13`

[manifest.json](catalog/snapshots/efb2b45ea829fb3c54efb18f83ee11fcceab489e03b8b54446dd155d8c29c163.gz) · [findings.md](catalog/snapshots/e9afad3c22272d2d548ad8c653c67bea6486b65b8510f0518f1fafd329dc5c05.gz)

- Input SHA-256 markers: `manifest.json`: `efb2b45ea829fb3c54efb18f83ee11fcceab489e03b8b54446dd155d8c29c163`; `findings.md`: `e9afad3c22272d2d548ad8c653c67bea6486b65b8510f0518f1fafd329dc5c05`.

### Session `89260345-0fdf-4686-a687-f034246bc37b`

[manifest.json](catalog/snapshots/82c39f99af724e0c560277dc5c015ff685be13e9cb16ea3841eee827619e4786.gz) · [findings.md](catalog/snapshots/4920e2673ab2f50d60ef4e88931b86e1e68c016004d43d80b0a0d819d1bdad51.gz)

- Input SHA-256 markers: `manifest.json`: `82c39f99af724e0c560277dc5c015ff685be13e9cb16ea3841eee827619e4786`; `findings.md`: `4920e2673ab2f50d60ef4e88931b86e1e68c016004d43d80b0a0d819d1bdad51`.

### Session `103a0f7f-9d58-4fc0-a2b1-33855c76af92`

[manifest.json](catalog/snapshots/2215c6fe8eb026751d25d37316cbbfb12ca5071e24f2346666ed44066f181509.gz) · [findings.md](catalog/snapshots/4e1deb1bf913f25502c5e2cb4aac722cb7ab2e37dfbbef8dd7a35f0facea02a8.gz)

- Input SHA-256 markers: `manifest.json`: `2215c6fe8eb026751d25d37316cbbfb12ca5071e24f2346666ed44066f181509`; `findings.md`: `4e1deb1bf913f25502c5e2cb4aac722cb7ab2e37dfbbef8dd7a35f0facea02a8`.

### Session `74b14374-ea50-4db1-bc3e-5e49e111a455`

[manifest.json](catalog/snapshots/cf32ff08b67f50bd9180e68ef2da12b079d1fc3d51145e4bf86c811f2ef28a74.gz) · [findings.md](catalog/snapshots/ea29a5d1d9273ca5bc0cd4966fcd29bbf0c405734a23865b293c05d752fd71c0.gz)

- Input SHA-256 markers: `manifest.json`: `cf32ff08b67f50bd9180e68ef2da12b079d1fc3d51145e4bf86c811f2ef28a74`; `findings.md`: `ea29a5d1d9273ca5bc0cd4966fcd29bbf0c405734a23865b293c05d752fd71c0`.

### Session `5ef0b1f2-f648-45f5-8c80-b7eeaa67482a`

[manifest.json](catalog/snapshots/770c45eb38c2b7391734ca574f65b14776c40627d2d1463f5809a18048429015.gz) · [findings.md](catalog/snapshots/77c4138e610627c7e9d7ebde32f933154f5850d3711fdf60423a31aa9b6d179c.gz)

- Input SHA-256 markers: `manifest.json`: `770c45eb38c2b7391734ca574f65b14776c40627d2d1463f5809a18048429015`; `findings.md`: `77c4138e610627c7e9d7ebde32f933154f5850d3711fdf60423a31aa9b6d179c`.

### Session `d7c93dac-9a2d-4785-b3c0-3212e9181b59`

[manifest.json](catalog/snapshots/0cfdab4aaef69bd25a9c59cc8aa2d3814751eada6e9e8a793d29f98aa1ab7a44.gz) · [findings.md](catalog/snapshots/26430a73294e0c8d26ac15342b691df5e29c0915b7a8373f672ef8c704323cb4.gz)

- Input SHA-256 markers: `manifest.json`: `0cfdab4aaef69bd25a9c59cc8aa2d3814751eada6e9e8a793d29f98aa1ab7a44`; `findings.md`: `26430a73294e0c8d26ac15342b691df5e29c0915b7a8373f672ef8c704323cb4`.

### Session `cab57e0b-a182-414b-b7f8-05d4890c73b6`

[manifest.json](catalog/snapshots/f8912500e885cc576fd163d1abb18ca0d1988c1c5e233662ecf3d400fe45c8dc.gz) · [findings.md](catalog/snapshots/d8c53eebde75ea0d1fc35767d03c5e3633b5aae14c45ae5a5bc9ae0351dfc02d.gz)

- Input SHA-256 markers: `manifest.json`: `f8912500e885cc576fd163d1abb18ca0d1988c1c5e233662ecf3d400fe45c8dc`; `findings.md`: `d8c53eebde75ea0d1fc35767d03c5e3633b5aae14c45ae5a5bc9ae0351dfc02d`.

### Session `ef2718ad-a6cc-404a-a1e5-75164f99f9ba`

[manifest.json](catalog/snapshots/2cad00fb8ebe847c23a14356077bc2ab4dfd5f4b8780d2d7e59dd73776b7b560.gz) · [findings.md](catalog/snapshots/5d99692fe948da49be82121caec0da4faf3ab524c2c182aad3d2e12045945fea.gz)

- Input SHA-256 markers: `manifest.json`: `2cad00fb8ebe847c23a14356077bc2ab4dfd5f4b8780d2d7e59dd73776b7b560`; `findings.md`: `5d99692fe948da49be82121caec0da4faf3ab524c2c182aad3d2e12045945fea`.

### Session `07b18f50-1f01-4194-8fa6-457e37d1896f`

[manifest.json](catalog/snapshots/e3e1a9e0cf1cbd76d71e6afc6ddbbb4c81f6453c6592a72b626c7e8d68afc1ff.gz) · [findings.md](catalog/snapshots/b82faf79b9777b13937832fe2f0b2764a2ecf20283e01712a803cb1ff3788847.gz)

- Input SHA-256 markers: `manifest.json`: `e3e1a9e0cf1cbd76d71e6afc6ddbbb4c81f6453c6592a72b626c7e8d68afc1ff`; `findings.md`: `b82faf79b9777b13937832fe2f0b2764a2ecf20283e01712a803cb1ff3788847`.

### Session `08590925-f4da-4454-a7d5-ef19962c6f72`

[manifest.json](catalog/snapshots/61efb3ac5a23d87a4437223b135a54bfe1c254c6b22d3d65446db30aaee8995a.gz) · [findings.md](catalog/snapshots/0f078bee090edc986a822ef5da31b09f2b11012baadf78cc5493d16a11cb705b.gz)

- Input SHA-256 markers: `manifest.json`: `61efb3ac5a23d87a4437223b135a54bfe1c254c6b22d3d65446db30aaee8995a`; `findings.md`: `0f078bee090edc986a822ef5da31b09f2b11012baadf78cc5493d16a11cb705b`.

### Session `255dd626-122d-4334-a469-48c1a5514840`

[manifest.json](catalog/snapshots/12dc61e05a279dc7e6f1c91b8e7150e1f1fb590b0c3a2db1c505121d149f7638.gz) · [findings.md](catalog/snapshots/ef3ed5a39eac8b3b2194cb92da06a7d86d61ba2cb88ef60e26f97741e04165fe.gz)

- Input SHA-256 markers: `manifest.json`: `12dc61e05a279dc7e6f1c91b8e7150e1f1fb590b0c3a2db1c505121d149f7638`; `findings.md`: `ef3ed5a39eac8b3b2194cb92da06a7d86d61ba2cb88ef60e26f97741e04165fe`.

### Session `5ea89546-7bc5-48bd-a840-14260a9db4f1`

[manifest.json](catalog/snapshots/7a849d397ff0ebd31823bea869399a89996e8f8b96d15ba1403c32d97304a8b2.gz) · [findings.md](catalog/snapshots/da7be52470fcce283c75a7045eba0159151a7321213d5c7b7c066f4441b2e48c.gz)

- Input SHA-256 markers: `manifest.json`: `7a849d397ff0ebd31823bea869399a89996e8f8b96d15ba1403c32d97304a8b2`; `findings.md`: `da7be52470fcce283c75a7045eba0159151a7321213d5c7b7c066f4441b2e48c`.

### Session `d2d32ed6-7cfa-4447-96f2-da9e4e02d9f3`

[manifest.json](catalog/snapshots/68db073e434a6848e91e956bd1ac4582fac73bb34c9dba4d111bf7a99179fe07.gz) · [findings.md](catalog/snapshots/0da6b355672d5de4388e8eacc97138875c0bd5fec00bd3487d8da79ad8c2518a.gz)

- Input SHA-256 markers: `manifest.json`: `68db073e434a6848e91e956bd1ac4582fac73bb34c9dba4d111bf7a99179fe07`; `findings.md`: `0da6b355672d5de4388e8eacc97138875c0bd5fec00bd3487d8da79ad8c2518a`.

### Session `b090d9d6-8ea4-49da-beb1-b77723b5c59b`

[manifest.json](catalog/snapshots/9ccbc9d2ae1482e053de30957cbee7af205e2cfe2b0ae8da24de452fc8fc7115.gz) · [findings.md](catalog/snapshots/12412a77b334e3e51c6b34ee416f274c5f57c4997ce60f4470f1d70266e9b83a.gz)

- Input SHA-256 markers: `manifest.json`: `9ccbc9d2ae1482e053de30957cbee7af205e2cfe2b0ae8da24de452fc8fc7115`; `findings.md`: `12412a77b334e3e51c6b34ee416f274c5f57c4997ce60f4470f1d70266e9b83a`.

### Session `a6a8e376-593b-4982-93d6-de4530fa7692`

[manifest.json](catalog/snapshots/31741ebf6b179de386c5970339185fe9f3b3330a33b60ae6c78e15130ac37a10.gz) · [findings.md](catalog/snapshots/3821d9aeef965c0c1106a9cba8f67d6647417b45042b142ba8a3b1665dcac5f2.gz)

- Input SHA-256 markers: `manifest.json`: `31741ebf6b179de386c5970339185fe9f3b3330a33b60ae6c78e15130ac37a10`; `findings.md`: `3821d9aeef965c0c1106a9cba8f67d6647417b45042b142ba8a3b1665dcac5f2`.

### Session `4e5709e1-f4cb-4da0-b886-dcfaa0a7db84`

[manifest.json](catalog/snapshots/e11e82b4a3adb74fff25b101f44e2267fd9cc3a33f46a9ab1003b5adebd1946e.gz) · [findings.md](catalog/snapshots/90a6af22d5e11485da7a03a7022a00d7aae26fb5e68d7477b61492c6a2d2f172.gz)

- Input SHA-256 markers: `manifest.json`: `e11e82b4a3adb74fff25b101f44e2267fd9cc3a33f46a9ab1003b5adebd1946e`; `findings.md`: `90a6af22d5e11485da7a03a7022a00d7aae26fb5e68d7477b61492c6a2d2f172`.

### Session `a0c4dcc2-2f77-4753-b2aa-6b4cd0b15809`

[manifest.json](catalog/snapshots/3a398b029f996458a5f63b1259b9eebc0cdf017e529662780aebca1d7e02ce30.gz) · [findings.md](catalog/snapshots/30ef5340d997d034ab463125e922544b52e298b4cedc8bc2cf009b39bfa2c4d8.gz)

- Input SHA-256 markers: `manifest.json`: `3a398b029f996458a5f63b1259b9eebc0cdf017e529662780aebca1d7e02ce30`; `findings.md`: `30ef5340d997d034ab463125e922544b52e298b4cedc8bc2cf009b39bfa2c4d8`.

### Session `458b5142-b9d2-4740-b337-01c5d4b67a11`

[manifest.json](catalog/snapshots/00cd03e9639976ac51499415fec1b257d16bcd42cd1d76eecb8ad156b1131f47.gz) · [findings.md](catalog/snapshots/0c12d192fe8ea4199f6ecf9695e77c4347a29f532e1ac614529ce61224443d4f.gz)

- Input SHA-256 markers: `manifest.json`: `00cd03e9639976ac51499415fec1b257d16bcd42cd1d76eecb8ad156b1131f47`; `findings.md`: `0c12d192fe8ea4199f6ecf9695e77c4347a29f532e1ac614529ce61224443d4f`.

### Session `c8c5c9f6-9db5-4521-ab83-021da6c8d60f`

[manifest.json](catalog/snapshots/f02dc7c8ca8ac41722f2117885b366d161106858468cfdd38244162b11dc752d.gz) · [findings.md](catalog/snapshots/d6f466bee51a5342a5de96cafd008efff91b33ce97208c18eb0cca45cae15048.gz)

- Input SHA-256 markers: `manifest.json`: `f02dc7c8ca8ac41722f2117885b366d161106858468cfdd38244162b11dc752d`; `findings.md`: `d6f466bee51a5342a5de96cafd008efff91b33ce97208c18eb0cca45cae15048`.

### Session `9dfa4c0a-701d-4c85-a1a5-132c24503ce9`

[manifest.json](catalog/snapshots/9b144bf27e8488dba25e343b75d2a6ce1e202a9b2c37546d6a91e17b4c484de2.gz) · [findings.md](catalog/snapshots/8e7251d9bdbfe958d8d963d7d5a73b4ddf4465ca9c0ae8dea02e8d53a2dc9328.gz)

- Input SHA-256 markers: `manifest.json`: `9b144bf27e8488dba25e343b75d2a6ce1e202a9b2c37546d6a91e17b4c484de2`; `findings.md`: `8e7251d9bdbfe958d8d963d7d5a73b4ddf4465ca9c0ae8dea02e8d53a2dc9328`.

### Session `8d55a868-60de-4d73-a90f-87f1fc231bc3`

[manifest.json](catalog/snapshots/b2e7b4be101cfdd10febaf296dbf1bcce0225423e8c6683b2f4fea817c480f4e.gz) · [findings.md](catalog/snapshots/1a2090832e09622396b23cb8da93b213b39aac4fd8d174050c1cda3a9bb999dc.gz)

- Input SHA-256 markers: `manifest.json`: `b2e7b4be101cfdd10febaf296dbf1bcce0225423e8c6683b2f4fea817c480f4e`; `findings.md`: `1a2090832e09622396b23cb8da93b213b39aac4fd8d174050c1cda3a9bb999dc`.

### Session `f5655443-fa8e-4bcd-aa89-cbfae9e64dde`

[manifest.json](catalog/snapshots/1286720d2eb78be39e8929565da545fc59d1ea0ddff2f75dd5686c97ce7df04d.gz) · [findings.md](catalog/snapshots/d487c4e7d7c66807ec54826568a6138986b439a275bb14b78fdb4d12db0c339f.gz)

- Input SHA-256 markers: `manifest.json`: `1286720d2eb78be39e8929565da545fc59d1ea0ddff2f75dd5686c97ce7df04d`; `findings.md`: `d487c4e7d7c66807ec54826568a6138986b439a275bb14b78fdb4d12db0c339f`.

### Session `2777358e-464a-4d9d-afb3-208d45df944d`

[manifest.json](catalog/snapshots/391a1d0236267d46ddf066858bc7b5ff6590ba86430dc9790d6eef8941805916.gz) · [findings.md](catalog/snapshots/875cee642a2e6690dd355e3d5f712a4c30485dd27211e96d58840d7780f5cc0d.gz)

- Input SHA-256 markers: `manifest.json`: `391a1d0236267d46ddf066858bc7b5ff6590ba86430dc9790d6eef8941805916`; `findings.md`: `875cee642a2e6690dd355e3d5f712a4c30485dd27211e96d58840d7780f5cc0d`.

### Session `ae1c4e51-95ba-4f15-b521-50cf3be71f86`

[manifest.json](catalog/snapshots/b24cc9c2c3653ce59e572b29b03c29e640817a2da27fbdd62f1e3cdc4ed3e9ab.gz) · [findings.md](catalog/snapshots/09b99e08e1f435d9f76cdd8ae573f50cda659ebadac276c4bc2f454bc70af32b.gz)

- Input SHA-256 markers: `manifest.json`: `b24cc9c2c3653ce59e572b29b03c29e640817a2da27fbdd62f1e3cdc4ed3e9ab`; `findings.md`: `09b99e08e1f435d9f76cdd8ae573f50cda659ebadac276c4bc2f454bc70af32b`.

### Session `3656d0c0-614a-48db-ad60-64689174e308`

[manifest.json](catalog/snapshots/19647fabbe36630df681bf3c25131a834dad7d5e116f6f776ac68b995e4e1994.gz) · [findings.md](catalog/snapshots/c1edb83e323bed40545b337ad6a03e116a10c27447472534c9233b8fc0c41580.gz)

- Input SHA-256 markers: `manifest.json`: `19647fabbe36630df681bf3c25131a834dad7d5e116f6f776ac68b995e4e1994`; `findings.md`: `c1edb83e323bed40545b337ad6a03e116a10c27447472534c9233b8fc0c41580`.

### Session `d3efca01-3f57-4836-86ab-e042f700d14c`

[manifest.json](catalog/snapshots/ec6a40b2ac7f12163dca65f145778a5eca33c4e55243ec97f0c55c7cfee3272d.gz) · [findings.md](catalog/snapshots/bcecfb909f4fd2cc3abae6697de9f5476a5a903a5f74aa4b16479ba9f54bb67c.gz)

- Input SHA-256 markers: `manifest.json`: `ec6a40b2ac7f12163dca65f145778a5eca33c4e55243ec97f0c55c7cfee3272d`; `findings.md`: `bcecfb909f4fd2cc3abae6697de9f5476a5a903a5f74aa4b16479ba9f54bb67c`.

### Session `09d80e23-48a9-4ce4-9249-2e4a863f205f`

[manifest.json](catalog/snapshots/458c55a44259616d2e3f3baf184365bb882f736ab9a2effbb4a4998d92f24692.gz) · [findings.md](catalog/snapshots/8f6aee7c3115e82a74a0e4ec79cc5e8942b85370561c36da8c025eec60020123.gz)

- Input SHA-256 markers: `manifest.json`: `458c55a44259616d2e3f3baf184365bb882f736ab9a2effbb4a4998d92f24692`; `findings.md`: `8f6aee7c3115e82a74a0e4ec79cc5e8942b85370561c36da8c025eec60020123`.

### Session `f47fc2af-d3ce-4761-bb09-f20cca66928d`

[manifest.json](catalog/snapshots/83a615dc619072b4e67e06b226ed41ab175b10ef85eb9d4c1ec9103337ebff5a.gz) · [findings.md](catalog/snapshots/6743946e3cf4075b02dbff2197a411de5c0926f41732232619d26226026a4953.gz)

- Input SHA-256 markers: `manifest.json`: `83a615dc619072b4e67e06b226ed41ab175b10ef85eb9d4c1ec9103337ebff5a`; `findings.md`: `6743946e3cf4075b02dbff2197a411de5c0926f41732232619d26226026a4953`.

### Session `975021ba-e8e4-405b-bc54-2d74b5d8b87d`

[manifest.json](catalog/snapshots/e4b9593ba8b0cfa53acf7458c690a975ee1d59fe610d34802570e8d7021f9641.gz) · [findings.md](catalog/snapshots/ba643f84e2e88d17c0bcd48e6d678d60b17d1f2435863b63eb0034d7a713ccf9.gz)

- Input SHA-256 markers: `manifest.json`: `e4b9593ba8b0cfa53acf7458c690a975ee1d59fe610d34802570e8d7021f9641`; `findings.md`: `ba643f84e2e88d17c0bcd48e6d678d60b17d1f2435863b63eb0034d7a713ccf9`.

### Session `bd02d522-c765-4a10-bbe0-d80fe6520505`

[manifest.json](catalog/snapshots/ebdb6dcb595b7356f3f67485a993f62ff8a050d9030dc40d98d8e5129f6a707c.gz) · [findings.md](catalog/snapshots/52fd11ae6a3ca435c8f3546692ca94c192b32a611a0cde52a5962fc12f2a4f6b.gz)

- Input SHA-256 markers: `manifest.json`: `ebdb6dcb595b7356f3f67485a993f62ff8a050d9030dc40d98d8e5129f6a707c`; `findings.md`: `52fd11ae6a3ca435c8f3546692ca94c192b32a611a0cde52a5962fc12f2a4f6b`.

### Session `eaa8cf5b-8c5f-419a-841e-07e8316eb3de`

[manifest.json](catalog/snapshots/34f666c594438b012455c408e2a174d6bf9349f9c77d23f0cc93f9621f5eefc7.gz) · [findings.md](catalog/snapshots/2ff837a51573baa093658deee5c928096ba463bfc27bb0cf8bbffaa89f7fc98c.gz)

- Input SHA-256 markers: `manifest.json`: `34f666c594438b012455c408e2a174d6bf9349f9c77d23f0cc93f9621f5eefc7`; `findings.md`: `2ff837a51573baa093658deee5c928096ba463bfc27bb0cf8bbffaa89f7fc98c`.

### Session `1cf68289-b961-4c67-9a08-5090ffc4b286`

[manifest.json](catalog/snapshots/9374434831cccef8513850f9f3a83fc90abdb747a55cb813537e44d53655d412.gz) · [findings.md](catalog/snapshots/b223895a0dda618d6d6e8969ed29992b18e2efec3b5694d60b1def6d5b996d83.gz)

- Input SHA-256 markers: `manifest.json`: `9374434831cccef8513850f9f3a83fc90abdb747a55cb813537e44d53655d412`; `findings.md`: `b223895a0dda618d6d6e8969ed29992b18e2efec3b5694d60b1def6d5b996d83`.

### Session `bb054a54-37f6-4a61-b815-5be3c946273e`

[manifest.json](catalog/snapshots/ddfb67d80a026393aa36d1326e14ce69562b6e9432ab9b8ab1d165b9beec2aac.gz) · [findings.md](catalog/snapshots/7bccea9ffe9095ca5ff6958d0c891d7a5364e3811f792418b5c95e04e0478078.gz)

- Input SHA-256 markers: `manifest.json`: `ddfb67d80a026393aa36d1326e14ce69562b6e9432ab9b8ab1d165b9beec2aac`; `findings.md`: `7bccea9ffe9095ca5ff6958d0c891d7a5364e3811f792418b5c95e04e0478078`.

### Session `4291651e-6194-4a16-ba37-efe07e50bfa5`

[manifest.json](catalog/snapshots/92099a0f0b61bfae27a5091dceb07d74dc42b5ff5660e0fdeded8f85ec2511ba.gz) · [findings.md](catalog/snapshots/0e7b0b2a6873451eb68e941d1401a6da5a17b4feaf05a5817767ea7b8c357798.gz)

- Input SHA-256 markers: `manifest.json`: `92099a0f0b61bfae27a5091dceb07d74dc42b5ff5660e0fdeded8f85ec2511ba`; `findings.md`: `0e7b0b2a6873451eb68e941d1401a6da5a17b4feaf05a5817767ea7b8c357798`.

### Session `317f3b2f-f34c-453b-88f8-2c7a20a2d61d`

[manifest.json](catalog/snapshots/0fcd98d5f5fa1d880b7302e7d77c4c4e5a8175e55072978a824ec46c45b9152e.gz) · [findings.md](catalog/snapshots/cea65c9ee5cb4d2ae95b12eb5d67e98c51f6a2d756183f302efccebfb48b06be.gz)

- Input SHA-256 markers: `manifest.json`: `0fcd98d5f5fa1d880b7302e7d77c4c4e5a8175e55072978a824ec46c45b9152e`; `findings.md`: `cea65c9ee5cb4d2ae95b12eb5d67e98c51f6a2d756183f302efccebfb48b06be`.

### Session `11b970be-fea1-4130-bc97-c20d89c59f54`

[manifest.json](catalog/snapshots/c73ff40e5920590cfd64407cb67f33f4a70137411ff5186c080f9a51f8811431.gz) · [findings.md](catalog/snapshots/9f01e81b376424f689dbe8b98d66d8ceaa3b770531530bf27d10f9dd25868519.gz)

- Input SHA-256 markers: `manifest.json`: `c73ff40e5920590cfd64407cb67f33f4a70137411ff5186c080f9a51f8811431`; `findings.md`: `9f01e81b376424f689dbe8b98d66d8ceaa3b770531530bf27d10f9dd25868519`.

### Session `fe6d6785-be92-4946-9c66-b26b873e9b96`

[manifest.json](catalog/snapshots/2d7313c4b91963687954242da9e9767bfb4e53baa9f5cbb345e4323445686d2d.gz) · [findings.md](catalog/snapshots/f9d74c9a2b7dccf647a8dbc14d002a1df3a0e0acd00b4a62ca9418dbcb245a36.gz)

- Input SHA-256 markers: `manifest.json`: `2d7313c4b91963687954242da9e9767bfb4e53baa9f5cbb345e4323445686d2d`; `findings.md`: `f9d74c9a2b7dccf647a8dbc14d002a1df3a0e0acd00b4a62ca9418dbcb245a36`.

### Session `a34aba2f-919e-4768-b740-a30fe75f11dc`

[manifest.json](catalog/snapshots/7fb276bec9daa78e30be1f91c7ae4f0551713b3703278d5e8843966f40ae6987.gz) · [findings.md](catalog/snapshots/89f0006a5511484b3cec1720123acdee6a3136ad32d741031862fff570e27ac9.gz)

- Input SHA-256 markers: `manifest.json`: `7fb276bec9daa78e30be1f91c7ae4f0551713b3703278d5e8843966f40ae6987`; `findings.md`: `89f0006a5511484b3cec1720123acdee6a3136ad32d741031862fff570e27ac9`.

### Session `ced8e23d-ae7a-4027-8ede-65518701a0a7`

[manifest.json](catalog/snapshots/7d5ad706493953a7dff41be993e80aafec96e2f02d5509159025ca36e19cc8dd.gz) · [findings.md](catalog/snapshots/4ee3428a38de105a723d32b8a638d65f84f4c912ba5f45347742660874d7f6ff.gz)

- Input SHA-256 markers: `manifest.json`: `7d5ad706493953a7dff41be993e80aafec96e2f02d5509159025ca36e19cc8dd`; `findings.md`: `4ee3428a38de105a723d32b8a638d65f84f4c912ba5f45347742660874d7f6ff`.

### Session `ab855df9-9263-4c92-93fa-e7edf0e6aec7`

[manifest.json](catalog/snapshots/8084f3ca2f931a4a2e8e2f650d8e7fa15e1ade7f7c61a07e3b9a0970762d0809.gz) · [findings.md](catalog/snapshots/1f1d42b50e7b9e4222ab864e5d274989431b819e3e85ae28e7e605e1a891b188.gz)

- Input SHA-256 markers: `manifest.json`: `8084f3ca2f931a4a2e8e2f650d8e7fa15e1ade7f7c61a07e3b9a0970762d0809`; `findings.md`: `1f1d42b50e7b9e4222ab864e5d274989431b819e3e85ae28e7e605e1a891b188`.

### Session `e0d2acfc-3387-4422-950f-db5e7bcad830`

[manifest.json](catalog/snapshots/646c71da6839ce58eecfd968360324e0deb890a9b03103764f6e6eafc36a8fe1.gz) · [findings.md](catalog/snapshots/af691f38a5b113375e5d431e9584a94761df8e9e3d6690d5c703424374842efc.gz)

- Input SHA-256 markers: `manifest.json`: `646c71da6839ce58eecfd968360324e0deb890a9b03103764f6e6eafc36a8fe1`; `findings.md`: `af691f38a5b113375e5d431e9584a94761df8e9e3d6690d5c703424374842efc`.
