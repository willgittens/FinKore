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
4. Keep visibility `review` or `restricted`. Missing participant/derivative scope
   is a permission hold. Source availability is not permission. Do not add a first-person
   founder story merely because a technical case already exists.
5. Review claims and exact examples against their canonical sources. Internal
   agent checks are assistance, not human specialist validation. Record what is
   actually known and what evidence would reopen the claim.
6. Run the separate editorial source/schema check and generate a review preview.
   Prepare selected distribution variants as internal drafts; no tool posts them.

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
