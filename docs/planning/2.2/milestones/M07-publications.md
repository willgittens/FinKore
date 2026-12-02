# FK22-M07 — Publications & Editorial Experience

**Status:** Complete for selected Foundation/MVP scope T001–T004 on 2026-12-01 (Europe/Berlin). Both new manuscripts have exact human receipts and local readers; current-release discovery is corrected. Extended/Future tasks remain unselected; no deployment or external distribution occurred.

## 1. Milestone identifier and title

`FK22-M07` — Publications & Editorial Experience. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Improve accurate publication discovery and approve the small new content slice through the existing mature lifecycle.

## 3. Current-state evidence

Planning baseline: registry/schema, policy, templates, isolated previews, exact human receipts, corrections, related links, 12 topics, RSS and public manifest already existed. PUB-0004 and its validator pinned 2.0.5; the inspected feed exposed only that dated release. M07 preserves that record and adds explicit discovery of the already published 2.1.0 release.

## 4. Problem statement

The planning problem was stale release discovery; article dates were legitimately unrecorded. M07 corrects discovery and obtains exact new manuscript approvals through the existing system; it does not backfill article publication dates.

## 5. Scope

Date/version inventory, safe release-entry extension, two manuscript approvals, public projection integration and optional richer reading paths.

## 6. Explicit non-goals

