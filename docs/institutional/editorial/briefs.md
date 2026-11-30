# Initial briefs and claim-to-source map

Six manuscripts have [founder approval](../decision-log.md#m08-acceptance);
PUB-0011 and PUB-0013 remain held review drafts. The [registry](publications.json)
owns exact metadata, source-file hashes, permissions, topics and proposed routes.
M02 asset/opportunity references inform selection; they grant no new distribution
permission. Source versions and actual access remain in the cited canonical records.
Each draft uses its own question rather than repeating an institutional slogan.

## PUB-0009

**Question/value:** Can two allocations conserve the total and disagree about its
recipient? Senior engineers, accountants and CTOs can distinguish total invariance
from residual policy. **Origin:** KI-EDIT-0001 / KI-ASSET-0001/0002.
**Format:** Comparative explainer; scenario → recipient table → pinned observation
→ Core choice → useful review questions. **Visual:** the reconstructed table.

| Significant claim | Support and locator | Limitation / contrary condition |
| --- | --- | --- |
| Source allocator ranks fractional losses and uses order for equal scores. | CE-FINDING-0001 selected historical publication, MoneyPHP v4.9.0 commit `d49ee625c6ba79b9d7a228ce153b02fc1032152b`, `Money::allocate`; [existing reader](../../../learn/finding-allocation.html). | Static, allocation-path scope; BCMath intermediates and float ranking prevent a universal exactness claim. Later execution is separate. |
| Core uses declared order for remainder assignment. | [MONEY-ALLOCATION-009/010](../../../spec/money/allocation.md). | This contract choice does not establish universal accounting fairness. |
| The 10.00 / `[3,2,1]` illustration differs by recipient but conserves both totals. | Reconstruction from the stated policies; [M03 case A](../research-methodology/cases.md#case-a-financial-behavior). | Educational arithmetic, not a newly executed observation; amount encodings differ. |

Credit MoneyPHP contributors and source investigators. Require technical/source,
editorial and founder review. No participant excerpt is introduced. Distribution:
focused LinkedIn question and engineering discussion after canonical publication.

## PUB-0010

**Question/value:** Which precision decision is actually declared? Engineers,
architects and researchers learn to separate the authors' common-quantum proposal,
its internal-accuracy allowance and a contract interpretation. **Origin:**
KI-EDIT-0002 / KI-ASSET-0006. **Structure:** source → boundary table → existing
requirements → practical investigation question. Avoid unvalidated equations.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| The proposed model allows higher internal accuracy. | REV/EVD-0001, MAP-0001; [complete selected citation](../../../learn/research.html#rev-0001); physical PDF p.5 / printed p.86. | Selected prose only; the paper still proposes common policy. No equation/deployment validation. |
| Display scale is not an implicit calculation policy. | [Money rounding](../../../spec/money/rounding.md), MONEY-ROUNDING-001/004/005/007. | Composing domains may declare policy; the paper does not determine Core semantics. |
| Exact finite quotients remain exact despite a coarser supplied division policy. | [MONEY-ARITHMETIC-007/011](../../../spec/money/arithmetic.md). | Separate explicit rounding has separate meaning. |

Credit Mikhaylov Bogdan, Omorov Akzholbek and Izripov Iusup, then the retained
reviewers/analysts. Internal source check is complete; founder manuscript acceptance is recorded on 2026-11-26. Distribution: academic-to-engineering insight, not a claim that the paper
proves FinKore.

## PUB-0011

**Question/value:** What survives a language translation? Legacy engineers and
modernization teams can separate preserving intent from copying every historical
branch. **Origin:** KI-EDIT-0004 / KI-ASSET-0012/0019. **Structure:** attributed
account → inference → investigation table → AI review question → knowledge value.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| Otilia emphasizes business-rule preservation and understanding AI output. | [Interview 002](../../../experts/legacy/interviews/002-otilia-borges.md), questions 4–5. | Professional recollection; no independent project/credential verification. |
| A translation and a behavioral review are different tasks. | Explicit editorial interpretation; [M03 case E](../research-methodology/cases.md#case-e-valuable-non-normative-knowledge). | No demonstrated migration result or universal architecture prescription. |

Credit Otilia for the account and FinKore for interpretation. Original permission
is maintainer-confirmed approval of the interview, not new derivative/channel
consent. Hold public use pending that scope and founder approval. The complete
interview remains available independently. No artificial portrait or new quote.

## PUB-0012

**Question/value:** Does naming the rounding mode identify the sequence?
Engineers/reviewers can distinguish exact arithmetic, an explicit precision
boundary and mode substitution. **Origin:** KI-EDIT-0008 / KI-ASSET-0020/0021,
with a distinct editorial focus. **Structure:** exact hypothetical table →
requirements → division distinction → negative paired cases → review questions.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| Rounding two 0.005 amounts before or after addition can yield 0.02 versus 0.01. | Hypothetical exact-decimal reasoning under [HALF_UP](../../../spec/money/rounding.md). | Not invoice/tax advice, a deployment observation or implicit rounding by addition. |
| Exact finite arithmetic is not silently reduced. | [MONEY-ARITHMETIC-007/008/011](../../../spec/money/arithmetic.md). | The supplied division policy is applied only at its defined boundary. |
| Negative DOWN/FLOOR distinguish -0.33 from -0.34 for -1/3 at scale 2. | `money.divide.negative-down-001` and `money.divide.negative-floor-001` in [published vectors](../../../conformance/money/rounded-division.json). | Expected observations; no execution/mutation campaign here. |

Credit contract/case contributors. Internal arithmetic review checked all sums,
scales and signs against the current definitions; it is not specialist financial
validation. Distribution: technical LinkedIn and a dedicated DEV adaptation.

## PUB-0013

**Question/value:** What makes supplied facts suitable for a decision?
Architects, researchers and auditors can distinguish coherence, age and operational
dependencies. **Origin:** KI-EDIT-0007 / KI-ASSET-0008/0011/0015.
**Structure:** academic scope → practitioner scope → guard obligations → open
application question. The relationship is editorial, not replication or causation.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| TxCache distinguishes coherent snapshots from age and permits bounded staleness. | REV/EVD-0035 / MAP-0035, OSDI 2010 paper §2.2, physical p.3; [selected citation](../../../learn/research.html#rev-0035). | Partial prose reading; no full design/performance audit or universal TTL. |
| Batch dependencies supply different operational context. | [Elaine interview 001](../../../experts/legacy/interviews/001-elaine-richardson.md), final batch follow-up; LGC-0007. | Recollection/opinion, not verification of the cache study or all real-time systems. |
| Guard dependency declaration does not guarantee fresh external observations. | [WORKFLOW-GUARD-004](../../../spec/workflow/guards.md); [PARTIAL boundary](../../../conformance/traceability.md#interpreting-the-five-partial-requirements). | Portable authoring representation remains undefined; obligation still applies. |

Credit the five PDF authors and Elaine separately. Hold derivative professional
reuse pending permission; founder review remains required. A domain/schema
solution would require separate normative investigation. Distribution: qualified
professional question, not live-data advice.

## PUB-0014

**Question/value:** What does a useful rejected inference preserve? Researchers
and editorial reviewers learn to locate the missing condition instead of
manufacturing a source/Core conflict. **Origin:** KI-EDIT-0006 / KI-ASSET-0007/0021.
**Structure:** proposed concern → review decision → inference table → reopening
conditions → accountable review. No new paper evaluation is claimed.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| The retained passage does not establish destruction of committed history. | [REV-0011](../../../experts/research/allFindings.md#rev-0011), EVD-0011; [M03 case C](../research-methodology/cases.md#case-c-a-proposed-conflict-not-supported). | Lifecycle context unspecified; `not_supported`, `limited`, `not_recommended` qualify the proposed conflict. |
| Normative obligations cannot supply missing source facts. | [Evidence framework](../research-methodology/evidence-and-uncertainty.md) and the same case analysis. | External software/papers do not owe Core compliance. |

Credit Desmia Rahmadani and Dwiyanjana Santyo Nugroho as original authors, with
attributed source reviewers distinct. DOI/context issues remain unresolved.
Founder manuscript acceptance is recorded; actual publication remains separate; a verified source link is not
independent validation. Distribution: method-focused LinkedIn and a specific
source-context discussion.

## PUB-0015

**Question/value:** Who owns execution when the contract is portable? CTOs,
consumer teams and professional evaluators can assess an actual maintenance
trade-off. **Origin:** KI-EDIT-0012 / KI-ASSET-0022/0024/0021; KI-FOUNDER-0002.
**Structure:** problem → attributed transition → ownership table → trade-off →
verification boundaries. No new personal anecdote or first-person founder voice.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| Maintained execution surfaces were removed in an attributable transition. | [M06 case B](../founder/case-studies.md#case-b-engineering-architecture); commit `64a5ad48ba175ac2ef2f34ceef1ca6fdf8a9a34f`, 2026-10-02. | Git establishes integration; exact individual/AI authorship of every idea is unknown. |
| Consumers own invocation, normalized observation, comparison and reporting. | [Consumer guide](../../../conformance/consumer-guide.md), [implementation guide](../../implementation-guide.md), [Agentic architecture](../../../agentic/README.md). | No runner/adapter protocol is recreated; metadata is not a server. |
| Convenience versus bounded maintenance is a documented trade-off. | Accepted case and current repository structure. | Integration cost, adoption and productivity gains are unmeasured. |

Credit Will's recorded maintainer role and original/AI-assisted contributions.
Human approval concerns the new article, not repeat approval of M06 source copy.
Distribution: founder-account professional draft and architecture-focused DEV text.

## PUB-0016

**Question/value:** Which evidence lets another team inspect a bounded claim?
Consumer teams, auditors and researchers can distinguish applicability, expected
cases and runtime outcomes. **Origin:** KI-EDIT-0008 / KI-ASSET-0009/0020/0021.
**Structure:** ambiguous claim → minimal negative pair → denominator distinctions
→ hypothetical scoped report → concrete invitation.

| Significant claim | Support and locator | Limitation |
| --- | --- | --- |
| Case design exposes selected defects, not universal correctness. | [Paired rounding cases](../../../conformance/money/rounded-division.json), [M03 case D](../research-methodology/cases.md#case-d-knowledge-and-verifiable-behavior). | No case total, passing execution or mutation result is invented. |
| Applicability is distinct from UNSUPPORTED and infrastructure outcomes. | [Consumer applicability/reporting](../../../conformance/consumer-guide.md) and [conventions](../../../conformance/conventions.md). | MUST/SHOULD/MAY and justified exclusions retain their meanings; unsupported is not a pass. |
| A bounded hypothetical claim can illustrate needed detail. | Clearly fictional prose example; existing reporting guidance. | Not an execution receipt, reporting schema or new certification service. |

Credit case/guidance contributors. Founder manuscript approval is recorded on 2026-11-26. The
research question concerns practical inspectability, not a missing portable
financial result invented by this article. Distribution: Ideas discussion draft
and selected technical communities only after explicit authorization.
