# Developer Tools

These scripts support artifact and documentation verification locally and in
CI. They are not part of the FinKore financial contract and MUST NOT define or
execute financial-domain behavior.

| Tool | Purpose | Package command |
| --- | --- | --- |
| `validate-conformance.js` | Validate the manifest, declared paths, vector JSON Schema, vector files, global vector ID uniqueness, declared portable errors and documented operation/error associations, and paired-control references among manifest-listed vectors. | `npm run conformance:check` |
| `check-agentic.js` | Cross-check canonical operations, required descriptor content, allowed registry effect values, specification requirements, portable errors, and manifest vector use. | `npm run agentic:check` |
| `check-architecture.js` | Enforce specification-only repository boundaries and developer-tool headers. | `npm run architecture:check` |
| `check-node-version.js` | Validate the Node runtime used by repository-local tools. | `npm run node:check` |
| `check-doc-links.js` | Validate local Markdown paths and fragments, CoreDoc specification references, and specification IDs, abbreviations, and ranges in selected current documentation. | `npm run docs:check` |
| `check-traceability.js` | Cross-check specification requirements, modalities, permitted coverage classifications, per-domain/total inventories, COVERED/PARTIAL evidence, vector metadata, and Agentic references. | `npm run traceability:check`, `npm run docs:check` |
| `check-license.js` | Validate license metadata, source headers, and repository license text. | `npm run license:check` |
| `build-learn-coredoc.js`, `build-learn-pages.js` | Generate the CoreDoc reader, home index and linked document readers, or check that they match canonical Markdown without writing files. | `npm run website:build`, `npm run learn:check` |
| `build-learn-evidence.js` | Export explicitly selected comparisons from the saved unified Experts index into the independent Learn publication snapshot, without approving changed evidence. | `npm run learn:build`, `npm run learn:evidence:check` |
| `build-learn-assets.js` | Refresh the shared CSS cache version in the home page before generating the Learn readers. | `npm run learn:build` |
| `learn-presentation.js` | Render shared collection illustrations and decorative image slots with explicit intrinsic dimensions; preserve canonical text and write nothing. | Used by the Learn generators |
| `check-release-content.js` | Inspect a proposed stable publication tree for obsolete artifacts, coherent Core status, and static HTML content and links. | `npm run release:check` |
| `build-learn-portal.js`, `learn-portal-pages.js`, `learn-architecture.js` | Generate selected institutional discovery, search, metadata and saved public projection; no financial execution or publication approval. | `npm run website:build`, `npm run website:content:build`, `npm run website:content:check` |
| `learn-knowledge.js` | Resolve only exact approved relationship selections into a static Explorer; preserve original directions, permissions, source receipts and historical/current distinctions. No financial execution or source curation. | Used by `website:build`; [selection ownership](../institutional/website/knowledge.md) |
| `learn-prompts.js` | Read the single canonical seven-prompt source; check versions, official resources, visible copy text and exact human acceptance. No model connection or financial execution. | Used by reader/publication checks; [prompt ownership](../institutional/website/prompt-maintenance.md) |
| `preview-learn.js` | Serve the existing public tree on loopback for local review. | `npm run website:preview` |
| `editorial-publications.js`, `render-editorial.js`, `editorial.js` | Validate structured publication permissions/source receipts, generate discovery and isolated local draft review; no approval or external posting. | `npm run editorial:check`, `npm run editorial:scan`, `npm run editorial:preview` |
| `metrics.js` | Derive public metadata, bounded README sections, audit and explicit snapshots from canonical records; non-writing check remains independent of Core verification. | `npm run metrics:build`, `npm run metrics:check`, `npm run metrics:test`, `npm run metrics:snapshot`, `npm run metrics:compare` |
| `check-engagement.js` | Validate explicit public-safe external feedback, completed outreach and scoped use receipts; no contact, private-data intake, financial acceptance or public metric calculation. | `npm run engagement:check` |

## Supported Node setup

The maintained tools require Node `>=24.11.0 <25`; npm installs the locked
maintenance dependency and invokes the repository scripts. Check the active
runtime first:

```bash
node --version
npm --version
```

If a compatible repository-local runtime already exists at
`.tools/node/bin/node`, place it first on `PATH` for the current shell:

```bash
export PATH="$PWD/.tools/node/bin:$PATH"
npm run node:check
```

If no compatible runtime exists, download an official Node 24 archive whose
version satisfies the declared range, verify it against the publisher's
`SHASUMS256.txt`, and extract or link it so that `.tools/node/bin/node` and its
bundled npm are present. The ignored `.tools/` directory is local bootstrap
state and must not be committed. Core verification does not require Python, Java,
Maven, or language-package toolchains. The separate
[metrics workflow](../institutional/metrics/maintenance.md) uses Python 3.10+
for the existing Research Catalog metadata validator, without financial execution.

## Verification and dependency review

Run the local checks after installing the locked Node dependency:

```bash
npm ci --no-audit
npm run check
```

The install may require registry access when the npm cache is cold. The
`--no-audit` option keeps vulnerability lookup separate from installation.
Once dependencies are present, `npm run check` and its `npm run verify` alias
are deterministic local checks and do not contact an advisory service.
License validation checks explicit incompatible notices and metadata, while
preserving institution names and historical diagnostics in academic records.
The designated license-negative fixture supplies adversarial notices for tests;
it is not a project license declaration. Package licenses, the MPL source headers
and the canonical license text remain independently checked.
Upstream license-file names in the path tuples of source inventories are filename
metadata; their descriptions, license fields and other text remain subject to
notice checks. The collection's own source-inventory validator checks those paths
and does not grant repository licensing exceptions.

Run the network-backed dependency review separately when required:

