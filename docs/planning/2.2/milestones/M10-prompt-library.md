# FK22-M10 — AI Prompt Library Evolution

**Status:** Selected MVP T001–T004 complete on 2026-12-01 with exact human prompt/model/static-review approval and local generation. Optional provider trials remain unselected.

## 1. Milestone identifier and title

`FK22-M10` — AI Prompt Library Evolution. These IDs are separate from accepted institutional M01–M09.

## 2. Strategic objective

Add a small set of source-checking engineering prompts to the existing accessible copy interface.

## 3. Current-state evidence

`docs/institutional/website/prompt-library.md` contains four prompts: Financial rules, Investigations, FinKore core and Contribute. `learn/js/prompts.js` handles selection/copy/manual fallback; three tests cover success, denial and asynchronous copy. Home has an exact eight-control profile.

## 4. Problem statement

Prompts currently emphasize discovery rather than applied financial questions and lack explicit version/attribution/privacy/evaluation metadata.

## 5. Scope

Inventory/taxonomy, versioned source model, three MVP prompts, adversarial evaluation and optional provider trials.

## 6. Explicit non-goals

No automatic LLM calls, private data collection, invented requirement IDs, conformance/legal assurance, replacement of human review or benchmark contamination.

## 7. Dependencies

`FK22-M01-T001`, `FK22-M03-T001`, `FK22-M04-T003`, `FK22-M05-T002`, `FK22-M13-T003`

Task dependencies below are authoritative; a milestone need not wait for all tasks in another milestone, especially its deferred work. See the [dependency map](../DEPENDENCY-MAP.md).

## 8. Risks

Prompt growth overloads Home; generated IDs stale; unsupported financial recommendations; adding controls by weakening page profiles.

## 9. Implementation strategy and execution boundaries

Retain four original prompts and Home usability; add no more than three deeper prompts through an approved static reader or bounded existing interface. Keep source records and optional machine export generated from one source.

Read root `AGENTS.md` and the owning guidance before changes. Financial source order remains CoreDoc → spec → conformance → Agentic; do not infer unspecified behavior. Preserve accepted identity/assets, existing source authors and separate consent/review/acceptance states. Core verification remains independent of optional evidence/visibility sources. New public content uses explicit selection and existing human approval; directory discovery grants no publication. This execution contract authorizes no external message, account, purchase, tag, release or production change by itself.

When instructed to execute this milestone, revalidate its evidence and prerequisites, execute only the approved Foundation/MVP tasks, and prepare concrete reviewable work before requesting any outstanding human decision. Record actual task states and evidence in the owning existing workflow; do not infer human approval from elapsed time. Extended and Future work requires scope selection.

## 10. Detailed task list

### FK22-M10-T001

- [x] **Inventory existing prompts and choose a lean taxonomy**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M01-T001, FK22-M03-T001

**Description:** Retain current four prompt functions and map twelve proposed categories to existing or potential distinct questions.

**Motivation:** The library should expand by reader need rather than automatically add twelve navigation tabs.

**Current implementation evidence:** Four canonical prompt headings are used by Home rendering; current tests assume rules/investigations/core/contribute and Core selected initially.

**Expected implementation:** Classify existing and candidate prompts by exploration, engineering review, evidence challenge and participation. Choose three new questions: auditability, approval changes and safe AI operation boundaries; map other categories to backlog.

**Affected files/directories:** Existing prompt canonical source and owning website guidance.

**Acceptance criteria:** Four existing prompts remain identifiable; taxonomy avoids duplicate prompts and keeps Home concise; every candidate has a problem/source link.

**Verification:** Inspect `prompt-library.md`, prompt extraction and control-profile tests; compare audience journey map.

**Expected deliverables:** Existing inventory, lean taxonomy and three-prompt scope.

### FK22-M10-T002

- [x] **Define prompt metadata, versioning and evaluation template**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** S  
**Owner:** CODEX  
**Status:** done  
**Dependencies:** FK22-M10-T001

**Description:** Choose a canonical prompt structure with stable prompt identity, revision and source-version fields without another competing prompt catalog.

**Motivation:** Future users need to know which prompt and contract version were evaluated.

**Current implementation evidence:** Existing Markdown prompts have headings/text only; clipboard must copy visible prompt text rather than hidden instructions.

**Expected implementation:** Define objective, audience/context request, official URLs, required original-source attribution, facts/interpretations, missing-behavior response, limits/privacy, version/revision/history and evaluation notes. Prefer extending one existing source; evaluate generated JSON for discovery only if useful.

**Affected files/directories:** Existing canonical prompt source, parser and tests if metadata is introduced; optional generated export.

**Acceptance criteria:** Exactly one canonical prompt text per identity; copies exclude metadata; unknown requirement IDs must be checked rather than invented; sensitive records never required.

**Verification:** Parser/round-trip and copy-text checks; source/version/link validation.

**Expected deliverables:** Prompt template, versioning policy and export disposition.

### FK22-M10-T003

- [x] **Add three applied prompts with bounded UX changes**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M10-T002, FK22-M04-T003, FK22-M05-T002

