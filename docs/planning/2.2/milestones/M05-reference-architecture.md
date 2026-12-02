# FK22-M05 — Financial Integrity Reference Architecture

**Status:** Complete for the accepted MVP scope (T001/T002), delivered and approved during M04 and revalidated on explicit M05 execution on 2026-12-01. Extended/Future work remains unselected.

## 1. Milestone identifier and title

`FK22-M05` — Financial Integrity Reference Architecture. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Explain how consumer-owned systems use FinKore artifacts without introducing a runtime or new normative architecture.

## 3. Current-state evidence

`docs/implementation-guide.md`, `conformance/consumer-guide.md`, `agentic/{operations,effects,safety,discovery}.md` and PUB-0015 already explain execution boundaries. `spec/workflow/conflicts.md` excludes locks/distributed coordination; Entity revision and Agentic idempotence are bounded.

## 4. Problem statement

At the planning baseline, a cohesive illustrative responsibility view was missing. The accepted unnamed view is now delivered in the responsibility chapter; D003 does not adopt “Financial Integrity Layer” as a pattern or subsystem.

## 5. Scope

One non-normative architecture reader and responsibility map; optional AP/Expense diagrams and scoped specialist challenge.

## 6. Explicit non-goals

No maintained financial implementation/runner/adapter, new transaction/idempotency guarantees, deployment architecture mandate, compliance claim or normative change.

## 7. Dependencies

`FK22-M01-T004`, `FK22-M03-T001`, `FK22-M04-T002`, `FK22-M06-T001`, `FK22-M12-T001`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

An attractive diagram can quietly prescribe a runtime layer, expand scope or equate conformance with application correctness.

## 9. Implementation strategy and execution boundaries

Before editing a shared source such as the implementation guide, inspect every publication source receipt/hash that binds it (including PUB-0015). A changed source requires an actual impact/freshness review and, where its bound approved fingerprint changes, a new applicable human receipt; never renew review dates or source approvals just to make checks pass. Prefer a separately registered non-normative chapter if that avoids altering unrelated approved source material. First define a claim/boundary matrix. Use existing guidance as canonical owner and preserve D003’s accepted unnamed responsibility view; check primary pattern sources for specific illustrative claims only. Show artifacts → consumer evaluation/design and consumer financial implementation → application execution.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M05-T001

- [x] **Validate the accepted responsibility view against current artifacts**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M01-T004, FK22-M03-T001

**Description:** Apply D003’s accepted non-normative responsibility view without a new pattern name; compare actual consumer boundaries with current artifacts and primary pattern sources only where architectural claims require them.

**Motivation:** The accepted unnamed view must still avoid implying a new runtime dependency or established FinKore architecture pattern.

**Current implementation evidence:** Current implementation guide and PUB-0015 assign execution to consumers; no Financial Integrity Layer implementation or normative term exists.

**Expected implementation:** Build a matrix of normative obligations, illustrative design, consumer decisions and explicit unsupported areas. D003 already selects the unnamed descriptive responsibility view; do not reopen terminology or claim pattern equivalence. Inspect primary architecture sources only for specific illustrative claims.

**Affected files/directories:** `docs/implementation-guide.md`, existing editorial architecture brief; Core/spec/Agentic read-only.

**Acceptance criteria:** Boundaries cover Money, state, audit, approvals, Entity identity, persistence, transactions, integrations, authorization, retries/concurrency and AI. No generic idempotency promise; unspecified Agentic values remain unspecified.

**Verification:** Compare `spec/workflow/conflicts.md`, `spec/entities/revisions.md`, `agentic/operations.md` effect matrix and `agentic/safety.md`; qualified review of all new claims.

**Expected deliverables:** Responsibility boundary matrix implementing the accepted D003 direction.

### FK22-M05-T002

- [x] **Publish a bounded reference architecture in existing guidance**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M05-T001, FK22-M06-T001

**Description:** Add one non-normative architecture chapter/reader using existing documentation ownership, with two diagrams and concrete consumer responsibilities.

**Motivation:** Architects need an inspectable explanation of how artifacts support design and evaluation.

**Current implementation evidence:** Existing reader for `docs/implementation-guide.md` already provides adoption guidance; no separate architecture renderer is necessary.

**Expected implementation:** Codex drafts a component/responsibility diagram and a failure/decision evidence sequence; maintainer reviews. Explain DDD boundaries, application/domain services, persistence and integrations as optional design choices. Show consumer dispatch/observation/comparison without defining a repository adapter API.

