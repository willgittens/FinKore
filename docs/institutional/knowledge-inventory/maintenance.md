# Inventory maintenance

## Responsibilities and outputs

Curate [inventory.json](inventory.json) for selected contextual assets,
relationships and editorial judgments. The existing collection catalogs retain
all source records and source-specific statuses. Edit the human guides for
coverage, audience routes, founder attribution, gaps and counting definitions.
Do not edit the generated assets, editorial view or snapshot by hand.

The optional [maintenance tool](../../tools/knowledge-inventory.js) uses the
existing Node/Ajv dependency and writes only `assets.md`,
`editorial-opportunities.md` and `snapshot.json` in this directory when invoked
with `--write`. Without that flag it validates without writing. It reads source
metadata and counts records, never calculates a financial result or runs a
FinKore operation. There is no public metrics service, CI workflow, dependency
on global evidence for normative verification or automatic publication.

```bash
node --version
npm ci --no-audit
node docs/tools/knowledge-inventory.js --check
node --test docs/institutional/knowledge-inventory/test/knowledge-inventory.test.js
node docs/tools/knowledge-inventory.js --audience Auditors --find approval
```

For curation changes, run `node docs/tools/knowledge-inventory.js --write`,
inspect all three generated diffs, then repeat `--check` and optional tests.
Run the repository's normal `npm run verify` for meaningful changes. No npm
scripts or workflow changes are necessary. Optional inventory tests live here,
outside the root `docs/tools/test` pattern, so financial artifact verification
does not become dependent on evidence discovery data.

## What checks establish

The tool checks the schema, unique inventory IDs, contained real source paths,
JSON pointers, canonical record IDs, Markdown anchors, relationship endpoints,
related/contradictory references, editorial asset references and readiness
consistency. A Normative classification needs an owning Core source. All
discovery relationships have no normative effect. It compares the three derived
views and checks Git changes in the declared canonical source scopes against
the investigation baseline.

These checks do not determine financial adequacy, source truth, source
independence, consent, the quality of editorial judgments, or whether a cached
remote page is current. They do not substitute for original-source review or
the source-specific validators. A title or ID match is only referential
integrity, not proof that the quoted scope supports the claim.

## Change procedure

1. When canonical records, a release, a publication selection or program stage
   changes, compare `git diff <baseline> -- <source-scope>` and the owning source.
   Read source-specific curation/approval limits before editing discovery prose.
2. Reuse canonical IDs. Add a `KI-ASSET-*` annotation only for distinct contextual
   value; use an existing catalog route for routine source growth. Do not create
   a second record list simply to increase inventory volume.
3. Preserve the previous reviewed baseline until the changed relationships and
   dependent copy have been substantively rechecked. Then explicitly update the
   baseline commit/date, coverage, source versions and affected review dates.
   Generation never performs that acceptance automatically.
4. New external context must be separately authorized and scoped. Record its
   actual access, reading extent and edition; failed fetches stay failed. Never
   label reusing a notebook as newly reading its original publication.
5. Retire or supersede discovery annotations with a reason and successor in the
   existing curation/gap documentation. Preserve old IDs in Git and do not reuse
   them for unrelated knowledge. A deleted canonical reference should fail the
   checker until deliberately repaired; do not manufacture a replacement source.
6. Promote or reject candidate relationships only after checking their exact
   source/target meaning. Record supporting canonical curation when established;
   never promote an inferred link into financial traceability through this layer.
7. Recheck editorial attractiveness, evidence readiness, attribution and
   publication restrictions independently. A public source or accepted identity
   does not authorize a new interview excerpt, specialist publication or release.
8. Rebuild, validate and review the resulting diff. Keep human guides consistent
   with snapshot units. New public metrics and website generation remain later
   milestones, requiring their own reviewed design and authorization.

## Reproduction and limitations

The baseline is [recorded](baseline-and-coverage.md#reproducible-baseline),
including branch, full commit and institutional acceptance. After these files
are versioned, inspect that inventory version together with its pinned source
commit; source checks intentionally fail on unreviewed source changes. The
branch name is context, not a prerequisite for using a disposable checkout.

No copied upstream code, source quotation archive, extra fingerprint/provenance
report or authoritative global-index edit is created. The requested milestone
report/checklist is retained only under this task's explicit instruction,
following the same bounded exception as Milestone 01. It creates no new release
procedure or verification dependency on planning material.

## Use after later accepted milestones

The M09 reassessment on 2026-11-26 retained this dated baseline. Current canonical
reference validation and the eight inventory tests passed; the full frozen-source
`--check` still reports later accepted communication/website changes. Do not call
it a current snapshot pass or silently rebase it. Use the checked M05 metrics and
M08 publication selections for current public counts/permissions. A future bounded
inventory refresh must review the changed annotations and source relationships
under the procedure above. See the [actual M09 result](../relaunch/milestone-09-report.md#executed-validation).
