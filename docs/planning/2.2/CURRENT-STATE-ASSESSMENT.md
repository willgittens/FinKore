# Current-state assessment — observed 2.1 baseline

Planning date: **2026-12-01 (Europe/Berlin)**. Source commit `ee7938731f2e132c08936852c6c9203785f0c634`, initially clean working tree. This is the requested planning assessment, not an external audit, independent financial validation, closure report or deployment receipt. Only the planning package is written by this task.

## Version, history and repository scope

| Surface | Observed value / evidence | Interpretation |
| --- | --- | --- |
| Current normative/release declaration | Core 2.1.0 stable: `README.md`, `spec/README.md`, `docs/releases/README.md` (2026-11-30), release tool target | Current declaration; financial behavior unchanged from 2.0.5 according to accepted release record. |
| Local release tag | `2.1.0` resolves to commit `4d034b12accfaaad003f2ff0f8463c1db0c3c731`; current HEAD is later merge `ee793873…` | Tag, HEAD and deployment are separate observations. Historical tags also include core-prefixed versions; do not infer chronological order from lexical tag sorting. |
| Public GitHub API | Published non-draft/non-prerelease `2.1.0`, `2026-11-30T21:14:12Z`; historical public release `2.0.2` also returned | Confirms actual remote release existence, not just local text. Read-only observation. |
| Package/toolchain | Private maintenance package 0.1.0; Node >=24.11.0 <25; host Node 24.15.0 observed | Not a version inconsistency or installable financial package. |
| Artifact versions | Conformance manifest/vector syntax 0.1; Agentic prose registry; methodology 0.1.0; other schemas independent | Do not bump formats for SEO. |
| Published contract counts | 447 requirements, 1,874 vectors in 47 manifest-listed files/six suites; 20 canonical Agentic operations; 32 cataloged errors, 24 referenced by Agentic | Units come from current release/artifact records, not validation results. No financial operation was executed. |
| Conformance traceability | 363 COVERED, five PARTIAL, 79 NOT DIRECTLY TESTABLE in `conformance/traceability.md` | Coverage labels do not establish exhaustive tests or implementation conformance. |

Architecture: `/spec` owns normative observable behavior; `/conformance` owns acceptance data discovered solely through `manifest.json`; `/agentic` describes canonical machine-client semantics without a server; CoreDoc owns foundations and governance metadata. `/docs/tools` is domain-neutral maintenance; consumers own implementations, dispatch, observations, comparison and financial execution. No maintained financial implementation, runner, adapter API or installable language package exists. Financial runtime demos would contradict present scope unless a separate accepted proposal changes ownership/scope. This investigation established no new Core defect; uncertain application-wide behavior is a gap, not permission to invent it.

## Content and website inventory

[website-inventory.json](website-inventory.json) enumerates **all 98 local HTML routes**, each with generator/canonical owner, title, description, canonical, language, observed structured types and outgoing local HTML paths. Source readers account for technical pages and original human accounts; portal routes use explicitly selected canonical sections and saved public projection; 12 topic readers and six approved article readers come from the editorial registry. The inventory is a planning view, not an additional publication/discovery entry point.