**Affected files/directories:** `docs/implementation-guide.md` and generated reader; existing editorial brief/links. A separate canonical chapter only if needed for clarity and explicitly registered.

**Acceptance criteria:** Two diagrams render/read accessibly with textual equivalents; each financial statement cites current sources; distinguish conformance from whole-system correctness and technical integrity from regulatory compliance; API/storage remain consumer choices.

**Verification:** `npm run website:build`; `npm run verify`; manually inspect diagram semantics and accessible text; check source version and all references.

**Expected deliverables:** One reviewed reference-architecture chapter and diagrams integrated with current guidance.

### FK22-M05-T003

- [ ] **Add illustrative AP and Expense responsibility examples**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M05-T002, FK22-M04-T002

**Description:** Draw two bounded integration examples using invented synthetic contexts and clearly separated consumer obligations.

**Motivation:** Concrete application diagrams can clarify financial control boundaries without claiming full-system support.

**Current implementation evidence:** Core supports reusable primitives and bounded revisions/approvals; it does not define payment settlement, tax or posting.

**Expected implementation:** Show invoice/expense subject as consumer model; connect amount policy, approval-relevant facts, lifecycle rejection/history and external integrations. Mark authentication, multi-tenant isolation, accounting, settlement and concurrency explicitly consumer-owned/outside coverage.

**Affected files/directories:** Existing reference chapter/application sources; optional diagrams and explanatory tables.

**Acceptance criteria:** Both examples contain assumptions, failure/state preservation and unsupported areas; no complete AP/Expense implementation or new primitive appears.

**Verification:** Review against owning spec documents and conformance expected observations; static link/diagram checks; `npm run verify`.

**Expected deliverables:** Two optional illustrative application architectures.

### FK22-M05-T004

- [ ] **Commission a bounded architecture challenge when available**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** EXTERNAL_SPECIALIST  
**Status:** optional  
**Dependencies:** FK22-M05-T002, FK22-M12-T001

**Description:** Ask an identified willing architecture/financial reviewer to challenge the specific diagrams and assumptions after outreach authorization.

**Motivation:** AI-assisted internal review is not independent validation.

**Current implementation evidence:** Existing M09 review packages describe scoped review, permissions and disagreement; no new reviewer is appointed.

**Expected implementation:** Reviewer declares expertise, relationship, compensation/conflicts and tested claims. Record critiques and dispositions through existing review/feedback mechanisms; publish only permitted content. No requirement for positive conclusions.

**Affected files/directories:** Existing `experts/reviews/` workflow and M09 engagement records after applicable authorization.

**Acceptance criteria:** Actual participant/source/scope and reuse consent are recorded, or task remains optional awaiting participation; no independent-endorsement label from a paid or related review.

**Verification:** `npm run engagement:check`; existing review collection validator if records change; inspect permission and issue disposition.

**Expected deliverables:** Optional attributed critique and bounded response.

### FK22-M05-T005

- [ ] **Defer a named architecture framework and executable examples**

**Tier:** Future  
**Priority:** P3  
**Complexity:** XL  
**Owner:** MAINTAINER  
**Status:** deferred  
**Dependencies:** FK22-M05-T004

**Description:** Reconsider a reusable named framework only if actual use and expert challenge justify a larger initiative.

**Motivation:** Turning an explanatory chapter into a framework would create new maintenance and scope obligations.

**Current implementation evidence:** Repository publishes contract artifacts and domain-neutral tooling; consumer-owned implementations are deliberately removed.

**Expected implementation:** Require a separate accepted scope proposal for runtime examples, libraries or architecture mandates. Estimate only after consumer needs and ownership are known.

**Affected files/directories:** Future proposal through existing contribution/governance process.

**Acceptance criteria:** No installable library, runtime service, adapter API or implementation enters the current release under this task.

**Verification:** Architecture/governance review against root instructions.

**Expected deliverables:** Deferred scope proposal only if justified; no implementation commitment.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Every box/arrow states owner, effect and non-normative meaning; contract obligations and consumer policy are distinguishable; no Money calculation enters `docs/tools` or website runtime.

## 13. Verification procedure

CoreDoc/spec-first source review; exact operation/error ID checks; `npm run verify`; diagrams checked for supported concurrency/idempotency assertions.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M05-T001, FK22-M05-T002. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

