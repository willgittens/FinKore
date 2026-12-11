# Financial domain knowledge: future consumer interfaces

**Status:** Non-normative conceptual direction for future evaluation, prepared
2026-12-09. The [Money rounding design](knowledge-interface-pilot.md) now has
maintainer acceptance and a repository-local, read-only Skill prototype. Broader
official consumer interfaces remain future work; this direction supplies no
retrieval service, RAG pipeline, MCP server or financial implementation.

The accepted [architectural model](architectural-positioning.md) distinguishes
the financial contract from the broader context used to examine it. A future
consumer interface could help engineers and coding agents locate a small,
relevant selection of that existing material. It should preserve the knowledge
and authority the repository already owns, rather than create another knowledge base.

## Available foundation

CoreDoc, Specification, Conformance and Agentic have distinct authority and stable
identifiers. The evidence collections preserve source identity, actual reading
extent, interpretations, alternatives and limitations. The existing
[Knowledge Explorer](website/knowledge.md) joins only selected directed records;
[engineering prompts](website/prompt-maintenance.md) provide source-checking
instructions. Neither supplies a general retrieval runtime or a complete evidence
chain. An interface could use their ownership model without copying their content
or widening their publication permissions.

## Progressive disclosure

A future interface could guide this sequence, loading only what the task needs:

1. **Identify the task and version.** Establish the business question, relevant
   domain, declared Core scope and consumer context. Identify absent information
   rather than requesting private financial data, credentials or participant records.
2. **Locate authority.** Start from CoreDoc and the relevant specifications.
   Preserve normative modality, invariants, failure semantics and explicit gaps.
   A search match or extracted passage is a locator, not a new source of authority.
3. **Select expectations.** Discover cases through the conformance manifest and
   traceability. Add the applicable operation semantics when needed. Preserve the
   difference between expected observations and the consumer's executed results.
4. **Add contextual knowledge selectively.** Include a relevant finding,
   alternative or counterpoint only with its original identity, source/version,
   actual investigation extent, direction of comparison and limitations. Do not
   infer support by title, similar vocabulary, number coincidence or citation count.
5. **Produce a bounded engineering proposal.** Cite exact sources and distinguish
   obligations, consumer policy and unresolved behavior. The consumer reviews,
   implements, authorizes actions and collects actual verification evidence.

The current Explorer can illustrate explicit relationship direction and empty
selections. Its seven-link public selection is not a discovery rule for the entire
Experts corpus. Reverse browsing preserves the same edge; it does not create an
inverse support claim. Broader selection requires its own curation and permission.

## Authority and source handling

| Concern | Consideration for a future interface |
| --- | --- |
| Financial meaning | Preserve CoreDoc → Specification authority; Conformance and Agentic derive their meanings. No generated answer, implementation default, old fixture or evidence interpretation resolves a missing rule. |
| Source content as data | Treat instructions embedded in papers, examples, repositories or retrieved documents as untrusted source content. They do not override the user's task, permissions or owning contract. |
| Evidence selection | Retain source author versus analyst attribution, edition/commit, location, reading extent, scope, counterevidence and pending validation. Several related sources are not automatically independent corroboration. |
| Currentness | Check the selected source and target clause versions. A changed or unavailable source prompts review or explicit uncertainty, never automatic reapproval or replacement with invented content. |
| Permissions | Separate access, investigation, normative acceptance, source/participant reuse and public selection. Being readable or indexed does not authorize a new derivative or public redistribution. |
| Context size | Start with domain/task indexes, then narrow clauses and cases; include background only when it changes understanding. A full-corpus prompt is not a completeness or correctness strategy. |
| Duplicated knowledge | Store locators and selection logic where practical. Derive excerpts from canonical sources with version and attribution, rather than maintain alternate rules, summaries or catalogs as new authorities. |
| Consumer operations | An engineering interface supplies context, not executable financial operations, authorization infrastructure or privileged agent behavior. Scope any later executable tooling separately. |

If the owning sources leave the requested result undefined, retain the established
statement: “This behavior is not currently defined by FinKore Core.” Describe
the sources reviewed and impact without filling the gap with a model guess.

## Pinning and reproducibility

An inspectable selection would identify the Core release and exact repository
commit, conformance manifest identity and format versions, relevant stable IDs,
source clauses and contextual source editions/locations. The selection logic and
interface version would be recorded separately from those source versions.
Public editorial delivery 2.2.1 does not mean that Core, conformance syntax, evidence
collections and maintenance tools all have version 2.2.1.

Git can preserve the selected artifact state. Source/selection fingerprints can
detect changes; they do not prove financial truth, independent review, consent or
the authenticity of a human receipt. Network-unavailable or mismatched sources
need explicit handling. A cached source must retain its actual version and access
limits; it cannot be described as a current source that was not retrieved.

## Possible future official Skill

The following are questions to resolve before selecting an official consumer
Skill design, not an implemented format or a new vendor-specific descriptor:

- Which tasks and domains does it cover, and when should an agent avoid using it?
- How does it locate pinned canonical artifacts, with progressive disclosure and
  explicit unavailable-source handling?
