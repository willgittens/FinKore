# Reusable research worksheets

These **accepted** worksheets fill identified gaps without replacing canonical
schemas. Choose only what improves the investigation; one existing compact record
can satisfy several worksheets. Copy relevant fields into the existing collection
note, issue, Discussion or working analysis. Do not create a parallel registry,
invent IDs/approval dates, add fields rejected by a source schema, or rewrite
historical records just to fit these forms. Unknown/not applicable needs a reason
where material. Sensitive information belongs only in an authorized private process.

## Research question

```text
Existing record or local question reference / title:
Question, motivation and origin (source, problem, criticism, requirement):
Domain; operational, historical, temporal and jurisdictional context:
Existing knowledge and related canonical assets:
Assumptions; initial hypotheses and competing explanations:
What could disprove the preferred explanation?
Relevant source categories; expected evidence:
In scope / out of scope / stopping boundary:
Owner; current worksheet state; date and reason for state change:
Intended use; review needs; possible outcomes and next action:
```

## Source investigation

```text
Question/claim reference; existing source ID, type, title and author/contributor:
Canonical URL; version/commit/DOI as applicable; publication and access dates:
Retained source record/snapshot; exact section/function/page/answer:
License/rights/access restrictions, or unknown with reason:
Selection rationale, exclusions, recruitment/discovery route and known bias:
Accessibility versus actual reading/investigation extent:
Investigation method/tools/environment and omissions:
Direct observations; separate interpretation and competing explanation:
Dependencies/common origin; conflicts of interest or unknown:
Limitations, review required/completed, reviewer/date/scope and next action:
```

## Code observation

Use the [canonical rule schema](../../../experts/code-evidence/schemas/rule.schema.json)
and [repository schema](../../../experts/code-evidence/schemas/repositories.schema.json),
following [Code Evidence instructions](../../../experts/code-evidence/AGENTS.md).
Preserve CE-RULE/CE-FINDING/repository/edition identities, functions/paths/lines,
collected date, relationship, qualification and compact explanation. For a
context note where the canonical format does not supply it:

```text
Question; public operation and call-path/configuration inspected:
Representation/units/rounding/validation/state/error observations:
Static source reading / test source reading / actual execution (choose truthfully):
Alternative policy versus suspected defect; reachability and uninspected paths:
If execution: dated environment/profile, inputs, observed outcomes/state,
case IDs, denominator, unsupported cases, infrastructure failures and artifact:
Comparison context and review/freshness limits (separate from execution date):
```

## Academic finding

Reuse the [catalog format](../../../experts/research/schemas/catalog.schema.json)
and [analyst/reviewer guidance](../../../experts/research/AGENTS.md); retain origin,
REV/EVD identities and immutable snapshots. Do not create a second findings file
or replace current/historical versions manually. Suggested extraction headings:

```text
Question; source identity/version/author/DOI verification and primary URL:
Actual access/reading extent and exact locator:
Source claim; necessary short quotation or attributed paraphrase:
Methods/definitions/assumptions/results relevant to this claim:
Analyst interpretation and potential financial applicability:
Counterevidence, context/jurisdiction, equations or proofs not validated:
Existing assessment/readiness/progress; review scope and next action:
```

## Historical knowledge extraction

New interviews already use the [Legacy template](../../../experts/legacy/INTERVIEW-TEMPLATE.md).
Do not replace its participant-friendly questions with a methods questionnaire.
For analysis, supplement the existing Legacy curation with a linked note if needed:

```text
Interview/answer/version; approval wording, date, scope and actual evidence:
Participant-attributed background and known recruitment/context:
Period/platform/constraints as reported; chronology unknowns:
Reported event / recollection / opinion / causal account (distinguish):
Original statement; analyst lesson; corroboration or its absence:
Editing/translation and review extent; privacy omissions preserved:
Historical/educational value; possible relationship without normative inference:
Permission limits for intended reuse; reviewer/date and unresolved concerns:
```

## Specialist review

Reuse the [Reviews report structure](../../../experts/reviews/README.md) and
[curation schema](../../../experts/reviews/schemas/traceability.schema.json):
profile, analysis/scope and full numbered questions/answers with stable anchors.

```text
Question/claim and requested expertise; consultation/review type:
Participant-attributed qualifications, context, relationships and known interests:
Exact materials and version reviewed; issues explicitly not reviewed:
Original/displayed language, translator, translation-review scope:
Exact answer/reference; specialist statement versus analyst comparison:
Agreement, objections, alternatives and financial applicability limits:
Reviewer identity/date/scope; independence known/unknown and why:
Permission evidence/scope or not recorded; publication selection remains separate:
Next action and existing normative route if a behavior change is proposed:
```

## Evidence assessment

```text
Claim/reference and intended use:
Original source -> observation -> interpretation -> proposed claim:
Support; contradiction; presently justified conclusion; remaining limitations:
Identity; provenance; directness; investigation completeness; relevance:
Contextual applicability; reproducibility; independence; methodological transparency:
Internal/external consistency; limitations; review; temporal/jurisdictional relevance:
Claim state and rationale; original source statuses preserved:
What source establishes, conditions, contrary evidence, specialist need and unknowns:
Owner/reviewer/date/scope; next action/reopening trigger:
```

## Evidence matrix

