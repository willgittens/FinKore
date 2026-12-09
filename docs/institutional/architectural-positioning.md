# Building financial software with FinKore

<a id="architectural-positioning"></a>

**Status:** Non-normative architectural guidance. The M01 model and definitions
received [founder acceptance](decision-log.md#fk221-m01-acceptance) on 2026-12-09
(Europe/Berlin). The expanded adoption chapter is a local review draft under
[FK221-D02](decision-log.md#fk221-d02); that later content is not included in the
M01 receipt. This source is not registered as a public Learn reader.
**Contract baseline:** FinKore Core 2.1.0; this explanation changes no financial behavior.

## Executive summary

FinKore offers a financial contract and contextual knowledge that engineers can
consult when deciding what their software should do. The consumer implements
and evaluates that behavior in its own technology. Reading FinKore requires
no financial package installation or FinKore component in production.

The model below uses two complementary perspectives on the same body of
work: **Financial Domain Contract Layer** for the formalized financial contract,
and **Financial Domain Knowledge Layer** for that contract together with the
context used to understand, investigate and challenge it. These are FinKore's
project-defined conceptual categories, not claimed industry standards, separate products
or required application layers. This vocabulary introduces no financial requirement.

FinKore is an independent, open research and engineering initiative. Within a
financial software stack, its contract can guide domain modeling, requirements,
implementation and review; its wider knowledge helps teams examine context and
alternatives. A team can adopt one relevant domain slice in a new or existing
application. The consumer chooses its architecture and supplies financial code,
integrations, operations and verification evidence. FinKore's repository publishes
the reference and acceptance artifacts rather than an application component to install.

For a practical first step, [choose an adoption mode](#adoption-modes), identify
the relevant domain below and follow the owning sources. The
[implementation guide](../implementation-guide.md) and
[conformance consumer guide](../../conformance/consumer-guide.md) explain the next
engineering steps. The [FAQ](#frequently-asked-questions) answers common adoption questions.

## The missing financial knowledge layer

A team might select Vue or React for its interface, Java, TypeScript, Go or .NET
for application code, PostgreSQL for persistence, a payment provider, a decimal
library and a dedicated ledger. This is an illustrative selection of technology
roles, not a recommended or compatibility-tested stack.

Those selections do not by themselves establish which rounding policy applies,
what a recorded approval means, which observations survive rejection, how history
is preserved, or how a financial subject retains its identity through change.
The team still needs explicit financial semantics and evidence that its components
preserve the intended behavior together.

FinKore supplies a bounded reference for those questions. It leaves product policy,
technology choice and executable implementation with the consumer. Its current
domains offer the following starting points; consult the owning requirements rather
than treating this overview as a new statement of financial behavior.

| Domain | Engineering question | Canonical starting point | Boundary to retain |
| --- | --- | --- | --- |
| Money | How do values retain their amount, currency and declared precision policy? | [Money specification](../../spec/money/README.md), including exact arithmetic, rounding and allocation. | A decimal library does not choose the application's rounding boundary, residual policy or FX source. |
| Workflow | Which lifecycle changes are permitted, and what remains after rejection? | [Workflow specification](../../spec/workflow/README.md), including transitions, guards and conflicts. | The consumer chooses persistence, isolation, retries and distributed coordination. |
| Audit | What occurrence is recorded, and how is committed logical history preserved? | [Audit specification](../../spec/audit/README.md), including append-only history, relationships and redaction. | Logical evidence does not establish capture completeness, durable storage, cryptographic assurance or regulatory retention. |
| Approvals | What was decided for this subject, and does that decision still apply? | [Approvals specification](../../spec/approvals/README.md), including decisions and current effectiveness. | Approval is distinct from application authorization; participant policy and operational controls remain external. |
| Financial Entities | How does a financial subject retain identity through valid change and evolution? | [Entities specification](../../spec/entities/README.md), including identity, lifecycle and revisions. | No database schema, global identity service or concrete accounting posting model is supplied. |

## The conceptual model

### One body of work, two perspectives

The contract perspective answers: **Which financial obligations and observable
expectations does the selected Core define?** It connects
[CoreDoc](../coreDoc/core-doc.md), [specifications](../../spec/README.md),
[Conformance](../../conformance/README.md) and [Agentic](../../agentic/README.md),
preserving their different authority. CoreDoc supplies foundation obligations;
specifications refine precise behavior. Conformance supplies derived acceptance
expectations; Agentic describes derived canonical operation semantics.

The knowledge perspective also asks: **What context, alternatives and limitations
help us examine those obligations?** It includes the contract alongside the four
[Experts collections](../../experts/README.md),
[research methodology](research-methodology/README.md), approved
[publications](editorial/README.md), [governance](../governance/README.md) and
selected discovery paths. A contextual finding can be useful without becoming
a Core requirement. Some findings describe different policies, challenge a
proposal or remain unresolved.

The contract is therefore part of the broader knowledge perspective. Inclusion
does not give every artifact the same authority or make every requirement the
conclusion of an established research chain. Evidence, interpretation, normative
decision, requirement, expected result, executed result and independent validation
retain their separate meanings and records. Missing relationships stay missing;
matching terminology does not establish a causal or supporting relationship.

These perspectives complement the accepted
[Core, Experts and Network responsibilities](institutional-architecture.md).
They describe how people use the work, without creating an institutional area,
changing contributor authority or promoting non-normative evidence into the Core.

### Canonical source map

The contract perspective follows the first four rows below; the broader knowledge
perspective includes them and the remaining contextual sources. A reference can
help explain an obligation without independently establishing its authority.

| Canonical owner | Contribution | Authority and practical reading limit |
| --- | --- | --- |
| [CoreDoc](../coreDoc/core-doc.md) | Foundation-level financial obligations and their boundaries. | Normative foundation; domain specifications refine precise behavior. |
| [Specifications](../../spec/README.md) | Requirements, invariants, portable errors and domain terminology. | Precise normative behavior; institutional prose cannot amend it. |
| [Conformance](../../conformance/README.md) | Portable acceptance inputs, expected observations and requirement traceability. | Derived from specifications; published cases are not executed results. Discover vectors only through the manifest. |
| [Agentic Contract](../../agentic/README.md) | Canonical operation identifiers, preconditions, effects, failures and safety semantics. | Derived from specifications; no executable transport, service or authorization infrastructure. |
| [Academic Research](../../experts/research/README.md) | Attributed readings, critical considerations and open questions. | Non-normative; discovery, abstract access, text reading and independent validation differ. |
| [Code Evidence](../../experts/code-evidence/README.md) | Pinned implementation observations, alternative policies and scoped comparisons. | Non-normative; retain edition, commit, examined paths and actual execution scope. A comparison does not certify a library. |
| [Legacy Archive](../../experts/legacy/README.md) | Approved professional accounts preserving engineering knowledge. | Attributed experience; original publication permission does not automatically permit new derivatives or normative interpretation. |
| [Expert Reviews](../../experts/reviews/README.md) | Scoped specialist accounts and contextual comparisons. | Consultation is not independent audit or whole-Core sign-off; retain participant and reuse limits. |
| [Research methodology](research-methodology/README.md) | Investigation, evidence assessment, attribution, review and correction practices. | Governs the documented research process; does not accept a financial requirement by itself. |
| [Knowledge Explorer](website/knowledge.md) | A static reader over explicitly selected directed relationships. | A selected discovery view, not a complete graph, evidence chain or retrieval runtime. |
| [Publications](editorial/README.md) | Approved explanations, cases and reading paths. | Editorial interpretation with source and permission records; original knowledge and contract remain canonical. |
| [Governance](../governance/README.md) | Authority, decisions, contribution review and correction responsibilities. | Records scoped human acceptance; tooling and navigation do not supply acceptance or participant consent. |

### How the perspectives guide engineering

| Engineering activity | Contract contribution | Additional knowledge contribution | Consumer-owned outcome |
| --- | --- | --- | --- |
| Domain modeling and requirements | Identify applicable concepts, obligations, invariants and failure semantics. | Examine context, alternative policies and unresolved questions. | A domain model and explicit application requirements with a declared Core scope. |
| Specification-driven development | Locate authoritative clauses, operation semantics and acceptance expectations before implementation. | Understand rationale and limitations rather than copying an unexplained rule. | Implement behavior and add native tests in the consumer repository. |
| Architecture and component integration | Identify observable boundaries that a design must preserve when claiming the applicable contract. | Separate semantic decisions from technology and investigate trade-offs. | Choose application structure, libraries, APIs, persistence and integrations. |
| Code review and testing | Compare a proposed implementation with the selected requirements and portable cases. | Challenge assumptions and identify relevant counterexamples or missing evidence. | Collect actual observations, review plausible defects and report bounded results. |
| AI-assisted engineering | Give an agent precise sources and canonical semantics to consult. | Supply selected attributed context and explicit unknowns. | Review the agent's proposal, authorize actions and verify the consumer implementation. |

No row specifies a technology stack, implements an operation or guarantees a
successful outcome. The existing [implementation guide](../implementation-guide.md)
owns the detailed consumer workflow. The
[financial responsibility matrix](website/responsibilities.md#boundary-matrix)
owns the detailed division of domain obligations and system responsibilities.

### Dependency relationships

**Knowledge dependency** describes what informs a decision. **Design-time
dependency** describes when an engineering activity relies on a reference.
They overlap: consulting a versioned rounding specification while designing an
API is both. Reading a finding only for background need not be adopting its policy.

**Runtime dependency** describes software needed while an application operates.
A consumer can consult FinKore and also depend on executable libraries or services.
Those relationships coexist. Using FinKore as an engineering reference does not
itself require the repository, website or a FinKore executable component to be
available in production.

Here, design time includes development, change review and test preparation,
including maintenance of an existing application. It does not mean that domain
decisions are made only once before the first deployment. An automated development
workflow may read pinned sources; a consumer may choose to bundle documents or
retrieve them during operation. Such choices create consumer-owned availability,
security and versioning responsibilities. They do not establish a required FinKore
runtime or a retrieval service supplied by this repository.

## Consumer-owned responsibilities

The existing [financial software responsibility matrix](website/responsibilities.md#boundary-matrix)
owns the detailed financial/system boundary. The following groups identify the
work an adopting team still needs to organize; they do not prescribe a project
structure or duplicate domain requirements.

- **Application and domain design:** Choose application architecture, language,
  frameworks, APIs and component boundaries. Implement the selected financial
  behavior and define product/business policy where the contract leaves choices.
- **State and integration:** Choose persistence, transaction and recovery boundaries,
  messaging, external integrations and how required observations remain intact
  across those boundaries. FinKore provides no database, ledger or payment integration.
- **Identity, access and operations:** Supply authentication, authorization,
  operational security, sensitive-data controls and deployment/recovery procedures.
  A valid financial approval or Agentic descriptor does not grant execution authority.
- **Implementation evidence:** Select applicable requirements/cases, implement
  native tests, invoke the implementation, obtain observations, compare expectations
  and report outcomes and limitations. The repository supplies no maintained runner.
- **Professional and business assessment:** Obtain applicable accounting, legal and
  regulatory interpretation, independent audit where needed, and evaluation of
  operational/business fitness. Accounting processes outside Core, including concrete
  posting and settlement effects, remain consumer responsibilities.

A contract can identify what must remain observable without selecting how a
database transaction, service or message exchange preserves it. A correct isolated
operation also does not establish a correct end-to-end business process. Consult
the [auditability guide](website/applied/auditability.md) and
[monetary-integrity guide](website/applied/monetary-integrity.md) for existing bounded
examples, and retain their limits when applying them to a real system.

## Architectural boundaries

These distinctions describe roles. They do not assign mandatory application layers.

| Role | Meaning here | FinKore's relation |
| --- | --- | --- |
| Architectural reference | Information used to reason about responsibilities, constraints and design choices. | This chapter supplies a non-normative reference; it does not prescribe a deployment blueprint. |
| Domain contract | Explicit obligations and observable semantics within a declared domain scope. | CoreDoc and Specification own those meanings; Conformance and Agentic derive expectations and operational descriptions. |
| Application component | Executable consumer code coordinating use cases and business interactions. | The consumer supplies it and decides how applicable obligations are preserved. |
| Infrastructure component | Executable facilities such as persistence, messaging or external-system access. | The consumer selects and integrates them; none is supplied or replaced by this conceptual model. |
| Executable dependency | Software required for a development tool or application to perform an activity; a runtime dependency is used during application operation. | Consumer choices may include libraries, services and tooling. Consultation of the contract does not create a required FinKore executable dependency. |
| Knowledge dependency | Identified information informing a decision, with its source, version and authority retained. | A specification can inform an implementation while a finding supplies context. Their different authority remains visible. |

The [dependency definitions](#dependency-relationships) explain their overlap.
For example, a consumer can use an executable decimal library at runtime and
FinKore's Money requirements during design and review. Reading a requirement does
not implement it, and choosing a library does not establish conformance to it.

## Responsibility diagrams

These are illustrative responsibility views. Each drawing names the kind of
relationship it shows; arrows do not prescribe a production API, transport,
application layout or implementation maintained by FinKore. The adjacent text
provides a reading alternative to each drawing.

### Traditional financial software architecture

```text
Engineering reference                 Illustrative consumer runtime

                                     Presentation
                                           |
FinKore contract . . design/review . > Application orchestration
        :                                  |
        : . . . design/review . . . > Domain implementation
                                           |
CoreDoc / Specifications             Infrastructure
Conformance / Agentic semantics     /              \
                              Persistence    External integrations

Solid connections: illustrative interactions between consumer components.
Dotted references: knowledge used in application/domain design and review.
```

The consumer's presentation, application orchestration, domain implementation
and infrastructure perform the operational work. Persistence and external
integrations belong to that runtime design. FinKore sits beside those components
as a source for applicable financial obligations and acceptance expectations.
Requests do not need to pass through FinKore. Another consumer can organize its
code differently while preserving the same applicable observable behavior.

### Financial engineering with FinKore

```text
Sources and investigated knowledge
             : relevant context, not automatic acceptance
             v
Financial proposal -> Governance review and acceptance
                                  |
                       CoreDoc foundation obligations
                                  |
                       Specification requirements
                         /        |           \
             Conformance     Consumer-owned    Agentic Contract
             expectations    implementation    operation semantics
                   :              |                 :
                   :              v                 :
                   : . . > Consumer verification < . :
                           observations and comparison

Solid arrows: proposal/refinement or consumer engineering steps.
Dotted references: context, expected observations or semantic guidance.
```

Investigated knowledge can inform a financial proposal; governance and the
specification-first workflow determine its acceptance. Evidence never becomes
normative merely by being linked. CoreDoc supplies foundation obligations and
the specifications refine precise behavior. Consumer code realizes that behavior.
Conformance supplies expectations for the consumer's comparisons; Agentic supplies
canonical semantics that can guide implementation and evaluation. Neither branch
executes the consumer code. The drawing does not assert a documented research
origin for every existing obligation or require research for every proposal.

### AI-assisted financial engineering

```text
Business requirements and declared scope
                  |
                  v
          AI agent's engineering task
                  |
                  v
       Locate selected financial knowledge
                  |
                  v
      Read relevant canonical specifications
      and derived acceptance/operation semantics
                  |
                  v
           Proposed implementation
                  |
                  v
      Consumer review and native verification
      Actual observations -> bounded comparison/report

Arrows: illustrative task progression and source consultation.
This is not a FinKore-provided executable agent system.
```

The agent starts from the consumer's requirements and scope, locates useful
sources and reads the relevant normative clauses before proposing code.
Contextual knowledge can explain alternatives and uncertainties; the
[source-of-truth order](../../AGENTS.md#source-of-truth-order) still controls
financial meaning. The consumer reviews the proposal, supplies execution and
collects verification evidence. A diagram, model answer or available prompt
provides no execution authority, financial implementation or verified result.

### Knowledge dependency versus runtime dependency

```text
Application A                         Application B
Consumer implementation               Consumer implementation
        |                                     |
        v                                     v
Executable libraries/services         Its chosen libraries/services
        |                                     |
        v                                     v
Operational behavior                  Operational behavior

                                      FinKore reference
                                             :
                                  informs design and review
                                             :
                                      Consumer decisions

Solid arrows: operational software dependencies in each application.
Dotted relationship: Application B's knowledge dependency on the reference.
No FinKore executable component is required in either runtime.
```

Application A illustrates executable dependencies. Application B additionally
illustrates a consumer using FinKore as an engineering reference, implementing
the behavior in its own technology and keeping its chosen executable dependencies.
Both kinds of dependency can coexist in the same application. This is a distinction
between responsibilities, not a comparison of actual deployments, reliability or
the quality of the two applications.

## Adoption modes

The modes below can be combined. They are ways to use the published material,
not evidence of deployments, certified integrations or measured productivity.

### Knowledge reference

| Question | Adoption guidance |
| --- | --- |
| When to use | Investigating a financial software question, examining a policy difference or preserving context before a design decision. |
| Artifacts | [Experts](../../experts/README.md), [methodology](research-methodology/README.md), [Explorer](website/knowledge.md) and approved [publications](editorial/README.md); inspect the original selected sources and their scope. |
| Expected output | An attributed explanation, alternative, counterexample or open question with explicit limits. Reading knowledge does not require Core implementation. |
| Cannot conclude | The observed policy is universal, the source is independently validated, or a contextual finding is an accepted financial requirement. |

### Requirements and architecture guidance

| Question | Adoption guidance |
| --- | --- |
| When to use | A new design or existing-system change needs explicit financial obligations before selecting implementation mechanisms. |
| Artifacts | [CoreDoc](../coreDoc/core-doc.md), the relevant [specification domain](../../spec/README.md#organization), this boundary model and [responsibilities](website/responsibilities.md). |
| Expected output | A declared financial scope, referenced obligations, consumer policy decisions and responsibilities for preserving them across component boundaries. |
| Cannot conclude | One architecture or technology is mandated, or the planned design already preserves the behavior without implementation evidence. |

### Specification-driven development

| Question | Adoption guidance |
| --- | --- |
| When to use | Implementing or changing a bounded domain slice with explicit semantics and acceptance expectations. |
| Artifacts | [Implementation guide](../implementation-guide.md), owning specifications, [manifest](../../conformance/manifest.json), [traceability](../../conformance/traceability.md) and applicable [operation semantics](../../agentic/operations.md). |
| Expected output | Consumer-owned code and native checks linked to selected requirements, with reproducible observations and comparison of applicable success/failure cases. |
| Cannot conclude | FinKore generated the code, a fixture resolves undefined behavior, or passing selected cases establishes the entire specification. |

### Technical review and conformance evaluation

| Question | Adoption guidance |
| --- | --- |
| When to use | Reviewing a proposed implementation change or making a bounded claim about implemented financial behavior. |
| Artifacts | Owning requirements, [consumer guide](../../conformance/consumer-guide.md), case applicability, manifest-listed expectations, traceability limits and the consumer's actual execution/native evidence. |
| Expected output | An inspectable account of selected scope, Core/manifest and implementation versions, environment, outcomes, observations, exclusions and limitations, including unsupported or failed evaluations. |
| Cannot conclude | Artifact validation is financial execution; a percentage certifies the application; or internal review provides independent audit/regulatory assurance. |

### AI-assisted financial engineering

| Question | Adoption guidance |
| --- | --- |
| When to use | A coding agent assists a human team with requirements analysis, implementation proposals or technical review. |
| Artifacts | The relevant normative clauses first, then [Agentic semantics](../../agentic/README.md), [source-checking prompts](website/prompt-library.md), selected [Explorer](website/knowledge.md) context and applicable acceptance expectations. |
| Expected output | A source-cited proposal that states the selected version, assumptions, unknowns and consumer decisions; consumer-owned review and verification establish the scope of any resulting claim. |
| Cannot conclude | An agent's explanation is authoritative, an Agentic operation grants permission to execute, or an official consumer Skill/RAG/MCP runtime is already provided. |

For any implementation mode, start with a concrete financial problem and a small
scope. Follow the [technical starting guide](../where-to-start.md); do not infer
unpublished semantics from a model response, fixture or language default. If the
result remains undefined after consulting the owning sources, state:

> This behavior is not currently defined by FinKore Core.

Describe the artifacts reviewed, plausible interpretations and financial/control
impact through the existing [contribution workflow](../../CONTRIBUTING.md).

## Illustrative stack examples

These four examples show possible arrangements of responsibilities. They are
not implementations, recommendations for every project, tested compatibility
claims, certified stacks or reports of real adoption. Each consumer evaluates
its selected versions, policies, integrations and actual behavior.

### Example A — TypeScript financial SaaS

| Aspect | Illustrative arrangement |
| --- | --- |
| Context and problem | A SaaS team needs explicit monetary meaning and controlled changes rather than relying on UI formatting or database types to define the rules. |
| Components and responsibilities | Vue or React presents the interface; TypeScript/Node.js application code orchestrates use cases and implements domain behavior; PostgreSQL persists selected state; a consumer-selected decimal library supplies arithmetic capabilities. |
| Where FinKore is used | During domain modeling, requirements, implementation and code review, as a reference for the behavior those components need to preserve. It is not a middleware step or an installed financial package. |
| Relevant domains | Money for amount/currency/precision; Workflow and Financial Entities for applicable state and identity behavior. Audit and Approvals are relevant only where the declared product scope uses those domains. |
| Artifacts to consult | [Money](../../spec/money/README.md), applicable [domain requirements](../../spec/README.md#organization), the [implementation guide](../implementation-guide.md), [manifest](../../conformance/manifest.json) and [consumer guide](../../conformance/consumer-guide.md). |
| Consumer decisions | Framework and library editions, business rounding boundaries, storage/transport representations, authorization, tenant isolation, transaction/recovery boundaries and actual case execution. |
| Not guaranteed | A library's decimal capability, a TypeScript type or a database column does not establish financial conformance, end-to-end atomicity, production readiness or regulatory suitability. No selected library or integration was tested here. |

### Example B — Enterprise financial application

| Aspect | Illustrative arrangement |
| --- | --- |
| Context and problem | An enterprise team needs reproducible domain behavior across application changes and integrations while retaining its chosen Java environment. |
| Components and responsibilities | Java and Spring Boot supply the consumer's application structure; domain code implements financial semantics; PostgreSQL persists data; BigDecimal or another chosen library supports the consumer's decimal representation/calculation design. |
| Where FinKore is used | As a language-independent requirements and review reference before and during implementation; no FinKore Java package or prescribed class model is supplied. |
| Relevant domains | Money, Workflow and Financial Entities where selected; Audit and Approvals for declared history and decision requirements. Selection does not imply the complete application conforms to all domains. |
| Artifacts to consult | The owning [specifications](../../spec/README.md), [failure and exactness guidance](../implementation-guide.md), [Conformance applicability](../../conformance/consumer-guide.md#case-applicability) and applicable [Agentic operations](../../agentic/operations.md). |
| Consumer decisions | Precision/scale handling at system boundaries, explicit policy, framework configuration, persistence, transaction isolation, identity mapping, security, integrations and native/portable-case verification. |
| Not guaranteed | A Java number type or Spring component does not choose the financial policy or prove its preservation. No Spring, JDBC, ORM or library binding, production API, compatibility test or certification is provided. |

### Example C — Financial platform with a dedicated ledger

| Aspect | Illustrative arrangement |
| --- | --- |
| Context and problem | A platform uses a ledger for accounting records while application services still need explicit meaning for amounts, permitted changes, decisions and domain history. |
| Components and responsibilities | Application services orchestrate use cases; domain code implements selected financial behavior; a dedicated ledger performs its own accounting/posting responsibilities; event or integration infrastructure carries consumer-defined interactions. |
| Where FinKore is used | To identify in-scope domain obligations and acceptance expectations for the application behavior, alongside the ledger's separately owned contract. FinKore does not implement, replace or certify the ledger. |
| Relevant domains | Money, Workflow, Audit, Approvals and Financial Entities only within their published semantics. Audit history and Entity evolution are not substitutes for ledger postings or concrete correction accounting. |
| Artifacts to consult | [CoreDoc scope](../coreDoc/core-doc.md#scope), owning domain specifications, [responsibility boundaries](website/responsibilities.md), [Audit relationships](../../spec/audit/relationships.md) and [Entity evolution](../../spec/entities/evolution.md). |
| Consumer decisions | Accounting interpretation, posting models, reconciliation, settlement, transaction and recovery boundaries, event delivery/retry policies, authorization and cross-system evidence. These are not supplied by a Core-domain mapping. |
| Not guaranteed | No double-entry correctness, accounting finality, cross-system atomicity, message-delivery guarantee, ledger compatibility or regulatory compliance follows from this illustrative arrangement. |

### Example D — AI-assisted financial engineering

| Aspect | Illustrative arrangement |
| --- | --- |
| Context and problem | A team asks a coding agent to propose a bounded implementation change while retaining source authority, review and evidence responsibilities. |
| Components and responsibilities | Business requirements define the task; the coding agent consults selected FinKore sources; the consumer repository holds proposed code, native tests and evaluation tooling; selected manifest-listed cases supply portable expectations. |
| Where FinKore is used | As source-cited financial context before code is proposed and during review. The agent integration, context selection, permissions and execution environment are consumer-owned. |
| Relevant domains | Select the domain matching the task; for example, Money for a rounding change or Approvals for changed facts. Do not load or claim all five domains merely because an agent is involved. |
| Artifacts to consult | Owning requirements first, [source-checking prompts](website/prompt-library.md), [Agentic safety](../../agentic/safety.md), [manifest](../../conformance/manifest.json), [traceability](../../conformance/traceability.md) and the [consumer guide](../../conformance/consumer-guide.md). |
| Consumer decisions | Source/version pinning, permitted context, framework and API design, action authorization, human review, native testing, case applicability, observation, exact comparison and outcome reporting. |
| Not guaranteed | No correct model response, authorized financial action, autonomous runtime, official consumer Skill, implementation conformance or independent validation is established by reading these sources or using this workflow. |

## Start using FinKore

Choose a domain question and follow the relevant source rather than installing
a financial package. These existing routes serve different purposes:

- [CoreDoc](../coreDoc/core-doc.md): foundation-level obligations and scope.
- [Specifications](../../spec/README.md): precise behavior, invariants and errors.
- [Implementation guide](../implementation-guide.md): consumer-owned engineering workflow.
- [Conformance consumer guide](../../conformance/consumer-guide.md): selecting cases,
  observing the implementation, comparing expectations and reporting bounded claims.
- [Agentic Contract](../../agentic/README.md): canonical operation semantics and safety limits.
- [Knowledge Explorer](website/knowledge.md): ownership, direction and limits of the
  selected static relationships; use the [existing reader](../../learn/knowledge.html)
  to browse that selection.
- [Engineering Prompt Library](website/prompt-library.md): source-checking context
  for engineering assistance, with [maintenance and evaluation limits](website/prompt-maintenance.md).
- [Financial software auditability](website/applied/auditability.md) and
  [Monetary integrity](website/applied/monetary-integrity.md): approved applied reading
  paths, not executable applications or independent assessments.

## Scope and limitations

The current normative baseline is **FinKore Core 2.1.0**, with scope owned by
[CoreDoc](../coreDoc/core-doc.md#scope) and the
[specification index](../../spec/README.md#scope-discipline-non-normative).
The architecture model adds no domain, rule, operation, error or acceptance case.
Conformance syntax and private maintenance-tool versions are separate from Core
and editorial delivery identities.

Core covers Money, Workflow, Audit, Approvals and Financial Entities within their
published boundaries. Concrete ledger posting, double-entry accounting, tax,
exchange-rate sourcing, reconciliation, settlement, accruals, accounting dates or
closed periods, statutory retention and segregation-of-duties policy are outside
the published scope. Specific open questions also include private currency
namespaces, Workflow migration/distributed coordination, distributed Audit total
ordering, and broader approval graphs, delegation, escalation or dynamic approver
resolution. Follow each domain's Open Questions and Non-Goals rather than treating
this list as new financial semantics or a future delivery commitment.

Logical audit preservation does not prove complete capture or storage durability.
Approval effectiveness does not replace authorization. Workflow/Entity conflict
preconditions do not define a universal retry, deduplication or idempotency policy.
An Entity correction or Audit relationship does not define concrete accounting
postings. The existing [responsibility view](website/responsibilities.md) explains
these boundaries in more detail.

Published acceptance cases describe expected observations; finite case coverage
is not exhaustive correctness. Some obligations need consumer-native evidence or
have explicit portable coverage limits in
[traceability](../../conformance/traceability.md). Sources and findings can remain
incomplete or pending validation. A citation, approved explanation, maintainer
decision or successful repository check supplies neither independent financial
validation nor regulatory assurance, certification or universal financial truth.

## Frequently asked questions

### What is FinKore?

FinKore is an independent, open research and engineering initiative investigating
and preserving financial software knowledge and developing explicit, verifiable
foundations. Its Core publishes a bounded, language-independent financial contract;
[the initiative](positioning.md) is broader than that contract.

### Where does FinKore fit in a financial software architecture?

Use FinKore as an engineering reference for domain obligations, observable behavior
and acceptance expectations. Your own components implement and preserve them.
This [conceptual model](#the-conceptual-model) introduces no required runtime layer.

### Is FinKore middleware?

No. FinKore supplies no executable integration or request-processing layer.
Consumers provide their own [implementations and integrations](../implementation-guide.md#authority-and-boundaries).

### Is FinKore a framework?

No. The contract does not provide an application skeleton, executable lifecycle
or required framework. Consumers choose their
[architecture and implementation](../../spec/README.md#non-goals).

### Is FinKore a financial library?

No maintained financial library or installable financial package is supplied.
The repository publishes specifications, acceptance artifacts, Agentic semantics
and [maintenance tools](../tools/README.md).

### Do I need to install FinKore?

No installation is needed to read the contract or knowledge. Repository contributors
install the documented maintenance dependencies for artifact checks; a consumer
selects its own implementation/evaluation tooling. See [getting started](../where-to-start.md).

### Can I use FinKore with any programming language?

The published semantics are language-independent and can guide an implementation
in a language of your choice. Actual conformance requires preserving the applicable
observable behavior; no language's default numeric or error behavior is sufficient
by itself. See the [implementation guide](../implementation-guide.md).

### Can FinKore be used alongside existing financial libraries?

Yes, as a contract and knowledge reference. You must assess the library's selected
edition, policy and actual behavior against your scope. FinKore's publication does
not establish [whole-library conformance](../../conformance/consumer-guide.md#making-a-conformance-claim).

### Can FinKore be used in existing applications?

Yes. Start with a bounded domain question, compare the existing behavior with the
applicable contract, and evaluate any changes in the consumer environment. Adoption
does not require a replacement architecture; use the [implementation workflow](../implementation-guide.md#recommended-workflow).

### Can FinKore guide AI coding agents?

Yes. Agents can consult canonical sources, operation semantics and source-checking
prompts as engineering context. A proposal still requires consumer review and
verification; [Agentic readiness](../../agentic/README.md#agentic-readiness) does not
provide executable integration or bypass authorization.

### Does FinKore provide financial implementations?

No. Consumers supply financial code, integrations, invocation, observation,
comparison and reporting. Historical implementations or a fixture's retained
metadata label do not restore a maintained execution surface. See
[the contract/execution boundary](editorial/articles/PUB-0015.md).

### Does FinKore guarantee regulatory compliance?

No. It supplies neither regulatory certification nor independent audit assurance.
Applicable legal, accounting and regulatory assessment remains separate; see the
existing [scope and assurance limits](../../LICENSING.md#consumer-owned-implementations).

### How can I evaluate an implementation against FinKore?

Pin the Core and implementation versions, identify applicable requirements/cases
through the manifest, invoke the implementation, independently observe and compare
the complete expected observations, and report scope and limitations. Use the
[consumer guide](../../conformance/consumer-guide.md), plus native checks where needed.

### What financial behavior is outside its scope?

Concrete ledger/accounting posting, tax, exchange-rate sourcing, reconciliation
and settlement are among the deferred areas. The authoritative limits are
[CoreDoc scope](../coreDoc/core-doc.md#scope) and each domain's published Open
Questions and Non-Goals, not an assumed feature roadmap.

## Architectural glossary

The eight entries below define vocabulary for the accepted M01 model. They are
editorial definitions, not additions to the
[normative technical glossary](../../spec/glossary.md). Existing MUST, SHOULD,
MAY and CoreDoc meanings remain controlled by their owning documents.

### Financial Domain Contract Layer

**Definition:** A technology-independent, design-time financial domain contract
that defines explicit obligations, observable behavior, failure semantics and
portable acceptance expectations for financial software within a declared scope.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Make the financial meaning relevant to a design explicit before choosing how to implement it. |
| Responsibility | Preserve the authority and traceability of obligations, precise behavior, acceptance expectations and canonical operation semantics. |
| Relation to FinKore | A perspective on CoreDoc and the current Core's Specification, Conformance and Agentic artifacts; derived artifacts do not become independent normative authorities. |
| Example | A team consults Money rounding requirements and related cases while defining a monetary API, then implements the behavior with its chosen technology. |
| Limits | The current scope covers Money, Workflow, Audit, Approvals and Financial Entities. The perspective supplies no implementation, financial engine, ledger, integration runtime or mandatory architecture. |
| Likely misreading | A component called FinKore sits between application services and their domain code, intercepting requests or enforcing rules automatically. That component is not supplied or required. |
| Related concepts | Financial domain obligations state the contract's requirements; consumer-owned implementation realizes them; financial behavior verification evaluates scoped observations. The knowledge perspective includes this contract. |

### Financial Domain Knowledge Layer

**Definition:** A structured, versioned and traceable body of financial software
knowledge connecting domain obligations, specifications, evidence, alternatives,
limitations and acceptance expectations for human engineers and AI agents.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Help readers locate, understand, investigate and question financial software decisions and their context. |
| Responsibility | Preserve source identity, authority, actual investigation extent, relationship direction, alternatives, validation state and reuse limitations. |
| Relation to FinKore | A perspective on the contract plus Experts, methodology, governance, approved publications and selected discovery. The corpus is versioned through Git and its owning artifact formats; this is not a new uniformly released knowledge package. |
| Example | An engineer or coding agent reads an allocation requirement and a pinned implementation comparison, preserving the difference between the Core policy and the compared policy. |
| Limits | Traceability exists for explicitly recorded relationships; a complete research origin for every obligation is not established. Static documents, indexes and the selected Explorer do not constitute a general retrieval service, RAG system, executable Skill or universal financial authority. |
| Likely misreading | Every stored finding is accepted financial truth, every link endorses a requirement, or every source can be republished. None follows from inclusion or navigation. |
| Related concepts | Encompasses the contract perspective without flattening authority. A knowledge dependency selects context; normative obligations remain owned by CoreDoc and Specification. |

### Design-time dependency

**Definition:** An engineering activity's reliance on a selected artifact or
reference to define, implement, review or evaluate a software change, without
requiring that reference to execute as part of the application's operation.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Explain how a reference can shape a system without becoming a production component. |
| Responsibility | Make the referenced version, applicable scope and effect on decisions explicit and revisit them when relevant inputs change. |
| Relation to FinKore | Teams can use a pinned specification and acceptance artifacts during requirements work, implementation and review. Reading requires no financial package installation. |
| Example | A reviewer uses the selected Core's rounding requirements to assess a proposed change to precision reduction. |
| Limits | Design-time dependence does not establish conformance or mean all consumers use a formal dependency manager. A development tool that loads sources has its own execution and availability requirements. |
| Likely misreading | FinKore must be a compiler plugin, linked package or runtime call because a team depends on its contract. None of those integrations is required. |
| Related concepts | Describes timing and use. It can overlap knowledge dependency; it is distinct from an application's runtime dependency. |

### Knowledge dependency

**Definition:** A decision, explanation or engineering task's reliance on
identified information and its context, rather than on that information
providing an executable application capability.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Make intellectual inputs and their limits inspectable. |
| Responsibility | Identify the source, version and actual role of the information: normative obligation, contextual evidence, interpretation, alternative or open question. |
| Relation to FinKore | A consumer may cite a specification for required behavior and an attributed finding for context, without treating both as requirements. |
| Example | An architect uses a scoped comparison to ask which allocation policy the business needs; the comparison does not select that policy on the business's behalf. |
| Limits | Availability of information does not establish its truth, adoption, independent validation or permission for derivative publication. It is not necessarily a machine-readable dependency declaration. |
| Likely misreading | Context supplied to an agent has equal authority, or consulting a document proves the resulting code preserves it. Sources and implementation observations must still be examined. |
| Related concepts | Describes what informs the work; design-time dependency describes when it is used. A consumer's retrieval mechanism can separately have runtime dependencies. |

### Runtime dependency

**Definition:** An executable library, service or other software component on
which an application relies while performing its operational work.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Identify components whose behavior and availability affect application execution. |
| Responsibility | The consumer chooses and evaluates the component, its integration, lifecycle, failure handling and operational controls. |
| Relation to FinKore | FinKore publishes no maintained financial runtime that consumers must install, invoke or deploy. A consumer can implement the contract using its own code and chosen executable dependencies. |
| Example | An application's decimal library supplies arithmetic used by its domain implementation; a database provides persistence. FinKore can inform the intended behavior without occupying either role. |
| Limits | This definition distinguishes operational software from a document's intellectual role. It does not classify every development tool as a production dependency or assert that all runtime dependencies are local packages. |
| Likely misreading | FinKore replaces an executable library or database, or consulting FinKore forbids using them. The consumer retains those choices and responsibilities. |
| Related concepts | Coexists with design-time and knowledge dependencies; consumer-owned implementation connects chosen executable components with required observable behavior. |

### Consumer-owned implementation

**Definition:** Financial behavior implemented and integrated under the consuming
team's responsibility in its chosen environment for an explicitly selected
FinKore contract scope. Actual conformance requires scoped evaluation evidence.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Identify who supplies executable behavior and evidence about that behavior. |
| Responsibility | The consumer owns implementation, application architecture, policy composition, persistence, authentication, authorization, integrations, operations, native tests and conformance-case execution/reporting. |
| Relation to FinKore | The repository publishes the contract and portable expectations; consumer-owned code realizes them. FinKore does not maintain a financial implementation, runner or adapter API. |
| Example | A team implements the relevant Money behavior in its existing application and maps manifest-listed cases to its native API without changing their meaning. |
| Limits | No reference API, package layout, framework or storage model is mandated. Implementing behavior and copying covered repository material have different licensing considerations; see the existing licensing policy. |
| Likely misreading | “Owned” means FinKore transfers third-party rights, warrants the implementation or exempts copied material from its applicable license. This responsibility term establishes none of those conclusions. |
| Related concepts | Realizes applicable financial domain obligations; may use runtime dependencies; supplies actual observations for financial behavior verification. |

### Financial domain obligations

**Definition:** The foundation-level and precise behavioral obligations,
recommendations, prohibitions and permissions stated by the owning Core documents
under their normative-language rules, within their declared scope.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Identify the financial meaning to preserve when claiming the applicable contract, independently of implementation technology. |
| Responsibility | CoreDoc states foundation obligations; specifications refine precise behavior, errors and invariants. Preserve each clause's modality and applicability. |
| Relation to FinKore | The current five domains formalize bounded behavior. Conformance illustrates derived expectations and Agentic describes canonical semantics; neither can silently change the obligations. |
| Example | A team locates the owning rounding clauses for explicit scale and mode, then separates those obligations from its own business decision about when to round. |
| Limits | The term does not make every recommendation mandatory or turn a research candidate into a requirement. It supplies no accounting, legal, regulatory or commercial policy outside the current contract. |
| Likely misreading | Every sentence in a guide, source paper, fixture or agent response is a financial obligation. Only the owning normative documents establish those meanings. |
| Related concepts | The contract perspective organizes access to obligations; the knowledge perspective supplies context; implementation and verification preserve their declared scope. |

### Financial behavior verification

**Definition:** Evaluation of an implementation's observed financial behavior
against identified applicable requirements and expected observations, with the
implementation, versions, context, method, outcomes and limitations stated.

| Aspect | Meaning in this model |
| --- | --- |
| Purpose | Make a bounded implementation claim inspectable and expose plausible defects. |
| Responsibility | The consumer selects applicable cases, invokes its implementation, independently obtains normalized observations, compares the complete required observations and reports outcomes/limits. Native checks address additional relevant properties. |
| Relation to FinKore | The published contract, manifest-listed cases and traceability supply expectations and known coverage limits. Repository artifact verification checks those artifacts without executing financial behavior. |
| Example | A consumer evaluates selected rounding cases, checking exact results and required unchanged operands; its report identifies case IDs, implementation revision, environment and unsupported or failed outcomes. |
| Limits | Reading cases or passing repository checks supplies no implementation execution. Finite case matches do not establish exhaustive conformance, regulatory compliance, production readiness, certification or independent financial validation. |
| Likely misreading | `npm run verify` has executed the financial operations, or a favorable selected-case percentage certifies the whole application. Neither conclusion is supported. |
| Related concepts | Evaluates consumer-owned implementation against applicable financial obligations. Expected results, executed results and independent validation remain separate states. |

## Authority and boundary matrix

This matrix classifies artifacts and responsibilities; it does not duplicate
the existing [domain/system responsibility matrix](website/responsibilities.md#boundary-matrix).

| Artifact or responsibility | Contract perspective | Broader knowledge perspective | Authority / execution boundary |
| --- | --- | --- | --- |
| CoreDoc | Foundation obligations. | Meaning, rationale and scope of those obligations. | Normative foundation; does not prescribe software architecture. |
| Specifications | Precise requirements, invariants and portable errors. | Authoritative clauses that can be investigated and challenged. | Precise normative behavior; changes follow specification-first governance. |
| Conformance | Derived portable inputs, expected observations and coverage traceability. | Concrete acceptance expectations and visible testing limits. | No new semantics, financial implementation or current execution result. |
| Agentic Contract | Canonical operation semantics derived from specifications. | Canonical semantic descriptions for humans and machine clients. | No executable server, transport, Skill or authorization bypass. |
| Academic Research, Code Evidence, Legacy and Reviews | Context for proposals where explicitly relevant; not contract authority. | Attributed sources, bounded observations, interpretations, alternatives and unresolved findings. | Non-normative; source maturity, independent validation and reuse permission remain separate. |
| Methodology and governance | Explain how proposals and changes are assessed and accepted. | Investigation/review methods, decisions, claim limits and corrections. | Do not accept new financial behavior through explanatory prose or automation. |
| Publications, prompts and Knowledge Explorer | Selected routes to contract artifacts and their limits. | Approved explanatory reading, instructions and selected directed relationships. | Editorial discovery; no automatic evidence acceptance or general retrieval capability. |
| Consumer application and infrastructure | Preserve the applicable specified observations. | Produce explicitly scoped implementation observations and feedback if supplied. | Executable behavior, persistence, authorization and operations belong to the consumer. |
| Independent assessment | May examine an identified contract or implementation claim. | Adds attributable evidence only when such review actually occurs. | Neither this model, maintainer acceptance nor automated checks supplies independent review. |

## Comparison with adjacent concepts

The comparisons below are scoped explanations, not competing-product evaluations
or claims of superiority. Linked technical sources explain the adjacent concepts;
FinKore's own repository establishes its scope. Vendor examples are not universal
definitions of every architecture using the same name.

| Adjacent concept | Relevant meaning and reference | Relation to the proposed model |
| --- | --- | --- |
| Middleware | Executable software/services provide common application or integration capabilities; see [Red Hat's middleware overview](https://www.redhat.com/en/topics/middleware/what-is-middleware). | A consumer may use middleware. FinKore's contract/knowledge reference does not route requests, connect services or provide executable enforcement. |
| Domain Layer | In the [Microsoft layered DDD example](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/ddd-oriented-microservice), consumer domain code represents business concepts and behavior; a logical layer need not be a separate deployment. | FinKore can inform that implementation's obligations. The proposed Contract Layer is not the consumer's executable Domain Layer, and requires neither that layout nor microservices. |
| Domain-Driven Design | Domain modeling, business language and context boundaries guide design; see [Microsoft's domain-analysis guidance](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis). | FinKore supplies a bounded reference that a team can examine within its domain context. It neither replaces collaboration with domain specialists nor mandates aggregates, bounded-context boundaries or DDD adoption. |
| Business Rules Engine | A rule engine matches supplied facts with rule conditions and executes applicable rules; see the [Drools 8.31.0.Final overview](https://docs.drools.org/8.31.0.Final/drools-docs/docs-website/drools/rule-engine/index.html). | FinKore publishes financial semantics and expectations, without a rule evaluation runtime or engine language. Choosing an engine does not establish that it preserves the selected contract. |
| Financial software framework | Here, a framework means an executable structure extended by application code; [Fowler's discussion of inversion of control](https://martinfowler.com/bliki/InversionOfControl.html) explains a common framework/library distinction. “Financial” alone establishes no shared contract. | FinKore supplies no framework lifecycle, application skeleton or executable extension points. A consumer's chosen framework and its financial behavior need their own evaluation. |
| Financial SDK | An SDK packages development tools/components for a target environment; see [AWS's SDK explanation](https://aws.amazon.com/what-is/sdk/). “Financial SDK” here denotes an SDK applied to financial work, not a standardized product class. | FinKore maintains no installable financial SDK, production API client or financial package. It can inform behavior implemented using consumer-selected tools; no specific SDK compatibility is asserted. |
| Knowledge Base | An organized repository makes information available for consultation; see the knowledge-base discussion in [IBM's knowledge-management overview](https://www.ibm.com/think/topics/knowledge-management). | This is a useful broad description of the corpus's reference value. The proposed Knowledge Layer additionally emphasizes version, authority, traceability and limitations; the label does not promise a specialized search or inference service. |
| Knowledge Graph | Knowledge-graph work uses graph-based models/queries and considers identity, schema and context; see [Hogan et al., abstract, version 6](https://arxiv.org/abs/2003.02320v6). [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/) is one graph representation, not a requirement for every knowledge graph. | FinKore has explicit traceability and a selected static Explorer. Those relationships do not establish a complete graph, RDF export, query endpoint, ontology or automated reasoning service. |
| Specification-driven engineering | A specification guides planning, implementation and evaluation. [GitHub Spec Kit](https://github.github.com/spec-kit/) is one tooling example, not the definition of all such workflows. | FinKore supplies domain semantics and acceptance expectations a team can use in its chosen workflow. It requires no particular coding agent or specification tool and does not generate an implementation here. |
| Agent Skills | The [Agent Skills format](https://agentskills.io/home) packages task instructions, metadata and optional resources that agents can load as needed. | A future consumer-facing FinKore Skill could reference selected canonical artifacts. Existing contributor research/issue skills are not that product, and Agentic operation semantics are not an executable Skill package. No consumer Skill is delivered by this model. |
| Retrieval-Augmented Generation | Retrieval contributes external information to generation; the [Lewis et al. abstract, version 4](https://arxiv.org/abs/2005.11401v4), describes a model combining a retriever and an indexed memory with generation. | FinKore's sources could inform a separately designed consumer system. A static corpus, an agent reading a document or a search index does not establish that FinKore operates a RAG pipeline. No such pipeline is supplied. |

The two paper references above were consulted at abstract/metadata level for this
terminology comparison; neither is represented as a new full-text financial
research finding. The DDD comparison uses the accessible Microsoft guidance, not
an independently read Evans reference text. These references do not endorse
FinKore or validate its proposed category names.

## Available artifacts, possible uses and future direction

| State | What the reader can conclude |
| --- | --- |
| Available | Current Core documents, portable acceptance artifacts, canonical operation descriptions, attributed evidence, methodology, approved publications, static prompt texts and selected Explorer relationships can be consulted within their stated authority and permission. |
| Possible consumer use | A human, architect, investigator, technical auditor, LLM or coding agent can use selected sources during requirements work, implementation, review and evaluation. Any actual integration and claimed results need their own evidence. |
| Future proposal | A consumer-facing official Skill or a broader specialized knowledge interface would require a separately designed selection, authority, versioning and evaluation model. This document delivers neither executable capability nor a delivery commitment. |

The word “layer” identifies conceptual responsibilities and knowledge here. It
does not create middleware, a framework, a financial library, processing engine,
ledger, certification system or universal financial authority. Consumers continue
to own business policy, security, independent assessment, regulatory interpretation
and accounting outside Core. These sources cannot substitute for accounting,
legal or regulatory expertise.

## Relationship to institutional messaging

The accepted primary tagline remains **“Understanding financial software.
Building better foundations.”** under [INST-D003](decision-log.md#inst-d003).
Existing “open to investigation” website wording and the brand slogan
“Define once. Build many times.” retain their contextual roles.

“The knowledge layer behind reliable financial software.” communicates an intended
engineering contribution, but can suggest assured reliability when separated from
its explanation. The recommendation in [FK221-D03](decision-log.md#fk221-d03) is to
use the direct explanation at the start of this chapter for the technical entry
and keep that new phrase as an optional candidate, not an adopted primary slogan.
No reliability improvement, external adoption or model-recommendation outcome is
claimed. The existing identity does not require renewed approval.

## Canonical reading references

- [CoreDoc scope and authority](../coreDoc/core-doc.md).
- [Specification conventions and normative language](../../spec/conventions.md).
- [Conformance consumer guidance and claim limits](../../conformance/consumer-guide.md).
- [Requirement traceability and coverage limits](../../conformance/traceability.md).
- [Agentic semantics and readiness boundary](../../agentic/README.md).
- [Consumer implementation workflow](../implementation-guide.md).
- [Detailed financial software responsibilities](website/responsibilities.md).
- [Knowledge lifecycle and institutional responsibilities](institutional-architecture.md).
- [Evidence methodology and source limits](research-methodology/README.md).
- [Knowledge Explorer ownership and selection](website/knowledge.md).
- [Prompt ownership and evaluation limits](website/prompt-maintenance.md).
- [Existing licensing policy for consumer implementations](../../LICENSING.md#consumer-owned-implementations).

These sources retain their own versions and states. This proposed explanation
changes no CoreDoc clause, requirement, portable error, operation, acceptance
expectation, conformance format or normative Core version.