```bash
npm run dependencies:audit
```

Report its date and whether it used fresh registry advisory data. An optional
`npm audit --offline` result is limited to advisory data already available in
the local npm cache and must not be described as a fresh network audit.

`npm run conformance:check` validates the published acceptance artifacts as
data. It does not execute their financial operations, test an implementation,
or establish that any vector has passed.

The manifest is the only vector discovery entry point. Paired-control references
must resolve to manifest-listed vectors, including controls in other declared
files. Unlisted files neither contribute vector counts nor supply controls.

Schema and vector paths are checked against the manifest directory both
lexically and after resolving filesystem links. Only regular-file destinations
inside that real root are read as JSON. External file or directory symlinks are
rejected before their JSON contents are read; missing, broken, and non-file
destinations have path diagnostics, while unreadable JSON files retain read-error
diagnostics. Internal links are accepted during development when their final
destinations stay inside the root. A checkout accessed through a directory
alias is compared against its resolved root consistently.

Documentation checks likewise compare local link destinations by directory
containment rather than string prefix, so a sibling named `repo-sibling` is
outside a root named `repo`. Percent-decoded paths and real symlink destinations
receive the same checks. Discovered Markdown source files are checked before
reading, and referenced Markdown fragments are read only from contained targets.
Valid internal file/directory links and links to the repository root remain
accepted. External URLs are not fetched. These checks inspect the filesystem
observed during validation; they are repository-maintenance checks, not a general
filesystem sandbox. The separate stable-publication gate still rejects every
symlink in a proposed release tree, including internal links.

Link checks ignore literal examples in code blocks and matched code spans, so
signatures such as `def [](key)` are not mistaken for local links. Real links
around those examples, including links with code in their labels, remain checked.
This does not change the specification-ID checks on inline code.