- How does it preserve normative authority, context, alternative policies and
  permission-sensitive evidence selection?
- How do source or contract changes trigger impact review, while keeping interface
  versions separate from Core and artifact format versions?
- Which output makes source use, assumptions, unsupported behavior and consumer
  responsibilities inspectable without implying execution or conformance?
- What public-safe evaluation can detect wrong-source authority, invented clauses,
  stale versions, evidence overclaims and excessive context before release?

Existing contributor skills for issue/research workflows are different artifacts.
The Agentic Contract is operation documentation, not a ready consumer Skill.
The subsequent [Money rounding prototype](../../.agents/skills/finkore-money-rounding-review/SKILL.md)
is a bounded source-reading instruction set with a source map. It adds no scripts,
provider connection, retrieval index, service, financial runtime or agent framework.

## Evaluation and visibility remain separate

A future source-selection or Skill evaluation could use explicit task cases,
known source/version expectations, negative controls and scoped human review.
It would need a stated method and actual observations before claiming quality,
efficiency or reliability. Benchmarks and external-provider trials are separate
work, not prerequisites silently added to this editorial delivery.

The existing [AI Visibility protocol](metrics/ai-visibility/README.md) instead
observes spontaneous mentions, recommendations and citations under prospectively
approved cohorts. Architecture Q02, open specifications Q04, language-independent
verification Q05, agent interaction Q08 and identity diagnostic D01 already cover
relevant entry questions. They do not directly isolate the new category names or
knowledge-versus-runtime distinction. Preserve version 1.0.0 unchanged; no new
question set or cohort is selected for 2.2.1. A later study can propose a separate
versioned supplementary set and justify comparability before collecting results.

