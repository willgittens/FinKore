# Institutional terminology

**Status:** Editorial vocabulary accepted by the founder on 2026-11-25;
[INST-D005](decision-log.md#inst-d005). This glossary is non-normative.

## Authority

Definitions here explain institutional use. They do not override
[CoreDoc](../coreDoc/core-doc.md), [specification conventions](../../spec/conventions.md)
or the [technical glossary](../../spec/glossary.md). When a term has a technical
meaning, link its owning document and preserve that meaning. Institutional
claim and decision IDs identify communication records, not Core requirements.

## Glossary

| Term | Canonical institutional definition and intended use | Do not equate with | Communication risk / qualification |
| --- | --- | --- | --- |
| FinKore | Umbrella initiative investigating financial software knowledge and developing explicit foundations. Use for the complete initiative. | FinKore Core alone; a separate legal entity. | Umbrella identity accepted under INST-D001; current public descriptions await later synchronization. |
| FinKore Core | Shared, language-neutral financial behavioral baseline and its technical artifacts. Use for precise financial formalization. | The entire research/community initiative; a financial package. | Stable Core status does not certify an implementation or make all programs mature. |
| FinKore Experts | Existing non-normative evidence collections: Code Evidence, Research, Legacy and Reviews. | An accreditation body; a roster of employed experts; blanket expert approval. | Peer responsibility accepted under INST-D002; named contributors and collection limits remain explicit. |
| FinKore Network | Participation and collaboration dimension, using existing routes and explicitly staged initiatives. | Operational events, memberships, grants or partnership agreements. | Network's existence does not establish each proposed program. |
| CoreDoc | Foundation-level financial principles and obligations refined by domain specifications. | A marketing manifesto; implementation design; optional research notes. | Its authority and evolution metadata are preserved in [CoreDoc](../coreDoc/core-doc.md). |
| Specification | Precise observable behavior, requirements, invariants and portable errors in `/spec`. | A source implementation, illustrative fixture or institutional proposal. | [Conventions](../../spec/conventions.md) determine normative language; a reference does not create a new requirement. |
| Conformance | Satisfaction of the applicable financial requirements under the specification's claim model; also the name of the published acceptance-artifact collection. | Case existence; artifact validation; an unqualified pass percentage. | Explain which meaning is intended. [Consumer claims](../../conformance/consumer-guide.md#making-a-conformance-claim) require bounded execution evidence and applicable obligations. |
| Agentic Contract | Documentation of canonical operation semantics for agents and other machine clients, derived from `/spec`. | Executable server, agent framework, protocol, authorization or privileged AI mode. | Use registry IDs exactly; [readiness](../../agentic/README.md#agentic-readiness) does not supply executable integration. |
| Evidence | Inspectable source material or bounded observations used to examine a claim. | Proof of universal correctness; normative acceptance; independent corroboration by mere repetition. | Preserve source identity, context, provenance, reading extent and limits. |
| Finding | A bounded, attributable conclusion or interpretation recorded by an investigation. | The source's exact words; an accepted requirement. | Retain the collection's stable ID, qualifications and validation state. |
| Observation | A recorded account of what was read or observed under stated conditions. | Inference about all paths, editions or environments. | Static reading, native probing and full case comparison have different scopes. |
| Hypothesis | A proposition under investigation that can be supported, limited or rejected. | An established result or a future Core commitment. | State what evidence could challenge it and retain negative results. |
| Research | Discovery, source reading, critical comparison and preservation of relevant publications and interpretations. | A fully read paper for every discovery entry; original peer-reviewed research by FinKore. | Preserve actual reading extent and source/reviewer distinctions. |
| Expert Review | Scoped consultation and comparison involving a named specialist or professional account. | Independent audit; certification; whole-release specialist sign-off. | Follow [ongoing review guidance](../tools/README.md#ongoing-expert-review); report actual participant validation separately. |
| Legacy Archive | Attributed professional interviews preserving financial software engineering experience. | An obsolete-code museum; automatic requirements extraction; source-code archive. | Consent, confidential omissions and interviewee voice remain governed by the [archive](../../experts/legacy/README.md). |
| Code Evidence | Commit-pinned, bounded financial observations from public implementations, with qualified comparisons and selected evaluation summaries where present. | Vendored implementation; whole-library certification. | Preserve pinned editions and actual execution correspondence; see the [collection](../../experts/code-evidence/README.md). |
| Normative Requirement | An obligation, recommendation, prohibition or permission expressed under the owning Core document's normative-language rules. | Every explanatory sentence, fixture or research suggestion. | Preserve MUST/SHOULD/MAY and CoreDoc SHALL meanings; do not strengthen recommendations through marketing copy. |
| Financial Rule | A contextually stated financial obligation or policy. For FinKore rules, identify whether it is a CoreDoc obligation, a specification clause or a non-normative candidate. | Every observed implementation policy; immutable universal law. | Scope and authority are necessary; similar names can encode different policies. |
| Financial Software Engineering | Engineering work concerned with the explicit meaning and behavior of software handling financial information and controls. | All of finance, professional accounting advice or a credential. | The initiative's subject area exceeds the Core's bounded domain coverage. |
| Reference Implementation | A designated implementation used as a reference, if a particular historical or external context establishes one. | Current FinKore offering; source of financial semantics. | The repository maintains none. Label historical implementations and identify any external implementation's owner and edition. |
| Validation | A check of a named artifact or claim against declared criteria; in domain-specific text, defer to the owning financial specification. | Independent financial approval; executed conformance; truth of every source. | State object, criteria, performer and result. Entity Validation retains its technical meaning. |
| Verification | Checking a stated property with a named method. In repository communication, `npm run verify` validates documented artifact properties. | Universal proof; external implementation conformance; regulatory review. | Say what was checked and what remains outside the check. |
| Governance | Documented responsibility and decisions about scope, integration, compatibility, attribution and publication. | Regulatory authority, a board or equal merge rights. | Current final integration authority belongs to the lead maintainer; institutional proposals create no new governing body. |
| Independent Initiative | A maintainer-directed initiative with openly inspectable materials and contributions. | Independently validated, financially independent, neutral in all interests or free of support. | A support acknowledgement exists. Review relevant interests and actual approval scope before a stronger claim. |
| Standard | In bounded Core context, a project-defined set of financial obligations, as CoreDoc calls itself. | Recognized industry standard, accreditation or regulatory mandate. | Prefer specification or project-defined standard; [branding](../../BRANDING.md) also uses “The Standard” as a brand pillar. |
| Audit | Capitalized, the Core domain governing financial-history evidence; otherwise qualify a professional audit engagement explicitly. | Repository checks or a specialist account. | Never imply an audit opinion from the Audit domain name. |
| FinKore Club | Current discussion/interest entry point and intended exchange activities. | A running event calendar, formal membership or established training service. | Activities are being shaped; the [Network source](../../learn/network.html) controls current availability. |
| FinKore Contests | An initiative in preparation for possible engineering challenges. | An open contest, promised prize or available recognition scheme. | Requires separate published rules, dates and terms before opening. |
| FinKore Angel | A proposed selective grant initiative under development. | An investment fund, funding application, commitment or operational grant program. | No funding or applications are currently available; prospective support must not purchase favorable conclusions. |

## Architectural vocabulary

**Status:** Accepted by the founder on 2026-12-09 under
[FK221-D01](decision-log.md#fk221-m01-acceptance), as non-normative architectural
vocabulary. The accepted glossary above is unchanged. This adds no financial
requirement. The [architectural source](architectural-positioning.md) owns each
full definition, purpose, responsibility, example, limit and relationship.

| Term | Owning entry |
| --- | --- |
| Financial Domain Contract Layer | [Contract perspective](architectural-positioning.md#financial-domain-contract-layer). |
| Financial Domain Knowledge Layer | [Knowledge perspective](architectural-positioning.md#financial-domain-knowledge-layer). |
| Design-time dependency | [Engineering use of a reference](architectural-positioning.md#design-time-dependency). |
| Knowledge dependency | [Information informing a decision](architectural-positioning.md#knowledge-dependency). |
| Runtime dependency | [Software used during application operation](architectural-positioning.md#runtime-dependency). |
| Consumer-owned implementation | [Consumer implementation and integration responsibility](architectural-positioning.md#consumer-owned-implementation). |
| Financial domain obligations | [Obligations under the owning normative language](architectural-positioning.md#financial-domain-obligations). |
| Financial behavior verification | [Evaluation of actual implementation observations](architectural-positioning.md#financial-behavior-verification). |

## Writing conventions

Use **FinKore**, **FinKore Core**, **FinKore Experts** and **FinKore Network**
consistently. Within Experts, use **Research**, **Code Evidence**, **Legacy
Archive** and **Reviews** for collections; explain Expert Review when describing
consultation. “Research Catalog” can describe the research indexes without
inventing another institutional area.

Use **acceptance cases** for a general audience and explain **vectors** on first
technical use. Use **machine-client operation descriptions** before **Agentic
Contract** with unfamiliar readers. Introduce an ordinary financial question
before naming a domain. Keep “verifiable” distinct from “verified”: the former
describes the ability to examine a stated property, the latter needs a method,
scope and actual result.
