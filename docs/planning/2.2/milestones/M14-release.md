# FK22-M14 — Quality Assurance & Release 2.2

**Status:** Local preparation executed on 2026-12-06 (Europe/Berlin). T001–T003 are complete, including the maintainer’s bounded FTP risk acceptance; the maintainer waived the quantitative M13 prerequisite for this delivery; accepted M02 host execution and action-specific publication authorization remain pending. No delivery or final-tree completion is claimed.

## 1. Milestone identifier and title

`FK22-M14` — Quality Assurance & Release 2.2. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Prepare a coherent, verified release with unchanged financial behavior, authorized publication and explicit post-release observations.

## 3. Current-state evidence

`npm run verify`, content/editorial/metrics/engagement checks, `.github/workflows/verify.yml`, main-only production Environment deployment and separate `release:check` already exist. Release target currently 2.1.0; active working plans must be removed before stable publication.

## 4. Problem statement

New readers/data/metadata must satisfy existing and targeted new gates; current deployment is non-atomic and non-deleting. Stable publication cannot include this active planning package or depend on it.

## 5. Scope

Candidate scope, complete regressions, accessibility/performance/privacy/security review, correct version/gates, disposal of planning files, authorized release/deploy, live checks/recovery and post-release handoff.

## 6. Explicit non-goals

No release/tag/version/workflow changes in this planning session; no claimed consumer conformance; no automatic deployment, plan archive or closure report.

## 7. Dependencies

`FK22-M01-T003`, `FK22-M01-T005`, `FK22-M02-T002`, `FK22-M02-T003`, `FK22-M02-T004`, `FK22-M02-T005`, `FK22-M03-T005`, `FK22-M04-T003`, `FK22-M05-T002`, `FK22-M07-T004`, `FK22-M08-T003`, `FK22-M09-T003`, `FK22-M10-T004`, `FK22-M11-T001`, `FK22-M12-T001`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Plan retained in final tree; orphaned tooling/tests depend on it; asset UUID skew; non-atomic upload mixing versions; dated public permissions confused with deployment authorization.

## 9. Implementation strategy and execution boundaries

Validate candidate locally and on a disposable proposed-release tree with all intended files, move enduring procedures to existing owners, remove this complete active package, then repeat final-tree gates before separately authorized publication.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M14-T001

- [x] **Assemble the MVP candidate and requirement-to-check map**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done
**Dependencies:** FK22-M01-T005, FK22-M02-T002, FK22-M02-T004, FK22-M03-T005, FK22-M04-T003, FK22-M05-T002, FK22-M07-T004, FK22-M08-T003, FK22-M09-T003, FK22-M10-T004, FK22-M11-T001, FK22-M12-T001

**Description:** Confirm the selected Foundation/MVP deliverables are implemented/reviewed and map each release requirement to a check.

**Motivation:** The release must be a coherent smaller slice rather than the sum of all optional proposals.

**Current implementation evidence:** Existing release procedure separates local artifact verification, publication checks and external execution; this plan adds no release automation.

**Expected implementation:** Reconcile task statuses, artifacts, source permissions and unresolved defects. Include two application readers, two new approved manuscripts, reference guidance, static explorer/checklist, three prompts and discovery fixes; explicitly exclude incomplete optional work.

**Affected files/directories:** Active acceptance checklist plus existing contributor/website/editorial/release guidance; no separate closure report.

**Acceptance criteria:** Every pre-release selected task has evidence and owner; unresolved P0 defect blocks delivery or affected work is explicitly excluded without breaking MVP coherence; no Future/Extended dependency is required.

**Verification:** Planning validator while package exists; inspect candidate diff and approval receipts; apply release checklist.

**Expected deliverables:** Reviewable release candidate scope and check map.

### FK22-M14-T002

- [x] **Run artifact, UX, accessibility and performance regressions**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** done
**Dependencies:** FK22-M14-T001, FK22-M01-T003, FK22-M02-T003

**Description:** Run existing gates plus targeted new-reader/SEO/explorer/checklist/prompt regressions and repeat baseline browser conditions.

**Motivation:** Local success must cover new functionality and preserve existing URLs/content, not merely pass an unrelated test count.

**Current implementation evidence:** Existing gate validates schemas/vectors/traceability/Agentic/docs/licenses/tool tests; M07 lab checks are historical and not formal accessibility assurance.

