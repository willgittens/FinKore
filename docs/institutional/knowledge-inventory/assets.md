# Selected knowledge assets

Generated from inventory.json. Curate there, then rebuild with the optional inventory tool.

This is selective deep investigation, not an exhaustive catalog or new normative traceability. Source-specific limitations and publication permissions remain authoritative.

## KI-ASSET-0001

**One amount, two explicit rounding policies** — flagship selection

The existing 10.005 EUR example exposes how an explicit policy changes a financial result.

- **Categories:** Normative, Verification
- **Domain:** Money
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Stable Core 2.0.5 clauses and published cases.
- **Context:** Declared scale 2 and named mode; exact finite values are not implicitly rounded.
- **Limitations:** An illustrative case is not an implementation execution result; currency display scale is not automatic policy.
- **Attribution:** FinKore contract authors/contributors; inspect Git for individual changes.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** General, Junior developers, Senior engineers, Accountants, Auditors
- **Accessibility:** Plain-language entry
- **Visibility:** Direct README walkthrough and homepage rounding example.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [MONEY-ROUNDING-003](../../../spec/money/rounding.md); [CORE-001.2](../../../docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding); [money.round.half-up.tie-positive-001](../../../conformance/money/rounding.json) (JSON pointer `/vectors/0`).

## KI-ASSET-0002

**Conservation does not settle who receives the remainder** — flagship selection

MoneyPHP and Core use distinguishable residual-allocation policies; conserved totals alone cannot establish equivalence.

- **Categories:** Implementation, Verification
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Pending evaluation; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** alternative_policy; counterpoint; earlier static reading and separately dated execution summary.
- **Context:** Pinned MoneyPHP edition; BCMath/GMP and integer-minor native profile.
- **Limitations:** Alternative policy is not a general upstream defect. Retained 8/12 result includes three mismatches and one unsupported case; it was not rerun here.
- **Attribution:** MoneyPHP authors; attributed Codex comparisons and external evaluation in source record.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Senior engineers, Architects, CTOs, Accountants
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0001
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0001](../../../experts/code-evidence/rules/CE-RULE-0001.json) (JSON pointer `/evidence/0`).

## KI-ASSET-0003

**Exact storage can still cross multiple precision boundaries** — flagship selection

The selected MoneyPHP path has an intermediate scale boundary followed by integer-minor rounding.

- **Categories:** Implementation, Engineering
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Pending evaluation; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** potential_conflict; static branch explanation plus dated bounded result.
- **Context:** Selected BCMath calculator and supported native inputs.
- **Limitations:** The retained 6/12 result is a selected profile, not whole-library quality. Alternative calculators and resource limits require separate evaluation.
- **Attribution:** MoneyPHP authors and attributed source investigators.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Senior engineers, Architects, CTOs
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0006
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0082](../../../experts/code-evidence/rules/CE-RULE-0003.json) (JSON pointer `/evidence/6`).

## KI-ASSET-0004

**Wire incompatibility and precision loss are different questions**

GoMoney default JSON has native numeric-minor amounts, while Core interchange uses exact decimal strings.

- **Categories:** Implementation, Verification
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Pending evaluation; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** potential_conflict; static reading and separately dated codec assessment.
- **Context:** Default callbacks only; custom callbacks and finer native representations differ.
- **Limitations:** Retained 9/25 score includes mismatches and unsupported inputs; rejecting Core strings is a wire mismatch, not by itself observed numeric precision loss.
- **Attribution:** GoMoney authors and attributed investigators.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Senior engineers, Architects, AI-assisted teams
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0010
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0077](../../../experts/code-evidence/rules/CE-RULE-0030.json) (JSON pointer `/evidence/1`).

## KI-ASSET-0005

**A helper counterexample needs an applicable public path**

The GMP fractional-comparison observation is confined to a helper and does not establish failure for every integer-minor Money comparison.

