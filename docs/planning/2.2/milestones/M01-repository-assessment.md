# FK22-M01 — Repository & Website Assessment

**Status:** Complete — five of five tasks executed on 2026-12-01 (Europe/Berlin). D001–D003 were explicitly accepted by the maintainer during this execution; later implementation/content/external-action gates retain their own scope.

## 1. Milestone identifier and title

`FK22-M01` — Repository & Website Assessment. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Ratify a reproducible 2.1 baseline and a small, approved 2.2 scope before feature execution.

## 3. Current-state evidence

`README.md`, `docs/releases/README.md`, `package.json`, `spec/README.md`; `CURRENT-STATE-ASSESSMENT.md` and `website-inventory.json` capture this planning inspection at `ee7938731f2e132c08936852c6c9203785f0c634`. Local tag `2.1.0` resolves to `4d034b12accfaaad003f2ff0f8463c1db0c3c731`. No active planning directory existed; accepted institutional M01–M09 records are retained context, not FK22 milestones.

## 4. Problem statement

Future sessions need a delta check, external-service limits and explicit scope decisions. Repeating the entire already recorded assessment would waste maintainer capacity.

## 5. Scope

Delta inventory, remote/source reconciliation, baseline UX sampling, preserved behavior and scope ratification.

## 6. Explicit non-goals

No feature implementation, new positioning, version promotion, deployment or repetition of accepted institutional approvals.

## 7. Dependencies

No cross-milestone task prerequisites. Reconcile the current checkout before execution.

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Checkout drift; stale retrieval; treating a lab observation as field data; mistaking old institutional milestone numbers for these release IDs.

## 9. Implementation strategy and execution boundaries

Reuse this package as the starting assessment; update only verified deltas and obtain decisions D001–D003 before dependent work.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M01-T001

- [x] **Reconcile baseline deltas before execution**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** none

**Description:** Compare the execution checkout with the recorded planning baseline and amend this active assessment only for actual changes.

**Motivation:** Prevents duplicate work and planning against stale artifacts.

**Current implementation evidence:** 98 HTML routes, 235 search entries, 16 registry records and 14 public publication entries were inspected; existing financial artifacts are unchanged in this planning session.

**Expected implementation:** Recheck versions, source registries, relevant Git history and owning commands; classify each gap as still present, resolved or newly evidenced.

**Affected files/directories:** `CURRENT-STATE-ASSESSMENT.md`, `website-inventory.json`, repository registries read-only.

**Acceptance criteria:** Each retained gap points to a current path; implemented functionality has no recreation task; private package 0.1.0 is not misclassified as Core version skew.

**Verification:** `git status --short`; `git diff ee7938731f2e132c08936852c6c9203785f0c634 --`; `node --version`; `python3 docs/planning/2.2/verify-plan.py`.

**Expected deliverables:** Updated active baseline and delta disposition.

### FK22-M01-T002

- [x] **Confirm deployed-host and release observations**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** S  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M01-T001

**Description:** Repeat the dated HTTP/API sample and identify changes to host behavior, release visibility or deployment state; maintainer supplies logs only if necessary.

**Motivation:** Cached search retrieval is not evidence that production serves an old release.

**Current implementation evidence:** Live GETs on 2026-12-01 Europe/Berlin found both HTTPS roots 200 with identical Home 2.1.0; www did not redirect; GitHub API reported published 2.1.0.

**Expected implementation:** Observe both schemes/hosts, deep path, real 404, robots, sitemap, feed and GitHub release. Compare bytes with the candidate; label CDN, workflow and authenticated console state unknown until inspected.

**Affected files/directories:** `CURRENT-STATE-ASSESSMENT.md`, `EXTERNAL-ACTIONS.md`; hosting/API read-only.

**Acceptance criteria:** Observed redirects, final URLs, status, canonical and source equivalence are explicit; no unseen deployment or CDN cause is asserted.

**Verification:** Use GET with redirect history for each URL; compare response bytes; inspect public GitHub releases API. Do not equate spoofed User-Agent access with verified crawler access.

**Expected deliverables:** Deployed/source comparison and unresolved access list.

### FK22-M01-T003

- [x] **Capture a focused accessibility and performance baseline**

**Tier:** Foundation  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M01-T001

**Description:** Repeat representative browser checks for Home, Search, article, technical reader, Legacy and proposed reusable templates before changing them.

**Motivation:** Historical M07 review supplies useful context but does not measure current changes or field performance.

**Current implementation evidence:** M07 records 160 page/viewport observations and a controlled mobile lab sample; package scripts contain no dedicated axe, Lighthouse or Playwright gate.

**Expected implementation:** Record keyboard/skip/menu/focus, no-JS reading, clipboard denial, 320/390/768/1440 layouts and 200% zoom. Capture three comparable mobile lab runs per representative template and initial HTML/asset sizes.

**Affected files/directories:** Active assessment; `learn/` read-only preview; temporary browser artifacts outside `learn/`.

**Acceptance criteria:** Baseline includes environment, viewport, throttling, medians and untested areas; screen-reader sample covers labels/reading order; field CWV stays unavailable absent actual data.

**Verification:** `npm run website:preview`; manual keyboard and available screen-reader checks; chosen lab tool with recorded version. No new dependency required just to create the baseline.

**Expected deliverables:** Bounded UX/performance baseline and regression budgets for M14.

