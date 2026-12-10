# Website architecture and redesign

**M07 status:** Accepted by the founder on 2026-11-25 (Europe/Berlin).
See the [acceptance record](../decision-log.md#m07-acceptance).
M01–M06 acceptance remains in force. Public deployment has not been authorized or performed.

The implemented site presents FinKore as an independent research and engineering
initiative. Evidence, preserved professional knowledge and useful questions have
value before a visitor considers implementing the Core. The Core remains a
bounded, language-independent financial contract. No new financial behavior is
introduced by this redesign.

Start with the [design direction](design-direction.md), then
[maintenance and publication](maintenance.md). The
[requested milestone report](milestone-07-report.md) records scope, checks,
limitations and seven internal audience simulations. The
[execution checklist](execution-checklist.md) retains all 170 requested tasks.

## Baseline and audit

The source baseline is branch `feature/finkore-reposition`, commit
`12d63278be8ada9f5a03d20caa083de471ae8763`, plus the accepted, uncommitted M06
work present at the start. There were 62 HTML routes. The prior site already had
valuable static readers, exact source synchronization, approved interviews,
local brand assets, native mobile disclosures, stable fragments and guarded
Learn deployment. Those mechanisms were retained.

The opening and navigation emphasized implementation before inquiry. Code
Evidence had no equivalent discovery experience. Institutional positioning,
method, metrics, governance and accepted founder work were mostly repository
material. Strong shadows, repeated panels and competing section treatments
reduced editorial hierarchy. Knowledge discovery depended on knowing a collection
or technical identifier. These are local-source assessments, not user-study
results. A browser request to the public domain was unavailable during the audit;
no claim is made that the deployed version matched the checkout. Baseline local
captures and final comparisons are linked from the report.

## Runtime and build architecture

The runtime remains static HTML, CSS, local images and fonts. Only CoreDoc's
existing disclosure helper, the search page and the Home prompt library load JavaScript. There is no
framework, application server, database, runtime financial calculation, analytics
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

`build-learn-pages.js` owns complete Markdown readers and shared navigation.
`learn-portal-pages.js` declares portal routes and additional document
readers. `build-learn-portal.js` owns bounded editorial templates and generated
search/SEO assets. `selection.json` chooses three finding presentations, headline
metric IDs and six founder contribution IDs. `url-migration.json` inventories all
original routes and fragments. Source discovery does not automatically publish.

The accepted [architectural chapter](../architectural-positioning.md) owns the
single `architecture.html` technical reader. Its exact source acceptance and
four existing recommended-reading identities are checked before generation;
the editorial gates retain their independent source/permission checks. Home's
CoreDoc introduction, Core, Research & Evidence and the repository introduction
link this route without expanding primary navigation. Search includes the page
and its eight glossary definitions; sitemap includes only the page URL.
WebPage microdata describes a reference chapter, with no invented author,
publication event or RSS entry. See [discovery maintenance](discovery.md).

M07 delivered 17 portal pages and 80 total HTML routes, preserving all 62 earlier
paths. M08 adds content-driven publication metadata and 12 populated topic routes
without changing the existing paths. Six M08 manuscripts were approved on
2026-11-26 and now have local article routes; two remain held review drafts.
The local tree at that handoff had 98 HTML routes. See [editorial architecture](../editorial/README.md).

## Unified About presentation — 2026-12-06

`about.html` is the single illustrated What/Who/How presentation, combining the
accepted institutional identity, founder assets and governance explanation. It
reuses `initiative.jpg`, the approved founder portrait and `governance.jpg`, with
short visible sections, native section links and optional professional/technical
details. The complete repository introduction remains inside the technical notes,
preserving its original anchors and attribution. It is now portal-owned rather
than a separate complete Markdown reader; canonical Markdown remains authoritative.

`founder.html`, `governance.html` and `initiative.html` are finite static compatibility
routes, with exact HTML refresh destinations to `about.html#who`, `#how` and `#what`,
canonical About URLs, noindex/follow and native fallback links. No server redirect
or JavaScript is required. They stay callable but are excluded from sitemap and
search; Who/How/What search entries point to About fragments. Discovery and release
checks reject redirects outside those exact three routes/destinations. Stable
Organization/Person identities, selected career wording, source credit and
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

Primary navigation: **Research & Evidence · Core · Publications · About · Network
· Search · GitHub**. About leads to the initiative, founder, governance, method
and transparency through visible contextual links. Footer routes expose method,
governance, transparency, contribution, licensing and privacy.

| Page type | Available routes and responsibility |
| --- | --- |
| Institutional opening | `index.html`, in order: Hero, Prompt Library (including its native engineering-prompt link), Explore the CoreDoc, Four ways into the evidence, From the Legacy Archive, Find a way to contribute, and Founder. The visual identity acknowledgment section is removed from Home; canonical source attribution remains in the repository introduction. |
| Engineering prompts | `engineering-prompts.html`: four retained texts and three approved source-checking prompts from the single [canonical library](prompt-library.md), with identity/revision/Core-version metadata. New prompts use manual selection without scripts or new controls; see [static review and maintenance](prompt-maintenance.md). Contextual links from PUB-0017, PUB-0018 and PUB-0020 preserve their approved bodies. |
| Evidence discovery | `evidence.html`, `code-evidence.html`, `academic.html`: questions, scoped project editions and selected attributed research. |
| Finding | `finding-allocation.html`, `finding-precision.html`, `finding-freshness.html`: question, original selected content, authorship, stable ID, source access, review status, limits and related reading. |
| Professional archive | Existing `legacy.html`, two interview readers, `reviews.html` and existing specialist report. Original narratives and approval boundaries remain. |
| Technical foundation | `core.html`, `coredoc.html`, `specification.html`, 47 specification readers, `conformance.html`, `agentic.html`, existing starting/implementation guidance and `releases.html`. |
| Institutional reference | `about.html#what` / `#who` / `#how`, `methodology.html`, `transparency.html`, `network.html`, contribution and licensing readers. The three superseded institutional URLs remain compatibility routes. |
| Founder | `about.html#who` and `founder-cases.html`: approved biography and optional professional background, selected work links and the existing six cases. |
| Discovery and site information | `publications.html`, `search.html`, `privacy.html`; `feed.xml`, `sitemap.xml`, `robots.txt`, public search and publication JSON. |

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
| Founder | M06 accepted `BIO-SHORT` and `BIO-FIRST`, selected `KI-FOUNDER` contributions and canonical case studies. Professional-opportunity drafts and unrelated personal material are excluded. |
| Governance | Accepted `docs/governance/README.md` sections; detailed policies remain linked. Roles do not imply staffed departments or independent assurance. |
| Interviews and reviews | Existing explicitly registered canonical Markdown and original approval controls. No new specialist profile, quotation extraction or participant reuse. |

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

Reuse the existing article reader, shared navigation, source/attribution profile,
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

## Internal presentation — 2026-12-06

Internal pages omit breadcrumb navigation and BreadcrumbList metadata. Section top
padding is zero, while Home retains its approved spacing. Existing page indexes,
source fragments and primary navigation remain available.

`renderRecommendedReading` in `learn-presentation.js` owns the one reusable
`.reading-note` template: heading, grouped responsive reading cards, original link
labels/descriptions/attribution and scope note. Each page contains at most one such
block. Core/Evidence consolidate Applied knowledge and professional
accounts; Publications retains its complete publication index without this block; other existing contextual reading selections and article relationships
use the same renderer. Corrections, supersession, review guidance and metric limits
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
