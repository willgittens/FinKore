# Release, delivery and planning quality criteria

This defines future acceptance; it does not announce a release, update versions, authorize production or create a release summary. Actual concise release history belongs only in `docs/releases/README.md`. Current Core remains **2.1.0** throughout planning. P0/material defects require correction or explicit exclusion of the affected feature with a coherent approved slice; no marketing/discovery goal overrides financial correctness or permission.

## Candidate requirements and accountable owners

| Requirement | Measurable acceptance | Verification / owner |
| --- | --- | --- |
| Scope and existing functionality | Selected Foundation/MVP tasks meet their criteria; all 98 starting routes and inventoried existing fragments retained; four original prompts and six approved originals preserved | Manifest/task evidence, migration checks, generated output diff; CODEX prepares, MAINTAINER accepts. |
| Core integrity | No unintended changes to financial requirements, errors, stable IDs, operation effects or CoreDoc evolution metadata; current conformance artifacts preserved | Diff vs 2.1.0 plus `npm run verify`; HYBRID source-first review. Actual defect follows separate governance. |
| Applied knowledge | Two evidence-backed approved readers, concrete problem/scenario/risks/limits and source/version links; reachable within three links or justified exception | M04 model, registry/source/UX tests; HYBRID. |
| Reference architecture | One non-normative guidance chapter, responsibility matrix and two accessible diagrams; consumer implementation/persistence/authorization boundaries explicit | M05 clause/diagram review; HYBRID. No runtime framework claim. |
| Editorial | Two new manuscripts have human fingerprint approval/rights; eight approved original/new article readers as applicable; held derivatives excluded from every public output | `editorial:check`, selected source checks, draft/hold negative fixtures; MAINTAINER approval / CODEX generation. |
| Release discovery and dates | Actual current release added without changing historical 2.0.5 PUB identity/GUID; unrecorded article dates remain null; actual publication event recorded separately | Registry/schema/feed fixtures; CODEX, human date/approval review. |
| Search/navigation/relationships | Current search/error/safe-rendering behavior preserved; MVP pages present; one static explorer over actual allowed edges with direction/limits/source/version, stable URLs/no-JS | Search/explorer negative tests, no orphan new pages, link/fragment crawl; CODEX. |
| Checklist/prompts | One unscored source-backed checklist; three new source-checking prompts plus originals; no financial operation, private input submission or unsupported compliance output | Source/item/export parity, no-JS/print/clipboard/profile checks; HYBRID. |
| Metadata and indexing | Complete registered tree has valid unique title/description, canonical, language, OG, truthful visible structured data; sitemap/public-selection parity, no unexpected noindex/robots defect | Domain-neutral negative fixtures plus authorized live headers/host checks; CODEX/HYBRID. Genuine indexing/ranking success is not required. |
| Crawler policy | Search and training purposes separately documented, current training permissions unchanged absent separate explicit decision; actual verified access distinguished from ordinary probes | Generated robots + current official docs + actual provider/console evidence or unknown; MAINTAINER. |
| Attribution/evidence/permissions | Original authors/reviewers, AI assistance, source versions, limitation/currentness and publication permissions preserved; zero fabricated edges/endorsements/adoption | Source/receipt/selection review and validators; HYBRID. |
| Accessibility | No material regression in keyboard/skip/menu/focus/status/labels, no-JS, responsive/200% zoom, representative screen-reader paths; new content has readable text/diagrams/print | M01 baseline vs M14 checks at 320/390/768/1440; HYBRID. No formal certification inferred. |
| Performance | Comparable three-run mobile lab medians, initial transfer and JS reviewed for every changed family; proposed budget <=10% median LCP/transfer regression from M01 sample, no new layout shift >0.02, no added JS for static MVP readers | Agree/refine budgets at M01 from actual sample; justified exception needs owner acceptance; CODEX prepares/HYBRID observes. Do not invent field INP/CWV. |
| Privacy/security | No confidential source/response/token leakage, XSS/URL/projection/script-boundary regression or unexpected tracking/storage; zero unresolved critical security finding | Negative fixtures + actual network/storage inspection + scoped fresh release dependency audit; HYBRID. Hosting protocol risk explicitly reviewed. |
| Baseline | Actual permitted initial query cohort observed and reviewed before significant public changes, diagnostics separated, all attempts accounted for | M13 source-backed records and cohort decision; MAINTAINER/HYBRID. No invented percentages. |
| Stable publication | All enduring procedures migrated to existing owners; **entire active package removed**; no dependency or copied archive; actual final-tree `release:check` passes | Disposable proposed-tree rehearsal, then actual final gate; CODEX prepares/MAINTAINER authorizes scope. |
| Delivery/recovery | Exact commit/tag/action/destination/protocol/recovery authorized; transfer results plus live bytes/metadata/404/search checked; non-atomic/non-deleting limits explicit | Existing workflow and public HTTP/browser checks; MAINTAINER action, HYBRID verification. |
| Monitoring | Actual verified T0, first-week owner and matched +28/+56-day conditional comparison responsibility stored outside planning before deletion | M14-T007/M13-T006, existing M09/metrics owners; MAINTAINER. Positive growth is not an acceptance criterion. |