**Expected implementation:** Use commands below; inspect all public route/fragment/metadata/source mappings; sample all changed template families with keyboard, screen reader, no-JS, responsive/200% zoom and three comparable mobile lab runs. Adopt baseline-derived budgets and justify any material regression.

**Affected files/directories:** Existing validators/tests, generated `learn/` and temporary browser captures outside public tree.

**Acceptance criteria:** All applicable checks pass, no broken references/unsupported effects, no material accessibility regression; median lab LCP/CLS/transfer/JS budgets meet the agreed baseline tolerance or an explicit justified acceptance; field INP/CWV never fabricated.

**Verification:** `npm ci --no-audit`; `npm run verify`; `npm run website:content:check`; `npm run editorial:check`; `npm run learn:evidence:check`; `npm run metrics:check`; `npm run engagement:check`; relevant tool/metrics tests and browser procedures.

**Expected deliverables:** Completed local regression evidence recorded concisely in owning review/PR context.

### FK22-M14-T003

- [x] **Review financial boundaries, privacy, security and source rights**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done
**Dependencies:** FK22-M14-T001

**Description:** Perform a focused adversarial review of all new public claims, data exports, interactions and dependencies.

**Motivation:** Financial correctness, confidentiality and human responsibility are stronger gates than discoverability goals.

**Current implementation evidence:** Normative financial artifacts are unchanged by intended scope; privacy page currently promises no analytics/storage; deployment guidance currently selects plain FTP with non-atomic/non-deleting transfer.

**Expected implementation:** Compare CoreDoc/spec/conformance/Agentic financial content against 2.1.0; check no operation/ID/error changes. Inspect draft leakage, source rights, XSS/URL/projection boundaries, unexpected network/storage, secrets and deployment risks. Record current protocol as a maintainer risk decision; do not silently relabel FTP as encrypted or change configuration. Run a fresh scoped dependency advisory review for actual release.

**Affected files/directories:** All affected canonical/rendered artifacts and existing security/deployment guidance; external account state only with authorized access.

**Acceptance criteria:** No unintended normative change, confidential data or unauthorized reuse; zero unresolved critical security findings; accepted limitations recorded without claiming specialist sign-off; required fresh audit date/scope/result explicit.

**Verification:** `git diff 2.1.0 -- docs/coreDoc spec conformance agentic`; architecture/security negative fixtures; `npm run dependencies:audit` at release preparation with fresh network access, independently of verify.

**Expected deliverables:** Financial/privacy/security/source-rights dispositions and dependency audit result.

### FK22-M14-T004

- [ ] **Prepare and verify the actual stable tree without active plans**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** in_progress
**Dependencies:** FK22-M14-T002, FK22-M14-T003

**Description:** Finalize actual release declarations only after maintainer acceptance; remove this active package before final publication checks.

**Motivation:** Root governance and release gate prohibit active/completed planning artifacts or copied planning archives in stable publication.

**Current implementation evidence:** `check-release-content.js` currently targets 2.1.0; public/financial formats and private package version have separate identities; no 2.2 change is authorized by planning.

**Expected implementation:** Migrate enduring methods/query definitions/procedures to existing website/editorial/metrics/relaunch owners before deleting `docs/planning/2.2/` including verifier, inventory and manifest. Preserve history through Git only. Exercise gate on a disposable complete candidate excluding active plans, then update legitimate release/version/tool checks and concise notes under existing release history. Preserve CoreDoc evolution dates. Rebuild and repeat gates on actual final tree.

**Affected files/directories:** Existing canonical guidance/registries, version declarations and release tool/tests when actually approved; entire active planning package removed from final stable tree.

**Acceptance criteria:** No runtime/public reader/verification depends on planning files; no copied archive/closure report; final target is actual accepted release version; Core financial content unchanged; actual final-tree release gate passes after last plan removal.

**Verification:** `npm run verify`; `npm run release:check -- /absolute/path/to/disposable-candidate`; after plan removal/rebuild `npm run release:check`; inspect full tracked plus intended-untracked final tree and Git diff.

**Expected deliverables:** Publication-ready final tree, concise release notes and verified stable-publication gate.

### FK22-M14-T005

