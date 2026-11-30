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
`learn-portal-pages.js` declares portal routes and three additional document
readers. `build-learn-portal.js` owns bounded editorial templates and generated
search/SEO assets. `selection.json` chooses three finding presentations, headline
metric IDs and six founder contribution IDs. `url-migration.json` inventories all
original routes and fragments. Source discovery does not automatically publish.

M07 delivered 17 portal pages and 80 total HTML routes, preserving all 62 earlier
paths. M08 adds content-driven publication metadata and 12 populated topic routes
without changing the existing paths. Six M08 manuscripts were approved on
2026-11-26 and now have local article routes; two remain held review drafts.
The local tree has 98 HTML routes. See [editorial architecture](../editorial/README.md).

## Information architecture and page inventory

Primary navigation: **Research & Evidence · Core · Publications · About · Network
· Search · GitHub**. About leads to the initiative, founder, governance, method
and transparency through visible contextual links. Footer routes expose method,
governance, transparency, contribution, licensing and privacy.

| Page type | Available routes and responsibility |
| --- | --- |
| Institutional opening | `index.html`: copyable reading prompts after the opening, findings, four evidence collections, approved Legacy account, CoreDoc reading index, founder and participation. |
| Evidence discovery | `evidence.html`, `code-evidence.html`, `academic.html`: questions, scoped project editions and selected attributed research. |
| Finding | `finding-allocation.html`, `finding-precision.html`, `finding-freshness.html`: question, original selected content, authorship, stable ID, source access, review status, limits and related reading. |
| Professional archive | Existing `legacy.html`, two interview readers, `reviews.html` and existing specialist report. Original narratives and approval boundaries remain. |
| Technical foundation | `core.html`, `coredoc.html`, `specification.html`, 47 specification readers, `conformance.html`, `agentic.html`, existing starting/implementation guidance and `releases.html`. |
| Institutional reference | `initiative.html`, `methodology.html`, `transparency.html`, `governance.html`, `network.html`, existing `about.html`, contribution and licensing readers. |
| Founder | `founder.html` and `founder-cases.html`: accepted introduction, first-person narrative, six contributions and six cases. |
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