No bulk date backfill, automatic draft promotion, held derivative release, external posting, duplicate lifecycle or new visual identity.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M02-T003`, `FK22-M03-T005`, `FK22-M04-T003`, `FK22-M06-T003`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Rewriting historical PUB/GUID identities; treating approval/deployment as publication date; stale source receipts; unsupported bylines or reviewer roles.

## 9. Implementation strategy and execution boundaries

Preserve legacy identities and add actual releases through an extensible explicit registry. Keep three voice levels: accessible Home, concise institutional pages, precise qualified technical records.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M07-T001

- [x] **Audit date and publication-discovery semantics**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001

**Description:** Classify each registered date/author/review field as known, unknown, historical, approval-only or actual publication event.

**Motivation:** Unrecorded dates must not be filled from Git timestamps or build time.

**Current implementation evidence:** 14 public entries include exactly one recorded publication date, 2026-11-24 for Core 2.0.5; six approved article manuscripts have null publication dates.

**Expected implementation:** Document authoritative dates from release notes and actual receipts; identify the hardcoded legacy release validation and current feed limitation; retain accepted approval receipts and source freshness distinctions.

**Affected files/directories:** Existing editorial maintenance/registry/schema and `editorial-publications.js` inspected before change.

**Acceptance criteria:** All sixteen records have a date/attribution disposition; null dates are legitimate; latest release omission is a separate defect from an undated approved manuscript.

**Verification:** Inspect registry, history and receipts; compare live/public JSON/feed to canonical release notes.

**Expected deliverables:** Publication-date and release-discovery correction requirements.

### FK22-M07-T002

- [x] **Extend release discovery while preserving historical publication IDs**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M07-T001, FK22-M02-T003

**Description:** Add a current-release discovery path without replacing PUB-0004, its 2.0.5 identity or RSS GUID.

**Motivation:** Current metadata can pass repository checks while omitting the actual latest release.

**Current implementation evidence:** `editorial-publications.js` EXISTING_READERS and validation explicitly pin PUB-0004 to core-2.0.5; feed contains only that item despite dated 2.1.0 release notes.

**Expected implementation:** Introduce explicit support for additional actually published release records or a carefully reconciled release-derived view, choosing one canonical selection mechanism. Preserve existing GUIDs and add 2.1.0 using its verified 2026-11-30 publication event; make later release checks detect omission.

**Affected files/directories:** `docs/tools/editorial-publications.js`, editorial schema/registry if needed, portal generator/tests; generated public manifest/feed and relevant readers.

**Acceptance criteria:** 2.1.0 and historical 2.0.5 are discoverable; existing IDs/GUID remain stable; fake future/date-only release fixtures are rejected; repeated build is deterministic.

**Verification:** `npm run editorial:check`; `npm run website:build`; `npm run verify`; inspect RSS XML and source-backed date/GUID assertions.

**Expected deliverables:** Corrected release discovery with compatibility regressions.

**Execution evidence:** A read-only official GitHub release API query confirmed
tag `2.1.0`, non-draft/non-prerelease, published `2026-11-30T21:14:12Z`.
The existing registry now selects PUB-0021 / `core-2.1.0` with a bounded `release`
profile: actual event, canonical release title/opening paragraph/date/anchor,
source receipt and selection fingerprint in the existing decision log. The
maintainer's M07 instruction authorizes this factual discovery correction, not
a new release. No normative source or release note changed.

The registry is the sole public release selection. An unused latest-release
overlay was removed from the portal generator. The shared canonical parser
checks dated headings against the stable specification declaration; missing
current selection fails before writes. Event metadata and canonical release
content bind the new release receipt. Date-only records, changed event instants,
invented summaries, body/reader bypasses and future dated headings are rejected.
PUB-0004 retains every original field and `finkore-core-2.0.5`; its exact historical
anchor is checked and its identity cannot be reassigned to the new release format.
RSS now has exactly two release items, newest recorded date first, one stable
GUID each; no invented `pubDate` is emitted. Repeated public generation reports
zero changed outputs.

### FK22-M07-T003

- [x] **Obtain human approval for the two new manuscripts**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** MAINTAINER  
**Status:** done  
**Dependencies:** FK22-M06-T003

**Description:** Review exact manuscript content and permissions, request changes as needed, and record approval only for the reviewed fingerprint.

**Motivation:** Human editorial responsibility cannot be delegated to a coding agent.

**Current implementation evidence:** Current editorial policy requires human approval and source rights separately; two existing derivative manuscripts are held.

**Expected implementation:** Use the established registry lifecycle and receipt format; review source claims, original attribution, AI assistance, privacy, concise limitations and distinct article purpose. Record named qualified review where needed; unresolved material claims prevent approval or are removed.

**Affected files/directories:** Existing editorial registry/articles and `docs/institutional/decision-log.md` or established receipt destination through owning workflow.

**Acceptance criteria:** Both new articles have valid exact-content human receipts and source rights; no AI authorizes transition; PUB-0011/PUB-0013 retain their hold; actual publication dates await events.

**Verification:** `npm run editorial:check`; isolated preview and receipt/fingerprint review; confirm no public output is generated from pending/held records.

**Expected deliverables:** Two approved manuscript candidates, or explicit changes required with release scope reconsidered.

**Execution evidence:** The maintainer explicitly answered “Aprovar os dois
artigos” to the exact M07 packet identifying PUB-0019 and PUB-0020, their source
paths and fingerprints. The existing institutional decision log and registry
record this human acceptance of bounded interpretation, attribution, AI assistance
and project-source selection for local generation. PUB-0019's receipt binds
`ad03a48c8fda2ac6abcd9319c550d81283f51a2bb11fe8095905aaebe22faed0`;
PUB-0020's binds `e0a8376df81443ec0bc774b0cf3bdc9000a13054afdc2020c3209deb564f6223`.
Bodies, consequential metadata and source hashes are unchanged from the accepted
M06 candidates. Status/visibility are now `approved` / `public`, with continuous
human-authorized transitions; publication/revision dates remain null. No independent
specialist sign-off or consumer financial execution is inferred. Original
PUB-0001–0018 and both derivative permission holds remain unchanged.

### FK22-M07-T004

- [x] **Integrate approved content into the existing editorial experience**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M07-T003, FK22-M07-T002, FK22-M04-T003

**Description:** Generate the two approved articles with existing bylines/source cards, related reading, topics, source links and social metadata.

**Motivation:** The new knowledge should be reachable and citeable without building a parallel publishing platform.

**Current implementation evidence:** Article renderer already supports citations, corrections, supersession, nullable dates, source credit and related links; existing six manuscripts must remain present.

**Expected implementation:** Allocate new stable PUB identities through the registry; expose approved articles and application links on appropriate topic/Publications surfaces; maintain current correction/withdrawal semantics and voice levels. Record publication date only at an authorized actual event.

**Affected files/directories:** Existing editorial registry/articles, portal/render templates/tests and generated `learn/` outputs.

**Acceptance criteria:** All eight approved original/new article readers are retained/generated as applicable; two held derivatives absent from HTML, search, RSS, sitemap and JSON; article metadata accurately represents actual status/date.

**Verification:** `npm run website:build`; `npm run editorial:check`; `npm run website:content:check`; `npm run verify`; mobile/keyboard and no-JS review.

**Expected deliverables:** Integrated two-article MVP, accurate metadata and related reading.

**Execution evidence:** Existing article templates generate
`article-audit-logs-financial-history.html` and
`article-approval-current-effectiveness.html` with accepted source credit,
bylines, nullable dates, related reading, Article metadata and breadcrumbs.
Both appear in Publications, their populated topics, search, sitemap and public
JSON; neither enters RSS without an actual publication event. The eight approved
editorial manuscripts and two separate Applied knowledge guides are retained.
There are now 21 registry records, 19 public eligible, two permission-held drafts,
103 HTML routes and 241 search records. No new taxonomy, script, visual asset,
financial operation or featured-selection mechanism was added.

`npm ci --no-audit`, deterministic `website:build` and final `npm run verify`
passed (206 maintenance tests, including five new release/integration regressions).
Editorial source/permission checks, website content refresh check, documentation
links, diff whitespace and planning consistency passed. The separate metrics
build/check passed: the complete public metrics JSON remains unchanged, with
64 indicators and source fingerprint `3bfbd8965abb`. The isolated editorial review
command now generates only the two held drafts outside `learn/`.

Internal Chrome 146 review covered the two articles, Publications, a financial
controls topic and the release reader at 390/768/1440 pixels plus 390 pixels
without JavaScript: 20 samples, 12 Tab observations each, native Enter from
Publications to an article/current-release anchor and from articles to their
complementary guide/chapter. No document overflow or script exception; canonical
URLs and public metadata were present. This is an internal browser review,
not an external participant study or full accessibility certification. M03-T005
still awaits M08/M10's final content journeys. No new dependency audit was needed
for unchanged dependencies; no stable release gate, tag or remote action occurred.

### FK22-M07-T005

- [ ] **Improve reading paths and featured selections if justified**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M07-T004, FK22-M03-T005

**Description:** Improve existing Publications/topic discovery using observed journey friction; evaluate filtering before adding client JavaScript.

**Motivation:** Populated topic pages and search already provide categorization.

**Current implementation evidence:** `render-editorial.js` already produces publication rows, topic pages, evidence/attribution and related reading.

**Expected implementation:** Prefer curated reading sequences, clear category labels and static filters/links. Use featured selection only with editorial rationale; new interactions require exact page-specific profiles and accessible fallback.

**Affected files/directories:** Existing publication/topic metadata and templates, owning tests.

**Acceptance criteria:** No second publication category registry; release announcements, interviews, formal records and editorial interpretations are distinguishable; no unsupported date sorting or engagement metrics.

**Verification:** `npm run verify`; accessibility/no-JS checks and representative search queries.

**Expected deliverables:** Optional curated reading paths and justified UX refinements.

### FK22-M07-T006

- [ ] **Defer localization until a human review path exists**

**Tier:** Future  
**Priority:** P3  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** deferred  
**Dependencies:** FK22-M07-T005

**Description:** Evaluate language expansion only with qualified translation review and sustainable correction synchronization.

**Motivation:** Unreviewed translations can change financial meaning and double maintenance load.

**Current implementation evidence:** Public page language is currently English; researcher/practitioner source translations retain their own attribution/limits.

**Expected implementation:** Define source/translation relationships, locale URLs, reviewer, hreflang, date/correction synchronization and source permission before expansion.

**Affected files/directories:** Future editorial/website localization proposal.

**Acceptance criteria:** No automatic translation is labeled independent validation or used to change normative meaning; English MVP remains complete.

**Verification:** Qualified bilingual source review and locale/metadata plan assessment.

**Expected deliverables:** Deferred localization scope and ownership proposal.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

2.1 release is discoverable without relabeling historical 2.0.5; unknown dates stay null; two new articles have human receipts and rights; draft/held content stays absent from every public surface.

## 13. Verification procedure

`npm run editorial:check`; `npm run website:content:check`; `npm run verify`; RSS XML/GUID and correction/draft negative fixtures; preview/attribution review.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M07-T001, FK22-M07-T002, FK22-M07-T003, FK22-M07-T004. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

New manuscript approval receipts are required; accepted six M08 manuscripts need no repeat approval absent substantive changes. Publication event/deployment/external distribution remain separate.

## 16. Deferred work

Advanced client filters, translations and high-volume release communication.

Non-mandatory task IDs: FK22-M07-T005, FK22-M07-T006. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.



## M02 prerequisite date audit

The existing editorial maintenance guide now records all 16 actual PUB statuses,
visibility, publication/revision/approval/review dates from the unchanged registry.
Thirteen of 14 selected public entries remain undated; six approved articles have no
actual publication event, and two derivative manuscripts remain held. Approval/review
fields are historical records, not renewed source validation. The hardcoded PUB-0004 /
2.0.5 release selection and live feed limitation were documented; their correction
is now delivered under T002 above. No PUB ID, source hash, approval receipt, permission, manuscript,
publication date or legacy RSS GUID was changed by M02's structured presentation.
