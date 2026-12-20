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

Home and Publications reuse the same featured-investigation selection in the
portal generator. It links eligible active case studies PUB-0023 and PUB-0024
using their registered titles and credits. Publications uses the registered
summaries. Home describes the observations from the two local investigations.
The catalogue and filters remain separate. Research & Evidence may link directly to article sections after the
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

Search runs in the browser. Typing updates results locally. Submitting the
form or changing the collection records the query in browser history, and
back/forward restores the earlier search. Empty results show existing
browse paths. Failure and loading have their own status messages.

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
`learn-presentation.js` keeps each collection's opening and directory thumbnails
on the same asset. Original source images remain available for later edits.
The Research & Evidence opening uses `research-evidence.jpg`, converted from
`Tab1.webp` onto the same proportion-preserving white canvas.
The Publications opening uses `publications.jpg`, converted from `tab2.webp`
with the same dimensions and proportional fit.
The Initiative and Network openings use `initiative.jpg` and `network.jpg`,
converted from `Tab4.webp` and `Tab3.webp` with the same canvas dimensions.
The contribution reader and its Network card share `contributing.jpg`, converted
from `tab6.webp` with the same dimensions and proportional fit.
The starting guide, repository overview, licensing, implementation guide and
release reader openings use `where-to-start.jpg`, `about.jpg`, `licensing.jpg`,
`implementation-guide.jpg` and `releases.jpg`, respectively. They are converted
from `OPT5.png`, `OPT4.png`, `OPT3.png`, `OPT1.png` and `OPT2.png` onto the same
1402 × 1122 pixel canvas, with transparency composited on white and no cropping.
The Governance, Methodology and Transparency openings use `governance.jpg`,
`methodology.jpg` and `transparency.jpg`, converted from `FIN03.png`, `FIN01.png`
and `FIN02.png` with the same dimensions, proportional fit and white background.
All registered specification readers share `specification.jpg` from `A1.png`.
Agentic and Conformance use `agentic-contract.jpg` from `A2.png` and
`conformance.jpg` from `A3.png`, with the same 1402 × 1122 white canvas.
Core and CoreDoc share the original `Infog-FinKore.png` at 900 × 675 pixels;
their image metadata is maintained together in `learn-presentation.js`.
The Founder cases reader uses `founder-cases.jpg`, converted from `A1.webp`
onto the same 1402 × 1122 pixel white canvas, with proportional fit and no crop.

Selected opening and editorial section titles use `renderLearnHeading` from
`learn-presentation.js` to emphasize an explicit word or phrase. The original
wording and heading IDs remain intact. `design.css` renders these accents in
FinKore blue on white, and a light tint within dark or blue panels. Keep these
selections in presentation templates; canonical Markdown and technical body
headings retain their original content and reading hierarchy.

Editorial calls to action use the shared `split-panel` component in `design.css`:
the Home participation panel and the Founder's contact panel.
Use a light heading area, a lavender content area with an inclined division,
blue heading accents and a blue primary button. A second action uses an outlined
button. The two areas stack on small screens. Apply this component to future
panels rather than introducing a separate solid-blue banner style; keep the
original wording, links and anchor IDs in the owning presentation template.

The Home prompt library reads its four non-normative prompts from
[`prompt-library.md`](prompt-library.md). `learn/js/prompts.js` switches topics
and copies only the selected visible prompt text on visitor request. All prompts
remain readable without JavaScript; denied clipboard access offers manual
selection of the prompt text. Its script and eight controls have their own exact
Home interaction profile. Search has its own profile. The library appears
after the CoreDoc explorer, evidence collections and Legacy interview.
The initial topic is FinKore core, with the prompt “How can I use FinKore in my
project?”. The section uses no illustration.

Home's hero links to the featured investigation section and the generated
CoreDoc explorer. Its single `architecture-entry` stays below these actions and
above the Core status. If neither investigation is eligible, the first action
leads to Publications. The feature keeps Publications' selection, credits and
destinations. Home uses two editorial columns where space permits.
The hero preloads the existing local Aspekta font and uses 350 and 1050 px
WebP sizes derived from the unchanged `learn/img/IndexFinKore.png`. Both sizes
retain the source proportions and composition. The release checker verifies
each responsive image URL against local assets.

The Home template renders the hero, investigations, six financial questions,
the CoreDoc explorer, the evidence collections with the Legacy interview,
the prompt library, then founder and participation. The Home question links
read their titles and fragments from the Evidence directory in
`build-learn-portal.js`. Keep search excerpts and the connected technical,
professional and discussion links on their owning records. The approval
question reaches the approved article and its examples and acceptance cases.
GitHub Discussion #34 and Issue #12 are allowed on Evidence at their exact
destinations. The Legacy feature retains Elaine Richardson's approved
portrait and original interview route. Preserve original fragment
compatibility when moving these sections, including the old rounding and
foundation fragments in the generated CoreDoc index. Build from the portal
template and scoped styles instead of editing `learn/index.html`.

About composes approved sources in `build-learn-portal.js`. Its first-person
introduction uses BIO-ABOUT and the exact local approval in the decision log.
Keep the portfolio and professional contact visible before the narrative.
The portfolio uses the eligibility filter shared with the Home and Publications
investigations and keeps both the named headings and the original case anchors.
Use native details for deeper career/repository material and preserve
What/Who/How and old source fragments. Internal navigation goes directly to About;
the three exact legacy routes in `ABOUT_ALIASES` provide static refresh/fallback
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

The Publications listing uses the registered publication type for its category
filter. All listing entries are readable without JavaScript. The left column
uses existing Learn illustrations or the registered interview portrait when
available. Project updates remain discoverable through Releases and RSS.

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

`renderLearnFooter()` in `learn-presentation.js` owns the global footer for the
portal, document readers, archives and CoreDoc. Its grid lives in `design.css`.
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
`.feature-summary`, reusing the Home participation panel's light/lavender split
and mobile stacking. Keep the complete text, links, metadata and `scoped-review`
anchor. These explanatory panels remain separate from the single recommended
reading block. The Academic Research panel spans the content width below its
introductory text and reading-extent key.

Network uses the template's `plain` variant: a readable text column with the
heading above its paragraphs, without split-panel surfaces or decorative division.
Its complete guidance, original link and `scoped-review` anchor remain. Publications
omits recommended reading; its complete publication index and topic navigation
remain the discovery paths. Core and Research & Evidence retain Applied knowledge.

Editorial publications use a single reading column, capped at 50rem and aligned
with the article header. The Publications listing and topic pages provide topic
navigation. Other internal portal articles fill their assigned grid columns.
Paragraphs, headings and nested prose use the article's available content width.
Padding retains the inner inset. Preserve local table scrolling.

## Architecture presentation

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
