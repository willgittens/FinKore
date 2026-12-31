# Website maintenance and publication

The site is generated from explicit canonical sources. Start with the
[architecture and source mapping](README.md) and preserve the accepted
institutional direction, source authorship and existing technical gates.

## Knowledge Explorer selections

The [model crosswalk](knowledge.md) and [selection](knowledge-selection.json)
own the static Explorer's seven approved links. Edit selectors only after checking
the owning directed record, source rights, exact clause/record receipts and the
public projection. Do not copy current collection curation over a selected historical
publication or add participant-derived links by discovery. For review, resolve the
candidate with `readKnowledge(root, {review: true})` from `docs/tools/learn-knowledge.js`
and render its body only into a temporary local tree outside `learn/`, with a draft
label, no canonical URL and noindex/nofollow. This API grants no public eligibility.

After exact human acceptance, record the selection fingerprint and scope in the
existing decision log and update `approval` in the selection. The public builder
requires that receipt; there is no public include-drafts switch. Run `website:build`,
`website:content:check`, `editorial:check`, `npm run verify` and the separate
`experts:check` / `learn:evidence:check` where source evidence is involved. The
publication gate also checks exact approved Explorer content. Missing selected
public records and stale targets stop generation; missing optional raw catalogs
do not become a Core dependency. Source review dates and participant permissions
are never refreshed by a build. Deployment remains separately authorized.

## Browser regression method and reference budgets

The accepted development baseline was sampled on 2026-12-01 with isolated Chrome
146.0.7680.177, a 390 × 844 CSS-pixel viewport, device scale 1, desktop emulation,
4× CPU slowdown, 150 ms network latency, 200000 bytes/s download and 93750 bytes/s
upload. Each route had three cold-cache loopback runs without production compression;
observation continued through load, font readiness and 1350 ms of stabilization.
These are local laboratory observations, not mobile-device measurements or field CWV.

| Reference route | Median LCP (ms) | Initial transfer (bytes) | CLS |
| --- | ---: | ---: | ---: |
| `index.html` | 1020 | 2092683 | 0.002997 |
| `search.html` | 832 | 931721 | 0.012053 |
| `article-rounding-boundaries.html` | 812 | 131170 | 0.003136 |
| `spec-money-rounding.html` | 1752 | 299450 | 0.001122 |
| `legacy.html` | 964 | 332948 | 0.026567 |
| `coredoc.html` | 4588 | 882810 | 0.000742 |

Repeat three comparable runs for each affected family. The reference acceptance
limits are at most 10% growth in median LCP and initial transfer, at most 0.02
additional CLS, and no new JavaScript for static readers. Investigate regressions;
a material exception requires an explicit justified maintainer disposition.
New families without a comparable baseline get reported observations, not an
invented improvement. Keep raw samples and captures in the local review context,
not the public reader tree; publication checks do not depend on these samples.

Review layout at 320/390/768/1440 CSS pixels, text and source access with JavaScript
disabled, native keyboard/skip/menu/focus behavior, search ready/unavailable states,
clipboard denial and representative accessibility-tree/screen-reader paths. A
720-pixel layout equivalent to a 1440-pixel desktop at 200% zoom must be identified
as emulation unless browser-UI zoom was actually operated. Generated screen-reader
utterances with speech/braille disabled do not establish audible/tactile delivery,
real-user usability or formal accessibility conformance.

## Local build and review

