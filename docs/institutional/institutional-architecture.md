# Institutional architecture

**Status:** Accepted by the founder on 2026-11-25 under [INST-D002](decision-log.md#inst-d002).
The areas below describe responsibilities, not new organizations, teams or
repository directories. Their institutional relationship has founder acceptance.

## Umbrella and responsibilities

**FinKore** is the accepted umbrella for investigation, technical formalization
and participation. Existing maintainer governance spans all three. No new board,
legal entity, authority or organizational staffing is established here.

### FinKore Experts — investigate and preserve knowledge

| Aspect | Definition |
| --- | --- |
| Purpose | Make financial software knowledge examinable without prematurely turning it into a universal rule. |
| Responsibilities | Preserve source identity and context; investigate implementations and publications; preserve practitioner accounts; compare specialist perspectives; document counterpoints and limits. |
| Primary audience | Researchers, financial professionals, legacy engineers, reviewers and engineers investigating a financial question. |
| Inputs | Pinned public code, publication metadata and readable source text, consented professional accounts, specialist consultations and bounded consumer observations. |
| Outputs | Code observations, research notes, interviews, review reports, comparisons, open questions and generated evidence navigation. |
| Relationships | Receives questions through Network and Core feedback; offers evidence to Core governance and useful knowledge directly to readers. |
| Current maturity | Established collections and maintenance methods, with incomplete investigations and pending validation explicitly retained. Collection availability is not financial approval. |
| Established activities | [Code Evidence](../../experts/code-evidence/README.md), [Research](../../experts/research/README.md), [Legacy](../../experts/legacy/README.md), [Reviews](../../experts/reviews/README.md), and shared traceability. |
| Planned work | Further investigation and editorial development are prospective, subject to actual selection and resources. No new research program or delivery schedule is created. |
| Boundaries | Evidence does not accept requirements, certify software, approve a release, renew its own review or automatically authorize publication. |

### FinKore Core — formalize financial behavior

| Aspect | Definition |
| --- | --- |
| Purpose | Maintain a precise, language-independent financial contract and artifacts that make its obligations inspectable. |
| Responsibilities | Preserve foundation-level obligations; specify behavior, invariants and errors; publish acceptance cases and traceability; describe canonical operations for machine clients. |
| Primary audience | Implementers, architects, financial-domain reviewers and machine-client integration teams. |
| Inputs | Financial domain problems, accepted scope, CoreDoc obligations, reviewed proposals and evidence where relevant. A research citation is not a prerequisite for every requirement. |
| Outputs | [CoreDoc](../coreDoc/core-doc.md), [specifications](../../spec/README.md), [conformance artifacts](../../conformance/README.md), [Agentic Contract](../../agentic/README.md) and consumer guidance. |
| Relationships | Evaluates Experts findings through existing governance; receives consumer feedback; supplies explicit foundations for use and discussion through Network. |
| Current maturity | Core 2.0.5 is a stable, bounded contract. Stability of that contract does not describe every research activity or proposed Network program. |
| Established activities | Money, Workflow, Audit, Approvals and Financial Entities; artifact validation using local maintenance tools. |
| Planned work | Future changes follow accepted scope and compatibility policy. The deferred-domain list is not a development promise. |
| Boundaries | No maintained financial implementation, runner, adapter API, installable financial package, executable agent service or general authorization system. Consumers own implementation and execution. |

Domain-neutral [maintenance tools](../tools/README.md) support the repository;
they are not another financial domain or a new institutional pillar. Learn is a
publication surface for selected content, not a source of financial semantics.

### FinKore Network — enable participation

| Aspect | Definition |
| --- | --- |
| Purpose | Help people find ways to exchange questions, contribute knowledge and collaborate around FinKore. |
| Responsibilities | Explain existing contribution routes and each initiative's actual stage; bring questions and potential contributors to the appropriate area. |
| Primary audience | Potential contributors, practitioners, technical leaders, interested organizations and possible future supporters. |
| Inputs | Questions, professional experience, review interest, concrete proposals and exploratory expressions of interest. |
| Outputs | Discussions and contributions today; possible sessions, challenges and support initiatives only when separately established. |
| Relationships | Routes evidence work to Experts and behavioral proposals to Core governance; does not own or approve their conclusions. |
| Current maturity | Mixed: public participation routes exist; organized programs are being shaped, prepared or proposed. |
| Established activities | Existing contribution workflow and GitHub Discussions entry points documented on the [Network page](../../learn/network.html). |
| Planned activities | Club talks/workshops are intended; Contests is in preparation with no open contest; Angel is a proposed grant initiative in development without funding or applications. |
| Boundaries | No promised events, prizes, grants, formal memberships, partner agreements or favorable research outcomes. No new community program is created by this architecture. |

The [README partner acknowledgement](../../README.md#partners) records support
from Savoia Barker. It does not document a general partnership program,
institutional endorsement, funding terms or shared governance. Preserve that
limited acknowledgement without inferring additional relationships.

## Existing overlap and accepted resolution

The actual `experts/` collection already groups all four evidence sources.
The current Network page introduces Experts within Network and names only
Research, Legacy and Reviews. The designer brief also describes Legacy as a
Network priority and uses an earlier initiative structure.

The accepted decision is to treat **Experts as the evidence responsibility** and
**Network as the participation responsibility**, alongside Core under FinKore.
Someone can discover an interview through Network while its content and
curation belong to Experts. These are two routes to the same material, not
duplicated archives. Alternatives include keeping Experts entirely within
Network or describing only Core and an undifferentiated community. The peer
responsibilities make independent research value clearer and preserve the
current four-collection evidence model.

This strategic direction was accepted on 2026-11-25. Existing navigation,
directories, program labels and brand artwork are unchanged. Milestones 04 and
07 should reconcile public hierarchy within their separately authorized scope.

## Knowledge lifecycle

1. **Identify a question and source.** Discover a publication, pin a software
   edition, collect an approved account or record a specialist consultation.
   Metadata-only and inaccessible sources remain distinct from source reading.
2. **Investigate and contextualize.** Record what was actually examined, who
   supplied it, its policy/runtime context and any confidentiality constraints.
   Preserve source language and translation limitations where relevant.
3. **Compare and question.** Separate source statements from analyst inference.
   Record corroboration, contradiction, alternative policy, suspected defect,
   partial support and relevance to current contract scope. Repeated sources or
   related libraries are not independent votes for acceptance.
4. **Retain a bounded outcome.** Publish eligible findings, preserve historical
   knowledge, reject a hypothesis with reasons, defer incomplete work, or keep
   an open question. All can be valuable without entering the Core. Rejection
   of a hypothesis does not justify erasing attributable evidence.
5. **Evaluate a financial proposal if warranted.** Follow the existing
   [contribution process](../../CONTRIBUTING.md) and
   [compatibility policy](../../spec/conventions.md#compatibility-policy).
   Identify the domain problem, CoreDoc alignment and precise obligations.
   The lead maintainer retains integration authority; specialist consultation
   does not silently become a mandatory blanket sign-off.
6. **Maintain accepted formalization.** CoreDoc governs foundation-level
   obligations. Specifications refine them into precise behavior. Conformance
   cases and traceability derive from the specifications. Agentic metadata
   describes canonical operations from those same specifications; it is a
   parallel derivative, not an execution stage or a replacement authority.
7. **Use and feed back.** Humans can read or question evidence directly.
   Consumers can implement selected Core domains and execute cases in their
   environments. Reported results, limitations and specification gaps return
   to investigation and governance. This is an available contribution path,
   not proof of production adoption already occurring.

Contradictory evidence remains visible until its scope is understood; it can
challenge a contract without itself changing it. An unresolved observable result
remains a specification gap. A contextual finding can remain non-normative
indefinitely. Curation, freshness, independent financial validation, participant
consent, normative acceptance and publication authorization remain separate
states throughout. In particular, a generated index cannot promote any of them.

## Responsibility diagram

Solid arrows show responsibilities and supported routes. Dashed arrows show
optional proposals and feedback; they do not assert current adoption or approval.

```mermaid
flowchart TB
    F[FinKore: accepted umbrella identity]
    F --> E
    F --> C
    F --> N
    subgraph E[Experts: knowledge investigation]
        S[Publications, pinned code, professional accounts, specialist perspectives]
        I[Investigate sources and record context]
        Q[Compare claims, contradictions and limits]
        K[Findings, preserved history, rejected hypotheses and open questions]
        S --> I --> Q --> K
    end
    subgraph C[Core: technical formalization]
        D[CoreDoc: foundation-level obligations]
        P[Specifications: precise financial behavior]
        V[Conformance: acceptance cases and traceability]
        A[Agentic Contract: canonical operation semantics]
        D --> P
        P --> V
        P --> A
    end
    subgraph N[Network: community participation]
        R[Existing discussions and contribution routes]
        T[Prospective Club activities, Contests and Angel support]
        R -. separate establishment required .-> T
    end
    G[Governance: maintainer decisions, scope and compatibility review]
    K -. optional financial proposal .-> G
    R --> I
    R -. proposals and questions .-> G
    G --> D
    G --> P
    K --> H[Readers: independent knowledge value]
    V --> U[Consumer-owned implementation and evaluation]
    A --> U
    H -. questions and corrections .-> R
    U -. bounded results and gaps .-> R
    U -. challenge and new evidence .-> I
```

Governance applies to evidence handling and public claims as well as Core
integration. The diagram's CoreDoc/specification arrows preserve existing
authority; they do not require changing CoreDoc for every compatible refinement.
