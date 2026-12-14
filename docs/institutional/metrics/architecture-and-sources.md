# Metrics architecture and source boundaries

Prepared and accepted on 2026-11-25; see the
[explicit approval](../decision-log.md#m05-acceptance).
The baseline was commit `1d5c79d886e2eea3e469d9acc11574e783780fe7` on
`feature/finkore-reposition`, with 29 existing modified files carrying accepted
Milestones 01–04 updates. Those edits were preserved. Content fingerprints identify
the measured working tree; the commit alone does not describe its contents.

## Authority and implementation

| Concern | Authority |
| --- | --- |
| Metric identity, unit, inclusion, exclusion, denominator, deduplication, lifecycle, publication and version | [Registry](metric-registry.json), constrained by its schema and calculation type checks. |
| Original knowledge, attribution, approvals and classifications | Owning collection's canonical records and instructions; no new knowledge store. |
| Financial obligations and precise behavior | CoreDoc then `/spec`; metrics cannot amend them. |
| Current calculated values and display metadata | Generated [public manifest](../../../learn/data/metrics.json). |
| Public prominence | Registry publication policy and explicit README selections; accepted with M05. |
| Historical measurements | Explicit immutable files and integrity index under [metrics-history](../../../learn/data/metrics-history/index.json). |
| Financial execution results | Consumer-owned execution evidence; no current repository receipt exists. |
| Human presentation | Generated audit and bounded README blocks; future website consumes the manifest. |
| Technical validation | Existing source validators plus the separate metrics tests and freshness command. |

The domain-neutral [tool](../../tools/metrics.js) reads canonical sources and
reuses `loadEvidence`, CoreDoc/requirement parsers, conformance, traceability,
Agentic and architecture validators. Research uses its existing Python
consolidator in non-writing `--check` mode, including retained snapshots and
view generation checks. Ajv validates registry, source and output schemas.
Legacy and Reviews reuse their owning Python validators in non-writing preview
mode for quote, binding and source safeguards without refreshing saved navigation.
It does not calculate any financial outcome or execute an implementation.

The generator validates the full input set and every README boundary before
writing. Missing, malformed, conflicting, unapproved registered or stale source
records fail generation; no previous value silently substitutes for failed input.
Writes use per-file temporary files and rename. A later failure can leave a
partially updated output set, which the non-writing check detects. Inputs are
rechecked before writing. Paths and resolved links must remain inside the checkout.
No files are downloaded and no external API is consulted.

## Taxonomy and counting map

Definitions distinguish direct counts, derived counts, distributions, ratios and
execution results. Categories cover collection inventory, investigation progress,
source maturity, traceability, contract inventory, verification, implementation
scope and institutional participation. The complete rules are in the generated
[audit](metric-definitions.md); these are the source-level boundaries.

| Collection | Canonical records and identities | Important boundary |
| --- | --- | --- |
| Code Evidence | `repositories.json` project IDs and pinned edition IDs/commits; `rules/*.json` rule and evidence IDs; local `traceability.json` records and selected sources. | Editions, projects, helper functions, observations, comparisons and publication selections are distinct. `complete` describes the registered reading scope. |
| Academic Research | `catalog/state.json`, `allPublications.json`, `allSeen.json`, `allFindings.json`, retained snapshots, current review Markdown and local curation. | Retained `work_id` identities, original `origin_id` findings and active `REV` IDs are distinct. Materialized review versions count the records indexed from the current report. |
| Legacy | Registered interviews and mappings in local `traceability.json`, explicit approval/attribution headers and registered Learn readers. | Only approved registered public interviews; distinct normalized registered names do not prove globally independent people. Unregistered drafts are not scanned. |
| Reviews | Registered reports and mappings, consecutive numbered answer anchors, registered report readers. | Reports, answers and comparisons do not establish completed engagements, discipline counts or specialist independence. |
| CoreDoc and specification | Structured CoreDoc sections, requirement clauses from spec Markdown, domains in spec index, consolidated portable error table. | Principles, foundation rules, requirement IDs, documents, domains and error codes remain separate. No keyword-occurrence counting. |
| Conformance | Only `manifest.json` suites/files/vectors, validated stable vector IDs and `traceability.md`. | Traceability coverage is not implementation execution; conformance-local labels are not extra Agentic operations. |
| Agentic | Validated operation registry/descriptors and unique error references. | Referenced error subset is not the complete specification error catalog. |
| Implementations/institutional | Validated specification-only architecture; explicit absence of reliable participation/validation registries. | Maintained financial implementations are zero within this repository's declared scope; external implementations and engagement totals are unknown. |

Reading distributions use every registered edition or retained canonical work, including
pending and inaccessible records. The Code completion ratio is completed editions
divided by all registered editions. Coverage uses `COVERED` requirements divided
by all active spec requirement IDs; PARTIAL and NOT DIRECTLY TESTABLE remain
visible. Percentages round record ratios to two decimal places, nearest with ties
upward. An empty eligible inventory has numerator/denominator zero and percent
`null` with `not_applicable`. This is metadata formatting, not Money arithmetic.

Stable identities, schema checks, referential checks and current-version filters
prevent repeated representations from inflating a unit. Cross-collection
relationships are retained as relationships; there is no global count of unique
knowledge, people, financial rules, independent validations or quality.

Public output contains only approved public source references and aggregate
metadata, without raw interview answers, contact details or private draft content.
Public manifest eligibility combines public publication policy with an implemented
or validated lifecycle. Experimental, internal-only and proposed definitions are
excluded. No internal value manifest is needed for this public corpus. Unknown
institutional metrics appear as explicitly unavailable entries, without numeric
claims. GitHub popularity remains experimental and is excluded entirely.

## Discovery and discrepancy register

Earlier mechanisms investigated included the M02 inventory generator and snapshot,
Research Catalog consolidator, collection traceability tools, shared Experts index,
Learn generators, Core verification scripts, package commands and both workflows.
They retain their responsibilities; this layer does not replace their canonical data.

| Observation | Evidence and disposition |
| --- | --- |
| Agentic CLI said “portable errors” for descriptor references. | The complete spec catalog and unique Agentic reference set are different sets. Correct only the CLI label to “unique portable error references”; no codes or validation semantics change. |
| Historical Research review rows included successive versions. | The working catalog now indexes one current report. Earlier generated counts keep their original definitions and source snapshot. |
| Shared Code navigation includes local comparisons and selected interpretations. | Preserve the two units; do not add navigation entries to observations or call them independent findings. |
| Manifest suite count differs from financial domain count. | These are different registered units, not an inconsistency to “repair.” |
| COVERED rows, vectors and old pass summaries resemble test-success indicators. | Label them traceability, published cases and historical summaries respectively. Do not aggregate historical passes/case applications across suites into a project pass rate. |
| Optional shared Experts check was already stale. | Research/Legacy generated `resolved.contract.repository_revision` records `55dd866…`, while the current fingerprint resolves `b36794d…`. Local curation is used; M05 does not rewrite evidence or claim that index is current. |
| Optional M02 inventory check detects its historical public-prose inputs changed after M04. | Keep its dated assessment and historical values. M05 supplies current counters instead of rebasing the accepted historical inventory. |
| Public prose repeated manually dated counts. | Replace only selected count paragraphs with bounded generated blocks, keeping historical measurements labeled and preserving surrounding accepted copy. |
| Participation, consultation disciplines and financial coverage lack reliable current registries. | Publish availability and `null`; do not infer activities from filenames, titles, prose mentions, Git authors or report count. |

These are semantic distinctions and inherited freshness findings. None supplies
evidence of an incorrect historical value merely because today's count differs.
