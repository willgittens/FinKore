# Website maintenance and publication

The site is generated from explicit canonical sources. Start with the
[architecture and source mapping](README.md) and preserve the accepted
institutional direction, source authorship and existing technical gates.

## Local build and review

Use Node `>=24.11.0 <25` from the machine or repository-local `.tools`, as described
in [tool setup](../../tools/README.md#supported-node-setup). From the repository root:

```bash
node --version
npm ci --no-audit
npm run website:build
npm run website:preview
```

Open `http://127.0.0.1:8765/`. Stop the server with Ctrl-C. An optional
`FINKORE_PREVIEW_PORT` selects another loopback port. The preview serves only
existing files under `learn/`; it performs no build or remote publication.

`website:build` preserves the current CSS version and deterministically renders
CoreDoc, all registered readers and the portal. Use the complete `learn:build`
after CSS/asset changes to rotate the existing shared UUID and refresh the
existing saved evidence export. All generated HTML/CSS must travel together.
`learn:build` intentionally chooses a new cache UUID each time; deterministic
content comparisons use the same saved UUID with `website:build`.

When canonical metadata or metrics change, regenerate M05 first, then readers:

```bash
npm run metrics:build
npm run website:build
```

When a selected evidence source changes, use its existing collection curation
and publication workflow first. Rebuild the existing evidence export if needed,
then refresh only the explicit public projection:

```bash
npm run learn:build
npm run website:content:build
npm run website:build
npm run website:content:check
```

If the first build rejects a changed public-source hash, that is a safe stop,
not permission to replace the historical text. Review the selected publication,
then execute the content refresh and regenerate. Refresh can retain historical
Code interpretations through the existing `historical_publications` mechanism;
it must not replace them with a newer explanation merely to pass a check.

## Content changes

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

The public projection is a strict allowlist: registered public Code, Research and
Legacy metadata only. Its refresh rejects unknown fields/kinds and unexpected
status changes. Normal checks compare selected public source fingerprints and
historical publication content, while the separate source freshness command
checks optional raw catalogs. Do not make normative verification require the
optional global Experts index. No tool can grant publication authorization.

## Publication foundation for M08

The delivered finding template already supports a question, topic, stable source
identity, review/access profile, body, caveats, citation/source links and related
reading. `learn/data/publications.json` supplies a small versioned editorial
manifest with title, route, category, source authors, explicit editorial
attribution, review status, topic, canonical path and nullable publication date.
The release feed is derived from the actual release record. M08 can add separately
approved publication dates/bylines and feed entries without a new hosting system.

For a genuinely new approved article, keep its canonical Markdown in an agreed
existing documentation/collection location, register a complete reader or extend
the bounded finding registry, and test attribution, metadata, dates and links.
An article is not automatically authorized because its source is in Git. There
is no automatic whole-directory publishing, synthetic author/date generation or
unapproved M08 article production in M07.

## Validation and deployment preparation

Run applicable source checks before the full local artifact gate:

```bash
npm run website:content:check
npm run metrics:test
npm run metrics:check
npm run verify
npm run learn:evidence:check
npm run release:check
```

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