**Description:** Codex drafts three prompt candidates; maintainer approves source-checking wording and presentation.

**Motivation:** Engineering prompts can help users connect current knowledge to their own context.

**Current implementation evidence:** Home already has copy/manual fallback and no-JS text; new interaction scope cannot be inherited from Search.

**Expected implementation:** Create prompts for auditability review, changed approval facts and financial AI boundaries using official current artifact links. Ask for sanitized context, cite original clauses, separate consumer policy and unresolved behavior, and avoid unsupported conformance. Link deeper prompts from relevant application pages while preserving the compact Home.

**Affected files/directories:** Canonical prompt source; owning portal/reader registration/templates; `learn/js/prompts.js` only if needed; exact page-specific profile/tests.

**Acceptance criteria:** Three new prompts plus four originals are available and readable without JS; existing copy/denial/race handling remains correct; no prompt goes automatically to an LLM; any new controls have exact tests.

**Verification:** `npm run website:build`; `npm run verify`; clipboard success/denial, keyboard, mobile, no-JS and source-link checks.

**Expected deliverables:** Three reviewed engineering prompts and reusable presentation.

### FK22-M10-T004

- [x] **Evaluate source fidelity and adversarial prompt behavior**

**Tier:** MVP  
**Priority:** P1  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** done  
**Dependencies:** FK22-M10-T003

**Description:** Test prompts against misleading user context, invented IDs, stale versions, private data requests and unsupported authorization claims.

**Motivation:** A helpful prompt must not encourage unsafe conclusions or manufacture authoritative references.

**Current implementation evidence:** Existing tests validate UI copying; they do not evaluate model response quality or financial interpretation.

**Expected implementation:** Use synthetic review cases and a human rubric for source accuracy, explicit assumptions, unknowns, privacy, facts/interpretation and financial-scope restraint. Internal static review is required; any permitted live model responses are labeled with product/mode/date and not treated as general visibility evidence.

**Affected files/directories:** Prompt evaluation notes in owning prompt/website guidance; temporary permitted response evidence with minimal retention.

**Acceptance criteria:** All three new prompts pass human rubric; consequential failure is corrected/retested; no prompted mention enters M13 spontaneous metrics.

**Verification:** Manual adversarial review; existing UI/generator tests; permitted provider trial only when available.

**Expected deliverables:** Reviewed prompt evaluation rubric and failure dispositions.

### FK22-M10-T005

- [ ] **Run optional cross-provider prompt trials**

**Tier:** Extended  
**Priority:** P2  
**Complexity:** M  
**Owner:** HYBRID  
**Status:** optional  
**Dependencies:** FK22-M10-T004, FK22-M13-T003

**Description:** Observe representative prompt responses on available permitted systems without assuming provider equivalence.

**Motivation:** Source retrieval and interaction can vary between consumer products and APIs.

**Current implementation evidence:** No logged-in cross-provider execution was performed during planning; provider documentation availability is not account access.

**Expected implementation:** Use selected prompt versions, sanitized contexts and independent fresh sessions; record model/product/search mode/source citations and human review. Keep these branded/prompted trials separate from unbranded benchmark datasets.

**Affected files/directories:** Existing prompt evaluation records; private provider interfaces; no automated scraping.

**Acceptance criteria:** Only actual accessible providers are reported; unavailable remains unavailable; no rate-limit/auth/terms bypass; no broad prompt reliability claim from a few sessions.

**Verification:** Provider eligibility/terms check, response-by-source human review and minimal evidence retention.

**Expected deliverables:** Optional bounded cross-provider observations.

## 11. Expected artifacts and owners

Task-level deliverables above are the artifact acceptance inventory; their **Owner** is accountable for completion, including coordinating the named human/service responsibility. CODEX prepares automatable work; MAINTAINER grants human approvals/external actions; EXTERNAL_SPECIALIST supplies actual scoped professional review; EXTERNAL_SERVICE processes authorized external operations; HYBRID explicitly combines those responsibilities. No staffed role or appointment is inferred.

## 12. Milestone acceptance criteria

Seven retained/new prompts have clear objectives and official resources; three new prompts require facts/interpretation separation and source checks, synthetic inputs and limits; copy/no-JS behavior is preserved.

## 13. Verification procedure

Existing prompt and portal tests, exact interaction negative fixtures, manual adversarial evaluation, `npm run verify`; live provider checks separate from spontaneous-visibility benchmark.

Check Node `>=24.11.0 <25` before Node commands; use existing supported toolchain setup. For meaningful repository implementation changes run `npm ci --no-audit` and `npm run verify`, plus applicable separately scoped source/content/metrics checks. A future stable publication also requires `npm run release:check` on the actual final tree after removal of active plans. Local artifact checks never establish financial execution or external conformance.

## 14. Definition of Done

All selected tasks meet their own acceptance/verification with actual evidence; mandatory prerequisites and material defects are resolved; relevant canonical documentation and generated readers agree; no unsupported source/validation/consent claim is introduced. Human-dependent unfinished work remains explicitly pending. Optional/deferred work is excluded unless separately selected. For M13, distinguish baseline readiness from later post-release comparative completion.

