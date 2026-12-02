# FK22-M09 — Financial Engineering Tools

**Status:** Complete for selected MVP scope T001–T003 on 2026-12-01 (Europe/Berlin). The exact checklist, HTML/Markdown design without JSON and contextual guide link have maintainer approval and local readers. Future/Extended work remains unselected; no deployment or external distribution occurred.

## 1. Milestone identifier and title

`FK22-M09` — Financial Engineering Tools. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Deliver a useful evidence-backed checklist while preserving the repository’s no-financial-runtime boundary.

## 3. Current-state evidence

Existing CoreDoc/spec/consumer guidance supply assessment questions; the website has no financial calculator or backend. Root instructions prohibit financial calculations in repository tooling and maintaining FinKore financial implementations.

## 4. Problem statement

The candidate rounding/approval simulators would execute behavior the project deliberately leaves to consumers. Static educational checklists can offer practical value inside current architecture.

## 5. Scope

Feasibility and correctness/privacy requirements; one static auditability checklist, printable HTML and optional generated Markdown/JSON representations; optional AI-boundary questionnaire.

## 6. Explicit non-goals

No financial arithmetic playground, approval runtime, certification, numerical maturity score, sensitive-data collection or new backend.

## 7. Dependencies

`FK22-M01-T004`, `FK22-M04-T002`, `FK22-M05-T001`, `FK22-M05-T002`, `FK22-M05-T005`, `FK22-M06-T002`, `FK22-M10-T004`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Checklist marketed as an audit/certification; unsupported assessment scores; privacy leaks; mistaking fixture expectations for independent executed results.

## 9. Implementation strategy and execution boundaries

Use a static question/evidence/consumer-responsibility format with answers recorded locally/offline. Link to defined artifacts; no pass/fail conformance verdict. Any interactive financial behavior requires separately accepted scope and consumer ownership.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M09-T001

- [x] **Assess tool candidates against architecture and evidence**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M01-T004, FK22-M05-T001

**Description:** Classify each proposed tool by computation, source coverage, privacy and allowed implementation ownership.

**Motivation:** The proposal must not recreate removed financial execution under an educational label.

**Current implementation evidence:** Static checklist fits current readers; a rounding playground computes Money and an approval simulator evaluates defined financial behavior.

**Expected implementation:** Approve static auditability checklist as MVP; optional unscored architecture/AI questionnaires; mark rounding/approval runtimes blocked by current architectural scope and Future. Define exactness, deterministic context, errors/unchanged state and reviewer requirements for any future consumer-hosted tool proposal.

**Affected files/directories:** `SCOPE-AND-PRIORITIES.md`, existing website/consumer guidance; no Core or financial runtime changes.

**Acceptance criteria:** All five candidates have feasibility/tier/owner and a clear no-go boundary; user data stays local/offline; no score or compliance implication.

**Verification:** Root architecture-rule review; inspect supporting requirements and proposed execution effects.

**Expected deliverables:** Tool feasibility matrix and approved static-checklist requirements.

### FK22-M09-T002

- [x] **Create an evidence-backed auditability checklist**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M09-T001, FK22-M04-T002, FK22-M06-T002

**Description:** Write a concise technical assessment reader that helps teams ask useful questions and inspect evidence.

**Motivation:** A portable checklist makes knowledge applicable without claiming an audit service.

**Current implementation evidence:** Append-only history, actor/action/context, rejected-operation atomicity, explicit relevant approval facts and bounded identity are already specified; not all application controls are in Core.

**Expected implementation:** Create roughly 12–20 questions grouped by Money, change/state, history, approvals, identity and consumer operational boundaries. Every item states source, evidence to inspect, ambiguity and outside-scope responsibilities. Use unknown/not assessed states; avoid aggregate score or universal pass.

**Affected files/directories:** Approved canonical checklist source in existing website/editorial documentation; existing static reader registration/generator.

**Acceptance criteria:** Every item has actual source(s) and a scoped interpretation; financial/legal conclusions are absent; synthetic examples only; human copy approval precedes public eligibility.

**Verification:** Manual source-first review; `npm run website:build`; `npm run verify`; keyboard/no-JS/print review.

**Expected deliverables:** One approved, referenceable static checklist linked from the auditability application.

### FK22-M09-T003

- [x] **Verify checklist correctness, privacy and export parity**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M09-T002

**Description:** Check source mapping, accessible presentation and an offline export approach; avoid adding interactions merely to support downloads.

**Motivation:** An export that loses scope or provenance can mislead readers even when the page is accurate.

**Current implementation evidence:** Static HTML is the existing runtime; search/prompt scripts have exact page-specific profiles; no forms or telemetry exist.

**Expected implementation:** Provide printable HTML plus canonical Markdown source link; decide whether an allowlisted generated JSON export adds value. If JSON is selected, include item IDs, sources, version and limits with no user answers. Add negative fixtures for unsupported score/certification language and restricted source leakage.

