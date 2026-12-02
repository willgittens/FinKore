# FK22-M08 — Knowledge Explorer

**Status:** Complete for selected MVP scope T001–T003 on 2026-12-01 (Europe/Berlin). The exact seven-link selection received maintainer approval and is generated locally. Extended/Future tasks remain unselected; no deployment or external distribution occurred.

## 1. Milestone identifier and title

`FK22-M08` — Knowledge Explorer. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Expose a small set of existing directional relationships through accessible linked documents.

## 3. Current-state evidence

`experts/traceability.json` has 431 comparison records, 278 bindings and 73 targets with collection-local ownership; `learn/related-evidence.json` explicitly selects 60 sources, 163 bindings and 87 result records. Knowledge inventory has 16 typed discovery edges; editorial `related` carries reason/basis.

## 4. Problem statement

There are already several legitimate relationship layers. A new undifferentiated graph would erase source/permission semantics and risk publishing restricted evidence.

## 5. Scope

Model adapter assessment; one static linked-evidence view/reverse lookup over approved selections; optional filters/version comparison later.

## 6. Explicit non-goals

No second canonical evidence catalog, inferred normative provenance, directory-wide publication, force graph, runtime backend or dependency of Core verification on Experts.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M01-T004`, `FK22-M02-T003`, `FK22-M03-T003`, `FK22-M04-T002`, `FK22-M13-T005`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Inverse links mistaken for inverse causality; unapproved participant reuse; stale target hashes; visually complete but invented edges.

## 9. Implementation strategy and execution boundaries

Use existing public projection as the publication boundary and original models as canonical. MVP is a generated linked-document explorer and explanation table with stable fragments; search remains the current search page.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M08-T001

- [x] **Map existing identities and directed relationship semantics**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M01-T004

**Description:** Inspect each local/global/public model and define a projection mapping without inventing a new ontology.

**Motivation:** Expert rationale support, contract refinement, vector coverage and editorial relation are different edges.

**Current implementation evidence:** Global index retains namespace-qualified source identities, target hashes and assessment states; public selection is smaller and explicit; conformance traceability maps requirements to cases.

**Expected implementation:** Document source ID spaces CE/REV/EVD/LGC/ER/CORE/spec/vector/PUB/KI, original owners, direction, relationship types, confidence/inference labels, currentness and permission. Resolve joins only through documented identifiers; never join by title similarity.

**Affected files/directories:** `experts/*/traceability.json`, global index, `learn/related-evidence.json`, editorial registry, conformance manifest/traceability read-only.

**Acceptance criteria:** A schema crosswalk identifies which edge families can be projected and why; no all-to-all financial knowledge chain is assumed; reverse navigation retains original arrow/type.

**Verification:** Inspect representative examples from all four collections, one Core→spec→vector route and one editorial relation; run applicable existing checks.

**Expected deliverables:** Knowledge model assessment and allowlisted adapter specification.

### FK22-M08-T002

- [x] **Generate a simple linked-document explorer from public selections**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** L  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M08-T001, FK22-M03-T003, FK22-M04-T002, FK22-M02-T003

**Description:** Create one accessible static relationship view, using existing search for discovery and stable fragments for direct paths.

**Motivation:** A small document explorer can make evidence inspectable without a complex graph runtime.

**Current implementation evidence:** Existing public CoreDoc cards and selected findings already expose some links; no unified public explorer exists.

**Expected implementation:** Project approved relationships only, show original source and target plus reason/type/limits/current version, allow source→target and target→source browsing, and link to current Search with supported q/collection parameters. Include applications/publications only when explicit curated links exist.

**Affected files/directories:** Existing portal registry/generator and public projection; proposed generated `learn/knowledge.html` plus existing index/sitemap; no raw whole-Experts export.

**Acceptance criteria:** One static explorer works without JS, has meaningful headings and stable fragment URLs; every edge has an original locator and permission basis; inferred discovery links explicitly labeled and never treated as normative.

**Verification:** `npm run website:build`; `npm run website:content:check`; `npm run verify`; compare all displayed edges against owning records.

**Expected deliverables:** MVP static explorer and accessible link-based UX.

### FK22-M08-T003

- [x] **Verify relationship truth, permissions and accessible navigation**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M08-T002

**Description:** Test failure cases and user paths so explorer completeness never overrides evidence integrity.

**Motivation:** Incorrect or unauthorized relationships are more harmful than an incomplete map.

**Current implementation evidence:** Source freshness, public selection and historical Code interpretation checks already exist and must remain distinct.

**Expected implementation:** Add fixtures for missing source/target, stale clause hash, wrong direction, unsupported inference, restricted participant/manuscript, absent optional catalog and historic/current mismatch; test no-JS, keyboard, small-screen layout and direct fragment links.

**Affected files/directories:** Existing portal/evidence/editorial tests and exact release interaction profiles if needed.

**Acceptance criteria:** Every malicious/stale/unauthorized fixture fails; optional missing catalogs do not break Core verification; empty links display unavailable rather than a fabricated relationship; response payload stays within approved baseline budget.

**Verification:** `npm run verify`; `npm run website:content:check`; applicable `npm run experts:check` outside Core; manual accessibility and source sampling.

**Expected deliverables:** Relationship regression coverage and reviewed MVP explorer.

### FK22-M08-T004

- [ ] **Evaluate richer filtering and version awareness**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** L  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M08-T003, FK22-M13-T005

**Description:** Use actual explorer needs to evaluate filterable views and explicit historical/current comparisons.

**Motivation:** Runtime filters or cross-version joins add state, data and accessibility costs.

**Current implementation evidence:** Search already filters public collections; public evidence separates historical publication from current curation.

**Expected implementation:** Prefer generated filtered pages or current Search reuse. Add client filters only with a precise page profile, deterministic URL state, clear version labels, safe rendering and static fallback.

**Affected files/directories:** Existing public projection/search/portal code and tests; no generic graph service.

**Acceptance criteria:** No inference or consent expansion; full keyboard/mobile behavior and version-specific provenance; measure actual transfer/render cost.

**Verification:** Source/permission checks, interaction-negative fixtures, browser budgets and no-JS fallback review.

**Expected deliverables:** Optional richer explorer justified by observed needs.

### FK22-M08-T005

- [ ] **Defer a graphical knowledge graph and semantic backend**

**Tier:** Future  
**Priority:** P3  
**Complexity:** XL  
**Owner:** MAINTAINER  
**Status:** deferred  
**Dependencies:** FK22-M08-T004

**Description:** Consider a graph only if a linked explorer cannot satisfy demonstrated tasks.

**Motivation:** Graph databases, vector search and force-directed UI exceed current static architecture and maintainer capacity.

**Current implementation evidence:** No backend/framework/runtime database currently exists; current relationships include important missing and inferred states.

**Expected implementation:** Require an accepted architecture/accessibility/data-governance proposal, a use case and maintenance owner before implementation.

**Affected files/directories:** Future architecture proposal; no runtime infrastructure in this release.

**Acceptance criteria:** No inaccessible graph replaces readable documents; no invented edges or duplicate canonical catalog.

**Verification:** Review actual user tasks, relationship quality and operating cost.

**Expected deliverables:** Deferred feasibility proposal, estimation pending investigation.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Each selected edge exposes source/target/type/direction/reason/scope/version and original locator; missing edges remain missing; static reading works without JS and on mobile/keyboard.

## 13. Verification procedure

Existing Experts/source validators where relevant, independent content checks and `npm run verify`; negative fixtures for dangling/stale/unauthorized edges and accessible reverse links.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M08-T001, FK22-M08-T002, FK22-M08-T003. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer approves exact new public selections; existing public availability does not imply derivative permission. No whole-catalog export.

## 16. Deferred work

Interactive graph, broad query engine and cross-version diff UI.

Non-mandatory task IDs: FK22-M08-T004, FK22-M08-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Execution evidence — 2026-12-01

T001 delivered the enduring model crosswalk in
`docs/institutional/website/knowledge.md`, covering original owners, ID spaces,
direction, evidence role, inference, version/currentness, attribution and permission.
Representative Research, Code Evidence, Legacy and Reviews records were inspected
read-only, along with a CoreDoc reference, manifest case and editorial relation.
The original indexes remain canonical; no KI discovery edge or complete Experts
catalog is publicly exported. Current curation is not substituted for the selected
historical Code publication. Existing source-reading dates and validation states
were not renewed.

T002 delivered `docs/tools/learn-knowledge.js`, the strict owning selection at
`docs/institutional/website/knowledge-selection.json` and generated
`learn/knowledge.html`. There are seven edges and ten document identities:
three published evidence bindings, one CoreDoc → requirement reference, one
manifest vector → requirement mapping and two existing editorial relations.
Every edge retains its original direction, type/basis, reason, limits and locator;
reverse browsing points to the same edge rather than inventing inverse support.
Missing directions state that no link is selected. Applications join through
their approved PUB records, not a second application/evidence ontology.

The maintainer explicitly accepted “Aprovar o Explorer e as sete relações”. The
existing institutional decision log and selection bind the exact resolved model
and rendered body to fingerprint
`107e8bc708522e3d339e16545379f447d8ab5e06fbb65dec5e448ed9e2c3e487`.
This permits local generation only; no new Legacy/Reviews relationship,
participant derivative, independent financial validation or external action is
authorized. The two derivative manuscript holds and all existing PUB records
remain unchanged. The reader is reachable through contextual Applied knowledge
links, Research breadcrumbs, the existing Search and sitemap, with stable source,
target and edge fragments. Current public totals are 104 HTML routes and 249
search records; these are distinct units, not new M05 indicators.

T003 added ten regression tests for missing source/target/vector, duplicate and
unsupported selections, wrong direction, stale clause/publication receipts,
historic/current mismatch, restricted participants/held manuscripts, absent
optional catalogs, stale/missing approval, escaped source text, public integration
and publication rejection of altered bodies or unselected/unsafe citations.
The publication profile accepts same-window repository citations only from the
exact receipt-bound model and still checks actual local files/fragments. No
page-wide external URL or interaction exemption was added. Existing editorial
pre-acceptance and single-report deployment fixtures now carry explicitly narrowed
synthetic selections; the real seven-link receipt is untouched.

`npm ci --no-audit` and final `npm run verify` passed: 216 maintenance tests.
Editorial source/permission, website content, deterministic reader, documentation
link and whitespace checks passed. Separate `experts:check` reports 431 current
comparisons, 278 bindings and 73 targets across four collections;
`learn:evidence:check` preserves the 60-source / 163-binding export. Metrics build
and check passed: all 64 metric rows/definitions remain unchanged; only the
canonical source baseline changed to fingerprint `66d5e221b0eb`. Generated metrics
and README footers came from the existing generator, without a new metric or trend.

Internal Chrome 146 review covered the private candidate and final public reader
at 390/768/1440 pixels plus 390 pixels with JavaScript disabled: four samples per
tree, 12 Tab observations each, no document overflow or script exception. Native
Enter reached the requirement's incoming list and the original vector → requirement
edge, preserving its arrow. The Search link retains `q=MONEY-ROUNDING-001` and
`collection=Core`; its existing script returned two relevant readers. Deep mobile
and desktop relationship sections were also inspected. The final page is 23,778
bytes, below its 64 KiB HTML guard; cache-disabled local transfer was 140,281 bytes
per sample, below the recorded M01 Home transfer. No new script, image, font,
stylesheet or dependency was added. These are local technical observations, not
field CWV, external users or independent accessibility/financial validation.

CoreDoc, specification requirements, conformance cases, portable IDs/errors and
Agentic operations remain unchanged. The actual stable-tree release gate remains
separate; its disposable fixture was tested, without publishing this active plan.
M03-T005 retains its pending final prompt journeys under M10; the Explorer portion
is delivered. T004/T005 filtering, version comparison and graph/backend work were
not selected.


