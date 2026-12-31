# Website architecture and redesign

The static Learn site publishes selected financial contract readers, research and
evidence from canonical documents. Use the
[source map](#canonical-source-mapping-and-publication-boundary) to locate
content, [maintenance and publication](maintenance.md) to build and check readers,
and [design direction](design-direction.md) for visual changes.

The founder [accepted M07](../decision-log.md#m07-acceptance) on 2026-11-25
(Europe/Berlin). The M01–M06 acceptances remain in force. Public deployment has
its own authorization.

## Runtime and build architecture

The runtime uses static HTML, CSS, local images and fonts. Readers share a small
navigation module. Direct section links and Search remain usable without scripting. CoreDoc's
editorial reader and local exercises, Search, the prompt readers, the article and interview
listings, Research & Evidence, About, Network, Core, Architecture, Agentic, Conformance, the Specifications index and the Publications category filter load
page-specific JavaScript. Core uses synthetic local examples, including a bill
split in integer cents. There is no framework, application server, database, analytics
or new production dependency. Node 24 maintains artifacts; it is not a hosting
requirement. The loopback preview uses Node's built-in HTTP module.

```mermaid
flowchart TD
  A[Canonical approved documents] --> D[Registered document readers]
  B[Explicit existing evidence selections] --> P[Public content projection]
  C[M05 public metrics] --> W[Portal renderer]
  P --> W
  A --> W
  D --> H[Static Learn tree]
  W --> H
  H --> S[Search index, sitemap and release feed]
  H --> V[Local verification and founder review]
  V --> R[Separately authorized publication]
```

`build-learn-pages.js` owns complete Markdown readers. All three generators
use `learn-header.js` and the public links in `learn/js/header-menus.js`.
The shared header has its own exact interaction profile. The reader-specific
controls and scripts are validated separately.
`learn-portal-pages.js` declares portal routes and additional document
readers. `build-learn-portal.js` owns bounded editorial templates and generated
search/SEO assets. `selection.json` chooses three finding presentations, headline
metric IDs and six founder contribution IDs. `url-migration.json` inventories all
original routes and fragments. Source discovery does not automatically publish.

The `architecture.html` reader opens with an illustrated introduction,
a rounding example and a short adoption path. The full technical reference
renders the [accepted architectural chapter](../architectural-positioning.md)
in a native disclosure and retains all chapter and glossary fragments.
Generation checks the exact chapter receipt and four existing recommended-reading
identities. The editorial gates still check their source and permission records.
Home, Core, Research & Evidence and the repository introduction link the page.
Search includes the reader and eight glossary definitions. The sitemap and
WebPage metadata identify the existing route. See [discovery maintenance](discovery.md).

M07 delivered 17 portal pages and 80 total HTML routes, preserving all 62 earlier
paths. M08 adds content-driven publication metadata and 12 populated topic routes
without changing the existing paths. Six M08 manuscripts were approved on
2026-11-26 and now have local article routes; two remain held review drafts.
The local tree at that handoff had 98 HTML routes. See [editorial architecture](../editorial/README.md).

## Network

The portal generates `network.html` from the [editorial questions](network-questions.json),
the participation guide in `learn/js/network-guide.js` and the established
review and contribution channels. The questions illustrate discussion topics.
Their prompts do not grant publication permission or create financial requirements.
The search entry continues to describe the public participation routes.

The reader and source links are static. Two deferred local scripts enhance
them with selectors and one prompt editor, including when opening the HTML
directly. The story, notes and prompt edits live in memory only. Story and
contribution excerpts require separate opt-ins. The visitor decides what
to copy or post. See [Network maintenance](maintenance.md#network-questions).

## About FinKore

`about.html` combines the project history, mission, professional accounts and
participation paths. The portal builds every reading into the article using
`learn/js/about-view.js`. About alone loads the local selector and prompt
editor in `about.js`. It shares the edition navigation, footer and typefaces.
The two-cent exercise comes from CoreDoc. A separate link leads to a published
allocation case with different inputs.

The institutional sources still supply the approved biography, professional
profile, governance and complete repository introduction. Native disclosures
preserve the earlier details, portrait, attribution and fragments. Search uses
the institutional source text independently of the changing reading selections
so the article and interview entries retain their own search terms.

`founder.html` and `initiative.html` are static compatibility routes. They
refresh to `about.html#who` and `about.html#what` respectively, with an About
canonical, noindex/follow and native fallback links. Discovery and release
checks restrict redirects to these two destinations. The aliases stay callable
and are excluded from the sitemap and search. About retains Who, How and What
search entries, including the review summary at `about.html#how`.

Governance, Roadmap and the Expert Reviewer Program have independent canonical
URLs, sitemap entries and search records. Governance explains how decisions
are made. Roadmap links priorities to the operating model and readers can
compare them with Release Notes. Expert Reviews, the individual report, Network
and Contributing lead to the reviewer program. Illustrative cases remain
separate from project decisions, commitments and professional assessments.
Stable Organization/Person identities, selected career wording, source credit and
publication/validation limits remain separate from this presentation change.

## Selected relationship Explorer (FK22-M08)

The [Knowledge Explorer model](knowledge.md) defines ownership, identifier spaces,
direction and permission boundaries. Its [explicit seven-link selection](knowledge-selection.json)
received [exact maintainer approval](../decision-log.md#knowledge-explorer-selection-approval)
on 2026-12-01. It supplies `knowledge.html`, one static linked-document reader with
incoming/outgoing navigation and original source/type/reason/limits. The page uses
the existing Search, shared editorial layout and contextual Applied knowledge links;
it adds no primary menu, client script or new visual asset.

This is FK22-M08, separate from the accepted institutional M08 editorial program.
It consumes selected public evidence and approved editorial relations; it does not
export the global Experts index, introduce Legacy/Reviews relationships, reinterpret
current curation as the published historical Code comparison, or establish financial
validation. Exact model/body receipts and the publication gate detect changed selected
content; optional raw catalogs remain outside Core verification dependencies.

## Human knowledge reading paths (FK22-M11)

The Applied knowledge area on Core and Research & Evidence links
the complete approved Elaine Richardson and Otilia Borges interviews, Vandeir
Silva report and six inspectable case studies. The existing publication registry
owns their titles, original author/role labels, status, visibility and permission;
the template selects only PUB-0005–PUB-0008 at their registered reader routes.
It copies no interview excerpts, new profile, personal claim or historical date.
These are editorial navigation links, without new Experts or Explorer bindings.

Original narratives, confidential omission notes, images, source-specific AI
disclosures and attribution remain in the unchanged complete readers. Founder
responsibility stays distinct from the original contributors' knowledge. Existing
source approval permits these bounded links; it does not confer endorsement,
independent validation, new derivative permission or external distribution rights.
Timeline feasibility/publication, lifecycle revisions and new founder wording
remain optional/deferred work rather than features delivered by this milestone.

## Static review resources (FK22-M09)

The auditability checklist is a static editorial resource, separate from the two
new flagship articles and Applied knowledge overviews. It reuses the publication
registry, exact human receipts, canonical Markdown and existing article reader;
no alternate tool platform or financial runtime is introduced.

| Candidate | Tier and owner | Computation / evidence boundary | Privacy and review |
| --- | --- | --- | --- |
| Auditability checklist | MVP; Codex prepares, maintainer accepts exact wording and export design. | Static question/evidence/ambiguity/consumer-owner pairs grounded in CoreDoc/spec/consumer guidance. No score, calculation, audit opinion or conformance verdict. | Paper/private offline notes; no forms, storage, submission or telemetry. HTML print and canonical Markdown; JSON not selected. |
| SaaS architecture questionnaire | Extended; maintainer selects scope, Codex prepares after the relevant dependency. | Unscored questions only; no architecture correctness or certification claim. | Future exact copy/source review; no system secrets collected. |
| Rounding/allocation playground | Future; blocked by current repository scope. A separately accepted consumer owner and qualified reviewer are needed. | Would execute financial arithmetic. Exact decimal semantics, explicit scale/mode/context, sign/tie/large-precision/residual/currency cases and unchanged failures are prerequisites to any separate proposal. | No implementation here; future input handling/hosting needs explicit scope and privacy review. |
| Approval Integrity Simulator | Future; blocked by current repository scope. Separate consumer owner and competent review required. | Would execute financial state/effectiveness semantics. Declared facts/revisions, explicit evaluation time/context, scoped identities, errors and unchanged history must be specified first. No invented eligibility or authorization policy. | No implementation here; no participant/account data is collected. |
| AI Agent Safety Checklist | Extended; maintainer selects after Agentic/prompt dependencies, Codex prepares. | Static effect/safety/consumer-responsibility questions only; no agent service, runtime decisions or generic retry/idempotency guarantees. | Exact copy/source review; no sensitive financial prompts stored. |

The MVP export decision is intentionally HTML plus canonical Markdown: both retain
the same question IDs, sources and limitations. A new JSON format adds no demonstrated
value for the accepted offline reading/printing task. Future exports must preserve
scope and uncertainty and cannot introduce answer collection through a build.

## Information architecture and page inventory

The primary links are **Articles · Legacy Archive · Research & Evidence ·
FinKore Core · About · Network**. Search and GitHub sit in the masthead. About leads to the initiative, founder, governance, method
and transparency through visible contextual links. Internal footers expose method,
governance, transparency, contribution, licensing and privacy.

| Page type | Available routes and responsibility |
| --- | --- |
| Institutional opening | `index.html` leads from a KofBank case study to research, interviews and a two-step transfer case. The footer links to readers, the maintainer and participation. Source attribution remains in the repository introduction. |
| Engineering prompts | `engineering-prompts.html` presents three applied prompts with explicit copy actions, manual selection, technical references and the experimental local rounding pilot. Home links to it from the four retained exploration prompts. All seven texts come from the [canonical library](prompt-library.md). |
| Evidence discovery | `evidence.html`, `code-evidence.html`, `academic.html`: questions, scoped project editions and selected attributed research. |
| Finding | `finding-allocation.html`, `finding-precision.html`, `finding-freshness.html`: question, original selected content, authorship, stable ID, source access, review status, limits and related reading. |
| Professional archive | Existing `legacy.html`, two interview readers, `reviews.html`, the specialist report and `expert-reviewer-program.html`. Original narratives and approval boundaries remain. |
| Technical foundation | `core.html`, `coredoc.html`, `specification.html`, 46 individual specification readers, `conformance.html`, `agentic.html`, existing starting/implementation guidance and `releases.html`. |
| Institutional reference | `about.html#what` / `#who` / `#how`, `governance.html`, `roadmap.html`, `methodology.html`, `transparency.html`, `network.html`, contribution and licensing readers. Founder and Initiative retain their compatibility routes. |
| Founder | `about.html#who` has the approved first-person introduction, professional contact and deeper career material. `founder-cases.html` leads with eligible investigations, then the six engineering cases. |
| Discovery and site information | `publications.html`, `search.html`, `privacy.html`; `feed.xml`, `sitemap.xml`, `robots.txt`, public search and publication JSON. |

Research & Evidence opens with the KofBank study. The directory beneath the
Evidence Explorer links engineering questions to current requirements and
existing public readings. The same questions enter the public
search index with focused English and Portuguese terms. Knowledge Explorer
links back to those questions from outside its reviewed reading.

These pages are implemented. No empty destination is created for a future
program. Club, Contests and Angel carry their current planned/development status.
There are zero repository-maintained financial implementations; consumer-owned
implementation guidance remains available.

## Canonical source mapping and publication boundary

| Public content | Owner and integration |
| --- | --- |
| Identity and mission | Accepted M01 `positioning.md` and `mission-vision-values.md`; bounded sections with visible institutional limits. |
| Knowledge selection | M02 inventory informs editorial paths; actual public IDs and source records are rechecked against existing publication selection. |
| Method | M03 `research-methodology/public-methodology.md`; selected overview and FAQ, practical examples and a branching lifecycle. |
| Core and releases | Existing CoreDoc/specification/Conformance/Agentic documents; complete registered readers. Canonical release history supplies the latest dated release and RSS entry. |
| Publications | M08 [editorial registry](../editorial/publications.json), strict public filtering and approved source-reader metadata; draft manuscripts render only in isolated review. |
| Evidence | Existing `learn/related-evidence.json`, `learn/research.md` and explicitly selected historical Code publications. A narrow saved public projection supplies discovery. |
| Metrics | M05 `learn/data/metrics.json` and explicit history index, without recalculation from raw sources. All 64 metric definitions remain inspectable. |
| Founder | About uses the accepted biographies and selected contribution IDs. The [portfolio source](../founder/engineering-portfolio.md) introduces eligible investigations with attribution and keeps the [six original case records](../founder/case-studies.md) as the evidence behind the decisions. Professional-opportunity drafts and unrelated personal material are excluded. |
| Engineering prompts | The [prompt library](prompt-library.md) owns all seven texts and revisions. The reader presents the three applied texts with copy controls, source links and scenario context. [Prompt maintenance](prompt-maintenance.md) records fidelity and permission checks. |
| Governance | The policy in `docs/governance/README.md` and selected records from the institutional decision log. Roles do not imply staffed departments or independent assurance. |
| Roadmap | The evaluation windows, improvement backlog and recognition review sections of `docs/institutional/relaunch/operating-model.md`. These priorities make no delivery promises. |
| Interviews and reviews | Existing explicitly registered canonical Markdown and original approval controls. The Home selections below link each quoted sentence to the full interview. Further reuse needs separate review. |

The saved projection contains whitelisted public fields, not entire source
files. Code's selected historical explanation and its `not_executed` status are
preserved separately from newer curation/execution. Academic reading extent and
`pending_validation` remain explicit. Existing report access is retained while
new review-derived comparison profiles are excluded: expanded authorization is
not recorded. A cross-link between questions is editorial, not a normative bind.

Ordinary generation/checks use the saved projection plus mandatory public-source
hashes. A separate content freshness command reads optional catalogs and original
Code records. It runs beside metrics checks in the existing metadata CI job.
This preserves Core verification without those optional collections while making
stale publication selections detectable independently. Neither check grants
publication permission, participant consent or independent validation.

<a id="applied-knowledge-model"></a>

### Applied knowledge model — accepted 2026-12-01

The label **Applied knowledge** was accepted on 2026-12-01. It is a contextual
reading path under Core and Research & Evidence, not a new primary
menu or a claim that FinKore supplies applications. Current links lead only to
already approved publications. The maintainer accepted the source/template model
below with “Aprovar o modelo proposto”. The two exact guides were subsequently
accepted with “Aprovar os dois guias”; their fingerprints are recorded in the
[approval log](../decision-log.md#pub-0017-approval). The responsibility chapter has
its own [exact approval](../decision-log.md#financial-responsibilities-chapter-approval).
Model acceptance alone does not grant future manuscript eligibility.

Use canonical manuscripts under `docs/institutional/website/applied/`, with
`auditability.md` and `monetary-integrity.md` as the two accepted source paths.
Their accepted destinations are `applied-auditability.html` and
`applied-monetary-integrity.html`. They are explicitly registered as PUB-0017 and
PUB-0018 in the existing editorial registry, using `format: article` and the
existing `engineering_deep_dive` type. These two guides remain distinct from the
two planned new editorial articles. Do not assign IDs by filesystem discovery,
add a second publication lifecycle or reserve new financial terminology.
The editorial registry has eight approved article-format readers, including these
two guides. This is a registry count, not a new M05 public metric or additional
independent research findings. The current 64 M05 metric definitions and values
are unchanged.

| Template field | Canonical owner and required presentation |
| --- | --- |
| Audience, problem and direct answer | Manuscript author; one concrete question and bounded non-normative answer, matching registered title/summary/audiences. |
| Assumptions and scenario | Manuscript author; explicit illustrative context, not a real consumer, deployment or recorded adoption. |
| Risk and failure | Manuscript with exact source locators; distinguish an accepted obligation from an engineering interpretation or open question. |
| Core and evidence mapping | Existing specification, conformance and original expert records remain authoritative; publication sources retain hashes, stable IDs, attribution and permission limits. |
| Implementation responsibilities | Manuscript; consumers own architecture, integration, policy, authorization and execution. Missing/deferred behavior stays explicitly outside the contract. |
| Related publications and prompts | Existing eligible publication IDs/related reasons; prompt links only to implemented approved destinations. No links to planned routes. |
| Limits and counterevidence | Visible manuscript sections plus registry evidence/permission fields; no certification, financial validation or completeness implication. |
| Authorship, credits and AI assistance | Existing registry fields; original source authors, editorial author and maintainer approval remain distinct. |
| Approval and source permission | Existing editorial lifecycle and exact body/metadata fingerprint receipt; separate source rights and public selection, no approval through generation. |
| Canonical URL, contract version and dates | Explicit registered route; version referenced in the manuscript and current contract sources; publication/revision dates only from recorded events, otherwise absent. |

The editorial validator retains its ordinary `editorial/articles/PUB-NNNN.md` and
`article-*.html` rule, with an exact identity/body/route mapping only for PUB-0017
and PUB-0018. Unknown applied paths, swapped identities, aliases and type changes
fail. Existing containment, source freshness and exact human receipts apply to
both guides; the mapping is not a new approval lifecycle or directory discovery.

Reuse the existing article reader, shared navigation, publication metadata,
related-reading layout and temporary editorial preview outside `learn/`. The
manuscript supplies the ordered sections above rather than a new executable
application or financial calculator. Require fresh source/permission checks and
human approval of each exact guide before public eligibility. The current two guides
and the separately approved `responsibilities.html` chapter were generated locally;
approval is not a publication date or remote deployment. New guides still require
their own exact registry/source/approval work.


## URL and SEO compatibility

[The machine-readable map](url-migration.json) records the 62 original paths,
unchanged destinations and all original fragment IDs. Existing reader fragments
remain generated from their canonical sources. Removed Home presentation anchors
are empty, non-interactive markers beside the corresponding current sections;
the Home page has no compatibility directory. Removed Network presentation
anchors resolve to its collapsed directory with current reading paths. These
preserve fragment entry points; they are not server-side redirects or promises
of the original visual scroll position. Both interview URLs,
questions, answers, omission notes, portraits and source identifiers remain.

Every HTML page receives a title, description, canonical URL and social metadata.
The sitemap includes only implemented routes. Robots permits indexing; it is not
an access control. Website microdata and the founder's Person microdata describe
only visible facts. No invented scholarly peer-review designation or publication
clock is added. The publication feed retains actual dated public records and the existing release
GUID. Date-only records omit an RSS time of day rather than inventing one.
Unrecorded finding publication dates stay `null` in the publication manifest.

## Review and deployment state

Build and preview instructions are in [maintenance](maintenance.md). The existing
production deployment workflow, hosting protocol and credentials are unchanged.
M07 adds no domain, remote service, secret or automatic publication. Review items
[WEBSITE-D001 and WEBSITE-D002](../decision-log.md#m07-website-review-items)
record design acceptance separately from pending deployment authorization.

## Homepage presentation

The editorial Home uses the cover, FinKore concept video, Research & Evidence, Legacy Archive,
FinKore Core and navigation footer in that order. The cover and Publications
share the eligible investigation records. The Core section asks the reader to check
the direction of a transfer and then consider a separate interruption. Its
illustrative balances and local feedback point back to the same KofBank
article as the cover. The A1 article readers share the edition footer.

The original CoreDoc explorer and four exploration prompts remain available
through their existing fragments. Follow the [Home maintenance instructions](maintenance.md#editorial-home)
when updating the selection or checking these links.

## Internal presentation — 2026-12-06

The [article readers](maintenance.md#article-readers) show the publication
path and illustrate related reading. Other internal pages omit breadcrumb
navigation. Internal pages omit BreadcrumbList metadata. Section top
padding is zero, while Home retains its approved spacing. Existing page indexes,
source fragments and primary navigation remain available.

`renderRecommendedReading` in `learn-presentation.js` owns the one reusable
`.reading-note` template: heading, grouped responsive reading cards, original link
labels/descriptions/attribution and scope note. Each page contains at most one such
block. Core/Evidence consolidate Applied knowledge and professional
accounts. Publications retains its complete publication index without this block.
The A1 template renders registered article relationships directly.
Corrections, supersession, review guidance and metric limits
remain distinct visible content, rather than recommendation components. Source
permissions, publication identities and financial semantics are unchanged.

The recommended-reading presentation uses an editorial Bento composition for
explicitly featured application guides, two-column professional accounts and
lightweight supporting links. Group categories use native anchors when there is
more than one populated group. Source order, labels, descriptions and disclaimer
remain unchanged; the two existing guide routes own featured status. Existing
local artwork is optional decoration. Container-aware columns and balanced final
rows support narrow article readers and variable selections without a new runtime,
dependency, financial claim or alternate publication registry.
