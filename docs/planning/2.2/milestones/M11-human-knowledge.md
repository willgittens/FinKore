# FK22-M11 — Human Knowledge & Founder Experience

**Status:** Selected MVP T001 complete on 2026-12-01. Existing approved titles and attribution now link complete human accounts and inspectable work from Applied knowledge paths. Optional/deferred tasks remain unselected.

## 1. Milestone identifier and title

`FK22-M11` — Human Knowledge & Founder Experience. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Make existing approved professional knowledge easier to discover while preserving people, scope and confidentiality.

## 3. Current-state evidence

Two approved Legacy interviews, one specialist report, accepted founder biographies, evidence register, six case studies and portfolio already exist. Existing archive process separates narrative, interpretation, permission and normative decisions.

## 4. Problem statement

Human/thematic links can improve discovery; inventing a new interview lifecycle or rewriting accepted founder copy would duplicate approved work. A financial timeline lacks verified coverage.

## 5. Scope

Preserve current copy, check thematic links and inspectable work; optional lifecycle refinement, timeline feasibility and new founder wording only with approval.

## 6. Explicit non-goals

No new credentials, founder-exclusive attribution, retrospective interview dates, consent expansion, unsolicited professional contact or portfolio repositioning.

## 7. Dependencies

`FK22-M03-T001`, `FK22-M03-T003`, `FK22-M03-T005`, `FK22-M06-T001`, `FK22-M12-T003`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Historical recollection presented as verified chronology; extracting approved interview text into unauthorized derivatives; changing omission notes or participant roles.

## 9. Implementation strategy and execution boundaries

Reuse original archive/portfolio sources; link approved accounts as accounts. Record specific permission gaps; defer timeline construction until source/rights review.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M11-T001

- [x] **Improve links to existing approved human knowledge**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M03-T001, FK22-M03-T003

**Description:** Connect current Legacy and founder work to the applied/evidence paths using already approved link context.

**Motivation:** Visitors should see the people and decisions behind knowledge without a personal-portfolio redesign.

**Current implementation evidence:** Elaine Richardson/Otilia Borges interviews, Vandeir Silva report and founder case readers already exist with attribution and limitations.

**Expected implementation:** Link original accounts and demonstrated work where directly relevant; preserve credit to independent contributors and AI assistance; use existing summaries within approved scope. Exclude new quote extraction and unsupported expanded profiles.

**Affected files/directories:** Existing public selection/templates, accepted founder portfolio and archive source mappings.

**Acceptance criteria:** Original narratives, confidential omissions, images and stable IDs unchanged; new links do not imply endorsement or independent validation; no private founder draft exposed.

**Verification:** `npm run verify`; compare original readers and attribution; inspect source permission/selection boundaries.

**Expected deliverables:** Clearer human-knowledge and inspectable-work paths.

### FK22-M11-T002

- [ ] **Refine interview lifecycle only where a current gap is evidenced**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** S  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M11-T001

**Description:** Review existing interview discovery/category/permission/correction process and change only demonstrated gaps.

**Motivation:** An interview and approval workflow already exists and should remain canonical.

**Current implementation evidence:** Legacy README and local tools cover source narratives and traceability; publication/derivative consent is not interchangeable.

**Expected implementation:** Identify actual missing category links or approval fields; propose proportionate correction/withdrawal/confidentiality handling within existing instructions. New interview outreach remains in M12 with explicit authorization.

**Affected files/directories:** `experts/legacy/` owning guidance/source metadata and existing validators only if justified.

**Acceptance criteria:** One workflow remains authoritative; participant attribution/omission/approval boundaries preserved; unknown permission does not become public eligibility.

**Verification:** Existing Legacy checks described in `experts/legacy/tools/README.md`; human permission/source review; `npm run engagement:check` when relevant.

**Expected deliverables:** Optional targeted lifecycle improvements.

### FK22-M11-T003

