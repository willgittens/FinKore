# Academic Research

What can a publication tell us about monetary precision, preserved history or
financial controls—and what does it leave unanswered? FinKore's research collection
connects those questions to source readings and critical interpretations, preserving
access limits, alternative explanations and negative conclusions.

## Start reading

- [REV-0001 — Exact monetary meaning and calculation scale](allFindings.md#rev-0001)
  separates explicit precision choices from a universal currency-wide scale.
  The retained review does not independently validate the paper's calculations.
- [REV-0011 — Editing and committed history](allFindings.md#rev-0011) rejects a
  proposed conflict whose source did not establish the lifecycle stage. The
  missing context stays unresolved.
- [Read by financial question](allFindings.md#reviewed-considerations) to find
  evidence on approval facts, retries, financial history, and what verification
  establishes. The considerations link to source passages and their limits.
- [Open research questions](allFindings.md#open-research-questions) identify
  specific gaps that may justify another source reading.

Discovery is not reading. Metadata, abstracts, partial text, reported full reading
and inaccessible attempts remain distinct. A critical consideration does not imply
academic endorsement, independent financial validation or acceptance of a rule.
For a complementary practitioner perspective, follow
[the precision demonstration](../../docs/institutional/research-methodology/cases.md#case-b-complementary-perspectives).

Return to [Experts](../README.md), read
[the methodology and its proposal status](../../docs/institutional/research-methodology/README.md)
or [suggest a source or correction](../../CONTRIBUTING.md#contribute-knowledge).

<a id="cumulative-research-memory"></a>

## Active research records

<!-- BEGIN GENERATED FINKORE METRICS -->
Source snapshot `713c9144f1fe` (content fingerprint; no financial execution).

- **239** — [Retained publication identities](../../docs/institutional/metrics/metric-definitions.md#research-publications).
- **8** — [Works with abstract-only reading](../../docs/institutional/metrics/metric-definitions.md#research-abstract-reviewed).
- **214** — [Works with partial-text reading](../../docs/institutional/metrics/metric-definitions.md#research-partial-text).
- **16** — [Works with reported full-text reading](../../docs/institutional/metrics/metric-definitions.md#research-full-text).
- **1** — [Works with metadata only](../../docs/institutional/metrics/metric-definitions.md#research-metadata-only).
- **0** — [Works with inaccessible reading attempts](../../docs/institutional/metrics/metric-definitions.md#research-inaccessible).
- **241** — [Current critical research considerations](../../docs/institutional/metrics/metric-definitions.md#research-current-considerations).

[Definitions and interpretation](../../docs/institutional/metrics/README.md) · [Public data](../../learn/data/metrics.json).
These units are separate: recorded activity and published cases do not establish
independence, financial correctness, completed audits or implementation conformance.
<!-- END GENERATED FINKORE METRICS -->

The catalog retains sources cited by current evidence or tied to a specific
[open question](allFindings.md#open-research-questions). The current review is
authored in [allFindings.md](allFindings.md). Session snapshots preserve the source
versions and original reading notes behind it.

| File | Use |
| --- | --- |
| [allSeen.json](allSeen.json) | Reading attempts, extents and follow-up for retained works. |
| [allPublications.json](allPublications.json) | Stable work IDs, publication metadata and exact occurrence locators. |
| [allFindings.json](allFindings.json) | Retained original findings and current REV/EVD records for traceability. |
| [allSessions.json](allSessions.json) | Retained session topics, inputs and format warnings. |
| [catalog/state.json](catalog/state.json) | Registry of identities, redirects and imported files. JSON views are regenerated from this state, the verified session snapshots and the current Markdown. |
| [Traceability](traceability.md) | Curated comparisons by requirement, financial domain and consideration. |

## Update after each session

Begin with a financial engineering question. Consult [existing considerations](allFindings.md#reviewed-considerations)
and use the previous reading when its edition and purpose match. Record a
specific reason to revisit a source. Extend an existing consideration when
new evidence supports, qualifies or challenges the same claim.

1. Look up retained sources by identifier. Run the read-only catalog check
   if its freshness matters for a reuse decision.
2. Keep the new manifest and reading notes in the same `manifests/` session.
   Record the source version, what you read, where you found the evidence
   and any missing context. Cite the earlier session when reusing its work.
3. Connect useful evidence in `allFindings.md` to its session-qualified finding.
   For an open question, cite the imported `work:` ID in backticks under
   [Open research questions](allFindings.md#open-research-questions). If the
   work has no active entry, import the session and look up its source alias
   in [catalog/state.json](catalog/state.json).
4. Import the inputs, link the review to the snapshots, and check the result
   before discarding staging files. Rebuild the comparison and shared indexes
   when a consideration or binding changes.

Use Python 3.10+ and the standard library from the repository root.

```bash
python3 experts/research/tools/consolidate_research.py --unify-links
python3 experts/research/tools/consolidate_research.py --check
npm run experts:build
npm run experts:check
```

`experts:build` refreshes both the local research comparison views and the shared
index. Use the consolidator's `--lookup` for a source search and the
[local comparison tool](#research-to-contract-traceability) to inspect an
individual relationship.

The standard import command without `--unify-links` also works when the report
links already use snapshots or the review is still in progress. Use
`--research-root` to select a different tree. The check rejects stale views,
missing or corrupt inputs and incompatible versions.

For changed public metrics, follow the
[website build workflow](../../docs/institutional/website/maintenance.md#local-build-and-review).
PUB-0014 binds the whole `allFindings.md` file. An edit elsewhere in the review
can therefore require an [editorial source-impact review](../../docs/institutional/editorial/maintenance.md#public-generation-and-source-freshness).

## What “already seen” means

`allSeen.json` distinguishes inaccessible, metadata-only, abstract-only, partial
and reported full-text reading. Unrecognized formats are flagged for manual
review. A discovery result or download record does not count as reading. The
greatest reported extent informs lookup, and the reading entries preserve the
context of individual attempts.

Reuse initial triage only for a compatible question and edition. A title match
can guide discovery. Compare identifiers and `identity_conflicts` before deciding
that two records describe the same work. Different DOIs stay separate, including
preprints or deposits where equivalence is unresolved. Compatible aliases retain
stable `work_id` values and explicit redirects when identities merge.

## Research-to-contract traceability

Edit only the `curation` section of [traceability.json](traceability.json).
Each relationship names a bounded claim, what the source established, an exact
contract clause and the limits of the comparison. A binding can illustrate a
risk or qualify a claim. Its evidence role is distinct from the contract
relationship.

The builder regenerates the resolved clause and source indexes and flags
changes for re-review. Check a target or consideration with
`build_traceability.py --target MONEY-ROUNDING-001` or
`build_traceability.py --finding REV-0001`. Reassess the exact relationship
before updating a reviewed fingerprint. Pending and negative findings stay
visible. Editorial eligibility, permission and normative acceptance each have
their own records. [Tool commands](tools/README.md#research-to-contract-traceability) ·
[Traceability schema](schemas/traceability.schema.json).

For a classification claim, compare [the limits of correlation](traceability.md#map-0030)
with [who provided the reference labels](allFindings.md#rev-0217).
For audit capture, [MAP-0036](traceability.md#map-0036) leaves open how to establish
which events should have been captured. [Open evidence questions](../README.md#open-evidence-questions).

## Identity, context, and preserved information

- `work_id` identifies a publication. `session_id/FND-*` identifies an original
  finding. PUB labels used in staging are local to that session.
- A publication occurrence points to an immutable manifest snapshot and a JSON
  pointer. Notebook findings and readings point to a snapshot, heading and line.
  `source.path` on these records identifies the historical import path.
- Current REV/EVD rows point to `allFindings.md` with its exact content digest,
  heading and line. Quotes and reader interpretations stay in that report.
- When a review pins a manifest and notebook edition, `input_compatibility`
  reports whether those inputs still match. An unverified or changed input calls
  for source review. It does not update the evaluation automatically.

Read retained input bytes with `gzip -dc experts/research/catalog/snapshots/YOUR_SHA256.gz`.
The digest checks file integrity. For source attribution and access limits,
consult the reading notes. Historical download records describe reported
downloads. The active workflow reads publications on the web.

<a id="resume-an-evidence-completion-pass"></a>

## Follow an open research question

The December 13 campaign closed after reassessing 504 of 876 registered
identities. Those totals describe the campaign. The current measures describe
the retained inventory and active evidence. Use the
[open research questions](allFindings.md#open-research-questions) to select a
specific next investigation.

Earlier reviews and retired session material remain at
`69e0644f8c3cf6d690463ee96912c251cfcee058`. Read the earlier report with
`git show 69e0644:experts/research/allFindings.md`. Retrieve a retired input with
`git show 69e0644:experts/research/catalog/snapshots/YOUR_SHA256.gz | gzip -dc`.

## Persistence, interruptions, and evolution

Preserve `catalog/` and `allFindings.md`. The catalog validates retained snapshot
bytes and writes the state and views through atomic file replacement under a
POSIX lock. Rerun the same command after an interruption. Versioned session inputs
remain available to support active records. Git preserves earlier committed
reviews, so an ordinary import does not take a copy of the cumulative report.

The [catalog schema](schemas/catalog.schema.json) remains version 1.1.0.
The legacy `review_revisions` list stays empty. The `current_review` fingerprint
identifies the live report. The format is independent of FinKore Core and the
staging manifest. Keep stable IDs and exact source references when migrating a
catalog. [Local tests](tools/README.md#testes-locais).
