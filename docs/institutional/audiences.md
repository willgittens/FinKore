# Audiences and value propositions

**Status:** Accepted by the founder on 2026-11-25 under [INST-D001](decision-log.md#inst-d001).
These are intended audiences, not a claim about measured readership, community
size, customers or adopters. Sources: INST-C002–INST-C018 and INST-C025 in the
[evidence register](evidence-register.md#claim-register).

## Priorities and reading routes

Primary audiences are people investigating financial software knowledge and
people defining, implementing or reviewing its behavior. Both deserve a direct
route. Secondary audiences include organizational decision-makers, potential
partners and people evaluating the founder's work. These priorities allocate
communication effort; they do not restrict participation.

**Knowledge readers** can begin with an interview, review or financial principle.
**Implementers** need the specification, acceptance cases and consumer guidance.
**Contributors** can challenge interpretations, improve clarity or supply bounded
evidence. A reader need not become an implementer to obtain value.

The short labels below resolve to existing content:

- **Principles:** [CoreDoc](../coreDoc/core-doc.md).
- **Rules:** [specifications](../../spec/README.md).
- **Cases:** [conformance consumer guide](../../conformance/consumer-guide.md).
- **Code:** [Code Evidence](../../experts/code-evidence/README.md).
- **Research:** [research catalog and reading guidance](../../experts/research/README.md).
- **Legacy:** [Legacy Archive](../../experts/legacy/README.md).
- **Reviews:** [specialist reports](../../experts/reviews/README.md).
- **Build:** [implementation guide](../implementation-guide.md).
- **Machines:** [Agentic Contract](../../agentic/README.md).

## Audience matrix

Future value below is an intention, not an available service or delivery promise.

| Audience / primary route | Interest or problem | Relevant existing content and value today | Future value pursued | Explain or avoid | Encouraged action / area |
| --- | --- | --- | --- | --- | --- |
| Software developers / implement | Need explicit outcomes for recurring financial operations. | Rules, Cases and Build support a consumer-owned implementation. | Less rediscovery through better explanations and evidence. | Explain conformance as comparing observed results with specified expectations; avoid package-install promises. | Choose one domain and evaluate its applicable obligations / Core. |
| Senior software engineers / read and review | Need to challenge edge cases, failure effects and hidden policies. | Code comparisons, Rules and Cases expose boundaries and counterpoints. | More independently reviewed comparisons and documented limits. | Explain case applicability and native limitations; avoid treating a score as whole-library quality. | Challenge one bounded comparison with a source / Experts and Core. |
| Software architects / implement and review | Need behavior that survives architecture choices. | Principles, Rules and Build separate semantics from storage and APIs. | Clearer cross-system discussions of shared behavior. | Explain observable contract; avoid implying a mandated architecture. | Trace one principle to its requirements / Core. |
| Tech Leads / review and contribute | Need a common language for design and code review. | Principles, Cases and Reviews support concrete review questions. | Stronger shared engineering guidance and examples. | Explain mutation-sensitive case intent; avoid claiming exhaustive tests. | Review a rule with the team or propose a clarity fix / Core and Network. |
| CTOs / read and evaluate | Need to assess applicability, cost and risk without a false product promise. | Positioning, Principles and Build reveal bounded scope and consumer responsibilities. | Lower rediscovery costs is an intended benefit, not measured ROI. | Explain adoption as implementing selected behavior; avoid turnkey, certified or guaranteed savings. | Assess a bounded use case before committing implementation resources / Core. |
| Fintech founders / read and evaluate | Need usable foundations while retaining product choices. | Principles, Build and existing Licensing guidance explain the contract and responsibilities. | More reusable knowledge and possible future collaboration. | Explain scope; avoid implying Angel funding, endorsement or legal suitability. | Identify one relevant financial question; use current discussion routes / Core and Network. |
| Financial professionals / read and question | Need financial meaning visible beyond source code. | Principles and Reviews explain controls through reasons and professional accounts. | Richer cross-discipline comparisons. | Explain requirement as a stated obligation; avoid JSON-first introductions. | Question an assumption or offer scoped expertise / Experts. |
| Accountants / read and review | Need clarity about amounts, approvals and preservation of original facts. | Monetary and history principles, specialist reports and their limits. | More contextual accounting perspectives, subject to future investigation. | Explain Entity as a continuing financial subject; avoid implying a ledger or accounting policy specification. | Review rationale within current scope; flag missing context / Experts and Core. |
| Auditors / read and review | Need traceable obligations, preserved history and honest evidence limits. | Principles, Reviews and requirement traceability distinguish obligations from evidence. | Better reviewability, without an assurance opinion. | Distinguish Audit domain from a professional audit; explain artifact validation. | Examine a scoped claim and request its evidence / Core and Experts. |
| Legacy and mainframe engineers / read and preserve | Want operational lessons and people to remain visible during change. | Legacy interviews preserve attributed experiences, including uncertainty and confidential omissions. | Broader intergenerational knowledge preservation. | Explain Core only if relevant; avoid obsolete-technology language or automatic rule extraction claims. | Read an interview or use the existing invitation to share an approved story / Experts through Network. |
| Academic researchers / read and challenge | Need original sources, reading extent and separation of inference. | Research catalogs, snapshots, REV/EVD records and critical comparisons support scrutiny. | Stronger source validation and research/engineering exchange. | Explain finding as a bounded project interpretation; avoid peer-reviewed institution or academic endorsement claims. | Examine a source relationship or identify a methodological limit / Experts. |
| AI-assisted development teams / implement | Need explicit behavior and machine-client operation semantics. | Rules, Cases and Machines provide inspectable requirements and canonical IDs. | More reliable use of explicit foundations by humans and AI, subject to evaluation. | Explain Agentic as documentation; avoid executable agent platform, model accuracy or bypass claims. | Supply a consumer integration and evaluate the same financial obligations / Core. |
| Potential contributors / contribute | Need a useful starting point and clear authority. | Contributor workflow, evidence collections and Network discussion routes are available. | More accessible routes across disciplines. | Explain source versus interpretation and maintainer integration; avoid requiring code contributions. | Clarify a passage, report a bounded gap, or discuss expertise / Network routing to Core or Experts. |
| Professional partners / explore | Want to understand a possible contribution or support relationship. | Existing materials and limited partner acknowledgement show the initiative and its work. | Future collaboration or support subject to separately agreed scope. | Explain exploratory interest; avoid partner status, funding commitments or promised influence. | Discuss a concrete contribution through existing routes / Network. |
| Recruiters / evaluate work | Need to identify the founder's responsibilities and inspect actual work. | Existing founder introduction, governance and Git history provide attributable project evidence. | Verified professional context in Milestone 06. | Explain repository contribution versus employment credential; avoid unsupported seniority or outcomes. | Inspect named work and ask for separate professional substantiation / founder context across areas. |
| Organizations evaluating the founder / evaluate work | Need evidence of technical judgment, maintenance and leadership. | Contract changes, maintenance tooling, contribution governance and attributed investigations allow assessment. | Clearer, consented professional profile and contribution attribution. | Explain maintainer authority versus specialist expertise; avoid calling all research the founder's original work. | Review specific artifacts and their authorship / founder context, Core and Experts. |
| General professional or non-technical visitors / read | Want to understand why financial software knowledge matters. | Positioning, Legacy stories and accessible CoreDoc rationales provide an entry without implementation. | Easier discovery and broader public understanding. | Explain financial behavior through a rounding or approval question; avoid unexplained CRUD, vectors and normative modality. | Read a story or a principle and bring a question / Experts and Network. |

## Participation today

Use the existing [contribution workflow](../../CONTRIBUTING.md) for concrete
improvements and the discussion links on [Network](../../learn/network.html) for
questions and interest. The [Legacy invitation](../../experts/legacy/README.md#share-your-story)
provides its existing interview route. Participation does not imply membership,
employment, specialist sign-off, merge rights or an operational Club program.
Potentially exploitable findings use the [Security Policy](../../SECURITY.md).

Public audience-specific copy belongs in [messaging](messaging.md). The
[simulated comprehension assessment](https://github.com/willgittens/FinKore/blob/775f9e027ddc53ae9a6ad82602418e75351c9dc6/docs/institutional/milestone-01-report.md#simulated-comprehension-assessment)
tests these routes as a desk exercise; it is not research with real users.