- [ ] **Assess a verifiable financial software timeline**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M11-T001, FK22-M06-T001

**Description:** Evaluate which dated events could be responsibly supported by original sources or approved professional accounts.

**Motivation:** An appealing timeline must not turn recollection or guessed dates into institutional history.

**Current implementation evidence:** Approved accounts discuss COBOL/mainframes and modernization, but no complete source-backed Financial Software Timeline exists.

**Expected implementation:** Prepare a feasibility table of candidate event, date precision, original locator, attribution, corroboration status, permission and contextual relevance; compare editorial value to maintenance burden.

**Affected files/directories:** Existing editorial backlog/Legacy guidance; source records read-only unless separately authorized.

**Acceptance criteria:** Unsupported dates/events remain gaps; no fabricated chronology or claim of exhaustiveness; historical context stays separate from personal experience.

**Verification:** Check original publication/event sources and participant reuse scope; qualified historical review when needed.

**Expected deliverables:** Timeline feasibility and source/permission gap assessment.

### FK22-M11-T004

- [ ] **Defer timeline publication until evidence and consent are adequate**

**Tier:** Future  
**Priority:** P3  
**Complexity:** L  
**Owner:** HYBRID  
**Status:** deferred  
**Dependencies:** FK22-M11-T003, FK22-M12-T003

**Description:** Build a timeline only after feasibility, source rights and competent review support a bounded historical scope.

**Motivation:** Publication imposes ongoing correction and attribution obligations.

**Current implementation evidence:** No approved timeline dataset or historical review was found.

**Expected implementation:** If separately selected, define date uncertainty, alternative interpretations, canonical event IDs, corrections, accessible list view and citations. Do not treat interview approval as blanket historical-derivative authorization.

**Affected files/directories:** Future approved editorial/timeline sources and existing static generator.

**Acceptance criteria:** Every event has attributable source and rights; accessible text alternative; no date fabrication or claim of historical completeness.

**Verification:** Source-by-event/permission review plus existing editorial/build/link checks.

**Expected deliverables:** Deferred timeline only after evidence gates.

### FK22-M11-T005

- [ ] **Consider new founder wording only for an evidenced reader problem**

**Tier:** Extended  
**Priority:** P3  
**Complexity:** S  
**Owner:** MAINTAINER  
**Status:** optional  
**Dependencies:** FK22-M11-T001, FK22-M03-T005

**Description:** Decide whether any new personal wording is needed after reviewing actual navigation/attribution friction.

**Motivation:** Accepted founder copy already connects motivation, maintenance and inspectable work.

**Current implementation evidence:** M06/M09 biographies and contribution portfolio are accepted; no new personal wording is authorized by planning.

**Expected implementation:** Prefer links and accepted copy. If a distinct correction is needed, update the canonical founder register/portfolio, obtain exact new wording approval and preserve contributors’ separate roles.

**Affected files/directories:** Existing founder evidence register, accepted biography sources and selected readers only if approved.

**Acceptance criteria:** New personal claim has evidence and founder approval; no invented credential or reattributed outside/AI work; no unnecessary second biography.

**Verification:** Register-to-source and selected-output review; existing website/source checks.

**Expected deliverables:** Optional approved targeted personal-copy correction, or explicit no-change decision.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Existing narratives/omissions remain intact; human attribution is visible on selected paths; no new quote/derived profile appears without appropriate approval; timeline feasibility is explicit.

## 13. Verification procedure

Existing collection/engagement validators if sources change; `npm run verify`; manual original-vs-reader/attribution comparison.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M11-T001. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

New participant reuse or personal wording requires applicable consent/approval; accepted M06/M09 copy needs no repeat approval.

## 16. Deferred work

New interviews, historical timeline publication and personal narrative revisions.

Non-mandatory task IDs: FK22-M11-T002, FK22-M11-T003, FK22-M11-T004, FK22-M11-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**M** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.



## Execution and handoff — 2026-12-01