The [architecture reader](../../../learn/architecture.html) opens with an
illustrated explanation and a worked Money example. Its native technical
reference renders the complete accepted [architectural chapter](../architectural-positioning.md)
with the existing glossary, tables, diagrams and recommended reading. The
decision log binds the chapter's exact source fingerprint, including when
search alone regenerates the glossary entries. The introduction links to the
chapter's original fragments and to the existing rounding rule and cases.
Core, Research & Evidence and Home provide contextual entry points. See
[tool maintenance](../../tools/README.md#architectural-reader-maintenance).

Use the [supported Node setup](../../tools/README.md#supported-node-setup) and
run `npm ci --no-audit` from the repository root. Edit the
[canonical source or owning renderer](README.md#canonical-source-mapping-and-publication-boundary)
and include the regenerated outputs in the same change.

| Change | Command before preview and verification |
| --- | --- |
| Reader text, templates or navigation | `npm run website:build` regenerates CoreDoc, all registered readers and the portal from saved inputs. |
| Public metric inputs | Run `npm run metrics:build` before rebuilding the readers. The [metrics layer](../metrics/README.md) defines the inputs and availability states. |
| Selected public Code, Research or Legacy content | Complete source curation and check permissions, then run `npm run website:content:build` to refresh the explicit public projection before rebuilding the readers. |
| CSS, assets or the selected comparison export | Run `npm run learn:build` to refresh the saved comparison export, rotate the shared cache identifier and rebuild the readers. Refresh an affected public projection first using the preceding row. |

For an engineering question on Research & Evidence, link the exact requirement
and an existing public reader with relevant source limits. The portal uses its
visible question and summary in search. Add English or Portuguese search terms
only where they lead to that question, then run `npm run website:build` and the
search-ranking tests.

Home and the general Publications edition feature the eligible case studies
PUB-0023 and PUB-0024. Publications uses the registered titles, credits and
summaries. Home uses short editorial questions. Research & Evidence may link directly to article sections after the
generator verifies both the publication's eligibility and the rendered fragment.


Search prioritizes defining identifiers and then uses term coverage and the
strength of the matching field for questions and subjects. It recognizes
some inflections and uses a small set of lower-weight related financial
terms. These relationships guide discovery. The linked reader owns the
financial meaning and its limits. Exact title, subject and heading matches
carry more weight than incidental text. The regression fixture in
`docs/tools/test/fixtures/search-relevance.json` records why a destination
fits a representative query.

Approved public articles contribute bounded text and headings from the
existing renderer. Selected sections of the two investigations resolve to
their existing anchors. Withdrawn or superseded articles keep notice
metadata in search. Participant quotations limited to their article,
held content, and reader navigation stay out of the indexed article text.
Technical readers reserve part of their search excerpt for existing examples,
dependency declarations or conformance discovery guidance. The reader retains
the complete source and context.

Search runs in the browser. The original form parameters `q` and `collection`
remain public. Repeated `type` and `topic` parameters select multiple facets.
Scope, match mode, source and ordering use `scope`, `match`, `origin` and
`sort`. Typing updates results locally. Submission or a filter change adds a
history entry. Prompt drafts live only in page memory. A tab can carry selected
public record IDs between readers using session storage. Clearing the selection
or explicitly reloading Search resets it. The header remembers up to five
recent queries of at most 160 characters in local storage when opening a
result or continuing to Search. Readers can remove one or all recent queries.
Blocked storage leaves the current page usable.
Clipboard and text downloads require a reader action. Search text and
filters enter a prompt only when the reader selects that option. Keep
consent and edits separate for each query, filter set, ordering and source
selection, including temporary comparisons and reading paths.

`docs/tools/learn-search.js` supplies the exact Search shell content, reading
paths and comparison pairs. Its archive metadata extends the existing index
from eligible publications, selected Research records, registered editions,
linked discussions and the Specifications catalog. Keep vector inputs and
expectations in their existing reader. The two-cent illustration is separate
from the declared-order vector. External origin describes the catalogued
study or software edition even when Open leads to its local citation.
General discovery pages remain available outside the seven type filters.

When changing a guide or pairing, cite the stable public identities in
`paths` or `pairings` and check source permissions, scope and shared origins.
Run `npm run website:build` and the Search ranking tests. Set
`FINKORE_TEST_CHROME` to a local Chrome executable to include the browser
test. Check the versioned index size against the delivery verifier budget.
The interaction profile compares the full Search document to its generator.

### Shared navigation

Maintain editorial links and illustrations in `learn/js/header-menus.js`.
The generators use `docs/tools/learn-header.js` to emit the primary links and
the illustrated All sections directory in a native popover. Its images load
on demand. Check that the four groups open both from a local HTML file and
with scripts disabled. Compatibility redirects have no header script.
Over HTTP, `learn/js/header.js` enhances the same directory with in-page
panels, reading shortcuts and instant search. Use `npm run website:preview`
to check the modules and archive requests that require an HTTP origin.
`instant-search.js` reuses the Search client and index. Check the existing
`q`, `type` and `topic` facets, the `path` deep link and the `panel` entry
points for filters, sources and the editor after a change.

Declare reader shortcuts in `learn/js/header-context.js` using real selectors,
stable IDs and optional short titles. Hidden sections are omitted. Test
fragment history, reading progress, a short viewport and long labels, and
keep the article and interview selection controls clear of the mobile bar.
Include shared script and stylesheet bytes in performance comparisons against
the original static-reader baseline above.

The Home, Search and Engineering Prompts readers bind their interaction scripts
to filenames derived from SHA-256 of their exact bytes. Search also binds the
public index through the script tag’s `data-index` attribute. The generator
emits the matching files along with the readers. The stable script and index
paths remain available for earlier readers. Deploy uploads assets before HTML and
retains previous filenames so cached pages can still load their own resources.
Run `npm run website:build` after changing those scripts or index inputs.

`website:build` is deterministic for fixed sources, saved selections and the
committed cache identifier. The home page's `css/styles.css?v=<identifier>`
supplies that identifier to all generated stylesheet URLs. `learn:build`
chooses a new UUID on each run. Include the generated HTML and CSS together,
and use `website:build` for repeat builds with the same identifier. If
synchronization detects missing or mixed asset versions, run `learn:build`
after reviewing any stale public inputs. Check commands read the saved version
without changing it.

Run `npm run website:preview` and open `http://127.0.0.1:8765/` to review the
output. `FINKORE_PREVIEW_PORT` selects another loopback port. Stop the server
with Ctrl-C. It serves the existing `learn/` files.

The shared visual layer is `learn/css/design.css`, loaded after each page's
specialized styles. Edit this layer and the owning templates rather than
generated HTML. `docs/tools/learn-presentation.js` adds local decorative image
slots; their SVG files in `learn/img/placeholders/` state the intended intrinsic
asset dimensions (600 × 480, 480 × 360 and 640 × 360 pixels). They scale with the
layout, so these labels are asset sizes rather than fixed viewport measurements.
To replace a slot, add the final image locally, update its template reference and
dimensions, and supply an appropriate alt description when the image conveys
information. Preserve original portraits, brand assets and content.

The Code Evidence, Academic Research, Legacy Archive and Expert Reviews
illustrations use `code-evidence.jpg`, `academic-research.jpg`,
`legacy-archive.jpg` and `expert-reviews.jpg` under `learn/img/`. Their
1402 × 1122 pixel canvases match `IndexFinKore.png`; square source artwork is
fitted proportionally on white. `renderLearnCollectionImage` in
`learn-presentation.js` supplies the directory thumbnails. The Legacy Archive
opening uses the selected interview scene described below. Original source
images remain available for later edits.
The Research & Evidence opening reuses the KofBank panorama and article index artwork.
Its investigation and challenge use paired 768 × 512 and 384 × 256 WebP files
in `learn/img/evidence/`. The directory artwork remains available for links.
The Publications opening uses the lead article's illustration. The directory
artwork `publications.jpg` remains available for collection links.
The earlier Initiative and Network artwork remains available as `initiative.jpg` and `network.jpg`,
converted from `Tab4.webp` and `Tab3.webp` with the same canvas dimensions.
The contribution reader uses `contributing.jpg`, converted
from `tab6.webp` with the same dimensions and proportional fit.
The starting guide, repository overview, licensing, implementation guide and
release reader openings use `where-to-start.jpg`, `about.jpg`, `licensing.jpg`,
`implementation-guide.jpg` and `releases.jpg`, respectively. They are converted
from `OPT5.png`, `OPT4.png`, `OPT3.png`, `OPT1.png` and `OPT2.png` onto the same
1402 × 1122 pixel canvas, with transparency composited on white and no cropping.
The earlier Governance artwork `governance.jpg` and the Methodology and
Transparency openings `methodology.jpg` and `transparency.jpg` were converted
from `FIN03.png`, `FIN01.png` and `FIN02.png` with the same dimensions,
proportional fit and white background. The Governance reader selects its
illustrations through `learn/js/governance-edition.js`.
Individual specification readers share `specification.jpg` from `A1.png`.
The Specifications index pre-renders its illustrated opening and grouped reader links
with `learn/js/spec-view.js`, using `learn/img/specifications` and existing local artwork.
The enhanced reader includes source excerpts, chapter links and requirements. For
documents with direct vectors, the first case in manifest order supplies an example
when there is no editorial exercise. It represents only its declared requirements.
The portal build generates `data/specifications.json` from registered readers, CoreDoc
references and manifest-listed vectors. It preserves exact vector tokens in
`data/specification-cases.json`, loaded on demand. The original index remains
the source for global search. Editorial exercises and the local prompt editor
live in `learn/js/spec*.js`. Keep illustrative results distinct from published
vectors. No reader input is submitted or persisted.

The Agentic edition uses the local `agentic-*.js` reading guides, shared CoreDoc
examples and `img/agentic/` art. Keep the selection of Money verbs separate
from the full directory derived from `agentic/operations.md`. Compare its
links and requirement IDs with the registry and Specifications. The two
allocation exercises link to related manifest-listed vectors with distinct
inputs. The conversion request illustrates the currency boundary of rate
application. Preserve the full contract and its fragments for global search.
Drafts and guided conversations last until reload.

The original Agentic and Conformance readers use `agentic-contract.jpg` from `A2.png` and
`conformance.jpg` from `A3.png`, with the same 1402 × 1122 white canvas.
The complete CoreDoc retains the original `Infog-FinKore.png` at 900 × 675 pixels.
Maintain the editorial opening in `learn-coredoc-edition.js`, with responsive
art in `img/coredoc/`. Keep the full generated source and its fragment IDs
inside the reader. Search indexes that source. The browser reads the same
sections for navigation and quotations. Review the examples in `doc-lab.js`
separately from records selected through `conformance/manifest.json`. The lab
compares answers locally. It does not execute a consumer implementation.
The ordered reading list, attempts and drafts last until reload.
Core uses local illustrations from the editorial collections and `img/core/`.
Maintain its static opening and reading paths in `learn-core.js` and the
browser examples, guide and prompt composer in `learn/js/core*.js`. Keep the
contract directory as the search projection and preserve its deep links.
The illustrative policies belong to this reader only. Validate guide links
against the published clauses and vectors. Saved runs and edited prompts live
in memory until reload. No data goes to an AI service.
The Founder cases reader uses `founder-cases.jpg`, converted from `A1.webp`
onto the same 1402 × 1122 pixel white canvas, with proportional fit and no crop.

Selected opening and editorial section titles use `renderLearnHeading` from
`learn-presentation.js` to emphasize an explicit word or phrase. The original
wording and heading IDs remain intact. `design.css` renders these accents in
FinKore blue on white, and a light tint within dark or blue panels. Keep these
selections in presentation templates; canonical Markdown and technical body
headings retain their original content and reading hierarchy.

### Conformance

`learn-conformance.js` selects two published allocation records by ID from the
manifest-listed file. The full reference and search text still come from
`conformance/README.md`. Keep the static input, expected observation and
checklist readable without JavaScript. Review the editorial questions, samples
and arithmetic illustrations in `learn/js/conformance-*.js` against both records
when either source changes.

`npm run website:build` also generates the deferred `learn/js/conformance.js`
from those modules and the shared reader helpers. Keep it self-contained so
opening the HTML from disk works without module requests. Check the illustrated
opening with scripting disabled and the A/B labels on narrow screens.

The local kit exports fixtures and compares supplied observations. Consumers
invoke their implementations and decide execution outcomes. The page keeps
drafts and attempts in memory until reload or explicit clearing. Check both
downloads, the five negative controls, A/B order, hint privacy and deep links.
Run `node --test docs/tools/test/learn-conformance.test.js` with
`FINKORE_TEST_CHROME` set to a local Chrome executable for the browser test.

### Editorial Home

`build-learn-portal.js` supplies the shell, publication eligibility filter,
compatibility fragments and search summary. `learn-home.js` renders the edition,
including `learn/img/FinkoreConcept.mp4` between the cover and Research & Evidence.
The Home script in `learn/js/transfer.js` prepares the MP4 and its first-frame
poster within 600 px after the cover loads. Direct arrivals can start immediately.
With scripting disabled, the browser selects the MP4 source natively. Check
muted inline autoplay, pause, unmute and seeking on desktop and mobile.
Check the accessible video description against the visible captions and
story whenever the cut changes. Keep the MP4 index before the media payload. After replacing either asset,
run `npm run website:build`. The Home renderer derives independent 12-character
SHA-256 query keys from the video and poster bytes on every build.
The preview streams single byte ranges for MP4 and
caches versioned video privately for one hour.
The optimized video is a derivative without the original C2PA manifest. Retain
the source with its provenance metadata separately and do not transfer provenance claims to a new cut.
The A1 readers reuse the header, footer and local
fonts from `learn/css/home.css`. Change
the cover, research questions and interview selections in that template.
The lead links to PUB-0023, where €7 is illustrative and the local test used
BRL 7.00. The other cover links lead to PUB-0006, PUB-0024 and the published
allocation comparison. Preserve the difference between author and participant.

The two attributed sentences from PUB-0005 and PUB-0006 are checked against
their generated readers. Verify the canonical interviews and applicable reuse
permissions before publication. Local review of the composition grants no
participant rights. The search entry uses the Home description to avoid
duplicating quotations or competing with the original readings.

Keep the eight 3:2 WebP illustrations and supplied logo in
`learn/img/home/`. Use 384 × 256 for thumbnails and 768 × 512 for the larger
drawings, with a second 384 × 256 source for the lead on narrow screens. The footer
year belongs to the edition. Update it deliberately so builds stay independent
of the system clock.

Edit both transfer scenarios and their fixed table rows in `learn-home.js`.
Each answer with a hint allows an immediate retry. One answer per question
advances to the next panel. The Home-only `learn/js/transfer.js` reveals
the buttons, announces hints and moves focus within the case. It retains
no answers across page loads and sends none to a server. Verify B then C,
all four hints, restart and the shared PUB-0023 link. With JavaScript off,
the first scenario, balance table and article link remain available.

Check `index.html#core-explorer` and `index.html#prompt-library` in addition
to the default edition. Direct fragment navigation reveals the requested
resource, including the four original prompt targets. The existing eight
controls and visitor-initiated copy behavior retain their exact Home
interaction profile. The header opens instant results on demand and links
to the full Search reader. Check mobile navigation
and keyboard focus on return to `#top`.

### Internal editorial components

The founder contact panel uses the shared `split-panel` component in
`design.css`. Its heading and action areas stack on small screens.

About composes approved sources in `build-learn-portal.js`. Maintain the reading
selections and prompts in `learn/js/about-guide.js` and `about-prompts.js`.
Match changes to interview or case links against the approved public records.
Keep the editorial example separate from the published declared-order case.
Check all six selectors, topic order, draft recovery, local copy and export,
the legacy fragment destinations and the complete text without scripting.
Open the generated file directly as well as over HTTP. Keep the two About scripts
deferred and independent of module imports so both paths can initialize. If a
script fails to load, the page must display all readings in order without
reserving space for unavailable controls. Set FINKORE_TEST_CHROME to the
Chrome executable to include the direct-file regression test.
Run `node --test docs/tools/test/learn-about-edition.test.js` after rebuilding.

The first-person
introduction uses BIO-ABOUT and the exact local approval in the decision log.
Keep the portfolio and professional contact visible before the narrative.
The portfolio uses the eligibility filter shared with the Home and Publications
investigations and keeps both the named headings and the original case anchors.
Use native details for deeper career/repository material and preserve
What/Who/How and old source fragments. Point readers seeking a short review
summary to `about.html#how` and readers seeking policy and decisions to
`governance.html`. The two exact legacy routes in `ABOUT_ALIASES` provide static refresh/fallback
only and cannot authorize new redirect destinations or client scripts. Keep them
out of search/sitemap while validating their callable targets. CSS changes require
the complete `learn:build`, followed by deterministic checks and mobile/keyboard/no-JS
review of both content and compatibility routes. Local generation is not deployment.

The same canonical file owns all seven prompt identities, revisions, metadata
and texts. Home links to the three source-checking prompts for auditability,
changed approval facts and financial AI boundaries in `engineering-prompts.html`.
The applied reader copies the approved quote linked to the activated button
and preserves manual selection. Its three controls have their own exact
release profile. Home retains the four texts and its eight controls. Search
and contextual links from PUB-0017, PUB-0018 and PUB-0020 remain available.

Follow [prompt maintenance](prompt-maintenance.md) for category dispositions,
revision/source checks and the accepted static adversarial rubric. The generator
checks the exact human receipt against the canonical source and ten referenced
CoreDoc/specification/Agentic files; source changes require review before a public
rebuild. No separate JSON prompt catalog is maintained. Static review and local
browser checks do not establish model response quality or independent validation;
optional provider trials remain separate from spontaneous M13 visibility measures.

## Content changes

The Applied knowledge area's professional-account links select only existing
reader records PUB-0005–PUB-0008 with matching registered routes, public visibility,
active approved/published/corrected status and existing public-scope/cleared
permission. Titles and author/role labels come from the publication registry;
there is no separate biography or interview-summary source. Read the complete
linked account for source attribution, AI assistance, consent and limitations.
Keep the original reader/source unchanged when adjusting navigation. New excerpts,
profiles, historical events or personal wording need their own applicable review
and permission; an editorial link is not a new evidence binding or endorsement.

| Change | Required path |
| --- | --- |
| Approved interview | Follow Legacy instructions, obtain participant publication approval, preserve omission notes and canonical Markdown, register the reader and archive entry explicitly, review any quotation and exact external destination. A file appearing in a directory does not publish it. |
| Research finding | Preserve the original citation, access extent, analyst attribution and limitations. Use the existing Research/publication selection first. Add a selected route only when a distinct public question warrants one; update `selection.json` and the route registry together. |
| Code comparison | Keep repository, version, full commit, functions, source ID, original selected explanation and execution state. Use the existing selected-publication fingerprint; do not merge later execution into an old finding. |
| Specialist review | Keep the existing canonical report/reader. Check explicit participant authorization before adding excerpts, a profile or comparison. The current report's accessibility supplies no blanket reuse permission. |
| Institutional wording | Edit the owning accepted document and bounded section selection. Substantive identity, authority or governance changes follow founder review. Regenerate all affected readers. |
| Founder contribution | Update the canonical claim/portfolio and acceptance record first. Change selected stable IDs only after review. Do not expose private opportunities or unrelated personal drafts. |
| Metrics | Use M05 generation/definitions and its availability states. The website never counts raw catalogs or treats a missing value as zero. Review the source fingerprint and history independently. |
| Core release | Follow the existing specification-first and compatibility policy. Only an actually dated published release enters the feed; do not invent a release to refresh the homepage. |
| Topic or related reading | Add accurate selection metadata and visible links. A relationship is editorial unless separately accepted normative traceability exists. Update search fixtures for a new collection. |
| Correction | Correct the canonical source, preserve IDs and attribution, review compatibility/authorization where applicable, refresh the saved public projection and readers, and explain consequential changes through existing policy. |
| Metadata or URL | Update the owning registry and exact external-link profile if necessary. Preserve existing paths and original anchors; update sitemap/search through generation. Never claim an unsupported HTTP redirect. |

The public projection allowlists registered public Code, Research and Legacy
metadata. Refresh rejects unknown fields, kinds and unexpected status changes.
If a selected source hash changed, review the owning publication and source
permissions before rebuilding. Preserve the approved interpretation of a
historical Code comparison through the existing `historical_publications`
mechanism. The regular site build verifies saved source hashes and historical
content. `npm run website:content:check` checks freshness against the selected
source catalogs. Core verification remains independent of the global Experts
index. Publication approval comes from the owning records.

<a id="publication-foundation-for-m08"></a>

## Editorial publication workflow

M08 now extends the existing renderer and public manifest through a strict
[publication registry](../editorial/publications.json), populated topics, typed
relationships and article templates. See [editorial maintenance](../editorial/maintenance.md)
for manuscript preparation, the isolated local preview, human approval receipts,
source freshness and distribution drafts. New articles are not discovered or
published from directories. Existing public identities and routes remain intact.

The [article listing](#article-listing) opens Publications. Other public records,
subject routes and RSS remain in the directory below the index, with a separate
category filter and the original source credits. All entries are readable
without JavaScript. Project updates remain discoverable through Releases and RSS.

The public manifest is version 1.1.0, retaining legacy entry IDs and adding
publication identity, attribution, topic and correction metadata. Unknown dates
remain null. RSS includes only actual dated public records and preserves the
Core release GUID. Draft and restricted records stay out of all public surfaces.

## Validation and deployment preparation

Run `npm run verify` for reader and template changes. It includes a non-writing
comparison of the generated readers. Apply additional checks to the inputs they
protect:

| Input or release scope | Check |
| --- | --- |
| Selected public projection | `npm run website:content:check` |
| Editorial registry, manuscripts or source receipts | `npm run editorial:check` |
| Public metric sources or output | `npm run metrics:check` |
| Metric definitions or tooling | `npm run metrics:test` and `npm run metrics:check` |
| Saved comparison export or its selection | `npm run learn:evidence:check` |
| Proposed and final publication trees | [Stable publication gate](../../tools/README.md#stable-publication-gate), including `npm run release:check` |

Check the complete proposed tree, including intended untracked files. Rebuild
then run non-writing checks; review source/output diff, original route/fragment
preservation, selected content permissions and representative browser layouts.
The portal tests cover missing optional catalogs, stale mandatory inputs,
restricted draft exclusion, historical interpretation integrity, metrics nulls,
search failure/XSS-safe rendering, route compatibility and exact interaction
allowances. Passing checks establishes repository artifact consistency, not
financial conformance or independent specialist validation.

The existing [Learn deployment procedure](../../../.github/DEPLOYMENT.md) remains
authoritative. No hosting migration, rewrite rule or server-side route support is
required; the site uses static `.html` paths. Deployment is still main-only with
production Environment controls and hosting secrets confined to its deployment
job. The separate metadata CI job now checks public projection freshness; no
secret or deployment capability was added to verification. Remote CI and hosting
behavior require observation after an authorized delivery.

**M07 authorization boundary:** local implementation and review are complete and
[accepted by the founder](../decision-log.md#m07-acceptance);
public publication remains separate. Obtain explicit authorization before push,
merge, deployment or hosting configuration changes. The FTP-family upload is
neither a transactional release nor a deletion/migration mechanism. Confirm
protocol, destination and credentials through existing controls at deployment,
repeat the final-tree gates, and check the deployed site afterward. Do not treat
local success as deployment evidence.

## Technical discovery checks

The [discovery contract](discovery.md) defines metadata, typed identity, crawler-purpose
separation and the exact unchanged robots policy. `website:build` and `learn:check`
validate the full registered candidate HTML tree before writes or successful checks,
including sitemap parity, reachable internal routes/fragments and the supported
microdata subset. Use `npm run verify` for the same offline regression gate in CI.
Owner-verified Search Console/Bing setup remains a separate external operation; follow
the checklist in that contract without committing credentials or inventing index data.

## Internal layout and recommended reading

Breadcrumbs were removed on 2026-12-06; do not generate a hidden BreadcrumbList.
Keep native page indexes, return links and original anchors. Standard portal
and archive sections use the shared section and heading spacing in
`design.css`. The first portal section following an opening uses the
opening's bottom spacing. Nested components retain their own insets.

`renderLearnFooter()` in `learn-presentation.js` keeps the compact resource
directory for technical readers and institutional pages in `design.css`.
The edition footer in `learn-home.js` and `home.css` adds reading paths and
participation channels on editorial pages. Keep its external links within
each reader's release policy. Both use `renderFooterIdentity()` and
`projectDirection` for the brand, website and Core versions, Governance
and Roadmap. The footer names the website edition and labels the stable Core
contract separately. Keep the website entry under Unreleased until the
maintainer confirms publication and public verification of the deployed commit.
Then update the [release notes](../../releases/README.md) and the project
README with the confirmed website event. Preserve incoming anchors, review
the release source receipts, rebuild the readers and repeat the publication
checks. A website release leaves the Core declaration and Core feed entries
unchanged.
Keep source, contribution and return links in the reader or archive template
that owns them.

Use `renderRecommendedReading(groups)` from `learn-presentation.js` for every
`.reading-note`. Supply plain-text titles, descriptions and original credit
through its item fields; the renderer owns the shared HTML and safe destinations.
Consolidate all groups into one block per page. Portal selections retain their
explicit eligibility filters; article recommendations retain their registered
relationship reasons/basis. Never treat a link selection as new evidence or source
permission. Keep correction/supersession notices and other necessary explanation
in the content, outside this recommendation class. Rebuild the full Learn tree
for CSS changes and check desktop/mobile, keyboard, no-JS and publication states.

Recommendation groups declare `layout` (`applied`, `accounts`, `context` or
`related`) and retain their existing IDs. Multiple populated groups expose native
category anchors; a single group omits this navigation. These are reading links,
not JavaScript filters. The current category follows the target fragment.

Applied knowledge explicitly features the two already selected application guides,
identified by the existing guide-route selection. Article type and array position
do not establish priority. Existing `transparency` and `specification` artwork is
optional decoration, hidden from assistive technologies; omit `illustration` when
it adds no value. Do not select or publish other evidence through image discovery.

The shared template keeps source order. Two leading featured guides occupy tall
columns beside the compact pair, followed by balanced supporting rows; one-guide
and non-featured selections fall back without holes or invented priorities. The
component uses its own available width: two columns from 38rem, three from the
existing 1050px desktop threshold, and a single column below that reading width.
Row spans apply only to the wide Applied layout. Accounts use two columns and
supporting sources use compact navigation cards. Browser validation includes
one/two/three/four/five/seven/nine/thirteen items, long copy, missing groups/art,
all current routes, original link order, no-JS, keyboard, reduced motion and
contrast. Keep screenshots outside the published tree.

Context explanations use the shared `readingContext` template in
`build-learn-portal.js`: `.reading-context.split-panel`, a `.feature-heading` and
`.feature-summary`, reusing the shared light/lavender split
and mobile stacking. Keep the complete text, links, metadata and `scoped-review`
anchor. These explanatory panels remain separate from the single recommended
reading block. The Academic Research panel spans the content width below its
introductory text and reading-extent key.

Network uses the template's `plain` variant: a readable text column with the
heading above its paragraphs, without split-panel surfaces or decorative division.
Its complete guidance, original link and `scoped-review` anchor remain. Publications
omits recommended reading; its complete publication index and topic navigation
remain the discovery paths. Core and Research & Evidence retain Applied knowledge.

### Network questions

Edit [network-questions.json](network-questions.json) and retain schema version 1.
Set `featuredId` to a published ID such as `"migration"`. The order of `items`
defines the picker and Next question. An unavailable feature falls back to the
first published item. With no published item, independent participation, stories,
interviews and public channels remain available.

To add a question, copy a complete item and give it an unused permanent
lowercase ID with optional digits and hyphens. Keep `published` false until the
text, illustration and source are approved. Edit the headline, its exact
accented suffix, preview, scenario, question, explanation and claim. Set
`art.file` relative to `learn/img/` without the extension. Supply the original
768 × 512 and `-384` 384 × 256 WebP files and an accurate alt. Set `source`
and `ref` to the verified destination and label. Remove any copied `related`,
`discussion` or `testQuestion` unless applicable. Without a specific thread,
the general discussion channel is used.

Give the prompt topic a label and notes. Optional `topic.order` affects only
the topic picker. Write the four perspectives, `test` and `research`. The
rule review derives from the claim and the discussion from the scenario
and selected perspective. Once eligible, set `published` true. Rebuild with
`npm run website:build`, run `node --test docs/tools/test/learn-network-edition.test.js`
and check `network.html?question=migration#featured` with the new ID using
`npm run website:preview`. Verify direct-file access, keyboard use and the
no-script reading. Never put personal text into the URL or question data.

### Legacy Archive listing

For each registered public interview, add its profile and selected passages to
[the archive guide](legacy-index.json). Reuse the same person identifier for
repeat interviews. Each passage needs a stable key, its one-based answer number,
verbatim text, highlighted words, topic identifiers and separate editorial
context. Set the profile cover to a passage from that interview. The order of
the excerpts sets the sequence in the opening gallery. Supply both illustration
sizes described below in `learn/img/legacy/` or reuse approved interview art.

Run `npm run website:build` and check `legacy.html` with and without JavaScript.
Verify that each excerpt opens the right question, that changing the visible
quotes updates the comparison, and that prompt drafts stay local to the page.
The global search index uses the registered interview summaries and feature
quotes independently of the listing filters.

### Interview readers

Register each approved interview in the archive and Learn page catalog. Add its
number to [the interview guide](interviews.json). Keep the original questions,
answers, credit and privacy notes in the canonical Markdown. The generator
checks each highlighted quotation against a public answer by one-based question
order. Use stable passage keys for reading notes, gallery links, goals and
comparison pairs. Keep editorial interpretation separate from testimony.

Render the entire approved conversation in the main reading column, including
follow-ups and omission notices. Preserve the original questions as headings.
The first highlighted passage of each chapter identifies its source answer.
Use `startParagraph` to begin inside an answer and `leadParagraphs` to position
the opening sequence after the specified number of paragraphs. Both counts
start at one. Verify that every highlighted passage falls inside its chapter
and that no interaction is needed to read the complete text.

The first scene opens the interview and the next three form the illustrated
sequence. Reference the remaining scenes by chapter. Supply local WebP artwork
in `learn/img/interviews/` at 768 × 512 and a `-384` variant at 384 × 256.
Review captions, alt text and rights before rebuilding with `npm run website:build`.
Check old fragments, the full transcript without JavaScript, and gallery and
prompt controls on desktop and mobile. The interview module keeps selections
and drafts in memory. Search indexes the approved transcript independently of
the editorial selections and controls.

### Article listing

`learn-article-index.js` builds the single article index from active, approved
public article readers and their registered guides. The [edition guide](article-index.json)
adds optional topic mappings, preferred reading order, artwork and connecting
text. A publication needs no listing entry to appear. Only active public IDs
can become sources. Keep opening extracts short and free of participant speech.
Check the article link, authorship, separate participant credit and caption.
Use local 3:2 WebP artwork with a 384-pixel variant where available. Leave the
illustration unset for a typographic presentation.

The route loads `article-index.css` and `article-index.js`. The latter imports
`article-collection.js` for the same ordering and markup used at build time.
The three equal-split illustrations are fixed hypothetical examples. The
published allocation article retains its own weighted example. Test all three
choices and confirm unrelated prompts omit that scenario. Check automatic
and manual source selection, excerpts, draft recovery and export on desktop
and mobile. Global search continues to index the complete publication directory
independently of the changing edition.

### Article readers

The portal renders eligible article records with `article-reader.js`, including
the two Applied knowledge guides. Keep manuscript text, authors, relationships
and dates in the existing editorial workflow. The reader pairs prose with a
margin for navigation, prompts and sources. Preserve local table scrolling.
The static HTML includes a selectable prompt and every documented record state.
Only these pages load `learn/css/article.css` and `learn/js/article.js`. Drafts
and selected passages stay in memory until navigation or reload.

For a new article, follow [editorial maintenance](../editorial/maintenance.md)
and add its PUB key to [reader guides](../editorial/reader-guides.json).
Use PUB-0012 as a short example. Choose an exact title phrase for `accent`,
local artwork, a pause, method, limits, related reading and a checklist.
Write six goals in the existing order with a distinct subject for the fifth.
For example, `"facts": [0, 2], "sources": [1]` selects the first and third
facts and the second source note. By default notes follow the first six
distinct manuscript links in order. Check that the selected citations support
each goal after any manuscript edits. Run `npm run website:build`,
`npm run learn:check` and `node --test docs/tools/test/article-reader.test.js`.

## Architecture presentation

The page generator renders the editorial opening from
`learn/js/architecture-view.js` and keeps the accepted chapter, diagrams and
search text inside the technical disclosure. The local Architecture module
enhances the handoffs, payout comparisons, layer paths and prompt editor.
Keep the two-cent exercise aligned with CoreDoc's editorial example and
separate from the published declared-order vector. Payouts, checklist and
drafts live in memory until reload. Check the interaction through the loopback
preview and confirm the technical reference also works without scripting.


`learn-architecture.js` renders the introduction and references the local
`learn/img/architecture-reference.jpg` illustration. Maintain the image's
alternative text and HTML caption. Keep the financial example tied to its
exact requirement and existing cases. The native disclosure holds the full
technical reference. Check both direct fragment navigation and keyboard
operation with JavaScript disabled, including links from search results.

The same helper draws the four original responsibility diagrams as static SVG,
with labelled solid/dotted relationships and conceptual captions. Each drawing
has a named, keyboard-scrollable viewport and keeps its complete original text
in a native disclosure. Narrow screens pan the drawing locally; do not shrink
labels or replace these alternatives with script-only rendering.

A plain contextual navigation block after the AI-assisted engineering explanation
links the existing repository-local Money rounding pilot and frozen evaluation
corpus on GitHub. It is generated separately from the accepted chapter text and
retains local/read-only scope and pending human outcome review. Maintain these
links as discovery of existing documentation, without presenting an official
consumer Skill release or replacing the evaluated candidate.

### Research & Evidence

`docs/tools/learn-research.js` combines the checked public projection with the
saved historical comparisons, approved case studies and selected Legacy material.
Keep links to formal reviews separate from comparison records. Use the existing
selection workflow to change publication eligibility. Check both citations in
multi-paper considerations and preserve the original reading and execution status.
Group by publication, pinned software edition, investigation or interview.
Distinct origins alone cannot establish independence.

The controls in `learn/js/evidence.js` read the static notes. Check the nine recorded states in the recovery
table against the published KofBank guide when changing `evidence-prompts.js`.
Keep the hypothetical whole-cent illustration separate from source observations.
Test the independent investigation and challenge drafts, excerpts, gallery,
source anchors and static tables with the page-specific tests and local preview.
The linked upstream test uses different inputs. Check the opening selection,
excerpts, draft recovery, challenge preview, clipboard fallback and plain-text
download in a local browser. Keep the existing question anchors and global
search text stable. Run `npm run website:build` and `npm run learn:check`.
