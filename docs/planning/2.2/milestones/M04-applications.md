# FK22-M04 — FinKore Applications

**Status:** Complete: all three selected MVP tasks approved, generated and locally verified on 2026-12-01. No deployment.

## 1. Milestone identifier and title

`FK22-M04` — FinKore Applications. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Give visitors two useful problem-first entry points backed by existing financial knowledge.

## 3. Current-state evidence

Existing finding pages, 12 topic readers, consumer guidance and implementation walkthroughs supply foundations. No application-page registry or reusable application presentation was found; `learn/` remains generated static readers.

## 4. Problem statement

The current structure primarily groups sources and contract domains; readers investigating a problem need a bounded path across them.

## 5. Scope

Name/placement decision, reusable source-backed page model, two MVP pages, evidence map for ten candidates.

## 6. Explicit non-goals

No turnkey AP/expense platform, financial execution, concrete payment/tax/ledger rules, adoption claims or identity redesign.

## 7. Dependencies

`FK22-M01-T005`, `FK22-M02-T003`, `FK22-M03-T001`, `FK22-M05-T002`, `FK22-M05-T003`, `FK22-M06-T001`, `FK22-M07-T004`, `FK22-M12-T003`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Broad application titles may promise unsupported coverage; links can imply evidence supports more than it does; duplicating articles could cannibalize reading paths.

## 9. Implementation strategy and execution boundaries

Apply the maintainer-accepted D002 “Applied knowledge” contextual label; source/template/public-copy review remains to be completed. Separate application overviews from deeper article questions. Start with auditability and monetary integrity; reuse existing topics, generator and approved sources.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M04-T001

- [x] **Specify the accepted Applied knowledge page model**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M01-T005, FK22-M03-T001

**Description:** Use D002’s accepted Applied knowledge label and specify canonical source ownership, template and approval integration. Do not reopen the name choice without a material scope change.

**Motivation:** “Applications” can be read as installable products; “Use Cases” can imply demonstrated adoption.

**Current implementation evidence:** Current portal uses question-first findings and editorial topic routes; no applied-page type exists.

**Expected implementation:** Prepare one template specification: audience/problem/direct answer, assumptions, scenario, risk/failure, supported Core/evidence links, implementation responsibilities, related publications/prompts, limits, attribution/approval, canonical/version/date metadata. Use the accepted label and propose a small canonical source under `docs/institutional/website/` and an explicit route registry, not directory discovery.

**Affected files/directories:** Existing website architecture/selection/route declarations; new approved applied-source file(s) location decided before coding.

**Acceptance criteria:** D002’s accepted name is preserved, source/location is concretely specified, and every field has ownership; pages are non-normative; approval and visible content are bound; no new publication lifecycle duplicates M08.

**Verification:** Compare one template prototype with accepted design and editorial policy; no production HTML implementation in this planning session.

**Expected deliverables:** Approved page model, label and source/permission architecture.

### FK22-M04-T002

- [x] **Map ten candidate applications to actual evidence**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M04-T001, FK22-M06-T001

**Description:** Complete the candidate matrix below with exact original source IDs/paths, source limits and missing coverage.

**Motivation:** Application inventory must distinguish current evidence from a future system design aspiration.

**Current implementation evidence:** Money, Approvals, Workflow, Audit and Entities plus selected observations/interviews exist; tax, payment settlement, ledger posting and distributed coordination are deferred.

**Expected implementation:** Prioritize Auditability and Monetary Integrity. Mark Approval/Testing/AI Boundaries as Extended; architecture/legacy need qualification; AP/Expense/domain-modeling broad claims need further evidence. Empty evidence categories remain absent rather than filled with inferred links.

**Affected files/directories:** Canonical applied-source selections and existing editorial briefs; `spec/`, `conformance/`, `agentic/` read-only.

**Acceptance criteria:** All ten candidates have readiness/tier/owner and at least one current locator or explicit evidence gap; no “independently validated” label without actual review.

**Verification:** Resolve every source/reference and stable ID; inspect permission states and applicable conformance traceability.

**Expected deliverables:** Evidence-to-application map and prioritized candidate inventory.

### FK22-M04-T003

- [x] **Produce the two approved MVP application readers**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M04-T002, FK22-M05-T002, FK22-M02-T003

**Description:** Implement two public-reading candidates: Financial Software Auditability and Monetary Integrity, with maintainer review before public eligibility.

**Motivation:** Two concrete overviews create a coherent application dimension without committing to ten websites.

**Current implementation evidence:** Existing audit history/failure obligations, Money exactness/allocation and published findings offer bounded source coverage; complete product architecture remains consumer-owned.

**Expected implementation:** Codex drafts canonical sources/templates and review previews; maintainer reviews interpretations and grants public-copy approval; generate explicit static routes with metadata, source cards, related articles and a version-aware prompt link. Use existing design/assets.