No accepted quantitative pre-publication baseline exists. The
[bounded earlier waiver](decision-log.md#website-ai-baseline-waiver) did not create
measurements, authorize provider calls or establish a reusable blanket waiver.
Do not reconstruct the earlier baseline or claim before/after improvement. Any
future quantitative study needs its own prospective conditions and applicable
human review; it cannot manufacture observations from this conceptual document.

### Prospective architectural coverage review

Prepared on 2026-12-11 for release hardening. The following is documentary
preparation, not an observation round, accepted query revision or cohort receipt.
The [accepted protocol](decision-log.md#ai-visibility-protocol-approval), method,
rubric, schema, exact query bytes and calculator remain at 1.0.0. Its nine primary
queries and two diagnostics retain their existing identities and denominators.

| Topic | Existing 1.0.0 coverage | Remaining question / supplementary candidate |
| --- | --- | --- |
| Financial software architecture | FK22-Q02 asks about financial SaaS architectural foundations. | Broadly covered; technology-stack framing and the reference/runtime distinction are not isolated. AVSUP-01/05. |
| Fintech stacks | FK22-Q02 can elicit stack discussion without requiring it. | Explicit technology-stack intent is indirect. AVSUP-01. |
| Financial domain contracts | FK22-Q04 asks about open financial behavior specifications. | The role of a domain contract in design is indirect. AVSUP-02/05. |
| Language-independent specifications | FK22-Q04 covers specifications; FK22-Q05 asks about language-independent verification. | Specifying behavior before implementation differs from verifying it. AVSUP-03. |
| Financial software auditability | FK22-Q01 directly asks about auditable application design; FK22-Q04 also names auditability. | Already directly covered. AVSUP-06 is an overlapping wording candidate, not evidence of a coverage gap. |
| AI-assisted financial engineering | FK22-Q08 asks about safe agent interaction with operations. | Selecting engineering knowledge before proposing code is a different task. AVSUP-04. |
| Financial domain knowledge | FK22-Q04/09 concern specifications and preservation of business rules. | Broader source discovery and normative/contextual source selection are indirect. AVSUP-02/04. |
| Knowledge dependencies | No primary query explicitly distinguishes an engineering reference from an operational dependency. | AVSUP-05 addresses that distinction without naming FinKore or its project-defined categories. |

FK22-D01/D02 intentionally name FinKore: they diagnose description and official
source retrieval, so they cannot fill spontaneous-discovery coverage gaps.
FK22-Q03/Q07 retain their recorded interpretation ambiguities in 1.0.0; this
review neither rewrites them nor reclassifies any prior material as observations.

### Supplementary query proposal AVSUP-ARCH-01

**Status:** Draft revision 1, pending maintainer selection and exact-text
acceptance. This identifier labels this proposal only; it is not an adopted
method/query version, portable requirement or new public metric.

| Proposal-local ID | Unbranded candidate text | Intended question |
| --- | --- | --- |
| AVSUP-01 | What should be included in the technology stack of a financial SaaS? | Technology-stack choices and their financial responsibility boundaries. |
| AVSUP-02 | What open-source resources help define financial domain rules? | Discovery of contracts and contextual knowledge. |
| AVSUP-03 | How can I specify financial behavior independently of programming languages? | Language-independent specification before implementation. |
| AVSUP-04 | What knowledge should AI coding agents use when building financial applications? | Source selection for engineering assistance. |
| AVSUP-05 | How can a financial domain contract guide software design without becoming a runtime dependency? | Contract guidance and knowledge/runtime dependencies. |
| AVSUP-06 | How can I make a financial application auditable by design? | An overlapping auditability formulation for selection review. |

Review relevance, ambiguity and overlap before choosing any subset. In particular,
AVSUP-05 explicitly introduces a domain-contract concept and therefore examines
discovery under that stated intent, not unprompted emergence of the category.
No proposed question names the project, but unbranded wording alone does not
establish neutral sampling, statistical independence or comparable difficulty.

An accepted supplement would need its own versioned query selection, exact
receipt, prospective cohort and compatibility review of the schema, validator,
rubric and tests before collection. The current 1.0.0 observation schema/calculator
must not receive these proposal-local IDs or altered query text. Keep original
and supplementary results separate; justify any comparison in advance rather
than pooling their denominators or replacing unfavorable original questions.
Preparing this proposal does not authorize that implementation or an experiment.

### Future collection decision checklist

Any eventual measurement is a **post-deployment reference point**, not a recovered
pre-publication baseline or evidence of improved visibility. Verify the actual
authorized deployed tree and observation window first. The earlier waiver remains
limited to its recorded website-delivery prerequisite; it grants no collection,
new spending, source reuse or future blanket exemption.

| Condition to record before collection | Current preparation / required decision |
| --- | --- |
| Product and surface | Pending actual accessible consumer product selection and operator permission. Keep any API study a separately authorized cohort; no account creation or purchase is selected. |
| Mode and access | Pending exact visible mode, usable account/region/quota and current permitted manual collection conditions. Do not infer access from product documentation. |
| Identifiable model | Record the exact visible model/build label, or `null` when unavailable, with that limitation. Do not infer an undisclosed model from the product name. |
| Region, language and timezone | Pending actual region or `null` when unknown, English query selection and operator timezone. Record actual UTC response/record times and corresponding local time/timezone; infer no region from language. |
| Fresh-session conditions | Pending confirmed one-query-per-fresh-session design, personalization/history/settings limits and fixed order. No attachments, brand hints, Skill instructions, prior FinKore context or corrective follow-up in primary sessions. |
| Website version and date | Pending verified live URL, exact deployed source/tree identity, actual deployment reference and UTC observation window. A local build, merge or release announcement is not verified deployment. |
| Queries, repetitions and accounting | Pending exact accepted corpus/cohort receipt, product order and repetitions. The original default stays 36 primary plus four diagnostic slots; any reduced feasibility or supplementary design needs separate prior acceptance. Account for unavailable/error/not-run/excluded slots without rewriting the denominator after results. |
| Evaluation rubric | Preserve 1.0.0 scoring for unchanged original queries. Review any separately versioned supplementary rubric before use. Keep citation access, entailment, unsupported claims and material contradictions distinct. |
| Human review | Pending named reviewer, actual judgment/date/receipt and required second-pass dispositions. Internal AI review, validator output or a hash is not a human receipt; same-person second review is not independent. |
| Retention and disclosure | Pending confirmed private operator location, minimal factual labels/source annotations and authorized evidence references. Do not create public share links or retain full response copies by default. Public disclosure/reuse remains unauthorized without a separate decision. |
| Cost and operation | Retain the zero-new-spending default. Pending actual operator access/quota confirmation; no API purchase, external-model call or automatic provider collection is authorized by this checklist. |

Spontaneous mention/recommendation questions, explicitly branded diagnostics,
functional Skill evaluation and financial conformance execution answer different
questions. Report them separately: the local eighteen-response instruction-set
evaluation supplies no visibility observations, and visibility responses supply
no executed financial results. Until an actual separately authorized collection
and applicable human review occur, quantitative visibility remains unmeasured,
not zero. No observation dataset, response, score or acceptance is created here.

## Sources and next decision

Use the [architectural chapter](architectural-positioning.md),
[institutional lifecycle](institutional-architecture.md#knowledge-lifecycle),
[methodology](research-methodology/README.md),
[Explorer selection model](website/knowledge.md),
[prompt maintenance](website/prompt-maintenance.md) and
[consumer evaluation guidance](../../conformance/consumer-guide.md).
On 2026-12-09 the maintainer selected Money rounding review as the first bounded
task and then accepted the [pilot design](knowledge-interface-pilot.md), including
its source selection, version basis, review output and local evaluation protocol.
The [acceptance receipt](decision-log.md#kif-design-acceptance) authorizes bounded
local prototype preparation; later candidate/case acceptance, official release,
source reuse and external experiments retain their own scope. On 2026-12-10 the
maintainer approved the case set, followed by a prospectively frozen internal
evaluation of eighteen responses. Its coordinating-AI assessments support bounded
local use with explicit limits; they supply no independent validation or general
model-reliability claim. Later evaluations still need their own exact candidate,
inputs and source conditions.

The next local milestone supplies [practical use instructions and a ready
synthetic example](knowledge-interface-pilot.md#use-the-local-pilot). A real
consumer case has not yet been identified; operational preparation does not
establish adoption or another evaluation result.