T001 is complete within the selected MVP, following M03-T001/T003. Existing
Applied knowledge areas on Core, Research & Evidence and Publications now include
four native links to the complete Elaine Richardson/Otilia Borges interviews,
Vandeir Silva report and six inspectable case studies. Explicit PUB-0005–PUB-0008
identity/route pairs and `existing_reader` format use the same active-public and
permission eligibility checks as current readings. Titles and author/role labels
come directly from the accepted editorial registry, without a new profile, quote,
summary, historical date or financial interpretation. The existing navigation
limitation remains visible. No new Expert/Explorer relationship is asserted.

This bounded implementation uses the existing M06/M09 founder acceptance, original
interview/report publication scopes and the maintainer's instruction to run M11.
It grants no new derivative rights, participant reuse, endorsement or independent
validation; no new personal wording required approval. The existing founder role
label explicitly separates responsibility and source contributions. Original and
AI-assisted authorship disclosures remain in the unchanged complete sources.

A before/after SHA-256 comparison of all 106 HTML readers and selected canonical
records found only the three intended host pages changed. Both interview sources
and readers, confidential omission notices, the specialist source/reader, founder
biographies, evidence register, six cases/portfolio, all PUB records, saved public
projection, original evidence export, prompt library, Explorer selection, metrics,
search index, sitemap and feed remained identical. No source review dates, approval
receipts, participant profiles, images or financial artifacts were edited.

Twelve final local Chrome 146 samples covered the three host pages at 390/768/1440
CSS pixels with JavaScript and 390 without it. All four links retained exact registry
credit and reached the original destination through focus and native Enter: 48
link journeys. Two focused four-link Tab sequences confirmed ordering and visible
focus at 390/1440. No page overflow, script, new control, browser storage, automatic
third-party request or script exception was observed in the sampled paths. Desktop
and mobile screenshots were inspected; existing reading-note/link-directory styles
and assets are retained. The first focus assertion ran before entering keyboard
mode; the driver was corrected to dispatch Tab before inspecting `:focus-visible`.
No site style was changed to satisfy that browser-driver assertion. These are
internal checks, not participant feedback or measured human comprehension.

The existing Applied knowledge regression now also rejects inactive, review-only,
permission-pending/restricted, unselected, wrong-route or wrong-format human records
and checks original registry author/role preservation. No new test suite, dependency,
client script, interaction profile, route or content catalog was added. Source/content
and metric checks passed. The supported Node 24.15.0 dependency installation used
`npm ci --no-audit`; its initial restricted attempt was interrupted and the supported
installation completed before verification.

Optional lifecycle T002, timeline feasibility T003 and founder wording T005 were
not selected; timeline publication T004 remains deferred. Timeline evidence/rights
coverage has not been newly assessed and no timeline dataset or historical review
is claimed. Existing archive process, corrections/withdrawal/confidentiality handling
and participant approval forms remain authoritative without a parallel workflow.

No CoreDoc obligation, specification requirement, conformance case, portable error,
stable financial identifier or Agentic semantics changed. No financial operation,
new participant contact, external message, derivative publication, tag, release,
remote configuration change or deployment occurred. Dependencies/lockfile are
unchanged; no new network vulnerability assessment was required. Stable-tree
publication checks remain separate with the release milestone.

Final complete `npm run verify` passed: 224 maintenance-tool tests, zero failures,
447 requirements/1,874 vectors structurally checked, documentation/traceability,
deterministic readers, licenses and whitespace valid. Separate editorial source
and permission checks passed for 22 PUB records/20 public selections, website
content refresh-check found no differences, and all 64 public metric rows and
metadata remain unchanged at source baseline `66b38b7808e9`. Local totals remain
106 HTML routes and 254 search records. Final planning and documentation-link
checks passed; the program now has 36 done tasks, fourteen planned, one externally
blocked, seventeen optional and ten deferred, none in progress or awaiting approval.