**Affected files/directories:** Approved applied sources; `docs/tools/learn-portal-pages.js`, `build-learn-portal.js`, related tests; generated `learn/` readers/index/sitemap.

**Acceptance criteria:** Exactly two new overview readers satisfy the page model; no unsupported adoption/certification; restricted sources excluded; every concrete financial assertion traces to current authority; local preview alone grants no deployment.

**Verification:** `npm run website:build`; `npm run website:content:check`; `npm run editorial:check`; `npm run verify`; visual/keyboard/no-JS checks.

**Expected deliverables:** Two reviewed, explicitly registered application readers and shared generator support.

### FK22-M04-T004

- [ ] **Extend application coverage only after the MVP is useful**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M04-T003, FK22-M07-T004

**Description:** Select at most two next overviews from Approval Systems, Financial Software Testing and AI Agent Boundaries based on evidence and actual review capacity.

**Motivation:** Additional source-backed pathways may be valuable, but are not required to make the MVP coherent.

**Current implementation evidence:** Approvals validity, conformance consumer responsibilities and Agentic safety already supply focused material.

**Expected implementation:** Reuse the model with exact sources and a new human review packet; add further pages only if overlap with existing articles is justified. Evaluate Architecture/Legacy/Domain Modeling afterward.

**Affected files/directories:** Existing applied sources, route registry and editorial selections.

**Acceptance criteria:** Each selected overview adds a distinct question and source coverage; no page becomes a placeholder, product claim or excuse to alter the Core.

**Verification:** Same generation, source/permission, link and UX checks as T003.

**Expected deliverables:** Optional bounded application expansion.

### FK22-M04-T005

- [ ] **Keep complete AP and Expense system guides out of the MVP**

**Tier:** Future  
**Priority:** P3  
**Complexity:** XL  
**Owner:** HYBRID  
**Status:** deferred  
**Dependencies:** FK22-M04-T002, FK22-M05-T003, FK22-M12-T003

**Description:** Investigate evidence required for full Accounts Payable Automation and Expense Management guides before committing to broad claims.

**Motivation:** Founder experience and primitive specs do not establish an independently validated end-to-end architecture.

**Current implementation evidence:** `spec/README.md` explicitly defers concrete invoice/expense/payment/tax/ledger models; founder accounts concern bounded professional experience.

**Expected implementation:** List process controls, fraud/authorization, integration, policy, settlement/accounting boundaries and suitable reviewers/sources; estimate implementation only after that investigation. Any Core proposal follows separate governance.

**Affected files/directories:** Existing editorial backlog/application source map; no new financial specification.

**Acceptance criteria:** Broad guides remain deferred until adequate source rights, domain review and human capacity exist; illustrative AP/Expense diagrams from M05 are not promoted to complete-system guides.

**Verification:** Qualified source/gap review; permission and reviewer-scope checks.

**Expected deliverables:** Deferred AP/Expense research and publication brief, estimate provisional.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Two approved pages contain a concrete problem, concise answer, bounded scenario, risks/failures, architecture considerations, original source paths, limitation and next reading; all ten candidates have feasibility dispositions.

## 13. Verification procedure

Generator, registry/permissions and link tests; `npm run website:content:check`; `npm run editorial:check`; `npm run verify`; responsive/keyboard review.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M04-T001, FK22-M04-T002, FK22-M04-T003. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

The maintainer selected the Applied knowledge label in D002; new substantive public copy and the source/template model still follow existing governance. Participant reuse and financial interpretation require their own applicable review.

## 16. Deferred work

Eight additional broad application pages; AP/Expense full-system guides await adequate independent evidence.

Non-mandatory task IDs: FK22-M04-T004, FK22-M04-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**L** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## M03 prerequisite execution: accepted page model