| Area inspected | Actual implementation and preservation obligation |
| --- | --- |
| Home | `learn/index.html`, `build-learn-portal.js`: accepted “Financial software. Open to investigation.”, four prompt topics, evidence findings, collections, CoreDoc entry, human/founder and participation paths. Preserve local artwork/typography/editorial layout. |
| Research & Evidence | `evidence.html`, Code Evidence, Academic, three selected findings and source accounts; question-first reading and original source access already implemented. |
| Core | `core.html`, CoreDoc, 47 spec readers including existing glossary, Conformance and Agentic plus getting-started/implementation/release guidance. No new glossary or financial implementation needed. |
| Publications | 16 canonical PUB records, 14 public selected manifest entries, 12 populated topics, six approved original article routes; dates/credits/source scopes/corrections/related reading/isolated preview/receipts already implemented. |
| About and founder | Primary About destination is `initiative.html`; `about.html` is a generated README reader. Founder/profile/cases have accepted biographies, six contributions/cases and source-backed portfolio. About reader metadata and common OG image-alt wording still emphasize older contract-first framing. |
| Network | Existing contribution/discussion routes; Club/Contests/Angel remain planned, not operational programs. No new funding/adoption claim. |
| Legacy and specialist | Two original approved interviews and one report with source identities, original narratives, confidential omissions, images and attribution. New derivative use needs separate applicable permission. |
| Prompt Library | Four non-normative prompts in `docs/institutional/website/prompt-library.md`; selected visible-text copy, denial/manual selection, race handling and no-JS text. No LLM call or private-data intake. |
| Search | `learn/js/search.js`: local public JSON, query/collection parameters, accent normalization, collection filter, 40-result cap, loading/error distinction, safe text rendering. **235 entries**: 118 Code Evidence, 51 Core, 33 Institutional, 28 Academic, three Legacy, two Founder. Entries include records/fragments and are not a page count. |
| Navigation | Research & Evidence · Core · Publications · About · Network · Search · GitHub; contextual/footer links already connect methods/governance/privacy and archive/readers. Existing breadcrumbs on several readers; no unified problem-first applied section or relationship explorer. |

## Research, provenance and traceability

The accepted methodology `docs/institutional/research-methodology/` distinguishes observations, interpretations, source-reported results, human experience, normative acceptance and independent validation. `experts/research/allFindings.md` keeps original citations, reading extent, negative interpretations (including REV-0011), current considerations and limitations. Original findings remain pending validation; a build cannot upgrade review extent or source rights.

Collection owners: `experts/code-evidence/` (commit-pinned observations/compact execution summaries), `experts/research/` (catalog and source readings), `experts/legacy/` (approved professional narratives), `experts/reviews/` (scoped specialist accounts). Their local instructions/validators remain authoritative. Global `experts/traceability.json` is generated, not manually curated. Inspected records show **431 comparisons, 278 bindings, 73 targets**; these differ from **403 code observations**, the 27 selected institutional assets and 16 institutional discovery relationships. Units and qualifications cannot be combined into an authority score.

Public `learn/related-evidence.json` explicitly selects **60 source records, 163 bindings and 87 conformance-result records** with clause/source hashes, roles, versions and limitations. It is not the whole global index. Historical selected Code explanations and current curation/execution remain separate. Editorial `related` includes reason/basis. An evidence→finding→CoreDoc→spec→vector→application chain can be displayed only where each actual relation exists; no fully connected graph is assumed. The existing public projection excludes expanded specialist profiles and restricted sources; no whole-directory publication is permitted.

M05 public metrics already have 64 definitions, explicit source fingerprints, availability states and one actual history baseline. Use their generation/check commands for any later metric changes. Empty M09 `engagement.json` feedback/adoption/outreach arrays mean no recorded events in that register, not no historic participants, traffic, citations or external activity anywhere.

## Technical discovery audit

A read-only HTML parse of all local top-level routes found:

| Check | Result | Limitation |
| --- | --- | --- |
| Nonempty unique title | 98/98; no duplicates | Human relevance differs; About wording is stale. |
| Nonempty unique description | 98/98; no duplicates | Uniqueness alone does not establish semantic quality. |
| Exactly one canonical, `lang=en`, OG title/description/image/url | 98/98 each | Does not establish preferred canonical selected by a search engine. |
| HTML noindex | None observed | Live HTTP directives and CDN rules need separate checking. |
| Sitemap/robots | Generated implemented-route sitemap; wildcard Allow and canonical sitemap URL | No proof of verified crawler passage or indexing. |
| Structured data | WebSite on 35 pages; Article on six; Person on one (nested scopes possible) | Microdata already exists. No JSON-LD script or comprehensive Organization/BreadcrumbList model found. |
| Machine discovery | Source Markdown links, public JSON/search/publications/metrics, conformance manifest, Agentic discovery prose | No llms.txt locally; live request returned 404. Optional index must not become a second evidence/contract owner. |
| Runtime scripts | One each: CoreDoc helper, Home prompts and Search | No framework/database/backend/financial calculation. Page-specific interaction profiles enforced. |
| Analytics | Privacy/template explicitly describes no analytics/cookies/browser storage/tracking; code inspection consistent | Host logs, external search consoles and field performance not inspected. No zero-traffic inference. |
| Release discovery | PUB-0004 and explicit validator remain tied to 2.0.5; live feed/public JSON matches | Concrete metadata omission despite current 2.1 release text. Preserve 2.0.5 identity/GUID while adding actual releases. |

