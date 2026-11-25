# Shared research framework

This common lifecycle is **accepted** under METH-D001, effective 2026-11-25. Collection procedures and
financial governance remain established as described in [current practices](current-practices.md).
The method aims to make a useful conclusion inspectable, including an inconclusive
or non-normative conclusion. It does not reward finding support for the existing Core.

## Lifecycle

```mermaid
flowchart TD
    Q[Question and scope] --> D[Discover and select sources]
    D --> I[Investigate within recorded access limits]
    I --> O[Record observations separately from interpretation]
    O --> A[Assess claims and compare relevant sources]
    A --> C{Contradiction or gap?}
    C -->|Yes| U[Preserve disagreement and uncertainty]
    U -->|Further evidence needed| D
    U --> R[Review findings and open questions]
    C -->|No known conflict| R
    R -->|Revise scope or interpretation| Q
    R --> N[Non-normative knowledge or inconclusive outcome]
    R --> G[Optional normative evaluation under existing governance]
    G -->|Not accepted or deferred| N
    G -->|Maintainer accepts coordinated change| S[CoreDoc alignment then specification]
    S --> V[Conformance artifacts and Agentic metadata as applicable]
    V --> F[Artifact checks and consumer-owned execution feedback]
    F -->|Gap or mismatch| Q
    N --> P[Publication only with separate authorization]
    P --> X[External criticism, correction or new evidence]
    F --> X
    X -->|Reopen with reason and preserved history| Q
```

Sources can arrive before a formal question; frame the question before making a
claim. Cross-source comparison is useful when relevant material exists, never a
requirement to manufacture diversity. An inaccessible source can end in a scoped
gap. Findings can be retained privately or in existing public catalogs without a
new publication. Supersession preserves the earlier claim and reason.

## Stages and completion criteria