### FK22-M01-T004

- [x] **Ratify preservation and architecture boundaries**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** done  
**Dependencies:** FK22-M01-T001

**Description:** Review the preservation checklist and scope exceptions that could conflict with the static, specification-only repository.

**Motivation:** A rounding playground, second evidence graph or new runtime service would materially expand the accepted scope.

**Current implementation evidence:** Root `AGENTS.md`, `docs/tools/README.md`, `agentic/safety.md` and accepted M01–M09 decisions separate financial behavior, evidence, approval and publication.

**Expected implementation:** Accept or amend D001–D003 and explicitly preserve existing routes/fragments, branding, source consent, Core source order and independent verification jobs.

**Affected files/directories:** `MAINTAINER-DECISIONS.md`, `SCOPE-AND-PRIORITIES.md`.

**Acceptance criteria:** Decisions identify human authority and scope; no financial simulator, rewrite, new source permission or normative change is silently authorized.

**Verification:** Compare proposed scope with root instructions and accepted decisions; review the no-goals of all 14 milestones.

**Expected deliverables:** Explicit scope/boundary decisions, or a recorded pending disposition.

### FK22-M01-T005

- [x] **Approve an achievable review queue and release slice**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** done  
**Dependencies:** FK22-M01-T003, FK22-M01-T004

**Description:** Select the Foundation plus MVP slice and a review cadence compatible with about five human hours per week.

**Motivation:** Content approval and provider observations are the scarce resources, even when agents can prepare code.

**Current implementation evidence:** Existing M09 operating model already recommends proportional activity and no artificial authority quotas.

**Expected implementation:** Limit work in progress to one engineering batch and one human review packet; cap initial content at two application pages and two new manuscripts; approve benchmark provider/sample scope.

**Affected files/directories:** `SCOPE-AND-PRIORITIES.md`, `MAINTAINER-DECISIONS.md`.

**Acceptance criteria:** No Extended/Future task is a release dependency; human approval packets have named responsibility and no invented staffing or precise delivery dates.

**Verification:** Review task tiers, owners and dependency graph with the planning validator; apply the five-hour capacity scenario.

**Expected deliverables:** Approved release slice and human review queue.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

All inventory entries have an owning generator or canonical source; every changed baseline fact has a date and observation scope; scope, human budget and unresolved decisions are recorded.

## 13. Verification procedure

Run the planning validator; inspect Git/tag deltas, Node/toolchain and recorded verification; repeat representative read-only HTTP and browser checks when available.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M01-T001, FK22-M01-T002, FK22-M01-T003, FK22-M01-T004, FK22-M01-T005. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Lead maintainer approves release scope/capacity and new terminology. Existing M01–M09 acceptances need no repeat approval.

## 16. Deferred work

Whole-site user research and production observability until access/participants exist.

Non-mandatory task IDs: none. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**M** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.



## M01 execution record

Evidence is retained in the existing [current assessment](../CURRENT-STATE-ASSESSMENT.md#m01-execution-2026-12-01-europeberlin) and [route inventory](../website-inventory.json), with actual human choices in [maintainer decisions](../MAINTAINER-DECISIONS.md#m01-human-decisions). No separate closure/report/archive was created.

| Task | Actual completion evidence |
| --- | --- |
| FK22-M01-T001 | Same baseline commit, no tracked source drift; counts and all 98 metadata entries reconciled; 98/98 Home-reachable routes, zero broken local HTML/fragment links; Privacy generator annotation corrected. |
| FK22-M01-T002 | Repeated direct HTTP/API sample at 19:35 CET; current site samples match local bytes; both hosts/schemes, deep URL, genuine 404, robots/sitemap/feed/current GitHub release checked; verified-bot/CDN/authenticated state stays unknown. |
| FK22-M01-T003 | Six template families × four widths; six no-JS/AX/zoom-equivalent samples; keyboard/menu/skip/clipboard/search failure checks; 18 cold narrow-viewport lab runs with saved per-run values and M14 budgets; separate isolated Orca 42 sample of actual generated names/ordering, with audio/braille explicitly untested. |
| FK22-M01-T004 | Preserved architecture/identity/routes/permissions and all milestone non-goals reviewed; actual maintainer choices D001 scope, D002 Applied knowledge label and D003 unnamed responsibility view recorded. |
| FK22-M01-T005 | Maintainer selected the 52-task release program, two pages/two articles, five-hour human-capacity scenario and optional Extended/Future boundary; one engineering batch plus one human review packet ratified. Actual provider eligibility/cohort/cost/retention remains the M13/D006 access decision, not an assumed account or result. |

New findings are routed to existing M03-T005/M02-T003 (Search result-unit wording) and M14-T002 (measured payload/CoreDoc lab performance), without adding tasks, modifying the site or inventing financial defects. User approval applies to the bounded release slice and selected direction; future content approval, source consent, optional work, provider access and remote publication are separate.

Validation: Node 24.15.0, unchanged-lockfile `npm ci --no-audit`, `npm run verify` with 184 existing maintenance tests; non-writing website-content/editorial/evidence/engagement/metrics checks passed. Final planning consistency and documentation checks were repeated after synchronization. No financial operation, actual AI visibility sample, new article publication, release, commit, push or deployment was performed. Temporary preview/browser/screen-reader sessions are stopped after the assessment.
