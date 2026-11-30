# Scoped external review packages

**Prepared:** 2026-11-26 (Europe/Berlin), against Core 2.0.5 and local branch
`feature/finkore-reposition`, starting commit
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec`.
**State:** Prepared; no requests, participants, responses or review outcomes are
created by these packages. M09 and its packages were [accepted on 2026-11-26](../decision-log.md#m09-acceptance); actual contact and participant permissions remain separate.

These are invitations to inspect a small subject, not a questionnaire asking for
endorsement of FinKore. They reuse the accepted
[M03 review boundaries](../research-methodology/governance-and-review.md),
[contributor authority](../../../CONTRIBUTING.md) and existing knowledge records.
The `REVPK-*` labels identify these non-normative invitations; they are neither
financial requirement IDs nor evidence of completed reviews.

## Protocol shared by every package

1. Select one package and its quick, scoped or deep depth. The times below are
   estimates for planning, not a promised effort or an assigned obligation.
2. Record the exact commit, artifact/URL, version and date actually inspected.
   Local links below resolve to the prepared site; `finkore.dev` links are planned
   canonical destinations. Check their public availability and content before
   an authorized invitation. The new six M08 articles are approved local artifacts,
   with no recorded deployment or actual publication dates.
3. Ask the listed questions without supplying a preferred answer. Do not show the
   communication reviewer an institutional definition before their first reading.
4. Preserve observations, interpretations, counterevidence and uncertainty
   separately. Ask for the exact location and a bounded improvement, not a score.
5. Use an existing [Discussion](https://github.com/willgittens/FinKore/discussions)
   for an early public question, the
   [correction template](../../../.github/ISSUE_TEMPLATE/evidence_or_correction.md)
   for an actionable public correction, or the maintainer's separately agreed
   private channel. No private submission channel is invented here. Potentially
   exploitable defects follow [SECURITY](../../../SECURITY.md) privately.

The common response envelope is: package ID; actual review date and baseline;
depth/material inspected and omitted; observation with locator; interpretation;
supporting or contrary evidence; impact and suggested correction; unresolved
questions; relationship/competency/independence declaration; and consent choices.
A reviewer may skip questions outside their knowledge or available time.

### Relationship, expertise and independence

Keep these as separate descriptions, not a rank or combined validation score:

| Dimension | What to record | What it does not establish |
| --- | --- | --- |
| Relationship | Internal participant, existing contributor, previous interviewee/specialist, unrelated external participant or unknown; paid/commissioned status where relevant and authorized. | Externality or independence merely from a job title. |
| Relevant expertise | Reviewer-described experience applicable to this subject; credentials only where evidenced and permitted. | Authority over unrelated financial domains or the entire project. |
| Review conditions | Who selected material, funded work or controlled conclusions; access/replication limits and disclosed conflicts. | Independence merely because work is unpaid, or its absence merely because work is paid. |
| Actual scope/outcome | Communication, editorial, methodology, technical, financial interpretation, governance, founder portfolio or adoption; inspected artifacts and concrete findings. | Whole-Core validation, certification, regulatory approval, formal audit or a partnership. |

Use “internal assessment”, “existing-contributor feedback”, “professional
feedback”, “commissioned specialist review” or “scoped external review” only
when the underlying relationship supports it. “Independent external technical
review” needs documented independent conditions. A formal audit needs its actual
engagement and report; none is claimed here. These dimensions can overlap without
being interchangeable.

### Consent and publication choices

For **each** package, ask separately whether the participant permits:

- Private receipt only, public feedback, or an authorized redacted public summary.
- Anonymous public treatment or named attribution, including the exact display name.
- Direct quotation, with the approved wording and intended destinations.
- Inclusion in research documentation, identifying the allowed subject and scope.
- Future follow-up and its allowed channel/topic.

Default unresolved permissions to **not granted**. Public participation does not
automatically authorize a testimonial, new quotation, profile, cross-channel reuse
or an endorsement. Private raw feedback and contact information do not belong in
this public repository. Anonymous summaries still require disclosure permission
and a reidentification check. Record permitted disclosure and its receipt before
adding an authorized record to the existing feedback workflow. A permission to
publish a response does not turn it into accepted financial evidence.

## REVPK-01 — First impression and participation

**Profile / objective:** A first-time visitor, engineer, financial professional or
open-source maintainer; assess communication, navigation and whether the authority
and contribution routes make sense. **Depth:** Quick 5–10 minutes; optional scoped
15 minutes. No prior familiarity with the contract is required.

**Start:** [Local home](../../../learn/index.html), planned
[canonical home](https://finkore.dev/). Give only the home URL initially. After
the unaided response, allow [Network](../../../learn/network.html),
[governance](../../../learn/governance.html) and
[contributing](../../../CONTRIBUTING.md) as a second step.

**Questions:** What do you understand this project to be? What problem does it
address? What seems distinctive or useful to your work? What would you explore
next, and could you reach it? Which words or claims seem unclear or exaggerated?
Where would you send a question or correction? After opening governance, who can
participate and who integrates a change? Which conclusions would you avoid drawing
from the displayed metrics?

**Evidence / limits:** Accepted M01 positioning, M05 units, M06 authority and M07
navigation are the intended inputs, not answers to send before the exercise.
Record the actual path taken and any failed destination. This is communication
and governance feedback, not a financial or security review. **Return:** The common
envelope plus the visitor's own unedited description, with the separate consent
choices above; no satisfaction score or expected positive response.

## REVPK-02 — Residual policy in one pinned implementation

**Profile / objective:** Senior financial-software engineer, architect or
open-source maintainer; test whether the distinction between conserving a total
and selecting residual recipients is explained fairly. **Depth:** Quick 10 minutes
on the reader; scoped 30–45 minutes on the retained source references; deep work
only if separately agreed.

**Artifact:** [Who receives the remaining cent?](../../../learn/finding-allocation.html),
planned [canonical reader](https://finkore.dev/finding-allocation.html),
CE-FINDING-0001 / PUB-0001. The separately approved
[PUB-0009 manuscript](../editorial/articles/PUB-0009.md) may be offered after its
canonical availability is checked. Sources are the historical selection in
[CE-RULE-0001](../../../experts/code-evidence/rules/CE-RULE-0001.json),
[edition registry](../../../experts/code-evidence/repositories.json),
[M03 case A](../research-methodology/cases.md#case-a-financial-behavior), and
[Money allocation](../../../spec/money/allocation.md).

**Baseline / limits:** MoneyPHP v4.9.0, commit
`d49ee625c6ba79b9d7a228ce153b02fc1032152b`; the original selected publication is a
bounded static account. Later retained execution summaries are a different layer,
not a refreshed public-path verification or independent source. Source/calculator
scope and float-ranking limitations remain. An alternative policy is not by itself
an upstream defect. No whole-library conformance conclusion is requested.

**Questions:** Is the preserved mechanism attributable to the pinned path? Does
the explanation distinguish conservation from declared-order recipient choice?
What configuration or path limitation changes its applicability? Are static
observation, interpretation and any later execution distinguishable? Which
specific wording or missing counterexample would make the comparison fairer?
**Return:** Common envelope, exact function/edition locators and any proposed
bounded correction; apply the shared consent choices before any disclosure.

## REVPK-03 — Rounding policy at a financial boundary

**Profile / objective:** Accountant, auditor or financial-domain specialist;
examine a limited financial interpretation without needing to navigate code.
**Depth:** Quick 10–15 minutes; scoped 30 minutes on the stated scenario.

**Artifact:** [CoreDoc monetary integrity](../../../docs/coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding),
planned [CoreDoc reader](https://finkore.dev/coredoc.html), and the approved local
[A rounding mode does not choose when to round](../editorial/articles/PUB-0012.md),
planned [article](https://finkore.dev/article-rounding-boundaries.html).
Use only the article's existing stated example and limitations. A shorter entry
is the [existing technical walkthrough](../../../docs/where-to-start.md#walk-through-one-rounding-case):
`10.005 EUR`, explicit scale 2, with the published HALF_UP and HALF_EVEN alternatives.

**Context / limits:** CORE-001.2 requires exact calculation and declared precision
reduction. MONEY-ROUNDING-001/-003/-004 identify explicit mode/scale and separate
calculation scale from currency convention. Those rules do not choose invoice,
tax, statutory, jurisdictional or presentation policy. This review asks about
the explanation and missing context, not confirmation of universal correctness.

**Questions:** Is the financial decision and its scope clear? Which business or
jurisdictional context would have to be specified before applying this example?
Does the text make the time of rounding distinguishable from its mode? Is any
claim broader than the evidence? What counterexample, control concern or source
would justify a correction? Which matters are outside your review?
**Return:** Common envelope in ordinary financial language, with scenario,
jurisdiction/period where relevant and the exact challenged passage; no need to
read JSON or assert that the entire Core is sound. Shared consent choices apply.

## REVPK-04 — A hypothesis the evidence does not establish

**Profile / objective:** Academic researcher, research-methodology reviewer or
technical investigator; challenge the transparency of a rejected inference.
**Depth:** Quick 10 minutes on the case; scoped 30–45 minutes on preserved records.

**Artifact:** [M03 case C](../research-methodology/cases.md#case-c-a-proposed-conflict-not-supported),
[REV-0011 / EVD-0011](../../../experts/research/allFindings.md#rev-0011),
[methodology framework](../research-methodology/framework.md), and approved local
[PUB-0014](../editorial/articles/PUB-0014.md), planned
[canonical article](https://finkore.dev/article-useful-negative-result.html).
The [methodology reader](https://finkore.dev/methodology.html) is the public overview.

**Baseline / limits:** The retained passage leaves the lifecycle status unspecified.
The proposed conflict is `not_supported`, progress `limited`; source identity/DOI
and context gaps remain. It is not a conclusion that the underlying paper is false
or that an outside peer reviewer rejected it. Original investigation/review dates
are not refreshed by this invitation.

**Questions:** Can you reconstruct the question, origin and source-selection scope?
Where does direct observation stop and inference begin? Does missing lifecycle
context justify the retained negative assessment? Are contradictory evidence,
selection/AI bias and source-independence limitations visible? What additional
source context would reopen the question? Is the method reproducible within
its stated access limitations? **Return:** Common envelope, source/edition/access
locators and bounded methodological objections; shared consent choices apply.
This is not a request for peer-reviewed accreditation or academic affiliation.

## REVPK-05 — Preserving an approved professional account

**Profile / objective:** Legacy or mainframe engineer, historian of software or
the original participant if separately willing; evaluate contextual preservation
and respectful attribution. **Depth:** Quick 10 minutes on one answer; scoped
20–30 minutes on the approved interview and editorial note.

**Artifact:** [Elaine Richardson, interview 001](../../../experts/legacy/interviews/001-elaine-richardson.md),
[local reader](../../../learn/legacy-001-elaine-richardson.html), planned
[canonical reader](https://finkore.dev/legacy-001-elaine-richardson.html), especially
question 3 and the privacy/confidentiality note. The account records interviewee
approval on 2026-11-12. [M03 case B](../research-methodology/cases.md#case-b-complementary-perspectives)
shows a bounded use without establishing independent historical corroboration.

**Questions:** Is reported experience visibly distinct from editorial interpretation?
What historical or operational context is needed to understand this account?
Are attribution and the limits of recollection clear? Does any explanatory text
imply that the incident or a universal financial rule was independently verified?
Could a respectful contextual note help without changing the participant's words?

**Limits / return:** Do not seek the withheld account, identify third parties or
request confidential employer material. A non-participant cannot authorize edits
to the interview or certify its memories. New derivative PUB-0011/PUB-0013 articles
remain outside this package. Return the common envelope with suggested editorial
context or a participant-requested correction; changed wording/new reuse needs
the applicable participant permission. All shared consent choices apply.

## REVPK-06 — Reading one precise financial contract

**Profile / objective:** Senior engineer, software architect or financial-software
engineer; inspect requirements, portability and error boundaries for one operation.
**Depth:** Scoped 20–40 minutes; optional deeper case/error trace after agreement.

**Artifact chain:** [CORE-001.2](../../coreDoc/core-doc.md#core-0012-exact-calculation-and-explicit-rounding)
→ [Money rounding](../../../spec/money/rounding.md) →
[manifest](../../../conformance/manifest.json) and
[rounding vectors](../../../conformance/money/rounding.json) →
[`finkore.money.round`](../../../agentic/operations.md#finkoremoneyround).
Planned [specification reader](https://finkore.dev/spec-money-rounding.html).
Core 2.0.5; conformance manifest/vector-file format 0.1 is a separate version.

**Questions:** Are required inputs and portable modes precise, including negative
DOWN versus FLOOR? Could a consumer infer a currency scale accidentally? Are
immutability, currency preservation and no-discard behavior understandable?
Read [Money errors](../../../spec/money/errors.md): are invalid policy and general
Money-validation errors distinguishable without treating a non-exhaustive Agentic
list as complete? Which requirements have cases, and which obligations remain
outside the chosen cases? Identify any ambiguity before suggesting semantics.

**Limits / return:** This is contract inspection, not runtime, security, financial
certification or exhaustive conformance. Use the common envelope with exact
requirement/error/vector IDs and a proposed classification: documentation defect,
fixture inconsistency, specification gap or consumer-specific assumption. Undefined
behavior remains a gap for specification-first review. Shared consent applies.

## REVPK-07 — A small consumer-owned conformance evaluation

**Profile / objective:** Engineer, open-source maintainer or AI-assisted engineering
practitioner with an independently chosen Money implementation; assess adoption
friction and evidence from two cases. **Depth:** Quick 15 minutes to locate/read;
scoped execution effort is consumer-dependent and must be agreed, not promised.

**Artifact:** [Technical adoption starter ADOPT-02](adoption-and-collaboration.md#adopt-02-evaluate-two-published-cases),
[consumer guide](../../../conformance/consumer-guide.md) and manifest-discovered
`money.round.half-up.tie-positive-001` /
`money.round.half-even.tie-even-down-001`. The public entry is planned
[technical getting started](https://finkore.dev/where-to-start.html).

**Task / questions:** Can you find both cases through the manifest and determine
the applicable specification? Is exact decimal parsing, explicit scale/mode,
source non-mutation and whole-observation comparison clear? What code did your
environment need for invocation, normalization, comparison and reporting? Which
inputs, policy assumptions or portable errors were unclear? Record actual,
independently observed outcomes, mismatches, unsupported cases and exclusions.
Could the result be reproduced from a consumer-owned public repository, or only
from an authorized private record? What first-use improvement would matter most?

**Limits / return:** No maintained implementation, runner, adapter protocol or
installable financial package is supplied. Reading/validating fixtures is not
execution; two matching cases do not establish all-Money conformance or production
suitability. Follow the consumer guide's scoped-claim record. The common envelope
plus actual tool/runtime/implementation identities, source baseline, commands and
reproducible observations is the requested return. Shared consent applies; no
consumer is asked to disclose proprietary code or customer information.

## REVPK-08 — Founder architecture case and attribution

**Profile / objective:** CTO, architect, open-source maintainer or technical
recruiter; evaluate demonstrated reasoning and the clarity of professional
positioning. **Depth:** Quick 10 minutes on one case; scoped 30 minutes on sources.

**Artifact:** [M06 case B](../founder/case-studies.md#case-b-engineering-architecture),
[contribution portfolio](../knowledge-inventory/founder-contributions.md),
[founder evidence register](../founder/evidence-register.md),
[local case reader](../../../learn/founder-cases.html), planned
[canonical case collection](https://finkore.dev/founder-cases.html).
KI-FOUNDER-0002 attributes maintainer integration of commit
`64a5ad48ba175ac2ef2f34ceef1ca6fdf8a9a34f`, dated 2026-10-02; the M06 case wording
was accepted on 2026-11-25. The approved local [PUB-0015](../editorial/articles/PUB-0015.md)
is an optional technical explanation after canonical availability is verified.

**Questions:** Does the case explain the architectural problem, alternatives and
cost of removing maintained execution surfaces? Can you inspect the demonstrated
work and distinguish it from personal competency claims? Is founder direction
separate from source authorship, collective work and AI-assisted investigation?
What does the case fail to demonstrate about engineering leadership or financial
software depth? Are current maintainer authority and contribution routes clear?
Which unsupported professional inference should a reader avoid?

**Limits / return:** Git records integration, not independent origination of every
idea or line. No measured adoption/productivity benefit, credential, professional
endorsement, employment availability or consulting offer is implied. Return the
common envelope with an attributable observation about this case, evidence gaps
and any wording improvement; shared consent choices apply. Portfolio assessment
is distinct from whole-project or financial validation.

## Routing a received review

Receipt of a response triggers the documented feedback intake, not automatic
acceptance. Preserve the original scope and permissions; classify technical,
editorial, source, financial interpretation or governance concerns separately.
Existing M03 collection curation owns evidence assessment. The owning financial
documents and compatibility policy govern any normative candidate. Permission
to quote and founder acceptance of a correction remain different decisions.
Private responses must remain in an appropriate authorized private location;
only permitted public records belong in the repository. A reviewer may disagree,
decline or leave a question unresolved without being recorded as endorsing FinKore.
