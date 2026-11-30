# Website interface and historical measurements

M05 introduced the static data interface before the website redesign. The current
M07 portal consumes [learn/data/metrics.json](../../../learn/data/metrics.json)
at build time through the existing renderer; browsers receive static values with
their units and limitations. No runtime metrics service or tracking was added.
See the [current website architecture](../website/README.md).

## Consumption contract

[The public schema](public-metrics.schema.json) defines schema version `0.1.0`.
`definition_version` versions measurement semantics separately from the financial
contract version and each metric's `version`/`definition_hash`. Consumers must
reject unsupported schema versions and use metric IDs, never positional array
indices. There are no guarantees that a display label is a calculation rule.

Each public metric carries its ID, collection/category, label, unit, kind,
definition, value, availability, scope, filters, exclusions, deduplication,
denominator, limitations, unsupported interpretations, publication policy,
lifecycle, approval status and public source references. Group using `collection`
and `category`. Use publication `public_headline` for the candidate prominent
selection and `public_detailed` for expandable detail. M05 approval is
`accepted`, separately from calculation lifecycle `validated`; see the
[approval record](../decision-log.md#m05-acceptance).
The registry marks four primary indicators `public_headline`; its root README
profile additionally selects two detailed context indicators, the scoped-reading
ratio and specification inventory. Those six root displays are explicit in
`readme_sections` in the registry. Future website prominence can choose a reviewed
profile without changing counting semantics.

| Availability | Display rule |
| --- | --- |
| `available` | Display value with its unit, definition and scope. Numeric zero is meaningful. |
| `unavailable` | Value is `null`; say unavailable and show the missing registry or evidence limitation. |
| `not_executed` | Value is `null`; say no current execution evidence, never “0 failures” or “0%”. |
| `not_applicable` | An empty ratio retains zero numerator/denominator and a `null` percent. Do not show 0% completion. |
| `historical` | Display only with a historical label and scope. It is not current assurance. |
| `stale` | Display an explicit stale indication and provenance; do not promote it to current results. |
| `incomplete` / `failed` | Separate execution/collection state from pass counts. A failed pipeline is not a valid zero. |

The current manifest publishes no execution receipt or current execution result.
Its availability vocabulary and tested receipt classifier prepare safe future
integration; adding a real receipt source requires a reviewed adapter and schema.
A receipt needs implementation/version, suite/scope, repository revision and source
fingerprint, environment, date, tool version and result source plus status and
counts. Currentness requires matching source fingerprint and revision context;
a receipt for another input set is stale. Technical generation itself is not such
a receipt. Historical Code execution summary counts remain historical inventory.

The top-level source baseline lists consumed relative paths and SHA-256 hashes;
its digest hashes that ordered list. It includes definitions and calculation code,
not just evidence data. It excludes generated outputs and Git HEAD to avoid circular
final-commit dependencies. It records content identity, not an execution time or
last-verified promise. The build/check does not contact the network. A deployed
static file cannot detect upstream changes by itself. Deployment must include a
fresh checked manifest; on fetch/schema failure show unavailable, without silently
substituting zero or cached unlabelled values.

Example future consumption (no new website script is installed here):

```javascript
const response = await fetch('/data/metrics.json');
if (!response.ok) throw new Error('Metrics unavailable');
const manifest = await response.json();
if (manifest.schema_version !== '0.1.0') throw new Error('Unsupported metrics schema');
const readings = manifest.metrics.find(m => m.id === 'code.scoped_reading_ratio');
// Render readings.value only with its unit, availability, denominator and limitations.
```

## History contract

[The index](../../../learn/data/metrics-history/index.json) lists explicit snapshot
files, their dates, kinds, definition versions, content fingerprints and snapshot
SHA-256 hashes. Paths resolve relative to the index directory. The
[snapshot schema](snapshot.schema.json) preserves values, units, availability and
per-metric definition hashes, plus source input hashes and revision context.
Existing snapshots are immutable; ordinary generation refuses changed, missing
or unregistered history files. There is no automatic date-based snapshot on every
build, commit or CI run. M05 acceptance preserves explicit snapshots on maintainer
request. No recurring calendar cadence was selected or scheduled; a future
recurring policy needs its own decision.

The initial baseline is a contemporaneous measurement of the 2026-11-25 working
tree. Its revision context identifies the checkout's HEAD, while its input hashes
identify accepted uncommitted changes and new M05 work. It is not a claim that
those bytes already existed in that commit. There is one baseline and no measured
growth series. Earlier release counts and execution summaries were investigated,
but no prior metrics manifest with equivalent definitions was available. No
historical metrics are backfilled from today's data or copied prose counts.

A future reconstruction requires a real source checkout, its exact commit date,
all needed canonical sources and matching tool semantics. The explicit command
checks all consumed evidence/contract inputs against that commit's Git blobs;
its limitations note must describe modern calculation tooling and gaps. Older
checkouts without required catalogs are unsupported until a bounded, reviewed
historical adapter exists. No reconstruction was performed in M05.

Compare only registered integrity-checked snapshots. A metric is comparable only
when its definition hash, unit and availability match and values are available or
historical. A missing/removed metric remains `null`, never zero. Scalar deltas and
ratio numerator/denominator deltas are data, not a growth narrative. Distributions
retain their values for explicit analysis; no invented quality or aggregate growth
score is calculated. Definition/scope changes, deduplication, reclassification,
removal and corrections require explanation. A larger denominator can reduce a
percentage without reducing completed work. Keep original snapshots even when
current values are corrected.
