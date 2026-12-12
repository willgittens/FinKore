# Milestone 07 — Website architecture and redesign

**Status:** Accepted. **Acceptance:** founder approval on 2026-11-25,
recorded in [M07 acceptance](../decision-log.md#m07-acceptance).
**Deployment:** not performed. **Prepared:** 2026-11-25 (Europe/Berlin).

The actual static portal is implemented. It connects the accepted M01–M06
institutional baseline to research discovery, technical readers, transparent
metrics, founder work and governance. Existing financial artifacts, participant
accounts and approval states remain authoritative. This requested report is a
milestone delivery document, not a Core release summary or new approval record.

## 1. Existing website investigated

The local `learn/` tree, renderers, assets, publication selections, source readers,
verification and FTP-family deployment workflow were inspected. Baseline: branch
`feature/finkore-reposition`, commit `12d63278be8ada9f5a03d20caa083de471ae8763`,
plus the accepted M06 changes already present. The original 62 HTML routes and
fragments were inventoried. Local baseline screenshots were captured before
mutation. The public-domain request was unavailable; deployed equivalence is
unverified. M01 positioning, M02 inventory, M03 methodology, M04 communication,
M05 metric outputs and M06 founder/governance deliverables were consumed.

## 2. Communication and visual findings

Implementation dominated the first reading path, while investigations and
professional knowledge were harder to discover. Code Evidence lacked its own
public portal. Method, governance, metrics and founder evidence were distributed
across repository documents. Repeated panels and strong shadows competed with
content hierarchy. The established source renderers, approved interviews, local
assets, stable fragments and publication checks were strengths worth preserving.
These findings are source/design assessments, not external user-study evidence.

## 3. Implemented design direction

A question-led editorial portal uses original FinKore branding, local Aspekta,
black/white structure, blue links and restrained orange rules. An asymmetric
investigation feature, ruled editorial rows, documentary portraits, measurement
strips, branching methodology and dedicated reference readers supply distinct
compositions. [Design decisions and primary references](design-direction.md)
explain the choices and their limits. No replacement logo or invented financial
illustration was introduced.

## 4. Technology

Static HTML/CSS and two narrowly registered JavaScript helpers; Node 24 tools
only at maintenance/preview time. Existing readers, source fingerprinting and
shared cache versioning were extended. There is no framework migration, new
production dependency, server API, financial runner, database or hosting service.

## 5. Information architecture

Primary paths are Research & Evidence, Core, Publications, About, Network,
Search and GitHub. Contextual links expose Methodology, Transparency, Founder and
Governance. Visitors can start with a question, source, professional account or
rule. Deep technical content remains progressively available without becoming
the required first step. [Architecture and inventory](README.md) owns the map.

## 6. Pages and page types

There are 80 HTML routes: all 62 original routes and 18 additions. Seventeen
portal pages include Home/Network replacements; three additional full-document
readers expose Conformance, Agentic and founder cases. The delivered page types
cover opening, collection discovery, three findings, professional archives,
interviews, specialist report, Core/domain references, method, metrics, founder,
governance, participation, publications, search and privacy. There are no empty
future-program pages. A complete registry is in the architecture document and
`learn/sitemap.xml`.

## 7. Canonical knowledge integration

Explicit route and content registries select approved sections and existing
public evidence. The public projection whitelists metadata rather than copying
entire catalogs or private drafts. Normal checks use saved public data plus
mandatory public-source hashes; separate content freshness checks inspect raw
optional sources. Stable knowledge IDs remain intact. Expanded review-derived
profiles are excluded because their publication authorization is not recorded.
Generated content does not accept a financial rule or validate a source.

## 8. Metrics integration

The portal consumes M05's public manifest, definitions, availability and history;
it does not recalculate counts from raw catalogs. All 64 metrics remain
inspectable with unit/scope/limitations. Zero maintained implementations differs
from unavailable execution or validation. Distributions include adjacent text
values. There is one actual historical baseline, so no growth chart is invented.
Source fingerprints describe a bounded metadata baseline, not perpetual freshness.

## 9. Research findings

Three selected questions cover residual allocation, calculation scale and state
freshness. The allocation page retains the selected historical MoneyPHP
interpretation and its separate execution state. Academic pages preserve original
citations, source authors, reading extent and pending validation. Each profile
shows identity, scope, review state, source links, caveats and related questions.
A relationship is editorial unless separately accepted traceability says otherwise.

## 10. Interview preservation

Both original interview paths, source Markdown, questions, answers, confidentiality
notes, original photographs and anchors remain. The archival renderer still
checks quoted words and approved registration. Shared navigation, palette and
reading typography change presentation only. Existing specialist report access
is preserved without new quotations, a participant profile or whole-Core endorsement.

## 11. Core presentation

The Core has an independent entry point with CoreDoc, specifications, Conformance,
Agentic semantics, five domain paths, getting-started guidance and actual release
history. The homepage preserves the generated CoreDoc index. The site explicitly
states consumer ownership of implementation/execution and zero maintained
financial implementations. No new package, runner, server or financial semantics
are implied.

## 12. Founder portfolio

The page uses accepted `BIO-SHORT`, `BIO-FIRST`, six stable contribution IDs and
six canonical case studies. The existing portrait and verified project evidence
remain attributable. Maintainer responsibility, original source knowledge and
AI assistance are distinct. No invented credentials, independent career
verification, private opportunities or unsupported commercial availability is
published.

## 13. Governance

Accepted authority, responsibility matrix, challenge/correction paths and FAQ
are presented through bounded canonical sections. Founder-led integration is
explicit. Functional roles do not imply departments; acceptance, technical
verification, consultation, independent validation and publication authorization
remain separate. Planned Network programs retain accurate status.

## 14. Search and discovery

Browser-local search fetches only a generated public same-site index (216 entries, 260,614 bytes). It supports
questions, titles, identifiers and collection filtering, with a 40-result display
limit. All registered software editions and selected academic notes enter the
index, beyond opening excerpts. Loading, unavailable, empty and no-match states
are distinct. Safe DOM text prevents source text becoming executable markup.
Native directories remain available without JavaScript.

## 15. Future publications

The finding and complete Markdown reader templates provide reusable publication
paths. `learn/data/publications.json` records source authors separately from
editorial attribution, topics, review state and nullable dates. RSS currently
includes actual latest published Core metadata only; no build date or guessed
clock is used. M08 can add approved articles, bylines and dates through the
[maintenance workflow](maintenance.md#publication-foundation-for-m08).
No M08 publication campaign was invented in this milestone.

## 16. Existing URL compatibility

The [migration map](url-migration.json) inventories all 62 originals and anchors;
all paths stay unchanged. Original reader fragments remain, and older Home/
Network IDs resolve to a compatibility directory with current reading links.
No server rewrite is required and no HTTP redirect is claimed. Interview paths
remain exact. Sitemap and canonical metadata list implemented destinations.

## 17. Accessibility and responsive checks

Browser inspection covers 20 representative page types at 360, 390, 768, 1024
and 1440px, plus remaining routes at 390px: 160 page/viewport observations. It
found no page-wide overflow, missing image alternatives, broken images or
incorrect H1 count. Keyboard checks cover the first skip link, native mobile
menu activation and visible focus; search controls and live statuses are labeled.
A 200% text-size check exposed a minimum-width defect, corrected and rechecked.
Reduced-motion behavior is supported. Contrast and accessible distribution values
were reviewed. This is not a complete WCAG or screen-reader certification.

## 18. Performance, security and privacy

Local browser measurements, payload review and dependency review are recorded in
the validation table below. A cold mobile lab sample used a 390px viewport,
4× CPU slowdown, 150ms configured latency and 1.6Mbit/s download throughput.
These are controlled local observations, not production Core Web Vitals or INP.
A local query/filter render took approximately 3.7ms in one browser observation; this is not a production interaction percentile. Images below the opening load lazily; original asset bytes remain unchanged.
The font is local and approximately 30KB. Only search loads its public index.
Home HTML is 22,063 bytes; shared CSS 22,520 bytes; portal CSS 16,872 bytes;
search JavaScript 3,086 bytes. The transparency reader is 63,509 bytes and the
complete research reader 123,849 bytes. The 207,837-byte public projection is a
build input, not fetched by every visitor. No runtime bundle or remote font is
added. Hosting compression and caching remain deployment concerns.

Path containment rejects traversal and symlinks before projection reads/writes;
the loopback preview rejects external symlink targets. Tests cover restricted
field/kind rejection, private draft exclusion, selected historical text integrity,
script/control allowlists, unsafe search links and text-safe rendering. No remote
scripts, accounts, browser storage, tracking or credentials are added. Hosting
logs, legal compliance and third-party link policies are outside this source audit.

## 19. Executed tests and validation

The complete local gates passed. These checks validate artifacts and maintenance
tools, not consumer financial execution.

| Check | Result and scope |
| --- | --- |
| Runtime and installation | Node 24.15.0, npm 11.12.1; `npm ci --no-audit` completed with unchanged lockfile. |
| Artifact verification | `npm run verify` passed on the final source tree: 145/145 tool tests plus architecture, schemas, Agentic, documentation/traceability, generated output and licenses. |
| Metrics | `npm run metrics:test`: 24/24 passed; `metrics:build` refreshed canonical outputs; `metrics:check` then passed without writing (64 indicators). |
| Public content freshness | `npm run website:content:check` passed; optional raw-source freshness remains separate from Core verification. |
| Publication gate | `npm run release:check` passed on the complete local tree; exact script/control and external-link restrictions remain active. |
| Dependency advisory review | Fresh network-backed `npm run dependencies:audit` on 2026-11-25: zero vulnerabilities in the locked maintenance dependency scope. No dependency change. |
| Reproducible output | Two consecutive `npm run website:build` runs left all 116 public files byte-identical, using the saved CSS UUID. |
| Browser | 160 observations, no base-width overflow/H1/alternative-text/image errors; no JavaScript exceptions. Search success, filter, empty and failed-load behavior checked. |
| Mobile cold lab | LCP 700ms; observed CLS 0; load event approximately 920ms in one local throttled sample. No real-user percentile or INP claim. |
| Preservation | 237 protected baseline files unchanged; both interview article bodies are byte-identical; credential-pattern scan found no matches in public text assets. |

## 20. Visual assessment and internal audience simulations

Before/after review compared local Home, mobile reading and archive/reference
presentation. The [saved visual comparison](visual-review/README.md) contains 31 captures (approximately 3.1MB). Final selected frames cover discovery, Code, academic work,
findings, interviews, reviews, Core, specification, method, transparency, founder,
governance, participation, publications and search. An additional read-only
review inspected representative desktop/mobile frames and found no blocking
visual defect; its spacing observations were corrected. Review corrected overly
tight hero tracking, synthetic extraction headings, dark-band focus, mobile
profile order, transparency rhythm and enlarged-text overflow. This remains an
internal visual assessment, not independent accessibility assurance.

| Internal simulation | Route and assessment | Remaining limitation |
| --- | --- | --- |
| General visitor | Home → featured allocation question → evidence profile → collection. Purpose and useful reading appear before implementation detail. | The complete homepage is long; essential first actions appear early. |
| Senior software engineer | Search a rounding ID → precise reader → source/Conformance → implementation guidance. Canonical requirements and consumer responsibility are visible. | No executable financial implementation or runner is provided. |
| CTO or architect | Home → Core → methodology/transparency → governance. Scope, responsibility and limits can be checked independently. | Metrics and local gates do not establish implementation assurance. |
| Financial professional | Home → Legacy/Reviews → scoped account → method. Context and authorship remain accessible without code. | New specialist reuse still needs explicit authorization. |
| Academic researcher | Evidence → academic catalog → selected consideration → full citation and source limits. Reading extent and pending validation are explicit. | Discovery scope exceeds full-text access and independent validation. |
| Legacy engineer | Home archive feature → complete interview → Network invitation. Existing account and confidentiality note remain intact. | No promise of staffed interview intake or recurring program is made. |
| Professional evaluator | About → founder → six contributions/cases → governance. Work, attribution, AI assistance and authority can be inspected. | Project evidence is not independent employment/credential verification. |

These seven journeys are internal simulations. No external participants or
external user-testing results are claimed.

## 21. Created and modified files

Relative to the initial working tree, M07 creates 69 files and modifies 81;
31 of the additions are requested screenshots. There are no deletions.

New source: portal route registry, renderer, loopback preview tool, focused portal
tests, portal stylesheet, search script, selected-content and URL registries,
website architecture/design/maintenance/report/checklist and visual captures.
Generated additions: 18 HTML routes, public content/search/publication JSON,
sitemap, robots and release feed. All original HTML readers receive synchronized
navigation/metadata/styles. Existing interview bodies stay intact.

Modified tooling: document generator, exact release interaction profile,
asset/reader test fixtures, package scripts, tool guidance, optional metadata CI,
and the M05 dependency fingerprint/test fixture for the imported route registry.
CoreDoc obligations, normative requirements, portable errors and canonical
operation IDs are unchanged; no new financial conformance case is required.
Repository-tool tests cover the added presentation and publication boundaries.
Modified institutional coordination: a short AGENTS pointer, index and pending
website review items. M05-derived output fingerprints are refreshed. The existing
M06 working changes are retained. No source financial artifact, participant
record, license, ownership file, lockfile or deployment workflow is changed by M07.

The significant source-file inventory is:

| Change | Files and responsibility |
| --- | --- |
| New maintenance modules | `docs/tools/build-learn-portal.js`, `docs/tools/learn-portal-pages.js`, `docs/tools/preview-learn.js`: selected generation, route registry and loopback review. |
| New validation | `docs/tools/test/build-learn-portal.test.js`: 15 focused integrity, public projection, route, search, publication and preview tests. |
| New presentation | `learn/css/portal.css`, `learn/js/search.js`: editorial layouts and browser-local discovery. |
| New control metadata | `docs/institutional/website/selection.json`, `url-migration.json`: explicit source/metric/founder choices and original URL/fragment inventory. |
| New guidance | This report, website `README.md`, `design-direction.md`, `maintenance.md`, `execution-checklist.md` and `visual-review/README.md`, with 31 PNGs. |
| Modified source/tools | `docs/tools/build-learn-pages.js`, `check-release-content.js`, `metrics.js`, `README.md`; `docs/tools/test/build-learn-assets.test.js`, `build-learn-pages.test.js`; `docs/institutional/metrics/test/metrics.test.js`; `package.json`; `.github/workflows/verify.yml`. |
| Modified coordination | `AGENTS.md`, `docs/institutional/README.md`, `docs/institutional/decision-log.md`. |
| Modified shared styling | `learn/css/styles.css`, `learn/css/legacy.css`; other existing specialized styles remain. |
| Generated outputs | All 80 routes in the sitemap/registries, three new data manifests, RSS, robots and sitemap; existing M05 manifests/definition and bounded README blocks refreshed. |

No file was deleted. Existing obsolete decorative styles are not a reason to
remove unrelated published assets. Original logos, photographs and font binaries
are reused; newly retained visual assets are the requested review screenshots.
M06 files present at the beginning remain present, including their acceptance
record. The negative M05 fixture now explicitly starts without a generated
manifest, preserving its no-partial-write assertions when the real output is
tracked. Reader/asset fixtures reflect registered new routes and preserve the
isolated single-report publication test's original scope.

## 22. Build and local preview

From the repository root with supported Node:

```bash
npm ci --no-audit
npm run website:build
npm run website:preview
```

Open `http://127.0.0.1:8765/`; stop with Ctrl-C. Review `index.html`,
`finding-allocation.html`, `transparency.html`, `founder.html` and search first.
Use `learn:build` after asset changes to refresh the existing shared cache UUID.
The [maintenance instructions](maintenance.md) distinguish content refresh,
metrics generation, deterministic builds and non-writing checks.

## 23. Deployment requirements

No push, merge, public upload, site registration or hosting change was performed.
The owned temporary preview/browser processes were stopped after inspection;
`website:preview` starts a fresh review when needed.
Existing static-host compatibility, main-only workflow and production Environment
controls remain. Obtain explicit authorization, review the complete final tree,
run ordinary verification and the separate publication gate, then use existing
hosting controls and inspect the deployed result. FTP-family upload is not
atomic and does not remove obsolete files. Local success is not deployment proof.

## 24. Remaining limitations

The deployed baseline and remote CI were not observed. There was no external
user study, formal assistive-technology audit, field performance measurement,
legal/privacy certification or independent source validation. The search index
is a curated public projection, not every private/source record. Some external
materials remain access-limited; complete publication/reading status is preserved.
Metrics history has one baseline. RSS is release-only until approved editorial
dates exist. Original images are retained, with CSS sizing/lazy loading rather
than destructive re-encoding. Future hosting compression/cache headers are not
assumed. No implementation or financial execution is maintained here.

## 25. Founder decisions and M08/M09 handoff

**WEBSITE-D001:** accepted on 2026-11-25, including the implemented editorial
direction, navigation, three finding presentations and institutional/founder integration.
**WEBSITE-D002:** authorize public deployment separately when desired. No current
participant reuse boundary is expanded by either proposal. M01–M06 acceptance
remains unchanged.

M08 receives implemented finding/reader templates, topic and source metadata,
publication manifest, public-only search, RSS foundation, original source links
and the ordered maintenance workflow. It must choose actual approved articles,
bylines, dates and source/participant permissions before expanding publication.

M09 receives this acceptance state, all route/fragment mappings, visual comparisons,
seven internal audience simulations, local validation limits and deployment
requirements. It should repeat final-tree/remote checks and publish only under
explicit deployment authorization. No future milestone is asserted done.

## 26. Review readiness

Implementation and maintenance artifacts were delivered for founder review and
accepted through the maintainer's statement, “M07 Approvado”.
The [170-task checklist](https://github.com/willgittens/FinKore/blob/5842e9c6cb850be912353d553e5e1a227acfffb3/docs/institutional/website/execution-checklist.md) records the bounded work and
limitations. Local validation outcomes and their practical limits are recorded above.
**Final state: Accepted — not deployed.**
