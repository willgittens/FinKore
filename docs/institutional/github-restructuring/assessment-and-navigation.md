# GitHub communication assessment and navigation

**Milestone 04 baseline:** 2026-11-25 (Europe/Berlin), branch
`feature/finkore-reposition`, commit `477a7d956ece48a71abfe157a8eca99ddd8ac420`,
initially clean. Core 2.0.5 stable; conformance formats 0.1; private maintenance
package 0.1.0. No user modifications were present to overwrite. The baseline
commit adds M03 documents and its institutional-index entry; no later intervening
changes existed. Root instructions already identify M01 positioning as accepted.

## Foundations and approval

M01's [identity and messaging](../messaging.md),
[architecture](../institutional-architecture.md), [audiences](../audiences.md),
[terminology](../terminology.md), [founder principles](../founder-positioning.md),
[claims policy](../communication-governance.md), evidence and decision log govern
the institutional direction. [M01 approval](../decision-log.md#approval-record)
is explicit. M04 implements that direction locally; it does not redefine it.

M02's [inventory](../knowledge-inventory/README.md), collection/taxonomy indexes,
flagship assets, hidden knowledge, relationship map, editorial briefs, audience
journeys, founder portfolio, gaps and metric definitions supply discovery inputs.
M03's [methodology](../research-methodology/README.md), collection profiles,
assessment model, cases, public assets, review/AI/correction proposals and limits
supply the methodological explanation. Both were awaiting review at this assessment baseline; all four milestones
now have [maintainer acceptance](../decision-log.md#consolidated-maintainer-acceptance). Their factual source references can be reused; inferred relationships,
source limits remain unchanged by institutional acceptance of policies and decisions.

## Baseline experience and resulting presentation

This assessment and all audience journeys are **internal simulations by the Codex
assistant**, not external user tests or measured engagement improvements.

| Reading boundary | Baseline impression | Resulting local presentation |
| --- | --- | --- |
| Repository description | Specification-focused; broader investigation/preservation absent. | Exact metadata recommendation prepared; remote description unchanged. |
| First paragraph / initial screen | Stable release, large logo and CRUD hook introduce technical adoption; interviews/research have no opening role. | Recognizable financial questions, accepted umbrella identity/tagline and direct exploration/Core/participation links; existing logos retained. |
| Approximately first 300 words | Domains, technical contract and consumer implementation dominate. | Purpose and Experts/Core/Network roles, followed by routes into actual knowledge; no setup commands. |
| Five-minute exploration | Strong technical paths; research near the bottom, Reviews and methodology absent from primary navigation. | Four collections and selected discoveries precede methodology/Core, with bounded examples, founder responsibility and knowledge contribution paths. |

The root still has a substantial reading length. Direct anchors, a technical
getting-started route and collection entry points allow selective reading. Actual
comprehension and GitHub/mobile behavior need external evaluation; local previews
do not measure those outcomes.

## Communication audit

H means a material understanding/claims barrier; M means a discoverability or
maintenance issue. IDs identify this editorial assessment, not financial findings.

| ID / severity | Artifact and evidence at baseline | Audience / problem | Correction and institutional reference |
| --- | --- | --- | --- |
| GH-A001 / H | Root opening defines all FinKore as a specification. | General readers/researchers miss the initiative's purpose. | Accepted identity/tagline first; M01 positioning/messaging. |
| GH-A002 / H | Root technical architecture precedes knowledge; no selected discoveries. | Financial/legacy readers lack a reason to continue. | Four collection introductions and actual cases; M02 flagships, M03 cases. |
| GH-A003 / H | Code README begins with compact retention rules; Research begins with staging/catalog maintenance. | Engineers/researchers meet operational detail before value. | Reader-oriented introductions/examples before unchanged maintenance sections. |
| GH-A004 / M | Experts starts from a Core rule index. | Readers without a normative target lack an entry point. | Reuse Experts as the public knowledge index; include stories/questions and a supported cross-link. |
| GH-A005 / H | Root lacks methodology; M03 common method still proposed. | Auditors/CTOs could mistake opaque investigation or a proposal for assurance. | Explain demonstrated controls, proposed lifecycle, negative findings and execution limits; M03 status preserved. |
| GH-A006 / M | Founder visible mainly on website; root partner text uses personal voice. | Recruiters lack attributable responsibility; institutional voice uneven. | Sourced Founder/Lead Maintainer role and portfolio link; neutral acknowledgment; M01/M02 attribution. |
| GH-A007 / H | CONTRIBUTING opens only with rules/tools; no local Issue or PR templates. | Non-code contributors lack a clear evidence/correction route. | Participation table, source/rights limits and proportional local templates; existing maintainer process retained. |
| GH-A008 / H | Brand/designer/agent introductions use older narrow umbrella framing. | Future writers can reintroduce conflicting identity/hierarchy. | Minimal authority/scope pointers to accepted M01; original artwork/manual and financial rules unchanged. |
| GH-A009 / M | GitHub description/topics foreground CRUD and include compliance wording. | Search visitors see narrow or potentially misleading positioning. | Metadata manifest with accepted description and relevant topics; remote execution pending explicit authorization. |
| GH-A010 / H | README, CONTRIBUTING, getting-started and Legacy source feed Learn readers. | Docs-only restructuring conflicts with the explicit no-website-change scope. | Preserve Learn bytes; prepare four-reader synchronization proposal in a disposable tree; report actual CI limitation, no weakened checks. |
| GH-A011 / M | M02 source guard includes public prose and fixes a historical baseline. | Its optional check will flag intentional M04 editorial changes. | Preserve inventory and baseline; carry dated counts from canonical records, document later bounded revalidation need. |
| GH-A012 / M | Public cached UI shows loading errors and a PR restriction banner. | Actual remote participation permissions are not established by policy text. | Ask maintainer to verify settings separately; no permissions claim or remote change inferred. |

## Information architecture

The existing physical layout works. No canonical artifacts or directories move.
Institutional names describe responsibilities; they do not require three new
root directories or imply staffed teams.

```mermaid
flowchart TD
    R[FinKore README] --> E[Experts knowledge index]
    E --> C[Code Evidence]
    E --> A[Academic Research]
    E --> L[Legacy Archive]
    E --> V[Expert Reviews]
    R --> M[Methodology with approval status]
    R --> T[Core technical getting started]
    T --> S[CoreDoc and specifications]
    T --> F[Conformance and consumer evaluation]
    T --> G[Agentic Contract]
    R --> N[Network participation via CONTRIBUTING]
    N --> D[Existing GitHub Discussions and Issues]
    R --> P[Founder responsibility and governance]
```

In words: choose knowledge, method, technical adoption or participation directly
from the root. Experts routes to four collections; the technical guide routes to
the contract and consumer evaluation; CONTRIBUTING owns participation. Institutional
documents explain accepted direction and review-stage material. The diagram maps
navigation, not an irreversible research pipeline or an established staffing model.

## Audience journeys and remaining barriers

Paths below start at README sections and were checked as local file/fragment
routes. “Initial” describes the baseline simulation; reasons to continue/leave
are hypotheses, not observed behavior. The final two columns record resulting
discoverability and residual limits.

| Visitor / initial impression | Relevant content / baseline barrier and missing explanation | Reason to continue / possible reason to leave | Resulting route / discovered content | Remaining barrier or planned work |
| --- | --- | --- | --- | --- |
| General visitor: developer specification | Human purpose and interviews buried; jargon arrives early. | Concrete story / unclear relevance. | Explore knowledge → Legacy → approved interview. | Long technical texts still optional; no comprehension test. |
| Senior engineer: precise contract | Useful specs, but source comparisons hard to notice. | Policy counterexample / unseen investigation. | Selected discoveries → CE observation → pinned functions. | Some observations are static; no new upstream run. |
| Financial architect: domain foundation | Core clear, evidence-to-rule distinction missing. | Scoped controls / assumed universal policy. | Core → getting started → implementation guide. | Deferred accounting/distributed domains remain outside scope. |
| CTO: adoption-oriented reference | Responsibility, method and readiness not visible early. | Inspectable boundaries / uncertain assurance. | Methodology → current practices; founder → contributor authority. | No independent whole-Core validation or support SLA. |
| Fintech founder: possible reusable foundation | Product integration value clearer than knowledge value. | Reusable semantics / expecting installable SDK. | Core → getting started → consumer guide. | Consumer implementation and production decisions remain required. |
| Accountant: technical primitives | Specialist operational examples absent from root. | Financial-control account / programming jargon. | Discoveries → Vandeir comparison → complete answers. | No accounting advice, audit opinion or complete ledger model. |
| Auditor: traceable obligations | Coverage could be confused with executed assurance. | Exact claim limits / implied certification. | CoreDoc → conformance traceability → claim guidance. | Artifact checks and selected cases do not establish universal correctness. |
| Academic researcher: software specification | Source review and rejected hypotheses hard to find. | Critical reading / unsupported validation implication. | Research → REV-0011 → EVD/context; methodology. | Some papers only partially read; source context/validation gaps persist. |
| Legacy/mainframe engineer: technical adoption project | Preservation mission and participation buried. | Recognized professional knowledge / no non-code invitation. | Legacy → interviews → Share your story → existing Discussion 42. | No outreach, new interview or verified historical incident in M04. |
| AI-assisted team: operation metadata | Agentic documentation could be mistaken for executable integration. | Canonical semantics / expecting autonomous service. | AI route → Agentic Contract and AI research limits. | Consumers own execution/authorization; method additions still proposed. |
| Potential contributor: rules/tooling work | Source submissions and corrections lack framing. | Bounded task / unclear permission and process. | Contribute knowledge → evidence/correction template or existing Discussion. | Remote PR access needs maintainer verification; no promised review capacity. |
| Recruiter: technical project without visible leadership | Founder work/attribution not exposed. | Inspectable decisions / unsupported career narrative. | Founder → documented portfolio → commits/artifacts and authority. | Detailed professional substantiation/biography belongs to M06. |

Most core destinations take one link from the root; a particular artifact generally
takes one or two. These are designed paths, not a measured average click count.
Relevant direct links are present for research, findings, interviews, specialist
perspectives, method, specifications, consumer conformance execution, Agentic,
participation, governance and founder work. No future page is used as a destination.

## Root README content migration register

Existing technical sources already contain most detail. Their reuse avoids a new
duplicated technical manual. All prior heading anchors are retained, either as
headings or explicit aliases; the root anchors remain practical return routes.

| Original section / purpose | Treatment in root | Destination / canonical source and reason |
| --- | --- | --- |
| Release banner / current baseline | Moved below institutional opening; literal stable identity preserved. | Core section → specification status and releases; no release history rewritten. |
| Logo / recognition | Existing light/dark artwork retained, display width reduced. | Same image paths and alt text; no visual identity asset changed. |
| FinKore introduction / purpose | Accepted umbrella identity/tagline replaces narrow introduction. | M01 positioning/messaging; technical CRUD hook retained under Core. |
| What do you actually get? / artifacts and responsibility | Shortened; anchor alias retained at Core. | Core section and existing implementation-guide authority/boundaries. |
| Your product may be unique… / consumer choices and scope | Shortened; anchor retained at reading/building routes. | Existing getting-started/implementation guides; scope/licensing in root. |
| What the Core covers / five domain questions | Retained as concise table; anchor retained. | Domain README files remain canonical entry points. |
| From financial principle to implementation / layer roles | Shortened into linked prose; anchor retained. | Existing getting-started contract reading order, conformance/Agentic guides. |
| Concrete example: rounding a monetary amount | Same heading/anchor; shorter exact example. | Existing getting-started walkthrough retains case IDs, request, required observation and evaluation steps. |
| Start reading or building / audience routes | Retained heading, expanded beyond adoption. | Experts/method/Legacy/Reviews and existing technical guides. |
| Build on FinKore. Keep your product yours. / licensing | Shortened; anchor retained at Scope and licensing. | LICENSING, LICENSE and contributor terms; no legal reinterpretation. |
| Contributing / workflow and authority | Retained heading; adds knowledge routes and links. | CONTRIBUTING remains canonical for process, governance and review authority. |
| Verify repository changes / commands and interpretation | Short root pointer; anchor retained. | Existing getting-started gains exact npm commands/Node setup and tool-guide links; CONTRIBUTING already retains full workflow. |
| Partners / existing acknowledgment | Retained heading/logo/link, institutional voice and bounded credit. | No new sponsorship terms, partnership claims or logo design. |

There were no financial package installation or maintained runner commands to
migrate. Historical implementations remain in Git/releases, not recreated here.
Normative language, manifest-only discovery, requirement traceability, errors,
consumer ownership and compatibility remain reachable. Spec, conformance, Agentic
and implementation guidance are not rewritten.

## Editorial choices and maintenance

Experts is the existing public knowledge index; the M02 inventory remains a richer
review-stage discovery map, not a duplicate operational catalog. Four selected
discoveries come from M02 flagships and M03 cases. The sole new cross-collection
reading route reuses the existing LGC-0001 ↔ MAP-0001 complement relationship;
it is not promoted to independent corroboration. Source records are unchanged.

The root uses short dated counts rather than a badge wall or metrics system.
No badges existed to remove; none implying certification was introduced. Root
tables contain only domain questions and audience routes. The diagram stays in
this supporting assessment so public readers need not understand the whole layout.
All new public prose is English.

Lead maintainer integration remains the maintenance owner. Future README editors
recheck claimed values and their units before publication; collection editors
maintain examples against actual local records; process changes update CONTRIBUTING;
institutional decisions remain in their owning M01–M03 documents. Root AGENTS now
routes agents to these responsibilities, without copying the method into instructions.
Brand/designer guidance defers institutional identity to M01 while original visual
guidance remains in force. The website retains its earlier presentation under the
explicit scope restriction; the synchronization decision is in the
[report](milestone-04-report.md#outstanding-decisions).
