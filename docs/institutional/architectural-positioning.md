# Architectural positioning

**Status:** Proposed non-normative conceptual model, prepared for founder review
on 2026-12-09 (Europe/Berlin). Local preparation follows the
[approved implementation plan](decision-log.md#finkore-221-plan-approval).
The concrete definitions below await [FK221-D01](decision-log.md#fk221-d01).
This source is not registered as a public Learn reader.

FinKore offers a financial contract and contextual knowledge that engineers can
consult when deciding what their software should do. The consumer implements
and evaluates that behavior in its own technology. Reading FinKore requires
no financial package installation or FinKore component in production.

The model below proposes two complementary perspectives on the same body of
work: **Financial Domain Contract Layer** for the formalized financial contract,
and **Financial Domain Knowledge Layer** for that contract together with the
context used to understand, investigate and challenge it. These are FinKore's
proposed conceptual categories, not claimed industry standards, separate products
or required application layers. This vocabulary introduces no financial requirement.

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

## Architectural glossary

The eight entries below define vocabulary for this proposed model. They are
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
