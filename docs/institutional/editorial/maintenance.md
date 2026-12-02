# Editorial maintenance and distribution

Use the [policy](policy.md), [briefs](briefs.md) and canonical [registry](publications.json).
M08 and six manuscripts have [founder acceptance](../decision-log.md#m08-acceptance);
PUB-0011/0013 remain on permission hold. Deployment and external distribution
remain separate. The existing [website workflow](../website/maintenance.md), collection instructions
and institutional/source approval limits remain authoritative.

## Identify, draft and inspect

1. Run `npm run editorial:scan`. Review new/changed source fingerprints in the
   derived inbox. Start with M02's existing opportunities; do not infer research
   quality from a new record or duplicate an article because its title changed.
2. Select an actual reader question, prepare a brief and preserve the source
   identity, version, access extent, contrary evidence and rights. Use a new PUB
   identifier after checking the registry and history; never recycle one.
3. Write canonical English Markdown under `articles/PUB-NNNN.md` and a strict
   registry record. Distinguish the institutional byline, original authors,
   investigator/translator, founder responsibility and AI assistance.
   The accepted Applied knowledge model has two exact exceptions: PUB-0017 uses
   `website/applied/auditability.md` and `applied-auditability.html`; PUB-0018 uses
   `website/applied/monetary-integrity.md` and `applied-monetary-integrity.html`.
   Both remain article-format records using the same source hashes, permissions,
   approval fingerprints, correction and deployment boundaries. Other source/route
   combinations cannot inherit these exceptions. Review trees remain outside `learn/`.
4. Keep visibility `review` or `restricted`. Missing participant/derivative scope
   is a permission hold. Source availability is not permission. Do not add a first-person
   founder story merely because a technical case already exists.
5. Review claims and exact examples against their canonical sources. Internal
   agent checks are assistance, not human specialist validation. Record what is
   actually known and what evidence would reopen the claim.
6. Run the separate editorial source/schema check and generate a review preview.
   Prepare selected distribution variants as internal drafts; no tool posts them.

## Static checklist resource

PUB-0022 is a separate sixteen-question review resource in the existing article
workflow. Its canonical Markdown, source receipts, exact human approval, dates and
visibility use the ordinary registry rules. It is not a third new flagship article,
a financial implementation or an accepted assessment methodology. Question IDs
`CHECK-01`–`CHECK-16` and matching fragments identify editorial questions, not
normative requirements. Every item keeps its question, evidence/purpose, source
and limitation/consumer owner together.

The export design is printable HTML plus a canonical Markdown source link; JSON
and answer export are not selected. No browser answer fields, storage, submission,
telemetry or aggregate score are added. Use the browser's native Print/Save as PDF;
temporary PDFs used in local review are not maintained public exports. Verify that
all question/source/limitation fields survive print and enlarged/reflowed reading.
Shared print styles hide the fixed skip-navigation link along with site chrome
and keep article headings with following content. After a stylesheet change,
regenerate the shared asset version through `learn:build`, then check the resulting
PDF visually as well as checking that source and limitation text is retained.

The auditability guide's body, metadata and original receipt remain unchanged.
Its separately reviewed “Review checklist” component reverses only PUB-0022's
explicit editorial relation to PUB-0017. `render-editorial.js` shows it only when
the checklist is approved/public/cleared (or in an explicit private review).
Draft, held, withdrawn and superseded resources do not appear in public discovery.
Keep the checklist's original contributor credit, AI assistance, uncertainty states
and no-audit/no-certification limits. Substantive changes require the ordinary
impact review and applicable renewed approval, never automatic receipt refresh.

## Commands and isolated preview

Use supported Node `>=24.11.0 <25` and the existing lockfile:

```bash
node --version
npm ci --no-audit
npm run editorial:scan
npm run editorial:check
npm run website:build
npm run editorial:preview
```

Open `http://127.0.0.1:8766/`. Ctrl-C stops the owned loopback server.
`FINKORE_EDITORIAL_PORT` can select another valid port. The command creates a new
`/tmp/finkore-editorial-review-*` tree rather than writing drafts into `learn/`.
The current public build must already pass its non-writing check before copying.
Stale or unregistered generated article files are refused. Symlinked destinations
are rejected, including dangling scanner outputs. No internal backlog, inbox,
distribution package or restricted manuscript is copied. Draft pages have visible
review labels, no canonical claim and noindex/nofollow metadata; the review tree
also disallows indexing. Loopback/development isolation is not an authenticated
multi-user preview service.

`npm run editorial:review` generates the same isolated tree without starting a
server and prints its directory. Public commands have no include-drafts switch.
Regenerate/restart the preview after source edits; it is a snapshot, not live reload.
Retained review screenshots do not belong in the public Learn tree.

## Approval and publication are different events

New public articles need a recorded human decision, cleared source permission and
an exact content receipt. To inspect the fingerprint without granting approval:

```bash
npm run editorial:fingerprint -- PUB-0009
```

After actual approval, record its date, approver, exact scope, PUB ID and fingerprint
in a dedicated section of the existing institutional decision log. Put that
section's path/fragment in `approval.reference`. The section must contain the
same ID and fingerprint; referring to an unrelated M07/M08 acceptance heading is
insufficient. Set status/visibility only to the scope actually approved, keeping
the transition history continuous. A tool cannot supply the human statement or
third-party permission. Recompute/review after body, author, consequential metadata,
source hash or relationship changes; never refresh a receipt to silence drift.

The eight existing M07 presentation records are a finite reuse path bound to
original identities, routes, types, canonical titles, sources and bylines. New
records cannot use `existing_reader` to avoid article approval. Correction or
withdrawal of those original readers must follow their own source/renderer path;
this module rejects article-only states on them. New interviews or specialist
source readers continue through their owning collection registration, with an
explicit reuse-profile review after actual permissions; they must not be
misclassified as a new article to bypass that source workflow.

## Register an already published Core release

The publication registry is the single explicit release-discovery selection.
PUB-0004 retains the original existing-reader profile, `core-2.0.5` identity and
`finkore-core-2.0.5` GUID. PUB-0021 adds `core-2.1.0` through the separate bounded
`release` format; it is not an article or a general existing-reader exemption.

Before adding another release, verify its actual official publication event
read-only and record the tag, UTC `published_at` and versioned GitHub release URL
in its `release` object. A dated heading alone is insufficient. Reuse the canonical
title, opening paragraph, date and exact reader anchor from `docs/releases/README.md`;
use a null body, project attribution and a source receipt. Record the authorized
selection and fingerprint in the existing decision log. Its fingerprint binds
the consequential metadata, event and canonical release section. The 2.1.0
[selection receipt](../decision-log.md#pub-0021-release-discovery-selection) records
the actual event separately from catalog maintenance and article approval dates.

Validation rejects changed events, invented summaries, article bodies, missing
receipts, nonofficial release URLs and unsupported reader aliases. The latest
dated release must match the stable declaration in `spec/README.md` and must have
a public registry selection; future headings or omission fail before public
writes. Future release preparation must update these canonical owners through
the existing release workflow; it must not change the financial declaration just
to satisfy editorial checks. Source changes require impact review before receipt
maintenance. These checks are offline and do not authenticate a human statement
or independently prove a remote publication event.

The public manifest remains 1.1.0; it exposes the release date and stable public
identity. The exact observed event instant remains in the canonical registry and
receipt. RSS uses one `finkore-core-<version>` GUID per selected dated release,
without inventing a midnight `pubDate` or changing historical IDs.

## Record an article publication event

An approved local article may have an unknown actual publication date. Keep it
null until an authorized publication event actually occurs. Then record the real
date and corresponding human publication event, preserving original identity.
Do not insert planned calendar dates, build time or invented midnight timestamps.
Corrections retain the original date and use a meaningful recorded revision/notice.
Deployment and external distribution each require their own actual instruction.

## Public generation and source freshness

`buildPortal` owns the complete public article, index, topic, related-content,
search, sitemap and feed projection. One filtered list supplies every surface.
Draft relationships are omitted too. Only public eligible records with recorded
permissions/approval enter it; unexpected old article/topic files fail the build.
A withdrawn article becomes a reviewed notice/tombstone at its stable URL rather
than exposing the old body. Do not remove material history or assume a local
change cleaned the remote host.

Ordinary website checks remain independent of optional source catalogs. Public
article receipts bind recorded source hashes. The independent metadata CI job runs
`editorial:check` against current canonical sources, and `release:check` checks the
current sources of public articles without depending on the internal backlog.
Source receipts currently bind complete referenced files, so unrelated source
edits can require a conservative impact review. A changed source stops publication validation; review its impact before renewing
approval. Draft source checks do not add raw research catalogs to Core verification.

After source/package/AGENTS changes that affect M05 fingerprints, run:

```bash
npm run metrics:build
npm run editorial:scan
npm run website:build
npm run editorial:check
npm run metrics:check
npm run website:content:check
npm run verify
npm run learn:evidence:check
npm run release:check
```

Use `learn:build` after CSS/asset changes to rotate the existing shared cache UUID,
then keep that UUID for deterministic `website:build` comparisons. No LLM call is
required for any ordinary build. Existing financial sources, conformance outcomes
and operation contracts remain unchanged by editorial maintenance.

## Feed and citation behavior

The existing RSS URL stays `feed.xml`; the original Core GUID stays
`finkore-core-2.0.5`. Article GUIDs use stable publication IDs, not mutable titles.
Only dated public entries enter the feed; unknown historical dates remain null in
the public catalog and visible page metadata. Under the [RSS specification](https://www.rssboard.org/rss-specification),
item publication time is optional, so date-only records describe the known date
without fabricating a time. Author names use the Dublin Core creator extension;
no email addresses are invented. Corrections preserve the GUID, while withdrawal
removes the item and leaves its URL notice. Separate collection feeds add little
value at present and are deferred.

Public manifest 1.1.0 preserves the original four `id` values and legacy fields,
adding `publication_id`, authors/credits, topics, status, nullable dates and revision
information. Consumers requiring exactly 1.0.0 should explicitly adopt the additive
1.1.0 metadata; source CE/MAP/REV identities are not reassigned. The publication
registry is the editable catalog; the public manifest and inbox are derived.

## Channel preparation and visuals

The canonical website article is the full editorial destination. LinkedIn drafts
are concise professional questions/insights, not generic release promotion or
unapproved personal claims. DEV adaptations provide more technical context and
planned canonical metadata; [Forem's documented article fields](https://developers.forem.com/api/v1)
include `canonical_url` and `published`, allowing a separately authorized draft
workflow. M08 calls no platform API, creates no account and posts no Discussion.
GitHub Ideas suits open investigations; Q&A suits a concrete question. Recheck
actual categories and canonical availability before any authorized post.

The editable [social SVG master](assets/social-preview.svg) reuses original logo
bytes and local Aspekta. Review generation fills title/type/PUB/status and embeds
the existing assets; the master is 1200×630. An SVG is an editing/review asset,
not a universal social-platform upload format. Use a reviewed PNG/JPEG export for
platforms that require it, inspect cropping, retain source attribution and remove
the draft label only after approval. Existing public Open Graph artwork is retained.
No portraits, stock finance imagery, fabricated chart data or trust badges are made.

Before external distribution, verify article approval, participant scope, live
canonical URL, exact adaptation/byline, visual, account/category and the explicit
posting instruction. A distribution draft is never a queued automatic action.


## Publication-date and identity inventory — 2026-12-01

This read-only metadata inventory supported technical discovery work. It did not
re-read underlying studies, renew source/review dates, grant permission or approve a
manuscript. Existing original author roles and exact human approval receipts remain
canonical in `publications.json`; source credit is not an editorial-author reassignment.
Approval/review dates below are metadata already recorded, not new independent review.
All sixteen publication records were inspected:

| Record | Status / visibility | Original publication date | Revision date | Approval date | Recorded review date |
| --- | --- | --- | --- | --- | --- |
| PUB-0001 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0002 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0003 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0004 | approved / public | 2026-11-24 | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0005 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0006 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0007 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0008 | approved / public | Unrecorded | Unrecorded | 2026-11-25 | 2026-11-25 |
| PUB-0009 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |
| PUB-0010 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |
| PUB-0011 | awaiting_permission / review | Unrecorded | Unrecorded | Unrecorded | 2026-11-26 |
| PUB-0012 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |
| PUB-0013 | awaiting_permission / review | Unrecorded | Unrecorded | Unrecorded | 2026-11-26 |
| PUB-0014 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |
| PUB-0015 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |
| PUB-0016 | approved / public | Unrecorded | Unrecorded | 2026-11-26 | 2026-11-26 |

Thirteen of fourteen selected public entries have no recorded original publication
date; that is legitimate missingness, not a bulk backfill opportunity. Six approved
article manuscripts remain undated; both held derivatives retain review-only visibility.
PUB-0004 is the preserved historical 2.0.5 release identity with its actual 2026-11-24
date/GUID. The canonical release history and public API separately establish 2.1.0;
adding that current release to editorial/feed discovery remains a distinct correction,
with historical PUB/GUID compatibility preserved. Do not relabel PUB-0004 or treat
approval, Git, HTTP Last-Modified, build or local preview as the publication event.

Article microdata now reflects the existing FinKore editorial-author identity and
source-backed dates only when actually recorded. The [website discovery contract](../website/discovery.md)
defines that bounded presentation. No Article metadata here establishes peer review,
financial correctness, regulatory compliance or a new source reuse permission.