## Existing local gates and appropriate use

Check Node `>=24.11.0 <25`; supported system or `.tools` runtime. Run from repository root after implementation, not by manufacturing version changes:

```bash
npm ci --no-audit
npm run verify
npm run website:content:check
npm run editorial:check
npm run learn:evidence:check
npm run metrics:check
npm run engagement:check
```

Run relevant tool tests/new regression fixtures and `npm run metrics:test` when that layer changes. `npm run verify` already includes tool tests, artifact structure/traceability/Agentic/architecture, documentation/reader/link and license checks. Additional source/metadata validators remain separate; Core verification does not acquire optional evidence catalogs, Python or provider/network calls. Only regenerate outputs with the existing owning commands when implementing their sources; no build refresh confers rights or financial validity.

Run `npm run dependencies:audit` separately for a fresh release-preparation dependency review, record actual advisory date/scope/result and treat offline/cache-only reports honestly. It is not part of local verify. Financial implementation/native/mutation execution remains consumer-owned; repository artifact checks cannot be described as financial conformance passing.

## Stable-tree and version preparation

At actual approved release preparation, exercise:

```bash
npm run release:check -- /absolute/path/to/disposable-proposed-release
```

The disposable tree must include all intended files, including intended-untracked artifacts, and exclude this complete active planning package rather than copy it to a renamed archive. Move only enduring method/query/schema/maintenance content into existing canonical owners. Review legitimate release version declarations/tool target and generated readers consistently after scope acceptance; do not treat private package/conformance/methodology schema versions as Core identity. Preserve original CoreDoc governance dates. After removing the last working plan from the real final tree and rebuilding appropriately:

```bash
npm run verify
npm run release:check
```

No weakening of planning/content/security gates is permitted. Actual concise release notes belong in the existing release history only; this file is acceptance criteria, not release notes. Do not perform this publication procedure during the planning-only task.

## Deployment, rollback and post-delivery observation

Use existing `.github/DEPLOYMENT.md` and main-only production Environment workflow. Prepare exact commit and authorized action, confirm protocol/security/credentials privately, read-only diagnosis and recovery source. Transfers overwrite selected tracked regular `learn/` files; they are non-atomic and do not delete removed remote files. Do not assume a rollback removes added/restricted files: separately review/authorize host cleanup if needed. No deployment configuration changes are included in this planning execution.

After delivery compare representative new/old HTML, public JSON/feed/sitemap/robots, both schemes/hosts/deep URLs and actual 404, headers/canonicals and browser search/prompts/accessibility. Verify actual available T0; fix/recover material failures before making availability claims. Record operational facts through existing procedures, no closure/provenance report. Post-indexing comparison around +28/+56 days is observational and can stay pending after release. Explicitly document cohorts/missingness/indexing/product changes and interpretation limits.

## Planning-session checks

This section records checks of the **planning package**, not future milestone execution. Final results below were recorded after the complete 30-file package was present (2026-12-01, Europe/Berlin).