No local title/description duplication was found. Root/index and www serve equivalent content with canonical consolidation; existence of aliases alone is not evidence of an indexing defect. Full content-similarity scoring, complete orphan analysis and every external reference’s live status were not measured; M01 delta/M02 regression tasks address justified gaps rather than invent results.

## Deployed observations and retrieval discrepancies

Initial web-tool attempts could not access either FinKore root, and sandbox DNS failed. Approved read-only direct HTTP subsequently succeeded. This is a distinction between access methods, not a website-outage diagnosis. No remote write was performed.

| Request / observation | Observed result on 2026-12-01 Europe/Berlin |
| --- | --- |
| `http://finkore.dev/` | 301 once to `https://finkore.dev/`, final 200. |
| `http://www.finkore.dev/` | 301 once to `https://www.finkore.dev/`, final 200. |
| Both HTTPS roots | 200, no redirect, identical bytes to each other; title/current Home shows Core 2.1.0; canonical `https://finkore.dev/`. |
| `https://finkore.dev/index.html` | 200, byte-identical to local Home, canonical root. |
| Non-www About/Core/Publications/Search/Founder/Legacy and public publications JSON | All sampled responses 200 and byte-identical to local files. |
| www About | 200, same local About bytes, non-www deep canonical; no host redirect observed. |
| robots/sitemap/feed | 200 with appropriate text/XML content type; robots wildcard Allow; feed contains 2.0.5. Sampled responses expose no X-Robots-Tag. |
| `/llms.txt` and deliberately nonexistent route | Genuine 404 in both sampled cases. |
| Public GitHub repository API | Broad initiative description and homepage `https://finkore.dev` match intended identity; default branch main. |
| Public GitHub releases API | Published `2.1.0` at `2026-11-30T21:14:12Z`. API tag object is annotated; local peeled commit recorded above. |
| Web-tool GitHub release page | Returned only older 2.0.2 listing and cache-miss for direct 2.1 URLs, unlike successful API. |