Operation/error association metadata lives in the existing
[operation contracts](../../conformance/operations.md#error-association-checks).
The validator reads each code's explicit catalog from the specification's
consolidated error table, then checks permitted catalogs and finite exclusions
for the operation. It rejects unknown catalogs/codes, duplicate or missing
operation associations, and unsupported expected-error associations. It never
infers a catalog from a code or operation prefix, treats a non-exhaustive
Agentic descriptor as a closed allowlist, or calculates which failure is primary.
Entity composition retains the documented underlying-domain error associations.
Passing these necessary checks does not prove that an expected error is correct
for its input. Same-catalog errors not explicitly excluded remain a review concern.

These checks add no manifest/vector members or payload schemas. The published
schema continues to reject malformed result envelopes while allowing deliberately
invalid domain inputs in negative cases. Changes to the association metadata
need review against `/spec`; current vectors cannot define new associations.

`npm run check` is deterministic and local. It validates repository structure,
published artifact syntax, stable identifiers, requirement traceability,
Agentic metadata, documentation links, and licensing. It does not require
Python, Java, a financial implementation, an adapter, or a runner.

The permanent tool tests include valid controls and negative CLI-result checks
for undeclared or unsupported operation errors, malformed association metadata,
missing paired controls, incomplete Agentic
descriptors, invalid effect values, incorrect traceability totals/modalities,
unsupported classifications, invalid PARTIAL evidence, unknown CoreDoc prefixes
or IDs, undefined current-document references and range members, literal/history
boundaries, and missing Markdown fragments. A rejected adversarial fixture must fail
with the intended diagnostic; a crash is not a passing validator result.

Traceability checks retain the existing coverage vocabulary and compare each
row's modality with `/spec`. A PARTIAL row indexes its directly mapped vectors
when present, or supplies a written rationale when no direct mapping exists.
The [PARTIAL explanations](../../conformance/traceability.md#interpreting-the-five-partial-requirements)
distinguish optional choices, recommendations, native evidence, and the missing
guard-dependency declaration representation. The checker validates metadata;
it does not decide semantic adequacy, require an optional parser branch, waive
a mandatory obligation, or promote coverage from consumer execution evidence.

### Optional Code Evidence maintenance

The non-normative [Code Evidence collection](../../experts/code-evidence/README.md) has
separate commands: `npm run code-evidence:build` renders its traceability navigation,
`npm run code-evidence:check` validates local metadata and synchronization, and
`npm run code-evidence:test` exercises metadata safeguards. These commands make
no network calls and execute no financial behavior. They are independent of
contract verification and do not publish a Learn page.

## Specification requirement references

The documentation checker validates specification IDs in Markdown under `spec/`,
`conformance/`, and `agentic/`, plus root `README.md`, `CONTRIBUTING.md`,
`docs/implementation-guide.md`, and `docs/where-to-start.md`. This bounded
selection does not depend on working plans. Release notes, other documentation
such as future proposals or governance history, generated HTML, tool source,
and JSON fixture data are outside this additional reference check. Existing
Markdown path/fragment checks retain their wider scope; conformance and Agentic
checks remain independent.

Definitions come only from specification list clauses with a bold stable ID,
an em dash or hyphen, and an uppercase normative keyword (`MUST`, `SHOULD`, or
`MAY`). A reference in explanatory prose, a literal example, or another tree
cannot create an active requirement or reinstate a retired ID. The checker
reports undefined full IDs, including invented prefixes, with source path and
line number. Foundation `CORE-*` IDs are outside this specification inventory;
the existing CoreDoc-to-specification check continues separately.

The selected prose, table rows, inline code, and Markdown link labels support:

- Full uppercase domain/topic IDs ending in three digits, such as
  `MONEY-ARITHMETIC-001`; single-label references such as `SHA-256` are not IDs.
- Adjacent abbreviated lists such as `MONEY-ARITHMETIC-001, -002, and -007`,
  including `and`, `or`, and slash forms such as `WORKFLOW-VERSION-003/009`.
- Inclusive ranges using `to`, `through`, a spaced hyphen, or an en/em dash, with a
  full or abbreviated endpoint: `MONEY-ARITHMETIC-001 through -003` or
  `MONEY-ARITHMETIC-001`–`-003`. Every interior ID must exist; descending and
  cross-prefix ranges fail.

Hard-wrapped lists and ranges retain context within one paragraph, list item,
or table row. Context does not carry across blank lines, headings, new list
items, or table rows. Unconnected negative numbers are not abbreviated IDs.
Fenced backtick/tilde blocks, four-space/tab-indented literal lines, HTML
comments, and inline link destinations are excluded. Put deliberate invalid
ID samples and fixture payloads in literal blocks; a heading such as "Invalid
examples" alone does not exempt active reference text. Inline-code references
remain checked. This is a bounded reference syntax check, not a complete
Markdown parser, financial-semantic review, or compatibility approval.

## GitHub Actions verification

[The Verify workflow](../../.github/workflows/verify.yml) runs on Pull Requests
into `main`, pushes to `main`, and manual dispatch. Its stable job ID is `verify`
and its exact required status check name is **Verify repository**. It uses an
Ubuntu runner, Node 24 (validated against `package.json`), lockfile-based npm
caching, `npm ci --no-audit`, and `npm run verify`. Superseded PR runs are
cancelled, and the job has a 15-minute timeout.

The workflow uses GitHub-maintained checkout and Node setup actions pinned to
commit SHAs. Checkout does not persist credentials. The repository token has
only `contents: read`; no repository secrets are passed to contributor code,
and the workflow uses `pull_request`, never `pull_request_target`.

`npm run verify` already covers the Node version, architecture, conformance
schemas and vectors, Agentic consistency, maintenance-tool tests, specification
requirement traceability, Markdown links, generated Learn synchronization,
licenses, and whitespace checks. There is no maintained TypeScript compilation
or financial implementation test gate. Dependency advisory review and stable
publication checks remain separate, as described here; ordinary CI does not
publish or certify consumer implementations.

Repository settings and the single-maintainer merge policy are documented in
[Contributing](../../CONTRIBUTING.md#manual-github-configuration).

## Optional unified Experts traceability

The [global Experts index](../../experts/traceability.md#by-rule) combines
Research, Legacy, Reviews and Code Evidence using one generated comparison model.
Local curation and specialist source checks remain in their collections; the
[shared tools](../../experts/tools/README.md) own contract reading, fingerprints,
file handling and aggregation. Run `npm run experts:build`,
`npm run experts:check` or `npm run experts:test` separately from normative
verification. These commands maintain evidence artifacts and do not execute
financial behavior.

The common view preserves pending and negative assessments, evidence roles,
source identities, scope limits and distinct publication authorization. Missing
or invalid collections are explicit, and check mode fails for an incomplete
index. The global files are generated, not a second manual curation.
Learn's explicit editorial selection exports comparisons from this saved common
model; its published readers and ordinary checks retain an independent snapshot.
Normative verification does not require the global index or Python tools.

## Ongoing expert review

The [Expert Reviews collection](../../experts/reviews/README.md) records specialist
reports explaining how operational experience corroborates CoreDoc rationale.
Its [traceability index](../../experts/reviews/traceability.md) maps reports to
exact CoreDoc rules and rules back to the source passages, preserving evidence
roles, limits and reviewed fingerprints. The optional
[Reviews tool](../../experts/reviews/tools/README.md) detects changed reports,
embedded interviews, excerpts and clauses without approving them automatically.
Reports include complete questions and answers, with translations identified
explicitly. A participant's operational testimony does not establish that they
reviewed or approved specification clauses. Source registration and analysis
remain distinct from participant validation and editorial publication on Learn.

The public [Expert Review discussions](https://github.com/willgittens/FinKore/discussions)
collect specialist feedback on current obligations and possible future domains.
Unanswered questions do not create a global release gate. Maintainers may accept
a bounded release with specialist reviews pending, keeping that distinction
explicit in the release notes or relevant Issue/PR. Record actual review outcomes
when available; do not claim specialist approval from local verification or
maintainer acceptance.

Assess each finding against the owning specification and
[compatibility policy](../../spec/conventions.md#compatibility-policy). Compatible
clarifications and corrections may enter a patch; additions and incompatible
changes require their appropriate release scope. A demonstrated blocking defect
needs resolution or exclusion from the release scope. Deferred questions do not
authorize new financial behavior. Technical verification and final-tree
publication checks remain required.

## Stable publication gate

Run the separate publication check on a proposed release tree:

```bash
npm run release:check -- /absolute/path/to/proposed-release
```

With no path, it checks the current checkout. This is a required stable-release
gate, separate from `npm run verify`: development verification remains usable
while an active working plan and candidate status exist. The publication gate
rejects planning files or copied planning content, references to removed plans
or case supplements, retired freeze rules, and stale Core status in current
prose, including inline scope wording. It reads text and paths without financial
execution, mutation, or network access.

The publication checker exports the deliberately selected target
`TARGET_CORE_VERSION`, currently `2.1.0`; maintainers must review and update that
value for a later Core release. README, CoreDoc, each specification document,
conformance and Agentic READMEs, and any retained Learn index must explicitly
declare `FinKore Core 2.1.0 stable` (or `FinKore Core 2.1.0 is stable`). CoreDoc's
version and status fields must agree. Matching every document to an arbitrary
different version does not satisfy the selected release target.
Unqualified `Core 2.0` wording may still describe the financial compatibility
boundary preserved by 2.1.0, but it cannot serve as the current stable declaration.
Exact links to registered, dated editorial release records retain their historical
titles. An approved article's hypothetical evaluation may identify that recorded
release only inside its exactly synchronized rendered body. Changed link labels,
unregistered destinations, stale declarations and HTML-only edits remain rejected.
Historical release versions and CoreDoc evolution metadata remain historical;
schema syntax, maintenance-package versions, and stable vector IDs are not Core
status. The only removed-rule exceptions are one concise retirement paragraph
in release history and the designated adversarial JSON fixture under tool tests.
Test and validator source files themselves are scanned.
Attributed Code Evidence may name an upstream proposal directory. The gate
distinguishes it from a local working plan only in a catalog-pinned edition's
inventory path tuples, matching evaluation path/location metadata, or registered
reading with the exact inventoried GitHub commit/line citation. It does not
rewrite those artifacts or approve the proposal. Relative links, unknown paths,
moved commits, free-text metadata, copied milestone content and actual local plan
files/directories remain forbidden. Source-specific Code Evidence validation is
still required separately; this exception establishes attribution, not reading
completion or financial correctness.
Optional research snapshots are inspected only when their exact paths, SHA-256
digests and byte lengths are registered in the research catalog state. The gate
decompresses them with a 64 MiB bound, checks integrity and UTF-8 text, and scans
their contents under the same planning/archive rules. Missing, corrupt, binary
or unregistered archives fail. Historical staging directories are not required,
and source snapshots are never rewritten to satisfy this gate.

During preparation, current declarations use
`FinKore Core 2.1.0 release preparation (unpublished)`. CoreDoc's version and
document date identify the prepared document, while its status remains
unpublished. Keep release notes under Unreleased and describe maintainer
acceptance and pending specialist consultation accurately. The stable gate
rejects preparation status even beside a stable declaration. Selecting the target
does not publish the contract.

For the disposable rehearsal, copy every intended tracked file from the actual
working tree, including modified content, plus any intended new files. Do not
use an archive of HEAD alone. Exclude temporary plans and references while
preserving their original files locally. In that copy only, replace the exact
preparation declaration above with `FinKore Core 2.1.0 stable`, regenerate Learn,
and run locked installation, ordinary verification, and the stable gate. A
temporary Git repository with the original HEAD as its comparison baseline
allows the ordinary whitespace check to inspect the proposed edits too.
Mark intended new files with `git add --intent-to-add` in that disposable tree
before verification; the ordinary Git diff does not inspect untracked files.
Review the full copied-file inventory; do not omit intended content to pass.
This rehearsal tests prospective publication metadata; it establishes neither
maintainer acceptance nor specialist sign-off. Keep a concise outcome in the
active working plan; do not publish copied plans or separate evidence reports.

After maintainer acceptance of the release scope, finalize the real version/status
and release entry, remove the last working plan, and repeat the applicable gates
on the actual final tree before tagging. The rehearsal does not waive that check.

The retained Learn profile includes the institutional portal, the CoreDoc reader,
47 specification readers, Research, Legacy and its approved interviews, Reviews
and explicitly registered specialist reports, plus registered documentation
readers. See the [website architecture](../institutional/website/README.md) for
routes, source ownership and publication boundaries.

All pages share local FinKore artwork, a native mobile disclosure and navigation
through Research & Evidence, Core, Publications, About, Network, Search and the
GitHub project. Portal layouts use `learn/css/portal.css`; document and archive
readers retain their own reading components. The mobile header collapses at
1050px. Metadata is owned by `learn-portal-pages.js`, `build-learn-pages.js`,
`learn-specifications.js` or `build-learn-coredoc.js`, according to the route.
Canonical URLs, Open Graph and Twitter metadata are generated from that registry.

The release gate checks source synchronization, local destinations and fragments,
duplicate anchors, placeholders, unsafe links and unsupported controls. External
destinations remain restricted to exact registered pages and source URLs; adding
a link requires checking the existing destination profile. It does not fetch
external websites or establish their availability. Original portraits and
attribution remain intact. The former partner presentation is now a restrained
visual-identity acknowledgment.

Only three pages load JavaScript. CoreDoc permits its exact deferred
`js/coredoc.js` disclosure helper. Search permits its exact deferred
`js/search.js`, registered same-page GET form, labeled query and collection
controls, submit button and result/status targets. Home permits only its exact
deferred `js/prompts.js`, four topic selectors, four copy buttons and the
registered prompt cards and live status within `#prompt-library`. Copying is
visitor-initiated and includes only the visible prompt text. Without
JavaScript all four prompts remain readable. Other pages
cannot inherit these exceptions. Inline scripts and event handlers, remote resources, tracking,
additional forms and playback controls remain rejected. Search uses a public
same-site index and safe DOM text, with explicit loading and unavailable states.

Repository file links on these pages use
`https://github.com/willgittens/FinKore/blob/main/` with the repository-relative
path and original fragment. They open in a new tab with the same safe link
attributes. This includes Markdown, JSON artifacts, `LICENSE`, and `CODEOWNERS`.
The checker validates their file paths and any fragments against the local tree
without contacting GitHub; other repositories and branches remain outside this
allowance. Local HTML links must stay inside `learn/`, which is the published
site root at `https://finkore.dev/`. Relative navigation and asset paths also
support serving the directory under a URL prefix. CSS font paths are relative
to their stylesheet.
The reader permits the exact deferred
`js/coredoc.js` script when `core-mobile-index` exists; it closes that native
disclosure on link activation and adds no new controls.

## Editing Learn pages

Start from the [contributor workflow](../../CONTRIBUTING.md#make-your-first-contribution)
and the source-to-reader table below. Edit the canonical Markdown, regenerate
the readers, review the generated diff, and include the source and its outputs
in the same PR. With a supported Node runtime, run from the repository root:

```bash
npm ci --no-audit
npm run website:build
git diff
npm run verify
```

Home, Network and the new portal pages are generated by
`build-learn-portal.js`; edit its bounded presentation templates, route metadata
and explicitly selected canonical sources, never the generated HTML. The home
page retains its marked CoreDoc index. Older Home and Network fragments remain
available through compatibility navigation. Native disclosures provide progressive
access to definitions, source profiles and program status. Planned Club, Contests
and Angel offerings remain labeled as such.

The shared visual layer in `learn/css/design.css` follows the supplied FinKore
layout references and loads after the specialized reader styles. Its image
slots come from `learn-presentation.js` and local dimension-labelled SVGs under
`learn/img/placeholders/`. These placeholders are for future illustrations;
original portraits and official wordmarks remain. See
[the current visual application](../institutional/website/design-direction.md#current-local-visual-application)
and [asset replacement guidance](../institutional/website/maintenance.md#local-build-and-review).

`npm run website:build` regenerates all readers and the portal using the existing
CSS identifier, without refreshing optional evidence or granting publication
permission. It is deterministic for the same saved public inputs. The separate
`npm run website:content:build` refreshes the narrow public projection after
source curation; `npm run website:content:check` compares it without writing and
runs in the separate metadata CI job. Normal `npm run verify` uses the saved
projection and its mandatory public-source hashes, without requiring optional
Experts catalogs. Review [website maintenance](../institutional/website/maintenance.md)
for the ordered workflow, content permissions and local preview command.

Use `npm run learn:build` for asset changes or a selected evidence export update.
It refreshes the evidence export and CSS cache identifier before running the
same reader build. Every stylesheet URL on the home page, Network,
CoreDoc, and all document readers receives the same `?v=<build identifier>` query.
The home page's `css/styles.css` URL retains that identifier; the renderers use
it to generate the remaining URLs. Build the site after CSS-only changes too,
and publish the complete `learn/` output, including the HTML and CSS together.
The Learn deployment workflow validates the committed output through
`npm run verify`, including `npm run learn:check`, followed by
`npm run learn:evidence:check` and `npm run release:check`, and uploads that same
version. Publication fails for broken HTML destinations or a changed evidence
selection that no longer matches its saved snapshot. The evidence export check
uses the optional saved inputs without executing Python; ordinary contract
verification remains independent of the global Experts index.
Commit the generated outputs with their source changes. Deployment validation
checks the committed asset identifier. See
[deployment guidance](../../.github/DEPLOYMENT.md#triggers-and-verification).

`npm run learn:check`, `npm run learn:evidence:check`, `npm run verify`, and
`npm run release:check` read the existing identifier without creating a new one
or modifying files. Generation
is deterministic for a fixed identifier and canonical source. Missing or mixed
versions in the maintained pages fail synchronization checks; rerun the full
`npm run learn:build` command to repair them. Include the changed CSS URLs in
the same PR as the sources and assets.

The reader at [learn/coredoc.html](../../learn/coredoc.html) and the marked CoreDoc
index block in [learn/index.html](../../learn/index.html) are generated from
[CoreDoc](../coreDoc/core-doc.md). Run `npm run website:build` after changing the
canonical document or the renderer. Edit the canonical source or renderer.
The renderer supports the document's current Markdown structure and rejects
unsupported block structures. It preserves rule wording, identifiers, governance
metadata and specification references; it does not define financial behavior.
`npm run learn:check`, included in `npm run docs:check` and `npm run verify`,
compares the CoreDoc outputs and all document readers with their sources
without writing files. The release gate also checks synchronization before allowing historical rule metadata in the
reader. Changes to either generated output or its source require regeneration.

### Markdown sources and Learn readers

The additional readers are generated by `build-learn-pages.js`:

| Canonical Markdown | Learn reader |
| --- | --- |
| `docs/institutional/architectural-positioning.md` | [Architectural adoption](../../learn/architecture.html) |
| `conformance/README.md` | [Conformance](../../learn/conformance.html) |
| `agentic/README.md` | [Agentic Contract](../../learn/agentic.html) |
| `docs/institutional/founder/case-studies.md` | [Founder cases](../../learn/founder-cases.html) |
| `docs/where-to-start.md` | [Where to start](../../learn/where-to-start.html) |
| `README.md` | [About the project](../../learn/about.html) |
| `LICENSING.md` | [Licensing](../../learn/licensing.html) |
| `CONTRIBUTING.md` | [Contribute](../../learn/contributing.html) |
| `docs/implementation-guide.md` | [Implementation guide](../../learn/implementation-guide.html) |
| `docs/releases/README.md` | [Release notes](../../learn/releases.html) |
| `experts/legacy/README.md` | [Legacy Archive](../../learn/legacy.html) |
| `learn/research.md` | [Research](../../learn/research.html) |
| `learn/reviews.md` | [Reviews](../../learn/reviews.html) |
| `experts/reviews/reports/001-vandeir-silva.md` | [Vandeir Silva — Specialist report](../../learn/review-001-vandeir-silva.html) |
| `spec/README.md` and explicitly registered domain documents | [Specifications](../../learn/specification.html) and individual specification readers |
| `experts/legacy/interviews/001-elaine-richardson.md` | [Elaine Richardson — Interview #001](../../learn/legacy-001-elaine-richardson.html) |
| `experts/legacy/interviews/002-otilia-borges.md` | [Otilia Borges — Interview #002](../../learn/legacy-002-otilia-borges.html) |

Legacy interviews are registered explicitly in `LEARN_PAGES` after interviewee
approval and editorial review. Adding a file to `experts/legacy/interviews/` does not
publish it automatically. Register each approved source and reader destination,
update the archive's Markdown index, then run `npm run website:build`
and `npm run verify` commands. The invitation in `experts/legacy/INTERVIEW-TEMPLATE.md`
is not a published reader. Keep interview wording and confidentiality notes in
the canonical Markdown; editorial summaries on Network remain separate.
The archive and interviews use dedicated editorial templates and
`learn/css/legacy.css`, with a collection entry point, interview features,
topic labels, and a brief introduction to FinKore for new readers. They do not
use the normative document reader's navigation or stylesheet. The archive
reformats its approved index into interview features, preserves its other
sections and anchors, and moves the repository-storage explanation into the
source disclosure. Interview readers preserve every question, response,
editorial note and anchor, with a comfortable reading column, chapter links,
question headings that wrap naturally across the available width,
and a native mobile disclosure. Publication metadata remains available in a
separate disclosure. Editorial introductions, chapter labels, an optional local
`portrait` image path (relative to `learn/`), and exact pull quotes are registered
with each interview. Interview portraits appear in the heading's first block,
in a column to the left of the interviewee's information, and stack above it
on smaller screens. Use square 600 × 600 assets with
the interviewee's name as alternative text. Both the archive card's
`featureQuote` and the interview page's `quote` must focus on financial systems,
financial rules, transactions, or operational risk in finance, using the
interviewee's original words. They may use the same excerpt or different
excerpts with that financial focus; do not rewrite a general software
observation into a financial claim. Generation checks the name and both
quotations against the source, checks topics against the archive index, and
requires chapter labels to match the question count. Reading-time estimates
use a fixed 200 words per minute. Individual
interviews do not fill the shared document navigation.
Review any new external profile or participation links against the
page-specific destinations in `check-release-content.js`.

### Architectural reader maintenance

`architecture.html` is an explicitly registered documentation reader, with the
accepted source in `docs/institutional/architectural-positioning.md`. Its exact
public-source fingerprint and scoped human receipt live in the existing
institutional decision log. The builder rejects changed/unaccepted content rather
than updating a receipt. Review substantive changes before recording new acceptance.

The reader reuses existing local assets and the shared recommended-reading
component. Its four selected existing article identities/routes must remain public,
eligible and cleared in the canonical editorial registry; ordinary editorial and
publication gates still validate their full source/approval records. This selection
does not create a PUB identity, new permission or financial verification result.

Regenerate with `npm run website:build`, then run `npm run verify` and applicable
source/metrics checks. No asset version rotation is needed for content/template-only
changes. The publication link profile permits only the chapter's exact accepted
external terminology references, with safe new-window attributes, on that reader.
WebPage microdata identifies ordinary page name/URL without invented author, review
or publication dates. No new script, runtime financial code or index service exists.

### Experts: Research, Legacy and Reviews

Research & Evidence groups Code Evidence, Academic Research, Legacy and Reviews,
with independent discovery and reading pages. Existing Network
anchors `#contributors`, `#legacy` and `#expert-review` remain navigation targets.
`reviews.html` is generated from `learn/reviews.md`, retaining the existing review
areas and discussion destinations. The build shares primary navigation, Experts
navigation and stylesheet versions across these pages.

Reviews uses the same archive and reading layout as Legacy, extended by
`learn/css/reviews.css`. Its report cards link to explicitly registered canonical
reports in `experts/reviews/reports/`; directory discovery never publishes a draft.
The report reader preserves the full biography, analysis, scope, translated
questions and answers, and stable comparison/question anchors. Native contents
navigation works on desktop and mobile. Editorial names, topics and quotations
are checked against the index and interview. Register a report, update the
collection index and review its editorial selection before building. Editorial
publication does not establish participant authorization or specialist sign-off;
those source states remain distinct and unchanged.

The Research reader follows Legacy's editorial design. Its canonical publication
source is `learn/research.md`, an explicitly curated selection from the existing
research review. It preserves review/evidence IDs, exact attributed excerpts,
study links, version and page/section locators, reading extent, editorial benefit,
contract connections and limitations. Notes remain preliminary and pending
validation. Further-investigation and not-recommended considerations remain
separate from the findings collection. Native topic links and evidence disclosures
work without JavaScript.

Adding research to the repository does not publish it automatically. Review the
source edition, quotation, current contract and editorial suitability before
updating `learn/research.md`; source readiness alone is not publication approval.
Register new study destinations in the page-specific publication link policy,
then regenerate and verify the readers. Research catalogs, interview sources,
repository directories and normative documents are not moved or rewritten by
this publication workflow. Contract verification does not execute research tools.

### Evidence beside CoreDoc and specification requirements

The specification readers are explicitly registered in `learn-specifications.js`.
They preserve the canonical Markdown, examples, normative modalities, error codes
and heading fragments. Each defined requirement also receives a stable lowercase
ID anchor, such as `spec-money-rounding.html#money-rounding-001`. Source documents
remain unchanged. Newly added specification files require an explicit registry
entry before they become Learn readers.

`learn/evidence-selection.json` contains explicit publication choices: a unified
comparison key, its reviewed fingerprint, selected target IDs and presentation
metadata. `build-learn-evidence.js`, the first step of `npm run learn:build`,
exports these choices from the saved `experts/traceability.json` into
`learn/related-evidence.json`. It copies the reviewed binding semantics rather
than maintaining a second set of explanations. Review the source, comparison,
limits, participant authorization state and target clauses before recording a
selection fingerprint; a fresh index is not editorial approval. New comparisons
are never selected by discovery. Rebuild the optional Experts index with
`npm run experts:build` when its inputs change, then review affected selections.

The snapshot format is `1.4.0` (the reader also accepts `1.0.0` through `1.3.0`). It
links published Research notes, approved Legacy interviews, specialist reports
and pinned Code Evidence analyses. Its sources and bindings are generated; edit
the selection and collection curation instead. Export rejects changed comparisons,
source inputs, attribution, publications and selected clauses, without refreshing
reviewed hashes. `npm run learn:evidence:check` checks this optional export without
writing. It is separate from `npm run verify` and runs before Learn deployment.
If the optional selection or global index is absent, the build retains the saved
snapshot. Neither Python nor original
discovery manifests are executed. Ordinary `learn:check` validates the readers
against the snapshot alone; contract readers also work without that snapshot.

Each `sources` entry preserves the existing `MAP-*` or `LGC-*` comparison ID,
kind (`research` or `legacy`), title, attributed authors, local reader/fragment,
scope limits, `pending_validation` status, and the reviewed publication path and
SHA-256. Each `bindings` entry identifies one exact requirement, its owning path,
reviewed clause SHA-256, semantic relationship, evidence role and explanation.
Bindings are explicit editorial decisions; matching vocabulary never creates one.

The `review` kind preserves `ER-*-F*` comparison IDs, the `ER-*` report ID,
specialist attribution, the exact report/anchor destination, original/displayed
languages, translation status and recorded publication authorization. Review
bindings currently target CoreDoc rules only. Cards count distinct reports, so
several passages from the same consultation do not appear as independent reports.
Publication selection does not change `not_recorded` authorization into consent.

The `code` source kind additionally preserves the `CE-FINDING-*` ID, project,
repository, GitHub owner (not an inferred author), selected version, full commit
SHA and function names with commit-pinned file/line links. Its publication is the
selected historical record in `experts/code-evidence/rules/CE-RULE-*.json`, linked
through GitHub. Compact sources use `publication_format: code-evidence-v2`; the
source hash covers the canonical selected historical publication object, rather
than unrelated findings in the same family: SHA-256 of UTF-8 JSON, recursively
sorted object keys, preserved array order, with no indentation or final newline.
The reader resolves its function IDs
against the same rule's source locations. Earlier Markdown source profiles remain
readable for compatibility, but are no longer stored in the collection. Its reading extent is
`selected_code_and_tests`, execution status is `not_executed`, and validation
remains pending. This selected historical publication profile does not represent later runtime
execution evidence. Code Evidence may retain compact execution summaries in
its rule JSON independently; repository tools validate that metadata without
executing financial behavior, and publication selection remains separate.

Execution observations use the separate `conformance_selections` array: comparison
key, explicitly selected target IDs and `reviewed_result_sha256`. Its fingerprint
covers the exact score, descriptions, selected cases, pinned functions, reading
identity and target clauses. This selection publishes observations only; it does
not make an ineligible comparison eligible for interpretation cards. Changed
results require renewed selection review, never automatic fingerprint refresh.
The generated `conformance_results` entries retain X/Y scores, English result
paragraphs, selected case IDs and pinned source links. Full-width finding cards
display a visible “Conformance assessment” X/Y selected-case count and a
proportional meter. The remaining count is labelled “other outcomes”, not failed
tests: it can include mismatches, unsupported cases or conditional observations.
Outcome paragraphs remain inside a closed “How this assessment was made” disclosure.
The rule card keeps its evidence count and aggregate assessment visible above
the closed evidence and implementation disclosures. Its aggregate sums matched
and selected case applications once per current, selected finding assessment;
reused cases across findings remain separate applications, not distinct case
designs or a rule-level conformance rate. Unsupported and other outcomes remain
in the denominator. Stale, unselected and differently linked results are excluded;
an absent assessment has no fabricated 0/0 score.
The source repository, version, commit, record,
selected function locations and current target clause must agree. Expanding the
assessment shows the result paragraphs and scope. The finding-level selection may assess
several properties; its score is not a rule-level pass rate. Execution observations
do not create additional cards, groups or sections. Results without a selected
finding card or current CoreDoc binding remain in the snapshot and source records.
Unsupported, unmapped, resource-bound and conditional cases, along with
infrastructure errors, remain in selected accounting. Zero matches do not by
themselves mean a native comparison ran or observed financial failures. Stale
source records or clauses suppress scores. Specialist validation and publication
authorization remain unchanged. If the same finding has a current result
under another rule, the card says “No conformance result linked to this rule”
instead of asserting that the finding was never executed. A stale result says
“Recorded conformance result needs review”; an absent selection says “No selected
conformance result”. Historical reading metadata and contextual native probes
do not establish the current execution status of a complete Core operation.

Code bindings currently target CoreDoc rules only. The “Who does it this way?”
cards group the explicit `implementation_relationship`: `same_approach`,
`partial_match`, `different_policy`, or `related_control`. A match is bounded by
its stated path, inputs and policy; it requires a supporting rationale and
`already_addressed` relationship, never whole-library conformance. Other groups
preserve disagreements and future-domain questions instead of presenting them as
endorsements. A finding without a justified current-rule comparison stays in the
rule library. Shared design ancestry is not independent confirmation.

Only registered, current code sources permit their exact upstream function URLs
on the CoreDoc reader. The publication gate still rejects unregistered destinations,
unpinned branches, unsafe new-tab attributes and upstream links on other pages.
Function names and URLs must match the selected historical record and its pinned locations. This guards
publication consistency; it is not independent verification of upstream behavior.

The “Evidence & context” disclosures show whether a source supports the rationale,
illustrates a risk, clarifies a boundary, supplies context or offers a counterpoint.
They do not imply certification, independent validation or specialist sign-off.
Multiple passages from one study or consultation are not independent evidence.
No completed expert review is inferred from the existence of a Reviews discussion.
Requirements without curated sources receive no endorsement or automatic link.

Before adding or changing a binding, inspect the eligible source, published note
or pinned analysis, current CoreDoc/Spec clause and the existing comparison,
including its limitations. Only publish reviewed, editorially eligible comparisons. Copy
their explicitly reviewed fingerprints; do not refresh hashes as a substitute
for semantic review. Update the publication fingerprint only after reviewing the
new publication text. Every finding remains `pending_validation`.

The builder recomputes the same clause fingerprints used by the comparison indexes
and checks publication contents. Changed or missing sources and changed clauses
suppress their cards and display a recheck note; rebuilding never reapproves them.
Other valid bindings remain visible. Malformed IDs, duplicates, unsupported roles,
invented acceptance statuses, unsafe destinations and escaping source paths fail
publication-data validation. Build and inspect with `npm run learn:build`, then
run `npm run verify`. This remains an editorial view, not a financial validation
or conformance execution stage.

The source documents remain canonical. Links between converted documents point
to their HTML readers, including from the home page and CoreDoc; each reader
also offers its Markdown source on GitHub. Markdown destinations without a
local HTML reader, including detailed governance and tool guidance, link to the corresponding file on
GitHub's `main` branch. Other repository files outside `learn/` also use GitHub
links so the site does not depend on parent directories being published. The readers cover the introductory guide and the
documents linked directly by the home page, CoreDoc and the Legacy Archive; they do not recursively
publish the repository.

The document renderer preserves headings and fragments, paragraphs, lists,
tables, fenced code, emphasis, hard line breaks, thematic breaks, HTTPS autolinks,
paragraph-only blockquotes and the README's local images
and website links. Quote lines must use an explicit `>` marker; nested quotes
and other block structures inside quotes are unsupported. Unsupported
block forms fail generation. Regenerate with `npm run website:build` after changing
any of these sources or their renderer. The publication check requires exact
source synchronization before treating generated release notes as historical
content; it still validates all HTML links and controls. Historical licensing
references in the derived licensing reader retain the source policy's license
exception, with synchronization checked by `npm run learn:check`.

Review the additional readers at desktop and mobile widths for readable prose,
tables and code, keyboard navigation, section links, and no horizontal overflow.

Review CoreDoc discovery and reading at desktop and mobile widths, including
native disclosure keyboard behavior, direct rule links, previous/next navigation,
source references and no-JavaScript access. The five principles and detailed-rule
count describe CoreDoc; the specification requirement count is a separate level.

Review the rendered index at desktop and mobile widths for text/logo balance,
logo contrast, keyboard navigation, and no horizontal overflow. These
static publication checks do not execute a browser or establish general HTML
correctness.

## Publication tree hygiene

The scan omits only root checkout state (`.git`, `.tools`, `node_modules`,
`.npm-cache`, `coverage`, `dist`, and `reports`). Do not include that state in a
release artifact. Symlinks and opaque compressed archives are rejected because
their publication contents are not inspected. Renamed planning copies are
detected through plan filenames and document/milestone headings; maintainers
must also review the proposed file list for other copied development reports.

Exercise the gate on a disposable proposed-release copy during preparation.
Promote only reviewed status and scope text there; preserve requirement meaning,
vector contents, format versions, and CoreDoc evolution metadata. A passing copy
does not promote the checkout. Before tagging, install locked dependencies,
run `npm run verify`, run the separately required `npm run dependencies:audit`,
and run `npm run release:check` on the actual final tree after removing the last
working plan. Record only concise release history in the existing release notes.

## Editorial publication maintenance

The [editorial workflow](../institutional/editorial/maintenance.md) extends the
existing portal without a new website stack. Public generation uses only approved
registry records; draft/restricted records never enter articles, indexes, topics,
related links, search, sitemap or RSS. Existing-reader reuse is explicitly bounded;
new articles require a human receipt bound to content/source hashes. The separate
metadata CI job checks full editorial freshness, while `release:check` validates
current public article sources without depending on the internal backlog.

Use `npm run editorial:scan` to refresh the derived inbox and
`npm run editorial:check` for a non-writing schema/source/workflow check.
The [backlog JSON](../institutional/editorial/backlog.json) owns the planning entries.
`npm run editorial:preview` creates a temporary tree outside the repository and
serves it only on loopback port 8766. It does not modify the deployable Learn tree.
The registry is editable; the public publication manifest 1.1.0 is derived.
Canonical financial content, deployment workflow and source permissions are unchanged.

## Generated discovery validation

The optional [AI visibility method](../institutional/metrics/ai-visibility/README.md)
uses `node docs/tools/ai-visibility.js --check` for method/query/schema validation
and `--records /explicit/private/observations.json` for read-only scoped counts.
Its synthetic tests run separately under `docs/institutional/metrics/ai-visibility/test/`.
It contacts no provider, writes no public output and does not define financial
behavior. Provider records and baseline collection remain outside Core verification;
do not treat readiness, synthetic fixtures or web-search results as consumer responses.

`learn-discovery.js` validates the full registered Learn candidate tree during portal
build/check, reached through `npm run website:build`, `npm run learn:check` and ordinary
`npm run verify`. It checks metadata, current robots policy, sitemap membership,
internal HTML/fragments/reachability and the supported microdata subset without
network access, financial execution, source approval or a dependency on active plans.
See the [website discovery contract](../institutional/website/discovery.md). This
bounded validator complements the existing source/permission and exact interaction
checks; it does not certify general Schema.org validity, live crawler passage or
indexing. No new runtime dependency or JSON-LD script exception is introduced.