Use as many rows as relevant, including opposing, qualifying and unavailable evidence.

| Claim ID | Source ID / exact reference | Evidence type / direct statement or observation | Context | Supports / contradicts / qualifies / unclear | Independence / common origin | Investigation extent | Limits | Review identity/date/scope |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Existing claim reference | Canonical record and locator | Separate observation from interpretation | Units, lifecycle, edition, period, jurisdiction | Explain relationship | Established / related / unknown, with reason | Actual read/run scope | Unknowns and exclusions | Actual review only |

## Implementation comparison

```text
Question and precise behavior axis; selected implementation/edition IDs:
Why selected; shared ancestry/dependencies and unrepresented contexts:
Per implementation: public path, configuration, representation and units:
Equivalent inputs/preconditions; expected contract or alternate policy:
Static/executed method; observed outputs/errors/before-after state:
Unsupported semantics, normalization choices, invalid comparisons and exclusions:
Cases/environment/date/artifact if executed; do not fabricate run evidence:
Differences, possible causes, financial significance and counterexamples:
Bounded conclusion, reviewer/date/scope, remaining gaps and reopening trigger:
```

## Cross-disciplinary finding

```text
Question/claim, domain and bounded context:
Implementation observations (canonical refs, or absent):
Academic evidence (canonical refs, or absent):
Historical/professional accounts (canonical refs, or absent):
Specialist perspective (canonical refs, or absent):
Other relevant evidence and why it is needed:
Comparison of meaning, units, lifecycle, period and jurisdiction:
Common origins/dependencies; complementarity versus independent corroboration:
Agreement, contradiction and alternate explanations:
Evidence matrix; justified interpretation and claim assessment:
Missing perspectives, limitations, review/permissions and next action:
Non-normative value; possible normative relevance (not acceptance):
```

## Contradiction

```text
Question/claim; who raised the issue and when:
Exact opposing statements with canonical source/version/locator:
Type: terminology, version, context/lifecycle, policy, static/execution,
empirical, normative, translation/attribution, evidence gap or unresolved:
Checks of units, configuration, dates, reading extent and independence:
Alternative explanations; disconfirming evidence sought; unsuccessful attempts:
Impact on financial/control claims and dependent publications:
Resolved by context / contradicted hypothesis / contract gap / unresolved:
Reason, reviewer/date/scope, remaining uncertainty and restrictions on use:
Next evidence needed, responsible function and reopening trigger:
```

## Research review

```text
Record/version; intended use; reviewer identity/role/date:
Review category and material actually checked:
[ ] Question does not assume its conclusion; scope/selection rationale explicit.
[ ] Source identity, locator, quotation and access/reading extent verified.
[ ] Original statement, observation and inference distinguishable.
[ ] Applicability/units/lifecycle/period/jurisdiction assessed where material.
[ ] Contradictions, alternatives, dependence and missing evidence visible.
[ ] Static reading, execution, old results and artifact checks distinguished.
[ ] Financial interpretation and specialist need assessed for intended use.
[ ] Attribution, rights, privacy, translation and conflicts addressed or held.
[ ] AI role, human accountability and independence limits accurately stated.
[ ] Existing local statuses, history and normative authority preserved.
[ ] Claim bounded; review gaps and downstream correction needs recorded.
Disposition: adequate for stated use / revise / hold specific claim / inconclusive:
Reasons, objections, changes made, remaining risks and next action:
```

This checklist records an actual review, not implied completion of each box.
Self-review is labeled internal; specialist approval requires an actual specialist.

## Normative candidate

```text
Existing proposal reference; financial/control problem and affected domain:
Sources/findings, counterevidence, limits and actual review records:
Current CoreDoc/spec obligations and stable IDs; existing gap or conflict:
Proposed observable behavior, assumptions, errors and failure effects:
In/out scope, deferred topics, portability/determinism and applicability:
Outcome sought: explanation / clarification / change / defer / reject:
Compatibility classification and consumer migration impact if behavior changes:
Required coordinated spec/conformance/traceability/Agentic/docs/tool work:
Blocking defects, specialist questions and rationale for bounded scope:
Existing maintainer decision reference/date/scope (pending until actual):
```

This worksheet does not accept a rule or waive the existing contribution workflow.

## Research correction

```text
Original claim/record/version; trigger and date; reporter/reference:
Factual/interpretive/attribution/translation/rights/normative/presentation issue:
Original evidence preserved; proposed correction and rationale:
Affected uses/publications/financial artifacts; material risk and interim action:
Reviewer/date/scope; unresolved disagreement and rights/privacy limitations:
Decision, responsible maintainer, successor/version and dated correction text:
Dependent updates and publication authorization; existing compatibility route:
What remains unknown; next action or reopening condition:
```

## Methodology decision

```text
Stable method decision reference; date; context and affected collections:
Existing practice and evidence; clarification/proposal/implementation/migration:
Decision or proposal; alternatives; rationale and consequences:
Compatibility and historical-record treatment; dependencies/effort:
Status; required authority and reason; actual approval reference/scope/date:
Method version/effective date if accepted; supersedes/successor if applicable:
```

Real M03 method decisions are in [the decision log](decisions-and-improvements.md#methodology-decisions).
These forms are not a new publication, legal agreement, financial schema or
requirement-ID namespace.