On 2026-12-01 the maintainer explicitly answered “Aprovar o modelo proposto” to
the concrete M04-T001 question during requested M03 work. The accepted label stays
Applied knowledge. Canonical manuscript paths, the two explicit routes, all field
owners and the existing editorial fingerprint/permission lifecycle are defined in
the [website architecture](../../../institutional/website/README.md#applied-knowledge-model).
The current validator permits only editorial article bodies/routes; M04 must extend
it with the accepted bounded guide mapping and negative fixtures, rather than loosen
path/permission/receipt checks generally. The two guides remain distinct from the
two planned articles; article-format metric units remain explicit.

A temporary placeholder prototype reused the existing article reader at 390/1440px,
with a draft banner/noindex and outside `learn/`. This validates the template approach,
not financial content. T001 is done; T002 onward and actual guide/source/public
approvals remain unexecuted. No new PUB ID was allocated, body published or host changed.

## Candidate application inventory

| Candidate | Starting sources | Feasibility / tier |
| --- | --- | --- |
| Financial Software Auditability | `spec/audit/{events,append-only,relationships}.md`, CoreDoc, PUB-0016 | MVP: obligations/evidence, not audit assurance. |
| Monetary Integrity | `spec/money/`, CE-FINDING-0001, PUB-0009/0010/0012 | MVP: problem overview joining existing articles. |
| Financial Approval Systems | `spec/approvals/validity.md`, conditions/decisions | Extended, focused effectiveness question. |
| Financial Software Testing | Manifest, traceability, consumer guide | Extended; no repository runner or executed conformance claim. |
| Financial AI Agents | Agentic effects/safety/operations | Extended; no universal execution authorization. |
| Financial SaaS Architecture | Implementation guide, PUB-0015, M05 | Extended overview; no complete SaaS blueprint. |
| Financial Legacy Modernization | Approved original interviews, methodology Case E | Extended links to original accounts; derivatives held until permission. |
| Financial Domain Modeling | `spec/entities/`, glossary | Extended bounded overview; broad DDD prescription needs original external sources. |
| Accounts Payable Automation | Consumer primitive mappings and bounded founder experience | Future full guide; illustrative M05 diagram optional. Settlement/tax/posting/invoice policy missing. |
| Expense Management | Consumer primitive mappings and bounded founder experience | Future full guide; illustrative M05 diagram optional. Reimbursement/tax/enterprise controls not standardized. |

Template ownership: CODEX prepares canonical text and generated template; MAINTAINER approves new public interpretation and exact selected sources; qualified reviewers address material unsupported financial interpretations; EXTERNAL_SERVICE has no role in the local reader. New source type/approval representation must reuse or explicitly adapt existing M08 source/permission validation, never let source discovery publish. If no suitable permission path is available, retain the review preview outside `learn/` until resolved. D002 and M04-T001 accepted the label and exact source/route model; the two guide bodies now have their own receipts. Stable existing URLs remain unchanged.


## M04 execution and acceptance — 2026-12-01

All three selected MVP tasks are delivered locally. T001's source/template model
was already accepted during M03. T002 maps all ten candidates to exact sources,
readiness, missing scope and owner; the six-cluster/fifteen-topic reconciliation
required by M06-T001 is recorded in existing editorial briefs and backlog. Six
original approved manuscripts are retained and two derivatives remain held.

For T003, the maintainer explicitly accepted PUB-0017 and PUB-0018 with “Aprovar
os dois guias”. Exact fingerprints are bound in the original editorial registry
and institutional decision log. The source/route exception is closed to those two
identity/body/route pairs and their engineering type; normal article registration,
containment, source freshness and human-receipt checks remain in force. Drafts,
restricted sources, malformed aliases and stale approvals have regression coverage.
The guides use current Core 2.1.0 obligations and published expectations; no
financial implementation or outcome calculation was added to repository tooling.

The necessary M05-T001/T002 responsibility matrix/chapter was prepared without
changing the existing implementation guide, which is an approved article source.
The maintainer accepted its exact SHA-256 with “Aprovar o capítulo”. Its separate
registered technical reader contains two explanatory text diagrams, prose equivalents
and keyboard-scrollable regions. Existing local artwork was reused. No new pattern
name, runtime, financial API, installable package or independent validation is claimed.

The generated local tree now has 101 HTML routes and 238 search records. Core,
Research & Evidence and Publications link the two guides and responsibility view;
search, sitemap and source-to-reader links use explicit eligible routes. Null
publication dates are preserved and no RSS item is fabricated from approval dates.
The public editorial projection has 18 records, 16 public-eligible and two held;
eight approved article-format readers include these two guides. These registry
counts do not add a new M05 metric: all 64 metric definitions/values are unchanged.

Twelve isolated-review and twelve final-public-tree browser samples covered all
three pages at 390/768/1440px with JavaScript and at 390px without it. Native Enter
followed source/chapter and article links; separate 12-Tab samples inspected focus.
No page overflow or JavaScript exception was observed. This is bounded internal
review, not actual participants, exhaustive accessibility or financial execution.
Original contract/source semantics, old publication records, portraits, styling,
training permissions and remote hosting are unchanged. Extended/Future application
work was not selected. Deployment and external distribution remain unauthorized.


Final validation passed: supported Node 24.15.0, `npm ci --no-audit`, `npm run verify`
with 201 maintenance-tool tests, website-content/editorial/metrics checks, planning
consistency, source/requirement/vector reference checks and Markdown links. Financial
behavior was not executed. Metrics source fingerprint is `3bfbd8965abb`; the same
64 definitions/values are retained. The whole 101-route public graph remains within
three internal links from Home, with 100 typed visible breadcrumbs. Source inputs
and all 16 original publication records were checked unchanged after the new exact
receipts. No fresh vulnerability audit was needed for unchanged dependencies.

A regression fixture also exposed that a public responsibility reader must remain
reachable when all editorial articles are in review. Its contextual link is now
independent of eligible article rows; no orphan-check or permission guard was weakened.
Final tests include the two guide identity/source/route gates, approval/source-change
rejection, draft output exclusion and keyboard-scrollable responsibility diagrams.
No closure report, release note, version promotion or publication gate waiver was added.