- [ ] **Authorize and perform the exact release and website delivery**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** MAINTAINER  
**Status:** planned  
**Dependencies:** FK22-M14-T004

**Description:** Review the concrete final commit, release/tag wording, destination, credentials/protocol, rollback source and deploy action before external execution.

**Motivation:** Planning acceptance and local checks do not authorize GitHub publication or production transfer.

**Current implementation evidence:** Public 2.1.0 release exists; existing deployment is upstream-main-only with production Environment secrets and committed-output validation.

**Expected implementation:** Use existing release/deployment procedure; confirm remote authority/Environment, selected protocol and read-only diagnosis, tested recovery source and exact main candidate. Obtain action-specific authorization and execute only that scope. No automatic changes to deployment configuration or training permissions.

**Affected files/directories:** External GitHub/hosting via existing procedures; secrets never enter repository/planning/public logs.

**Acceptance criteria:** Final-tree gates precede release/tag/upload; exact action/destination/commit authorized; transfer failure does not count as successful public delivery; rollback can restore reviewed prior content.

**Verification:** Existing `.github/DEPLOYMENT.md` diagnostic/transfer checks and workflow logs; verify source commit and artifact consistency.

**Expected deliverables:** Authorized actual release/tag and transfer events, with no inferred publication dates.

### FK22-M14-T006

- [ ] **Verify live delivery and recover material regressions**

**Tier:** Foundation  
**Priority:** P0  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** planned
**Dependencies:** FK22-M14-T005, FK22-M02-T005

**Description:** Check HTTP content after delivery against the exact released artifacts and confirm the canonical/host/metadata/profile expectations.

**Motivation:** FTP-family upload is neither atomic nor a deletion mechanism; successful transfer does not prove HTTP freshness.

**Current implementation evidence:** Current live sample matches inspected 2.1 artifacts; host/crawler/indexing/remote cleanup are distinct external states.

**Expected implementation:** Check both hosts/schemes, representative new/old routes/fragments, sitemap/robots/feed/public JSON, canonical/title/social/schema/header state and genuine 404. Compare candidate bytes/version where appropriate; verify search/prompt/no-JS/keyboard/mobile. On material security/privacy/correctness/accessibility/indexability break, stop claims and restore last reviewed artifacts via authorized existing process; remote deletion requires separate review.

**Affected files/directories:** Production site and existing maintenance/release communication context; no separate closure/provenance report.

**Acceptance criteria:** All selected live checks pass or material issue is recovered; T0 records verified availability, not upload start; no stale restricted or unintended files assumed removed; owner records any remaining limitations.

**Verification:** GET/redirect/TLS/header/content comparisons, real browser smoke checks and existing host diagnostic/restore procedure.

**Expected deliverables:** Verified T0 and operational recovery/limitation disposition.

### FK22-M14-T007

- [ ] **Hand off monitoring and post-release comparison**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** planned  
**Dependencies:** FK22-M14-T006

**Description:** Assign post-release checks and preserve the deferred backlog in ordinary existing contribution channels before retiring the active plan.

**Motivation:** Release completion should not erase measurement obligations or leave future sessions dependent on deleted planning files.

**Current implementation evidence:** M09 already defines T0-relative operational reviews; AI comparative measurement is a new bounded follow-up, not a pre-tag requirement.

**Expected implementation:** Carry M13 method/query/schema and selected post-release task into enduring metrics/relaunch guidance before plan removal, then record actual T0 and responsible observer after live verification. Review routes/crawling during first week, sample at +28/+56 days as justified, and retain defects/deferred opportunities through authorized normal backlog mechanisms. No scheduler/outreach/Issue creation is implied.

**Affected files/directories:** Existing institutional metrics/relaunch/website maintenance guidance and concise actual release history where appropriate; active package stays only in Git history after stable publication.

**Acceptance criteria:** Post-release owner/cadence/cost/missingness policy is actionable without this plan; no guaranteed visibility increase, extra archive or completed future observation; no recurring automation created without request.

**Verification:** Check final released guidance contains no links/dependencies to removed planning files; inspect actual follow-up assignment and T0 evidence.

**Expected deliverables:** Durable monitoring handoff, deferred dispositions and post-release comparison responsibility.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