**Affected files/directories:** Existing reader/portal generator tests; optional generated public checklist JSON with an explicitly registered export.

**Acceptance criteria:** Exported question/source/limitation fields match HTML; no answer submission, browser storage or external request beyond ordinary page assets; no financial operation execution.

**Verification:** `npm run verify`; inspect browser network/storage and print at 200% zoom; compare all selected export fields to source.

**Expected deliverables:** Validated accessible checklist and documented HTML/Markdown/JSON export decision.

### FK22-M09-T004

- [ ] **Design future financial demos only under consumer-owned scope**

**Tier:** Future  
**Priority:** P3  
**Complexity:** XL  
**Owner:** HYBRID  
**Status:** deferred  
**Dependencies:** FK22-M09-T001, FK22-M05-T005

**Description:** Investigate a separate consumer-owned rounding/approval educational implementation only after an explicitly accepted scope/hosting decision.

**Motivation:** Mathematical and state-machine correctness require more than a polished demonstration.

**Current implementation evidence:** No FinKore financial implementation or runner is maintained; Money uses exact decimal semantics and DOWN differs from FLOOR for negatives.

**Expected implementation:** If separately authorized, require exact arithmetic, explicit scale/mode/time/context, sign/tie/large-precision/residual and currency boundaries, failure unchanged-state observations, source-versioned expected cases and qualified review. Do not execute it within repository-maintenance tools or call it certification.

**Affected files/directories:** Future consumer repository/proposal; no executable financial code in current tree.

**Acceptance criteria:** Ownership and scope explicitly accepted before any coding; financial correctness plan includes defect-sensitive positive/negative/boundary tests and limitations; no automatic estimate before feasibility review.

**Verification:** Future consumer-owned evaluation against manifest-listed cases, separate from FinKore artifact verification.

**Expected deliverables:** Deferred playground/simulator proposal with correctness and privacy requirements.

### FK22-M09-T005

- [ ] **Evaluate unscored architecture and AI-boundary questionnaires**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M09-T003, FK22-M05-T002, FK22-M10-T004

**Description:** Extend useful checklist patterns without calculating financial outcomes or issuing assessment grades.

**Motivation:** Architects may benefit from structured questions about consumer responsibilities and AI effects.

**Current implementation evidence:** Agentic safety/effects and reference architecture can support questions but do not define authorization or a whole-system audit.

**Expected implementation:** Use static question/source/explanation pages; optional local/offline worksheets only. Include authorization ownership, source checking, approval relevance, effect confirmation, retries and audit evidence with unspecified behavior clearly labeled.

**Affected files/directories:** Existing checklist source/template and approved Agentic/application links.

**Acceptance criteria:** No runtime decisions or numeric score; all items cite supported semantics or identify a consumer-only question; no private financial prompts stored.

**Verification:** Source/permission review, `npm run verify`, keyboard/print/no-JS checks and privacy inspection.

**Expected deliverables:** Optional unscored assessment resources.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Every checklist item has a real source, purpose and limitation; outputs contain no regulatory/certification verdict or financial calculation; printable accessible content remains useful without JavaScript.

## 13. Verification procedure

Manual item-by-source review, internal link checks, export parity and `npm run verify`; inspect network/storage behavior and accessible print layout.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M09-T001, FK22-M09-T002, FK22-M09-T003. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer approves checklist wording and any new interaction/export design. Financial simulator scope would require a separate accepted proposal; this plan grants none.

## 16. Deferred work

Rounding/allocation playground and Approval Integrity Simulator; scored architecture assessments.

Non-mandatory task IDs: FK22-M09-T004, FK22-M09-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**M** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Tool feasibility and educational limits

| Candidate | Current fit | Correctness / privacy requirement |
| --- | --- | --- |
| Auditability checklist | MVP static reader | Actual clause/source per item; unknown/needs-inspection states; no aggregate audit/compliance pass. HTML print + Markdown; JSON optional and source-only. |
| SaaS architecture assessment | Extended static, unscored questionnaire | Map consumer responsibilities to sources; do not equate checklist completion with architecture correctness. |
| Rounding/allocation playground | Future; blocked by present financial-runtime boundary | Separate accepted ownership/scope; exact decimal/modes/sign/tie/residual tests and qualified review; no binary floating point. |
| Approval Integrity Simulator | Future; blocked by present financial-runtime boundary | Explicit facts/revisions/context/time, stable history and unchanged failure; never invent eligibility or authorization policy. |
| AI Agent Safety Checklist | Extended static questionnaire | Reference Agentic effect/safety clauses; no executable agent service, authorization bypass or generic retry/idempotency claim. |