- Planning structure/unique IDs/required fields/DAG/tier/manifest/master/query/inventory checks: **passed** for 14 milestones, 78 tasks, nine unbranded primary queries, two separate diagnostics and 98 inventoried routes. Seven disposable adverse fixtures were correctly rejected: duplicate ID, unknown dependency, dependency cycle, mandatory-to-optional dependency, metadata drift, branded primary query and missing task acceptance.
- Locked dependency installation: Node 24.15.0; initial sandbox network/cache attempt could not complete, then approved network installation of five locked maintenance packages succeeded with `npm ci --no-audit` using a temporary cache.
- Initial sandbox `npm run verify`: existing subprocess/loopback tests encountered EPERM; this was an environment limitation, not a financial or planning defect. Final run uses the approved environment that permits those existing tests.
- Final `npm run verify`: **passed**, including all **184 existing maintenance-tool tests**, architecture, six conformance suites/47 files/1,874 vectors as data, Agentic consistency, documentation/traceability, deterministic generated-reader checks, licensing and whitespace. No new feature or financial-execution test was added.
- Applicable non-writing checks: **passed** `website:content:check` (no changed output), `editorial:check` (16 records / 14 public / two drafts), `metrics:check` (64 indicators, source `d29c6c320223`), `engagement:check` (empty recorded event arrays) and `learn:evidence:check` (60 sources / 163 bindings). Metrics initially could not spawn the Python validator in the sandbox; the direct Research Catalog validator and approved-environment metrics rerun both passed.
- Planning-only change boundary and whitespace/link checks: **passed**. Exactly 30 new files under `docs/planning/2.2/` (26 Markdown, three JSON, one optional Python planning helper); no existing tracked file changed, and no generated public artifact, version, dependency lock, financial contract or production configuration changed. Markdown links/references and explicit new-file whitespace/final-newline checks passed; `git diff --check` passed.
- Public read-only HTTP/API sample: completed as scoped in the assessment; no browser field test, authenticated console, actual provider benchmark, specialist financial review or remote configuration audit performed.
- Fresh dependency advisory query: not run, because no dependency/code/release change is made; separately required at actual release preparation. Historical 2.1 audit is not reported as fresh.
- Stable-publication gate: not run/claimed on the active plan tree. This package is intentionally temporary development content, not a proposed stable publication.

Planning quality gates include unique task IDs; valid acyclic dependencies; measurable milestone/task acceptance; owned deliverables; no redundant recreation of working functions; no unjustified Core changes; explicit external assumptions; primary-source SEO policies without ranking promises; genuine measurable-but-unmeasured AI objectives; legitimate editorial evidence; financial-tool boundaries/correctness/privacy; human responsibilities; release/rollback/post-release criteria; deferred scope; synchronized master/manifest/milestones. Final checker output and repository verification provide structural evidence; human strategic acceptance remains pending D001–D008, and no checker can supply it.


## M01 execution checks — 2026-12-01

The accepted Foundation/MVP scope and D001–D003 choices are recorded in the existing active decision file; all five M01 tasks are done. The assessment/inventory holds the actual local/remote/browser/lab/screen-reader results and their limits. M01 `npm ci --no-audit` and `npm run verify` passed (184 existing tool tests), as did website-content, editorial, evidence, engagement and metrics non-writing checks; source fingerprint remains `d29c6c320223`. The final planning verifier and documentation/reference checks pass after task/decision synchronization. No fresh dependency audit, financial execution, provider-visibility baseline or stable-publication gate was claimed. M01 adds no new files and changes only existing planning artifacts; the final stable tree must still remove the whole active package after migrating enduring procedures.

## M02 local implementation checks — 2026-12-01

M02-T001–T004 are complete; T005 remains blocked by actual M13 pre-change observations
and T006 awaits maintainer webmaster verification. Three read-only prerequisite
inventories (M03-T001/T002, M07-T001) are complete in their owning scope. Ordinary
`npm run verify` passed **193/193** maintenance tests, including nine new discovery
regressions. Final website-content, editorial, evidence, engagement and metrics checks
passed; metrics retain the same 64 indicators and actual values with the canonical
source fingerprint regenerated as `2e139836afe7`. Eight narrow/desktop browser
observations checked affected metadata/identities/visible breadcrumbs without overflow
or JavaScript exceptions. Local supported-subset microdata checks are not a full external
Schema.org/rich-result audit. Financial artifacts, public registry/receipts, robots,
sitemap, feed, version/dependency declarations and production workflows are unchanged.
The current candidate is local and unreleased; no publication or deployment occurred.


Current maintainer decision (2026-12-01): M02-T006 webmaster setup is explicitly
deferred and outside implementation/candidate/release gating. The M14-T001 dependency
on it is removed. Earlier M02 handoff text records the initial pending state; this
later instruction supersedes its mandatory priority only, without marking ownership,
inspection or indexing verified. The M13 initial baseline and host/crawler task remain
required before significant public changes.