All selected pre-release tasks complete; zero unresolved critical security/financial/permission/indexability/accessibility blockers; no unapproved normative changes; actual final-tree `release:check` passes; live delivery verified before claiming availability.

## 13. Verification procedure

Exact commands in `RELEASE-CRITERIA.md`, browser and HTTP matrix; baseline financial artifact diff; scoped fresh dependency audit at release preparation, separately from local verify.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For this delivery the accepted M13 baseline waiver applies; deferred/excluded quantitative work is not marked performed.

Selected Foundation/MVP release-program tasks: FK22-M14-T001, FK22-M14-T002, FK22-M14-T003, FK22-M14-T004, FK22-M14-T005, FK22-M14-T006. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer selects actual version/release scope, approves new public content and exact external release/deploy. Existing workflow unchanged unless a separately justified accepted change is required.

## 16. Deferred work

Extended/Future backlog and M13 comparative observation; positive visibility/adoption outcomes never gate release.

Non-mandatory task IDs: none. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**XL** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Candidate and publication gates

See [release criteria](../RELEASE-CRITERIA.md) for the full check map. Before deleting this active package, move only enduring procedures to the existing owners; preserve completed planning through ordinary Git history. Do not link the public website or canonical contract to this package. The optional planning verifier and its manifests must also disappear from the final stable tree; do not weaken the existing release gate to retain them.

Pre-tag completion and verified website delivery are distinct events. `FK22-M13-T006` is a post-release observation and therefore must not block tagging/deployment. M14 completion means candidate checks, authorized release/delivery, live verification and durable monitoring responsibility; M13 can remain partially open while post-indexing observations are pending. Optional Extended/Future tasks never block this minimum scope. Unknown true-bot access, field performance or account-restricted reporting is described honestly; a demonstrated critical security, permission, financial or material accessibility defect does block affected public release until fixed or the feature is excluded with a coherent approved scope.

Recovery uses the existing reviewed previous release/source and hosting backup procedure. Re-upload overwrites matching tracked files but does not delete extra remote files; a rollback may need separate owner-authorized stale-file cleanup. Verify restored HTTP paths/version and permissions before announcing recovery. Confirm actual FTP/FTPS/SFTP choice and protection with the maintainer; planning never changes production transfer configuration.


## M01 baseline available for regression

The complete recorded baseline and per-run samples are in the active assessment/inventory while development continues. M01 sampled six existing families, four widths, no-JS/keyboard/AX behavior and three cold narrow-viewport lab runs each. CoreDoc’s median local LCP was 4588ms; Home’s initial local transfer was 2092683 bytes. Use those method-scoped values and the 10% median LCP/transfer / +0.02 CLS regression tolerances, preserve approved originals and state differences in method/device/production compression. Migrate enduring baseline/acceptance guidance to existing website owners before deleting active plans; do not make a release test depend on planning inputs. Exact browser-UI 200% zoom, audible/braille rendering and broader real-assistive-user validation remain explicitly separate from emulation/software sampling.


Maintainer scope update (2026-12-01): webmaster setup M02-T006 is explicitly deferred
and is not a candidate/release prerequisite. T001 no longer depends on it. This does
not assert indexing/ownership success or weaken actual artifact, host/crawler,
security/source-permission or pre-change benchmark requirements. Owner-console data
remain unavailable until the separate optional action is performed.

## Current AI-baseline waiver — 2026-12-06

The maintainer explicitly accepted a private qualitative diagnosis and waived the
quantitative pre-change baseline for this delivery. The enduring decision log owns
the bounded receipt. T004 no longer depends on M13-T005; the M02 host task remains
an actual external prerequisite. No method/validator weakening, quantitative rates,
public result disclosure or publication authority follows. Keep all existing local,
source/rights/security/final-tree, host/recovery and exact external-action gates.

## Hostinger source-controlled redirect sequence — 2026-12-07

`learn/.htaccess` is prepared from the already accepted hostname direction under
the maintainer's reported repo/server parity. The unchanged Actions workflow
uploads the tracked file with the exact authorized website source. M14-T004 local
final-tree preparation proceeds after T002/T003; M14-T005 upload activates the host
rule, M02-T005 then verifies it, and M14-T006 requires that host verification before
live acceptance. T004 is in progress, not complete: actual plan removal and final
source/publication checks remain. No host change or deploy has been performed.
