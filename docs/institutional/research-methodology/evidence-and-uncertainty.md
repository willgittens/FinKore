# Evidence, claims and uncertainty

This qualitative assessment framework is **proposed** under METH-D001/003.
It explains a claim without assigning universal evidence scores or unsupported
confidence percentages. Existing collection statuses remain canonical.

## Separate eight elements

Every substantial finding should make these distinguishable, using an existing
record plus a worksheet only where useful: (1) original source; (2) direct
observation; (3) analyst interpretation; (4) proposed claim; (5) supporting
evidence; (6) contradictory evidence; (7) presently justified conclusion;
(8) remaining limitations. A reference or exact excerpt alone is not a conclusion.

## Qualitative dimensions

| Dimension | Assessment question / useful recorded values |
| --- | --- |
| Source identity | Is the exact edition/person/work identified, partial or unknown? |
| Provenance | Can the record be traced to the original, a derivative or an unverified attribution? |
| Directness | Direct observation, source-reported result, analytical inference or hypothesis? |
| Investigation completeness | Which functions/pages/answers were investigated, and what was omitted? |
| Relevance | Does it address this claim or only a neighboring topic? |
| Contextual applicability | Do units, lifecycle, system assumptions and population match? |
| Reproducibility | Locatable text, reproducible method, retained execution summary only, or unavailable? |
| Independence | Distinct origin demonstrated, related origin, or unknown? |
| Methodological transparency | Are selection, inspection and analysis methods explicit, partial or absent? |
| Internal consistency | Do definitions, statements and results agree, or is there an unresolved conflict? |
| External consistency | Consistent or conflicting with identified sources; not checked is a valid state. |
| Known limitations | What could materially change or defeat the inference? |
| Review status | Who reviewed what, when, with what independence and unresolved objections? |
| Temporal relevance | Exact edition/period, current applicability checked or historical only? |
| Jurisdictional relevance | Relevant jurisdiction established, not applicable or unresolved? |

“Unknown”, “not checked” and “not applicable” require an explanation when material.
Do not average these dimensions into a maturity ranking. Strong source identity
cannot compensate for missing applicability; many dependent sources cannot
compensate for a missing direct observation.

## Evidence profiles and local semantics

| Type | What it can establish | Characteristic boundary |
| --- | --- | --- |
| Academic finding | What a located publication reports under its methods/assumptions. | Access, source quality, model validity and transfer to finance remain separate. |
| Documented implementation behavior | A scoped static path/definition at a pinned edition. | Reachability/configuration and execution may be untested. |
| Executable implementation observation | A recorded run's observed result and state in a stated environment. | Only those inputs, configuration and observation extent. |
| Existing test result | What a retained dated report says passed/failed. | Reuse is not a fresh reproduction; denominator/exclusions matter. |
| Reproduced conformance behavior | Consumer-owned observation matched specific defined expectations. | Does not prove the expectations universally financially correct. |
| Professional experience / historical record | Attributed recollection or contemporary account of particular constraints. | Memory, selection, chronology and corroboration limits. |
| Specialist opinion / scoped expert conclusion | A stated judgment or reviewed answer within relevant expertise. | Not whole-contract endorsement, legal advice or audit unless actually performed. |
| Regulatory source | Applicable authoritative text for a specified jurisdiction/date, if verified. | Interpretation and applicability need suitable review; none newly investigated here. |
| Normative project requirement | What the current FinKore contract requires. | Authoritative for conformance, not independent evidence of real-world correctness. |
| Analytical inference / research hypothesis | A reasoned interpretation or proposition to investigate. | Must not be attributed to the original source without support. |

No additional source category or schema migration is necessary for M03.
Preserve CE `relationship`/`qualification` and comparison dispositions; research
reading extent, assessment/readiness/progress/current-version flags; Legacy
section roles and `pending_validation`; ER evidence roles and translation context.
Keep curation, freshness, independent validation, publication authorization,
editorial eligibility and normative acceptance separate. M02's discovery labels
annotate value and relationships; they do not replace these source semantics.