Selected Foundation/MVP release-program tasks: FK22-M10-T001, FK22-M10-T002, FK22-M10-T003, FK22-M10-T004. Post-delivery follow-up tasks are explicitly identified in the [scope](../SCOPE-AND-PRIORITIES.md).

## 15. Maintainer approval requirements

Maintainer approves new substantive prompt wording/source model and any added Home interaction. Provider trials require permitted access, not an assumed subscription.

## 16. Deferred work

Full twelve-category library, new LLM integration and broad cross-provider prompt campaign.

Non-mandatory task IDs: FK22-M10-T005. No success on an optional task substitutes for a required task.

## 17. Estimated complexity

**M** overall; task sizes are relative XS/S/M/L/XL, not elapsed-time promises. External participation, credentials and novel source/review scope can prevent reliable estimation; re-estimate those tasks after investigation. Human review effort is separate from agent preparation.

## 18. Handoff and completion conditions

Update task status in this document and `tasks.json`, then regenerate the master index entries consistently and run `python3 docs/planning/2.2/verify-plan.py`. Use the [master task list](../MASTER-TASK-LIST.md), [decisions](../MAINTAINER-DECISIONS.md), [external actions](../EXTERNAL-ACTIONS.md) and [release criteria](../RELEASE-CRITERIA.md). No planning file may become a public source or required release dependency. Move only enduring guidance to existing canonical owners before the active package is removed at publication.



## Execution and dependency handoff — 2026-12-01

T001–T004 are complete within the selected MVP. The maintainer approved the exact
three prompts, single-source model, static adversarial rubric and presentation
with “Aprovar os prompts e o modelo proposto”. The [existing receipt](../../../institutional/decision-log.md#engineering-prompt-library-approval)
binds fingerprint `e3e5665b4db8ee201302f5f51652d311cc8694ef20d4a8cd1524d17c6f020eff`
to canonical Markdown and ten CoreDoc/specification/Agentic source-file hashes.
No PUB identity or second prompt-text catalog was introduced. Twelve proposed
categories map to four retained prompts, three selected questions and five backlog
dispositions in the owning [maintenance guidance](../../../institutional/website/prompt-maintenance.md).

The static `engineering-prompts.html` reader exposes seven identities and three
metadata-free, manually selectable prompt blocks. Four original Home texts, Core
initial selection, eight controls and `learn/js/prompts.js` are unchanged. Native
Home and contextual PUB-0017/PUB-0018/PUB-0020 links reach explicit anchors. There
are no new controls, scripts, provider calls, private-input fields, storage or JSON
exports. Prior editorial bodies, registry records, human receipts and the seven
Explorer relations remain unchanged.

Internal static review checks retrieval/version mismatch, invented IDs, private
records, embedded malicious instructions, approval/authorization shortcuts, invented
assurance/retry/posting policy and fixture/research claims of execution. All three
prompts meet the documented text/source rubric accepted by the maintainer. These
are expected handling dispositions, not observed model behavior, reliability
measurements, independent financial validation or M13 spontaneous visibility data.
Optional cross-provider T005 remains unselected; no provider product/mode/access,
account or response is invented.

Four final local Chrome 146 reader samples covered 390/768/1440 CSS pixels with
JavaScript and 390 without it. All three selectable blocks equal the canonical
text, excluding metadata; the public canonical URL is correct. There was no page
overflow, script, form control, browser storage or automatic third-party request.
The instrumented temporary browser profile confirmed Home clipboard success and
denial/manual fallback without touching the actual system clipboard; asynchronous
race regression remains covered by the existing tests. The final nine-audience
matrix closes M03-T005, with its observations and limitations recorded there.

Five focused regression tests cover single-source text parity, identity/version/URL
validation, invented requirement/operation rejection, exact source receipt
freshness and the static reader/contextual-link/control profile. Existing reader
fixtures now include the approved source dependencies and accept the more specific
approval-staleness rejection before ordinary generated-output drift; failure still
occurs before writes. An initial complete run exposed the missing fixture source
files, which were corrected without weakening the production approval guard.

No CoreDoc obligation, normative requirement, conformance case, portable error,
stable financial identifier or Agentic semantics changed. Repository maintenance
checks do not execute financial behavior. Dependencies/lockfile are unchanged, so
no new network vulnerability assessment was required. No financial operation,
external message, participant reuse, tag, release, deployment or provider call
occurred. Actual stable-tree publication checks remain with the release milestone.

Final verification passed on supported Node 24.15.0: `npm ci --no-audit`, the
complete `npm run verify` with 224 maintenance-tool tests and zero failures,
deterministic readers, traceability, documentation links, licenses and whitespace.
Separate editorial source/permission, website content, metrics and planning checks
passed. Public totals are 106 HTML routes, 254 search records and the unchanged
22 PUB records/20 public selections. All 64 metric rows and their other metadata
remain identical; the canonical generator changed only source provenance to
`66b38b7808e9`. Temporary browser/test evidence stayed outside the public tree.
The active program has 35 done tasks, fifteen planned, one externally blocked,
seventeen optional and ten deferred, with none in progress or awaiting approval.
