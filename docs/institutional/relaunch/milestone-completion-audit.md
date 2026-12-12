# Milestones 01–08: completion and dependency assessment

**Assessed:** 2026-11-26 (Europe/Berlin), for M09 preparation.
**Baseline:** clean `feature/finkore-reposition`, commit
`43ef95626e5c6124d37a2bb3998487b7ef9af9ec`; 566 tracked files and 98 local HTML
routes. These are baseline inventory units, not a quality or coverage score.
Core is 2.0.5; conformance formats are 0.1, the private maintenance package is
0.1.0, the accepted methodology is 0.1.0 and metric definitions are 1.0.0.

This is the completion matrix requested by M09. It examines owning documents,
structured registrations, generator/checker code, test coverage and available Git
history, rather than accepting reports as implementation evidence. It is an
internal, AI-assisted assessment. Current command results belong in the
[M09 report](milestone-09-report.md); prior recorded results below remain historical.
No independent financial audit, complete rereading of every source, remote access
review or deployed-site equivalence is claimed.

## Completion matrix

“Accepted” describes the delivered, bounded milestone scope. It does not mark all
future proposals implemented, replace participant consent, establish financial
validation or imply remote publication. Acceptance references are actual human
statements in the existing decision log, separate from implementation evidence.

| Milestone / objective and required deliverables | Actual artifacts and implementation evidence | Validation evidence / acceptance | Outstanding work, relaunch relevance and blocking dependency |
| --- | --- | --- | --- |
| **M01 — Positioning and identity.** Explain the initiative, mission, audiences, responsibilities, terminology, claims and founder role. | [Institutional index](../README.md), [positioning](../positioning.md), [architecture](../institutional-architecture.md), [messaging](../messaging.md), [claims policy](../communication-governance.md) and original [evidence register](../evidence-register.md) have distinct responsibilities. INST decision IDs and explicit scope are preserved. Root and portal use the accepted umbrella identity, not a new institute or SDK claim. | The accepted phrase and Core/Experts/Network responsibilities can be followed from canonical prose into README and `build-learn-portal.js`. Reference checks cover local document/fragment existence; they do not validate financial truth. [M01 acceptance](../decision-log.md#approval-record), 2026-11-25, is explicit. **Status: implemented locally and accepted.** | Public deployment and announcements remain separate. No identity decision needs repeat approval. Relaunch should reuse these words and demonstrate knowledge before technical adoption. |
| **M02 — Knowledge and content inventory.** Discover assets, taxonomy, source relationships, flagships, opportunities, founder contribution evidence and audience journeys. | [Inventory](../knowledge-inventory/inventory.json), [schema](../knowledge-inventory/inventory.schema.json), [selected assets](../knowledge-inventory/assets.md), [collection routes](../knowledge-inventory/collection-index.md), [knowledge map](../knowledge-inventory/knowledge-map.md), [opportunities](../knowledge-inventory/editorial-opportunities.md) and [portfolio](../knowledge-inventory/founder-contributions.md). `knowledge-inventory.js` validates real source paths/IDs and offers filters; it does not become an evidence catalog or financial specification. | Existing inventory tests exercise structural references and filtering. The checker deliberately compares source scopes to the original baseline; intentional later prose changes require impact assessment, not silent rebasing. [Consolidated acceptance](../decision-log.md#consolidated-maintainer-acceptance), 2026-11-25. **Status: implemented locally and accepted as a dated discovery layer.** | A historical snapshot is not a fresh catalog certification. See source-guard limitation below. Use current publication permissions and M05 values for relaunch; do not republish all inventory entries. Source-specific investigations remain future work, not evidence that M02 delivery is incomplete. |
| **M03 — Research methodology and credibility.** Common lifecycle, source treatment, uncertainty, contradictions, review, AI controls, corrections and demonstrations. | [Framework](../research-methodology/framework.md), [source methods](../research-methodology/source-and-collection-methods.md), [evidence model](../research-methodology/evidence-and-uncertainty.md), [review governance](../research-methodology/governance-and-review.md), [AI controls](../research-methodology/ai-and-ethics.md), five [cases](../research-methodology/cases.md), reusable [worksheets](../research-methodology/templates.md) and [public method](../research-methodology/public-methodology.md). The portal consumes the public method; collection-local records remain canonical. | Demonstrations link actual CE, REV/EVD, Legacy and ER records and preserve negative findings, reading extent and attribution. METH-D001–005 and methodology 0.1.0 are accepted in the [consolidated record](../decision-log.md#consolidated-maintainer-acceptance), effective 2026-11-25. **Status: delivered and accepted, prospective adoption.** | Acceptance did not retrospectively apply every worksheet or resolve [METH-G gaps](../research-methodology/decisions-and-improvements.md#improvement-backlog). Equations, translation fidelity, source independence and historical causal chains retain their limits. Scoped review packages should target those real gaps. |
| **M04 — GitHub and README restructuring.** Human discovery, collection entry points, technical paths, participation, metadata preparation and synchronized readers. | Root README, Experts and four collection READMEs, [getting started](../../where-to-start.md), CONTRIBUTING, local Issue/PR templates and [metadata manifest](../github-restructuring/github-metadata.md). Existing `build-learn-pages.js` registers the affected readers; financial detail remains in owning guides. Metadata commands are prepared, not a remote execution receipt. | [Navigation assessment](https://github.com/willgittens/FinKore/blob/5842e9c6cb850be912353d553e5e1a227acfffb3/docs/institutional/github-restructuring/assessment-and-navigation.md) preserves old anchors and maps technical detail to existing guides. Source-to-reader checks enforce synchronization. [Consolidated acceptance](../decision-log.md#consolidated-maintainer-acceptance) also authorizes the prepared exact metadata changes when authenticated access exists. **Status: local delivery accepted; remote metadata execution unverified/pending in the recorded work.** | Do not request repeat approval for those exact metadata values. Actual access, current values and remote execution evidence are still needed. Social-image upload, permission changes, deployment and outreach are not covered. Remote contribution settings require a separate maintainer check; a cached banner is not an access audit. |
| **M05 — Metrics and knowledge transparency.** Versioned definitions, canonical values/provenance, public manifest, README sections, snapshots, validation and website interface. | [Registry](../metrics/metric-registry.json), schemas, [public manifest](../../../learn/data/metrics.json), [definitions](../metrics/metric-definitions.md), explicit [history index](../../../learn/data/metrics-history/index.json) and `metrics.js`. Bounded README sections are generated; portal metric selection uses IDs from the manifest. The separate CI job reuses collection validators without adding them to Core verification. | Metrics tests cover units, deduplication, availability, source drift and immutable snapshots. `metrics:check` recomputes source-derived values; the ordinary build does not create time series. [M05 acceptance](../decision-log.md#m05-acceptance), 2026-11-25, accepts definitions, selected displays and explicit snapshot policy. **Status: implemented locally and accepted.** | New reach, recognition or adoption measures need actual records and an intentional M05 definition decision. Unknown external indicators stay unavailable, not zero. No recurring snapshot schedule was accepted. The unchanged baseline snapshot is not a measured growth trend. |
| **M06 — Founder, authority and governance.** Work-based positioning, evidence/competencies, biographies, case studies, attribution and proportionate governance. | [Founder register](../founder/evidence-register.md), existing expanded KI-FOUNDER portfolio, six [cases](../founder/case-studies.md), [accepted copy](../founder/communication-assets.md), [governance](../../governance/README.md) and continuity guidance. The portal selects approved biography sections and contribution IDs; contributor policy and CODEOWNERS retain authority. | Founder claim rows distinguish project-demonstrated work, self-description and unknown credentials. Public rendering selects accepted assets rather than professional-opportunity drafts. [M06 acceptance](../decision-log.md#m06-acceptance), 2026-11-25. **Status: implemented locally and accepted.** | New M09 first-person statements need their own founder review. External expertise, interview accounts and AI assistance remain separately attributed. Remote roles, career credentials, funding, employment availability and independent competence evaluation are not established by these artifacts. |
| **M07 — Website architecture and redesign.** Static discovery experience, source selection, routes, accessible editorial layouts, search, metrics, evidence, founder and maintenance. | [Architecture](../website/README.md), explicit [selection](../website/selection.json), [URL inventory](../website/url-migration.json), page/portal renderers, local CSS/fonts/images and `search.js`. The baseline contains actual institution, evidence, method, governance, founder and technical HTML, not empty routes. `website:build` regenerates the existing source architecture. | Original route/fragment tests, public projection/source checks, exact search interaction tests, generated-output checks and historical [visual samples](../website/visual-review/README.md). [M07 acceptance](../decision-log.md#m07-acceptance), 2026-11-25. **Status: implemented locally and accepted; deployment separate.** | Current responsive/accessibility/performance checks are needed for the candidate; historical screenshots are not field measurements. Hosting compatibility, access, prior deployed recovery state and deploy authorization remain operational dependencies. No new redesign or hosting migration is needed. |
| **M08 — Publications and knowledge distribution.** Editorial taxonomy, manuscripts, registry/approval/source receipts, previews, corrections, topics/feed, backlog and channel preparation. | [Editorial registry](../editorial/publications.json), strict schema and three maintenance/rendering modules; eight actual manuscript bodies and briefs; isolated review; tailored distribution drafts; generated topics, articles, search and sitemap. Six new article bodies exist under `learn/`; the two permission-held derivatives are absent there. | Editorial tests exercise schema/state transitions, exact approval binding, source drift, visibility, feed dates, correction/withdrawal and path containment. [M08 acceptance](../decision-log.md#m08-acceptance), 2026-11-26, and six [bound receipts](../decision-log.md#m08-manuscript-approvals) are explicit. **Status: delivered and accepted; six approved local articles, two accepted permission holds.** | PUB-0011 and PUB-0013 need actual derivative rights and subsequent article approval. PUB-0009/0010/0012/0014/0015/0016 are eligible local artifacts with null publication dates. Distribution copy is prepared; no deployment, external article or post is established by acceptance. |

All eight milestones are complete within their accepted delivered scopes. This
conclusion does not certify every historical report claim independently, mark
all improvement backlog items done or substitute for the current candidate checks.
No M01–M08 acceptance is newly inferred from file existence.

## Dependency checks

| Dependency | Examined connection | Assessment and consequence |
| --- | --- | --- |
| Positioning → README/portal | Accepted umbrella sentence, knowledge-first opening, explicit Core/Experts/Network responsibilities. | Consistent within institutional scope; responsibilities do not imply staff or separate legal entities. |
| Canonical financial authority → technical discovery | README, getting started and portal Core routes link CoreDoc, specification, manifest-listed conformance and Agentic metadata. | Consumer-owned implementation/execution remains explicit. A contract reader is not an SDK, server or runner. |
| Inventory → editorial selection | M08 briefs and opportunities use KI-ASSET/KI-EDIT identities; actual sources remain CE, REV/EVD, LGC, ER or financial artifacts. | Selective discovery interpretation is retained separately from source truth. Inventory visibility is not new publication permission. |
| Method → public research and articles | Public method, cases and editorial policy preserve source reading scope, contrary evidence and unresolved validation. | Accepted common method applies prospectively. Do not imply all historical records followed it or that current interpretations received independent review. |
| M05 → README/website | Registry readme selections and portal `headline_metrics` use stable metric IDs; output consumes `learn/data/metrics.json`. | One counting layer; source fingerprints can change without a value/definition change. Static presentation is not live monitoring. |
| Founder evidence → copy → website | M06 claim rows, KI-FOUNDER contribution selection, biography sections and registered case reader. | Attributable responsibility is distinguishable from sole authorship, credentials or endorsements. |
| Publication registry → website discovery | `publicEditorial` filtering drives article/index/topic/search/sitemap output; exact receipt and permission checks precede public eligibility. | Approved local articles and actual dated publication events stay separate. Held article routes must remain absent from the deployable tree. |
| Local preparation → deployment | Separate Learn workflow selects `learn/` from `main`; verification contains no hosting secrets. | A local build cannot establish authorization, actual remote settings, a previous backup or live availability. |

The code-level boundaries above are implementation evidence. Current command
passes and observed browser outcomes must still be reported with their actual
scope; they cannot be inferred from this table.

## Historical and normative integrity

Available Git history from the pre-institutional baseline `b36794da5893e4170186adc416003e104f684170`
to `43ef95626e5c6124d37a2bb3998487b7ef9af9ec` shows no changed paths under `spec/`,
`conformance/`, `agentic/` or `docs/coreDoc/`. License text, LICENSING, notices,
contributor-licensing policy, licensing ADR and historical license record also
have no diff over that range. Thus the institutional commits did not change
those financial artifacts or governing license terms. This is a byte/history
comparison, not a fresh proof of every financial obligation.

Under Experts, the changed paths are the five collection/umbrella README entry
points. Original Code Evidence records, academic catalogs/findings, both interview
sources, specialist report and local/global curation are unchanged over that range.
The Agentic checker's only historical change is a log wording clarification:
“unique portable error references”; it does not alter validation behavior. The
verification workflow adds a separate metadata job; the Core job still invokes
`npm run verify`. No historical implementation is restored. M09 final diff review
must repeat this boundary check for its own candidate.

The available history supports the project chronology already maintained in the
[existing institutional](../evidence-register.md#historical-evolution) and
[founder](../founder/evidence-register.md#recorded-project-evolution) registers.
It records an early toolkit/specification effort, later removal of maintained
implementation/runner surfaces and subsequent evidence/preservation growth. It
does not establish a private autobiographical trigger, professional qualifications
or a linear causal chain from each source to each accepted requirement.

## Documentation accumulation

The institutional tree has grown substantially, but each active canonical layer
has a different unit: claims/decisions, selected discovery annotations, method,
metrics definitions, founder attribution, explicit website publication selection
and editorial PUB lifecycle. None should replace another. The report files and
completed milestone checklists exist because their original user requests
explicitly required them; they are delivery records, not new financial authority
or prerequisites for generation.

The main maintenance risk is historical prose being read as current operating
instructions. M04's navigation assessment describes the old website intentionally;
M05's website-interface text described M07 as future; M06's website-content
row described preparation even though M07 implemented the pages. M09 qualifies
these statements at their owning entry points and links current website architecture.
Keep original baseline dates, source review dates, decision IDs and historical
measurements. Do not delete useful history to lower file counts.

For M09, reuse the existing claim register, founder register, M05 metrics,
CONTRIBUTING, Security Policy, editorial registry and deployment documentation.
Only operational responsibilities absent from them need new relaunch guidance.
Avoid another source catalog, reviewer directory, publicity score, parallel
approval ledger or copied release summary. Private feedback is not protected by
being outside `learn/`: this repository itself may be public.

The M02 inventory intentionally freezes its source comparison at the original
baseline. Its `run()` checks all selected source scopes before checking derived
views; later README and Experts introduction edits can trigger this guard even
without financial/source-record changes. GH-A011 already recorded that limitation.
Do not describe an unrebased historical view as freshly validated or renew its
source review dates. A bounded future revalidation must distinguish content impact
from changed prose and preserve the original snapshot. A sandbox child-process
restriction is an execution limitation, not evidence that the source check passed
or failed on content; current command output belongs in the M09 report.

## Outstanding items and blocking classification

| Item | Classification | Effect and required action |
| --- | --- | --- |
| Candidate current build, artifact/source checks and consequential observed regressions | Relaunch blocker if a required check fails or a material defect is demonstrated. | Execute current commands and resolve scoped regressions before readiness is claimed. Pending independent consultation alone is not a defect. |
| Website deployment approval, intended `main` candidate and production access | Requires founder authorization / required before external publication. | Prepare executable instructions; verify access without exposing secrets. Local acceptance is not deployment authority. |
| Previous deployed state and rollback recovery artifact | Required before an authorized deployment; inaccessible until actually verified. | Identify and retain a real recoverable state; do not label an untested Git revision a production backup. |
| M09 institutional/founder/channel copy and recipient-specific outreach | Delivered copy and bounded approach accepted on 2026-11-26; actual execution details/participant rights remain separate. | No repeat copy review; verify live links and concrete action scope before distribution. |
| PUB-0011/0013 derivative rights | Required before those two articles are published; non-blocking for the approved selection. | Retain original interview readers and the permission holds. Obtain actual scope before subsequent article approval. |
| Independent scoped methods/domain/consumer feedback | Requires external participation; not completed by internal simulation. | Prepare small packages and preserve relationship, scope, consent and disagreement. No automatic normative changes. |
| Remote GitHub metadata and effective participation settings | Approved exact metadata execution awaits authenticated access; settings remain unverified. | Inspect current values and record actual execution separately; changes outside the accepted metadata scope need their own authorization. |
| M02 frozen inventory guard and historical metadata caveats | Important non-blocking maintenance improvement for current discovery use. | Preserve baseline; use fresh canonical publication/metrics checks for the candidate. Revalidation is a bounded maintenance task, not financial evidence promotion. |
| Source equations/DOI context/translation/independence gaps in M03 | Future research or claim-specific external review. | Keep existing limitations; block only a new claim that depends on resolving the gap. |
| Recognition, production use, partnerships and audience reach | Unavailable unless actual supported records exist. | Define evidence requirements without inventing outcomes or treating unknown as zero; do not create speculative programs to fill a table. |

## Internal simulated adversarial assessment

These eight perspectives are prompts applied by the working AI assistant to
actual artifacts. They are not participants, quotations, professional reviews,
endorsements or independent validation. The observations are design criticism,
not observed audience behavior.

| Simulated perspective | Challenge grounded in the artifacts | Assessment / concrete response |
| --- | --- | --- |
| Skeptical senior engineer | Can an engineer find real semantics and cases without expecting an installable library? | Core/getting-started/conformance/Agentic routes support that task. Keep the consumer-owned execution boundary prominent in starter packages; do not introduce a local financial runner to demonstrate adoption. |
| Skeptical CTO | Does the work expose a useful engineering choice rather than claim generic risk reduction? | The allocation policy comparison and architecture case expose actual trade-offs. No measured savings, delivery speed or production use is established; communication must name those bounded choices. |
| Skeptical auditor | Are evidence, selected expected cases and actual financial validation distinguishable? | Source/status profiles and M05 availability distinguish them. Review requests should isolate a practical control question and preserve missing context; a returned opinion must not become whole-Core certification. |
| Skeptical academic | Can a source-based interpretation be challenged without pretending every paper was fully read? | Cases and REV/EVD records expose extent, unresolved equations, a negative inference and provenance. Request a scoped critique of selection/inference; do not call it peer-reviewed accreditation. |
| Skeptical Legacy engineer | Does attractive presentation preserve the participant's words and context? | Original interview sources and approved readers remain; held derivative articles show that navigation approval is not expanded permission. Avoid new interview quotations or participant-channel reuse in relaunch copy. |
| Skeptical open-source maintainer | Can one named lead maintainer sustain another operational layer? | Existing contribution/security routes, canonical metrics and static generators cover most work. Prefer one small feedback triage flow and event-driven updates over new committees, recurring programs or duplicated registers. |
| Skeptical recruiter | Can the founder's contribution be inspected without transferring others' expertise? | Six cases, KI-FOUNDER evidence and contributor authority permit bounded assessment. Keep project outcomes collective and distinguish maintainer integration, source authorship and AI assistance. New first-person M09 copy remains a draft. |
| Skeptical first-time visitor | Is there useful reading before specifications and a manageable next step? | The homepage, publication index, findings and interviews provide entry points. A curated short journey and a narrow feedback invitation can reduce choice burden; actual comprehension still requires external visitors. |

The proposed responses prioritize claim clarity, usable packages and existing
mechanisms. They do not justify another website redesign, financial feature,
professional endorsement or invented external response.
