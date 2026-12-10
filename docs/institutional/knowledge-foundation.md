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