For a claim, a compact evidence profile states what the sources establish,
support directness, applicable conditions, reproducibility, contradiction,
review needed and unknowns. The [evidence matrix](templates.md#evidence-matrix)
links both support and opposition. See [cases](cases.md) for filled examples.

## Claim assessment vocabulary

These proposed claim states apply to a bounded statement, not all sources or a
whole institution. They are deliberately not written into existing catalog enums.

| State | Criterion |
| --- | --- |
| Proposed | Explicit proposition exists; adequacy not yet assessed. |
| Supported within scope | Direct evidence and justified inference support the stated context; material objections addressed and review extent recorded. |
| Partially supported | Some clauses/contexts supported; unsupported portions identified. |
| Contradicted | Identified evidence defeats the claim under matching context; state whether decisive or provisional. |
| Inconclusive | Available evidence does not justify support or contradiction. |
| Context-dependent | Different outcomes hold under explicitly different conditions; do not flatten into a universal claim. |
| Pending review | Intended assessment awaits a named review scope; no implied acceptance. |
| Superseded | Later claim/version replaces it with a reason and link. |
| Withdrawn | Claim deliberately retracted with attributable reason; original remains in history. |

Research `evidence_ready` is readiness for a bounded evidence use, not “supported
within scope” for every derived claim. `not_recommended` may reject a proposed
interpretation rather than discredit the original publication. `reviewed` curation
can coexist with pending independent validation and unrecorded publication consent.

## Cross-source comparison and triangulation

Start from the same question and compare exact meaning, lifecycle, units, dates,
population, methods and claim scope. Record source identity, original observation,
interpretation, support/conflict/qualification, dependence and missing perspectives.
Triangulation means testing a claim against relevant, sufficiently distinct
evidence. Complementarity can broaden context without independent confirmation.
Use the [cross-disciplinary worksheet](templates.md#cross-disciplinary-finding);
leave missing source categories absent with a reason.

Label the relationship as independent corroboration, complementary context,
repeated dependent observation, cross-disciplinary interpretation, contradiction
or incomplete triangulation as appropriate. One suitable authoritative source can
justify a well-scoped conclusion; many weak or dependent sources may not.

Authority is claim-specific. Code is direct evidence of that edition's mechanism;
execution is direct evidence of a run; a paper supports what its method establishes;
an interview reports experience; a domain specialist contributes bounded judgment;
law is relevant to its verified jurisdiction/time; FinKore's specification owns
FinKore's expectations. None is universally superior. When the question is whether
a vector conforms to the contract, use normative sources. When questioning whether
that requirement is financially appropriate, quoting the requirement back is circular.

Multiple citations to one work, one speaker's answers and a generated index over
the same finding are one underlying origin. Disclose common code, dependencies,
datasets, guidance and AI analysis. Unknown independence precludes a claim of
independent corroboration. Existing bindings may show later rationale support;
they do not prove the research historically caused the requirement.

## Contradictions, negative findings and reopening

Classify the apparent disagreement before trying to resolve it:
terminology/unit mismatch; source/version difference; operational context or
lifecycle difference; alternate valid policy; static/execution discrepancy;
empirical disagreement; normative inconsistency; translation/attribution problem;
missing evidence; or unresolved financial/jurisdictional interpretation.

1. Preserve the exact conflicting claims and locators, who identified the issue,
   date, affected downstream claims and intended use. Do not silently reconcile them.
2. Normalize terminology and units transparently; check edition, configuration,
   lifecycle, source access, dependence, translation and observation method.
3. Test alternative explanations and look for disconfirming evidence. Reproduce
   only when authorized and feasible; retain failed access and unsupported runs.
4. Record whether the conflict is resolved by context, supports a bounded alternative,
   refutes a hypothesis, exposes a contract gap, or remains unresolved. Assign a
   review need and next action; do not decide by counts or prestige.
5. Hold only claims whose intended use depends on the missing conclusion. Retain
   valuable observations and educational outcomes. Route actual financial changes
   through existing governance; do not change expected results to hide disagreement.

For uncertainty record what is unknown, why, affected conclusions, plausible
interpretations, control/financial consequence, evidence needed, owner/next step
and limits on use. No timetable or specialist availability should be invented.

Keep rejected hypotheses, negative results, inaccessible sources and inconclusive
questions with their original context, assessment reason and non-action decision.
REV-0011 in [Case C](cases.md#case-c-a-proposed-conflict-not-supported) illustrates
why “not supported” can improve knowledge. It does not erase the initial finding
or establish that the source is wrong.

Reopen when a source/contract changes materially, a counterexample appears,
translation/attribution is challenged, a specialist supplies new context, an
implementation reports a mismatch, or formerly unavailable evidence becomes
accessible. Preserve the earlier version and decision; record the trigger/date,
impact, new scope, responsible reviewer, links and any dependent copy needing
correction. Rebuilding a view alone is neither reopening nor review. Use
[contradiction](templates.md#contradiction) and
[correction](templates.md#research-correction) worksheets only where needed.
