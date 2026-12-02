# FK22-M06 — Financial Engineering Knowledge Base

**Status:** Complete for the selected MVP scope T001–T003 on 2026-12-01 (Europe/Berlin). Two complete briefs and internally reviewed manuscript candidates were delivered; their exact human approval was subsequently recorded in M07-T003. Extended/Future tasks were not selected.

## 1. Milestone identifier and title

`FK22-M06` — Financial Engineering Knowledge Base. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Select useful engineering questions from current evidence and prepare a small, human-reviewable editorial queue.

## 3. Current-state evidence

Planning baseline: accepted knowledge inventory has 12 editorial opportunities; institutional M08 had 16 PUB records, eight manuscripts, six approved and two permission holds. Existing precision/allocation/contract articles already answer several requested flagship themes. The M04 prerequisite added two separate approved Applied knowledge guides; M06 now adds only two review-only editorial candidates.

## 4. Problem statement

Fifteen requested publication titles overlap existing work and have uneven evidence. A new knowledge database or mass article production would duplicate current ownership.

## 5. Scope

Six clusters, fifteen-topic disposition matrix, two MVP briefs/manuscripts and evidence review; extended topics only after capacity/evidence decisions.

## 6. Explicit non-goals

No generic SEO articles, automated article approval, requirement creation, source-status inflation or mandatory fifteen-article campaign.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M01-T005`, `FK22-M03-T001`, `FK22-M05-T001`, `FK22-M07-T004`, `FK22-M07-T005`, `FK22-M12-T002`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Circular evidence; treating a normative statement as external financial validation; derivative permissions; unsourced architecture or historical claims.

## 9. Implementation strategy and execution boundaries

Use canonical editorial backlog/templates and preserve PUB identities. Choose audit-trail distinctions and approval invalidation for the two new manuscripts; reuse existing Money and conformance pieces rather than replace them.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M06-T001

- [x] **Reconcile six clusters and fifteen flagship proposals**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M03-T001

**Description:** Use the flagship feasibility matrix below to reconcile existing articles, briefs and source coverage before commissioning new text.

**Motivation:** Already approved articles must not be rewritten merely to satisfy a proposed title.

**Current implementation evidence:** PUB-0009/0010/0012 cover monetary allocation/precision/rounding; PUB-0015/0016 cover consumer execution and conformance; PUB-0011/0013 remain held.

**Expected implementation:** For Auditability, SaaS Architecture, Monetary Integrity, Approvals, AI Operations and Legacy Modernization, record existing answer, unique missing contribution, original-source locator, limits, permission/review need and release tier.

**Affected files/directories:** `docs/institutional/editorial/briefs.md`, `backlog.json`/derived view through existing workflow; source inventory read-only.

**Acceptance criteria:** All fifteen topics receive an explicit disposition; six approved articles retained; two held manuscripts remain excluded; no duplicate topic/article registry.

**Verification:** Compare publication registry, briefs, original sources and source hashes; `node docs/tools/knowledge-inventory.js --check`.

**Expected deliverables:** Reconciled topic/evidence map and lean publication backlog.

### FK22-M06-T002

- [x] **Prepare two complete engineering briefs**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M06-T001, FK22-M01-T005

**Description:** Create briefs for “Audit logs and financial audit history” and “When does an approval stop being effective?” with a question-specific direct answer.

**Motivation:** These offer useful gaps beyond existing monetary articles while remaining inside defined Core boundaries.

**Current implementation evidence:** `spec/audit/{events,append-only,relationships}.md`, `spec/approvals/{decisions,validity,conditions}.md`, CoreDoc controlled-state/approval obligations and manifest-listed vectors support bounded explanations.

**Expected implementation:** Each brief includes audience, primary question/intent, answer, engineering problem, original synthesis, synthetic example, sources and alternatives, related artifacts, scope/limits, author/reviewer role, nullable dates/revision plan and related reading. Cite original sources for outside observations.

**Affected files/directories:** Existing editorial briefs/templates and backlog; no new PUB identity until allocated by the registry workflow.

**Acceptance criteria:** Two briefs contain every required field; overlap with application overview/checklist is explained; no independent review or publication date is invented.

**Verification:** Editorial policy/template review; resolve all spec/vector/operation references and confirm source permission state.

**Expected deliverables:** Two execution-ready briefs with human review instructions.

**Execution evidence:** Existing `docs/institutional/editorial/briefs.md` now owns
the complete PUB-0019/0020 briefs: audience/question/direct answer, distinct
contribution, synthetic examples, alternatives, original sources, rights/credit,
roles, nullable dates, revision triggers and separate human review instructions.
Both reuse KI-EDIT-0009's preserved-history opportunity without adding an inventory
finding or a second backlog. IDs 0019/0020 were checked against current registry,
Git history and release notes before allocation. No former source assessment or
approval receipt was refreshed.

### FK22-M06-T003

- [x] **Draft and critically review the two bounded manuscripts**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M06-T002, FK22-M05-T001

**Description:** Codex prepares manuscript candidates and a source-by-claim review; maintainer evaluates financial interpretation and editorial decisions.

**Motivation:** Approval effectiveness and audit history are easy to oversimplify in broad SEO prose.

**Current implementation evidence:** APPROVAL-VALIDITY-003 concerns caller-declared relevant facts/revision context; history is preserved. Audit append-only semantics do not prescribe cryptography or prove regulatory compliance.

**Expected implementation:** Use synthetic before/after scenarios and explicit evaluation context; include negative/alternative interpretations. Where the source order cannot define a claimed outcome, state “This behavior is not currently defined by FinKore Core.” Narrow or defer unresolved consequential claims.

**Affected files/directories:** New manuscript files in existing editorial workflow; source mapping/receipts within owning records; isolated preview outside `learn/`.

**Acceptance criteria:** Two reviewable drafts with checked original sources and no unauthorized quotations; consequential gaps excluded or routed separately; AI assistance and actual author/reviewer roles are explicit.

**Verification:** `npm run editorial:check`; `npm run editorial:review`; manual source-first/adversarial review. Do not mark approvals or publish from a build.

**Expected deliverables:** Two critically reviewed draft candidates awaiting M07 human approval.

**Execution evidence:** `articles/PUB-0019.md` and `articles/PUB-0020.md` in the
existing editorial directory contain 932 and 986 whitespace-delimited words.
The existing briefs hold claim/source/adversarial-interpretation tables; registry
receipts pin current project sources. Source order was CoreDoc → owning spec →
manifest-listed cases → Agentic boundary guidance. Correction versus unknown-target
append, relevant revision versus unrelated memo, expiration equality and missing
context were checked against published expected data; no financial operation ran.
No consequential undefined business policy was selected: supplier-change
materiality is explicitly undefined without domain declarations. No external
research claim, participant derivative or unauthorized quotation was introduced.

At the M06 handoff, both records were `awaiting_founder_approval` / `review`, permission `cleared` for
the recorded project-source selection, approval `pending`, publication/revision
dates null. AI-assisted drafting/internal checks are explicit; no independent
specialist sign-off is claimed. M07 owns maintainer evaluation and exact receipt
approval. Original PUB-0001–0018 and the two derivative holds remain unchanged.
Prepared fingerprints, not approval receipts: PUB-0019
`ad03a48c8fda2ac6abcd9319c550d81283f51a2bb11fe8095905aaebe22faed0`;
PUB-0020 `e0a8376df81443ec0bc774b0cf3bdc9000a13054afdc2020c3209deb564f6223`.

`npm ci --no-audit` and `npm run verify` passed (201 maintenance tests).
Editorial check passed: 20 records, 16 public eligible, four review drafts.
The isolated review command generated `/tmp/finkore-m06/review`; neither new
article exists in public HTML, search, sitemap, feed or the public registry.
Current public readers remain 101 routes / 238 search records; public generation
checks found no changed output. Source/content, documentation links and metrics
checks passed; all 64 metric values and source fingerprint `3bfbd8965abb` remain
unchanged. The scan-no-creation regression now compares the manuscript count
before/after scanning instead of assuming the historical count of eight.

Internal Chrome 146 review covered two candidates at 390/768/1440 pixels plus
390 pixels with JavaScript disabled: eight samples, 12 Tab observations each,
native Enter to complementary readers, no document overflow or script exception.
Draft labels, noindex/nofollow and absent canonical URLs remain in the temporary
review tree. This was an internal browser check, not an external participant
study or a complete accessibility assessment. Knowledge inventory schema and
27 asset / 16 relationship references passed; the historical full-snapshot check
still refuses the changed Core baseline, so it was not rebased or claimed passed.
CoreDoc, spec, conformance, portable IDs/errors and Agentic sources were unchanged.

### FK22-M06-T004

- [ ] **Expand topic briefs in evidence and capacity order**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M06-T003, FK22-M07-T004

**Description:** Prepare the next small batch from atomicity, AI boundaries or non-normative architecture questions only after the first two are approved.

**Motivation:** An editorial backlog can grow without making every article a release blocker.

**Current implementation evidence:** Existing sources cover bounded atomic failure and Agentic policies; broad system design needs more evidence.

**Expected implementation:** Choose at most two next briefs, reuse accepted templates and reassess source freshness/rights; preserve held Legacy derivatives unless participants authorize reuse.

**Affected files/directories:** Existing editorial backlog/briefs and original source records.

**Acceptance criteria:** Each optional brief has distinct contribution, exact sources, scope, owner and review budget; no artificial article-count target.

**Verification:** Existing editorial source and permission checks plus manual originality assessment.

**Expected deliverables:** Optional next-batch briefs, not mandatory release articles.

### FK22-M06-T005

- [ ] **Defer a recurring Research Digest until sustainable**

**Tier:** Future  
**Priority:** P3  
**Complexity:** M  
**Owner:** MAINTAINER  
**Status:** deferred  
**Dependencies:** FK22-M12-T002, FK22-M07-T005

**Description:** Evaluate a digest only after actual publication and distribution experience justifies a recurring commitment.

**Motivation:** A recurring series would consume limited human review and external distribution time.

**Current implementation evidence:** RSS and distribution drafts exist; there is no verified recurring digest program.

**Expected implementation:** Define audience, original value, rights, opt-in channel and sustainable cadence before proposing a series. No mailing list, outreach or schedule is created by this plan.

**Affected files/directories:** Existing editorial distribution/operating guidance.

**Acceptance criteria:** Adopt/defer decision reflects actual human capacity; no fabricated subscribers or promised publication dates.

**Verification:** Review completed publication/distribution observations and source permissions.

**Expected deliverables:** Deferred digest feasibility decision.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

All fifteen proposed flagships have an existing/partial/missing disposition, sources and tier; each new brief has a distinct contribution, intended reader and human review boundary; exactly two MVP manuscript candidates.

## 13. Verification procedure

Existing inventory/editorial validators; source/permission review; active-plan validator; `npm run editorial:check` after actual editorial changes.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M06-T001, FK22-M06-T002, FK22-M06-T003. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer approves queue, manuscripts and any new source use; qualified financial review for consequential claims not settled by current authority.

## 16. Deferred work

Broad complete-system guides, DDD prescription, research digest and further clusters beyond the small slice.

Non-mandatory task IDs: FK22-M06-T004, FK22-M06-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Fifteen proposed flagship topics: evidence and disposition

Numbers correspond to the request’s titles; no new publication identities are assigned here.

| # / proposed subject | Existing answer or precise starting sources | Disposition / next unique contribution |
| --- | --- | --- |
| 1 Financial Integrity Layer / SaaS reference architecture | PUB-0015; implementation guide; M05 | Partial → M05 MVP chapter; separate flagship article Extended only if distinct; unnamed responsibility view already accepted. |
| 2 Build auditable financial software | CoreDoc; `spec/audit/`, workflows/approvals | Partial → M04 MVP overview; no whole-system assurance. |
| 3 Auditability checklist | Existing clauses and consumer-evidence limits | Missing → M09 MVP static resource; avoid a duplicate article. |
| 4 Why financial CRUD differs | README, CoreDoc controlled changes, Entity evolution | Partial → Extended synthesis; no new normative requirement. |
| 5 Audit logs vs financial audit trails | `spec/audit/{events,append-only,relationships}.md` | Missing focused article → MVP brief/draft; distinguish logical evidence from certification. |
| 6 Reliable AP Automation design | Primitives and bounded professional background only | Insufficient full-system evidence → Future; M05 illustration not full guide. |
| 7 Expense Management design | Primitives and bounded professional background only | Insufficient full-system evidence → Future. |
| 8 Approval invalidation | `spec/approvals/validity.md`, decisions/conditions and mapped cases | Missing focused article → MVP; use declared relevant facts/context and preserved history. |
| 9 Monetary precision | PUB-0010/0012, current Money specs | Already answered within scope → retain/link, no recreation task. |
| 10 Conformance beyond unit tests | PUB-0015/0016; consumer guide/traceability | Already partial-to-strong → retain and link; Extended critique only if distinct contribution. |
| 11 DDD for financial applications | Entity/glossary and boundary guidance; no primary DDD synthesis | Partial → Extended source investigation before architecture assertions. |
| 12 Failure atomicity | CoreDoc rejected changes; owning specs and failed-state vectors | Defined foundations → Extended focused brief, no runtime demo. |
| 13 Safe financial AI boundaries | `agentic/safety.md`, effects/operations | Partial → MVP prompt/reference links; separate article Extended. |
| 14 Legacy business-rule preservation | Original Otilia/Elaine interviews; held PUB-0011 | Existing account valuable; derivative article remains permission hold. No automatic release. |
| 15 Assess SaaS financial integrity | M09 checklist + consumer boundaries; no complete audit method | Partial → Extended unscored questionnaire; no certification or maturity ranking. |

Cluster relationships: Auditability links history/approval/state reconstruction with actual limits; SaaS Architecture links boundary/atomicity/conformance; Monetary Integrity reuses precision/rounding/residual/currency publications; Approvals focuses decisions/relevance/lifecycle; AI Operations separates recommendation from authorized effects; Legacy preserves rules/attribution/context. Cross-links are editorial unless an original evidence binding exists.

Original research may support a bounded source-reported finding; FinKore’s own requirements support statements about FinKore conformance. Neither substitutes for independent validation of financial correctness. New briefs must document alternatives and contradicted interpretations, including the useful negative result REV-0011 rather than erase it. Do not freshen source review dates by regeneration.


## M04 prerequisite reconciliation — 2026-12-01

T001 is delivered in existing editorial briefs/backlog: six clusters and all fifteen
proposals have an existing answer, exact source locator, unique missing contribution,
limits, permission/review need and release disposition. The ten application candidates
have their own bounded matrix in the same briefs. Six original approved manuscripts
and both held derivatives are retained. The two M04 guides are distinct from the
planned new audit-trail and approval-effectiveness articles; T002 onward is unexecuted.

Current inventory curation resolves 27 assets and 16 relationships. The historical
inventory snapshot is still its accepted 2026-11-25/Core 2.0.5 baseline; its full
`--check` refuses a changed tree and was not rebased or its dates renewed. Current
reference validation is separate from that snapshot comparison. No source receipt,
financial binding or independent-validation state was promoted by this curation.
