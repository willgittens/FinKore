# FK22-M03 — Semantic Identity & Information Architecture

**Status:** Selected MVP T001–T003/T005 complete on 2026-12-01. Final approved application, Explorer and prompt prerequisites are delivered; nine internal audience journeys passed. Extended glossary work remains optional.

## 1. Milestone identifier and title

`FK22-M03` — Semantic Identity & Information Architecture. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Connect financial engineering questions to the accepted Experts/Core/Network identity and existing topic structure.

## 3. Current-state evidence

`docs/institutional/positioning.md`, knowledge inventory taxonomy/audience journeys, `spec/glossary.md`, 12 populated `topic-*.html` routes, local collection search and shared navigation already exist. Public GitHub API description matches the broad initiative.

## 4. Problem statement

Problem-oriented entry points and consistent entity/breadcrumb relationships are incomplete. An additional audience-specific menu or normative glossary would duplicate working mechanisms.

## 5. Scope

Territory map, verified entity identity, related links, visible breadcrumbs, existing glossary discovery and bounded journey checks.

## 6. Explicit non-goals

No new positioning, measured keyword-volume claims, audience-specific navigation trees, invented sameAs or normative terminology changes.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M01-T004`, `FK22-M04-T001`, `FK22-M08-T003`, `FK22-M10-T004`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Topic labels mistaken for evidence; founder over-attribution; stale historical versions read as current; navigational overload.

## 9. Implementation strategy and execution boundaries

Extend existing topics/registries and keep primary navigation stable unless the approved two-page slice proves a distinct need.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M03-T001

- [x] **Map semantic territories onto existing evidence and topics**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M01-T004

**Description:** Create one territory-to-question-to-source map across the 15 proposed territories and existing 12 editorial topics.

**Motivation:** Useful topic coverage starts with available knowledge rather than guessed keyword volumes.

**Current implementation evidence:** Knowledge inventory has 27 selected assets and 16 typed relationships; editorial topics already cover Money, rounding, approval/state/history, architecture and legacy.

**Expected implementation:** Use the territory map below; label strong/partial/context-only evidence, unsupported questions and audience routes; reference current canonical artifacts rather than rename topics.

**Affected files/directories:** Existing institutional knowledge inventory and editorial briefs, maintained through their owning sources.

**Acceptance criteria:** Each territory has at least one source or explicit missing-evidence explanation; SaaS/AP/expense remain application contexts and not implemented products.

**Verification:** Inspect source IDs, topic registry and search classifications; `node docs/tools/knowledge-inventory.js --check`.

**Expected deliverables:** Semantic territory map and approved-source entry paths.

### FK22-M03-T002

- [x] **Define stable, evidence-backed entity identity**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M03-T001

**Description:** Align institution, founder and repository identities without changing accepted biographies.

**Motivation:** Structured identity should disambiguate who maintains the initiative without implying a staffed institution.

**Current implementation evidence:** Founder register and accepted biographies exist; GitHub API description/homepage already match positioning; only specific official links are appropriate sameAs candidates.

**Expected implementation:** Use stable URL-based IDs for FinKore, site and founder; map visible name/role/official website/GitHub/approved founder LinkedIn only after ownership verification; retain source author identities separately.

**Affected files/directories:** Existing founder evidence register, website metadata configuration; no remote GitHub edit needed unless a new mismatch is evidenced.

**Acceptance criteria:** Every sameAs has verified identity/approval; no degree, certification, organization membership or coauthor relationship is inferred.

**Verification:** Compare accepted register/portfolio and visible pages; manually resolve candidate identity URLs.

**Expected deliverables:** Entity identity strategy consumed by M02 structured metadata.

### FK22-M03-T003

- [x] **Integrate clear related links and visible breadcrumb paths**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M03-T001, FK22-M04-T001

**Description:** Add contextual paths from existing evidence/Core/publication surfaces to the approved application and explorer entry points.

**Motivation:** Existing search works, but new applied knowledge must be reachable without users knowing FinKore identifiers.

**Current implementation evidence:** Primary navigation already has Research & Evidence, Core, Publications, About, Network and Search; several archive/readers already use breadcrumbs.

**Expected implementation:** Preserve primary navigation for MVP; add contextual “Applied knowledge” links under Core/Research/Publications as approved, consistent visible breadcrumbs and explained related links. No empty routes or orphan documents.

**Affected files/directories:** `docs/tools/learn-portal-pages.js`, `build-learn-portal.js`, shared reader/editorial templates and existing topic relationships.

**Acceptance criteria:** Each MVP page is reachable within three internal links from Home; old routes/fragments remain; link text signals evidence, interpretation or illustrative application accurately.

**Verification:** `npm run verify`; crawl local public link graph; keyboard and no-JS walkthrough.

**Expected deliverables:** Integrated internal-link and breadcrumb model.

### FK22-M03-T004

- [ ] **Improve discovery of the existing glossary**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** S  
**Owner:** CODEX  
**Status:** optional  
**Dependencies:** FK22-M03-T001, FK22-M03-T003

**Description:** Expose relevant existing glossary anchors; evaluate a separate explanatory term index only where a new non-normative reader need exists.

**Motivation:** Creating another financial glossary would risk contradictory definitions.

**Current implementation evidence:** `spec/glossary.md` and `learn/spec-glossary.html` already define and render shared contract terms.

**Expected implementation:** Link terms from application/readers; optionally add clearly labeled explanatory aliases outside `/spec`, with DefinedTerm/DefinedTermSet only when visible and justified.

**Affected files/directories:** Existing portal/editorial templates; existing glossary read-only; optional explanatory metadata.

**Acceptance criteria:** Canonical meanings and stable glossary anchors are unchanged; new wording is explicitly explanatory; no unsupported financial definition is added.

**Verification:** `npm run verify`; inspect every added term link and markup against visible definitions.

**Expected deliverables:** Glossary discovery improvement, not a second normative dictionary.

### FK22-M03-T005

- [x] **Verify representative audience journeys**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M03-T003, FK22-M08-T003, FK22-M10-T004

**Description:** Walk through developer, architect, CTO, product-team, IT-auditor, financial-specialist, researcher, legacy and AI-assisted engineering intents.

**Motivation:** One clear navigation system should serve several intentions without nine menus.

**Current implementation evidence:** Existing knowledge-inventory audience journeys and M07 simulations provide starting hypotheses, not external user-study results.

**Expected implementation:** Correct the M01-observed Search result-unit wording (235 index records are not 235 distinct HTML pages), preserving safe rendering, states and source identity; add the applicable existing regression coverage. Use nine short find-and-explain scenarios; record sources reached, failures, limitation comprehension and whether each path works on mobile/keyboard. Label internal simulations; seek real feedback only through M12 permissions.

**Affected files/directories:** Active acceptance checklist; existing website/inventory guidance if enduring improvements result.

**Acceptance criteria:** All nine paths reach a relevant source/limitation in three links or an explained exception; consequential navigation failures are corrected before release.

**Verification:** Local preview plus keyboard/mobile and no-JS checks; no invented participant feedback.

**Expected deliverables:** Journey dispositions and any narrowly justified fixes.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Every prioritized topic has an evidence-backed entry path; entity identifiers are consistent; all selected links and breadcrumbs work and expose relationship meaning.

## 13. Verification procedure

`npm run verify`; source-to-reader link review; nine audience walkthroughs with scope and limitations; real participants only when available.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M03-T001, FK22-M03-T002, FK22-M03-T003, FK22-M03-T005. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Approve application label/location and any new personal/entity wording. Existing accepted descriptions need no repeat approval.

## 16. Deferred work

Extended non-normative glossary annotations and broad user studies.

Non-mandatory task IDs: FK22-M03-T004. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**M** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.

## Semantic territory and audience map

These are editorial territories, not keyword-volume measurements. “Strong” means existing material supports a bounded explanation, not independent financial validation.

| Territory | Canonical starting evidence | Readiness / useful visitor path |
| --- | --- | --- |
| Financial software auditability | CoreDoc history/actors, `spec/audit/`, PUB-0016 | Strong bounded obligations → applied auditability → checklist. |
| Financial integrity | Five Core domains, source order and scope | Broad umbrella; explain limits, then choose a domain. |
| Financial software specifications | `spec/README.md`, conventions | Already strong → Core/specification readers. |
| Financial SaaS architecture | Implementation guide, PUB-0015 | Partial; illustrative architecture, consumer ownership. |
| Financial conformance testing | `conformance/consumer-guide.md`, PUB-0016 | Strong artifacts and claim limits; no maintained execution. |
| Financial business rules | CoreDoc, evidence collections and method | Strong scoped rules; investigations do not accept requirements. |
| Monetary precision | `spec/money/arithmetic.md`, rounding, PUB-0010/0012 | Already strong; reuse existing articles. |
| Monetary allocation | Allocation spec, CE-FINDING-0001, PUB-0009 | Already strong; alternate policy is not blanket library failure. |
| Financial approval integrity | `spec/approvals/validity.md` | Strong bounded current-effectiveness explanation. |
| Financial audit trails | `spec/audit/append-only.md`, relationships | Strong logical-history semantics; no cryptographic guarantee. |
| Financial workflows | `spec/workflow/`, guards/conflicts | Strong bounded transitions; no distributed orchestration. |
| Financial domain modeling | Entity/spec glossary | Partial; no standard invoice/expense/ledger model. |
| Financial AI agents | `agentic/safety.md`, effects/operations | Strong boundaries; not an agent server or universal authorization. |
| Financial legacy modernization | Approved Legacy accounts, held PUB-0011 | Valuable experience/context; new derivatives need permission. |
| Financial software verification | Manifest/traceability/consumer guide | Strong artifact and consumer-evidence explanation; no certification. |

Audience journeys reuse the same links: developers seek a precise rule/case; architects and CTOs seek boundaries/trade-offs; product teams seek supported versus missing application responsibilities; IT auditors and financial specialists seek inspectable evidence and limits; researchers seek original source/method/negative findings; legacy professionals seek attributed accounts; AI-assisted teams seek operation/effect/source checking. These are hypotheses tested by M03-T005, not claims about observed user success.

Content relationship model: **topic membership** routes discovery; **editorial related** supplies a reason/basis; **evidence binding** retains its original direction/qualification/assessment; **spec refinement and conformance mapping** retain financial authority; **application mapping** is illustrative. A breadcrumb means navigation hierarchy only. Use existing terms and the normative glossary; explain an alias without changing its canonical meaning. Version labels distinguish currently read contract from historical source edition.

## M02 prerequisite inventory evidence

T001/T002 were necessary prerequisites for the requested M02 metadata/identity work.
The enduring `docs/institutional/website/discovery.md` reconciles all 15 territories
with current source paths and the 12 existing topics, qualified boundaries and intended
nine audience routes. The existing glossary/inventory and original source IDs remain
canonical; no keyword-volume, audience-study or independent-validation claim is added.
The identity map binds FinKore, the website and founder to official URLs and the existing
accepted founder/GitHub/LinkedIn selections, without new personal wording or relationship
claims. Accepted M06/M09 copy needed no repeat approval; M01's public repository
observation supplies the scoped GitHub identity check. M03 internal-link/expanded-glossary/
journey implementation remains pending. Article breadcrumbs implemented by M02 describe
existing navigation only, not a new application taxonomy or evidence relationship.

## M03 local execution and remaining journey acceptance — 2026-12-01

T001/T002 were rechecked against their current source/topic/identity references; no
new identity or founder wording was introduced. The maintainer explicitly accepted
the concrete M04-T001 Applied knowledge source/template model, which is now recorded
in the existing website architecture guide. A placeholder prototype reused the
article renderer in a temporary noindex review tree; no actual guide was created.

T003 delivers the shared typed/visible breadcrumb model to all 97 non-home routes,
preserving original routes, fragments, canonical source text and return/participation
links. The existing 98-route public graph is within three internal links from Home.
Core, Research & Evidence and Publications now offer contextual Applied knowledge
reading paths to approved PUB-0012/PUB-0015/PUB-0016. Primary navigation is unchanged.
Only explicitly eligible future guide records and a registered Explorer route can
join those paths; fixtures check exclusion of drafts, held permission, withdrawn and
unimplemented destinations. This integration does not claim future guide/Explorer
content is already implemented, approved or validated.

T005 corrects Search counts to “results”, covering both pages and sections, rather
than calling all 235 index records distinct public pages. Existing safe text rendering,
unavailable/loading/empty states, collection filtering and 40-result presentation remain.
Four additional regression tests cover counting, eligibility, breadcrumbs and link depth.

Thirty-six local internal journey runs covered nine audience intents at 390/768/1440px
with JavaScript and all nine at 390px without JavaScript. The driver focused visible
links through CDP and activated native Enter; separate 12-Tab samples covered four
page families at 390/1440. No page overflow or JavaScript exception was observed in
that sample. It is not a full Tab-only user study, assistive-technology certification,
external feedback or measured human comprehension. Existing source/limitation reading
paths work, but final application/Explorer/new-prompt acceptance still awaits M04,
M08-T003 and M10-T004. T005 remains in progress; Extended T004 was not selected.

The optional historical inventory `--check` refuses a changed tree against its
accepted 2026-11-25/Core 2.0.5 baseline. That snapshot was not rebased or its dates
refreshed. Direct `validateInventory` checks resolve all 27 selected assets and 16
relationships in the current tree. The snapshot refusal is recorded separately from
normal verification and does not become an optional-evidence dependency in Core.
No financial source, portable ID/error, source receipt, publication approval, public
host setting, training policy, account or deployment was changed by M03.

Final verification passed: supported Node 24.15.0, `npm ci --no-audit`,
`npm run verify` with 197 maintenance-tool tests, website content, editorial,
metrics, planning and documentation-link checks. The final metrics fingerprint is
`587b74ab608b`, with the same 64 definitions/values; canonical generators refreshed
their derived provenance without source-review renewal. Fifteen supplemental
final-tree browser observations at 390/768/1440px confirmed the contextual links,
restored Legacy return/participation links and no overflow or script exception.
The original browser driver initially selected a hidden navigation link; its
visibility/focus check was corrected before the 36 successful runs. No site failure
or simulated participant feedback was inferred from that driver timeout.


M04 follow-up: both guides and the responsibility reader now have exact approvals,
registered routes and local keyboard/no-JS samples. The guide-related prerequisite
is delivered. T005 retains its final M08-T003/M10-T004 dependencies; it is not
marked done from the expanded current link graph alone.

## M08 dependency handoff — 2026-12-01

M08-T001–T003 are complete with exact maintainer selection approval, static
Explorer generation, reverse/fragment navigation and source/permission regressions.
The Explorer is now linked from the contextual reading paths. T005 remains
`in_progress`: its final prompt content and combined reader journeys still need
M10-T004. Completion of M08 is not acceptance of those unfinished journeys.

## M10 final prerequisite and journey handoff — 2026-12-01

T005 is complete. Exact guide/responsibility, Explorer selection and prompt/static
review approvals are recorded in the existing institutional decision log. The final
local matrix covered all nine intents at 390/1440 CSS pixels with JavaScript and
390 pixels without JavaScript: 27 runs. The driver focused visible native links
and activated Enter; four additional 12-Tab samples covered Home, engineering
prompts, the checklist and responsibility reader. This checks navigation and
visible source/limitation statements, not measured participant comprehension, a
full Tab-only user study, assistive-technology certification or external feedback.

| Internal intent | Path from Home (at most two page links) | Source/limitation inspected |
| --- | --- | --- |
| Developer | CoreDoc → Money rounding | Canonical `MONEY-ROUNDING-001`, explicit mode/rounding obligations. |
| Architect | Research & Evidence → Responsibilities | Non-normative view and consumer-owned design/authorization/execution boundaries. |
| CTO | Core → Implementation guide | Consumer-owned implementation and portable-case execution, without a maintained implementation package. |
| Product team | Publications → Approval effectiveness | Core does not define a universal list of changes requiring fresh approval; relevant facts remain explicit. |
| IT auditor | Publications → Auditability checklist | No audit opinion or aggregate score; each question retains sources and limits. |
| Financial specialist | Research & Evidence → Monetary integrity | Exact values/policy sources; published expectations without independent financial validation. |
| Researcher | Precision finding | Attributable original authors and pending independent validation; interpretation remains distinct. |
| Legacy reader | Legacy | Attributed recollections, not independently verified incident reports or a FinKore specification. |
| AI-assisted engineer | Engineering prompts → AI-boundaries anchor | Canonical operation/source checking, no authorization inferred from guards/Approval, and explicit undefined behavior. |

All final runs reached their intended source/boundary with no observed page
overflow, script exception or automatic third-party request. Two initial driver
assertions searched for the wrong rounding identifier and a shortened authorization
phrase; they were corrected against the canonical text before the successful
matrix. No product wording was changed to satisfy those assertions. M08's existing
static Explorer/reverse/source-fragment checks remain applicable. Optional glossary
work is still unselected. No real user or provider response was simulated as evidence.