For every stage below, the investigator records source references and dates in
the existing collection record or a linked worksheet. A named human maintainer
owns consequential decisions; AI can assist the listed activity but cannot
approve itself. Review means the appropriate level in
[governance](governance-and-review.md#review-levels), not mandatory external review
for every note. Shared fields can be unknown with a reason; fabricated metadata
never satisfies completion.

| Stage / purpose | Inputs and activities; AI assistance | Metadata and output | Completion / failure | Human and review responsibility; traceability |
| --- | --- | --- | --- | --- |
| Question / define what could be learned | Problem, source, criticism, Core assumption or consumer feedback; formulate alternatives and falsifiers. AI can suggest questions. | Question, origin, scope, assumptions, owner, intended use; question worksheet. | Bounded answerable question or explicit reason it is exploratory. Failure: conclusion assumed in wording. | Investigator proposes, maintainer checks consequential scope; link originating issue/source/requirement. |
| Discovery / locate relevant perspectives | Search catalog, primary literature or repositories; log relevant inclusions, exclusions and unavailable material. AI can draft search queries. | Query/date/selection reasons/access/dependencies; source set. | Adequate declared search boundary, not exhaustive coverage. Failure: only confirming sources selected without disclosure. | Investigator assesses relevance and bias; source IDs and discovery provenance. |
| Investigation / inspect actual material | Pinned source and collection procedure; trace function, read permitted text, preserve interview context. AI can navigate and extract. | Version, locator, access extent, methods, tool context; direct observations. | Evidence locatable within stated scope. Failure: metadata presented as full reading or static reading as execution. | Investigator verifies excerpts and scope; specialist checks where needed; exact original references. |
| Interpretation / develop candidate meaning | Separate observations, hypotheses, alternative explanations and implications. AI can compare. | Claim, supporting and opposing observations, assumptions; draft finding. | Inference distinguished from source statement. Failure: attributed conclusion absent from source. | Analyst accountable for interpretation; retain local finding IDs and original statement. |
| Assessment / test adequacy | Apply qualitative dimensions and claim-specific authority; compare sources/dependencies. AI can seek counterexamples. | Evidence matrix, limits, claim status, uncertainty; scoped conclusion or gap. | Conclusion no broader than evidence, including negative outcomes. Failure: counts or authority replace analysis. | Reviewer tests context and circularity; source-to-claim links, not invented causal history. |
| Review / challenge meaning and use | Check sources, contradictions, rights, translation and implications. AI may perform labeled adversarial checks. | Reviewer role/identity, date, extent, disagreements, disposition; revised finding. | Required review for intended use completed or explicit hold. Failure: same-agent check called independent validation. | Maintainer assigns accountable human review; reviewer comments and unresolved objections preserved. |
| Outcome / choose justified destination | Educational knowledge, partial answer, rejection, normative candidate or no action. AI can prepare copy. | Rationale, residual gaps, permissions, next action; retained finding or proposal. | Outcome and limits clear. Failure: every finding forced into Core. | Maintainer accepts institutional use; existing financial governance owns normative acceptance; separate publication selection. |
| Feedback / correct and reopen | New edition, counterexample, criticism, changed law/context or consumer execution. AI can identify impacted links. | Trigger/date, affected claim/version, correction reason, successor and review; reopened question or corrigendum. | Dependents assessed, history preserved. Failure: overwrite evidence or silently refresh approvals. | Maintainer owns correction and scope; update actual publication separately, link prior and replacement records. |

## Research questions

Use [the question worksheet](templates.md#research-question) inside the existing
issue, Discussion, collection note or investigation. A local worksheet reference
is enough; this package does not establish a mandatory RQ registry or rename CE,
REV, EVD, LGC or ER records. Origins include operational problems, implementation
differences, literature, professional memory, specialist input, Core assumptions,
unexplained conventions, conformance limits, public dialogue and criticism.

Each question records identifier/title/question, motivation and origin, domain
and context, existing knowledge and related assets, assumptions and competing
hypotheses, source categories, in/out scope, expected evidence, current state,
review needs and possible outcomes. Ask what could disprove the hypothesis.
Do not presume a portable rule is needed before investigating context.

Question states below are worksheet vocabulary, **not source-status migrations**.

| State | Entry / exit meaning | Existing local status relationship |
| --- | --- | --- |
| Proposed | Question recorded; scope not settled. | Candidate/deferred source annotations can motivate it; no equivalence implied. |
| Scoped | Context, exclusions and evidence plan explicit. | Can coexist with a CE edition `not_started`. |
| Under investigation | Active inspection with scope/access recorded. | CE partial reading or research partial reading describes sources, not question closure. |
| Evidence collection complete | Declared search/reading boundary reached. | Does not mean every source fully read; enumerate unavailable sources. |
| Under analysis | Observations compared and hypotheses tested. | Local findings/reviews may still be pending validation. |
| Awaiting specialist input | Exact unresolved question and requested expertise stated. | Not automatically a global publication or development block. |
| Awaiting review | Draft finding ready for the required bounded review. | Research `evidence_ready` is an input, not human approval. |
| Partially answered | Some subquestions answered; remainder explicit. | Preserve local readiness/assessment independently. |
| Inconclusive | Insufficient or irreconcilable evidence within scope. | `needs_more_evidence` may explain it, but is not synonymous. |
| Answered within scope | Bounded conclusion and limitations reviewed for intended use. | Source may still require independent financial validation. |
| Rejected | Stated hypothesis or question framing rejected with reason. | `not_recommended` can be a positive result of analysis, as REV-0011 demonstrates. |
| Superseded | Later framing/version replaces this question; link successor. | Historical catalog versions remain preserved. |
| Reopened | Dated new trigger requires renewed investigation. | Changed-source `needs_recheck` is one trigger, not automatic substantive rejection. |

States can loop and branch; “collection complete” can return to discovery. Record
who changed a consequential state, when, why and what remains unresolved. A useful
closure may be support, contradicted hypothesis, multiple context-valid approaches,
insufficient evidence, specialist question, educational lesson, a Core limitation
or no currently actionable result. Inconclusive work is retained as knowledge.

## Proportional adoption

Routine investigation needs a bounded question, source identity/locator, actual
access, observation/inference distinction and limits. It need not fill fifteen
templates. A single compact existing record may supply all five.

For a public finding, add intended claim, counterevidence, attribution/permissions,
review scope and accountable publication decision. For a consequential financial
claim, additionally resolve material applicability and obtain the appropriate
human assessment or explicitly hold that claim. For a normative candidate, use
the existing coordinated CoreDoc/spec/conformance/Agentic process and compatibility
policy. Detailed [review levels](governance-and-review.md#review-levels) are accepted
under METH-D002; they do not retroactively invalidate accepted requirements.
