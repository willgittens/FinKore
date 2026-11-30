# Six demonstrations through inspectable work

**M06 case wording accepted on 2026-11-25** under the
[founder approval](../decision-log.md#m06-acceptance). These cases
reuse M02 assets and M03 demonstrations. They are local artifact/history analysis,
not new upstream research, specialist validation or financial execution. Each
references the [canonical contribution entry](../knowledge-inventory/founder-contributions.md)
for history, role, external credit, AI involvement and publication eligibility.
They demonstrate assessable work, not certified personal competence.

## Case A: Financial domain complexity

**Contribution:** KI-FOUNDER-0003; COMP-FIN / COMP-SPEC / COMP-VERIFY.

**Problem and significance:** A familiar rounding name can hide a materially
different result for a negative amount. In the existing Money specification,
`DOWN` means toward zero and `FLOOR` means toward negative infinity. Currency and
calculation scale are separate concerns; a currency's minor-unit scale cannot
silently choose a calculation policy.

**Founder responsibility:** Accountable contract direction and stronger-contract
integration evidenced by `acd027e77b7173fda50e4fe9732aa5335e9aaeb6`. This does not
establish that Will personally originated each earlier clause or case.

**Decision and alternatives:** Retain explicit, portable rounding semantics instead
of accepting host-language defaults, treating DOWN/FLOOR as equivalent or deriving
all calculation scales from currency metadata. The specification owns behavior;
examples and vectors refine its inspectability without becoming a second source
of rules. This is existing behavior, not a new decision made by M06.

**Produced work and evidence:** [Money rounding](../../../spec/money/rounding.md)
requires explicit scale/mode and defines negative behavior. The manifest-listed
[rounding vectors](../../../conformance/money/rounding.json) include
`money.round.down.negative-001` for `-1.239 EUR` → `-1.23 EUR` and
`money.round.floor.negative-001` for `-1.231 EUR` → `-1.24 EUR`, both at scale 2.
These published inputs/expectations target plausible mode substitution defects.
[Traceability](../../../conformance/traceability.md) and
[`finkore.money.round`](../../../agentic/operations.md#finkoremoneyround)
connect the same scope; [M03 case D](../research-methodology/cases.md#case-d-knowledge-and-verifiable-behavior)
already explains this artifact chain.

**What remains unresolved:** Repository checks establish artifact consistency, not
that a consumer implementation executed either case. Exact personal drafting and
independent financial review of every clause are not established. No actual mutation
campaign is inferred from a mutation-sensitive tag. The work makes modeling,
precise specification and defect-sensitive verification design open to assessment.

## Case B: Engineering architecture

**Contribution:** KI-FOUNDER-0002; COMP-ARCH / COMP-LEAD / COMP-MAINT.

**Problem and significance:** A language-independent financial contract can become
confused with the APIs, packages and execution tooling of particular implementations.
Maintaining all of those surfaces also broadens repository responsibility.

**Founder responsibility:** Maintainer integration of the scope transition in
`64a5ad48ba175ac2ef2f34ceef1ca6fdf8a9a34f`, dated 2026-10-02. Git records this
integration, not independent ownership of every architectural idea or removed line.

**Decision and alternatives:** The repository removed maintained financial
implementations and its runner. It could have retained language packages or a
maintained adapter protocol; the current decision keeps behavior specifications,
portable cases and Agentic semantics while consumers own invocation, normalization,
comparison and reporting. The trade-off is less turnkey execution inside the
repository in return for an explicit contract boundary. This is a project choice,
not proof that other projects should choose the same architecture.

**Produced work and evidence:** The [conformance consumer guide](../../../conformance/consumer-guide.md),
[implementation guidance](../../implementation-guide.md),
[Agentic architectural position](../../../agentic/README.md#architectural-position)
and [architecture checker](../../tools/check-architecture.js) express and enforce
that boundary. Historical release notes retain removed implementations as history.

**What remains unresolved:** Consumer integration cost, adoption and production
benefit have not been measured. There is no current maintained reference
implementation to advertise. Exact AI/individual drafting allocation for the
historical transition is unknown. The decision supports assessing scope discipline,
portability trade-offs and sustained maintenance responsibility.

## Case C: Research methodology

**Contribution:** KI-FOUNDER-0005, with methodology context from 0011;
COMP-RESEARCH / COMP-CURATION / COMP-METHOD.

**Problem and significance:** Two allocation mechanisms may conserve the source
amount while allocating its remaining unit to different recipients. Calling every
difference a defect would erase relevant business-policy context.

**Founder responsibility:** Maintainer coordination/integration of Code Evidence
in `beabbf9d7fc16878d4d1dff212e153bb30704494`, and acceptance of the common
methodology under METH-D001–005. The record does not prove personal reading of all
sources, personal execution or individual authorship of Codex reviews.

**Decision and alternatives:** Preserve MoneyPHP's largest-fractional-loss policy
as a bounded alternative to Core's declared-order policy. Alternatives would be
inferring equivalence from conservation, declaring the entire library defective,
or changing the Core solely to match a frequently observed implementation.
Source context and normative acceptance remain separate.

**Produced work and evidence:** [CE-FINDING-0001](../../../experts/code-evidence/rules/CE-RULE-0001.json),
[CE-COMPARISON-0001](../../../experts/code-evidence/traceability.json) and
[M03 case A](../research-methodology/cases.md#case-a-financial-behavior) retain
edition, function locators, policy difference and interpretation limits. The
comparison explicitly names Codex reviewers. The original static reading and later
historical execution summary are distinct layers, neither newly performed here.
MoneyPHP authors retain authorship of their implementation.

**What remains unresolved:** Applicability, numeric intermediates, configuration
and source-scale limits constrain extrapolation. There is no whole-library quality
score or new financial acceptance. Structured inquiry, alternative preservation
and attribution are inspectable methodological outcomes, without academic authority.

## Case D: Multidisciplinary collaboration

**Contribution:** KI-FOUNDER-0007; COMP-COLLAB / COMP-CURATION / COMP-LEAD.

**Problem and significance:** Software permission alone does not explain what
financial content management approved. An operational account can expose the
importance of identifying that subject without specifying an implementation.

**Founder responsibility:** Editorial integration of ER-0001 in
`bc81d03a9587305056c7297df29cceaeb24b8364`; its participant-profile note identifies
material supplied by the maintainer. Exact recruitment, interview conduct,
question drafting and paid/unpaid arrangements are not established here.

**Decision and alternatives:** Preserve complete numbered answers, distinguish
analyst comparisons and translation, and qualify the link to CoreDoc rationale.
Alternatives such as reducing the participant to a testimonial or treating an
account as certification would lose context and overstate review authority.

**Produced work and evidence:** [ER-0001-F07](../../../experts/reviews/reports/001-vandeir-silva.md#er-0001-f07)
connects Vandeir Silva's operational account to an identifiable approval subject.
The report explicitly says it does not demonstrate revalidation between approval
and execution. [M03 complementary perspectives](../research-methodology/cases.md#case-b-complementary-perspectives)
retains the same boundary. The existing complete account shows which subjects were
asked; it does not establish who independently wrote every question.

**What remains unresolved:** The operational expertise belongs to Vandeir Silva;
analyst and translation work are separate from the founder's editorial responsibility.
New-channel permission cannot be inferred from the report's publication. No new
quote, credentials or institution-wide endorsement is added. The portfolio supports
assessing coordination and contextualization, not borrowing specialist qualifications.

## Case E: Legacy preservation

**Contribution:** KI-FOUNDER-0006; COMP-PRESERVE / COMP-CURATION / COMP-COLLAB.

**Problem and significance:** A useful account includes conditions, uncertainty
and the speaker's perspective. Extracting only a dramatic incident can distort
knowledge or reveal details the participant deliberately withheld.

**Founder responsibility:** Archive/editorial integration in
`3700bc4aaacc2955383db82cce0380b3aa3d929f`. Private interview coordination and
consent conversations are not reconstructed from that commit.

**Decision and alternatives:** Publish an accessible complete account with a
recorded approval state and a clearly editorial confidentiality omission. A
sanitized universal rule or reconstructed private incident would undermine voice,
consent and the archive's independent historical value.

**Produced work and evidence:** [Elaine Richardson's interview](../../../experts/legacy/interviews/001-elaine-richardson.md)
records interviewee approval on 2026-11-12 and explains a withheld supplementary
account. The [Legacy collection](../../../experts/legacy/README.md) provides the
public reading route; Otilia Borges's separate account and
[M03 case E](../research-methodology/cases.md#case-e-valuable-non-normative-knowledge)
show that modernization context can remain valuable without creating a Core rule.

**What remains unresolved:** Original professional experience belongs to each
interviewee, not Will. No founder mainframe career, personally delivered migration
or universal truth of every recollection is established. Exact initial AI/editorial
allocation is unknown. The inspectable outcome is preservation with explicit
attribution and limits; further use must respect actual permission.

## Case F: AI-assisted engineering

**Contribution:** KI-FOUNDER-0012; COMP-AI / COMP-VERIFY / COMP-METHOD / COMP-MAINT.

**Problem and significance:** Automatically generated institutional counts can
look authoritative while mixing identities, historical versions and missing values.
Agent-written prose can compound that problem if polished presentation hides
uncertainty or the human decision boundary.

**Founder responsibility:** Explicit acceptance of M05 (“Aceito M05”) and integration
in `12d63278be8ada9f5a03d20caa083de471ae8763`. The founder owns acceptance and
project representation; an agent does not hold that authority.

**Decision and alternatives:** Accept versioned counting units, canonical source
adapters, deterministic generation, content provenance, `null` availability,
non-writing checks and explicit immutable snapshots. Manual counter duplication,
a composite quality score or unrecorded historical growth would be weaker
representations of the actual corpus. These choices implement accepted boundaries,
not automatic certification of the evidence being counted.

**Produced work and evidence:** [M05 report](../metrics/milestone-05-report.md)
discloses the working agent's assessment and separate reproduction scope.
[Definitions](../metrics/metric-registry.json),
[metadata generator](../../tools/metrics.js),
[tests](../metrics/test/metrics.test.js),
[public data](../../../learn/data/metrics.json) and
[human acceptance](../decision-log.md#m05-acceptance) expose how drafts and
calculations are constrained. Existing source validators are reused; the metadata
workflow executes no financial operation.

**What remains unresolved:** Same-agent reproduction is not external validation;
passing metadata tests does not prove financial truth, perfect AI output or a
conforming implementation. Fine-grained human/AI intellectual authorship is not
claimed. The work demonstrates assessable assistance governance: source-backed
constraints, inspectable artifacts, tests and an accountable human acceptance.