All relevant resources must have crawlable explanatory HTML, assumptions, source/version links, attribution and scope. No backend, account, sensitive financial input or telemetry is justified by this scope. A static export contains questions and references only; any later answer export stays local and must preserve uncertainty and source/version context. Mathematical/financial tools cannot be made acceptable by calling them “illustrative”; ownership and correctness need a separately accepted decision.

## Execution evidence — 2026-12-01

T001 revalidated the five candidates against root architecture and current sources.
The durable feasibility/ownership/privacy matrix is in the existing website README
under Static review resources. One static auditability checklist remains MVP;
architecture and AI-boundary questionnaires remain Extended. Rounding/allocation
and approval runtimes remain Future, blocked by present repository scope until
a separately accepted consumer owner, correctness plan and qualified review exist.
Exactness, explicit scale/mode/time/context, sign/tie/residual/currency boundaries,
portable failures and unchanged-state evidence remain prerequisites to such a
future proposal, not financial code or new requirements in this repository.

T002 delivered PUB-0022, `docs/institutional/editorial/articles/PUB-0022.md`, through
the existing publication lifecycle. Sixteen questions in six groups cover Money,
change/state, history, approvals, identity and consumer operational boundaries.
Every question has evidence/purpose, actual source(s) and a scoped limitation/owner;
18 current project files have source receipts. Stable CHECK-01–CHECK-16 IDs and
`#check-01`–`#check-16` fragments identify editorial questions, not requirements.
The existing briefs record the manual claim/source review and excluded overclaims.
No participant text, restricted derivative, external finding or independent
financial validation was introduced.

The maintainer explicitly accepted “Aprovar checklist, exportação e link”. The
existing decision log and registry bind exact fingerprint
`962563595bd5b30bc425ce0818833ba5d0f57633e93910979b1220fbd199ed1d`, the printable
HTML/canonical Markdown design without JSON and the contextual PUB-0017 checklist
link. Generated reader: `learn/article-auditability-checklist.html`. The guide's
accepted body/metadata and all 21 previous records remain unchanged; its new
component reverses only the checklist's explicit editorial relation. The Explorer's
seven-link fingerprint remains `107e8bc708522e3d339e16545379f447d8ab5e06fbb65dec5e448ed9e2c3e487`.
The checklist is approved/public, with publication/revision dates null. The two
held derivatives retain their permission boundaries. It is a separate resource,
not a third new flagship article or an accepted assessment methodology.

T003 verified HTML/Markdown parity, all item/source/limitation fields and actual
expanded requirement IDs. Three new regressions test companion eligibility and
escaping, rejection of added scores/certification claims under stale receipts,
and prevention of restricted-source promotion without public writes. There are
no answer inputs, submission, telemetry, browser storage, numerical grades or
automatic source requests. Offline note states preserve Not assessed, Unknown,
Evidence located and Needs clarification; none yields an aggregate verdict.
JSON adds no demonstrated value to this accepted reading/printing task and was
explicitly not selected. Existing public catalog metadata remains separate from
any question/answer export; temporary test PDFs are outside the public tree.

Internal Chrome 146 review covered 390/768/1440 pixels plus 390 pixels without
JavaScript, private and public previews, 12 Tab observations per final sample,
native Enter from the guide and a 720-CSS-pixel/DPR-2 reflow check. The final public
matrix retained all 16 questions with no document overflow, scripts, form controls,
local/session storage, cookies, automatic third-party requests or script exceptions.
Native A4 printing at 100% and 200% retained all 16 item IDs, sources and limitations;
representative PDF pages were inspected visually. Print review caught a fixed
skip-link overlay; shared print styles now hide it and keep article headings with
following content. The required complete `learn:build` refreshed the shared asset
version while preserving the 60-source / 163-binding publication export and exact
content receipts. Temporary final print checks produced 11 and 36 pages respectively;
these are enlarged local renderings, not a new maintained PDF export or user study.

`npm ci --no-audit`, the final complete `npm run verify` and separate metrics check
passed: 219 maintenance tests, zero failures, documentation/traceability, deterministic
readers, licenses and whitespace valid. An earlier post-print execution received
SIGTERM after its tests; documentation/license/metrics checks passed separately and
the subsequent complete command passed with preview/browser closed. Editorial
source/permission and website content checks passed. The entire public metrics JSON
is unchanged: 64 indicators and source baseline `66d5e221b0eb`. Current public totals
are 105 HTML routes, 250 search records and 20 public entries out of 22 PUB records;
the undated checklist stays outside RSS. No dependency or financial artifact changed.

No CoreDoc obligation, specification requirement, conformance case, portable error,
stable financial identifier or Agentic operation was modified. No financial operation,
new assessment score, simulator, external message, tag, release or deployment occurred.
The actual stable-tree release gate remains separate from local development checks.
M03-T005 still awaits M10's final prompt journeys; this milestone does not complete it.