References for repeatable public observations: [Home](https://finkore.dev/), [alternative hostname](https://www.finkore.dev/), [RSS](https://finkore.dev/feed.xml), [robots](https://finkore.dev/robots.txt), [sitemap](https://finkore.dev/sitemap.xml), [GitHub releases API](https://api.github.com/repos/willgittens/FinKore/releases), [repository API](https://api.github.com/repos/willgittens/FinKore), [retrieved release page](https://github.com/willgittens/FinKore/releases). These are time-scoped observations, not permanent guarantees. Different returned release listings demonstrate retrieval inconsistency; cache/index staleness is a plausible explanation, **not an established cause**. Live samples provide no evidence that www serves an older release. Search-provider cache, CDN configuration and authenticated console index status remain unknown. Server Last-Modified is transfer metadata, not article publication or review date.

## Build, deployment, verification and governance

Website generation already separates deterministic `website:build` (current asset UUID), `learn:build` (asset/evidence refresh and rotated UUID) and explicit selected-content refresh/check. Canonical Markdown/approved selections own content; generated HTML is not manually edited. Tools include source/hash/permission checks and strict boundary/XSS/URL/interaction tests. `website:content:check` and `editorial:check` are independent of normal generation/approval; Core verification does not require the optional global Experts collection.

CI `.github/workflows/verify.yml` has a secret-free Core artifact job (`npm ci --no-audit`, `npm run verify`) plus a separately scoped metrics/source metadata job using existing Python collection validators. No SEO network probe or AI-provider call belongs in Core CI. There is no dedicated current axe/Lighthouse/Playwright script; browser-facade tests and recorded M07/M08 visual/accessibility/lab checks already exist. Historical M07 review reports 160 page/viewport observations and bounded mobile laboratory conditions; this planning run did not repeat browser, screen-reader or field measurements. Do not call them formal WCAG conformance or current field CWV.

`.github/workflows/deploy-learn.yml` validates committed Learn artifacts, evidence and stable publication, then deploys only upstream main through the production Environment. Secrets are confined to deployment. `.github/DEPLOYMENT.md` documents selected plain FTP plus FTPS/SFTP alternatives, diagnostics, non-atomic and non-deleting transfer. No protocol change is made here; actual Environment protections, secrets, workflow runs, host/CDN controls, backup restoration and private security-reporting availability require authorized external inspection. A successful current HTTP sample is not a reconstruction of past deployment authorization.

Governance inspected: root/local agent instructions, CONTRIBUTING, SECURITY, governance overview, source licensing, institutional communication/decisions, founder evidence register, methodology, editorial policy and M09 operational procedures. Existing M01–M09 acceptances preserve bounded scope; old “not deployed” prose is a historical milestone state, while today’s live observation is separate. Do not silently rewrite old receipts to manufacture current operational authority.

## Initial planning verification and known limits

See the final recorded results in [release criteria](RELEASE-CRITERIA.md#planning-session-checks) for this package’s actual local checks and environment limits. Neither a test count nor a successful artifact gate executes financial behavior. No fresh vulnerability advisory query was needed for a planning-only, unchanged-dependency task; the last release’s audit is historical, not a new scan. Fresh dependency review is specified for actual release preparation. No full website deployment, specialist financial review, interview contact, cross-provider prompt run, AI visibility measurement, traffic audit or remote account/security configuration audit occurred during planning.


## M01 execution — 2026-12-01 (Europe/Berlin)

The maintainer requested “OK, Rode M01” and separately approved the three strategic choices recorded in [maintainer decisions](MAINTAINER-DECISIONS.md#m01-human-decisions). This execution changes active planning artifacts only; it does not implement M02 or later features, modify public copy/financial artifacts, publish, contact participants or deploy.

### Baseline delta and preservation

HEAD remains `ee7938731f2e132c08936852c6c9203785f0c634`; the initial tracked diff against the planning baseline was empty. Existing counts remain 98 HTML routes, 235 search records, 16 registry records and 14 selected public entries. All 98 local HTML routes are reachable from Home; a fresh complete local link/fragment scan found zero broken HTML paths or fragments and no metadata drift from the inventory. Private maintenance package 0.1.0 is correctly separate from Core 2.1.0.

One **planning inventory correction** was necessary: `learn/privacy.html` is generated explicitly by `buildPortal` in `docs/tools/build-learn-portal.js`, rather than the additional Markdown-reader declaration previously inferred. The corrected inventory has 62 registered Markdown readers, 17 portal pages, six approved article readers, one CoreDoc reader and 12 topic readers. This is classification repair, not a site change. All starting paths/fragments, four original prompts, six approved articles, two held derivatives, accepted identity/visual assets, source/consent states, source-of-truth order and independent verification jobs remain protected. No runtime financial implementation, new normative requirement or source permission is authorized.

### Repeated public observations

Direct read-only HTTP/API checks at **19:35:49–19:35:50 CET** on 2026-12-01 repeated the original result. Both HTTP roots redirect once (301) to HTTPS on the same host; both HTTPS roots and the sampled www About route remain 200 without a cross-host redirect and carry correct non-www canonicals. Every successful FinKore sample matches the corresponding local bytes, including Home, About, Core, Publications, Search, Founder, Legacy, CoreDoc, the article/spec readers, publications JSON, robots, sitemap and feed. llms.txt and a deliberately nonexistent HTML route return genuine 404. Sampled responses have no X-Robots-Tag. The public GitHub API still reports published non-draft 2.1.0 on 2026-11-30 and the broad initiative description/homepage.

The web retrieval tool still could not fetch Home/API; direct HTTP succeeded. No host-version skew was found. Retrieval/cache/CDN causes, actual verified bot access, authenticated consoles, operational logs, production protections and field traffic remain unverified. HTTP availability is not an approval receipt. Existing About/social metadata and the publication feed’s 2.0.5-only selection remain genuine gaps assigned to M02/M07.

### Browser, accessibility and visual baseline

The existing read-only preview was served on loopback. Chrome **146.0.7680.177** used an isolated temporary profile. Tested families: Home (`index.html`), Search, article (`article-rounding-boundaries.html`), specification reader (`spec-money-rounding.html`), Legacy and CoreDoc. There were **24 layout observations** at 320/390/768/1440 CSS pixels: no page-width overflow, missing image alt attribute, broken loaded image, missing/duplicate H1 or JavaScript exception was observed in this sample. Six no-JavaScript observations retained main content/source links; Home exposed all four prompts; Search retained its browse fallback. Six 720×450 CSS layout checks represented a 1440×900 desktop viewport at 200% zoom: no overflow. This was an emulated layout-equivalent check, **not an operated browser-UI/OS zoom or real-device test**.

Six Chrome accessibility-tree samples preserve headings, landmarks and visible control names. A separate **Orca 42.0** sample used a temporary Xephyr display, private D-Bus/runtime and temporary Chrome/Orca profiles at approximately **19:40:40–19:40:51 CET**. Actual Orca generated 31 utterance lines across the Home/Search/spec-reader navigation sample, including skip link, Home link, primary navigation, collapsed Menu state, main/search landmarks, the “Question, title or identifier” entry, “Collection or area” combobox/selected value and Search button. This checks software-generated role/name/ordering in a bounded real screen-reader integration; speech and braille output were disabled, so audible delivery, pronunciation, tactile rendering and usability for a human assistive-technology user were **not** assessed. Initial attempts exposed private-session startup and system WebSocket-version limitations; the final isolated Node-driven sample succeeded. No personal browser profile or screen-reader settings were changed. Keyboard follow-up confirms visible 3px focus on the first skip link, skip activation followed by Tab entering main content, and native mobile menu activation with both Enter and Space followed by its Research & Evidence link. An initial synthetic Enter event lacking native character text failed to toggle the menu; the corrected native event and Space succeeded. This was an instrumentation issue, not a reproduced site defect. Clipboard permission denial selects exactly the visible prompt and announces manual copying. Search `q=rounding&collection=Core` reports ten matching records; blocking the index produces the explicit unavailable message, not a zero-result claim. Reduced-motion emulation matches and scrolling is `auto`.

Desktop/mobile screenshots of these six families were inspected against the `finkore-webdesigner` reference families. Accepted typography, white/blue editorial hierarchy, stacked mobile reading, local illustrations and document layout remain coherent in the sampled first viewports. No site change was made. Screenshots, isolated browser profiles and test drivers remain temporary, outside `learn/` and the released tree. Below-fold coverage, contrast audit, browser diversity, real assistive-user behavior and formal WCAG conformance are not established by this sample. New applied/explorer/checklist templates do not yet exist; their baseline starts at implementation.

### Laboratory performance baseline

Three cold-cache runs per family, 18 total, were captured between **19:34:56 and 19:36:59 CET**. Conditions: isolated desktop Chrome headless, 390×844 CSS viewport, DPR 1, **4× CPU slowdown, 150ms configured latency, 200,000 bytes/s download (1.6 Mbit/s), 93,750 bytes/s upload**, cache disabled and cleared for each run. Device/UA emulation was not used. Measurements waited for load/fonts and approximately 1.35 seconds stabilization. The loopback server uses no-store and uncompressed responses; transfer totals include browser-reported request overhead and resources observed by the sample cutoff. These are local lab observations, not production CWV/INP, mobile-device results or a causal audit.

| Current family | Median LCP ms | Median CLS | Median load event ms | HTML body bytes | Initial transfer bytes |
| --- | --- | --- | --- | --- | --- |
| `index.html` | 1020 | 0.00300 | 10708.0 | 25242 | 2092683 |
| `search.html` | 832 | 0.01205 | 4728.1 | 7417 | 931721 |
| `article-rounding-boundaries.html` | 812 | 0.00314 | 778.5 | 12049 | 131170 |
| `spec-money-rounding.html` | 1752 | 0.00112 | 1730.3 | 21701 | 299450 |
| `legacy.html` | 964 | 0.02657 | 1904.9 | 17463 | 332948 |
| `coredoc.html` | 4588 | 0.00074 | 4579.0 | 214132 | 882810 |

The inventory’s `m01_execution.browser_baseline` retains all three sample values per family, conditions and largest resource observations. Home’s initial sample is about 2.09 MB, dominated by `IndexFinKore.png` (about 1.95 MB body). Search includes the approximately 279 KB uncompressed index plus collection artwork. CoreDoc’s approximately 4.59s median LCP and approximately 883 KB initial transfer identify a concrete performance investigation for the existing M14 validation/website maintenance scope; no field-failure assertion or asset rewrite is made now. Preserve originals/accepted visuals when evaluating any later optimization.

Regression budgets for M14 use the **same method/version/environment when practical**: no more than 10% median LCP or initial-transfer growth per comparable family without a justified accepted exception; no new CLS increase greater than 0.02; no added runtime JavaScript for static new readers. These are future regression tolerances, not certification or a claim that current production performance is good. Improvements remain useful even when there is no regression. Provider/device/method changes require an explicit comparability note.

### New bounded gap and existing task routing

Search visibly labels its 235 index **records** as “public pages”, although the repository contains 98 HTML routes and the index also contains fragment/source records. This unit mismatch is newly observed current-facing wording, not 235 independent pages or an added content count. Correct it in existing M03 journey/search-taxonomy work with M02 regression coverage; no M01 implementation change or additional task identity is introduced. Existing title/description/About/feed gaps remain; no unsupported new Core defect or alleged real-user failure was inferred.

### Verification and decision disposition

`npm ci --no-audit` succeeded on the unchanged lockfile with Node 24.15.0. `npm run verify` passed all **184 existing maintenance-tool tests** and artifact, schema, traceability, Agentic, architecture, documentation/reader and license checks. Non-writing website-content, editorial, evidence, engagement and metrics checks passed; 64 metrics retain source fingerprint `d29c6c320223`. The optional planning checker and final documentation checks are repeated after status/decision updates. Sandbox socket/subprocess limits required an authorized local preview/browser/verification environment; no production action resulted. No fresh vulnerability advisory query was needed for an unchanged-dependency assessment; historical audits are not relabeled as fresh.

The maintainer approved the 52-task Foundation/MVP release program with one engineering batch and one human review packet, about five human hours/week, two applied pages and two new manuscripts; 17 Extended and nine Future tasks remain non-mandatory. D002 selects **Applied knowledge**; D003 selects a **non-normative responsibility view without a new architecture-pattern name**. The preserved institutional/financial/publication boundaries were reviewed against root instructions and all fourteen milestone non-goals. Exact future source/manuscript approvals, provider eligibility/cohort/cost/retention, host policy and remote release/deployment remain in their owning later decisions/tasks. Approval of this slice does not execute later milestones.


**M01 disposition:** all five tasks meet their bounded assessment/decision acceptance and are marked done. The browser-UI/OS zoom, audible/braille and real-user/field observations remain stated coverage limits for later release validation, not invented completed tests. Actual provider selection/availability and external actions remain gated by their owning future tasks. No M02–M14 task was executed by completing this milestone.


## M02 local implementation delta — 2026-12-01

The preserved M01 inventory/performance samples above are historical before-change
observations. M02 updates local generator metadata and its current source/check behavior:
About now describes the accepted initiative; shared preview alternative text follows
accepted wording; current portal WebSite/initiative Organization/founder Person identity
and article author/date/breadcrumb presentation are supported by existing sources. All
unknown publication dates remain unknown; no new editorial approval or held-source
permission is inferred. The new offline `learn-discovery.js` candidate gate covers all
98 routes, with nine additional maintenance regression tests and the existing exact
interaction/source/consent checks. Generated readers were rebuilt with the saved CSS
UUID; the metrics source fingerprint was refreshed through its owning tool after code
changes (same 64 definitions/values, fingerprint `2e139836afe7`). CoreDoc/spec/conformance/
Agentic, robots/sitemap/feed, article registry/manuscripts/receipts and production controls
are unchanged. No current deployed claim is made for this dirty local candidate.

Eight focused browser observations at 390/1440px covered About/initiative/founder/article;
no overflow or JavaScript exception was observed. DOM checks confirmed metadata/types,
visible breadcrumb links and no invented dates. This is not field or independent
accessibility assurance. The maintainer reported no verified webmaster properties;
Owner verification was explicitly deferred; M02 remains partially open for the
M13-dependent host/crawler work. Actual setup instructions and policy/semantic/date evidence now belong to existing
website/editorial maintenance guidance, not solely to this active plan.

## Maintainer-requested discovery collection — 2026-12-01

The maintainer authorized public information collection for review. The eleven exact
questions were submitted individually through the web-search tool: 193 returned
entries, including 159 for the nine unbranded questions. No unbranded return contained
FinKore; neither branded diagnostic returned a canonical project-site/repository
destination. A historical founder post and third-party project listing appeared in
D01 alongside unverified name matches. These observations are not consumer-product
AI answers, recommendation rates, exhaustive indexing results or external validation.
All individual entries and the separately excluded exploratory batches are retained
in [minimal discovery records](web-discovery-observations.json). The original query
version is unchanged; Q03/Q07 show intent ambiguity in this search sample.

Fifteen initial public HTTP requests sampled both schemes/hosts, a deep path with
query, an intentionally missing route, robots, sitemap and the approval reader.
HTTP upgrades to HTTPS on the same host, non-www canonicals, identical sampled
cross-host bodies, real missing-route 404 and 98 sitemap URLs were observed. Default
client HTTPS certificate checks passed. Four web-tool opens of official URLs instead
reported inaccessible, with no HTTP status or cause. This channel difference does
not verify actual crawler access or establish a WAF/indexing defect. Original M01
data is retained; new HTTP observations live under `m02_discovery_review` in the
[inventory](website-inventory.json).

The [review packet](METRICS-AND-BASELINE.md#discovery-review-2026-12-01)
proposed retaining existing canonical-only host consolidation and crawler permissions.
The maintainer accepted the preliminary diagnostic and pending consumer baseline;
The subsequent “OK Vamos manter da forma recomendada” accepts non-www as primary
and WWW only for a permanent equivalent-path/query redirect. This supersedes the
earlier canonical-only proposal; host execution remains pending after the real baseline.
Tool/plugin discovery did not establish execution access
to two independent consumer search products; zero consumer prompts were submitted,
and the required 36-primary/four-diagnostic baseline remains uncollected. No M13
execution task or M02-T005 is marked complete. No new account, spending, source
acceptance, public selection, implementation change or deployment resulted.


## M03 local navigation and accepted page model — 2026-12-01

The requested M03 work reuses the established territory/identity map and adds
one shared typed, visible breadcrumb to each of the 97 non-home public routes.
All 98 existing routes remain within three internal links from Home. Core,
Research & Evidence and Publications expose contextual Applied knowledge links
to approved PUB-0012/PUB-0015/PUB-0016 without changing primary navigation or
inventing future destinations. Source text, original fragments, Legacy return
and participation links, personal wording and evidence bindings are retained.
Search now counts matching results, including page/section records, rather than
calling 235 index records distinct public pages.

The maintainer accepted the concrete Applied knowledge model for M04-T001 with
“Aprovar o modelo proposto”. Canonical source paths, routes, field ownership,
the existing editorial lifecycle and the necessary bounded future path-validator
extension are documented under the website architecture owner. An isolated
placeholder article prototype was reviewed at 390/1440px; no actual guide, PUB
identity or public application route was created. The two guides remain separate
from the two planned editorial articles.

Thirty-six internal browser journey observations cover nine audience intents at
390/768/1440px and nine no-JS mobile paths; separate 12-Tab samples and fifteen
supplemental final-tree observations cover the changed link surfaces. No overflow
or script exception was observed. This is agent-assisted local review, not real
participant comprehension, exhaustive Tab-only or assistive-technology assurance.
M03-T001/T002/T003 and prerequisite M04-T001 are done; M03-T005 stays in progress
until actual M04/M08/M10 guides, Explorer and new prompts permit final walkthroughs.
Extended glossary work was not selected.

`npm ci --no-audit` and `npm run verify` passed, including 197 maintenance tests;
website-content/editorial/metrics checks passed. The same 64 metric values now
have generated source fingerprint `587b74ab608b`. The historical inventory's full
`--check` refuses a changed tree against its 2026-11-25/Core 2.0.5 baseline; it
was not silently rebased. Current curation/reference validation passes for 27
assets and 16 relationships. Source freshness/permissions remain separate; no
CoreDoc/spec/conformance/Agentic rule, portable error/ID, dependency, manuscript,
source receipt, robots/training policy or production host was changed.


## M04 guides and responsibility chapter — 2026-12-01

The approved model is implemented through two exact editorial identity/body/route
exceptions, retaining the existing article schema, permissions, source hashes and
human fingerprint receipts. PUB-0017 (auditability) and PUB-0018 (monetary integrity)
were explicitly accepted with “Aprovar os dois guias”. The separate non-normative
responsibility chapter was accepted by exact SHA-256 with “Aprovar o capítulo”.
These are local public-eligible artifacts, not deployed publications or financial
validation. Their publication/revision dates remain null. All 16 original publication
records and their receipts are unchanged; both held derivatives remain held.

The local site has 101 HTML routes and 238 search records, with contextual links,
source readers, search/sitemap entries and no new JavaScript. The two guides remain
distinct from the two planned new editorial articles. Current M05 metrics retain
the same 64 definitions/values; source fingerprint is 3bfbd8965abb. Reader/registry
counts here are explicit measurements, not new public metric definitions.

The ten-application evidence matrix and fifteen-topic/six-cluster reconciliation
live in existing editorial briefs/backlog. Only the two guide candidates are MVP;
AP/Expense full-system guides and other expansion retain their non-MVP dispositions.
Necessary M05 responsibility-view and M06 reconciliation tasks are delivered, while
unselected work is not inferred complete. M03 final Explorer/prompt acceptance still
awaits M08/M10.

Twelve isolated-review and twelve final local-public browser samples covered the
three pages at 390/768/1440px and no-JS mobile reading, with native Enter link checks
and 12-Tab samples. No page overflow or JavaScript exception was observed. This is
internal assistance, not external participants, financial execution, independent
source validation or exhaustive accessibility. Historical inventory comparison is
still refused against its accepted older baseline; current curation references
remain valid without rebasing. Final normal/source verification is recorded with
its outcome in the M04 execution contract and inventory namespace.
