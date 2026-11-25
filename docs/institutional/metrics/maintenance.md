# Maintaining the metrics layer

Use Node `>=24.11.0 <25` following the [toolchain guidance](../../tools/README.md).
The separate metrics job additionally requires Python 3.10+ to run the existing
Research Catalog source validator. It uses no third-party Python packages.
Legacy and Reviews also reuse their existing Python validators in read-only
preview mode; their saved navigation freshness remains a separate state.
Core `npm run verify` remains independent of evidence catalogs and Python.

## Build and validate

```bash
node --version
python3 --version
npm ci --no-audit
npm run metrics:build
node docs/tools/build-learn-pages.js
npm run metrics:test
npm run metrics:check
npm run verify
```

`metrics:build` explicitly writes the public JSON, generated audit, registered
README blocks and history index. It never changes original evidence or creates
snapshots implicitly. `metrics:check` (also the tool's default) recalculates and
byte-compares without writes. Stale-output failures name affected files and,
when the old manifest is readable, changed metric IDs. Source failures identify
the owning check; correct that source first instead of editing derived values.

Only selected README blocks are replaced between exact unique
`BEGIN GENERATED FINKORE METRICS` and `END GENERATED FINKORE METRICS` comments.
Missing, reversed, duplicate or inline markers fail before writes. Other README
prose is preserved. Regenerate linked Learn readers with `build-learn-pages.js`;
this preserves the existing CSS cache version. Full `learn:build` is appropriate
when deliberately refreshing all Learn assets. Do not manually edit generated
HTML, audit, metric JSON or history index.

Source fingerprints hash ordered consumed input paths and bytes, including
schemas and calculation dependencies. Neither wall-clock time nor HEAD is part
of ordinary generation. Generated outputs/history are excluded from their own
source baseline. A new Git commit containing identical source bytes needs no
artificial regeneration. Source-specific versions remain separate from metric
schema, metric definitions and financial contract versions.

The collector validates the whole public source set on every relevant run. It
reuses existing validators instead of maintaining an incremental cache with
additional invalidation semantics. The generation cost is local metadata reads
and source checks, with no downloads, financial implementation or network.
The report records measured runtime. Tests use synthetic metadata and disposable
copies; they never execute financial operations.

## Change definitions and sources

1. Find the owning source and its instructions. Never infer a metric from a label,
   filename, keyword frequency or a planned activity. Verify source publication
   authorization, identities and structured classifications first.
2. Add a stable, namespaced ID to the [registry](metric-registry.json), with unit,
   kind, scope, filters, identity/deduplication, inclusion, exclusion, availability,
   lifecycle, publication, approval, limitations and any explicit numerator and
   denominator. Register the source collection and public locators if new.
3. Extend the matching adapter and typed calculation map in
   [metrics.js](../../tools/metrics.js) for a new counting unit or selector.
   Reuse collection validators. Add consumed-file provenance and meaningful
   negative tests. Do not repurpose an existing ID for another unit.
4. Review privacy and institutional claims. Internal/experimental/proposed metrics
   cannot enter public output merely because they have a number. Unsupported
   values remain `null` with an explicit availability. There is no need to create
   an internal manifest without an actual restricted use case.
5. Change a metric's version and the overall definition version when counting
   semantics change; update schemas for format changes independently. Display-only
   label corrections need not break definition comparability. Preserve retired
   IDs in history and mark definitions deprecated instead of recycling them.
6. For corrections, update the owning source/definition and explain the scope.
   Regenerate current outputs and review differences. Historical snapshots remain
   unchanged. Select a new measurement when needed, with a correction note.
7. Run the commands above and review the complete source/output diff. Separate
   calculation validation, institutional acceptance and publication authorization.

## Explicit snapshots and comparison

The accepted M05 policy uses explicit snapshots on maintainer request. No recurring
schedule or historical reconstruction is activated by milestone acceptance.

Finish definition/source changes and generate fresh outputs before creating a
snapshot. Use an explicit unique ID, actual UTC measurement day, checked-out
40-character Git revision context and limitations note. Example for this baseline:

```bash
npm run metrics:snapshot -- --snapshot m05-2026-11-25 \
  --date 2026-11-25 --kind contemporaneous \
  --revision 1d5c79d886e2eea3e469d9acc11574e783780fe7 \
  --note 'Initial M05 working-tree measurement; source hashes identify uncommitted inputs. No earlier growth is inferred.'
npm run metrics:check
```

A contemporaneous date must equal the actual UTC day. This example is not an
instruction to reuse that historical date or revision for a future measurement.
Use `--kind reconstructed` only in a verified historical source checkout, with its
commit date and a note identifying modern tooling and limitations. Do not repair
an old snapshot in place or invent history from today's data.

```bash
npm run metrics:compare -- \
  --compare learn/data/metrics-history/m05-2026-11-25.json \
  --with learn/data/metrics-history/m05-2026-11-25.json
```

The self-comparison is a safe mechanics check, not an evolution claim. Substitute
another registered snapshot only when one actually exists. Consult
[comparability boundaries](website-and-history.md#history-contract) before reuse.

## CI and maintenance boundaries

The existing [Verify workflow](../../../.github/workflows/verify.yml) keeps its
original `Verify repository` job and adds an independent `Metrics transparency`
job. It has read-only contents permission, pinned checkout/setup actions, no
repository secrets, no credentials persisted, no publishing and no financial
execution. A path detector runs full metadata checks for source, tool, registry,
output, README, package or workflow changes. Unrelated paths skip dependency
installation and checks. Dispatch and missing/shallow comparison bases run
conservatively. PR comparisons use the merge checkout's first parent; push
comparisons use the event's before SHA when available.

CI installs the lockfile, checks Python, runs `metrics:test` and non-writing
`metrics:check`. Local tests exercise the actual shell path logic. Learn deployment
is unchanged and still publishes only its existing scoped tree. No remote CI run
or deployment has been observed as part of M05. The optional M02 inventory and
shared Experts index checks retain their historical freshness findings; do not
rewrite them merely to update public numbers. Dependency vulnerability review is
a separate network command and is not implied by these checks.