- **Categories:** Implementation, Engineering
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Inconclusive; normative: No established normative relationship; publication: Publicly available; institutional_maturity: Available
- **Source status:** suspected_defect; no conformance summary on this finding.
- **Context:** Equal integer parts and fractional helper inputs under GMP.
- **Limitations:** Static branch traced, not executed; applicability to public Money operations must be demonstrated before a defect claim.
- **Attribution:** MoneyPHP authors; attributed source analyst.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Senior engineers, Researchers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0085](../../../experts/code-evidence/rules/CE-RULE-0025.json) (JSON pointer `/evidence/1`).

## KI-ASSET-0006

**Calculation scale is not a currency-wide constant**

REV-0001 distinguishes an application quantum from the existing obligation to declare precision reduction.

- **Categories:** Research, Engineering
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Supports a normative requirement; publication: Publicly available; institutional_maturity: Available
- **Source status:** supported_with_limits; evidence_ready; source findings pending_validation.
- **Context:** Existing critical consideration and EVD-0001 attribution; source not reopened.
- **Limitations:** Equations and worked financial calculations were not independently validated. Findings remain pending_validation.
- **Attribution:** Source authors as recorded in EVD-0001; distinguish their model from reviewer inference.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, Senior engineers, Accountants
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0001
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [REV-0001](../../../experts/research/allFindings.json) (JSON pointer `/reviews/76`); [REV-0001](../../../experts/research/allFindings.md#rev-0001).

## KI-ASSET-0007

**A rejected conflict is knowledge worth preserving** — flagship selection

REV-0011 rejects the proposed inference that an editing convenience establishes destructive historical rewriting.

- **Categories:** Research, Engineering
- **Domain:** Audit
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Contradicted; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Under investigation
- **Source status:** not_supported for proposed conflict; limited; not_recommended.
- **Context:** Unspecified lifecycle/record status in the cited article.
- **Limitations:** not_recommended for a positive source/Core conflict claim. DOI and source context need clarification; do not rehabilitate the hypothesis through this inventory.
- **Attribution:** Original source authors and critical reviewer remain distinct.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, Auditors, Contributors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0021
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [REV-0011](../../../experts/research/allFindings.json) (JSON pointer `/reviews/86`); [REV-0011](../../../experts/research/allFindings.md#rev-0011).

## KI-ASSET-0008

**A coherent snapshot can still be too old** — flagship selection

REV-0035 separates snapshot coherence, business freshness and supplied-observation checks.

- **Categories:** Research, Engineering
- **Domain:** Workflow
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** supported_with_limits; evidence_ready; pending financial validation.
- **Context:** TxCache discussion and reviewer-created financial scenarios.
- **Limitations:** Partial source reading; no cache implementation/performance validation. No universal TTL or new Core freshness rule.
- **Attribution:** TxCache authors as recorded in EVD-0035; financial examples are reviewer inference.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, Architects, Auditors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [REV-0035](../../../experts/research/allFindings.json) (JSON pointer `/reviews/109`); [REV-0035](../../../experts/research/allFindings.md#rev-0035).

## KI-ASSET-0009

**A finite case set has a defined evidential scope**

REV-0025 explains why case existence, executed observations and universal correctness are different claims.

- **Categories:** Research, Verification
- **Domain:** Verification
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** supported_with_limits; evidence_ready; analogy explicitly reviewer-inferred.
- **Context:** Benchmark discussion applied as a bounded methodological analogy.
- **Limitations:** The notebook mentions 1,823 cases at its historical baseline; current manifest has 1,874. Do not rewrite the research source or present the old count as current.
- **Attribution:** Benchmark source authors; FinKore reviewer interpretation.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, CTOs, Auditors, Contributors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0020
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [REV-0025](../../../experts/research/allFindings.json) (JSON pointer `/reviews/100`); [REV-0025](../../../experts/research/allFindings.md#rev-0025).

## KI-ASSET-0010

**Overflow can lose magnitude rather than small change** — flagship selection

Elaine Richardson reports a COBOL overflow incident and its operational significance.

- **Categories:** Historical and professional, Engineering
- **Domain:** Money
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Interview 001 approved by interviewee 2026-11-12; local mapping still pending_validation.
- **Context:** Published first-person recollection; not a reproduced financial experiment.
- **Limitations:** Do not reconstruct the omitted supplementary account or identify confidential systems. Historical claims remain attributable recollections.
- **Attribution:** Elaine Richardson; FinKore editorial note is separate.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** General, Legacy engineers, Mainframe specialists, Junior developers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0006
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [experts/legacy/interviews/001-elaine-richardson.md](../../../experts/legacy/interviews/001-elaine-richardson.md#3-do-you-remember-any-strange-rules-unusual-code-or-unexpected-situations-that-taught-you-something-important-especially-things-that-might-look-unnecessary-today-but-had-a-very-good-reason-to-exist); [LGC-0001](../../../experts/legacy/traceability.json).

## KI-ASSET-0011

**Retry and batch dependency are separate operational questions**

Elaine discusses duplicate risks on rerun and stale downstream inputs after a failed batch.

- **Categories:** Historical and professional, Engineering
- **Domain:** Workflow
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Approved interview; reviewed local mappings, financial validation pending.
- **Context:** Batch-operation experience, separate from per-operation failure atomicity.
- **Limitations:** Do not generalize the opinion that real-time processing removes all these problems. No exactly-once or global freshness guarantee follows.
- **Attribution:** Elaine Richardson; analyst relationships are separate.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Legacy engineers, Mainframe specialists, Architects, Auditors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0008, KI-ASSET-0026
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [experts/legacy/interviews/001-elaine-richardson.md](../../../experts/legacy/interviews/001-elaine-richardson.md#follow-up-questions); [LGC-0006](../../../experts/legacy/traceability.json); [LGC-0007](../../../experts/legacy/traceability.json).

## KI-ASSET-0012

**Modernization preserves meaning, not just syntax** — flagship selection

Otilia Borges frames business-rule preservation and the ability to evaluate generated code as central modernization concerns.

- **Categories:** Historical and professional, Engineering
- **Domain:** Modernization
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Interview 002 approved for publication, maintainer-confirmed 2026-11-17.
- **Context:** Interview questions 4–5; question 2 historical policy change and question 3 reporting incident provide separate context.
- **Limitations:** No automatic COBOL-to-Java equivalence, AI reliability guarantee or independently verified chronology. Credentials remain the interviewee's own statements.
- **Attribution:** Otilia Borges; do not transfer her credentials to the founder.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** General, Legacy engineers, Mainframe specialists, AI-assisted teams, CTOs
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0019
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [experts/legacy/interviews/002-otilia-borges.md](../../../experts/legacy/interviews/002-otilia-borges.md#4-have-you-ever-been-involved-in-replacing-or-modernizing-an-old-financial-system-what-were-the-biggest-challenges-and-what-lessons-did-you-take-away); [LGC-0008](../../../experts/legacy/traceability.json); [LGC-0010](../../../experts/legacy/traceability.json).

## KI-ASSET-0013

**Department completion is not end-to-end completion** — flagship selection

Vandeir Silva's operational account illustrates why completion has to identify its scope.

- **Categories:** Specialist, Engineering
- **Domain:** Workflow
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Supports a normative requirement; publication: Publicly available; institutional_maturity: Available
- **Source status:** Reviewed comparison; independent_validation pending_validation; publication status not_recorded in local comparison.
- **Context:** Analytical comparison and interview answer 10; operational banking perspective.
- **Limitations:** Does not define universal payment finality or settlement. Source biography is supplied; record publication_authorization is separate from existing Learn selection.
- **Attribution:** Vandeir Silva's account; FinKore analyst comparison and editorial translation.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** General, Financial professionals, Auditors, CTOs
- **Accessibility:** Context needed
- **Visibility:** Existing Reviews reader and selected rule cards; README lacks a direct Reviews route.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0015
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [ER-0001-F01](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f01); [ER-0001-F01](../../../experts/reviews/traceability.json).

## KI-ASSET-0014

**Approval concerns identified facts and authority**

ER-0001-F07 relates adjustment authorization to an identifiable financial subject and content.

- **Categories:** Specialist, Engineering
- **Domain:** Approvals
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Supports a normative requirement; publication: Publicly available; institutional_maturity: Available
- **Source status:** Reviewed comparison with pending independent validation.
- **Context:** Answer 15 and comparison with CoreDoc approval rationale.
- **Limitations:** One operational account does not certify a general approval system or establish every institution's policy.
- **Attribution:** Vandeir Silva; analyst interpretation kept distinct.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Accountants, Auditors, Financial professionals, Tech Leads
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0016
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [ER-0001-F07](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f07); [ER-0001-F07](../../../experts/reviews/traceability.json).

## KI-ASSET-0015

**Declared guard dependencies are an explicit coverage boundary**

WORKFLOW-GUARD-004 has an existing obligation without a standardized portable dependency-declaration representation.

- **Categories:** Normative, Verification, Engineering
- **Domain:** Workflow
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Stable requirement; PARTIAL portable artifact coverage.
- **Context:** Same supplied facts, external dependence and definition context.
- **Limitations:** PARTIAL does not waive the obligation. No new declaration schema, provider API or portable error is inferred.
- **Attribution:** FinKore contract authors/contributors.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Architects, Researchers, Senior engineers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [WORKFLOW-GUARD-004](../../../spec/workflow/guards.md); [conformance/traceability.md](../../../conformance/traceability.md#interpreting-the-five-partial-requirements).

## KI-ASSET-0016

**Approval changes must retain their factual basis**

Current Approval validity and the worked example distinguish historical decisions from present effectiveness after relevant facts change.

- **Categories:** Normative, Verification
- **Domain:** Approvals
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Stable Core requirements; existing non-normative worked example.
- **Context:** Declared context, scoped identity and material facts supplied by consuming policy.
- **Limitations:** No universal materiality, authentication, delegation or approval migration policy.
- **Attribution:** FinKore contract contributors; consumers own business policies.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Accountants, Auditors, Tech Leads, Fintech founders
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [APPROVAL-VALIDITY-003](../../../spec/approvals/validity.md); [docs/implementation-guide.md](../../../docs/implementation-guide.md#approval-effectiveness-after-a-fact-change).

## KI-ASSET-0017

**Redaction preserves evidence that history exists**

Audit redaction protects permitted content while retaining essential evidence and a redaction event.

- **Categories:** Normative, Verification
- **Domain:** Audit
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Stable Core obligations and documented non-goals.
- **Context:** Policy-authorized redaction within the portable Audit contract.
- **Limitations:** No regulatory retention/disposal conclusion, legal compliance opinion or physical deletion architecture.
- **Attribution:** FinKore contract authors/contributors.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Auditors, Financial professionals, Architects
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [AUDIT-REDACTION-001](../../../spec/audit/redaction.md); [CORE-003.4](../../../docs/coreDoc/core-doc.md#core-0034-redaction-preserves-evidence-of-history).

## KI-ASSET-0018

**Four evolution verbs carry different obligations**

Correction, reversal, void and supersession preserve source facts while expressing distinct permitted evolution.

- **Categories:** Normative, Verification
- **Domain:** Financial Entities
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Stable financial contract; worked examples are non-normative.
- **Context:** Explicit source/related identity, evolution kind, Audit evidence and failure observation.
- **Limitations:** No ledger reversal entries, accounting dates, finality policy or inferred eligibility from a state label.
- **Attribution:** FinKore contract authors/contributors.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Senior engineers, Accountants, Auditors, Fintech founders
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0017
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [ENTITY-EVOLUTION-004](../../../spec/entities/evolution.md); [docs/implementation-guide.md](../../../docs/implementation-guide.md#four-distinct-entity-evolution-requests).

## KI-ASSET-0019

**Machine-readable semantics do not grant execution privileges**

The Agentic Contract makes operations discoverable and governable while consumers supply executable tools and authorization.

- **Categories:** Engineering
- **Domain:** Agentic
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Documentation contract available; executable integration external.
- **Context:** 20 canonical IDs and ordinary financial preconditions for machine clients.
- **Limitations:** No hosted agent, demonstrated universal AI workflow, transport or financial correctness guarantee. Idempotency remains unspecified.
- **Attribution:** FinKore contract contributors; consumer integrations remain consumer-owned.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** AI-assisted teams, Architects, Senior engineers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0020
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [finkore.money.add](../../../agentic/operations.md#finkoremoneyadd); [agentic/safety.md](../../../agentic/safety.md#no-hidden-agent-mode).

## KI-ASSET-0020

**Cases describe defect resistance, not executed outcomes** — flagship selection

Manifest discovery, paired controls, unchanged state and exact comparison encode useful verification knowledge independently of any runner.

- **Categories:** Verification, Engineering
- **Domain:** Verification
- **Institutional area:** Core
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Published artifacts; coverage labels remain distinct from execution.
- **Context:** DOWN/FLOOR negative pair and consumer-owned comparison/reporting.
- **Limitations:** 1,874 vectors are case designs, not 1,874 passing tests. Native ownership and diagnostic boundaries need other evidence.
- **Attribution:** FinKore case designers and contributors.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Junior developers, Senior engineers, Auditors, AI-assisted teams
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [conformance/consumer-guide.md](../../../conformance/consumer-guide.md#case-applicability); [money.divide.negative-down-001](../../../conformance/money/rounded-division.json); [money.divide.negative-floor-001](../../../conformance/money/rounded-division.json).

## KI-ASSET-0021

**Evidence has several independent approval states** — flagship selection

Collection curation, freshness, independent validation and editorial publication selection are separate states.

- **Categories:** Engineering, Verification
- **Domain:** Knowledge methodology
- **Institutional area:** Cross-cutting
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Saved global index reports current; optional read-only recomputation detects stale Research/Legacy contract-revision metadata (55dd866 to b36794d). Independent validation and curation were not renewed.
- **Context:** Global navigation derives from collection-local curation; Learn has an explicit selected snapshot.
- **Limitations:** Current indexes do not renew financial validation or authorize new findings. Multiple links are not independent studies. Optional shared-index synchronization does not pass at this baseline; source counts are persisted metadata, qualified by the recorded read-only comparison.
- **Attribution:** Collection authors and attributed reviewers; automated views add no authorship.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, Contributors, Auditors, Professional partners
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [experts/README.md](../../../experts/README.md); [experts/code-evidence/README.md](../../../experts/code-evidence/README.md#traceability-and-freshness); [learn/evidence-selection.json](../../../learn/evidence-selection.json).

## KI-ASSET-0022

**The removal of maintained implementations clarified ownership**

The 0.9.8 scope transition separates contract maintenance from consumer-owned execution; older implementation results remain historical.

- **Categories:** Institutional, Engineering
- **Domain:** Repository architecture
- **Institutional area:** Cross-cutting
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Deprecated or discontinued
- **Source status:** Historical implementation and verification surfaces discontinued.
- **Context:** Git 64a5ad4 and subsequent stable contract publication.
- **Limitations:** No current maintained reference implementation, language package or runner. Historical code not rebuilt; an external reference in a discussion remains externally owned.
- **Attribution:** Git records Will Gittens as integrator; underlying work may be AI-assisted or collective.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Architects, CTOs, Recruiters, Contributors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [docs/releases/README.md](../../../docs/releases/README.md).

## KI-ASSET-0023

**Participation is available while several programs remain prospective**

Network provides discussion routes; Club activities are shaped, Contests has no open event, Angel has no funding/applications.

- **Categories:** Institutional
- **Domain:** Participation
- **Institutional area:** Network
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Routes available; program stages distinct.
- **Context:** Existing invitations and explicitly qualified program intentions.
- **Limitations:** Do not count proposed events, grants or partnerships as operational; existing support acknowledgement has limited documented scope.
- **Attribution:** Project maintainer and actual participants; no membership/adoption count inferred.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** General, Contributors, Professional partners, Fintech founders
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [learn/network.html](../../../learn/network.html).

## KI-ASSET-0024

**Institutional identity has a bounded approval record**

Milestone 01 records the founder's acceptance of identity, architecture, tagline and positioning principles without changing the Core.

- **Categories:** Institutional, Engineering
- **Domain:** Governance
- **Institutional area:** Cross-cutting
- **Classification:** investigation: Investigated; evidence: Supported within stated scope; normative: Related but non-normative; publication: Publicly available; institutional_maturity: Available
- **Source status:** Accepted institutional baseline; technical authority unchanged.
- **Context:** Founder acceptance on 2026-11-25 and existing final integration authority.
- **Limitations:** Not external financial validation, credentials, legal incorporation or authorization to publish every asset.
- **Attribution:** Founder approval statement; inspectable documents integrated by Will Gittens, independent authorship not implied.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Recruiters, Professional partners, Contributors, CTOs
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0022
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [INST-D001](../../../docs/institutional/decision-log.md#approval-record); [CONTRIBUTING.md](../../../CONTRIBUTING.md#open-contributions-and-maintainer-authority).

## KI-ASSET-0025

**A day-count name does not determine all endpoint policy**

Existing day-count comparisons distinguish conventions, calendar assumptions and endpoints.

- **Categories:** Implementation, Engineering
- **Domain:** Deferred financial domains
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Pending evaluation; normative: No established normative relationship; publication: Publicly available; institutional_maturity: Under investigation
- **Source status:** alternative_policy; candidate family CE-RULE-0004.
- **Context:** Compare declared day-count conventions at the pinned editions before inferring equivalence.
- **Limitations:** This behavior is not currently defined by FinKore Core. The candidate does not add interest/day-count semantics to the Core.
- **Attribution:** Pinned upstream library authors and attributed source investigators.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Researchers, Accountants, Senior engineers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0038](../../../experts/code-evidence/rules/CE-RULE-0004.json) (JSON pointer `/evidence/2`).

## KI-ASSET-0026

**Idempotent creation needs a bounded identity and effect**

CE-FINDING-0052 records request representation and replay scope as an investigation candidate.

- **Categories:** Implementation, Engineering
- **Domain:** Deferred financial domains
- **Institutional area:** Experts
- **Classification:** investigation: Investigated; evidence: Pending evaluation; normative: No established normative relationship; publication: Publicly available; institutional_maturity: Under investigation
- **Source status:** not_critically_reviewed; candidate rule family.
- **Context:** Pinned external java-payment-core path and recorded request scope.
- **Limitations:** not_critically_reviewed; no new portable idempotency error, replay contract or concurrent-execution guarantee.
- **Attribution:** External implementation authors; source analyst attribution in canonical records.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Architects, Senior engineers, Researchers
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** KI-ASSET-0027
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [CE-FINDING-0052](../../../experts/code-evidence/rules/CE-RULE-0027.json) (JSON pointer `/evidence/0`).

## KI-ASSET-0027

**A public dialogue keeps idempotency limits visible**

Discussion 29 contains attributed implementation experience, maintainer questions and explicit uncertainty about portable guarantees.

- **Categories:** Institutional, Implementation, Engineering
- **Domain:** Deferred financial domains
- **Institutional area:** Network
- **Classification:** investigation: Investigated; evidence: Inconclusive; normative: No established normative relationship; publication: Publicly available; institutional_maturity: Available
- **Source status:** Public exploratory discussion, including attributed response from lmoraesdev.
- **Context:** Cached public thread read on 2026-11-25; participants discuss commit effect, replay, conflict, retention and recovery.
- **Limitations:** Not a normative decision or a maintained FinKore reference implementation. Remote thread not commit-pinned; later edits or additional comments are outside the snapshot.
- **Attribution:** Will Gittens and Leandro Moraes / lmoraesdev; each retains their statements.
- **Founder relationship:** Project maintenance/integration context only; no exclusive authorship inferred. See founder-contributions.md.
- **Audiences:** Architects, Researchers, Senior engineers, Auditors
- **Accessibility:** Context needed
- **Visibility:** Canonical collection index; significance requires contextual explanation.
- **Editorial potential:** Bounded explanatory use; see the editorial register for readiness and priority.
- **Publication restrictions:** Existing source availability is not authorization for new publication. Preserve attribution, source qualifications and existing editorial/participant selection; no new publication authorized here.
- **Related assets:** None selected
- **Contradictory assets:** No contradiction asserted
- **Last inventory review:** 2026-11-25

**Canonical sources:** [External project discussion](https://github.com/willgittens/FinKore/discussions/29).