D003 already accepts the unnamed responsibility view; new architecture prose and concrete diagrams still require their applicable review. Specialist review of novel financial claims is scoped; a demonstrated blocking defect must be resolved or excluded.

## 16. Deferred work

Complete AP/Expense architecture and executable educational simulators.

Non-mandatory task IDs: FK22-M05-T003, FK22-M05-T004, FK22-M05-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Required architecture coverage

| Concern | Explain from existing FinKore artifacts | Consumer or outside responsibility |
| --- | --- | --- |
| Money | Exact decimal, currency, explicit scale/mode/allocation | Choice of product policies and actual execution/storage. |
| State and Entity | Declared transition/guard, stable identity, supported revisions | Application model, database isolation/locks, persistence transaction. |
| Approval | Committed decision/history plus declared relevant facts and explicit context | Authorization/eligibility policy, actual UI facts, orchestration. |
| Audit | Required evidence, immutable logical history, relationships | Infrastructure durability/access/privacy/retention, distributed ordering. |
| Atomic rejection | Defined non-mutating failed operation observations | Cross-service atomicity, retries, message delivery and recovery. |
| Integrations | Consumer use of values/errors/effects | FX source, bank/payment/tax/accounting systems, settlement/reconciliation. |
| AI operation | Canonical operation identifiers/effects/preconditions | Agent planning, authorization, confirmation, tools, transport and execution. |
| Verification | Artifact discovery and requirement/vector mapping | Implementation dispatch, observation/comparison/reporting and consumer evidence. |

M05-T001 validates any specific pattern-related assertions against primary sources such as [Cockburn’s original Hexagonal Architecture description](https://alistair.cockburn.us/hexagonal-architecture/) and [Martin’s Clean Architecture description](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html), plus an original DDD source selected at execution. Those pages are candidate reading, not source validation performed here. Do not equate Financial Integrity Layer with an established pattern by analogy. Prefer the descriptive responsibility view if the new label adds confusion.

Minimum diagrams: (1) contract artifacts and consumer responsibility boundaries; (2) proposed change → consumer validation/evaluation → defined commit or unchanged failure → required evidence. Accessible prose must explain both. AP/Expense diagrams are Extended and cannot be prerequisites for the two MVP application pages.


## Required responsibility-view execution during M04 — 2026-12-01

Selected T001/T002 were necessary prerequisites for the requested M04. The canonical
chapter is `docs/institutional/website/responsibilities.md`, explicitly registered as
`learn/responsibilities.html`. A separate chapter preserves the approved source hashes
of the existing implementation guide and PUB-0015. The boundary matrix covers Money,
state, history, approvals, Entity identity, persistence/transactions, integrations,
authorization, retries/concurrency and AI. Two text diagrams have prose explanations
and keyboard-scrollable regions; no diagram library or executable financial behavior
was introduced. Optional code organization is not presented as a standard pattern.

The maintainer explicitly accepted the exact chapter with “Aprovar o capítulo” on
2026-12-01; its SHA-256 receipt is in the existing institutional decision log. This is
bounded maintainer acceptance of non-normative guidance, not independent specialist
validation, financial correctness, compliance, source-review renewal or remote
publication. Both selected tasks are delivered; Extended/Future work is unselected.


## Explicit M05 execution revalidation — 2026-12-01

The maintainer requested “Rode M05” after M04 delivery. Both selected MVP tasks
were already implemented and their exact chapter accepted during M04; this run
revalidated the existing result rather than creating duplicate guidance or
reopening the accepted name/content decision. The chapter still matches approved
SHA-256 `55dcba7749cc91f93e2553034c5b97a1fba947d3308102856b573784f48eda49`;
both applied-guide source receipts still bind that same content.

Checks confirmed the two accessible diagrams, responsibility table, canonical
reader, Core entry link, sitemap entry and existing source/consumer boundaries.
`npm run learn:check`, `npm run editorial:check`, planning consistency and diff
checks passed without changing generated output or renewing any source approval.
The 201-tool-test full verification from M04 remains the implementation evidence;
it was not relabeled as newly rerun here. No code, financial source, manuscript,
participant permission, public metric or hosting behavior changed. Completed task
counts stay unchanged; this records milestone-level completion of its selected
scope. AP/Expense examples and specialist challenge remain Extended/unselected;
a named framework/runtime remains Future/deferred. No remote publication occurred.
